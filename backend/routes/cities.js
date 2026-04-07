const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/cities - 获取所有城市
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT c.*, COUNT(s.id) as shop_count FROM cities c LEFT JOIN shops s ON c.id = s.city_id GROUP BY c.id ORDER BY c.created_at DESC'
    );
    res.json({ code: 0, data: rows });
  } catch (err) {
    res.status(500).json({ code: 500, message: err.message });
  }
});

// GET /api/cities/:id - 获取单个城市详情
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM cities WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ code: 404, message: '城市不存在' });
    res.json({ code: 0, data: rows[0] });
  } catch (err) {
    res.status(500).json({ code: 500, message: err.message });
  }
});

// POST /api/cities - 新增城市
router.post('/', async (req, res) => {
  try {
    const { name, description, cover_img } = req.body;
    if (!name) return res.status(400).json({ code: 400, message: '城市名称不能为空' });

    // 检查是否已存在
    const [exist] = await db.query('SELECT id FROM cities WHERE name = ?', [name]);
    if (exist.length > 0) return res.json({ code: 0, data: exist[0], message: '城市已存在' });

    const [result] = await db.query(
      'INSERT INTO cities (name, description, cover_img) VALUES (?, ?, ?)',
      [name, description || null, cover_img || null]
    );
    res.json({ code: 0, data: { id: result.insertId, name }, message: '城市添加成功' });
  } catch (err) {
    res.status(500).json({ code: 500, message: err.message });
  }
});

module.exports = router;
