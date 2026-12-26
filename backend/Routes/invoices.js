import express from "express";
import * as db from "../db.js";
import { redisPublisher } from "../index.js";

const router = express.Router();

//handler to create new invoice;
router.post("/", async (req, res) => {
  const client = await db.getClient();
  try {
    const {invoice_number,invoice_date,transaction_type,total_amount_payable,payment_status,payment_mode,item_count,customer_id,associate_id,notes,mrp_amount,discount,tax_amount,store_id,original_invoice_id,refund_method} = req.body.invoiceDetails;
    const invoiceItemsDetails = req.body.invoiceItemsDetails;
    await client.query("BEGIN");
    const result = await client.query(
      `INSERT INTO invoices (invoice_number,invoice_date,transaction_type,total_amount_payable,payment_status,payment_mode,item_count,customer_id,associate_id,notes,mrp_amount,discount,tax_amount,store_id,original_invoice_id,refund_method) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16) returning id`,
      [
        invoice_number,new Date(invoice_date),transaction_type,total_amount_payable,payment_status,payment_mode,item_count,customer_id,associate_id,notes,mrp_amount,discount,tax_amount,store_id,original_invoice_id,refund_method
      ]
    );
    if(result.rows.length===0){
      throw new Error("error while inserting invoice info");
    }
    const id = result.rows[0].id;
    invoiceItemsDetails.forEach(async ({product_id,stock_item_id,mrp_amount,selling_amount,discount,tax_amount,sold_quantity,returned_quantity,return_reason}) => {
      const result = await client.query(
        `INSERT INTO invoice_items (invoice_id,product_id,stock_item_id,mrp_amount,selling_amount,discount,tax_amount,sold_quantity,returned_quantity,return_reason) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
        [
          id,product_id,stock_item_id,mrp_amount,selling_amount,discount,tax_amount,sold_quantity,returned_quantity,return_reason
        ]
      );
      if (result === 0) {
        throw new Error("error while inserting invoice Items");
      }
    });
    await client.query("COMMIT");
    redisPublisher.publish('sale_updates',{action:'create',storeId:req.storeId,item:{...req.body.invoiceDetails}})
    res.status(201).json({ id: result.rows[0].id });
  } catch (error) {
    await client.query("ROLLBACK");
    res.status(500).json({ error: error.message });
    console.log("error: ", error);
  } finally {
    if (client) {
      await client.release();
    }
  }
});

//handler for fetching invoice info based on id;
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) {
      return res.status(400).json({ message: "Invalid Invoice ID" });
    }
    const result = await db.query(`
                          SELECT iv.*, ARRAY_AGG(ivit.*) AS invoice_items, a.name AS associate_name
                          FROM 
                            invoices iv
                            WHERE iv.id = ($1)
                          LEFT JOIN 
                            invoice_items ivit ON ivit.invoice_id = iv.id
                          LEFT JOIN 
                            associates a ON a.id=iv.associate_id
                          GROUP BY iv.id`, [id]);
    return res
      .status(200)
      .json(result.rows[0]);
  } catch (error) {
    return res
      .status(500)
      .json({ error: `An error occured: ${error.message}` });
  }
});

//handler for fetching invoices' info based on various filters;
router.get("/", async (req, res) => {
  try {
    const {invoiceNumbers,invoiceDateRange, transactionTypes, totalAmountPayableRange,paymentStatuses,paymentModes, itemCountRange, customerNames, associateNames, mrpAmountRange,discountRange,taxAmountRange, storeIds,refundMethods,productIds,stockItemIds} =
      req.query;
    // const tempQuery=`
    //                   SELECT 
    //                     iv.invoice_number,
    //                     iv.invoice_date,
    //                     iv.transaction_type,
    //                     iv.total_amount_payable,
    //                     iv.item_count,
    //                     c.name AS customer_name,
    //                     a.name AS associate_name,
    //                     st.store_code,
    //                   FROM 
    //                     invoices iv
    //                   JOIN
    //                     customers c ON iv.customer_id = c.id
    //                   JOIN 
    //                     associates a ON iv.associate_id = a.id
    //                   JOIN
    //                     stores st ON iv.store_id = st.id
    //                   WHERE 
    //                     iv.deleted_at IS NULL
    //                     AND iv.invoice_number IN ($1)
    //                     AND iv.invoice_date BETWEEN ($2) AND ($3)
    //                     AND iv.transaction_type IN ($4)
    //                     AND iv.total_amount_payable BETWEEN ($5) AND ($6)
    //                     AND iv.payment_status IN ($7)
    //                     AND iv.payment_mode IN ($8)
    //                     AND iv.item_count BETWEEN ($9) AND ($10)
    //                     AND c.name IN ($11)
    //                     AND a.name IN ($12)
    //                     AND iv.mrp_amount BETWEEN ($13) AND ($14)
    //                     AND iv.discount BETWEEN ($15) AND ($16)
    //                     AND iv.tax_amount BETWEEN ($17) AND ($18)
    //                     AND iv.store_id IN ($19)
    //                     AND iv.refund_method IN ($20)
    //                     AND 
    //                       EXISTS (
    //                         SELECT 1 
    //                         FROM invoice_items ivit
    //                         WHERE ivit.invoice_id = iv.id
    //                         AND ivit.product_id IN ($21)
    //                         AND ivit.stock_item_id IN ($22)
    //                       )`
    let query = `
               SELECT 
                        iv.invoice_number,
                        iv.invoice_date,
                        iv.transaction_type,
                        iv.total_amount_payable,
                        iv.item_count,
                        c.name AS customer_name,
                        a.name AS associate_name,
                        st.store_code,
                      FROM 
                        invoices iv
                      JOIN
                        customers c ON iv.customer_id = c.id
                      JOIN 
                        associates a ON iv.associate_id = a.id
                      JOIN
                        stores st ON iv.store_id = st.id
                      WHERE 
                        iv.deleted_at IS NULL
    `
    const params = [];
    let paramsIdx = 1;
    if (invoiceNumbers) {
      query += ` AND iv.invoice_number IN ($${paramsIdx++})`;
      params.push(invoiceNumbers);
    }
    if (invoiceDateRange) {
      query += ` AND iv.invoice_date BETWEEN ($${paramsIdx++}) AND ($${paramsIdx++})`;
      params.push(new Date(invoiceDateRange.start), new Date(invoiceDateRange.end));
    }
    if (transactionTypes) {
      query += ` AND iv.transaction_type IN ($${paramsIdx++})`;
      params.push(transactionTypes);
    }
    if (totalAmountPayableRange) {
      query += ` AND iv.total_amount_payable BETWEEN ($${paramsIdx++}) AND ($${paramsIdx++})`;
      params.push(totalAmountPayableRange.start, totalAmountPayableRange.end);
    }
    if (paymentStatuses) {
      query += ` AND iv.payment_status IN ($${paramsIdx++})`;
      params.push(paymentStatuses);
    }
    if (paymentModes) {
      query += ` AND iv.payment_mode IN ($${paramsIdx++})`;
      params.push(paymentModes);
    }
    if (itemCountRange) {
      query += ` AND iv.item_count BETWEEN ($${paramsIdx++}) AND ($${paramsIdx++})`;
      params.push(itemCountRange.start, itemCountRange.end);
    }
    if (customerNames) {
      query += ` AND c.name IN ($${paramsIdx++})`;
      params.push(customerNames);
    }
    if (associateNames) {
      query += ` AND a.name IN ($${paramsIdx++})`;
      params.push(associateNames);
    }
    if (mrpAmountRange) {
      query += ` AND iv.mrp_amount BETWEEN ($${paramsIdx++}) AND ($${paramsIdx++})`;
      params.push(mrpAmountRange.start, mrpAmountRange.end);  
    }
    if (discountRange) {
      query += ` AND iv.discount BETWEEN ($${paramsIdx++}) AND ($${paramsIdx++})`;
      params.push(discountRange.start, discountRange.end);  
    }
    if (taxAmountRange) {
      query += ` AND iv.tax_amount BETWEEN ($${paramsIdx++}) AND ($${paramsIdx++})`;
      params.push(taxAmountRange.start, taxAmountRange.end);  
    }
    if (storeIds) {
      query += ` AND iv.store_id IN ($${paramsIdx++})`;
      params.push(storeIds);
    }
    if (refundMethods) {
      query += ` AND iv.refund_method IN ($${paramsIdx++})`;
      params.push(refundMethods);
    }
    query+=`
                      AND 
                          EXISTS (
                            SELECT 1 
                            FROM invoice_items ivit
                            WHERE ivit.invoice_id = iv.id
    `
    if (productIds) {
      query += ` AND ivit.product_id IN ($${paramsIdx++})`;
      params.push(productIds);
    }
    if(stockItemIds){
      query += ` AND ivit.stock_item_id IN ($${paramsIdx++})`;
      params.push(stockItemIds);
    }
    query+=`)`
    const result = await db.query(query, params);
    if (result.rows.length === 0) {
      return res
        .status(404)
        .json({
          message: "Invoices with this filter selection does not exist",
        });
    }
    return res.status(200).json( result.rows );
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//handler for updating the invoice info. and does not support updating of invoice_items; 
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const modifiedFields = req.body.modifiedFields;
    const fields = Object.keys(modifiedFields);
    const values = Object.values(modifiedFields);
    const setClause = fields
      .map((item, index) => `${item}=$${index + 1}`)
      .join(", ");
    const result = await db.query(
      `UPDATE invoices SET ${setClause} WHERE id=$${fields.length + 1} RETURNING *`,
      [...values, id]
    );
    if (result === 0) {
      throw new Error("error updating invoice Info");
    }
    redisPublisher.publish('sale_updates',{action:'update',storeId:req.storeId,item:{...result.rows[0]}})
    return res
      .status(200)
      .json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.log("error: ", error);
  }
});

//handler for updating invoice_items only
router.put('/items/:id',async(req,res)=>{
  try{
    const id=req.params.id;
    const modifiedFields = req.body.modifiedFields;
    const fields = Object.keys(modifiedFields);
    const values = Object.values(modifiedFields);
    const setClause = fields
      .map((item, index) => `${item}=$${index + 1}`)
      .join(", ");
      const result = await db.query(
        `UPDATE invoice_items SET ${setClause} where id=($${fields.length + 1}) RETURNING *`,
        [
          ...values,id
        ]
      );
      if (result === 0) {
        throw new Error("error while updating invoiceItems");
      }
      redisPublisher.publish('sale_updates',{action:'updateInvoiceItems',storeId:req.storeId,item:{...result.rows[0]}})
    return res.status(200).json(result.rows[0])
  }
  catch(error){
    console.log("error: ", error);
    return res.status(500).json({ error: error.message });
  }
})

//handler for deleting invoice
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = db.query("UPDATE invoices SET deleted_at = NOW() WHERE id=($1)", [
      id,
    ]);
    if (result === 0) {
      return res.status(404).json({ message: "this invoice does not exist" });
    }
    redisPublisher.publish('sale_updates',{action:'delete',storeId:req.storeId,item:{id:id}})
    return res.status(200).json({ message: "invoice deleted successfully" });
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ error: error.message });
  }
});

//handler for deleting invoice_items
router.delete("/items/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = db.query("UPDATE invoices_items SET deleted_at = NOW() WHERE id=($1)", [
      id,
    ]);
    if (result === 0) {
      return res.status(404).json({ message: "this invoice_item does not exist" });
    }
    redisPublisher.publish('sale_updates',{action:'deleteInvoiceItems',storeId:req.storeId,item:{id:id}})
    return res.status(200).json({ message: "invoice_item deleted successfully" });
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ error: error.message });
  }
});


export default router;
