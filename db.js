const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'lostfound.json');

function load() {
  if (!fs.existsSync(DB_FILE)) return [];
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    return raw.trim() ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Failed to read DB file, starting fresh:', err.message);
    return [];
  }
}

function persist() {
  fs.writeFileSync(DB_FILE, JSON.stringify(items, null, 2), 'utf-8');
}

function nowStamp() {
  // Mirrors sqlite's datetime('now'): "YYYY-MM-DD HH:MM:SS" in UTC
  return new Date().toISOString().slice(0, 19).replace('T', ' ');
}

let items = load();
let nextId = items.reduce((max, i) => Math.max(max, i.id), 0) + 1;

function getAll({ type, category, status, q } = {}) {
  let results = items;
  if (type) results = results.filter((i) => i.type === type);
  if (category) results = results.filter((i) => i.category === category);
  if (status) results = results.filter((i) => i.status === status);
  if (q) {
    const needle = q.toLowerCase();
    results = results.filter(
      (i) =>
        i.title.toLowerCase().includes(needle) ||
        (i.description || '').toLowerCase().includes(needle) ||
        i.location.toLowerCase().includes(needle)
    );
  }
  return [...results].sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
}

function getById(id) {
  return items.find((i) => i.id === Number(id)) || null;
}

function insert(data) {
  const item = {
    id: nextId++,
    type: data.type,
    title: data.title,
    category: data.category,
    description: data.description || '',
    location: data.location,
    event_date: data.event_date || null,
    contact_name: data.contact_name,
    contact_info: data.contact_info,
    image_data: data.image_data || null,
    status: 'open',
    created_at: nowStamp(),
  };
  items.push(item);
  persist();
  return item;
}

function updateStatus(id, status) {
  const item = getById(id);
  if (!item) return null;
  item.status = status;
  persist();
  return item;
}

function remove(id) {
  const idx = items.findIndex((i) => i.id === Number(id));
  if (idx === -1) return false;
  items.splice(idx, 1);
  persist();
  return true;
}

function stats() {
  return {
    total: items.length,
    open: items.filter((i) => i.status === 'open').length,
    resolved: items.filter((i) => i.status === 'resolved').length,
  };
}

module.exports = { getAll, getById, insert, updateStatus, remove, stats };
