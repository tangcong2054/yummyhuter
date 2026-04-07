const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/shops - 获取店铺列表（支持按城市筛选）
router.get('/', async (req, res) => {
  try {
    const { city_id, category, featured } = req.query;
    let sql = 'SELECT s.*, c.name as city_name FROM shops s LEFT JOIN cities c ON s.city_id = c.id WHERE 1=1';
    const params = [];

    if (city_id) { sql += ' AND s.city_id = ?'; params.push(city_id); }
    if (category) { sql += ' AND s.category = ?'; params.push(category); }
    if (featured === '1') { sql += ' AND s.is_featured = 1'; }

    sql += ' ORDER BY s.is_featured DESC, s.rating DESC';

    const [rows] = await db.query(sql, params);
    res.json({ code: 0, data: rows });
  } catch (err) {
    res.status(500).json({ code: 500, message: err.message });
  }
});

// GET /api/shops/:id - 获取单个店铺详情
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT s.*, c.name as city_name FROM shops s LEFT JOIN cities c ON s.city_id = c.id WHERE s.id = ?',
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ code: 404, message: '店铺不存在' });
    res.json({ code: 0, data: rows[0] });
  } catch (err) {
    res.status(500).json({ code: 500, message: err.message });
  }
});

// POST /api/shops/batch - 批量写入店铺（大幂幂调用）
router.post('/batch', async (req, res) => {
  const conn = await db.getConnection();
  try {
    const { city, shops } = req.body;
    if (!city || !shops || !Array.isArray(shops)) {
      return res.status(400).json({ code: 400, message: '参数错误：需要 city 和 shops 数组' });
    }

    await conn.beginTransaction();

    // 查找或创建城市
    let [cityRows] = await conn.query('SELECT id FROM cities WHERE name = ?', [city]);
    let cityId;
    if (cityRows.length === 0) {
      const [result] = await conn.query('INSERT INTO cities (name) VALUES (?)', [city]);
      cityId = result.insertId;
    } else {
      cityId = cityRows[0].id;
    }

    // 批量插入店铺
    let insertCount = 0;
    let updateCount = 0;
    for (const shop of shops) {
      const {
        name, category, lat, lng, address, rating, credibility,
        nearest_shops, must_order, amap_url, cover_img, source,
        is_featured, day_tag, price_per_person
      } = shop;

      // 检查是否已存在（同城市同名店铺）
      const [exist] = await conn.query(
        'SELECT id FROM shops WHERE city_id = ? AND name = ?', [cityId, name]
      );

      if (exist.length > 0) {
        // 更新
        await conn.query(
          `UPDATE shops SET category=?, lat=?, lng=?, address=?, rating=?, credibility=?,
           nearest_shops=?, must_order=?, amap_url=?, source=?, is_featured=?, day_tag=?, price_per_person=?
           WHERE id=?`,
          [category, lat, lng, address, rating, credibility || '中',
           JSON.stringify(nearest_shops || []), must_order, amap_url, source,
           is_featured ? 1 : 0, day_tag, price_per_person, exist[0].id]
        );
        updateCount++;
      } else {
        // 新增
        await conn.query(
          `INSERT INTO shops (city_id, name, category, lat, lng, address, rating, credibility,
           nearest_shops, must_order, amap_url, cover_img, source, is_featured, day_tag, price_per_person)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [cityId, name, category, lat, lng, address, rating, credibility || '中',
           JSON.stringify(nearest_shops || []), must_order, amap_url, cover_img, source,
           is_featured ? 1 : 0, day_tag, price_per_person]
        );
        insertCount++;
      }
    }

    await conn.commit();
    res.json({
      code: 0,
      message: `操作成功`,
      data: { city_id: cityId, inserted: insertCount, updated: updateCount, total: shops.length }
    });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ code: 500, message: err.message });
  } finally {
    conn.release();
  }
});

// PATCH /api/shops/:id/review - 更新店铺简介和真实评价
router.patch('/:id/review', async (req, res) => {
  try {
    const { intro, review } = req.body;
    const { id } = req.params;
    if (!id) return res.status(400).json({ code: 400, message: 'id 不能为空' });

    await db.query(
      'UPDATE shops SET intro = ?, review = ? WHERE id = ?',
      [intro || null, review || null, id]
    );
    res.json({ code: 0, message: '更新成功' });
  } catch (err) {
    res.status(500).json({ code: 500, message: err.message });
  }
});

// POST /api/shops - 单个添加店铺
router.post('/', async (req, res) => {
  try {
    const {
      city_id, name, category, lat, lng, address, rating, credibility,
      nearest_shops, must_order, amap_url, cover_img, source, is_featured, day_tag, price_per_person
    } = req.body;

    if (!city_id || !name) {
      return res.status(400).json({ code: 400, message: 'city_id 和 name 不能为空' });
    }

    const [result] = await db.query(
      `INSERT INTO shops (city_id, name, category, lat, lng, address, rating, credibility,
       nearest_shops, must_order, amap_url, cover_img, source, is_featured, day_tag, price_per_person)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [city_id, name, category, lat, lng, address, rating, credibility || '中',
       JSON.stringify(nearest_shops || []), must_order, amap_url, cover_img, source,
       is_featured ? 1 : 0, day_tag, price_per_person]
    );
    res.json({ code: 0, data: { id: result.insertId }, message: '店铺添加成功' });
  } catch (err) {
    res.status(500).json({ code: 500, message: err.message });
  }
});

module.exports = router;
