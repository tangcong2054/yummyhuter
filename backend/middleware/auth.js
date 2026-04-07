// middleware/auth.js - JWT 认证中间件
const jwt = require('jsonwebtoken');

// JWT 密钥（生产环境应放到环境变量中）
const JWT_SECRET = 'foodmap_jwt_secret_2026';
const JWT_EXPIRES_IN = '7d'; // token 有效期 7 天

/**
 * 生成 JWT Token
 */
function generateToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

/**
 * 验证 JWT Token（中间件）
 * - 从 header 的 Authorization: Bearer <token> 中提取
 * - 验证成功后将用户信息挂到 req.user 上
 */
function verifyToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ code: 401, message: '未登录，请先登录' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ code: 401, message: '登录已过期，请重新登录' });
    }
    return res.status(401).json({ code: 401, message: '无效的登录凭证' });
  }
}

/**
 * 可选验证（不强制，有 token 就解析，没有也放行）
 */
function optionalAuth(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    try {
      req.user = jwt.verify(token, JWT_SECRET);
    } catch (e) {
      // token 无效就忽略，不阻断
    }
  }
  next();
}

module.exports = { generateToken, verifyToken, optionalAuth, JWT_SECRET };
