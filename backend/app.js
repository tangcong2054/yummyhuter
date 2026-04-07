const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = 3000;

// 中间件
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// 静态文件（上传的图片）
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 前端静态文件
app.use(express.static(path.join(__dirname, '../frontend')));

// API 路由
app.use('/api/cities', require('./routes/cities'));
app.use('/api/shops', require('./routes/shops'));
app.use('/api/auth', require('./routes/auth'));

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ code: 0, message: 'ok', version: '1.0.0', time: new Date().toISOString() });
});

// 前端页面兜底（SPA）
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// 启动服务
app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🍜 美食地图服务已启动！`);
  console.log(`   本地访问: http://localhost:${PORT}`);
  console.log(`   局域网访问: http://192.168.10.7:${PORT}`);
  console.log(`   API文档: http://localhost:${PORT}/api/health\n`);
});
