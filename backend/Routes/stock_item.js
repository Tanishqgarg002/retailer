import express from "express";
import * as db from "../db.js";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

//handler for creating stock_item
router.post("/", async (req, res) => {
  const client = await db.getClient();
  const { sku, product_id, quantity, price, color_ids } = req.body;
  if (!sku || !product_id || !quantity || !price || !color_ids) {
    return res.status(400).json({ message: "Invalid stock item data" });
  }
  try {
    const result = await client.query(
      "INSERT INTO stock_items (sku, product_id, quantity, price) VALUES ($1, $2, $3, $4) RETURNING id",
      [sku, product_id, quantity, price]
    );
    if (result.rows.length === 0) {
      throw new Error("no insertion");
    }
    const stockItemId = result.rows[0].id;
    for (const colorId of color_ids) {
      const result = await client.query(
        "INSERT INTO stock_items_colors (stock_item_id, color_id) VALUES ($1, $2)",
        [stockItemId, colorId]
      );
      if (result.rows.length === 0) {
        throw new Error("no insertion");
      }
    }
    return res.status(201).json(result.rows[0]);
  } catch (error) {
    console.log(`An error occurred while creating stock item: ${error}`);
    return res.status(500).json({ error: `An error occurred: ${error}` });
  }
});

//handler for handling requests for fetching all the variants of a particular product;
// router.get('product/:id',async (req,res)=>{
//   const id=req.params.id
//   if(!id){
//     return res.status(400).json({message:'Invalid product id'})
// }
//   try{
//     const result=await db.query('select s.*,ARRAY_AGG(c.name) as colors from stock_items s JOIN stock_items_colors sic ON s.id=sic.stock_item_id JOIN colors c ON c.id=sic.color_id GROUP BY s.id where product_id=($1)',[id])
//     if(result.rows.length===0){
//       return res.status(404).json({message:'No variants for this product found'})
//     }
//     return res.status(200).json(result.rows)
//   }
//   catch(error){
//     console.log(`An error occured while fetching variants by product id: ${error}`)
//     return  res.status(500).json({ error: `An error occured: ${error}` });
//   }
// })

//handler for getting stock items based on various filters

router.get("/", async (req, res) => {
  // const Query=`SELECT
  //                           s.*,
  //                           ARRAY_AGG(c.name) AS colors
  //                       FROM
  //                           (SELECT *
  //                           FROM stock_items
  //                           WHERE sku IN ($1)
  //                             AND size_id IN ($2)
  //                             AND cost_price >= $3 AND cost_price <= $4
  //                             AND sold_quantity >= $5 AND sold_quantity <= $6
  //                             AND returned_quantity >= $7 AND returned_quantity <= $8
  //                             AND current_stock >= $9 AND current_stock <= $10
  //                           ) s
  //                       JOIN
  //                           stock_items_colors sic ON s.id = sic.stock_item_id
  //                       JOIN
  //                           colors c ON sic.color_id = c.id
  //                       WHERE
  //                           EXISTS (SELECT 1
  //                                   FROM products p
  //                                   WHERE p.id = s.product_id
  //                                     AND p.brand_id IN ($11)
  //                                     AND p.upper_material_id IN ($12)
  //                                     AND p.sole_material_id IN ($13)
  //                                     AND p.toe_shape_id IN ($14)
  //                                     AND p.closure_type_id IN ($15)
  //                                     AND p.heel_height_id IN ($16)
  //                                     AND p.season_id IN ($17)
  //                                     AND p.weight_type_id IN ($18)
  //                                     AND p.style_id IN ($19)
  //                                     AND p.gender_type_id IN ($20)
  //                                     AND EXISTS (
  //                                         SELECT 1
  //                                         FROM unnest($21::text[]) AS p_name)
  //                                         WHERE p.name ILIKE '%' || p_name || '%'
  //                                        )
  //                                     AND p.deleted_at IS NULL)
  //                           AND EXISTS (SELECT 1
  //                                       FROM products_categories pc
  //                                       JOIN products p_cat ON pc.product_id = p_cat.id
  //                                       WHERE p_cat.id = s.product_id
  //                                         AND pc.category_id IN ($21))
  //                           AND EXISTS (SELECT 1
  //                                       FROM products_age_groups pag
  //                                       JOIN products p_age ON pag.product_id = p_age.id
  //                                       WHERE p_age.id = s.product_id
  //                                         AND pag.age_group_id IN ($22))
  //                       GROUP BY
  //                           s.id, s.sku, s.product_id, s.size_id, s.cost_price, s.sold_quantity,
  //                           s.returned_quantity, s.current_stock, s.created_at, s.updated_at;`

  const {
    sizeIds,
    colorIds,
    priceRange,
    soldQuantityRange,
    returnedQuantityRange,
    currentStockRange,
    sku_s,
    soleMaterialIds,
    upperMaterialIds,
    toeShapeIds,
    closureTypeIds,
    heelHeightIds,
    seasonIds,
    weightTypeIds,
    styleIds,
    genderTypeIds,
    categoryIds,
    ageGroupIds,
    brandIds,
    productNames,
  } = req.query;
  let query = `SELECT s.id,size.name,s.cost_price,s.sku,s.current_stock, ARRAY_AGG(c.name) AS colors FROM
                            (SELECT *
                            FROM stock_items
                            WHERE 1=1`;
  const params = [];
  let paramsIdx = 1;
  if (sku_s) {
    query += ` AND sku IN ($${paramsIdx++})`;
    params.push(sku_s);
  }
  if (sizeIds) {
    query += ` AND size_id IN ($${paramsIdx++})`;
    params.push(sizeIds);
  }
  if (priceRange) {
    query += ` AND cost_price>=($${paramsIdx++}) AND cost_price<=($${paramsIdx++})`;
    params.push(priceRange.start, priceRange.end);
  }
  if (soldQuantityRange) {
    query += ` AND sold_quantity>=($${paramsIdx++}) AND sold_quantity<=($${paramsIdx++})`;
    params.push(soldQuantityRange.start, soldQuantityRange.end);
  }
  if (returnedQuantityRange) {
    query += ` AND returned_quantity>=($${paramsIdx++}) AND returned_quantity<=($${paramsIdx++})`;
    params.push(returnedQuantityRange.start, returnedQuantityRange.end);
  }
  if (currentStockRange) {
    query += ` AND current_stock>=($${paramsIdx++}) AND current_stock<=($${paramsIdx++})`;
    params.push(currentStockRange.start, currentStockRange.end);
  }
  query += `) s
                        JOIN
                            stock_items_colors sic ON s.id = sic.stock_item_id
                        JOIN
                            colors c ON sic.color_id = c.id
                        JOIN 
                            size ON size.id=s.size_id
                        WHERE 1=1`;
  if (colorIds) {
    query += ` AND c.id IN ($${paramsIdx++})`;
    params.push(colorIds);
  }
  query += ` AND EXISTS (SELECT 1
                                    FROM products p
                                    WHERE p.id = s.product_id`;
  if (brandIds) {
    query += ` AND p.brand_id IN ($${paramsIdx++})`;
    params.push(brandIds);
  }
  if (upperMaterialIds) {
    query += ` AND p.upper_material_id IN ($${paramsIdx++})`;
    params.push(upperMaterialIds);
  }
  if (soleMaterialIds) {
    query += ` AND p.sole_material_id IN ($${paramsIdx++})`;
    params.push(soleMaterialIds);
  }
  if (toeShapeIds) {
    query += ` AND p.toe_shape_id IN ($${paramsIdx++})`;
    params.push(toeShapeIds);
  }
  if (closureTypeIds) {
    query += ` AND p.closure_type_id IN ($${paramsIdx++})`;
    params.push(closureTypeIds);
  }
  if (heelHeightIds) {
    query += ` AND p.heel_height_id IN ($${paramsIdx++})`;
    params.push(heelHeightIds);
  }
  if (seasonIds) {
    query += ` AND p.season_id IN ($${paramsIdx++})`;
    params.push(seasonIds);
  }
  if (weightTypeIds) {
    query += ` AND p.weight_type_id IN ($${paramsIdx++})`;
    params.push(weightTypeIds);
  }
  if (styleIds) {
    query += ` AND p.style_id IN ($${paramsIdx++})`;
    params.push(styleIds);
  }
  if (genderTypeIds) {
    query += ` AND gender_type_id IN ($${paramsIdx++})`;
    params.push(genderTypeIds);
  }
  if (productNames) {
    query += ` AND EXISTS (
                    SELECT 1
                    FROM unnest($${paramsIdx++}::text[]) AS p_name
                    WHERE p.name ILIKE '%' || p_name || '%'    
                  )`;
    params.push(productNames);
  }
  query += ` AND p.deleted_at IS NULL)`;
  if (categoryIds) {
    query += ` AND EXISTS (SELECT 1
                        FROM products_categories pc
                        JOIN products p_cat ON pc.product_id = p_cat.id
                        WHERE p_cat.id = s.product_id
                          AND pc.category_id IN ($${paramsIdx++}))`;
    params.push(categoryIds);
  }
  if (ageGroupIds) {
    query += ` AND EXISTS (SELECT 1
                        FROM products_age_groups pag
                        JOIN products p_age ON pag.product_id = p_age.id
                        WHERE p_age.id = s.product_id
                          AND pag.age_group_id IN ($${paramsIdx++}))`;
    params.push(ageGroupIds);
  }

  query += ` GROUP BY s.id;`;
  try {
    const result = await db.query(query, params);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "No variants found" });
    }
    return res.status(200).json(result.rows);
  } catch (error) {
    console.log(`An error occured while fetching variants: ${error}`);
    return res.status(500).json({ message: `An error occured: ${error}` });
  }
});

router.get("/size_names",async(req,res)=>{
  try{
    const size_name=req.query.size_name
    if(!size_name){
      return res.status(400).json({message:'partial size name is required'})
    }
    console.log("in size_name request handler")
    return res.status(200).json([
      {id:'1',name:'UK 7'},
      {id:'2',name:'UK 8'},
      {id:'3',name:'UK 9'},
      {id:'4',name:'UK 10'},
      {id:'5',name:'UK 6'}
    ])
    // eslint-disable-next-line no-unreachable
    const result=await db.query(`
        SELECT 
          name,
          id
        FROM
          sizes
        WHERE
          name ILIKE '%'||($1)||'%'
        LIMIIT 5
      `,[size_name])
    return res.status(200).json({data:result.rows})
  }
  catch(error){
    return res.status(500).json({error:error})
  }
})

router.get("/color_names",async(req,res)=>{
  try{
    const color_name=req.query.color_name
    if(!color_name){
      return res.status(400).json({message:'partial color name is required'})
    }
    console.log("in color name request handler: ",color_name)
    return res.status(200).json([
      {id:'1',name:'navy'},
      {id:'2',name:'olive'},
      {id:'3',name:'red'},
      {id:'4',name:'magenta'},
      {id:'5',name:'purple'}
    ])
    // eslint-disable-next-line no-unreachable
    const result=await db.query(`
        SELECT 
          name,
          id
        FROM
          colors
        WHERE
          name ILIKE '%'||($1)||'%'
        LIMIIT 5
      `,[color_name])
    return res.status(200).json({data:result.rows})
  }
  catch(error){
    return res.status(500).json({error:error})
  }
})

router.get('/sku',async (req,res)=>{
  try{
    const sku=req.query.sku
    if(!sku){
      return res.status(400).json({message:'atleast partial sku is required'})
    }
    console.log("get request handler for sku: ",sku)
    return res.status(200).json([
      {id:'1',sku:'456',size:'UK 8',mrp:'1599',color:'blue',product_name:'Gliders'},
      {id:'2',sku:'456',size:'UK 8',mrp:'1599',color:'blue',product_name:'Gliders'},
      {id:'3',sku:'456',size:'UK 8',mrp:'1599',color:'blue',product_name:'Gliders'},
      {id:'4',sku:'456',size:'UK 8',mrp:'1599',color:'blue',product_name:'Gliders'},
      {id:'5',sku:'456',size:'UK 8',mrp:'1599',color:'blue',product_name:'Gliders'}
    ])
    // eslint-disable-next-line no-unreachable
    const result=await db.query(`
        SELECT 
          id,
          sku,
          sz.name AS size,
          cost_price AS mrp,
          c.name AS color,
          p.name AS product_name
        FROM 
          stock_items si
        JOIN 
          stock_item_colors sic ON si.id=sic.stock_item_id
        JOIN 
          colors c ON c.id=sic.color_id
        JOIN 
          products p ON p.id=si.product_id
        WHERE
          sku ILIKE '%' || ($1) || '%'
        LIMIT 5
      `,[sku])
    return res.status(200).json({data:result.rows})
  }
  catch(error){
    console.log("Error finding relevant sku's: ",error)
    return res.status(500).json({message:error})
  }
})

router.get('/color',async (req,res)=>{
  try{
    const productId=req.query.product_id
    
    if(!productId){
      return res.status(400).json({message:'product Id is required'})
    }
    console.log("in get request handler for color: ",productId)
    return res.status(200).json([
      {name:'blue',id:'123'},
      {name:'blue',id:'123'},
      {name:'blue',id:'123'},
      {name:'blue',id:'123'},
      {name:'blue',id:'123'}
    ])
    // eslint-disable-next-line no-unreachable
    const result=await db.query(`
        SELECT 
          c.name,
          c.id
        FROM
          colors c
        JOIN stock_item_colors sic ON sic.color_id=c.id
        JOIN stock_items si ON si.id=sic.stock_item_id
        JOIN products p ON p.id =si.product_id
        WHERE
          p.id=($1)
        LIMIT 5
      `,[productId])
    return res.status(200).json({data:result.rows})
  }
  catch(error){
    console.log("Error finding relevant colors: ",error)
    return res.status(500).json({message:error})
  }
})

router.get('/size',async (req,res)=>{
  try{
    const productId=req.query.product_id
    const colorId=req.query.color_id
    if(!productId || !colorId){
      return res.status(400).json({message:'product Id and color Id both are required'})
    }
    console.log('in get request handler for size: ',productId," ",colorId)
    return res.status(200).json([
      {name:'UK 8',id:'123'},
      {name:'UK 8',id:'123'},
      {name:'UK 8',id:'123'},
      {name:'UK 8',id:'123'},
      {name:'UK 8',id:'123'}
    ])
    // eslint-disable-next-line no-unreachable
    const result=await db.query(`
        SELECT DISTINCT
          sz.name,
          sz.id
        FROM 
          stock_item_colors sic
        JOIN stock_items si ON si.id=sic.stock_item_id
        JOIN size sz ON si.size_id=sz.id
        WHERE 
          sic.color_id=($1)
          AND si.product_id=($2)
        LIMIT 5
      `,[colorId,productId])
    return res.status(200).json({data:result.rows})
  }
  catch(error){
    console.log("Error finding relevant sizes: ",error)
    return res.status(500).json({message:error})
  }
})

router.get('/mrp',async (req,res)=>{
  try{
    const productId=req.query.product_id
    const colorId=req.query.color_id
    const sizeId=req.query.size_id
    if(!productId || !colorId || !sizeId){
      return res.status(400).json({message:'product Id, size Id and color Id all are required'})
    }
    console.log('in get request handler for mrp: ',productId," ",colorId," ",sizeId)
    return res.status(200).json([
      {mrp:'1699',id:'123',sku:'tennis-wh-8'},
      {mrp:'1699',id:'123',sku:'tennis-wh-8'},
      {mrp:'1699',id:'123',sku:'tennis-wh-8'},
      {mrp:'1699',id:'123',sku:'tennis-wh-8'},
      {mrp:'1699',id:'123',sku:'tennis-wh-8'}
    ])
    // eslint-disable-next-line no-unreachable
    const result=await db.query(`
        SELECT DISTINCT
          si.cost_price AS mrp,
          si.id,
          si.sku
        FROM 
          stock_item_colors sic 
        JOIN stock_items si ON si.id=sic.stock_item_id
        JOIN size sz ON si.size_id=sz.id
        WHERE
          sic.color_id=($1)
          AND si.product_id=($2)
          AND si.size_id=($3)
        LIMIT 5
      `,[colorId,productId,sizeId])
    return res.status(200).json({data:result.rows})
  }
  catch(error){
    console.log("Error finding relevant mrps: ",error)
    return res.status(500).json({message:error})
  }
})

//handler for retrieving complete details of the stock_items; (including info of corresponding product)
router.get('receipt_search/:stock_item_id',async (req,res)=>{
  const id=req.params.stock_item_id
  if(!id){
    return res.status(400).json({message:'Invalid stock item id'})
  }
  console.log("in receipt_search handler")
  return res.status(200).json({
    size:'UK 8',
    color:'red',
    mrp:'1299',
    gstPercent:'12'
  })

  // eslint-disable-next-line no-unreachable
  try{
    const result=await db.query(`
        SELECT s.current_stock,s.sold_quantity,s.returned_quantity,
        FROM stock_items s
        JOIN stock_items_colors sic ON s.id=sic.stock_item_id
        JOIN colors c ON c.id=sic.color_id
        JOIN products p ON p.id=s.product_id
        JOIN products_categories pc ON pc.product_id=p.id
        JOIN categories cat ON cat.id=pc.category_id
        JOIN products_age_groups pag ON pag.product_id=p.id
        JOIN age_groups ag ON ag.id=pag.age_group_id
        WHERE s.id IN ($1) AND
        p.deleted_at IS NULL AND
        GROUP BY s.id,p.id
        `,id)
    if(result.rows.length===0){
      return res.status(404).json({message:'No stock_item found'})
    }
    return res.status(200).json(result.rows[0])
  }
  catch(error){
    console.log(`An error occured while fetching stock_item by id: ${error}`)
    return res.status(500).json({message:`An error occured: ${error}`})
  }
})


//handler for updating stock item
router.put("/:id", async (req, res) => {
  const id = req.params.id;
  const { product_id, size_id, cost_price, sku, colors } = req.body;
  let client = db.getClient();
  let query = "UPDATE stock_items SET updated_at=NOW()";
  const params = [];
  let paramsIdx = 1;
  if (product_id) {
    query += ` , product_id=($${paramsIdx++})`;
    params.push(product_id);
  }
  if (size_id) {
    query += ` , size_id=($${paramsIdx++})`;
    params.push(size_id);
  }
  if (cost_price) {
    query += ` , cost_price=($${paramsIdx++})`;
    params.push(cost_price);
  }
  if (sku) {
    query += ` , sku=($${paramsIdx++})`;
    params.push(sku);
  }
  try {
    await client.query("BEGIN");
    const result = await client.query(query, params);
    if (result === 0) {
      throw new Error("updation failed");
    }
    if (colors) {
      await client.query(
        "DELETE * from stock_items_colors where stock_item_id=($1)",
        [id]
      );
      for (let color in colors) {
        const result = await client.query(
          "INSERT INTO stock_items_colors (color_id,stock_item_id) VALUES ($1,$2)",
          [color, id]
        );
        if (result === 0) {
          throw new Error("insertion of colors failed");
        }
      }
    }
    await client.query("COMMIT");
    res.json({ message: "updation of the stock_items succeded" });
  } catch (error) {
    await client.query("ROLLBACK");
    res.status(500).json({ error: `some error occured: ${error.message}` });
  } finally {
    if (client) {
      await client.release();
    }
  }
});

//handler for updating various quantity fields of stock_item
router.patch("/:stock_item_id", async (req, res) => {
  const id = req.params.stock_item_id;
  const { final_current_stock, final_sold_quantity, final_returned_quantity } =
    req.body;
  let query = "UPDATE stock_items SET updated_at=NOW()";
  let paramsIdx = 1;
  const params = [];
  if (final_current_stock) {
    query += ` , current_stock=($${paramsIdx++})`;
    params.push(final_current_stock);
  }
  if (final_sold_quantity) {
    query += ` , sold_quantity=($${paramsIdx++})`;
    params.push(final_sold_quantity);
  }
  if (final_returned_quantity) {
    query += ` , returned_quantity=($${paramsIdx++})`;
    params.push(final_returned_quantity);
  }
  query += ` where id=($${paramsIdx++}) RETURNING *`;
  params.push(id);
  try {
    const result = await db.query(query, params);
    if (result === 0) {
      res.status(400).json({ message: "quantity updation failed" });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({
      message: `Internal server Error while quanitity updation: ${error.message}`,
    });
  }
});

//handler for deleting stock item
router.delete("/:stock_item_id", async (req, res) => {
  try {
    const sid = req.params.stock_item_id;
    if (!sid) {
      return res
        .status(400)
        .json({ message: "Invalid product id or variant id" });
    }
    const result = await db.query(
      "UPDATE stock_items SET deleted_at = NOW() where id=$1",
      [sid]
    );
    if (result === 0) {
      return res.status(401).status({ message: "stock_item deletion failed" });
    }
    return res.status(200).json({ message: "stock_item deletion succeded" });
  } catch (error) {
    console.log("error while deleting stock_item");
    return res
      .status(500)
      .json({ message: `error while deleting stock item: ${error.message}` });
  }
});

export default router
