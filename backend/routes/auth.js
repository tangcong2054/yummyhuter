const express = require('express');
const router = express.Router();
const axios = require('axios');
const bcrypt = require('bcryptjs');
const db = require('../db');
const { generateToken, verifyToken } = require('../middleware/auth');

// 微信小程序配置
const WX_APPID = 'wx1dee750f748b9ec2';
const WX_SECRET = process.env.WX_SECRET || ''; // 小程序密钥，需要配置

// ==================== 微信登录（核心） ====================

/**
 * 微信小程序登录
 * POST /api/auth/wx-login
 * body: { code: 'wx.login获取的code', nickName?: '昵称', avatarUrl?: '头像' }
 *
 * 流程：
 * 1. 前端 wx.login() 获取临时 code
 * 2. 后端用 code 换取 openid + session_key
 * 3. 用 openid 查找/创建用户
 * 4. 返回 JWT token + 用户信息
 */
router.post('/wx-login', async (req, res) => {
  const { code, nickName, avatarUrl } = req.body;

  if (!code) {
    return res.json({ code: 1, message: '缺少微信登录 code' });
  }

  try {
    // Step 1: 用 code 向微信服务器换取 openid
    const wxRes = await axios.get('https://api.weixin.qq.com/sns/jscode2session', {
      params: {
        appid: WX_APPID,
        secret: WX_SECRET,
        js_code: code,
        grant_type: 'authorization_code'
      }
    });

    const { openid, session_key, errcode, errmsg } = wxRes.data;

    if (errcode) {
      console.error('微信登录失败:', errcode, errmsg);
      // 开发阶段：如果没配置 WX_SECRET，用 mock openid
      if (!WX_SECRET) {
        console.warn('⚠️ 未配置 WX_SECRET，使用开发模式 mock openid');
        return handleWxUser(res, `dev_${code.substring(0, 16)}`, nickName, avatarUrl);
      }
      return res.json({ code: 1, message: `微信登录失败: ${errmsg}` });
    }

    return handleWxUser(res, openid, nickName, avatarUrl);
  } catch (err) {
    console.error('微信登录异常:', err.message);
    // 网络不通时的降级处理（开发环境）
    if (!WX_SECRET) {
      console.warn('⚠️ 无法连接微信服务器，使用开发模式');
      return handleWxUser(res, `dev_${Date.now()}`, nickName, avatarUrl);
    }
    return res.json({ code: 500, message: '微信登录服务异常' });
  }
});

/**
 * 处理微信用户：查找或创建，返回 token
 */
async function handleWxUser(res, openid, nickName, avatarUrl) {
  try {
    // 查找是否已有该 openid 的用户
    const [existing] = await db.query(
      'SELECT id, username, nickname, avatar, openid FROM users WHERE openid = ?',
      [openid]
    );

    let user;
    if (existing.length > 0) {
      user = existing[0];
      // 如果传了新昵称/头像，更新一下
      if (nickName || avatarUrl) {
        const updates = [];
        const values = [];
        if (nickName && nickName !== user.nickname) {
          updates.push('nickname = ?');
          values.push(nickName);
        }
        if (avatarUrl && avatarUrl !== user.avatar) {
          updates.push('avatar = ?');
          values.push(avatarUrl);
        }
        if (updates.length > 0) {
          values.push(user.id);
          await db.query(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`, values);
          user.nickname = nickName || user.nickname;
          user.avatar = avatarUrl || user.avatar;
        }
      }
    } else {
      // 新用户，自动注册
      const avatars = ['🍜', '🌶️', '🥟', '🍲', '🥢', '🍱', '🫕', '🥮', '🍡', '🧆'];
      const defaultAvatar = avatarUrl || avatars[Math.floor(Math.random() * avatars.length)];
      const defaultNick = nickName || `美食家${openid.substring(openid.length - 4)}`;
      const wxUsername = `wx_${openid.substring(0, 12)}`;

      const [result] = await db.query(
        'INSERT INTO users (username, password, nickname, avatar, openid) VALUES (?, ?, ?, ?, ?)',
        [wxUsername, '', defaultNick, defaultAvatar, openid]
      );

      const [newUser] = await db.query(
        'SELECT id, username, nickname, avatar, openid FROM users WHERE id = ?',
        [result.insertId]
      );
      user = newUser[0];
    }

    // 生成 JWT token
    const token = generateToken({
      id: user.id,
      username: user.username,
      openid: user.openid
    });

    res.json({
      code: 0,
      message: '登录成功',
      data: {
        token,
        userInfo: {
          id: user.id,
          username: user.username,
          nickname: user.nickname,
          avatar: user.avatar,
          isWxLogin: true
        }
      }
    });
  } catch (err) {
    console.error('处理微信用户失败:', err);
    res.json({ code: 500, message: '服务器错误: ' + err.message });
  }
}

// ==================== 账号密码登录（改造：加密 + JWT） ====================

/**
 * 账号密码登录
 * POST /api/auth/login
 */
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.json({ code: 1, message: '用户名和密码不能为空' });
  }
  try {
    const [rows] = await db.query(
      'SELECT id, username, nickname, avatar, password, openid FROM users WHERE username = ?',
      [username]
    );
    if (rows.length === 0) {
      return res.json({ code: 1, message: '用户名或密码错误' });
    }

    const user = rows[0];

    // 兼容旧的明文密码 + 新的 bcrypt 密码
    let passwordValid = false;
    if (user.password.startsWith('$2a$') || user.password.startsWith('$2b$')) {
      // bcrypt 哈希
      passwordValid = await bcrypt.compare(password, user.password);
    } else {
      // 旧的明文密码（兼容已有账号）
      passwordValid = (user.password === password);
      // 顺便升级为 bcrypt
      if (passwordValid) {
        const hashed = await bcrypt.hash(password, 10);
        await db.query('UPDATE users SET password = ? WHERE id = ?', [hashed, user.id]);
        console.log(`🔐 已将用户 ${username} 的密码升级为 bcrypt 加密`);
      }
    }

    if (!passwordValid) {
      return res.json({ code: 1, message: '用户名或密码错误' });
    }

    // 生成 JWT token
    const token = generateToken({
      id: user.id,
      username: user.username,
      openid: user.openid || null
    });

    res.json({
      code: 0,
      message: '登录成功',
      data: {
        token,
        userInfo: {
          id: user.id,
          username: user.username,
          nickname: user.nickname,
          avatar: user.avatar,
          isWxLogin: false
        }
      }
    });
  } catch (err) {
    res.json({ code: 500, message: '服务器错误: ' + err.message });
  }
});

// ==================== 注册（加密） ====================

/**
 * 账号注册
 * POST /api/auth/register
 */
router.post('/register', async (req, res) => {
  const { username, password, nickname } = req.body;
  if (!username || !password) {
    return res.json({ code: 1, message: '用户名和密码不能为空' });
  }
  if (username.length < 3 || username.length > 20) {
    return res.json({ code: 1, message: '用户名长度需在3-20个字符之间' });
  }
  if (password.length < 6) {
    return res.json({ code: 1, message: '密码长度不能少于6位' });
  }

  const avatars = ['🍜', '🌶️', '🥟', '🍲', '🥢', '🍱', '🫕', '🥮', '🍡', '🧆'];
  const avatar = avatars[Math.floor(Math.random() * avatars.length)];

  try {
    const [existing] = await db.query('SELECT id FROM users WHERE username = ?', [username]);
    if (existing.length > 0) {
      return res.json({ code: 1, message: '用户名已被占用' });
    }

    // bcrypt 加密密码
    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      'INSERT INTO users (username, password, nickname, avatar) VALUES (?, ?, ?, ?)',
      [username, hashedPassword, nickname || username, avatar]
    );

    const [newUser] = await db.query(
      'SELECT id, username, nickname, avatar FROM users WHERE id = ?',
      [result.insertId]
    );

    // 注册后自动登录，返回 token
    const token = generateToken({
      id: newUser[0].id,
      username: newUser[0].username
    });

    res.json({
      code: 0,
      message: '注册成功',
      data: {
        token,
        userInfo: newUser[0]
      }
    });
  } catch (err) {
    res.json({ code: 500, message: '服务器错误: ' + err.message });
  }
});

// ==================== 获取当前用户信息（需要 token） ====================

/**
 * GET /api/auth/me
 * 用 token 获取当前用户信息（验证 token 有效性）
 */
router.get('/me', verifyToken, async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id, username, nickname, avatar, openid, created_at FROM users WHERE id = ?',
      [req.user.id]
    );
    if (rows.length === 0) {
      return res.json({ code: 1, message: '用户不存在' });
    }
    const user = rows[0];
    res.json({
      code: 0,
      data: {
        id: user.id,
        username: user.username,
        nickname: user.nickname,
        avatar: user.avatar,
        isWxLogin: !!user.openid,
        createdAt: user.created_at
      }
    });
  } catch (err) {
    res.json({ code: 500, message: '服务器错误: ' + err.message });
  }
});

// ==================== AI 行程规划（需要 token） ====================

/**
 * 获取用户最近的 AI 行程规划
 * GET /api/auth/plan/:userId
 */
router.get('/plan/:userId', async (req, res) => {
  const { userId } = req.params;
  try {
    const [rows] = await db.query(
      'SELECT * FROM ai_plans WHERE user_id = ? ORDER BY updated_at DESC LIMIT 1',
      [userId]
    );
    if (rows.length === 0) {
      return res.json({ code: 0, data: null, message: '暂无规划记录' });
    }
    res.json({ code: 0, data: rows[0] });
  } catch (err) {
    res.json({ code: 500, message: '服务器错误: ' + err.message });
  }
});

/**
 * 保存 / 更新 AI 行程规划
 * POST /api/auth/plan
 */
router.post('/plan', async (req, res) => {
  const { user_id, city_id, plan_data } = req.body;
  if (!user_id || !plan_data) {
    return res.json({ code: 1, message: '参数不完整' });
  }
  try {
    const [existing] = await db.query(
      'SELECT id FROM ai_plans WHERE user_id = ? AND city_id = ?',
      [user_id, city_id || 1]
    );
    if (existing.length > 0) {
      await db.query(
        'UPDATE ai_plans SET plan_data = ?, updated_at = NOW() WHERE id = ?',
        [JSON.stringify(plan_data), existing[0].id]
      );
    } else {
      await db.query(
        'INSERT INTO ai_plans (user_id, city_id, plan_data) VALUES (?, ?, ?)',
        [user_id, city_id || 1, JSON.stringify(plan_data)]
      );
    }
    res.json({ code: 0, message: '规划已保存' });
  } catch (err) {
    res.json({ code: 500, message: '服务器错误: ' + err.message });
  }
});

module.exports = router;
