import express from "express";
import * as db from "../db.js";

const router = express.Router();


// Middleware to map tableName to predefined values
router.use((req, res, next) => {
  const tableMapping = {
    brands: "brands",
    colors: "colors",
    sizes: "sizes",
    gender_types: "gender_types",
    seasons: "seasons",
    closure_types: "closure_types",
    weight_types: "weight_types",
    heel_heights: "heel_heights",
    toe_shapes: "toe_shapes",
    upper_materials: "upper_materials",
    sole_materials: "sole_materials",
    age_groups: "age_groups",
    categories: "categories",
    preferred_languages: "preferred_languages",
    states: "states",
    cust_types: "cust_types",
    cities: "cities",
    towns: "towns",
    styles:"styles"
  };

  if (req.body.tableName) {
    switch (req.body.tableName) {
      case "brands":
      case "colors":
      case "sizes":
      case "gender_types":
      case "seasons":
      case "closure_types":
      case "weight_types":
      case "heel_heights":
      case "toe_shapes":
      case "upper_materials":
      case "sole_materials":
      case "age_groups":
      case "categories":
      case "preferred_languages":
      case "states":
      case "cust_types":
      case "cities":
      case "towns":
      case "styles":
        req.body.tableName = tableMapping[req.body.tableName];
        break;
      default:
        return res.status(400).json({ error: "Invalid table name" });
    }
  } else if (req.query.tableName) {
    switch (req.query.tableName) {
      case "brands":
      case "colors":
      case "sizes":
      case "gender_types":
      case "seasons":
      case "closure_types":
      case "weight_types":
      case "heel_heights":
      case "toe_shapes":
      case "upper_materials":
      case "sole_materials":
      case "age_groups":
      case "categories":
      case "preferred_languages":
      case "states":
      case "cust_types":
      case "cities":
      case "towns":
      case "styles":
        req.query.tableName = tableMapping[req.query.tableName];
        break;
      default:
        return res.status(400).json({ error: "Invalid table name" });
      }
  }
  next();
});

// Create a new record
router.post("/create", async (req, res) => {
  const { tableName, name } = req.body;
  if (!tableName || !name) {
    return res.status(400).json({ error: "Table name and name are required" });
  }
  try {
    if (tableName === "cities") {
      const { zipCode } = req.body;
      if (!zipCode) {
        return res.status(400).json({ error: "Zip code is required" });
      }
      const query = `INSERT INTO ${tableName} (name, zip_code,location) VALUES ($1, $2,$3) RETURNING id`;
      const result = await db.query(query, [
        name,
        zipCode,
        `SRID=4326;POINT(${req.body.location.longitude} ${req.body.location.latitude})`,
      ]);
      return res.status(201).json(result.rows[0]);
    } else if (tableName === "towns") {
      const query = `INSERT INTO ${tableName} (name,location) VALUES ($1, $2) RETURNING id`;
      const result = await db.query(query, [
        name,
        `SRID=4326;POINT(${req.body.location.longitude} ${req.body.location.latitude})`,
      ]);
      return res.status(201).json(result.rows[0]);
    } else {
      const query = `INSERT INTO ${tableName} (name) VALUES ($1) RETURNING id`;
      const result = await db.query(query, [name]);
      return res.status(201).json(result.rows[0]);
    }
  } catch (error) {
    console.error("Error creating record:", error);
    return res
      .status(500)
      .json({ error: `internal server error: ${error.message}` });
  }
});

// Retrieve a record by ID
router.get("/id/:id", async (req, res) => {
  const { tableName } = req.body;
  const { id } = req.params;
  if (!tableName) {
    return res.status(400).json({ error: "Table name is required" });
  }

  try {
    const query = `SELECT * FROM ${tableName} WHERE id = $1`;
    const result = await db.query(query, [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Record not found" });
    }
    return res.json(result.rows[0]);
  } catch (error) {
    console.error("Error retrieving record by ID:", error);
    return res
      .status(500)
      .json({ error: `internal server error: ${error.message}` });
  }
});

// Retrieve records by filtering by name
router.get("/search_name", async (req, res) => {
  const { tableName, name } = req.query;
  console.log("here in attrib. : ", tableName, " ", name);
  return res
    .status(200)
    .json([
      { name: "Tanishq",id:'1' },
      { name: "Trisha",id:'2' },
      { name: "Teddy" ,id:'3'},
      { name: "Trisha",id:'4' },
      { name: "Trisha",id:'5' },
    ]);
  // eslint-disable-next-line no-unreachable
  try {
    if (tableName === "cities") {
      const { name, zipCode } = req.query;
      if (!zipCode && !name) {
        return res.status(400).json({ error: "zip Code or Name is required" });
      }
      let query = `SELECT * FROM ${tableName} WHERE 1=1 `;
      let paramsIdx = 1;
      const params = [];
      if (name) {
        query += ` AND name ILIKE ($${paramsIdx++})`;
        params.push(`%${name}%`);
      }
      if (zipCode) {
        query += ` AND zipCode ILIKE ($${paramsIdx++})`;
        params.push(`%${zipCode}%`);
      }
      const result = await db.query(query, params);
      return res.json(result.rows);
    } else {
      const { name } = req.query;
      if (!tableName || !name) {
        return res
          .status(400)
          .json({ error: "Table name and name are required" });
      }
      const query = `SELECT * FROM ${tableName} WHERE name ILIKE ($1)`;
      const result = await db.query(query, [`%${name}%`]);
      return res.json(result.rows);
    }
  } catch (error) {
    console.error("Error filtering records by name:", error);
    return res
      .status(500)
      .json({ error: `internal server error: ${error.message}` });
  }
});

// Update a record
router.put("/update/:id", async (req, res) => {
  try {
    const { tableName } = req.body;
    const { id } = req.params;
    if (tableName === "cities") {
      const { name, zipCode, location } = req.body;
      let query = `UPDATE ${tableName} SET updated_at = NOW()`;
      let paramsIdx = 1;
      const params = [];
      if (name) {
        query += `, name = ($${paramsIdx++})`;
        params.push(name);
      }
      if (zipCode) {
        query += `, zip_code = ($${paramsIdx++})`;
        params.push(zipCode);
      }
      if (location) {
        query += `, location = ($${paramsIdx++})`;
        params.push(
          `SRID=4326;POINT(${location.longitude} ${location.latitude})`
        );
      }
      query += ` WHERE id = ($${paramsIdx++}) RETURNING *;`;
      params.push(id);
      const result = await db.query(query, params);
      if (result.rows.length === 0) {
        return res.status(404).json({ error: "Record not found" });
      }
      return res.json(result.rows[0]);
    } else if (tableName === "towns") {
      const { name, location } = req.body;
      let query = `UPDATE ${tableName} SET updated_at = NOW()`;
      let paramsIdx = 1;
      const params = [];
      if (name) {
        query += `, name = ($${paramsIdx++})`;
        params.push(name);
      }
      if (location) {
        query += `, location = ($${paramsIdx++})`;
        params.push(
          `SRID=4326;POINT(${location.longitude} ${location.latitude})`
        );
      }
      query += ` WHERE id = ($${paramsIdx++}) RETURNING *;`;
      params.push(id);
      const result = await db.query(query, params);
      if (result.rows.length === 0) {
        return res.status(404).json({ error: "Record not found" });
      }
      return res.json(result.rows[0]);
    } else {
      const { tableName, name } = req.body;
      const { id } = req.params;
      if (!tableName || !name) {
        return res
          .status(400)
          .json({ error: "Table name and name are required" });
      }
      const query = `UPDATE ${tableName} SET name = $1, updated_at = NOW() WHERE id = $2 RETURNING *`;
      const result = await db.query(query, [name, id]);
      if (result.rows.length === 0) {
        return res.status(404).json({ error: "Record not found" });
      }
      return res.json(result.rows[0]);
    }
  } catch (error) {
    console.error("Error updating record:", error);
    return res
      .status(500)
      .json({ error: `internal server error: ${error.message}` });
  }
});

// Delete a record (soft delete)
router.delete("/delete/:id", async (req, res) => {
  const { tableName } = req.body;
  const { id } = req.params;
  try {
    const query = `UPDATE ${tableName} SET deleted_at = NOW() WHERE id = $1`;
    const result = await db.query(query, [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Record not found" });
    }
    return res.json(result.rows[0]);
  } catch (error) {
    console.error("Error deleting record:", error);
    return res
      .status(500)
      .json({ error: `internal server error: ${error.message}` });
  }
});

export default router;
