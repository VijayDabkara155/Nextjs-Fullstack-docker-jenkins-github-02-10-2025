const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const pool = require('./db');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// CRUD routes
app.get('/api/items', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM items');
  res.json(rows);
});

app.post('/api/items', async (req, res) => {
  const { title, description } = req.body;
  const [result] = await pool.query(
    'INSERT INTO items (title, description) VALUES (?, ?)',
    [title, description || null]
  );
  res.json({ id: result.insertId, title, description });
});

app.put('/api/items/:id', async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;
  await pool.query(
    'UPDATE items SET title = ?, description = ? WHERE id = ?',
    [title, description || null, id]
  );
  res.json({ id, title, description });
});

app.delete('/api/items/:id', async (req, res) => {
  const { id } = req.params;
  await pool.query('DELETE FROM items WHERE id = ?', [id]);
  res.sendStatus(204);
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Backend running on port ${port}`));

