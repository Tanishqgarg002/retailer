import express from 'express'
import * as db from '../db.js'
import { redisPublisher } from '../index.js';



const router=express.Router()

router.get("/filter", async (req, res) => {
  // const Query=`SELECT
  //                           s.*,
  //                           ARRAY_AGG(c.name) AS colors
  //                       FROM
  //                           (
  //                               SELECT 
  //                                   *
  //                               FROM 
  //                                   stock_items
  //                               WHERE 
  //                                   id IN ($1)
  //                                   AND size_id IN ($2)
  //                                   AND cost_price>=($3) AND cost_price<=($4)
  //                           ) s
  //                       JOIN
  //                           (
  //                               SELECT 
  //                                   *
  //                               FROM 
  //                                   inventory
  //                               WHERE
  //                                   AND selling_price >= $3 AND selling_price <= $4
  //                                   AND sold_quantity >= $5 AND sold_quantity <= $6
  //                                   AND returned_quantity >= $7 AND returned_quantity <= $8
  //                                   AND stock_quantity >= $9 AND stock_quantity <= $10  
  //                                   AND store_id=($11)
  //                                   AND low_stock_threshold>=($12) AND low_stock_threshold<=($13)
  //                                   AND is_active=($14)
  //                                   AND reorder_level>=($15) AND reorder_level<=($16)
  //                                   AND last_sold_date>=($17) AND last_sold_date<=($18)
  //                                   AND reorder_quantity>=($19) AND reorder_quantity<=($20)
  //                                   AND storage_type ILIKE '%'||($21)||'%'
  //                                   AND lead_time_to_restock>=($22) AND lead_time_to_restock<=($23)
  //                                   AND demand_forecast>=($24) AND demand_forecast<=($25)
  //                                   AND days_in_stock>=($26) AND days_in_stock<=($27)
  //                           ) inv ON inv.stock_item_id=s.id                        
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
      skuIds,
      productNames,
      sizeIds,
      colorIds,
      minCurrentQuantity,
      maxCurrentQuantity,
      minCostPrice,
      maxCostPrice,
      brandIds,
      minSellingPrice,
      maxSellingPrice,
      minLastSoldDate,
            maxLastSoldDate,

      categoryIds,
      styleIds,
      ageGroupIds,
      seasonIds,
      soleMaterialIds,
      upperMaterialIds,
      weightTypeIds,
      heelHeightIds,
      genderTypeIds,
      closureTypeIds,
      toeShapeIds,
      minDaysInStock,
      maxDaysInStock,
      minSoldQuantity,
            maxSoldQuantity,

    minReturnedQuantity,
    maxReturnedQuantity,

    minLowStockThreshold,
        maxLowStockThreshold,

    minLeadTimeToRestock,
    maxLeadTimeToRestock,
    minReorderLevel,
        maxReorderLevel,
    minReorderQuantity,
        maxReorderQuantity,
    isActive,
    storeId,
  } = req.query;
  console.log('in for filter inventory: ',req.query)
  return res.status(200).json([
    {
      id: "1",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "2",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "3",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "4",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "5",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "6",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "7",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "8",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "9",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "10",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "1",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "2",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "3",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "4",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "5",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "6",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "7",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "8",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "9",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "10",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "1",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "2",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "3",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "4",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "5",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "6",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "7",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "8",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "9",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "10",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "1",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "2",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "3",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "4",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "5",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "6",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "7",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "8",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "9",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
    {
      id: "10",
      sku: "excitor-blk-8",
      productName: "Excitor",
      size: "UK 8",
      color: "Black",
      quantity: "4",
      mrp: "799",
      price: "720",
      category: "casual",
      style: "belly",
      soleMaterial: "pvc",
      upperMaterial: "canvas",
      heelHeight: "no",
    },
  ])
  // eslint-disable-next-line no-unreachable
  let query = `SELECT s.id,inv.id,size.name,s.cost_price,inv.selling_price,s.sku,inv.stock_quantity, ARRAY_AGG(c.name) AS colors FROM
                            (SELECT *
                            FROM stock_items
                            WHERE 1=1`;
  const params = [];
  let paramsIdx = 1;
  if (skuIds) {
    query += ` AND id IN ($${paramsIdx++})`;
    params.push(skuIds);
  }
  if (sizeIds) {
    query += ` AND size_id IN ($${paramsIdx++})`;
    params.push(sizeIds);
  }
  if (minCostPrice && maxCostPrice) {
    query += ` AND cost_price>=($${paramsIdx++}) AND cost_price<=($${paramsIdx++})`;
    params.push(minCostPrice, maxCostPrice);
  }
  query+=`
        ) s
                        JOIN
                            (
                                SELECT 
                                    *
                                FROM 
                                    inventory
                                WHERE
                                    1=1
         
  `
  if (minSellingPrice && maxSellingPrice) {
    query += ` AND selling_price>=($${paramsIdx++}) AND selling_price<=($${paramsIdx++})`;
    params.push(minSellingPrice, maxSellingPrice);
  }
  if (minSoldQuantity && maxSoldQuantity) {
    query += ` AND sold_quantity>=($${paramsIdx++}) AND sold_quantity<=($${paramsIdx++})`;
    params.push(minSoldQuantity, maxSoldQuantity);
  }
  if (minReturnedQuantity && maxReturnedQuantity) {
    query += ` AND returned_quantity>=($${paramsIdx++}) AND returned_quantity<=($${paramsIdx++})`;
    params.push(minReturnedQuantity, maxReturnedQuantity);
  }
  if (minCurrentQuantity && maxCurrentQuantity) {
    query += ` AND stock_quantity>=($${paramsIdx++}) AND stock_quantity<=($${paramsIdx++})`;
    params.push(minCurrentQuantity, maxCurrentQuantity);
  }
  if(storeId){
    query+=`AND store_id=($${paramsIdx++})`
    params.push(storeId)
  }
  if(minLowStockThreshold && maxLowStockThreshold){
    query+=`AND low_stock_threshold>=($${paramsIdx++}) AND low_stock_threshold<=($${paramsIdx++})`
    params.push(minLowStockThreshold,maxLowStockThreshold)
  }
  if(isActive){
    query+=`AND is_active=($${paramsIdx++})`
    params.push(isActive)
  }
  if(minReorderLevel && maxReorderLevel){
    query+=`AND reorder_level>=($${paramsIdx++}) AND reorder_level<=($${paramsIdx++})`
    params.push(minReorderLevel,maxReorderLevel)
  }
  if(minLastSoldDate && maxLastSoldDate){
    query+=`AND last_sold_date>=($${paramsIdx++}) AND last_sold_date<=($${paramsIdx++})`
    params.push(minLastSoldDate,maxLastSoldDate)
  }
  if(minReorderQuantity && maxReorderQuantity){
    query+=`AND reorder_quantity>=($${paramsIdx++}) AND reorder_quantity<=($${paramsIdx++})`
    params.push(minReorderQuantity,maxReorderQuantity)
  }
  if(minLeadTimeToRestock && maxLeadTimeToRestock){
    query+=`AND lead_time_to_restock>=($${paramsIdx++}) AND lead_time_to_restock<=($${paramsIdx++})`
    params.push(minLeadTimeToRestock,maxLeadTimeToRestock)
  }
  if(minDaysInStock && maxDaysInStock){
    query+=`AND days_in_stock>=($${paramsIdx++}) AND days_in_stock<=($${paramsIdx++})`
    params.push(minDaysInStock,maxDaysInStock)
  }
  query += `
                    ) inv ON inv.stock_item_id=s.id  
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
      return res.status(404).json({ message: "no inventory item found with this filter selection" });
    }
    return res.status(200).json(result.rows);
  } catch (error) {
    console.log(`An error occured while filtering inventory items: ${error}`);
    return res.status(500).json({ message: `An error occured: ${error}` });
  }
});

router.get('/quantity',async (req,res)=>{
    try{
        const stock_item_id=req.query.stock_item_id
        const store_id=req.query.store_id
        if(!stock_item_id || !store_id){
            return res.status(400).json({message:'stock_item_id and store_id are required'})
        }
        console.log('in get request handler for quantity: ',stock_item_id," ",store_id)
        return res.status(200).json(
            {quantity:23,id:'456'}           
        )
        // eslint-disable-next-line no-unreachable
        const result=db.query(`
                SELECT 
                    inv.quantity,
                    inv.id
                FROM 
                    inventory inv
                WHERE
                    inv.stock_item_id=($1)
                    AND inv.store_id=($2)
                LIMIT 1
            `,[stock_item_id,store_id])
        return res.status(200).json({data:result.rows[0]})
    }
    catch(error){
        console.log('Error fetching quantity: ',error)
        return res.status(500).json({error:error})
    }
})

router.patch('/quantityUpdate',async (req,res)=>{
    let client
    try{
        const data=req.body.inventoryUpdateData
        if(!data){
            return res.status(400).json({message:'inventoryUpdateData is required'})
        }

        console.log("printing here: data: ",data)
        return res.status(200).json({message:'everything fine'})
        // eslint-disable-next-line no-unreachable
        client=await db.getClient()
        client.query('BEGIN')
        const stockItemUpdateData=[]
        for(const item in data){
            const result=await client.query(`
                    UPDATE 
                        inventory
                    SET 
                        stock_quantity=($1)
                    WHERE
                        id=($2)
                `,[item.final_quantity,item.inventoryId])
            if(result!==0){
                throw new Error('inventory quantity updation failed')
            }
            const result1=await client.query(`
                    SELECT 
                        current_stock
                    FROM 
                        stock_items
                    WHERE
                        id=($1)
                `,[item.stockItemId])
            if(result1.rows.length===0){
                throw new Error('error fetching stock items quantity')
            }
            stockItemUpdateData.push({id:item.stockItemId,final_quantity:result1.rows[0].current_stock+item.final_quantity})
        };
        // eslint-disable-next-line no-unreachable
        for(const item in stockItemUpdateData){
            const result=await client.query(`
                    UPDATE
                        stock_items
                    SET
                        current_stock=($1)
                    WHERE 
                        id=($2)
                `,[item.id,item.final_quantity])
            if(result!==0){
                throw new Error('error updating stock items quantity')
            }
          }
          await client.query('COMMIT')
          for(const item in stockItemUpdateData){
            redisPublisher.publish('inventory_updates',{action:'update',storeId:req.storeId,item:{id:item.id,current_stock:item.final_quantity}})
          }
        return res.status(200).json({message:'quantity update successful'})
    }
    catch(error){
        await client.query('ROLLBACK')
        console.log("error occured while updating inventory quantity: ",error)
        return res.status(500).json({error:error})
    }
    finally{
        if(client){
            await client.release()
        }
    }
})

export default router