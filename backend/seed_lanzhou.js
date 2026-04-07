/**
 * 兰州美食地图 - 数据种子脚本
 * 数据来源：抖音「盈盈吃不饱🍖」极限48小时逛吃兰州 + Trip.com + 携程攻略 + 本地人推荐
 * 运行方式：node seed_lanzhou.js
 * 城市ID：2（需先在 cities 表中创建兰州）
 */
const db = require('./db');

const lanzhouShops = [
  {
    name: '德元纯汤牛肉面(二热总店)',
    category: '牛肉面',
    lat: 36.0611, lng: 103.8343,
    address: '兰州市城关区嘉峪关西路（二热附近）',
    intro: '1993年创立的兰州老字号纯汤牛肉面，30年历史，汤底清澈鲜醇，面条劲道，讲究"一清二白三红四绿五黄"，可选毛细/二细/韭叶等多种面型，是兰州网约车司机私藏推荐的正宗老店。',
    rating: 4.7,
    credibility: '高',
    must_order: '纯汤牛肉面（毛细/二细）、肉蛋双飞',
    amap_url: 'https://uri.amap.com/search?keyword=德元纯汤牛肉面&city=兰州&src=food_map&callnative=1',
    source: '抖音视频第一站 + Trip.com评价 + 本地人推荐',
    is_featured: 1,
    day_tag: '早',
    price_per_person: 14,
    review: '本地人评价：第一站德元，一点都不权威（3赞，甘肃本地人）',
  },
  {
    name: '成丰肥肠面',
    category: '面食',
    lat: 36.0589, lng: 103.8412,
    address: '兰州市城关区附近',
    intro: '藏在兰州街巷里的肥肠面馆，是本地人才知道的隐秘老店，肥肠处理干净无异味，面汤浓郁鲜香，评论区本地人直呼"太权威了"，是视频博主花了大功夫才找到的宝藏小馆。',
    rating: 4.6,
    credibility: '高',
    must_order: '肥肠面、肥肠汤',
    amap_url: 'https://uri.amap.com/search?keyword=成丰肥肠面&city=兰州&src=food_map&callnative=1',
    source: '抖音视频 + 评论区高赞验证',
    is_featured: 1,
    day_tag: '早/中',
    price_per_person: 15,
    review: '"不是？成丰肥肠面都能给你找着啊？太权威了"（9赞，评论区高赞）',
  },
  {
    name: '曾记香酥洋芋片+凤栖梧',
    category: '小吃',
    lat: 36.0634, lng: 103.8289,
    address: '兰州市城关区附近',
    intro: '兰州街头特色小吃组合，曾记洋芋片用油泼辣子调味，外酥里糯香辣过瘾；旁边的凤栖梧是本地人才知道的宝藏小店，评论区称"凤栖梧都给你发现了，攻略做的真足"。',
    rating: 4.5,
    credibility: '高',
    must_order: '香酥洋芋片、凤栖梧特色小吃',
    amap_url: 'https://uri.amap.com/search?keyword=曾记香酥洋芋片兰州&city=兰州&src=food_map&callnative=1',
    source: '抖音视频 + 评论区验证',
    is_featured: 0,
    day_tag: '中/晚',
    price_per_person: 12,
    review: '"凤栖梧都给你发现了 攻略做的真足啊"（6赞，评论区）',
  },
  {
    name: '茂学特色牛犊肉',
    category: '西北菜',
    lat: 36.0712, lng: 103.8156,
    address: '兰州市城关区附近',
    intro: '兰州特色爆炒牛犊肉专门店，牛犊肉质细嫩，大火爆炒后鲜香四溢，是兰州西北菜的代表性菜品，重油重咸下饭神菜，本地人聚餐必点，份量十足。',
    rating: 4.5,
    credibility: '中',
    must_order: '爆炒牛犊肉、拉条子',
    amap_url: 'https://uri.amap.com/search?keyword=茂学牛犊肉兰州&city=兰州&src=food_map&callnative=1',
    source: '抖音视频',
    is_featured: 0,
    day_tag: '中/晚',
    price_per_person: 55,
    review: '无',
  },
  {
    name: '米家凉卤面+桥门程记酸奶',
    category: '面食/甜食',
    lat: 36.0623, lng: 103.8345,
    address: '兰州市城关区大众巷附近',
    intro: '大众巷里的经典凉卤面，面条劲道，卤汁鲜香，是兰州夏日消暑首选；旁边的桥门程记酸奶用传统工艺制作，酸甜浓稠，是兰州本地人从小喝到大的老味道，两家搭配绝配。',
    rating: 4.5,
    credibility: '高',
    must_order: '凉卤面、程记酸奶',
    amap_url: 'https://uri.amap.com/search?keyword=米家凉卤面兰州大众巷&city=兰州&src=food_map&callnative=1',
    source: '抖音视频 + 本地美食指南',
    is_featured: 0,
    day_tag: '中',
    price_per_person: 20,
    review: '无',
  },
  {
    name: '新大众酒楼',
    category: '西北菜',
    lat: 36.0645, lng: 103.8312,
    address: '兰州市城关区大众巷附近',
    intro: '兰州老字号西北菜馆，传承地道陇菜风味，招牌手抓羊肉和黄焖羊肉是必点，环境大气，是本地人宴请聚餐的首选场所，也是游客了解正宗兰州菜的好去处。',
    rating: 4.4,
    credibility: '中',
    must_order: '手抓羊肉、黄焖羊肉、三炮台',
    amap_url: 'https://uri.amap.com/search?keyword=新大众酒楼兰州&city=兰州&src=food_map&callnative=1',
    source: '抖音视频',
    is_featured: 0,
    day_tag: '中/晚',
    price_per_person: 65,
    review: '无',
  },
  {
    name: '吉开包子馆',
    category: '清真包子',
    lat: 36.0589, lng: 103.8423,
    address: '兰州市城关区附近',
    intro: '藏在兰州街巷里的清真包子馆，牛肉馅包子皮薄馅大，咬开飆汁，被本地甘肃人认为比名气更大的胡家包子还好吃，是真正的本地人私藏宝藏，终于被这次视频发现。',
    rating: 4.7,
    credibility: '高',
    must_order: '牛肉包子、牛肉粉丝汤',
    amap_url: 'https://uri.amap.com/search?keyword=吉开包子馆兰州&city=兰州&src=food_map&callnative=1',
    source: '抖音视频 + 评论区甘肃本地人高赞',
    is_featured: 1,
    day_tag: '早/中',
    price_per_person: 18,
    review: '"天呐，博主竟然找到了吉开包子，我一直认为它比胡家包子好吃，终于被发现啦"（3赞，甘肃本地人）',
  },
  {
    name: '清真·春台手抓(总店)',
    category: '手抓羊肉',
    lat: 36.0534, lng: 103.7956,
    address: '兰州市七里河区硷沟沿274号大唐宫C塔1层003室',
    intro: '小西湖手抓一条街上的正宗春台手抓总店，Trip.com满分口碑，专选东乡贡羊，手抓肋条肥瘦三七开，清水煮后撒椒盐，肉质鲜嫩无膻味，三泡台免费续杯，晚6点后排队1小时起。',
    rating: 4.8,
    credibility: '高',
    must_order: '热手抓肋条、三泡台、东乡土豆片',
    amap_url: 'https://uri.amap.com/search?keyword=春台手抓总店兰州&city=兰州&src=food_map&callnative=1',
    source: '抖音视频 + Trip.com 5.0满分 + 携程攻略 + 本地人推荐',
    is_featured: 1,
    day_tag: '中/晚',
    price_per_person: 85,
    review: '"手抓羊肉真的太好吃啦！！！沒有羊膻味，十分鮮嫩，一定要試試啊"（Trip.com高赞）',
  },
  {
    name: '大背头陇西腊肉+正宁路夜市',
    category: '夜市/腊肉',
    lat: 36.0623, lng: 103.8234,
    address: '兰州市城关区正宁路（正宁路夜市）',
    intro: '正宁路夜市里的陇西腊肉摊，腊肉香醇入味；正宁路夜市是全国六大著名夜市之一，上过《舌尖上的中国》，每晚8-10点人气最旺，烤羊肉、牛奶鸡蛋醪糟、羊杂碎应有尽有。',
    rating: 4.8,
    credibility: '高',
    must_order: '陇西腊肉、烤羊肉串、牛奶鸡蛋醪糟、羊杂碎',
    amap_url: 'https://uri.amap.com/search?keyword=正宁路夜市兰州&city=兰州&src=food_map&callnative=1',
    source: '抖音视频 + 《舌尖上的中国》 + 携程攻略',
    is_featured: 1,
    day_tag: '晚',
    price_per_person: 40,
    review: '"正宁路作为兰州人气最旺的夜市，本地人甚至比游客还爱去逛"（携程攻略）',
  },
  {
    name: '尕周羊杂碎',
    category: '羊杂碎',
    lat: 36.0612, lng: 103.8289,
    address: '兰州市城关区附近',
    intro: '兰州特色羊杂碎专门店，主料羊心肝肺切碎，辅料肠肚头蹄肉切丝，处理干净无膻味，汤底酸辣鲜香，是兰州本地人最爱的宵夜选择，与外地羊杂碎完全不同的西北风味。',
    rating: 4.5,
    credibility: '高',
    must_order: '羊杂碎汤、干拌羊杂',
    amap_url: 'https://uri.amap.com/search?keyword=尕周羊杂碎兰州&city=兰州&src=food_map&callnative=1',
    source: '抖音视频 + 本地美食指南',
    is_featured: 0,
    day_tag: '早/晚',
    price_per_person: 25,
    review: '"兰州的羊杂碎和外地的完全不一样，完全没有膻味并且酸辣可口"（本地美食指南）',
  },
  {
    name: '张掖路菜市场二楼',
    category: '市场小吃',
    lat: 36.0634, lng: 103.8312,
    address: '兰州市城关区张掖路菜市场二楼',
    intro: '藏在张掖路菜市场二楼的隐秘美食聚集地，各类兰州地道小吃应有尽有，灰豆子、酿皮、炒面片一应俱全，是本地人日常买菜顺便解馋的地方，烟火气十足，价格亲民。',
    rating: 4.3,
    credibility: '中',
    must_order: '灰豆子、酿皮、炒面片',
    amap_url: 'https://uri.amap.com/search?keyword=张掖路菜市场兰州&city=兰州&src=food_map&callnative=1',
    source: '抖音视频',
    is_featured: 0,
    day_tag: '早/中',
    price_per_person: 15,
    review: '无',
  },
  {
    name: '马老三烤肉+兰州酸奶',
    category: '烤肉',
    lat: 36.0623, lng: 103.8234,
    address: '兰州市城关区正宁路附近',
    intro: '兰州街头烤肉摊，讲究两瘦夹一肥，油脂让羊肉绽放光彩，辣子点缀其上，一口下去满足感爆棚；搭配一杯兰州本地酸奶，酸甜浓稠解腻，是西北宵夜的经典组合。',
    rating: 4.5,
    credibility: '中',
    must_order: '烤羊肉串（两瘦夹一肥）、兰州酸奶',
    amap_url: 'https://uri.amap.com/search?keyword=马老三烤肉兰州&city=兰州&src=food_map&callnative=1',
    source: '抖音视频 + 凤凰网西北美食专题',
    is_featured: 0,
    day_tag: '晚',
    price_per_person: 35,
    review: '无',
  },
  {
    name: '洋芋格格+荷叶饼加菜',
    category: '小吃',
    lat: 36.0656, lng: 103.8178,
    address: '兰州市城关区附近',
    intro: '兰州特色洋芋格格小摊，土豆切块蒸熟后浇上油泼辣子和调料，软糯香辣，是兰州街头最接地气的小吃；搭配荷叶饼加菜，简单却充满西北风味。',
    rating: 4.3,
    credibility: '中',
    must_order: '洋芋格格、荷叶饼加菜',
    amap_url: 'https://uri.amap.com/search?keyword=洋芋格格兰州&city=兰州&src=food_map&callnative=1',
    source: '抖音视频',
    is_featured: 0,
    day_tag: '中/晚',
    price_per_person: 12,
    review: '无',
  },
  {
    name: '陇上浆水源+五泉高家甜食',
    category: '甜食/饮品',
    lat: 36.0512, lng: 103.8089,
    address: '兰州市城关区五泉山附近',
    intro: '五泉山脚下的浆水和甜食组合，陇上浆水源的浆水清香开胃，是西北夏日消暑神器；高家甜食的灰豆子、甜醅子是兰州老字号甜品，甜而不腻，逛完五泉山必吃。',
    rating: 4.4,
    credibility: '中',
    must_order: '浆水、灰豆子、甜醅子',
    amap_url: 'https://uri.amap.com/search?keyword=五泉山甜食兰州&city=兰州&src=food_map&callnative=1',
    source: '抖音视频 + 本地美食指南',
    is_featured: 0,
    day_tag: '中',
    price_per_person: 10,
    review: '无',
  },
  {
    name: '再回首(张掖路道升巷)',
    category: '酿皮/小吃',
    lat: 36.0645, lng: 103.8289,
    address: '兰州市城关区张掖路道升巷',
    intro: '兰州最知名的酿皮老店，精选优质面粉制作，配料独特，高担酿皮口感劲道，麻辣三拌和土豆泥馅饼也是必点；连锁门店出品稳定，离甘肃省博物馆很近，逛完博物馆直接来吃。',
    rating: 4.6,
    credibility: '高',
    must_order: '高担酿皮、麻辣三拌、土豆泥馅饼',
    amap_url: 'https://uri.amap.com/search?keyword=再回首酿皮兰州道升巷&city=兰州&src=food_map&callnative=1',
    source: '抖音视频 + 本地美食指南 + 大众点评',
    is_featured: 1,
    day_tag: '中',
    price_per_person: 22,
    review: '"连锁的小吃集合店，出品稳定种类齐全。推荐高担酿皮、麻辣三拌、土豆泥馅饼"（本地美食指南）',
  },
  {
    name: '马三洋芋片',
    category: '小吃',
    lat: 36.0623, lng: 103.8234,
    address: '兰州市城关区正宁路附近',
    intro: '兰州网红洋芋片摊，土豆切片冷泡热煮，一大勺油泼辣子是灵魂，可搭配豆皮、牛肚和炸年糕；注意本地人评价认为油较大、性价比一般，网红效应大于实际口碑。',
    rating: 4.0,
    credibility: '中',
    must_order: '洋芋片、豆皮、胡萝卜素饮料',
    amap_url: 'https://uri.amap.com/search?keyword=马三洋芋片兰州&city=兰州&src=food_map&callnative=1',
    source: '抖音视频 + 本地美食指南（有争议）',
    is_featured: 0,
    day_tag: '晚',
    price_per_person: 10,
    review: '"马三洋芋片真挺一般，油太大，如果人多的话不值得排队"（本地人评价，负面）',
  },
  {
    name: '杜记甜食(大众巷)',
    category: '甜食',
    lat: 36.0634, lng: 103.8312,
    address: '兰州市城关区张掖路大众巷',
    intro: '1989年被甘肃省商业厅授予"金城灰豆王"称号的老字号甜食店，灰豆子风味独特，甜醅子、牛奶鸡蛋醪糟、酿皮、晶糕、炒粉一应俱全，本地美食指南强烈推荐"不想到处跑就在这家吃就够了"。',
    rating: 4.7,
    credibility: '高',
    must_order: '灰豆子、甜醅子、牛奶鸡蛋醪糟、晶糕、炒粉',
    amap_url: 'https://uri.amap.com/search?keyword=杜记甜食大众巷兰州&city=兰州&src=food_map&callnative=1',
    source: '抖音视频 + 本地美食指南 + 大众点评',
    is_featured: 1,
    day_tag: '早/中',
    price_per_person: 15,
    review: '"强烈推荐这家！小吃一次配齐，都非常好吃。不想到处跑就在这家吃就够了"（本地美食指南）',
  },
  {
    name: '裴阿福杏皮茶',
    category: '饮品',
    lat: 36.0634, lng: 103.8289,
    address: '兰州市城关区附近',
    intro: '兰州特色杏皮茶品牌，用新鲜杏皮熬制，酸酸甜甜还有真实果肉，口感清爽，是西北夏日消暑的独特饮品，与酸梅汤相似但更有西北风味，一杯下去很快就喝完了。',
    rating: 4.4,
    credibility: '中',
    must_order: '杏皮茶',
    amap_url: 'https://uri.amap.com/search?keyword=裴阿福杏皮茶兰州&city=兰州&src=food_map&callnative=1',
    source: '抖音视频 + 本地美食指南',
    is_featured: 0,
    day_tag: '中/晚',
    price_per_person: 8,
    review: '"杏皮茶和酸梅汤很像，酸酸甜甜的还有真实果肉，一杯下去很快就喝完了"（本地美食指南）',
  },
  {
    name: '张掖路甜食店',
    category: '甜食',
    lat: 36.0645, lng: 103.8312,
    address: '兰州市城关区张掖路步行街',
    intro: '1956年成立的兰州老字号甜食店，70年历史，位于张掖路步行街核心地段，是兰州十大小吃店之一，灰豆子、甜醅子等传统甜食是老兰州人的记忆，游客打卡必到之处。',
    rating: 4.6,
    credibility: '高',
    must_order: '灰豆子、甜醅子、热冬果',
    amap_url: 'https://uri.amap.com/search?keyword=张掖路甜食店兰州&city=兰州&src=food_map&callnative=1',
    source: '抖音视频 + 兰州十大小吃店推荐',
    is_featured: 0,
    day_tag: '中',
    price_per_person: 12,
    review: '无',
  },
  {
    name: '放哈甜胚子奶茶',
    category: '饮品',
    lat: 36.0634, lng: 103.8267,
    address: '兰州市城关区（多门店）',
    intro: '兰州本土原创奶茶品牌，甜胚子奶茶是兰州独有，将传统甜醅子（燕麦酒酿）与奶茶结合，麦香酸甜回甘，与普通奶茶完全不同，目前只在西北地区有店，是来兰州必喝的本土饮品。',
    rating: 4.6,
    credibility: '高',
    must_order: '甜胚子奶茶（招牌1000ml大杯）',
    amap_url: 'https://uri.amap.com/search?keyword=放哈甜胚子奶茶兰州&city=兰州&src=food_map&callnative=1',
    source: '抖音视频 + 携程攻略 + 本地美食指南',
    is_featured: 1,
    day_tag: '中/晚',
    price_per_person: 15,
    review: '"甜胚子奶茶是兰州独有的，强烈推荐!!!特别好喝，味道很特别跟以往的奶茶有很大的差别"（携程攻略高赞）',
  },
];

async function seed() {
  try {
    // 1. 创建兰州城市（如果不存在）
    const [cityRows] = await db.execute("SELECT id FROM cities WHERE name = '兰州'");
    let cityId;
    if (cityRows.length === 0) {
      const [result] = await db.execute(
        "INSERT INTO cities (name, description) VALUES (?, ?)",
        ['兰州', '黄河之都·金城兰州，西北美食重镇']
      );
      cityId = result.insertId;
      console.log(`✅ 创建城市「兰州」成功，city_id = ${cityId}`);
    } else {
      cityId = cityRows[0].id;
      console.log(`ℹ️  城市「兰州」已存在，city_id = ${cityId}`);
    }

    // 2. 批量写入店铺（去重：按城市+店铺名）
    let inserted = 0;
    let skipped = 0;
    for (const shop of lanzhouShops) {
      const [existing] = await db.execute(
        "SELECT id FROM shops WHERE city_id = ? AND name = ?",
        [cityId, shop.name]
      );
      if (existing.length > 0) {
        console.log(`⏭️  跳过（已存在）: ${shop.name}`);
        skipped++;
        continue;
      }
      await db.execute(
        `INSERT INTO shops 
         (city_id, name, category, lat, lng, address, intro, rating, credibility, must_order, amap_url, source, is_featured, day_tag, price_per_person, review)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          cityId,
          shop.name, shop.category,
          shop.lat, shop.lng,
          shop.address, shop.intro,
          shop.rating, shop.credibility,
          shop.must_order, shop.amap_url,
          shop.source, shop.is_featured,
          shop.day_tag, shop.price_per_person,
          shop.review || null,
        ]
      );
      console.log(`✅ 写入: ${shop.name} (评分:${shop.rating}, 推荐:${shop.is_featured ? '⭐' : ''})`);
      inserted++;
    }

    console.log(`\n🎉 兰州数据写入完成！`);
    console.log(`   新增: ${inserted} 家`);
    console.log(`   跳过: ${skipped} 家`);
    console.log(`   城市ID: ${cityId}`);
    
    // 3. 验证
    const [total] = await db.execute("SELECT COUNT(*) as cnt FROM shops WHERE city_id = ?", [cityId]);
    console.log(`   数据库总店铺数: ${total[0].cnt} 家`);
    
    process.exit(0);
  } catch (err) {
    console.error('❌ 写入失败:', err.message);
    process.exit(1);
  }
}

seed();
