/**
 * @file oriHubData.js
 * @description adidas ORI HUB — STAN SMITH 互动活动全量配置数据（地图点位、5款游戏、6大品牌空间、任务与规则）。
 */

export const ASSETS = {
  exhibitionPoster: '/src/assets/images/stan_exhibition_poster_1798591334591.jpg',
  hotelFrame: '/src/assets/images/stan_hotel_frame_1798591336443.jpg',
  courtHero: '/src/assets/images/stan_court_hero_1798591334962.jpg',
  streetSkate: '/src/assets/images/stan_street_skate_1798591334513.jpg',
};

export const GAMES = [
  {
    id: 'tennis',
    code: 'Stan公开赛',
    title: '网球 Stan 公开赛',
    shortTitle: 'Stan公开赛',
    subtitle: '实力争霸',
    desc: '精准击球落入目标得分区域，累计 60 分即刻通关赢取游戏币。',
    mapLabel: 'Stan公开赛',
    mapX: 68,
    mapY: 22,
    rewardCoins: 10,
    targetScore: 60,
    durationSec: 30,
    image: ASSETS.courtHero,
    rules: [
      '点击或滑动球场击回飞来的网球，击中目标区得分更高。',
      '单局限时 30 秒，达到 60 分即可通关。',
      '当日首次通关可得 +10 游戏币，再次通关不再重复发放。',
      '完成 5 款全部游戏挑战额外解锁 +5 游戏币。',
    ],
    steps: [
      { num: '1', title: '观察来球', desc: '等待网球进入击球窗口区域' },
      { num: '2', title: '精准击球', desc: '点击发球/击球按钮命中高亮区' },
      { num: '3', title: '达标通关', desc: '限时内获得 60 分即通关' },
    ],
  },
  {
    id: 'skate',
    code: '街头滑板',
    title: '滑板公园重力滑板',
    shortTitle: '街头滑板',
    subtitle: '疾速避障',
    desc: '控制滑板在三条车道间穿梭，躲避路障并收集绿尾金币。',
    mapLabel: '街头滑板',
    mapX: 25,
    mapY: 31,
    rewardCoins: 10,
    targetScore: 60,
    durationSec: 30,
    image: ASSETS.streetSkate,
    rules: [
      '点击左/中/右车道或使用方向键切换滑板位置。',
      '收集 Stan 金币 +15 分，避开黑色路障（撞击扣 1 条生命）。',
      '单局限时 30 秒，达到 60 分或坚持结束并达标即通关。',
      '当日首次通关奖励 +10 游戏币。',
    ],
    steps: [
      { num: '1', title: '切换车道', desc: '点击轨道或按左右方向键移动' },
      { num: '2', title: '收集金币', desc: '躲避障碍物，拾取沿途金币' },
      { num: '3', title: '冲刺通关', desc: '保持生命并拿到 60 分以上' },
    ],
  },
  {
    id: 'art-puzzle',
    code: '街头艺术节',
    title: '街头艺术节拼图',
    shortTitle: '街头艺术节',
    subtitle: '限时复原',
    desc: '点击任意两块画格交换位置，在限定时间内还原完整艺术作品。',
    mapLabel: '街头艺术节',
    mapX: 20,
    mapY: 22,
    rewardCoins: 10,
    targetScore: 90,
    durationSec: 60,
    image: ASSETS.exhibitionPoster,
    rules: [
      '画布被打乱为 3×3 九宫格，点击选中第一块再点第二块即可交换。',
      '所有 9 格回到正确编号位置即刻通关。',
      '越少步数完成得分越高，限时 60 秒。',
      '当日首次通关奖励 +10 游戏币。',
    ],
    steps: [
      { num: '1', title: '观察位置', desc: '对照角落数字提示定位画格' },
      { num: '2', title: '点击交换', desc: '依次点击两块拼图完成互换' },
      { num: '3', title: '还原全图', desc: '限时内复原九宫格即可通关' },
    ],
  },
  {
    id: 'look-match',
    code: '绿尾秀场',
    title: '绿尾秀场 LOOK 挑战',
    shortTitle: '绿尾秀场',
    subtitle: '风格搭配',
    desc: '根据秀场主题关键词，快速挑选最契合的 Stan Smith 造型组合。',
    mapLabel: '绿尾秀场',
    mapX: 60,
    mapY: 42,
    rewardCoins: 10,
    targetScore: 60,
    durationSec: 40,
    image: ASSETS.hotelFrame,
    rules: [
      '每轮给出一个穿搭主题，从 3 张造型卡中选出正确搭配。',
      '共 5 轮挑战，答对 3 轮以上（60 分）即可通关。',
      '连续答对可触发风格连击提示。',
      '当日首次通关奖励 +10 游戏币。',
    ],
    steps: [
      { num: '1', title: '审视主题', desc: '阅读本轮秀场关键词要求' },
      { num: '2', title: '选择造型', desc: '点击最匹配的 LOOK 卡片' },
      { num: '3', title: '完成五轮', desc: '答对 3 轮及以上即可通关' },
    ],
  },
  {
    id: 'memory',
    code: '绿尾餐厅',
    title: '绿尾餐厅记忆考验',
    shortTitle: '绿尾餐厅',
    subtitle: '瞬时记忆',
    desc: '记住餐盘上短暂展示的经典单品顺序，随后准确选出对应答案。',
    mapLabel: '绿尾餐厅',
    mapX: 78,
    mapY: 50,
    rewardCoins: 10,
    targetScore: 60,
    durationSec: 45,
    image: ASSETS.exhibitionPoster,
    rules: [
      '每轮首先展示目标记忆卡片 2.5 秒，随后卡片隐藏。',
      '从 A / B / C 三个选项中选出刚才展示的准确组合。',
      '共 4 轮，答对 3 轮以上即可通关。',
      '当日首次通关奖励 +10 游戏币。',
    ],
    steps: [
      { num: '1', title: '瞬时记住', desc: '集中注意力记住卡片排列' },
      { num: '2', title: '比对选项', desc: '卡片遮盖后在 A/B/C 中作答' },
      { num: '3', title: '稳步通关', desc: '完成 4 轮并答对 3 轮以上' },
    ],
  },
];

export const BRAND_SPACES = [
  {
    id: 'exhibition',
    route: '/spaces/exhibition',
    title: 'STAN 影展',
    shortTitle: 'STAN影展',
    kicker: '影像档案 · 一楼展厅',
    desc: '回溯 1971 年以来的经典瞬间，在黑白影调中重温 ONE STAN FITS ALL。',
    mapX: 25,
    mapY: 42,
    rewardCoins: 5,
    image: ASSETS.exhibitionPoster,
  },
  {
    id: 'center',
    route: '/spaces/center',
    title: '绿尾中心',
    shortTitle: '绿尾中心',
    kicker: '经典图鉴 · 九宫档案',
    desc: '以 3×3 策展矩阵拆解绿尾鞋款设计细节与九组文化联结。',
    mapX: 43,
    mapY: 36,
    rewardCoins: 5,
    image: ASSETS.courtHero,
  },
  {
    id: 'hotel',
    route: '/spaces/hotel',
    title: 'STAN 酒店',
    shortTitle: 'STAN酒店',
    kicker: 'CONFIRMED · 限期入住',
    desc: '切换馆藏画框浏览 Golden Ticket 与经典海报，领取限定数字房卡。',
    mapX: 80,
    mapY: 31,
    rewardCoins: 5,
    image: ASSETS.hotelFrame,
  },
  {
    id: 'workshop',
    route: '/spaces/workshop',
    title: '创享工坊',
    shortTitle: '创享工坊',
    kicker: 'MADE FOR YOU · 创意定制',
    desc: '自由替换 6 款趣味涂鸦印记，实时预览并保存你的专属 Stan Smith T 恤。',
    mapX: 73,
    mapY: 59,
    rewardCoins: 5,
    image: ASSETS.streetSkate,
  },
  {
    id: 'experience',
    route: '/spaces/experience',
    title: '最佳体验',
    shortTitle: '最佳体验',
    kicker: '线下活动 · 限时预约',
    desc: '一键预约 ROADSHOW 巡展与 STAN EVENT 主题场次，线下解锁更多礼遇。',
    mapX: 29,
    mapY: 66,
    rewardCoins: 5,
    image: ASSETS.courtHero,
  },
  {
    id: 'partnership',
    route: '/spaces/partnership',
    title: 'PARTNERSHIP',
    shortTitle: 'PARTNERSHIP',
    kicker: '联名企划 · 敬请期待',
    desc: '跨界合作档案即将上线，关注 ORI HUB 获取最新联名发售预告。',
    mapX: 54,
    mapY: 71,
    rewardCoins: 5,
    image: ASSETS.hotelFrame,
  },
];

export const MAP_DECOR_POIS = [
  { id: 'roadshow', label: 'ROADSHOW', mapX: 16, mapY: 60, target: '/spaces/experience' },
  { id: 'stan-event', label: 'STAN EVENT', mapX: 46, mapY: 64, target: '/spaces/experience' },
  { id: 'coin-rain', label: '红包雨', mapX: 84, mapY: 16, type: 'rain' },
];

export const CENTER_GALLERY_TILES = [
  { id: 't1', code: '01', title: '1971 初代轮廓', caption: '低帮白色皮革与极简三排透气孔，定义网球场上的现代主义。', tag: '起源' },
  { id: 't2', code: '02', title: '标志绿尾后跟', caption: '克制的深绿色后跟压印，成为辨识度最高的鞋履符号。', tag: '符号' },
  { id: 't3', code: '03', title: '鞋舌肖像印记', caption: '经典的线条肖像与签名排版，承载跨世代文化记忆。', tag: '档案' },
  { id: 't4', code: '04', title: '街头滑板文化', caption: '从红土与硬地球场走向城市混凝土坡道。', tag: '街头' },
  { id: 't5', code: '05', title: '当代艺术联结', caption: '纯净白底如同画布，持续激发艺术家重构灵感。', tag: '艺术' },
  { id: 't6', code: '06', title: '可持续面料革变', caption: '探索再生材质与无染色皮革工艺的平衡表达。', tag: '环保' },
  { id: 't7', code: '07', title: '极简秀场穿搭', caption: '松弛剪裁西装或牛仔直筒，适配每一种日常轮廓。', tag: '造型' },
  { id: 't8', code: '08', title: '城市漫步脚感', caption: '杯式橡胶大底兼顾稳固支撑与长时间步行舒适度。', tag: '工艺' },
  { id: 't9', code: '09', title: 'ONE STAN FITS ALL', caption: '无论身处哪个城市角落，经典始终自成风格。', tag: '宣言' },
];

export const HOTEL_FRAMES = [
  {
    id: 'golden-ticket',
    title: 'Golden Ticket',
    subtitle: 'CONFIRMED 限量入场凭证 · NO. 01971',
    desc: '凭数字房卡可在活动期间优先参与线下 STAN 酒店主题特展及快闪活动。',
    theme: 'light',
    image: ASSETS.hotelFrame,
  },
  {
    id: 'stan-smith-poster',
    title: 'STAN SMITH',
    subtitle: '典藏黑白展陈海报 · EDITION 2026',
    desc: '以建筑光学影调重塑经典白绿比例，记录鞋款与当代空间的安静对话。',
    theme: 'monochrome',
    image: ASSETS.exhibitionPoster,
  },
  {
    id: 'court-archive',
    title: 'COURT ARCHIVE',
    subtitle: '球场档案画框 · SERIES 03',
    desc: '俯瞰极简水泥球场的几何分割线，呼应鞋面简洁克制的车缝线条。',
    theme: 'green',
    image: ASSETS.courtHero,
  },
];

export const WORKSHOP_DOODLES = [
  { id: 'smile', name: '微笑脸', label: '① 涂鸦', symbol: 'smile', desc: '经典乐观手绘笑脸' },
  { id: 'wave', name: '曲线波浪', label: '② 笔触', symbol: 'wave', desc: '流畅极简动态折线' },
  { id: 'court', name: '球场几何', label: '③ 球场', symbol: 'court', desc: '抽象网球场中线框' },
  { id: 'star', name: '星芒印记', label: '④ 星芒', symbol: 'star', desc: '街头喷绘十字星' },
  { id: 'heel', name: '绿尾徽标', label: '⑤ 绿尾', symbol: 'heel', desc: '品牌后跟经典圆标' },
  { id: 'grid', name: '秩序网格', label: '⑥ 网格', symbol: 'grid', desc: '建筑感九宫透气孔' },
];

export const EXPERIENCE_EVENTS = [
  {
    id: 'roadshow',
    title: 'ROADSHOW',
    subtitle: '城市巡展体验站',
    date: '2026.05.12 — 05.26',
    location: '上海静安雕塑公园东区广场',
    slots: ['11:00–13:00', '14:00–16:00', '17:00–19:00'],
  },
  {
    id: 'stan-event',
    title: 'STAN EVENT',
    subtitle: '主题社群夜场沙龙',
    date: '2026.05.18 — 05.20',
    location: '北京三里屯太古里南区中庭',
    slots: ['15:00–17:00', '19:00–21:00'],
  },
];

export const LOOK_ROUNDS = [
  {
    theme: '极简美术馆看展',
    hint: '关键词：廓形松弛 · 低饱和 · 纯白点缀',
    answerId: 'a',
    options: [
      { id: 'a', title: '燕麦灰风衣 + 白 T + 绿尾', tag: '极简优雅' },
      { id: 'b', title: '荧光冲锋衣 + 机能工装裤', tag: '户外机能' },
      { id: 'c', title: '亮片短裙 + 高饱和厚底靴', tag: '派对张扬' },
    ],
  },
  {
    theme: '复古网球俱乐部',
    hint: '关键词：学院风 · 条纹袜 · 清爽白绿',
    answerId: 'b',
    options: [
      { id: 'a', title: '全黑皮衣 + 铆钉长裤', tag: '暗黑摇滚' },
      { id: 'b', title: '白色 Polo 衫 + 百褶短裙 + 绿尾', tag: '复古网球' },
      { id: 'c', title: '印花夏威夷衬衫 + 沙滩拖', tag: '热带度假' },
    ],
  },
  {
    theme: '周末咖啡馆漫步',
    hint: '关键词：舒适丹宁 · 轻盈针织',
    answerId: 'c',
    options: [
      { id: 'a', title: '正装晚礼服 + 丝绸手套', tag: '红毯隆重' },
      { id: 'b', title: '厚重羽绒连体服 + 雪地靴', tag: '极寒户外' },
      { id: 'c', title: '浅蓝直筒牛仔 + 条纹针织 + 绿尾', tag: '日常松弛' },
    ],
  },
  {
    theme: '城市滑板公园',
    hint: '关键词：宽松卫衣 · 耐磨长裤 · 灵活',
    answerId: 'a',
    options: [
      { id: 'a', title: '宽版连帽卫衣 + 卡其工装 + 绿尾', tag: '街头自在' },
      { id: 'b', title: '修身燕尾服 + 领结', tag: '古典宴会' },
      { id: 'c', title: '丝质长袍 + 木屐', tag: '居家休闲' },
    ],
  },
  {
    theme: '创意工作室提案',
    hint: '关键词：利落西装 · 混搭球鞋',
    answerId: 'b',
    options: [
      { id: 'a', title: '泳装外搭防晒衫', tag: '海滨泳池' },
      { id: 'b', title: '炭灰休闲西装 + 白 Tee + 绿尾', tag: '都市干练' },
      { id: 'c', title: '复古格纹睡衣套装', tag: '卧室舒适' },
    ],
  },
];

export const MEMORY_ROUNDS = [
  {
    prompt: '请记住这组餐盘鞋款顺序',
    sequence: ['白绿', '全白', '复古米'],
    answerId: 'A',
    options: [
      { id: 'A', items: ['白绿', '全白', '复古米'] },
      { id: 'B', items: ['全白', '白绿', '复古米'] },
      { id: 'C', items: ['复古米', '全白', '白绿'] },
    ],
  },
  {
    prompt: '记住以下三件餐厅特供编号',
    sequence: ['S-01', 'G-08', 'C-03'],
    answerId: 'C',
    options: [
      { id: 'A', items: ['S-01', 'C-03', 'G-08'] },
      { id: 'B', items: ['G-08', 'S-01', 'C-03'] },
      { id: 'C', items: ['S-01', 'G-08', 'C-03'] },
    ],
  },
  {
    prompt: '记住本轮配色组合',
    sequence: ['松绿', '云灰', '曜黑'],
    answerId: 'B',
    options: [
      { id: 'A', items: ['松绿', '曜黑', '云灰'] },
      { id: 'B', items: ['松绿', '云灰', '曜黑'] },
      { id: 'C', items: ['曜黑', '云灰', '松绿'] },
    ],
  },
  {
    prompt: '最后一轮：记住四个经典年份/符号',
    sequence: ['1971', '绿尾', '网球', '白鞋'],
    answerId: 'A',
    options: [
      { id: 'A', items: ['1971', '绿尾', '网球', '白鞋'] },
      { id: 'B', items: ['1971', '网球', '绿尾', '白鞋'] },
      { id: 'C', items: ['绿尾', '1971', '白鞋', '网球'] },
    ],
  },
];

export const INITIAL_INVITED_FRIENDS = [
  { id: 'f1', name: 'Lisa', initial: 'L', reward: 5, time: '今日 10:24' },
  { id: 'f2', name: 'Kevin', initial: 'K', reward: 5, time: '今日 11:05' },
  { id: 'f3', name: 'Momo', initial: 'M', reward: 5, time: '昨日 19:42' },
  { id: 'f4', name: 'Yuki', initial: 'Y', reward: 5, time: '昨日 21:16' },
];

export const COIN_RAIN_RULES = [
  '每日 10:00 — 22:00 整点开启限时红包雨活动，每名会员每日可参与 1 次。',
  '点击开启今日红包雨后，随机获得 3–10 枚游戏币奖励，实时发放至账户余额。',
  '游戏币可用于任务中心累计成就进度及活动期内限定礼遇兑换。',
  '如遇网络波动未及时展示，请前往地图顶部游戏币余额处查看最新明细。',
];

export const INVITE_RULES = [
  '生成专属分享海报发送给好友，好友通过落地页接受邀请并登录即视为邀请成功。',
  '每成功邀请 1 位好友可获得 +5 游戏币，每日最多计入 5 位好友（上限 +25 币/日）。',
  '若同一好友重复进入或已为历史注册用户，将不重复发放邀请奖励。',
  '好友完成首次进入地图后，奖励自动累加至右上角账户游戏币总数。',
];
