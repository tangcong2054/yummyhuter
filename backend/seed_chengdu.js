/**
 * 成都美食地图 - 测试数据种子脚本
 * 数据来源：成都极限48小时美食视频 + 评论区整理
 * 运行方式：node seed_chengdu.js
 */

const db = require('./db');

const chengduShops = [
  {
    name: '私房水饺(盛华苑)',
    category: '面食',
    lat: 30.6512, lng: 104.0912,
    address: '成都市锦江区盛华苑附近',
    rating: 4.8,
    credibility: '高',
    must_order: '甜辣水饺、红油水饺、清汤水饺',
    amap_url: 'https://uri.amap.com/search?keyword=私房水饺&city=成都&src=chengdu_food_map&callnative=1',
    source: 'B站视频第一站+评论区验证',
    is_featured: 1,
    day_tag: '早/中',
    price_per_person: 28,
  },
  {
    name: '牛市口家常味',
    category: '面食',
    lat: 30.6489, lng: 104.0978,
    address: '成都市锦江区牛市口附近',
    rating: 4.5,
    credibility: '中',
    must_order: '家常面、红油抄手、担担面',
    amap_url: 'https://uri.amap.com/search?keyword=牛市口家常味&city=成都&src=chengdu_food_map&callnative=1',
    source: 'B站视频',
    is_featured: 0,
    day_tag: '早',
    price_per_person: 22,
  },
  {
    name: '簇桥豆腐脑花',
    category: '小吃',
    lat: 30.6021, lng: 104.0234,
    address: '成都市武侯区簇桥附近',
    rating: 4.3,
    credibility: '中',
    must_order: '豆腐脑花、麻辣豆花、甜豆花',
    amap_url: 'https://uri.amap.com/search?keyword=簇桥豆腐脑花&city=成都&src=chengdu_food_map&callnative=1',
    source: 'B站视频',
    is_featured: 0,
    day_tag: '早',
    price_per_person: 12,
  },
  {
    name: '龙户人家串串香+隔壁冰粉',
    category: '火锅/串串',
    lat: 30.6234, lng: 104.0456,
    address: '成都市武侯区龙华路附近',
    rating: 4.6,
    credibility: '中',
    must_order: '各类串串、麻辣红汤、隔壁冰粉',
    amap_url: 'https://uri.amap.com/search?keyword=龙户人家串串香&city=成都&src=chengdu_food_map&callnative=1',
    source: 'B站视频',
    is_featured: 0,
    day_tag: '中/晚',
    price_per_person: 40,
  },
  {
    name: '小妹滋补蹄花',
    category: '炖品',
    lat: 30.6589, lng: 104.0612,
    address: '成都市青羊区附近',
    rating: 4.5,
    credibility: '中',
    must_order: '原味蹄花、红烧蹄花、炖汤',
    amap_url: 'https://uri.amap.com/search?keyword=小妹滋补蹄花&city=成都&src=chengdu_food_map&callnative=1',
    source: 'B站视频',
    is_featured: 0,
    day_tag: '中/晚',
    price_per_person: 50,
  },
  {
    name: '龙森园火锅(琴台路)',
    category: '火锅',
    lat: 30.6634, lng: 104.0521,
    address: '成都市青羊区琴台路60号',
    rating: 4.9,
    credibility: '高',
    must_order: '毛肚、黄喉、鹅肠、红糖糍粑、醪糟冰粉',
    amap_url: 'https://uri.amap.com/poi?sourceApplication=chengdu_food_map&keywords=龙森园火锅&city=成都&callnative=1',
    source: 'B站视频+评论区高赞+Tripadvisor+大众点评全国50大必吃+米其林推荐',
    is_featured: 1,
    day_tag: '晚',
    price_per_person: 125,
  },
  {
    name: '乐山鲜知味钵钵鸡',
    category: '钵钵鸡',
    lat: 30.6712, lng: 104.0389,
    address: '成都市青羊区草堂北路22号',
    rating: 4.7,
    credibility: '高',
    must_order: '红油钵钵鸡、藤椒钵钵鸡、各类签签',
    amap_url: 'https://uri.amap.com/search?keyword=乐山鲜知味钵钵鸡&city=成都&src=chengdu_food_map&callnative=1',
    source: 'B站视频+什么值得买推荐',
    is_featured: 1,
    day_tag: '中/晚',
    price_per_person: 32,
  },
  {
    name: '贺记蛋烘糕',
    category: '小吃',
    lat: 30.6634, lng: 104.0678,
    address: '成都市青羊区文庙西街1号附8号(石室中学对面)',
    rating: 4.8,
    credibility: '高',
    must_order: '奶油肉松、芝士、麻辣牛肉、红豆',
    amap_url: 'https://uri.amap.com/search?keyword=贺记蛋烘糕&city=成都&src=chengdu_food_map&callnative=1',
    source: 'B站视频+大众点评高赞+本地人推荐',
    is_featured: 1,
    day_tag: '早/中',
    price_per_person: 6,
  },
  {
    name: '张记好实惠冒菜',
    category: '冒菜',
    lat: 30.6756, lng: 104.0534,
    address: '成都市金牛区附近',
    rating: 4.4,
    credibility: '中',
    must_order: '冒菜、各类配菜、红油汤底',
    amap_url: 'https://uri.amap.com/search?keyword=张记好实惠冒菜&city=成都&src=chengdu_food_map&callnative=1',
    source: 'B站视频',
    is_featured: 0,
    day_tag: '中',
    price_per_person: 28,
  },
  {
    name: '黄孃甜不辣+山面包+树夏',
    category: '小吃',
    lat: 30.6312, lng: 104.1089,
    address: '成都市武侯区电信南街九如村33号院附近',
    rating: 4.6,
    credibility: '高',
    must_order: '甜不辣、特制蘸料、山面包',
    amap_url: 'https://uri.amap.com/search?keyword=黄孃甜不辣&city=成都&src=chengdu_food_map&callnative=1',
    source: 'B站视频+什么值得买本地人推荐',
    is_featured: 0,
    day_tag: '中/晚',
    price_per_person: 12,
  },
  {
    name: '玉林市场+签名饼屋',
    category: '小吃',
    lat: 30.6389, lng: 104.0934,
    address: '成都市武侯区玉林市场附近',
    rating: 4.4,
    credibility: '中',
    must_order: '各类市场小吃、签名饼',
    amap_url: 'https://uri.amap.com/search?keyword=玉林市场签名饼屋&city=成都&src=chengdu_food_map&callnative=1',
    source: 'B站视频',
    is_featured: 0,
    day_tag: '早/中',
    price_per_person: 12,
  },
  {
    name: '羅老頭糖油果子+味之绝',
    category: '小吃',
    lat: 30.6645, lng: 104.0589,
    address: '成都市青羊区宽窄巷子附近',
    rating: 4.7,
    credibility: '高',
    must_order: '糖油果子、各类小吃',
    amap_url: 'https://uri.amap.com/search?keyword=罗老头糖油果子&city=成都&src=chengdu_food_map&callnative=1',
    source: 'B站视频+什么值得买推荐',
    is_featured: 0,
    day_tag: '早/中',
    price_per_person: 10,
  },
  {
    name: '泸州酸菜豆花(共和路店)',
    category: '豆花',
    lat: 30.6534, lng: 104.0823,
    address: '成都市锦江区共和路附近',
    rating: 4.5,
    credibility: '中',
    must_order: '酸菜豆花、豆花面、泡菜',
    amap_url: 'https://uri.amap.com/search?keyword=泸州酸菜豆花&city=成都&src=chengdu_food_map&callnative=1',
    source: 'B站视频',
    is_featured: 0,
    day_tag: '早/中',
    price_per_person: 20,
  },
  {
    name: '唐家寺腌卤+庆妹儿面馆',
    category: '卤味/面食',
    lat: 30.6923, lng: 104.1089,
    address: '成都市成华区唐家寺附近',
    rating: 4.5,
    credibility: '中',
    must_order: '卤味拼盘、红油面、庆妹儿面',
    amap_url: 'https://uri.amap.com/search?keyword=唐家寺腌卤&city=成都&src=chengdu_food_map&callnative=1',
    source: 'B站视频',
    is_featured: 0,
    day_tag: '早',
    price_per_person: 30,
  },
  {
    name: '朱碧琼肥肠粉',
    category: '面食',
    lat: 30.6712, lng: 104.0312,
    address: '成都市金牛区抚琴西南街1号附22号(抚琴菜市场内)',
    rating: 4.9,
    credibility: '高',
    must_order: '肥肠粉、节子、心肺、配锅盔',
    amap_url: 'https://uri.amap.com/search?keyword=朱碧琼肥肠粉&city=成都&src=chengdu_food_map&callnative=1',
    source: 'B站视频+央视新闻报道+机核评论高赞+40年老店',
    is_featured: 1,
    day_tag: '早/中',
    price_per_person: 16,
  },
  {
    name: '丹棱大雅油冻粑',
    category: '小吃',
    lat: 30.6789, lng: 104.0534,
    address: '成都市金牛区附近',
    rating: 4.4,
    credibility: '中',
    must_order: '油冻粑、各类小吃',
    amap_url: 'https://uri.amap.com/search?keyword=丹棱大雅油冻粑&city=成都&src=chengdu_food_map&callnative=1',
    source: 'B站视频',
    is_featured: 0,
    day_tag: '早',
    price_per_person: 10,
  },
  {
    name: '严太婆锅盔+洞子口张老二',
    category: '小吃',
    lat: 30.6756, lng: 104.0623,
    address: '成都市金牛区人民中路三段19号(文殊院K出口)',
    rating: 4.7,
    credibility: '高',
    must_order: '军屯锅盔、甜水面、黄凉粉',
    amap_url: 'https://uri.amap.com/search?keyword=严太婆锅盔&city=成都&src=chengdu_food_map&callnative=1',
    source: 'B站视频+小宇宙播客推荐',
    is_featured: 0,
    day_tag: '早/中',
    price_per_person: 6,
  },
  {
    name: '晏烤鸭',
    category: '烤鸭',
    lat: 30.6745, lng: 104.0656,
    address: '成都市文殊院附近正府街66号',
    rating: 4.8,
    credibility: '高',
    must_order: '冒烤鸭、烤鸭卷饼、鸭架汤',
    amap_url: 'https://uri.amap.com/search?keyword=晏烤鸭成都&city=成都&src=chengdu_food_map&callnative=1',
    source: 'B站视频+什么值得买本地推荐',
    is_featured: 1,
    day_tag: '中/晚',
    price_per_person: 40,
  },
  {
    name: '罗姐竹笋芋儿鸡',
    category: '炖品',
    lat: 30.6812, lng: 104.0712,
    address: '成都市金牛区附近',
    rating: 4.6,
    credibility: '中',
    must_order: '竹笋芋儿鸡、芋头、竹笋',
    amap_url: 'https://uri.amap.com/search?keyword=罗姐竹笋芋儿鸡&city=成都&src=chengdu_food_map&callnative=1',
    source: 'B站视频',
    is_featured: 0,
    day_tag: '中/晚',
    price_per_person: 65,
  },
  {
    name: '黑竹香鸡',
    category: '炖品',
    lat: 30.6845, lng: 104.0423,
    address: '成都市金牛区营和街营和巷40号',
    rating: 4.6,
    credibility: '高',
    must_order: '芋儿鸡、黑竹香鸡',
    amap_url: 'https://uri.amap.com/search?keyword=黑竹香鸡成都&city=成都&src=chengdu_food_map&callnative=1',
    source: '评论区高赞推荐(本地四川人)',
    is_featured: 1,
    day_tag: '中/晚',
    price_per_person: 65,
  },
];

// Haversine 公式计算两点距离（单位：米）
function haversine(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) * Math.sin(dLng/2)**2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)));
}

// 计算每家店最近的两家店
function calcNearest(shops) {
  return shops.map(shop => {
    const others = shops.filter(s => s.name !== shop.name);
    const withDist = others.map(s => ({
      name: s.name,
      dist: haversine(shop.lat, shop.lng, s.lat, s.lng)
    }));
    withDist.sort((a, b) => a.dist - b.dist);
    return {
      ...shop,
      nearest_shops: withDist.slice(0, 2).map(s => `${s.name}(${s.dist}m)`)
    };
  });
}

async function seed() {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    // 新增或获取成都城市
    let [cityRows] = await conn.query('SELECT id FROM cities WHERE name = ?', ['成都']);
    let cityId;
    if (cityRows.length === 0) {
      const [result] = await conn.query(
        'INSERT INTO cities (name, description) VALUES (?, ?)',
        ['成都', '天府之国，美食天堂，极限48小时吃遍成都！']
      );
      cityId = result.insertId;
      console.log(`✅ 城市「成都」创建成功，ID: ${cityId}`);
    } else {
      cityId = cityRows[0].id;
      console.log(`ℹ️  城市「成都」已存在，ID: ${cityId}`);
    }

    // 计算最近距离
    const shopsWithNearest = calcNearest(chengduShops);

    // 写入店铺
    let insertCount = 0, skipCount = 0;
    for (const shop of shopsWithNearest) {
      const [exist] = await conn.query(
        'SELECT id FROM shops WHERE city_id = ? AND name = ?', [cityId, shop.name]
      );
      if (exist.length > 0) {
        skipCount++;
        continue;
      }
      await conn.query(
        `INSERT INTO shops (city_id, name, category, lat, lng, address, rating, credibility,
         nearest_shops, must_order, amap_url, source, is_featured, day_tag, price_per_person)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [cityId, shop.name, shop.category, shop.lat, shop.lng, shop.address,
         shop.rating, shop.credibility, JSON.stringify(shop.nearest_shops),
         shop.must_order, shop.amap_url, shop.source, shop.is_featured,
         shop.day_tag, shop.price_per_person]
      );
      insertCount++;
    }

    await conn.commit();
    console.log(`\n🎉 成都数据写入完成！`);
    console.log(`   新增店铺: ${insertCount} 家`);
    console.log(`   已跳过(重复): ${skipCount} 家`);
    console.log(`   总计: ${chengduShops.length} 家\n`);
  } catch (err) {
    await conn.rollback();
    console.error('❌ 写入失败:', err.message);
  } finally {
    conn.release();
    process.exit(0);
  }
}

seed();
