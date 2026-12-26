import express from 'express'
import * as db from '../db.js'


const router = express.Router();

// 1. Create request handler
router.post('/', async (req, res) => {
    const { minimum, maximum, gst_percent } = req.body;
    if(!minimum || !maximum || !gst_percent){
        return res.status(400).json({message:'all three: min. max. & gst% are required'})
    }
    try {
        const result = await db.query(
            `INSERT INTO gst_percent (minimum, maximum, gst_percent) VALUES ($1, $2, $3)`,
            [minimum, maximum, gst_percent]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Read request handler (get all rows)
router.get('/', async (req, res) => {
    try {
        const result = await db.query(`SELECT * FROM gst_percent ORDER BY id`);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. Get gst_percent by price
router.get('/by-price', async (req, res) => {
    const price = req.query.price;
    if(!price){
        return res.status(400).json({message:'mrp is required'})
    }
    console.log("in by-price request handler, price: ",price)
    return res.status(200).json({gst_percent:12})
    // eslint-disable-next-line no-unreachable
    try {
        const result = await db.query(
            `SELECT gst_percent FROM gst_percent WHERE $1 >= minimum AND $1 <= maximum LIMIT 1`,
            [price]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'No GST percent found for this price' });
        }
        res.status(200).json({ gst_percent: result.rows[0].gst_percent });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. Update request handler (delete all and insert new rows)
router.put('/', async (req, res) => {
    const newRows = req.body; // Expecting array of {minimum, maximum, gst_percent}
    const client = await db.getClient();
    try {
        await client.query('BEGIN');
        await client.query('DELETE FROM gst_percent');
        for (const row of newRows) {
            const result=await client.query(
                `INSERT INTO gst_percent (minimum, maximum, gst_percent) VALUES ($1, $2, $3)`,
                [row.minimum, row.maximum, row.gst_percent]
            );
            if(result===0){
                throw new Error('error inserting rows')
            }
        }
        await client.query('COMMIT');
        res.status(200).json({ message: 'GST percent table updated successfully' });
    } catch (err) {
        await client.query('ROLLBACK');
        res.status(500).json({ error: err.message });
    } finally {
        client.release();
    }
});

// 5. Delete request handler (delete by id)
router.delete('/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const result = await db.query(`DELETE FROM gst_percent WHERE id = $1`, [id]);
        if (result.rowCount === 0) {
            return res.status(404).json({ error: 'Row not found' });
        }
        res.json({ message: 'Row deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router; 