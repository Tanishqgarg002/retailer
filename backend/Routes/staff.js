import express from "express";
import * as db from "../db.js";

const router = express.Router();

// Create request handler
router.post("/", async (req, res) => {
  try {
    const {
      employee_id,
      name,
      dob,
      phone_number,
      street_address,
      town_id,
      city_id,
      state_id,
      preferred_language_id,
      anniversary,
      email,
      joining_date,
      role,
      salary,
      total_sales,
      reports_to_id,
      employment_status,
      termination_date,
      termination_reason,
      target_sales,
      performance_rating,
      emergency_contact_name,
      emergency_phone_number,
      notes,
      store_id,
    } = req.body;

    const query = `
            INSERT INTO staff (employee_id, name, dob, phone_number, street_address, town_id, city_id, state_id, preferred_language_id, anniversary, email, joining_date, role, salary, total_sales, reports_to_id, employment_status, termination_date, termination_reason, target_sales, performance_rating, emergency_contact_name, emergency_phone_number, notes, store_id, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW()) RETURNING id
        `;
    const values = [
      employee_id,
      name,
      new Date(dob),
      phone_number,
      street_address,
      town_id,
      city_id,
      state_id,
      preferred_language_id,
      new Date(anniversary),
      email,
      new Date(joining_date),
      role,
      salary,
      total_sales,
      reports_to_id,
      employment_status,
      termination_date,
      termination_reason,
      target_sales,
      performance_rating,
      emergency_contact_name,
      emergency_phone_number,
      notes,
      store_id,
    ];

    const result=await db.query(query, values);
    res.status(201).send({ message: "Associate created successfully", id:result.rows[0].id });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Retrieve complete info by ID request handler
router.get("id/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const query = `SELECT 
                        a.*,
                        t.name AS town_name,
                        c.name AS city_name,
                        s.name AS state_name,
                        pl.name AS preferred_language_name,
                        aa.name AS reports_to_name,
                        st.store_code AS store_code
                    FROM 
                        staff a
                        WHERE id = ? 
                        AND deleted_at IS NULL
                    LEFT JOIN
                        towns t ON t.id=a.town_id
                    LEFT JOIN
                        cities c ON c.id=a.city_id
                    LEFT JOIN
                        states s ON s.id=a.state_id
                    LEFT JOIN 
                        preferred_languages pl ON pl.id=a.preferred_language_id
                    LEFT JOIN
                        staff aa ON aa.id=a.reports_to_id
                    LEFT JOIN
                        stores st ON st.id=a.store_id
                    `;
    const result = await db.query(query, [id]);

    if (result.rows.length===0) {
      return res.status(404).send({ message: "Associate not found" });
    }
    res.send(result.rows[0]);
  } catch (error) {
    console.error('Error filtering records by name:', error);
    return res.status(500).json({ error: `internal server error: ${error.message}` });   }
});

// request handler for searching based on partial name
router.get('/search',async(req,res)=>{
  try{
    const partialName=req.query.partial_name;
    if(!partialName){
      return res.status(400).json({error:'partial name is required'})
    }
    console.log('in staff handler for search by partial name')
    return res.status(200).json([
      {employee_id:"RaviB_sales",id:"123",name:"Ravi Kumar"},
      {employee_id:"RaviC_sales",id:"345",name:"Ravi Kumar"},
      {employee_id:"RaviD_sales",id:"456",name:"Ravi Kumar"},
      {employee_id:"RaviE_sales",id:"567",name:"Ravi Kumar"},
      {employee_id:"RaviF_sales",id:"789",name:"Ravi Kumar"}
    ])
    // eslint-disable-next-line no-unreachable
    const result=await db.query(`
        SELECT 
          employee_id,
          id,
          name
        FROM
          staff
        WHERE
          name ILIKE '%' || ($1) || '%'
        LIMIT 5
      `,partialName)
    return res.status(200).json(result.rows)
  }
  catch(error){
    return res.status(500).json({error:`internal server error occured: ${error}`})
  }
})

// Retrieve by filtering request handler
router.get("/filter", async (req, res) => {
  try {
    const {names,dobRange,phoneNumbers,townIds,cityIds,stateIds,preferredLanguageIds,anniversaryRange,joiningDateRange,roles,salaryRange,totalSalesRange,reportsToIds,statuses,terminationDateRange,targetSalesRange,storeIds} = req.query;
    // const tempQuery=`
    //           SELECT 
    //             a.employee_id,
    //             a.name,
    //             a.phone_number,
    //             COALESCE(c.name,'N/A') AS city_name,
    //             a.role,
    //             COALESCE(aa.name,'N/A') AS reports_to_name,
    //             a.employment_status,
    //             a.termination_date,
    //             a.performance_rating,
    //             s.store_code
    //           FROM
    //             staff a
    //           LEFT JOIN
    //             cities c ON c.id=a.city_id
    //           LEFT JOIN
    //             staff aa ON aa.id=a.reports_to_id
    //           LEFT JOIN
    //             stores s ON s.id=a.store_id                
    //           WHERE
    //               a.deleted_at IS NULL
    //               AND a.employee_id IN ($1)
    //               AND a.name IN ($2)
    //               AND a.dob BETWEEN ($3) AND ($4)
    //               AND a.phone_number IN ($5)
    //               AND a.town_id IN ($6)
    //               AND a.city_id IN ($7)
    //               AND a.state_id IN ($8)
    //               AND a.preferred_language_id IN ($9)
    //               AND a.anniversary BETWEEN ($10) AND ($11)
    //               AND a.joining_date BETWEEN ($12) AND ($13)
    //               AND a.role IN ($14)
    //               AND a.salary BETWEEN ($15) AND ($16)
    //               AND a.total_sales BETWEEN ($17) AND ($18)
    //               AND a.reports_to_id IN ($19) 
    //               AND a.employment_status IN ($20)
    //               AND a.termination_date BETWEEN ($21) AND ($22)
    //               AND a.target_sales BETWEEN ($23) AND ($24)
    //               AND a.store_id IN ($25)
    // `
    let query=`
              SELECT 
                a.employee_id,
                a.name,
                a.phone_number,
                COALESCE(c.name,'N/A') AS city_name,
                a.role,
                COALESCE(aa.name,'N/A') AS reports_to_name,
                a.employment_status,
                a.termination_date,
                a.performance_rating,
                s.store_code
              FROM
                staff a
              LEFT JOIN
                cities c ON c.id=a.city_id
              LEFT JOIN
                staff aa ON aa.id=a.reports_to_id
              LEFT JOIN
                stores s ON s.id=a.store_id                
              WHERE
                  a.deleted_at IS NULL
    `
    const params=[]
    let paramsIdx=1
    if(names){
      query+=` AND EXISTS(
                SELECT 1
                FROM unnest($${paramsIdx++}::text[]) AS name
                WHERE a.name ILIKE '%' || name || '%'
      )`
      params.push(names)
    }
    if(dobRange){
      query+=` AND a.dob BETWEEN ($${paramsIdx++}) AND ($${paramsIdx++})`
      params.push(new Date(dobRange.startDate),new Date(dobRange.endDate))
    }
    if(phoneNumbers){
      query+=` AND EXISTS(
                SELECT 1
                FROM unnest($${paramsIdx++}::text[]) AS phone_number
                WHERE a.phone_number ILIKE '%' || phone_number || '%')`
      params.push(phoneNumbers)
    }
    if(townIds){
      query+=` AND a.town_id IN ($${paramsIdx++})`
      params.push(townIds)
    }
    if(cityIds){
      query+=` AND a.city_id IN ($${paramsIdx++})`
      params.push(cityIds)
    }
    if(stateIds){
      query+=` AND a.state_id IN ($${paramsIdx++})`
      params.push(stateIds)
    }
    if(preferredLanguageIds){
      query+=` AND a.preferred_language_id IN ($${paramsIdx++})`
      params.push(preferredLanguageIds)
    }
    if(anniversaryRange){
      query+=` AND a.anniversary BETWEEN ($${paramsIdx++}) AND ($${paramsIdx++})`
      params.push(new Date(anniversaryRange.startDate),new Date(anniversaryRange.endDate))
    }
    if(joiningDateRange){
      query+=` AND a.joining_date BETWEEN ($${paramsIdx++}) AND ($${paramsIdx++})`
      params.push(new Date(joiningDateRange.startDate),new Date(joiningDateRange.endDate))
    }
    if(roles){
      query+=` AND a.role IN ($${paramsIdx++})`
      params.push(roles)
    }
    if(salaryRange){
      query+=` AND a.salary BETWEEN ($${paramsIdx++}) AND ($${paramsIdx++})`
      params.push(salaryRange.start,salaryRange.end)
    }
    if(totalSalesRange){
      query+=` AND a.total_sales BETWEEN ($${paramsIdx++}) AND ($${paramsIdx++})`
      params.push(totalSalesRange.start,totalSalesRange.end)
    }
    if(reportsToIds){
      query+=` AND a.reports_to_id IN ($${paramsIdx++})`
      params.push(reportsToIds)
    }
    if(statuses){
      query+=` AND a.employment_status IN ($${paramsIdx++})`
      params.push(statuses)
    }
    if(terminationDateRange){
      query+=` AND a.termination_date BETWEEN ($${paramsIdx++}) AND ($${paramsIdx++})`
      params.push(new Date(terminationDateRange.startDate),new Date(terminationDateRange.endDate))
    }
    if(targetSalesRange){
      query+=` AND a.target_sales BETWEEN ($${paramsIdx++}) AND ($${paramsIdx++})`
      params.push(targetSalesRange.start,targetSalesRange.end)
    }
    if(storeIds){
      query+=` AND a.store_id IN ($${paramsIdx++})`
      params.push(storeIds)
    }    
    const results = await db.query(query, params);
    res.status(200).json(results.rows);
  } catch (error) {
    console.error('Error filtering records by name:', error);
    return res.status(500).json({ error: `internal server error: ${error.message}` });  }
});

// Update request handler
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { modifiedFields } = req.body;

    const setClause = [];
    const values = [];

    for (const [key, value] of Object.entries(modifiedFields)) {
      setClause.push(`${key} = ?`);
      values.push(value);
    }

    values.push(id);

    const query = `
            UPDATE staff
            SET ${setClause.join(", ")}, updated_at = NOW()
            WHERE id = ? AND deleted_at IS NULL
        `;

    const result = await db.query(query, values);

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .send({ message: "Associate not found or already deleted" });
    }

    res.json({ message: "Associate updated successfully" });
  } catch (error) {
    console.error('Error filtering records by name:', error);
    return res.status(500).json({ error: `internal server error: ${error.message}` });  }
});

// Delete request handler
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const query = `
            UPDATE staff
            SET deleted_at = NOW()
            WHERE id = ? AND deleted_at IS NULL
        `;

    const result = await db.query(query, [id]);

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .send({ message: "Associate not found or already deleted" });
    }

    res.json({ message: "Associate deleted successfully" });
  } catch (error) {
    console.error('Error filtering records by name:', error);
    return res.status(500).json({ error: `internal server error: ${error.message}` });    }
});

export default router;

