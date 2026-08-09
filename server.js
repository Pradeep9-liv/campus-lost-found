const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '8mb' })); // allow base64 images
app.use(express.static(path.join(__dirname, 'public')));

// --- Routes ---

// GET /api/items?type=lost|found&category=&status=&q=
app.get('/api/items', (req, res) => {
  try {
    const { type, category, status, q } = req.query;
    const items = db.getAll({ type, category, status, q });
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch items' });
  }
});

// GET /api/items/:id
app.get('/api/items/:id', (req, res) => {
  const item = db.getById(req.params.id);
  if (!item) return res.status(404).json({ error: 'Item not found' });
  res.json(item);
});

// POST /api/items
app.post('/api/items', (req, res) => {
  const {
    type, title, category, description,
    location, event_date, contact_name, contact_info, image_data
  } = req.body;

  if (!type || !['lost', 'found'].includes(type)) {
    return res.status(400).json({ error: 'type must be "lost" or "found"' });
  }
  if (!title || !category || !location || !contact_name || !contact_info) {
    return res.status(400).json({ error: 'title, category, location, contact_name, and contact_info are required' });
  }

  try {
    const item = db.insert({
      type,
      title: title.trim(),
      category,
      description: (description || '').trim(),
      location: location.trim(),
      event_date: event_date || null,
      contact_name: contact_name.trim(),
      contact_info: contact_info.trim(),
      image_data: image_data || null,
    });
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create item' });
  }
});

// PATCH /api/items/:id/status
app.patch('/api/items/:id/status', (req, res) => {
  const { status } = req.body;
  if (!['open', 'resolved'].includes(status)) {
    return res.status(400).json({ error: 'status must be "open" or "resolved"' });
  }
  const updated = db.updateStatus(req.params.id, status);
  if (!updated) return res.status(404).json({ error: 'Item not found' });
  res.json(updated);
});

// DELETE /api/items/:id
app.delete('/api/items/:id', (req, res) => {
  const ok = db.remove(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Item not found' });
  res.status(204).send();
});

// GET /api/stats — small summary for the board header
app.get('/api/stats', (req, res) => {
  res.json(db.stats());
});

app.listen(PORT, () => {
  console.log(`Lost & Found board running at http://localhost:${PORT}`);
});
