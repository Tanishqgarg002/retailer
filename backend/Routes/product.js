import express from "express";
import * as db from "../db.js";
// import AWS from "aws-sdk";
import { DeleteObjectCommand, S3Client } from "@aws-sdk/client-s3";
import multer from "multer";
import multers3 from "multer-s3";
import dotenv from "dotenv";
import { redisPublisher } from "../index.js";

dotenv.config();

const router = express.Router();

// access info (of S3client) is configured automatically using .env file (name of variables must be proper)
const s3 = new S3Client();
const upload = new multer({
  storage: multers3({
    s3: s3,
    bucket: process.env.AWS_BUCKET_NAME || "",
    acl: "public-read",
    metadata: function (req, file, cb) {
      cb(null, { fieldName: file.fieldname });
    },
    key: function (req, file, cb) {
      cb(null, Date.now().toString() + "-" + file.originalname);
    },
  }),
}).array("productImages", 7); // this tell the multer to expect 'productImages' field of the form to be an array of at most 7 images;

//endpoint for handling request for creating a new product;
router.post("/", upload, async (req, res) => {
  let client;
  try {
    //getting client from the connection pool, it is used for TRANSACTION;
    client = await db.getClient();
    await client.query("BEGIN");
    const {
      name,
      desc,
      sole_material_id,
      upper_material_id,
      toe_shape_id,
      closure_type_id,
      heel_height_id,
      season_id,
      weight_type_id,
      style_id,
      gender_type_id,
      brand_id,
      categories_id,
      age_groups_id,
      imageMetaData,
    } = req.body;
    //middleware will automatically access the image and store it in cloud and mention its URL in .location;
    const imgURLs = [];
    //generating an array of image URLs from the req.files array
    if (req.files && req.files.length > 0) {
      req.files.forEach((file, index) => {
        const meta = imageMetaData[index] || {};
        imgURLs.push({
          url: file.location,
          alt: meta.alt,
          isPrimary: meta.isPrimary || false,
        });
      });
    }

    const result = await client.query(
      "insert into products (name,description,brand_id,sole_material_id,upper_material_id,toe_shape_id,closure_type_id,heel_height_id,season_id,weight_type_id,style_id,gender_type_id) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) returning id",
      [
        name,
        desc,
        brand_id,
        sole_material_id,
        upper_material_id,
        toe_shape_id,
        closure_type_id,
        heel_height_id,
        season_id,
        weight_type_id,
        style_id,
        gender_type_id
      ]
    );
    if (result.rowCount === 0) {
      throw new Error("product details no insertion");
    }
    const productID = result.rows[0].id;

    //inserting the category ids into junction table products_categories;
    categories_id.forEach(async (category_id) => {
      const result = await client.query(
        "insert into products_categories (product_id,category_id) values ($1,$2)",
        [productID, category_id]
      );
      if (result === 0) {
        throw new Error("category id no insertion");
      }
    });

    //inserting the age group ids into junction table products_age_groups;
    age_groups_id.forEach(async (age_group_id) => {
      const result = await client.query(
        "insert into products_age_groups (product_id,age_group_id) values ($1,$2)",
        [productID, age_group_id]
      );
      if (result === 0) {
        throw new Error("age group ids no insertion");
      }
    });
    imgURLs.forEach(async (imageDetails) => {
      const result = await client.query(
        "INSERT INTO product_images (product_id,image_url,alt_text,is_primary) VALUES ($1,$2,$3,$4)",
        [productID, imageDetails.url, imageDetails.alt, imageDetails.isPrimary]
      );
      if (result === 0) {
        throw new Error("images insertion failed");
      }
    });
    await client.query("COMMIT");
    redisPublisher.publish('inventory_updates',{action:'createProduct',storeId:req.storeId,item:{id:productID,...req.body}})
    return res
      .status(201)
      .json({ message: "product has been successfully inserted." });
  } catch (error) {
    if (client) {
      await client.query("ROLLBACK");
    }
      return res.status(500).json({ error: `An error occured, ${error}` });
  } finally {
    if (client) {
      await client.release();
    }
  }
});

//endpoint for handling requests from products based on product names
// router.get("/details",async (req,res)=>{
//   try{
//     const {names}=req.query
//     if(!names){
//       return res.status(400).json({message:'No product names provided'})
//     }
//       const namesArr=names.split(',')
//       const safeNames=namesArr.map((name)=>name.trim())
//       const result=await db.query(`
//           SELECT p.*,JSON_AGG(json_build_object())
//         `,safeNames)
//       return res.status(200).json(result.rows)
//   }
//   catch(error){
//     console.log(`An error occured while fetching products by names: ${error}`)
//     return res.status(500).json({ error: `An error occured: ${error}` });
//   }
// })

//endpoint for handling requests from products for particular filters
router.get("/filter", async (req, res) => {
  try {
    //all these query parameters are Arrays of primary keys of those fields;
    const {
      categories_id,
      brands_id,
      sole_materials_id,
      upper_materials_id,
      toe_shapes_id,
      closure_types_id,
      heel_heights_id,
      seasons_id,
      weight_types_id,
      styles_id,
      gender_types_id,
      age_groups_id,
      created_range,
      product_names,
    } = req.query;
    let query =
      "select id,name,description,brand_id from products where deleted_at IS NULL";
    const params = [];
    let paramidx = 1;
    if (categories_id) {
      const result_product_ids = await db.query(
        "select product_id from products_categories where category_id in (%1)",
        categories_id
      );

      query += ` and id in ($${paramidx++}) `;
      const product_ids = result_product_ids.rows.map((row) => row.product_id);
      params.push(...product_ids); //doubt here if in what format to push the result;
    }
    if (age_groups_id) {
      const result_product_ids = await db.query(
        "select product_id from products_age_groups where age_group_id in (%1)",
        age_groups_id
      );
      query += ` and id in ($${paramidx++}) `;
      const product_ids = result_product_ids.rows.map((row) => row.product_id);
      params.push(...product_ids); //doubt here if in what format to push the result;
    }
    if (brands_id) {
      query += ` and brand_id in ($${paramidx++})`;
      params.push(brands_id);
    }
    if (sole_materials_id) {
      query += ` and sole_material_id in ($${paramidx++})`;
      params.push(sole_materials_id);
    }
    if (upper_materials_id) {
      query += ` and upper_material_id in ($${paramidx++})`;
      params.push(upper_materials_id);
    }
    if (toe_shapes_id) {
      query += ` and toe_shape_id in ($${paramidx++})`;
      params.push(...toe_shapes_id);
    }
    if (closure_types_id) {
      query += ` and closure_type_id in ($${paramidx++})`;
      params.push(closure_types_id);
    }
    if (heel_heights_id) {
      query += ` and heel_height_id in ($${paramidx++})`;
      params.push(heel_heights_id);
    }
    if (seasons_id) {
      query += ` and season_id in ($${paramidx++})`;
      params.push(seasons_id);
    }
    if (weight_types_id) {
      query += ` and weight_type_id in ($${paramidx++})`;
      params.push(weight_types_id);
    }
    if (styles_id) {
      query += ` and style_id in ($${paramidx++})`;
      params.push(styles_id);
    }
    if (gender_types_id) {
      query += ` and gender_type_id in ($${paramidx++})`;
      params.push(gender_types_id);
    }
    if (created_range) {
      const stobj = new Date(created_range.start);
      const enobj = new Date(created_range.end);
      query += ` and created_at >=$${paramidx++} and created_at <=$${paramidx++}`;
      params.push(stobj);
      params.push(enobj);
    }
    if(product_names){
      query+=` AND EXISTS (
        SELECT 1
        FROM unnest($${paramidx++}::text[]) AS name
        WHERE products.name ILIKE '%' || name || '%'
      )`
      params.push(product_names)
    }
    const result = await db.query(query, params);
    if (result.rows.length === 0) {
      return res
        .status(404)
        .json({ message: "No product with these filters found" });
    }
    return res.status(200).json(result.rows);
  } catch (error) {
    console.log(
      `An error occured while fetching products by various filters: ${error}`
    );
    return res.status(500).json({ error: `An error occured: ${error}` });
  }
});

// endpoint for handling requests for product with a particular id;
router.get("/id/:id", async (req, res) => {
  const id = req.params.id;
  if (!id) {
    return res.status(400).json({ message: "Invalid product id" });
  }
  try {
    const query = `
                SELECT
                  p.name,
                  p.description,
                  b.name AS brand,
                  sm.name AS sole_material,
                  um.name AS upper_material,
                  ts.name AS toe_shape,
                  ct.name AS closure_type,
                  hh.name AS heel_height,
                  s.name AS season,
                  wt.name AS weight_type,
                  st.name AS style,
                  gt.name AS gender_type,
                  COALESCE(cat_agg.categories, '[]'::TEXT[]) AS categories,
                  COALESCE(ag_agg.age_groups, '[]'::TEXT[]) AS age_groups,
                  COALESCE(si_agg.stock_items, '[]'::JSON[]) AS stock_items,
                  COALESCE(pi_agg.images, '[]'::JSON[]) AS images
                FROM
                    products p
                LEFT JOIN 
                    brand b ON p.brand_id=b.id
                LEFT JOIN
                    sole_material sm ON p.sole_material_id = sm.id
                LEFT JOIN
                    upper_material um ON p.upper_material_id = um.id
                LEFT JOIN
                    toe_shape ts ON p.toe_shape_id = ts.id
                LEFT JOIN
                    closure_type ct ON p.closure_type_id = ct.id
                LEFT JOIN
                    heel_height hh ON p.heel_height_id = hh.id
                LEFT JOIN
                    season s ON p.season_id = s.id
                LEFT JOIN
                    weight_type wt ON p.weight_type_id = wt.id
                LEFT JOIN
                    style st ON p.style_id = st.id
                LEFT JOIN
                    gender_type gt ON p.gender_type_id = gt.id
                LEFT JOIN (
                    SELECT
                        pc.product_id,
                        ARRAY_AGG(DISTINCT c.name) AS categories
                    FROM
                        products_categories pc
                    JOIN
                        categories c ON pc.category_id = c.id
                    GROUP BY
                        pc.product_id
                ) AS cat_agg ON p.id = cat_agg.product_id
                LEFT JOIN (
                    SELECT
                        pag.product_id,
                        ARRAY_AGG(DISTINCT ag.name) AS age_groups
                    FROM
                        products_age_groups pag
                    JOIN
                        age_groups ag ON pag.age_group_id = ag.id
                    GROUP BY
                        pag.product_id
                ) AS ag_agg ON p.id = ag_agg.product_id
                LEFT JOIN (
                    SELECT
                        si.product_id,
                        JSON_AGG(json_build_object(
                            'id', si.id,
                            'size', sz.name,
                            'cost_price', si.cost_price,
                            'sku', si.sku,
                            'deleted_at', si.deleted_at,
                            'colors', (
                                SELECT ARRAY_AGG(DISTINCT cl.name)
                                FROM stock_items_colors sic
                                JOIN colors cl ON sic.color_id = cl.id
                                WHERE sic.stock_item_id = si.id
                            )
                        ) ORDER BY si.id) AS stock_items
                    FROM
                        stock_items si
                    JOIN
                        size sz ON si.size_id = sz.id
                    GROUP BY
                        si.product_id
                ) AS si_agg ON p.id = si_agg.product_id
                LEFT JOIN (
                    SELECT
                        pi.product_id,
                        JSON_AGG(json_build_object(
                            'id', pi.id,
                            'image_url', pi.image_url,
                            'alt_text', pi.alt_text,
                            'is_primary', pi.is_primary
                        ) ORDER BY pi.id) AS images
                    FROM
                        product_images pi
                    GROUP BY
                        pi.product_id
                ) AS pi_agg ON p.id = pi_agg.product_id
                WHERE
                    p.id = $1`;
    const result = await db.query(query, [id]);
    if (result.rows.length === 0) {
      return res
        .status(404)
        .json({ message: "Product with this id never existed in system" });
    }

    return res.status(200).json(result.rows[0]);
  } catch (error) {
    console.log(`An error occured while fetching products by id: ${error}`);
    return res.status(500).json({ error: `An error occured: ${error}` });
  }
});

router.get('/product_name',async (req,res)=>{
  try{
    const productName=req.query.product_name
    if(!productName){
      return res.status(400).json({message:'atleast partial product Name is required'})
    }
    console.log('in get request handler for product_name: ',productName)
    return res.status(200).json([
      {id:'1',name:'excitor'},
      {id:'2',name:'excitor'},
      {id:'3',name:'excitor'},
      {id:'4',name:'excitor'},
      {id:'5',name:'excitor'}
    ])
    // eslint-disable-next-line no-unreachable
    const result=await db.query(`
        SELECT 
          id,
          name
        FROM 
          products
        WHERE
          name ILIKE '%'||($1)||'%'
        LIMIT 5
      `,[productName])
    return res.status(200).json({data:result.rows})
  }
  catch(error){
    console.log("Error finding relevant product names: ",error)
    return res.status(500).json({message:error})
  }
})


//endpoint for handling requests for updation of products information; it doesn't include updating stock quantity;
router.put("/:id", upload, async (req, res) => {
  let client;
  try {
    const pId = req.params.id;
    if (!pId) {
      return res.status(400).json({ message: "Invalid product id" });
    }
    client = db.getClient();
    await client.query("BEGIN");
    const { modifiedFields, imageMetaData } = req.body;
    const imgURLs = [];
    if (req.files && req.files.length > 0) {
      req.files.forEach((file, index) => {
        const meta = imageMetaData[index] || {};
        imgURLs.push({
          url: file.location,
          alt: meta.alt,
          isPrimary: meta.isPrimary || false,
        });
      });
    }
    if (isNaN(pId)) {
      return res.status(400).json({ error: "Invalid Product ID" });
    }
    if (Object.keys(modifiedFields).length === 0) {
      return res.status(400).json({ error: "No fields to modify" });
    }
    const fields = Object.keys(modifiedFields);
    const values = Object.values(modifiedFields);
    const setClause = fields
      .map((field, index) => `${field}=$${index + 1}`)
      .join(", ");
    const result = await client.query(
      `UPDATE products SET ${setClause} WHERE id=$${fields.length + 1} RETURNING *`,
      [...values, pId]
    );
    if (result === 0) {
      throw new Error("No product");
    }
    imgURLs.forEach(async (item) => {
      const result = await client.query(
        "INSERT INTO product_images (product_id,image_url,alt_text,is_primary) VALUES ($1,$2,$3,$4)",
        [pId, item.url, item.alt, item.isPrimary]
      );
      if (result === 0) {
        throw new Error("images insertion failed");
      }
    });
    await client.query("COMMIT");
    redisPublisher.publish('inventory_updates',{action:'updateProduct',storeId:req.storeId,item:{...result.rows[0]}})
    return res
      .status(200)
      .json({ message: "Product info has been updated successfully" });
  } catch (error) {
    if (client) {
      await client.query("ROLLBACK");
    }
    if (error.message === "No product") {
      return res.status(404).json({ error: "No product with this id found!" });
    } else {
      return res.status(500).json({ error: `An error occured, ${error}` });
    }
  } finally {
    if (client) {
      await client.release();
    }
  }
});

//endpoint for deleting product image
router.delete("/image/:image_id", async (req, res) => {
  try {
    const id = req.params.image_id;
    if (!id) {
      return res.status(400).json({ message: "Invalid image id" });
    }
    const oldimageURL = req.body.oldimageURL;
    const oldimagekey = oldimageURL.split("/").pop();
    if (oldimagekey) {
      const deleteParams = {
        Bucket: process.env.AWS_BUCKET_NAME || "",
        Key: oldimagekey,
      };
      const command = new DeleteObjectCommand(deleteParams);
      await s3.send(command);
    }
    const result = await db.query("DELETE FROM product_images WHERE id=$1", [
      id,
    ]);
    if (result === 0) {
      return res
        .status(404)
        .json({ message: "Image with this id does not exist" });
    }
    return res.status(200).json({ message: "Image deleted successfully" });
  } catch (error) {
    return res.status(500).json({
      error: `error occured while deleting product image: ${error.message}`,
    });
  }
});

//endpoint for deleting product
router.delete("/:product_id", async (req, res) => {
  try {
    const pid = req.params.product_id;
    if (!pid) {
      return res.status(400).json({ message: "Invalid product id" });
    }
    const result = await db.query(
      "UPDATE products SET deleted_at =NOW() WHERE product_id=$1",
      [pid]
    );
    if (result === 0) {
      res.status(401).status({ message: "product does not exist" });
    }
    redisPublisher.publish('inventory_updates',{action:'deleteProduct',storeId:req.storeId,item:{id:pid}})
    res.status(200).json({ message: "product deleted successfully" });
  } catch (error) {
    console.log("error while deleting product");
    res
      .status(500)
      .json({ message: `error while deleting product: ${error.message}` });
  }
});

export default router;
