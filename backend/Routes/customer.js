import express from "express";
import * as db from "../db.js";
import { redisPublisher } from "../index.js";

const router = express.Router();
console.log("in customers.js")
//endpoint for creating customer account
router.post("/create", async (req, res) => {
  try {
    const {
      name,
      phone_number,
      street_address,
      town_id,
      city_id,
      state_id,
      preferred_language_id,
      marketing_consent,
      communication_preference,
      gender_type_id,
      age_group_id,
      email,
      notes,
      cust_type_id,
      dob,
      anniversary,
    } = req.body;
    console.log("printing here in create: "+JSON.stringify(req.body))
    return res.status(201).json({id:'456'})
    // eslint-disable-next-line no-unreachable
    const result = await db.query(
      "INSERT INTO customers (name,phone_number,street_address,town_id,city_id,state_id,preferred_language_id,marketing_consent,communication_preference,gender_type_id,age_group_id,email,notes,cust_type_id,dob,anniversary) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16) returning id ",
      [
        name,
        phone_number,
        street_address,
        town_id,
        city_id,
        state_id,
        preferred_language_id,
        marketing_consent,
        communication_preference,
        gender_type_id,
        age_group_id,
        email,
        notes,
        cust_type_id,
        dob,
        anniversary,
      ]
    );
    if (result.rows.length === 0) {
      throw new Error("could not insert customer info");
    }
    redisPublisher.publish('customer_updates',{action:'create',storeId:req.storeId,item:{id:result.rows[0].id,...req.body}})
    return res.status(201).json({ id: result.rows[0].id });
  } catch (error) {
    console.error("Error creating customer account:", error);
    return res
      .status(500)
      .json({ error: `An error occured: ${error.message}` });
  }
});

//handler for fetching customer accounts based on id;
router.get("/id/:id", async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) {
      return res.status(400).json({ message: "Invalid customer id" });
    }
    return res.status(200).json({
      id:456,
      name:"tanishq",
      phone_number:"9896100789",
      street_address:'#b2/90, gali peer wali',
      town: '',
      city:'sirsa',
      state:'haryana',
      preferred_language:'english',
      marketing_consent:'yes',
      communication_preference:'email',
      gender:'male',
      age_group:'18-25',
      email:'tanishqgarg002@gmail.com',
      notes: 'how areiethieh, hello hello. Do not do.., hello hello',
      customer_type:'regular',
      dob:'2003-08-06',
      anniversary:'',
      items_bought:8,
      items_returned:1,
      last_purchase_date:'2025-04-01',
      first_purchase_date: '2023-04-01',
      total_spent:5689.6,
      loyalty_points:10,
      created_at:'2023-04-01',
      average_order_value:930.5,
      town_id:123,
      city_id:234,
      state_id:345,
      preferred_language_id:456,
      gender_type_id:123,
      age_group_id:235,
      cust_type_id:852
    })

    // eslint-disable-next-line no-unreachable
    const result = await db.query(
      `
                    SELECT
                        c.id,
                        c.name,
                        c.phone_number,
                        c.street_address,
                        COALESCE(t.name, 'N/A') AS town,
                        COALESCE(cty.name, 'N/A') AS city,
                        COALESCE(s.name, 'N/A') AS state,
                        COALESCE(pl.name, 'N/A') AS preferred_language,
                        c.marketing_consent,
                        c.communication_preference,
                        COALESCE(g.name, 'N/A') AS gender,
                        COALESCE(ag.name, 'N/A') AS age_group,
                        c.email,
                        c.notes,
                        COALESCE(ctype.name, 'N/A') AS customer_type,
                        c.dob,
                        c.anniversary,
                        c.bought_item_count AS items_bought,
                        c.returned_item_count AS items_returned,
                        c.last_purchase_date,
                        c.first_purchase_date,
                        c.total_spent,
                        c.loyalty_points,
                        c.created_at,
                        CASE
                            WHEN (c.bought_item_count - c.returned_item_count) > 0 THEN c.total_spent / (c.bought_item_count - c.returned_item_count)
                            ELSE 0.00
                        END AS average_order_value
                        c.town_id,
                        c.city_id,
                        c.state_id,
                        c.preferred_language_id,
                        c.gender_type_id,
                        c.age_group_id,
                        c.cust_type_id
                    FROM
                        customers c
                    LEFT JOIN
                        towns t ON c.town_id = t.id
                    LEFT JOIN
                        cities cty ON c.city_id = cty.id
                    LEFT JOIN
                        states s ON c.state_id = s.id
                    LEFT JOIN
                        preferred_languages pl ON c.preferred_language_id = pl.id
                    LEFT JOIN
                        gender_types g ON c.gender_type_id = g.id
                    LEFT JOIN
                        age_groups ag ON c.age_group_id = ag.id
                    LEFT JOIN
                        customer_types ctype ON c.cust_type_id = ctype.id
                    WHERE c.id = $1;
                    `,
      [id]
    );
    return res.json(result.rows[0]);
  } catch (error) {
    return res
      .status(500)
      .json({ error: `An error occured: ${error.message}` });
  }
});

//handler for fetching customer accounts based on partial phone number;??????
router.get("/search", async (req, res) => {
  try {
    console.log("here, in customers.js backend")
    const phone_number = req.query.phone_number;
    const name = req.query.name;
    if (!phone_number && !name) {
      return res
        .status(400)
        .json({ message: "at least One of phone_number and name is required" });
    }
    return res.status(200).json([
      {id:123,name:"Tanishq",phone_number:"9896100789"},
      {id:235,name:"Teddy",phone_number:"7988418770"},
      {id:239,name:"Tidu",phone_number:"7988418089"},
      {id:666,name:"Trisha",phone_number:"6296100789"},
      {id:789,name:"Trisha",phone_number:"6239114139"}

    ])
    // console.log(!name, " : ", !phone_number)

    // eslint-disable-next-line no-unreachable
    let query = `
        SELECT 
          id,
          name,
          phone_number
        FROM 
          customers
        WHERE
          1=1
    `;
    const params = [];
    let paramsIdx = 1;
    if (phone_number) {
      query += ` AND phone_number ILIKE '%' || $${paramsIdx++} || '%'`;
      params.push(phone_number);
    }
    if (name) {
      query += ` AND name ILIKE '%' || $${paramsIdx} || '%'`;
      params.push(name);
    }
    query+=` LIMIT 5`
    const result = await db.query(query, params);
    return res.status(200).json(result.rows);
  } catch (error) {
    return res
      .status(500)
      .json({ error: `An error occured: ${error.message}` });
  }
});

//handler for filtering cust. accnts. based on various filters;
router.get("/", async (req, res) => {
  try {
    const {
      townIds,
      cityIds,
      stateIds,
      preferredLanguageIds,
      marketingConsent,
      communicationPreferences,
      genderTypeIds,
      ageGroupIds,
      custTypeIds,
      dob,
      anniversary,
      returnedItemCount,
      boughtItemCount,
      lastPurchasedDate,
      totalSpent,
      loyaltyPoints,
      createdInRange,
    } = req.query;
    // const tempQuery=`
    //                 SELECT
    //                     c.id,
    //                     c.name,
    //                     c.phone_number,
    //                     COALESCE(c.street_address,'N/A') AS street_address,
    //                     COALESCE(t.name,'N/A') AS town_name,
    //                     COALESCE(cty.name,'N/A') AS city_name,
    //                     c.bought_item_count,
    //                     c.returned_item_count
    //                 FROM
    //                     customer c
    //                     WHERE
    //                         c.deleted_at IS NULL
    //                         AND c.town_id IN ($1)
    //                         AND c.city_id IN ($2)
    //                         AND c.state_id IN ($3)
    //                         AND c.preferred_language_id IN ($4)
    //                         AND c.marketing_consent = ($5)
    //                         AND c.communication_preference IN ($6)
    //                         AND c.gender_type_id IN ($7)
    //                         AND c.age_group_id IN ($8)
    //                         AND c.cust_type_id IN ($9)
    //                         AND c.dob >= ($10)
    //                         AND c.dob <= ($11)
    //                         AND c.anniversary >= ($12)
    //                         AND c.anniversary <= ($13)
    //                         AND c.returned_item_count >= ($14)
    //                         AND c.returned_item_count <= ($15)
    //                         AND c.bought_item_count >= ($16)
    //                         AND c.bought_item_count <= ($17)
    //                         AND c.last_purchase_date >= ($18)
    //                         AND c.last_purchase_date <= ($19)
    //                         AND c.total_spent >= ($20)
    //                         AND c.total_spent <= ($21)
    //                         AND c.loyalty_points >= ($22)
    //                         AND c.created_at >= ($23)
    //                         AND c.created_at <= ($24)
    //                 JOIN
    //                     towns t ON c.town_id=t.id
    //                 JOIN
    //                     cities cty ON c.city_id=cty.id
    //                 `;
    let query = `
                    SELECT 
                        c.id, 
                        c.name, 
                        c.phone_number, 
                        COALESCE(c.street_address,'N/A') AS street_address,
                        COALESCE(t.name,'N/A') AS town_name,
                        COALESCE(cty.name,'N/A') AS city_name,
                        c.bought_item_count,
                        c.returned_item_count
                    FROM 
                        customer c
                        WHERE
                            c.deleted_at IS NULL
    `;
    const params = [];
    let paramsIdx = 1;
    if (townIds) {
      query += ` AND c.town_id IN ($${paramsIdx++})`;
      params.push(townIds);
    }
    if (cityIds) {
      query += ` AND c.city_id IN ($${paramsIdx++})`;
      params.push(cityIds);
    }
    if (stateIds) {
      query += ` AND c.state_id IN ($${paramsIdx++})`;
      params.push(stateIds);
    }
    if (preferredLanguageIds) {
      query += ` AND c.preferred_language_id IN ($${paramsIdx++})`;
      params.push(preferredLanguageIds);
    }
    if (marketingConsent) {
      query += ` AND c.marketing_consent = ($${paramsIdx++})`;
      params.push(marketingConsent);
    }
    if (communicationPreferences) {
      query += ` AND c.communication_preference IN ($${paramsIdx++})`;
      params.push(communicationPreferences);
    }
    if (genderTypeIds) {
      query += ` AND c.gender_type_id IN ($${paramsIdx++})`;
      params.push(genderTypeIds);
    }
    if (ageGroupIds) {
      query += ` AND c.age_group_id IN ($${paramsIdx++})`;
      params.push(ageGroupIds);
    }
    if (custTypeIds) {
      query += ` AND c.cust_type_id IN ($${paramsIdx++})`;
      params.push(custTypeIds);
    }
    if (communicationPreferences) {
      query += ` AND c.communication_preference IN ($${paramsIdx++})`;
      params.push(communicationPreferences);
    }
    if (dob) {
      query += ` AND c.dob >= ($${paramsIdx++}) AND c.dob <= ($${paramsIdx++})`;
      params.push(new Date(dob.startDate), new Date(dob.endDate));
    }
    if (anniversary) {
      query += ` AND c.anniversary >= ($${paramsIdx++}) AND c.anniversary <= ($${paramsIdx++})`;
      params.push(
        new Date(anniversary.startDate),
        new Date(anniversary.endDate)
      );
    }
    if (returnedItemCount) {
      query += ` AND c.returned_item_count >= ($${paramsIdx++}) AND c.returned_item_count <= ($${paramsIdx++})`;
      params.push(returnedItemCount.start, returnedItemCount.end);
    }
    if (boughtItemCount) {
      query += ` AND c.bought_item_count >= ($${paramsIdx++}) AND c.bought_item_count <= ($${paramsIdx++})`;
      params.push(boughtItemCount.start, boughtItemCount.end);
    }
    if (lastPurchasedDate) {
      query += ` AND c.last_purchase_date >= ($${paramsIdx++}) AND c.last_purchase_date <= ($${paramsIdx++})`;
      params.push(
        new Date(lastPurchasedDate.startDate),
        new Date(lastPurchasedDate.endDate)
      );
    }
    if (totalSpent) {
      query += ` AND c.total_spent >= ($${paramsIdx++}) AND c.total_spent <= ($${paramsIdx++})`;
      params.push(totalSpent.start, totalSpent.end);
    }
    if (loyaltyPoints) {
      query += ` AND c.loyalty_points >= ($${paramsIdx++}) AND c.loyalty_points <= ($${paramsIdx++})`;
      params.push(loyaltyPoints.start, loyaltyPoints.end);
    }
    if (createdInRange) {
      query += ` AND c.created_at >= ($${paramsIdx++}) AND c.created_at <= ($${paramsIdx++})`;
      params.push(
        new Date(createdInRange.startDate),
        new Date(createdInRange.endDate)
      );
    }
    const result = await db.query(query, params);
    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "customer accounts with this filter selection does not exist",
      });
    }
    return res.status(200).json(result.rows);
  } catch (error) {
    return res
      .status(500)
      .json({ error: `An error occured: ${error.message}` });
  }
});

//handler for updating customer info
router.put("/update/:id", async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) {
      return res.status(400).json({ message: "Invalid customer id" });
    }

    const modifiedFields = req.body.modifiedFields;
    // const pt=undefined
    // console.log(pt.trim())
    console.log('printing this in update: ',JSON.stringify(req.body.modifiedFields))
    return res.json({done:'all done'})
    // eslint-disable-next-line no-unreachable
    const fields = Object.keys(modifiedFields);
    const values = Object.values(modifiedFields);
    const setClause = fields
      .map((item, index) => `${item}=$${index + 1}`)
      .join(", ");
    const result = await db.query(
      `UPDATE customers SET ${setClause} WHERE id=$${
        fields.length + 1
      } RETURNING *`,
      [...values, id]
    );
    if (result === 0) {
      return res.status(404).json({ error: "Customer with this id not found" });
    }
    redisPublisher.publish('customer_updates',{action:'update',storeId:req.storeId,item:{...result.rows[0]}})
    return res.status(200).json(result.rows[0]);
  } catch (error) {
    return res
      .status(500)
      .json({ error: `An error occured: ${error.message}` });
  }
});

//handler for deleting customer account
router.delete("/:id", async (req, res) => {
  try {
    const cid = req.params.id;
    if (!cid) {
      return res.status(400).json({ message: "Invalid customer id" });
    }
    const result = await db.query(
      "UPDATE customers SET deleted_at = NOW() where id=($1)",
      [cid]
    );
    if (result === 0) {
      return res
        .status(404)
        .json({ message: "customer account with this id does not exist" });
    }
    redisPublisher.publish('customer_updates',{action:'delete',storeId:req.storeId,item:{id:cid}})
    return res
      .status(204)
      .json({ message: "customer account deleted successfully" });
  } catch (error) {
    return res.status(500).json({
      message: `Some internal server error occured while deleting customer account: ${error.message}`,
    });
  }
});

export default router;
