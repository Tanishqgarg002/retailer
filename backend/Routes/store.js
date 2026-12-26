import express from "express";
import * as db from "../db.js";
const router = express.Router();

// Create a new store
router.post("/", async (req, res) => {
    const {
        store_code,
        location,
        opening_date,
        store_type,
        google_maps_url,
        geohash,
        phone_number,
        street_address,
        town_id,
        city_id,
        state_id,
        email,
        manager_id,
        lease_start_date,
        lease_end_date,
        average_foot_traffic,
        store_size_sqft,
        nearby_attractions,
        competition_level,
        market_segment,
    } = req.body;

    try {
        const result = await db.query(
            `INSERT INTO stores (
                store_code, location, opening_date, store_type, google_maps_url, geohash, phone_number, 
                street_address, town_id, city_id, state_id, email, manager_id, lease_start_date, 
                lease_end_date, average_foot_traffic, store_size_sqft, nearby_attractions, 
                competition_level, market_segment
            ) VALUES (
                $1, ST_GeomFromText($2, 4326), $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, 
                $15, $16, $17, $18, $19, $20
            ) RETURNING *`,
            [
                store_code,
                location,
                opening_date,
                store_type,
                google_maps_url,
                geohash,
                phone_number,
                street_address,
                town_id,
                city_id,
                state_id,
                email,
                manager_id,
                lease_start_date,
                lease_end_date,
                average_foot_traffic,
                store_size_sqft,
                nearby_attractions,
                competition_level,
                market_segment,
            ]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error("Error creating store:", error);
        return res
            .status(500)
            .json({ error: `Internal server error: ${error.message}` });
    }
});

// Retrieve a store by ID
router.get("/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const result = await db.query(
            `
                SELECT 
                    s.store_code,
                    s.location,
                    s.opening_date,
                    s.store_type,
                    s.google_maps_url,
                    s.geohash,
                    s.phone_number,
                    s.street_address,
                    t.name AS town_name,
                    c.name AS city_name,
                    st.name AS state_name,
                    s.email,
                    aa.name AS manager_name,
                    s.lease_start_date,
                    s.lease_end_date,
                    s.average_foot_traffic,
                    s.store_size_sqft,
                    s.nearby_attractions,
                    s.competition_level,
                    s.market_segment,
                    ARRAY_AGG(DISTINCT a.name) AS employee_names
                FROM stores s
                LEFT JOIN towns t ON s.town_id = t.id
                LEFT JOIN cities c ON s.city_id = c.id
                LEFT JOIN states st ON s.state_id = st.id
                LEFT JOIN associates a ON a.store_id = s.id
                LEFT JOIN associates aa ON s.manager_id = aa.id
                WHERE s.id = $1
                GROUP BY 
                    s.store_code, s.location, s.opening_date, s.store_type, s.google_maps_url, 
                    s.geohash, s.phone_number, s.street_address, t.name, c.name, st.name, 
                    s.email, aa.name, s.lease_start_date, s.lease_end_date, s.average_foot_traffic, 
                    s.store_size_sqft, s.nearby_attractions, s.competition_level, s.market_segment
            `,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Store not found" });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error("Error retrieving store by ID:", err);
        res.status(500).json({ error: err.message });
    }
});


// Retrieve stores by filtering
router.get("/stores", async (req, res) => {
    try {
  const {storeCodes,openingDateRange,storeTypes,phoneNumbers,townIds,cityIds,stateIds,leaseStartDateRange,leaseEndDateRange,averageFootTrafficRange,storeSizeSqftRange,competitionLevels,marketSegments} = req.query;

    const tempQuery=`
                    SELECT 
                        s.store_code,
                        s.opening_date,
                        s.store_type,
                        s.phone_number,
                        c.name AS city_name,
                        a.name AS manager_name,
                        s.competition_level
                    FROM 
                        stores s
                    LEFT JOIN 
                        cities c ON s.city_id=c.id
                    LEFT JOIN
                        associates a ON s.manager_id=a.id
                    WHERE
                        s.deleted_at IS NULL
                        AND EXISTS (SELECT 1
                                    FROM unnest($1::text[]) AS store_code
                                    WHERE s.store_code ILIKE '%' || store_code || '%')
                        AND s.opening_date BETWEEN ($2) AND ($3)
                        AND s.store_type =ANY($4)
                        AND EXISTS (
                                SELECT 1
                                FROM unnest($5::text[]) AS phone_number
                                WHERE s.phone_number ILIKE '%' || phone_number || '%'

                        )
                        AND s.town_id =ANY($6)
                        AND s.city_id =ANY($7)
                        AND s.state_id =ANY($8)
                        AND s.lease_start_date BETWEEN ($9) AND ($10)
                        AND s.lease_end_date BETWEEN ($11) AND ($12)
                        AND s.average_foot_traffic BETWEEN ($13) AND ($14) 
                        AND s.store_size_sqft BETWEEN ($15) AND ($16)
                        AND s.competition_level =ANY($17)
                        AND s.market_segment =ANY($18)        
                    `;

    let paramsIdx=1;
    const params = [];
    let query=`
        SELECT 
                        s.store_code,
                        s.opening_date,
                        s.store_type,
                        s.phone_number,
                        c.name AS city_name,
                        a.name AS manager_name,
                        s.competition_level
                    FROM 
                        stores s
                    LEFT JOIN 
                        cities c ON s.city_id=c.id
                    LEFT JOIN
                        associates a ON s.manager_id=a.id
                    WHERE
                        s.deleted_at IS NULL
    `
    if(storeCodes){
        query+=` AND EXISTS (SELECT 1
            FROM unnest($${paramsIdx++}::text[]) AS store_code
            WHERE s.store_code ILIKE '%' || store_code || '%')`
        params.push(storeCodes)
    }
    if(openingDateRange){
        query+=` AND s.opening_date BETWEEN ($${paramsIdx++}) AND ($${paramsIdx++})`
        params.push(new Date(openingDateRange.startDate),new Date(openingDateRange.endDate))
    }
    if(storeTypes){
        query+=` AND s.store_type =ANY($${paramsIdx++})`
        params.push(storeTypes)
    }
    if(phoneNumbers){
        query+=` AND EXISTS (SELECT 1
        FROM unnest($${paramsIdx++}::text[]) AS phone_number
        WHERE s.phone_number ILIKE '%' || phone_number || '%')`
    params.push(phoneNumbers)
    }
    if(townIds){
        query+=` AND s.town_id =ANY($${paramsIdx++})`
        params.push(townIds)
    }
    if(cityIds){
        query+=` AND s.city_id =ANY($${paramsIdx++})`
        params.push(cityIds)
    }
    if(stateIds){
        query+=` AND s.state_id =ANY($${paramsIdx++})`
        params.push(stateIds)
    }
    if(leaseStartDateRange){
        query+=` AND s.lease_start_date BETWEEN ($${paramsIdx++}) AND ($${paramsIdx++})`
        params.push(new Date(leaseStartDateRange.startDate),new Date(leaseStartDateRange.endDate))
    }
    if(leaseEndDateRange){
        query+=` AND s.lease_end_date BETWEEN ($${paramsIdx++}) AND ($${paramsIdx++})`
        params.push(new Date(leaseEndDateRange.startDate),new Date(leaseEndDateRange.endDate))
    }
    if(averageFootTrafficRange){
        query+=` AND s.average_foot_traffic BETWEEN ($${paramsIdx++}) AND ($${paramsIdx++})`
        params.push(averageFootTrafficRange.start,averageFootTrafficRange.end)
    }
    if(storeSizeSqftRange){
        query+=` AND s.store_size_sqft BETWEEN ($${paramsIdx++}) AND ($${paramsIdx++})`
        params.push(storeSizeSqftRange.start,storeSizeSqftRange.end)
    }
    if(competitionLevels){
        query+=` AND s.competition_level =ANY($${paramsIdx++})`
        params.push(competitionLevels)
    }
    if(marketSegments){
        query+=` AND s.market_segment =ANY($${paramsIdx++})` 
        params.push(marketSegments)

    }
    

    
    const result = await db.query(query, params);

    res.json(result.rows);
  } catch (err) {
    console.error("Error retrieving store by ID:", err);
    res.status(500).json({ error: err.message });  }
});

// Update a store
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const modifiedFields = req.body;

  try {
    const keys = Object.keys(modifiedFields);
    const values = Object.values(modifiedFields);

    if (keys.includes("location")) {
      const locationIndex = keys.indexOf("location");
      keys[locationIndex] =
        "location = ST_GeomFromText($" + (locationIndex + 1) + ", 4326)";
    }

    const setClause = keys
      .map((key, index) => `${key} = $${index + 1}`)
      .join(", ");
    const query = `UPDATE stores SET ${setClause}, updated_at = NOW() WHERE store_code = $${
      keys.length + 1
    } RETURNING *`;
    values.push(id);

    const result = await db.query(query, values);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Store not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error retrieving store by ID:", err);
    res.status(500).json({ error: err.message });  }
});

// Delete a store (soft delete)
router.delete("/store/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const query = `UPDATE stores SET deleted_at = NOW() WHERE store_code = $1`;
    const result = await db.query(query, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Store not found" });
    }
    res.json({ message: "Store marked as deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

