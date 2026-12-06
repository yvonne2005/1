/* money 校园零花钱生态平台 · 前端交互 */
(() => {
  "use strict";

  const ICONS = {
    home: '<path d="M3 10.7 12 3l9 7.7v9.3a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z"/>',
    bounty: '<path d="M12 3v18M5 8h14M7 8l-4 7a4 4 0 0 0 8 0L7 8Zm10 0 4 7a4 4 0 0 1-8 0l4-7Z"/><circle cx="12" cy="5" r="2"/>',
    feed: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9h10M7 13h6M7 17h4"/>',
    message: '<path d="M4 5h16v12H8l-4 4V5Z"/><path d="M8 9h8M8 13h5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>',
    chevron: '<path d="m8 10 4 4 4-4"/>',
    pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    shield: '<path d="M12 3 5 6v6c0 5 7 9 7 9s7-4 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-5"/>',
    camera: '<path d="M4 7h4l2-3h4l2 3h4v13H4V7Z"/><circle cx="12" cy="13" r="4"/>',
    book: '<path d="M5 4h14v16H5zM8 4v16M11 8h5M11 12h5"/>',
    box: '<path d="m4 7 8-4 8 4-8 4-8-4Zm0 0v10l8 4 8-4V7M12 11v10"/>',
    users: '<circle cx="9" cy="9" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 6a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 6"/>',
    bike: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="m6 17 3-6h5l4 6M9 11V8h3M13 8h3l2 3"/>',
    arrow: '<path d="M5 12h14M14 7l5 5-5 5"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    heart: '<path d="M20.8 5.7a5 5 0 0 0-7-.3L12 7l-1.8-1.6a5 5 0 0 0-7 7.4L12 21l8.8-8.2a5 5 0 0 0 0-7.1Z"/>',
    comment: '<path d="M4 5h16v12H9l-5 4V5Z"/>',
    flag: '<path d="M5 21V4M6 4h11l-2 4 2 4H6"/>',
    send: '<path d="m3 11 18-8-7 18-3-7-8-3Z"/><path d="m11 14 5-5"/>',
    wallet: '<path d="M4 6h16v14H4zM15 11h5v4h-5zM4 9h14"/>',
    school: '<path d="m3 9 9-5 9 5-9 5-9-5Z"/><path d="M6 11v7h12v-7M10 18v-4h4v4"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>',
    star: '<path d="m12 3 2.7 5.6 6.2.9-4.5 4.4 1.1 6.1-5.5-2.9-5.5 2.9 1.1-6.1L3.1 9.5l6.2-.9L12 3Z"/>',
    location: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6"/>',
    edit: '<path d="m4 20 4-.8L19 8.2 15.8 5 4.8 16 4 20Z"/><path d="m13.8 7 3.2 3.2"/>',
    gift: '<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M12 9v12M3 13h18M8 9c-3 0-4-4-1-5 2-.7 4 2 5 5M16 9c3 0 4-4 1-5-2-.7-4 2-5 5"/>',
    coffee: '<path d="M5 8h12v7a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V8ZM17 10h2a3 3 0 0 1 0 6h-2M8 3v2M12 3v2"/>',
    photo: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="10" r="2"/><path d="m4 18 5-5 3 3 2-2 6 4"/>'
  };

  const icon = (name, className = "") => {
    const body = ICONS[name] || ICONS.arrow;
    return `<svg${className ? ` class="${className}"` : ""} viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  };

  const SCHOOLS = [
    { name: "江城大学", city: "江城 · 中心校区", meta: "综合类本科 · 2.8 万人", trend: "本周新增 126 个零花令" },
    { name: "海川师范大学", city: "海川 · 明德校区", meta: "师范类本科 · 1.6 万人", trend: "本周新增 88 个零花令" },
    { name: "南湾理工大学", city: "南湾 · 创新校区", meta: "理工类本科 · 2.2 万人", trend: "本周新增 104 个零花令" }
  ];

  const BOUNTIES = [
    { id: "campus-1", category: "campus", type: "快递代取", title: "东门快递代取到三号宿舍楼", desc: "两个小包裹，取件码已在聊天中发送。今天十八点前送到宿舍楼下即可，轻拿轻放。", price: 12, deadline: "今天 18:00", location: "东门菜鸟驿站", owner: "周同学", ownerShort: "周", rating: "4.9", time: "12 分钟前", tags: ["同校认证", "即时结算"], icon: "box", hot: true },
    { id: "campus-2", category: "campus", type: "学习辅导", title: "高等数学期中冲刺两小时", desc: "大二理工科，想补齐极限与导数章节。希望同校学长学姐带做两套往年题，耐心讲解。", price: 60, deadline: "明天 20:00", location: "图书馆三层", owner: "沈同学", ownerShort: "沈", rating: "4.8", time: "34 分钟前", tags: ["线下", "可长期"], icon: "book", hot: false },
    { id: "campus-3", category: "campus", type: "帮忙排队", title: "食堂二楼帮忙排两份套餐", desc: "中午课程拖堂，想请顺路的同学帮忙带两份套餐到教学楼，餐费另付。", price: 15, deadline: "今天 12:20", location: "第二食堂", owner: "许同学", ownerShort: "许", rating: "5.0", time: "1 小时前", tags: ["轻任务", "当面交付"], icon: "coffee", hot: true },
    { id: "campus-4", category: "campus", type: "资料整理", title: "课堂笔记整理成电子版", desc: "下周请假，需要把三节课的手写笔记整理成清晰电子文档，可提供扫描版原稿。", price: 35, deadline: "周末 22:00", location: "线上交付", owner: "陈同学", ownerShort: "陈", rating: "4.7", time: "2 小时前", tags: ["线上", "文档任务"], icon: "edit", hot: false },
    { id: "photo-1", category: "photo", type: "毕业写真", title: "图书馆毕业写真单人约拍", desc: "想在图书馆和操场拍一组自然风毕业照，服装自备。需要摄影师提供基础修图，约四十张。", price: 180, deadline: "本周六 16:00", location: "图书馆南门", owner: "苏同学", ownerShort: "苏", rating: "4.9", time: "21 分钟前", tags: ["校内约拍", "可看样片"], icon: "camera", hot: true },
    { id: "photo-2", category: "photo", type: "日常妆造", title: "晚宴妆造与发型搭配", desc: "周五晚参加学院活动，希望化妆师到女生宿舍大厅进行轻复古妆造，含简单发型。", price: 88, deadline: "周五 17:00", location: "桂园宿舍大厅", owner: "陆同学", ownerShort: "陆", rating: "4.8", time: "45 分钟前", tags: ["上门服务", "含发型"], icon: "star", hot: false },
    { id: "photo-3", category: "photo", type: "情侣跟拍", title: "校园纪念日一小时跟拍", desc: "恋爱两周年，想在樱花大道、旧操场拍一组松弛感照片。需要三十张精修。", price: 260, deadline: "本周日 15:00", location: "樱花大道", owner: "顾同学", ownerShort: "顾", rating: "4.9", time: "1 小时前", tags: ["双人拍摄", "精修"], icon: "heart", hot: true },
    { id: "photo-4", category: "photo", type: "证件照", title: "社团招新证件照快修", desc: "社团招新材料需要蓝色背景证件照，已拍好原片，希望帮忙换背景并微调光线。", price: 25, deadline: "明天 12:00", location: "线上交付", owner: "唐同学", ownerShort: "唐", rating: "4.7", time: "3 小时前", tags: ["线上修图", "快速交付"], icon: "photo", hot: false },
    { id: "outside-1", category: "outside", type: "展会协助", title: "周末市集摊位协助四小时", desc: "校园文创市集需要两名同学协助布置与看摊，提供工作餐，结束后当场结算。", price: 120, deadline: "本周六 09:00", location: "南门创意园", owner: "市集主办方", ownerShort: "集", rating: "4.8", time: "38 分钟前", tags: ["校外", "提供餐食"], icon: "gift", hot: true },
    { id: "outside-2", category: "outside", type: "活动摄影", title: "社区亲子活动摄影两小时", desc: "周六上午社区亲子运动会，需要拍摄活动花絮并交付一百张原图，设备自备。", price: 220, deadline: "本周六 08:30", location: "青禾社区中心", owner: "社区活动组", ownerShort: "社", rating: "4.9", time: "1 小时前", tags: ["校外", "摄影"], icon: "camera", hot: false },
    { id: "outside-3", category: "outside", type: "门店临促", title: "书店周末阅读推广临促", desc: "在书店入口引导读者参与阅读打卡，每天四小时，需提前十分钟到岗，有培训。", price: 160, deadline: "周日 10:00", location: "拾光书店", owner: "拾光书店", ownerShort: "书", rating: "4.7", time: "2 小时前", tags: ["校外", "日结"], icon: "book", hot: true },
    { id: "outside-4", category: "outside", type: "短时跑腿", title: "两公里花材取送跑腿", desc: "从花市取一小束预定花材送到南湾公寓前台，箱子和保温袋由商家提供。", price: 28, deadline: "今天 17:30", location: "南湾花市", owner: "林女士", ownerShort: "林", rating: "4.8", time: "3 小时前", tags: ["校外", "短任务"], icon: "bike", hot: false }
  ];

  const POSTS = [
    { id: "post-plaza-1", channel: "plaza", author: "林小满", initial: "满", meta: "设计学院 · 8 分钟前", body: "今天的晚霞把旧操场染成了粉色。有人一起去散步吗？顺便帮大家试了新的校园跑路线，东门那段终于修好了。", visual: "落日散步计划", likes: 32, comments: 7, tags: ["校园日常"] },
    { id: "post-plaza-2", channel: "plaza", author: "校猫观察员", initial: "猫", meta: "文学院 · 26 分钟前", body: "三号宿舍楼下的橘猫今天也有认真等饭。提醒新同学：可以摸，但不要喂人类的零食哦。", visual: "橘猫今日营业", likes: 58, comments: 13, tags: ["治愈瞬间"] },
    { id: "post-rant-1", channel: "rant", author: "匿名树洞", initial: "树", meta: "匿名发布 · 1 小时前", body: "求问：小组作业总有人已读不回，该怎么在不得罪人的情况下把分工说清楚？真的不想再一个人熬夜收尾了。", visual: "", likes: 19, comments: 16, tags: ["求助", "小组作业"] },
    { id: "post-rant-2", channel: "rant", author: "匿名树洞", initial: "树", meta: "匿名发布 · 2 小时前", body: "捡到一张饭卡，已经交到一食堂失物招领处。卡套上有一只白色小熊，失主可以去认领。", visual: "", likes: 41, comments: 5, tags: ["失物招领"] },
    { id: "post-photos-1", channel: "photos", author: "阿棠", initial: "棠", meta: "摄影社 · 15 分钟前", body: "给朋友拍的毕业照出片了。图书馆南门下午四点的光真的很好看，附一组未公开的小样。", visual: "毕业照取景小样", likes: 86, comments: 21, tags: ["毕业写真", "今日美照"] },
    { id: "post-photos-2", channel: "photos", author: "鹿鸣", initial: "鹿", meta: "美术学院 · 1 小时前", body: "用旧票根和干花做了一页手账。校园里的春天原来可以被装进一本薄薄的册子。", visual: "春日手账记录", likes: 47, comments: 9, tags: ["手账", "创作"] },
    { id: "post-secondhand-1", channel: "secondhand", author: "阿和", initial: "和", meta: "机械学院 · 30 分钟前", body: "出一台九成新的胶片相机，镜头无划痕，送两卷胶卷和相机包。优先同校面交，可现场验机。", visual: "胶片相机 · 诚意转让", likes: 24, comments: 11, tags: ["二手", "相机"] },
    { id: "post-secondhand-2", channel: "secondhand", author: "南栀", initial: "栀", meta: "外国语学院 · 2 小时前", body: "搬宿舍出一套折叠桌椅和落地灯，功能都正常，今晚可自提。两件一起带走更优惠。", visual: "宿舍好物打包出", likes: 13, comments: 6, tags: ["闲置", "自提"] },
    { id: "post-partner-1", channel: "partner", author: "小远", initial: "远", meta: "计算机学院 · 40 分钟前", body: "周三晚上想去游泳馆，缺一位互相打卡的搭子。新手也没关系，我可以带路线，主要是想坚持下来。", visual: "", likes: 18, comments: 8, tags: ["运动搭子", "游泳"] },
    { id: "post-partner-2", channel: "partner", author: "山雀", initial: "雀", meta: "音乐学院 · 3 小时前", body: "周末想去城西看小剧场，票已经多买了一张。想找同校朋友一起，结束可以顺路吃夜宵。", visual: "", likes: 27, comments: 12, tags: ["看演出", "周末搭子"] },
    { id: "post-confession-1", channel: "confession", author: "匿名表白", initial: "心", meta: "匿名发布 · 刚刚", body: "致每天七点四十都会在二食堂买豆浆的同学：你总把糖包留到最后。希望下次有机会，能替你提前拿一包。", visual: "匿名心动信号", likes: 73, comments: 18, tags: ["表白墙", "匿名"] },
    { id: "post-confession-2", channel: "confession", author: "匿名表白", initial: "心", meta: "匿名发布 · 5 小时前", body: "图书馆四楼靠窗那位总穿浅蓝色外套的同学，谢谢你上周借我一支笔。想正式认识你。", visual: "", likes: 36, comments: 14, tags: ["表白墙", "寻找"] }
  ];

  const CONVERSATIONS = [
    { id: "chat-1", name: "周同学", initial: "周", preview: "取件码发你啦，辛苦今天送到宿舍楼下", time: "12:18", unread: true, bounty: "东门快递代取", messages: [
      { from: "them", text: "你好，我的两个小包裹都在东门菜鸟驿站。", time: "12:05" },
      { from: "them", text: "取件码和联系电话发你啦，辛苦今天送到宿舍楼下。", time: "12:08" },
      { from: "me", text: "收到，我下午下课就去取，送到后会再给你发消息。", time: "12:12" }
    ] },
    { id: "chat-2", name: "苏同学", initial: "苏", preview: "周六图书馆南门见，我们先确认一下服装", time: "11:42", unread: true, bounty: "图书馆毕业写真", messages: [
      { from: "them", text: "想拍自然一点的风格，不用太正式。", time: "11:35" },
      { from: "me", text: "可以，我会带一套基础补光设备。", time: "11:38" },
      { from: "them", text: "周六图书馆南门见，我们先确认一下服装。", time: "11:42" }
    ] },
    { id: "chat-3", name: "平台小助手", initial: "助", preview: "悬赏赏金已进入平台托管", time: "昨天", unread: false, bounty: "平台通知", messages: [
      { from: "them", text: "你发布的悬赏已经通过内容审核。", time: "昨天 16:10" },
      { from: "them", text: "悬赏赏金已进入平台托管，完成并经确认后会结算给接单人。", time: "昨天 16:12" }
    ] },
    { id: "chat-4", name: "陆同学", initial: "陆", preview: "档期没问题，妆造用品我会自己带", time: "周一", unread: false, bounty: "晚宴妆造", messages: [
      { from: "me", text: "周五下午五点可以吗？", time: "周一 19:04" },
      { from: "them", text: "档期没问题，妆造用品我会自己带。", time: "周一 19:08" }
    ] }
  ];

  const NOTIFICATIONS = [
    { id: "notice-1", title: "接单申请已通过", text: "你的“图书馆毕业写真”预约已确认，请按时到达。", time: "10 分钟前", read: false, icon: "check", action: "messages" },
    { id: "notice-2", title: "赏金已进入托管", text: "你支付的 180 元已由平台托管，完成服务后确认即可结算。", time: "35 分钟前", read: false, icon: "shield", action: "me" },
    { id: "notice-3", title: "新的校园任务", text: "江城大学新增 8 条校内零花令，也许有你擅长的那一种。", time: "1 小时前", read: false, icon: "bounty", action: "bounty" },
    { id: "notice-4", title: "本周信用报告", text: "你的信用分保持 96 分，连续守约记录已更新。", time: "昨天", read: true, icon: "star", action: "me" }
  ];

  const state = {
    route: "home",
    school: "江城大学",
    bountyTab: "campus",
    bountyPrice: "all",
    bountySort: "latest",
    feedChannel: "plaza",
    messageTab: "chat",
    conversationId: "chat-1",
    chatOpen: false,
    likedPosts: new Set(),
    posts: POSTS,
    notifications: NOTIFICATIONS.map(item => ({ ...item })),
    balance: 268.5,
    publishingDraft: null,
    booking: null,
    modal: null,
    toastTimer: null
  };

  const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const formatMoney = value => Number(value).toFixed(2).replace(/\.00$/, "");
  const currentSchool = () => SCHOOLS.find(item => item.name === state.school) || SCHOOLS[0];
  const hydrateIcons = (root = document) => {
    root.querySelectorAll("[data-icon]").forEach(node => {
      if (!node.dataset.iconReady) {
        node.innerHTML = icon(node.dataset.icon);
        node.dataset.iconReady = "true";
      }
    });
  };
  const navRoutes = ["home", "bounty", "feed", "messages", "me"];
  const setActiveNav = () => document.querySelectorAll("[data-route]").forEach(node => node.classList.toggle("is-active", node.dataset.route === state.route));

  const homeQuickEntries = [
    { key: "publish", label: "发布零花令", icon: "plus" },
    { key: "photo", label: "约拍约妆", icon: "camera" },
    { key: "secondhand", label: "二手闲置", icon: "box" },
    { key: "partner", label: "校园搭子", icon: "users" },
    { key: "errand", label: "快递代取", icon: "bike" },
    { key: "study", label: "学习辅导", icon: "book" }
  ];

  const renderHome = () => `
    <section class="home-page">
      <div class="home-hero hero">
        <span class="hero-word" aria-hidden="true">money</span>
        <img class="hero-rose" src="./assets/rose.webp" alt="">
        <div class="hero-copy">
          <div class="hero-kicker">校园零花钱生态平台</div>
          <h1>赚零花就上<em>小零花</em></h1>
          <p class="hero-description">在同校同学之间发布悬赏、约拍约妆、交换闲置，也可以在动态空间找到一起上课、运动和看演出的伙伴。</p>
          <div class="hero-actions">
            <button class="btn btn-primary" type="button" data-route="bounty">去看看悬赏 ${icon("arrow")}</button>
            <button class="btn btn-secondary" type="button" data-action="open-publish">发布零花令</button>
          </div>
          <div class="hero-note"><span class="note-dot"></span><span>赏金平台托管 · 同校优先 · 完成再结算</span></div>
        </div>
        <div class="hero-stats">
          <div><strong>2.8 万</strong><span>同校同学</span></div>
          <div><strong>1,426</strong><span>本月完成</span></div>
          <div><strong>98.6%</strong><span>按时交付</span></div>
        </div>
      </div>

      <form class="search-strip" data-form="home-search" role="search">
        <span>${icon("search")}</span>
        <input name="keyword" type="search" autocomplete="off" aria-label="搜索悬赏、动态或同学" placeholder="搜悬赏、约拍、闲置或校园搭子">
        <button type="submit">搜索</button>
      </form>

      <section class="content-card home-quick-card">
        <div class="section-heading"><div><h2>今天想做点什么</h2><p>把一件小事说清楚，就会有人刚好帮得上</p></div></div>
        <div class="quick-grid">
          ${homeQuickEntries.map(item => `
            <button class="quick-item" type="button" data-action="quick-entry" data-quick="${item.key}">
              <span class="quick-icon">${icon(item.icon)}</span><span>${item.label}</span>
            </button>`).join("")}
        </div>
      </section>

      <div class="home-columns">
        <section class="content-card">
          <div class="section-heading"><div><h2>${esc(state.school)} · 新鲜零花令</h2><p>同校发布，赏金已托管</p></div><button class="text-button" type="button" data-route="bounty">查看全部 ${icon("arrow")}</button></div>
          <div class="bounty-mini-list">
            ${BOUNTIES.slice(0, 3).map(item => `
              <button class="bounty-mini" type="button" data-action="open-bounty" data-id="${item.id}">
                <span class="bounty-mini-icon">${icon(item.icon)}</span>
                <span class="bounty-mini-main"><strong>${esc(item.title)}</strong><span><span>${esc(item.type)}</span><span>${esc(item.deadline)}</span></span></span>
                <span class="price"><small>￥</small><strong>${formatMoney(item.price)}</strong></span>
                <span class="arrow">${icon("arrow")}</span>
              </button>`).join("")}
          </div>
        </section>

        <div class="home-side-stack">
          <section class="content-card tip-card"><span class="tip-orb" aria-hidden="true"></span><span class="eyebrow">校园互助指南</span><h3>先谈清楚，再开始</h3><p>写清交付时间、地点和验收方式，双方都轻松。遇到不确定的任务，可以先在聊天里确认细节。</p><button class="text-button" type="button" data-action="open-safety">查看安全交易提示 ${icon("arrow")}</button></section>
          <div class="safety-strip">${icon("shield")}<div><strong>每一笔赏金都有记录</strong><p>争议可在完成前申请平台仲裁，聊天与交付节点全程留痕。</p></div></div>
        </div>
      </div>
    </section>`;

  const BOUNTY_TABS = [
    { key: "campus", label: "校内零花令" },
    { key: "photo", label: "约拍约妆" },
    { key: "outside", label: "校外任务" }
  ];
  const PRICE_FILTERS = [
    { key: "all", label: "全部金额" },
    { key: "low", label: "20 元以下" },
    { key: "middle", label: "20 至 50 元" },
    { key: "high", label: "50 元以上" }
  ];
  const SORT_OPTIONS = [
    { key: "latest", label: "最新发布" },
    { key: "price", label: "赏金最高" },
    { key: "deadline", label: "即将截止" }
  ];

  const filteredBounties = () => {
    let list = BOUNTIES.filter(item => item.category === state.bountyTab);
    if (state.bountyPrice === "low") list = list.filter(item => item.price < 20);
    if (state.bountyPrice === "middle") list = list.filter(item => item.price >= 20 && item.price <= 50);
    if (state.bountyPrice === "high") list = list.filter(item => item.price > 50);
    if (state.bountySort === "price") list.sort((a, b) => b.price - a.price);
    return list;
  };

  const renderBountyCard = item => `
    <article class="bounty-card">
      <div class="bounty-card-top">
        <span class="bounty-icon">${icon(item.icon)}</span>
        <div class="bounty-card-main">
          <button class="bounty-title" type="button" data-action="open-bounty" data-id="${item.id}">${esc(item.title)}</button>
          <p class="bounty-card-desc">${esc(item.desc)}</p>
        </div>
      </div>
      <div class="bounty-tags">${item.tags.map(tag => `<span class="tag">${esc(tag)}</span>`).join("")}</div>
      <div class="bounty-meta"><span>${esc(item.type)}</span><span class="bounty-meta-dot"></span><span>${esc(item.location)}</span><span class="bounty-meta-dot"></span><span>${esc(item.deadline)}</span></div>
      <div class="bounty-card-footer">
        <div class="bounty-owner"><span class="avatar avatar-rose">${esc(item.ownerShort)}</span><div><strong>${esc(item.owner)}</strong><small>评分 ${esc(item.rating)} · ${esc(item.time)}</small></div></div>
        <div class="bounty-price-action"><span class="price"><small>￥</small><strong>${formatMoney(item.price)}</strong></span><button class="btn btn-primary btn-small" type="button" data-action="open-bounty" data-id="${item.id}">${item.category === "photo" ? "预约" : "查看"}</button></div>
      </div>
    </article>`;

  const renderBounty = () => {
    const list = filteredBounties();
    return `
      <section class="bounty-page">
        <div class="page-heading">
          <div><h1>悬赏大厅</h1><p>${esc(currentSchool().name)}的零碎任务都在这里。先看清交付方式，再接一单。</p></div>
          <div class="page-heading-actions"><button class="btn btn-primary" type="button" data-action="open-publish">${icon("plus")} 发布悬赏</button></div>
        </div>
        <div class="tabs" role="tablist" aria-label="悬赏分区">
          ${BOUNTY_TABS.map(tab => `<button class="tab-button ${state.bountyTab === tab.key ? "is-active" : ""}" type="button" role="tab" aria-selected="${state.bountyTab === tab.key}" data-action="set-bounty-tab" data-tab="${tab.key}">${tab.label}</button>`).join("")}
        </div>
        <div class="filter-panel">
          <div class="filter-row"><span class="filter-label">赏金</span><div class="filter-options">${PRICE_FILTERS.map(filter => `<button class="chip ${state.bountyPrice === filter.key ? "is-active" : ""}" type="button" data-action="set-bounty-price" data-price="${filter.key}">${filter.label}</button>`).join("")}</div></div>
          <div class="filter-row"><span class="filter-label">排序</span><div class="filter-options">${SORT_OPTIONS.map(option => `<button class="chip ${state.bountySort === option.key ? "is-active" : ""}" type="button" data-action="set-bounty-sort" data-sort="${option.key}">${option.label}</button>`).join("")}</div></div>
        </div>
        <div class="bounty-toolbar"><span class="result-count">共 ${list.length} 条符合条件的零花令</span><div class="bounty-toolbar-right"><button class="chip" type="button" data-action="open-safety">${icon("shield")} 托管保障</button><button class="chip" type="button" data-action="open-filters-help">筛选说明</button></div></div>
        <div class="bounty-grid">${list.length ? list.map(renderBountyCard).join("") : `<div class="empty-state"><strong class="empty-state-strong">这个筛选下还没有悬赏</strong><p>换一个金额范围，或者发布一条新的零花令。</p><button class="btn btn-secondary" type="button" data-action="reset-bounty-filter">恢复全部</button></div>`}</div>
      </section>`;
  };

  const CHANNELS = [
    { key: "plaza", label: "广场" },
    { key: "rant", label: "吐槽挂人" },
    { key: "photos", label: "美照" },
    { key: "secondhand", label: "二手" },
    { key: "partner", label: "搭子" },
    { key: "confession", label: "表白墙" }
  ];

  const renderPost = post => {
    const liked = state.likedPosts.has(post.id);
    return `
      <article class="post-card" data-post-id="${post.id}">
        <div class="post-head">
          <span class="avatar avatar-rose">${esc(post.initial)}</span>
          <div class="post-author"><strong>${esc(post.author)}</strong><span>${esc(post.meta)}</span></div>
          <button class="post-more" type="button" data-action="open-post-actions" data-id="${post.id}" aria-label="打开${esc(post.author)}的动态操作">${icon("flag")}</button>
        </div>
        <p class="post-body">${post.tags.map(tag => `<span class="tag">${esc(tag)}</span>`).join("")} ${esc(post.body)}</p>
        ${post.visual ? `<div class="post-visual"><div class="post-visual-scene"><span class="post-visual-label">${esc(post.visual)}<br><small>${esc(state.school)} · 校园现场</small></span><span class="post-visual-shape" aria-hidden="true"></span></div></div>` : ""}
        <div class="post-actions">
          <div class="post-actions-group">
            <button class="action-button ${liked ? "is-active" : ""}" type="button" data-action="like-post" data-id="${post.id}" aria-pressed="${liked}" aria-label="${liked ? "取消喜欢" : "喜欢"}这条动态">${icon("heart")} ${post.likes + (liked ? 1 : 0)}</button>
            <button class="action-button" type="button" data-action="comment-post" data-id="${post.id}">${icon("comment")} ${post.comments}</button>
            <button class="action-button" type="button" data-action="report-post" data-id="${post.id}">${icon("flag")} 举报</button>
          </div>
          <span class="tag">${esc(post.channel === "confession" ? "匿名友善" : "同校可见")}</span>
        </div>
      </article>`;
  };

  const renderFeed = () => {
    const posts = state.posts.filter(post => post.channel === state.feedChannel);
    return `
      <section class="feed-page">
        <div class="page-heading feed-header">
          <div><h1>动态空间</h1><p>分享校园里的好心情，也给需要帮助的同学一个回应。发言请保持友善，匿名也不会失去边界。</p></div>
          <div class="page-heading-actions feed-header-actions"><button class="btn btn-primary" type="button" data-action="open-post-compose">${icon("edit")} 发布动态</button></div>
        </div>
        <div class="channel-tabs" role="tablist" aria-label="动态频道">
          ${CHANNELS.map(channel => `<button class="channel-button ${state.feedChannel === channel.key ? "is-active" : ""}" type="button" role="tab" aria-selected="${state.feedChannel === channel.key}" data-action="set-feed-channel" data-channel="${channel.key}">${channel.label}</button>`).join("")}
        </div>
        <div class="feed-grid">${posts.map(renderPost).join("") || `<div class="empty-state"><strong class="empty-state-strong">这个频道还没有内容</strong><p>来做第一个分享的人吧。</p><button class="btn btn-primary" type="button" data-action="open-post-compose">发布动态</button></div>`}</div>
      </section>`;
  };

  const selectedConversation = () => CONVERSATIONS.find(item => item.id === state.conversationId) || CONVERSATIONS[0];

  const renderMessages = () => {
    const conversation = selectedConversation();
    const unreadCount = state.notifications.filter(item => !item.read).length;
    return `
      <section class="messages-page">
        <div class="page-heading">
          <div><h1>消息</h1><p>约好的时间、交付的细节、平台的提醒，都可以在这里接着说。</p></div>
          <div class="page-heading-actions"><button class="btn btn-secondary" type="button" data-action="mark-all-read">全部标为已读</button></div>
        </div>
        <div class="messages-layout ${state.chatOpen ? "is-chat-open" : ""}">
          <section class="conversation-panel">
            <div class="message-section-tabs" role="tablist" aria-label="消息分类">
              <button class="message-tab ${state.messageTab === "chat" ? "is-active" : ""}" type="button" role="tab" aria-selected="${state.messageTab === "chat"}" data-action="set-message-tab" data-tab="chat">会话</button>
              <button class="message-tab ${state.messageTab === "notice" ? "is-active" : ""}" type="button" role="tab" aria-selected="${state.messageTab === "notice"}" data-action="set-message-tab" data-tab="notice">系统通知 ${unreadCount ? `<span class="tag">${unreadCount}</span>` : ""}</button>
            </div>
            ${state.messageTab === "chat" ? `
              <div class="conversation-list">
                ${CONVERSATIONS.map(item => `<button class="conversation-item ${item.id === conversation.id ? "is-active" : ""}" type="button" data-action="select-conversation" data-id="${item.id}"><span class="avatar avatar-rose">${esc(item.initial)}</span><span class="conversation-main"><span class="conversation-top"><strong>${esc(item.name)}</strong><span>${esc(item.time)}</span></span><span class="conversation-preview">${esc(item.preview)}</span></span>${item.unread ? `<span class="unread-dot" aria-label="未读"></span>` : ""}</button>`).join("")}
              </div>` : `
              <div class="notice-list">
                ${state.notifications.map(item => `<button class="notice-item" type="button" data-action="open-notification" data-id="${item.id}"><span class="notice-icon">${icon(item.icon)}</span><span class="notice-main"><strong>${esc(item.title)} ${item.read ? "" : `<span class="tag">未读</span>`}</strong><span>${esc(item.text)}</span><small>${esc(item.time)}</small></span></button>`).join("")}
              </div>`}
          </section>
          <section class="chat-panel" aria-label="与${esc(conversation.name)}的会话">
            <div class="chat-header">
              <button class="chat-back icon-button" type="button" data-action="back-conversations" aria-label="返回会话列表">${icon("arrow")}</button>
              <span class="avatar avatar-rose">${esc(conversation.initial)}</span>
              <div class="chat-header-main"><strong>${esc(conversation.name)}</strong><span>${esc(conversation.bounty)} · ${esc(state.school)}</span></div>
              <button class="icon-button" type="button" data-action="open-conversation-info" aria-label="查看会话详情">${icon("flag")}</button>
            </div>
            <div class="chat-messages" id="chatMessages">
              <span class="chat-date">今天</span>
              ${conversation.messages.map(message => `<div class="chat-bubble-row ${message.from === "me" ? "is-me" : ""}"><span class="avatar avatar-rose">${message.from === "me" ? "满" : esc(conversation.initial)}</span><div class="chat-bubble ${message.from === "me" ? "is-me" : ""}">${esc(message.text)}<small style="display:block;margin-top:3px;opacity:.65;font-size:7px">${esc(message.time)}</small></div></div>`).join("")}
            </div>
            <form class="chat-composer" data-form="send-message">
              <textarea name="content" aria-label="输入消息" placeholder="先确认时间、地点和交付方式" maxlength="300"></textarea>
              <button type="submit" aria-label="发送消息">${icon("send")}</button>
            </form>
          </section>
        </div>
      </section>`;
  };

    const renderMe = () => {
      const meName = state.profileName || "林小满";
    return `
    <section class="me-page">
      <div class="page-heading"><div><h1>我的</h1><p>把每一次认真完成的交付，积累成可靠的校园信用。</p></div><div class="page-heading-actions"><button class="btn btn-secondary" type="button" data-action="open-profile-edit">${icon("edit")} 编辑资料</button></div></div>
      <section class="profile-hero">
        <div class="profile-cover"></div>
        <div class="profile-content">
          <div class="profile-identity"><span class="avatar me-avatar">满</span><div><h2>${esc(meName)} <span class="credit-badge">信用良好</span></h2><p><span data-school-name>${esc(state.school)}</span> · 设计学院 · 视觉传达专业</p><div class="profile-badges"><span class="tag">实名认证</span><span class="tag">同校可见</span><span class="tag">守约 12 次</span></div></div></div>
          <div class="me-actions"><button class="btn btn-secondary btn-small" type="button" data-action="open-school">${icon("school")} 切换学校</button><button class="btn btn-ghost btn-small" type="button" data-action="open-credit">${icon("star")} 信用详情</button></div>
        </div>
      </section>

      <section class="wallet-card">
        <div><span class="wallet-label">可用零花钱</span><div class="wallet-balance"><strong id="walletBalance">￥${formatMoney(state.balance)}</strong><small>可随时提现</small></div><div class="wallet-sub"><span>托管中 ￥180.00</span><span>本月收入 ￥326.00</span></div></div>
        <div class="wallet-actions"><button class="btn btn-small" type="button" data-action="open-withdraw">提现</button><button class="btn btn-small" type="button" data-action="open-wallet-records">收支明细</button></div>
      </section>

      <div class="metric-grid">
        <div class="metric-card"><strong>12</strong><span>已完成悬赏</span></div>
        <div class="metric-card"><strong>4.9</strong><span>收到的综合评分</span></div>
        <div class="metric-card"><strong>96</strong><span>校园信用分</span></div>
      </div>

      <div class="profile-grid">
        <section class="content-card credit-card"><div class="section-heading"><div><span class="eyebrow">信用成长</span><h2>守约记录</h2></div><span class="credit-badge">状态良好</span></div><div class="credit-score"><strong>96</strong><span>分</span></div><div class="progress-track"><span></span></div><div class="credit-labels"><span>普通</span><span>可靠</span><span>优秀</span></div><div class="credit-list"><div><span>按时完成</span><strong>12 次</strong></div><div><span>提前沟通</span><strong>9 次</strong></div><div><span>获得好评</span><strong>11 次</strong></div></div><button class="text-button" type="button" data-action="open-credit">了解信用分规则 ${icon("arrow")}</button></section>
        <section class="content-card"><div class="section-heading"><div><span class="eyebrow">常用入口</span><h2>我的校园</h2></div></div><div class="quick-links"><button class="quick-link" type="button" data-action="open-orders"><span class="quick-link-icon">${icon("box")}</span><span>我的订单</span></button><button class="quick-link" type="button" data-action="open-school"><span class="quick-link-icon">${icon("school")}</span><span>学校与校区</span></button><button class="quick-link" type="button" data-action="open-profile-edit"><span class="quick-link-icon">${icon("user")}</span><span>个人资料</span></button><button class="quick-link" type="button" data-action="open-privacy"><span class="quick-link-icon">${icon("shield")}</span><span>账号与隐私</span></button></div><div class="section-heading" style="margin-top:16px"><div><h2 style="font-size:14px">最近订单</h2></div><button class="text-button" type="button" data-action="open-orders">全部记录 ${icon("arrow")}</button></div><div class="order-list"><div class="order-item"><span class="order-item-icon">${icon("camera")}</span><div class="order-item-main"><strong>图书馆毕业写真</strong><span>周六 16:00 · 平台托管</span></div><span class="order-status">进行中</span></div><div class="order-item"><span class="order-item-icon">${icon("box")}</span><div class="order-item-main"><strong>东门快递代取</strong><span>今天 18:00 · 待确认</span></div><span class="order-status">待完成</span></div></div></section>
      </div>
    </section>`;
  };
  const page = document.getElementById("page");
  const modalRoot = document.getElementById("modalRoot");
  const toastNode = document.getElementById("toast");
  let lastFocused = null;
  let stopHeroMotion = null;

  const cleanupHeroMotion = () => {
    if (stopHeroMotion) {
      stopHeroMotion();
      stopHeroMotion = null;
    }
  };

  const initHeroMotion = () => {
    cleanupHeroMotion();
    const hero = page.querySelector('.home-hero');
    if (!hero) return;
    const word = hero.querySelector('.hero-word');
    const rose = hero.querySelector('.hero-rose');
    if (!word || !rose) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let activePointer = null;
    let targetWordX = 0;
    let targetWordY = 0;
    let targetRoseX = 0;
    let targetRoseY = 0;
    let currentWordX = 0;
    let currentWordY = 0;
    let currentRoseX = 0;
    let currentRoseY = 0;
    let animationFrame = 0;

    const renderMotion = () => {
      animationFrame = 0;
      currentWordX += (targetWordX - currentWordX) * 0.14;
      currentWordY += (targetWordY - currentWordY) * 0.14;
      currentRoseX += (targetRoseX - currentRoseX) * 0.12;
      currentRoseY += (targetRoseY - currentRoseY) * 0.12;
      if (Math.abs(targetWordX - currentWordX) < 0.05) currentWordX = targetWordX;
      if (Math.abs(targetWordY - currentWordY) < 0.05) currentWordY = targetWordY;
      if (Math.abs(targetRoseX - currentRoseX) < 0.05) currentRoseX = targetRoseX;
      if (Math.abs(targetRoseY - currentRoseY) < 0.05) currentRoseY = targetRoseY;
      word.style.setProperty('--hero-word-x', currentWordX.toFixed(2) + 'px');
      word.style.setProperty('--hero-word-y', currentWordY.toFixed(2) + 'px');
      rose.style.setProperty('--hero-rose-x', currentRoseX.toFixed(2) + 'px');
      rose.style.setProperty('--hero-rose-y', currentRoseY.toFixed(2) + 'px');
      const moving = currentWordX !== targetWordX || currentWordY !== targetWordY || currentRoseX !== targetRoseX || currentRoseY !== targetRoseY;
      if (moving) animationFrame = requestAnimationFrame(renderMotion);
    };

    const startMotion = () => {
      if (!animationFrame) animationFrame = requestAnimationFrame(renderMotion);
    };

    const setPointerTarget = (clientX, clientY, strength = 1) => {
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1));
      const compact = rect.width <= 640;
      targetWordX = nx * (compact ? 7 : 15) * strength;
      targetWordY = ny * (compact ? 5 : 10) * strength;
      targetRoseX = -nx * (compact ? 5 : 12) * strength;
      targetRoseY = -ny * (compact ? 4 : 8) * strength;
      startMotion();
    };

    const resetMotion = () => {
      activePointer = null;
      targetWordX = 0;
      targetWordY = 0;
      targetRoseX = 0;
      targetRoseY = 0;
      hero.classList.remove('is-pressing');
      startMotion();
    };

    const onPointerMove = event => {
      if (event.pointerType !== 'mouse' && activePointer === null) return;
      setPointerTarget(event.clientX, event.clientY, activePointer === null ? 1 : 1.25);
    };
    const onPointerEnter = event => {
      if (event.pointerType === 'mouse') setPointerTarget(event.clientX, event.clientY);
    };
    const onPointerDown = event => {
      activePointer = event.pointerId;
      hero.classList.add('is-pressing');
      setPointerTarget(event.clientX, event.clientY, 1.35);
    };
    const onPointerUp = event => {
      if (activePointer === null || event.pointerId === activePointer) resetMotion();
    };
    const onPointerLeave = () => resetMotion();
    const onTouchStart = event => {
      const touch = event.touches[0];
      if (!touch) return;
      hero.classList.add('is-pressing');
      setPointerTarget(touch.clientX, touch.clientY, 1.18);
    };
    const onTouchMove = event => {
      const touch = event.touches[0];
      if (!touch) return;
      setPointerTarget(touch.clientX, touch.clientY, 1.18);
    };
    const onTouchEnd = () => resetMotion();
    const onResize = () => resetMotion();

    if (!reducedMotion) {
      hero.addEventListener('pointermove', onPointerMove, { passive: true });
      hero.addEventListener('pointerenter', onPointerEnter, { passive: true });
      hero.addEventListener('pointerdown', onPointerDown);
      hero.addEventListener('pointerup', onPointerUp);
      hero.addEventListener('pointercancel', onPointerUp);
      hero.addEventListener('pointerleave', onPointerLeave, { passive: true });
      hero.addEventListener('touchstart', onTouchStart, { passive: true });
      hero.addEventListener('touchmove', onTouchMove, { passive: true });
      hero.addEventListener('touchend', onTouchEnd, { passive: true });
      hero.addEventListener('touchcancel', onTouchEnd, { passive: true });
      window.addEventListener('resize', onResize, { passive: true });
      hero.dataset.motionReady = 'true';
    }

    word.style.setProperty('--hero-word-x', '0px');
    word.style.setProperty('--hero-word-y', '0px');
    rose.style.setProperty('--hero-rose-x', '0px');
    rose.style.setProperty('--hero-rose-y', '0px');

    stopHeroMotion = () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerenter', onPointerEnter);
      hero.removeEventListener('pointerdown', onPointerDown);
      hero.removeEventListener('pointerup', onPointerUp);
      hero.removeEventListener('pointercancel', onPointerUp);
      hero.removeEventListener('pointerleave', onPointerLeave);
      hero.removeEventListener('touchstart', onTouchStart);
      hero.removeEventListener('touchmove', onTouchMove);
      hero.removeEventListener('touchend', onTouchEnd);
      hero.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('resize', onResize);
      delete hero.dataset.motionReady;
    };
  };

  const renderPage = () => {
    cleanupHeroMotion();
    const renderers = { home: renderHome, bounty: renderBounty, feed: renderFeed, messages: renderMessages, me: renderMe };
    page.innerHTML = (renderers[state.route] || renderHome)();
    hydrateIcons(page);
    initHeroMotion();
    setActiveNav();
    document.querySelectorAll("[data-school-name]").forEach(node => { node.textContent = state.school; });
    updateUnreadBadge();
    if (state.route === "messages") requestAnimationFrame(() => { const chat = document.getElementById("chatMessages"); if (chat) chat.scrollTop = chat.scrollHeight; });
  };

  const navigate = route => {
    if (!navRoutes.includes(route)) route = "home";
    state.route = route;
    state.chatOpen = false;
    if (window.location.hash !== `#/${route}`) window.history.pushState(null, "", `#/${route}`);
    renderPage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showToast = (message, isError = false) => {
    clearTimeout(state.toastTimer);
    toastNode.textContent = message;
    toastNode.classList.toggle("is-error", isError);
    toastNode.classList.add("is-visible");
    state.toastTimer = setTimeout(() => toastNode.classList.remove("is-visible"), 2600);
  };

  const updateUnreadBadge = () => {
    const count = state.notifications.filter(item => !item.read).length;
    document.querySelectorAll(".badge").forEach(node => { node.textContent = count; node.hidden = count === 0; });
    document.querySelectorAll(".nav-dot,.dock-badge").forEach(node => { node.hidden = count === 0; });
  };

  const closeModal = () => {
    modalRoot.classList.remove("is-open");
    modalRoot.innerHTML = "";
    document.body.classList.remove("modal-open");
    state.modal = null;
    if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
    lastFocused = null;
  };

  const openModal = ({ title, kicker = "", description = "", body = "", footer = "", size = "", label = "操作面板" }) => {
    lastFocused = document.activeElement;
    state.modal = { title };
    document.body.classList.add("modal-open");
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal"></div>
      <div class="modal-shell"><section class="modal-panel ${size}" role="dialog" aria-modal="true" aria-labelledby="modalTitle" aria-describedby="modalDescription">
        <header class="modal-header"><div class="modal-heading">${kicker ? `<span class="eyebrow">${esc(kicker)}</span>` : ""}<h2 id="modalTitle">${esc(title)}</h2><p id="modalDescription">${esc(description || label)}</p></div><button class="modal-close" type="button" data-action="close-modal" aria-label="关闭弹窗">${icon("close")}</button></header>
        <div class="modal-body">${body}</div>
        ${footer ? `<footer class="modal-footer">${footer}</footer>` : ""}
      </section></div>`;
    modalRoot.classList.add("is-open");
    hydrateIcons(modalRoot);
    requestAnimationFrame(() => {
      const focusTarget = modalRoot.querySelector("input:not([type=hidden]),textarea,select,.modal-close");
      if (focusTarget) focusTarget.focus();
    });
  };

  const openSafety = () => openModal({
    title: "安全交易提示", kicker: "平台保障", description: "把关键信息留在平台里，出现问题时才更容易处理。",
    body: `<div class="form-grid"><div class="notice-box"><strong>先确认再支付</strong><br>接单前确认交付时间、地点、验收标准和是否包含材料费，避免口头约定产生分歧。</div><div class="notice-box"><strong>赏金由平台托管</strong><br>悬赏发布后赏金进入托管，完成交付并由发布者确认后，再结算给接单人。</div><div class="notice-box"><strong>保留沟通记录</strong><br>不脱离平台交易，不向陌生账户私下转账。如遇异常，请立即提交争议并保留截图。</div></div>`,
    footer: `<button class="btn btn-primary" type="button" data-action="close-modal">我知道了</button>`
  });

  const openFiltersHelp = () => openModal({
    title: "筛选说明", kicker: "悬赏大厅", description: "按你更在意的条件，快速缩小范围。",
    body: `<div class="form-grid"><div class="notice-box"><strong>赏金范围</strong><br>展示平台托管金额，不包含可能产生的交通或材料费用。</div><div class="notice-box"><strong>最新发布</strong><br>按任务发布时间排序，适合想尽快接到新任务的你。</div><div class="notice-box"><strong>即将截止</strong><br>优先展示交付时间更近的任务，接单前请确认自己能够按时完成。</div></div>`,
    footer: `<button class="btn btn-primary" type="button" data-action="close-modal">明白了</button>`
  });

  const renderSchoolOptions = (keyword = "") => {
    const filtered = SCHOOLS.filter(item => `${item.name}${item.city}${item.meta}`.includes(keyword.trim()));
    if (!filtered.length) return `<div class="empty-state"><strong class="empty-state-strong">没有找到这所学校</strong><p>可以换一个关键词，或查看当前已开放的校区。</p></div>`;
    return filtered.map(item => `<button class="school-option ${item.name === state.school ? "is-current" : ""}" type="button" data-action="switch-school" data-school="${esc(item.name)}"><span class="school-option-icon">${icon("school")}</span><span class="school-option-main"><strong>${esc(item.name)}</strong><span>${esc(item.city)} · ${esc(item.meta)}</span></span>${item.name === state.school ? `<span class="current-label">当前学校</span>` : `<span class="tag">${esc(item.trend)}</span>`}</button>`).join("");
  };

  const openSchool = () => openModal({
    title: "切换学校", kicker: "同校优先", description: "切换后，首页、悬赏与动态会同步到当前校园。",
    body: `<div class="search-box">${icon("search")}<input type="search" name="schoolKeyword" aria-label="搜索学校" placeholder="输入学校名称或校区"></div><div class="school-list" id="schoolList">${renderSchoolOptions()}</div>`,
    footer: `<span class="modal-footer-note">学校数据为产品演示内容</span><button class="btn btn-secondary" type="button" data-action="close-modal">取消</button>`
  });

  const searchData = keyword => {
    const query = keyword.trim().toLowerCase();
    if (!query) return [];
    const bounties = BOUNTIES.filter(item => `${item.title}${item.desc}${item.type}${item.tags.join("")}`.toLowerCase().includes(query)).map(item => ({ kind: "bounty", id: item.id, title: item.title, detail: `${item.type} · ${item.location} · 赏金 ￥${formatMoney(item.price)}`, icon: item.icon, type: "悬赏" }));
    const posts = state.posts.filter(item => `${item.body}${item.author}${item.tags.join("")}`.toLowerCase().includes(query)).map(item => ({ kind: "post", id: item.id, title: `${item.author}的动态`, detail: item.body, icon: "feed", type: "动态" }));
    const schools = SCHOOLS.filter(item => `${item.name}${item.city}${item.meta}`.toLowerCase().includes(query)).map(item => ({ kind: "school", id: item.name, title: item.name, detail: `${item.city} · ${item.meta}`, icon: "school", type: "学校" }));
    return [...bounties, ...posts, ...schools].slice(0, 8);
  };

  const renderSearchResults = keyword => {
    if (!keyword.trim()) return `<div class="search-empty">输入关键词，搜索悬赏、动态或学校。</div>`;
    const results = searchData(keyword);
    if (!results.length) return `<div class="search-empty">没有找到相关内容。试试“约拍”“快递”或“二手”。</div>`;
    return `<div class="result-count">找到 ${results.length} 条结果</div><div class="search-result-list">${results.map(item => `<button class="search-result" type="button" data-action="search-result" data-kind="${item.kind}" data-id="${esc(item.id)}"><span class="search-result-icon">${icon(item.icon)}</span><span class="search-result-main"><strong>${esc(item.title)}</strong><span>${esc(item.detail)}</span></span><span class="search-result-type">${item.type}</span></button>`).join("")}</div>`;
  };

  const openSearch = (initial = "") => openModal({
    title: "搜索校园", kicker: "找任务，也找人", description: "悬赏、动态与开放学校都可以搜索。",
    body: `<div class="search-box">${icon("search")}<input type="search" id="dialogSearch" autocomplete="off" aria-label="搜索关键词" placeholder="搜悬赏、约拍、快递、二手或学校" value="${esc(initial)}"></div><div class="search-tags"><button class="chip" type="button" data-action="search-keyword" data-keyword="约拍">约拍</button><button class="chip" type="button" data-action="search-keyword" data-keyword="快递">快递代取</button><button class="chip" type="button" data-action="search-keyword" data-keyword="二手">二手闲置</button><button class="chip" type="button" data-action="search-keyword" data-keyword="搭子">校园搭子</button></div><div id="searchResults">${renderSearchResults(initial)}</div>`,
    footer: `<span class="modal-footer-note">搜索内容仅来自当前演示数据</span><button class="btn btn-secondary" type="button" data-action="close-modal">关闭</button>`
  });

  const renderNotificationRows = () => state.notifications.map(item => `<button class="notification-row ${item.read ? "" : "is-unread"}" type="button" data-action="open-notification" data-id="${item.id}"><span class="notification-icon">${icon(item.icon)}</span><span class="notification-main"><strong>${esc(item.title)} ${item.read ? "" : `<span class="tag">未读</span>`}</strong><p>${esc(item.text)}</p><small>${esc(item.time)}</small></span></button>`).join("");

  const openNotifications = () => openModal({
    title: "通知", kicker: "平台提醒", description: "订单进度、赏金托管与信用记录都在这里。",
    body: `<div class="notification-list">${renderNotificationRows()}</div>`,
    footer: `<button class="btn btn-secondary" type="button" data-action="mark-all-read">全部标为已读</button><button class="btn btn-primary" type="button" data-action="close-modal">完成</button>`
  });

  const tomorrowValue = () => {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  };

  const openPublish = (prefillType = "校内零花令") => {
    state.publishingDraft = null;
    openModal({
      title: "发布零花令", kicker: "只需几分钟", description: "把交付内容写具体，合适的人会更容易找到你。",
      size: "modal-lg",
      body: `<form class="form-grid" id="publishForm" novalidate>
        <div class="form-error-summary" id="publishErrors" tabindex="-1"></div>
        <div class="form-row"><div class="field"><label for="publishType">悬赏类型 <span class="required">必填</span></label><select id="publishType" name="type"><option ${prefillType === "校内零花令" ? "selected" : ""}>校内零花令</option><option ${prefillType === "约拍约妆" ? "selected" : ""}>约拍约妆</option><option ${prefillType === "校外任务" ? "selected" : ""}>校外任务</option></select></div>
        <div class="field"><label for="publishPrice">托管赏金 <span class="required">必填</span></label><input id="publishPrice" name="price" type="number" min="1" max="2000" step="0.01" inputmode="decimal" placeholder="例如 30"><span class="input-hint">元，平台完成前托管</span><span class="field-error" data-error="price"></span></div></div>
        <div class="field"><label for="publishTitle">一句话标题 <span class="required">必填</span></label><input id="publishTitle" name="title" maxlength="40" placeholder="例如 帮忙从东门取一个快递"><span class="field-error" data-error="title"></span></div>
        <div class="field"><label for="publishDescription">交付说明 <span class="required">必填</span></label><textarea id="publishDescription" name="description" maxlength="400" placeholder="写清任务内容、交付标准、是否包含材料费，以及需要注意的细节"></textarea><span class="field-error" data-error="description"></span></div>
        <div class="form-row"><div class="field"><label for="publishDeadline">完成时间 <span class="required">必填</span></label><input id="publishDeadline" name="deadline" type="date" min="${tomorrowValue()}" value="${tomorrowValue()}"><span class="field-error" data-error="deadline"></span></div><div class="field"><label for="publishLocation">地点 <span class="required">必填</span></label><input id="publishLocation" name="location" maxlength="40" placeholder="例如 东门菜鸟驿站"><span class="field-error" data-error="location"></span></div></div>
        <div class="field"><label for="publishContact">补充说明</label><input id="publishContact" name="contact" maxlength="80" placeholder="可选，例如 可长期合作、材料费另付"></div>
        <label class="checkbox-row"><input name="escrow" type="checkbox"><span>我确认将赏金交给平台托管，并遵守校园互助与内容发布规范。</span></label><span class="field-error" data-error="escrow"></span>
      </form>`,
      footer: `<span class="modal-footer-note">发布前可先预览托管金额</span><button class="btn btn-secondary" type="button" data-action="close-modal">取消</button><button class="btn btn-primary" type="button" data-action="publish-review">下一步：确认托管</button>`
    });
  };

  const readPublishForm = () => {
    const form = document.getElementById("publishForm");
    const data = Object.fromEntries(new FormData(form).entries());
    data.escrow = form.querySelector("[name=escrow]").checked;
    return data;
  };

  const validatePublish = data => {
    const errors = {};
    if (!data.title.trim()) errors.title = "请填写一句话标题";
    else if (data.title.trim().length < 6) errors.title = "标题至少需要 6 个字";
    if (!data.description.trim()) errors.description = "请填写交付说明";
    else if (data.description.trim().length < 10) errors.description = "交付说明至少需要 10 个字";
    if (!data.price || Number(data.price) <= 0) errors.price = "请填写有效赏金";
    else if (Number(data.price) > 2000) errors.price = "单次赏金不能超过 2000 元";
    if (!data.deadline) errors.deadline = "请选择完成时间";
    if (!data.location.trim()) errors.location = "请填写交付地点";
    if (!data.escrow) errors.escrow = "请确认平台托管";
    return errors;
  };

  const showFormErrors = (form, errors, errorNode) => {
    form.querySelectorAll(".field-error").forEach(node => { node.textContent = ""; });
    form.querySelectorAll(".is-invalid").forEach(node => node.classList.remove("is-invalid"));
    Object.entries(errors).forEach(([name, message]) => {
      const error = form.querySelector(`[data-error="${name}"]`);
      if (error) error.textContent = message;
      const field = form.querySelector(`[name="${name}"]`);
      if (field && field.type !== "checkbox") field.classList.add("is-invalid");
    });
    const summary = errorNode || document.getElementById("publishErrors");
    if (summary) {
      summary.textContent = Object.values(errors).join("；");
      summary.classList.toggle("is-visible", Object.keys(errors).length > 0);
      if (Object.keys(errors).length) summary.focus();
    }
  };

  const openPublishReview = () => {
    const form = document.getElementById("publishForm");
    if (!form) return;
    const data = readPublishForm();
    const errors = validatePublish(data);
    showFormErrors(form, errors);
    if (Object.keys(errors).length) {
      showToast("还有几项内容需要补充", true);
      return;
    }
    state.publishingDraft = data;
    openModal({
      title: "确认托管并发布", kicker: "发布预览", description: "发布后，赏金会先冻结在你的钱包中，完成确认后再结算。",
      body: `<div class="form-grid"><div class="detail-hero"><span class="bounty-icon">${icon("bounty")}</span><div><span class="tag">${esc(data.type)}</span><h3>${esc(data.title.trim())}</h3><p class="muted">${esc(data.description.trim())}</p></div></div><div class="amount-summary"><div class="amount-row"><span>任务类型</span><strong>${esc(data.type)}</strong></div><div class="amount-row"><span>完成时间</span><strong>${esc(data.deadline)}</strong></div><div class="amount-row"><span>交付地点</span><strong>${esc(data.location)}</strong></div><div class="amount-row total"><span>平台托管金额</span><strong>￥${formatMoney(data.price)}</strong></div></div><div class="notice-box">发布后可在“我的订单”中查看进度。当前为前端演示，不会产生真实扣款。</div></div>`,
      footer: `<button class="btn btn-secondary" type="button" data-action="publish-back">返回修改</button><button class="btn btn-primary" type="button" data-action="confirm-publish">确认发布</button>`
    });
  };

  const confirmPublish = () => {
    const data = state.publishingDraft;
    if (!data) return;
    const category = data.type === "约拍约妆" ? "photo" : data.type === "校外任务" ? "outside" : "campus";
    BOUNTIES.unshift({ id: `new-${Date.now()}`, category, type: data.type === "约拍约妆" ? "约拍服务" : data.type === "校外任务" ? "校外协助" : "临时帮忙", title: data.title.trim(), desc: data.description.trim(), price: Number(data.price), deadline: data.deadline, location: data.location.trim(), owner: "林小满", ownerShort: "满", rating: "4.9", time: "刚刚", tags: ["新发布", "平台托管"], icon: category === "photo" ? "camera" : category === "outside" ? "gift" : "bounty" });
    state.bountyTab = category;
    openModal({
      title: "发布成功", kicker: "赏金已托管", description: "你的零花令已经出现在当前学校的悬赏大厅。",
      body: `<div class="success-view"><span class="success-icon">${icon("check")}</span><h3>零花令已发布</h3><p>“${esc(data.title.trim())}”正在等待同校同学接单。任务完成后，记得及时确认交付。</p><div class="amount-summary" style="width:min(100%,360px)"><div class="amount-row"><span>托管金额</span><strong>￥${formatMoney(data.price)}</strong></div><div class="amount-row"><span>完成时间</span><strong>${esc(data.deadline)}</strong></div></div></div>`,
      footer: `<button class="btn btn-secondary" type="button" data-action="close-modal">留在当前页</button><button class="btn btn-primary" type="button" data-action="view-new-bounty">查看悬赏大厅</button>`
    });
    toastNode.classList.remove("is-visible");
    setTimeout(() => showToast("悬赏发布成功，赏金已进入托管"), 50);
  };

  const openBountyDetail = id => {
    const item = BOUNTIES.find(bounty => bounty.id === id);
    if (!item) { showToast("这条悬赏暂时不可用", true); return; }
    openModal({
      title: "悬赏详情", kicker: item.type, description: "确认细节后再接单，沟通和交付都在平台内完成。", size: "modal-lg",
      body: `<div class="form-grid"><div class="detail-hero"><span class="bounty-icon">${icon(item.icon)}</span><div><div class="detail-tags">${item.tags.map(tag => `<span class="tag">${esc(tag)}</span>`).join("")}</div><h3>${esc(item.title)}</h3><p class="muted">${esc(item.owner)} · 评分 ${esc(item.rating)} · ${esc(item.time)}</p></div></div><p class="detail-description">${esc(item.desc)}</p><div class="detail-grid"><div class="detail-fact"><span>托管赏金</span><strong>￥${formatMoney(item.price)}</strong></div><div class="detail-fact"><span>完成时间</span><strong>${esc(item.deadline)}</strong></div><div class="detail-fact"><span>交付地点</span><strong>${esc(item.location)}</strong></div><div class="detail-fact"><span>当前学校</span><strong>${esc(state.school)}</strong></div></div><div class="notice-box"><strong>平台保障</strong><br>赏金已托管。请在完成交付后点击“确认完成”，双方都确认后再结算。不要绕过平台私下转账。</div></div>`,
      footer: `<span class="modal-footer-note">发布者回复通常不超过 10 分钟</span><button class="btn btn-secondary" type="button" data-action="close-modal">再看看</button><button class="btn btn-primary" type="button" data-action="${item.category === "photo" ? "start-booking" : "apply-bounty"}" data-id="${item.id}">${item.category === "photo" ? "查看档期并预约" : "申请接单"}</button>`
    });
  };

  const openApply = id => {
    const item = BOUNTIES.find(bounty => bounty.id === id);
    if (!item) return;
    openModal({
      title: "确认申请接单", kicker: "接单前确认", description: "申请后，发布者会收到你的接单意向并进入聊天。",
      body: `<div class="form-grid"><div class="detail-hero"><span class="bounty-icon">${icon(item.icon)}</span><div><h3>${esc(item.title)}</h3><p class="muted">${esc(item.type)} · ${esc(item.deadline)} · ${esc(item.location)}</p></div></div><div class="amount-summary"><div class="amount-row"><span>托管赏金</span><strong>￥${formatMoney(item.price)}</strong></div><div class="amount-row"><span>接单身份</span><strong>林小满 · ${esc(state.school)}</strong></div><div class="amount-row"><span>信用状态</span><strong>96 分 · 守约 12 次</strong></div></div><label class="checkbox-row"><input type="checkbox" id="applyAgree"><span>我确认能够在约定时间内完成，并同意平台交易与争议处理规则。</span></label><div class="form-error-summary" id="applyError" tabindex="-1"></div></div>`,
      footer: `<button class="btn btn-secondary" type="button" data-action="open-bounty" data-id="${item.id}">返回详情</button><button class="btn btn-primary" type="button" data-action="confirm-apply" data-id="${item.id}">确认申请</button>`
    });
  };

  const confirmApply = id => {
    const agree = document.getElementById("applyAgree");
    const error = document.getElementById("applyError");
    if (!agree.checked) { error.textContent = "请先确认按时完成与平台交易规则"; error.classList.add("is-visible"); error.focus(); return; }
    const item = BOUNTIES.find(bounty => bounty.id === id);
    openModal({
      title: "申请已提交", kicker: "等待对方确认", description: "发布者确认后，你会在消息中收到下一步安排。",
      body: `<div class="success-view"><span class="success-icon">${icon("check")}</span><h3>接单申请已送达</h3><p>“${esc(item ? item.title : "这条悬赏")}”的发布者已收到你的申请。请留意消息通知，不要在平台外提前支付任何费用。</p></div>`,
      footer: `<button class="btn btn-secondary" type="button" data-action="close-modal">继续浏览</button><button class="btn btn-primary" type="button" data-action="go-messages">打开消息</button>`
    });
  };

  const BOOKING_STEPS = ["选择方案", "选择档期", "填写信息", "确认支付"];
  const bookingPackages = item => [
    { name: "基础方案", desc: "四十分钟拍摄 · 十五张精修", extra: 0 },
    { name: "进阶方案", desc: "一小时拍摄 · 三十张精修", extra: 80 },
    { name: "完整方案", desc: "两小时拍摄 · 全部精修", extra: 160 }
  ];

  const startBooking = id => {
    const item = BOUNTIES.find(bounty => bounty.id === id);
    if (!item) return;
    state.booking = { itemId: id, step: 1, packageName: "基础方案", slot: "", name: "林小满", mobile: "", note: "" };
    renderBookingModal();
  };

  const renderBookingStepIndicator = () => `<div class="step-indicator">${BOOKING_STEPS.map((label, index) => `<div class="step-item ${state.booking.step === index + 1 ? "is-active" : ""} ${state.booking.step > index + 1 ? "is-done" : ""}"><span class="step-number">${state.booking.step > index + 1 ? icon("check") : index + 1}</span><span>${label}</span></div>`).join("")}</div>`;

  const renderBookingModal = () => {
    if (!state.booking) return;
    const item = BOUNTIES.find(bounty => bounty.id === state.booking.itemId);
    const step = state.booking.step;
    if (!item) { closeModal(); return; }
    const packageItem = bookingPackages(item).find(option => option.name === state.booking.packageName) || bookingPackages(item)[0];
    const total = item.price + packageItem.extra;
    let body = "";
    if (step === 1) body = `<div class="form-grid"><div class="detail-hero"><span class="bounty-icon">${icon("camera")}</span><div><h3>${esc(item.title)}</h3><p class="muted">${esc(item.owner)} · 评分 ${esc(item.rating)} · ${esc(item.location)}</p></div></div><div class="order-section-title"><span>选择服务方案</span><span>可随时在聊天中调整</span></div><div class="choice-grid">${bookingPackages(item).map(option => `<button class="choice-card ${state.booking.packageName === option.name ? "is-active" : ""}" type="button" data-action="booking-package" data-package="${esc(option.name)}"><strong>${option.name}</strong><span>${option.desc}</span><b class="option-price">￥${formatMoney(item.price + option.extra)}</b></button>`).join("")}</div><div class="notice-box">预约提交后，费用由平台托管。拍摄完成并确认样片后结算。</div></div>`;
    if (step === 2) body = `<div class="form-grid"><div class="order-section-title"><span>选择档期</span><span>灰色时段已被预约</span></div><div class="slot-grid"><button class="slot-button" type="button" disabled>本周六 09:00 已约满</button><button class="slot-button ${state.booking.slot === "本周六 10:00" ? "is-active" : ""}" type="button" data-action="booking-slot" data-slot="本周六 10:00">本周六 10:00</button><button class="slot-button ${state.booking.slot === "本周六 14:00" ? "is-active" : ""}" type="button" data-action="booking-slot" data-slot="本周六 14:00">本周六 14:00</button><button class="slot-button ${state.booking.slot === "本周日 10:00" ? "is-active" : ""}" type="button" data-action="booking-slot" data-slot="本周日 10:00">本周日 10:00</button><button class="slot-button ${state.booking.slot === "本周日 15:00" ? "is-active" : ""}" type="button" data-action="booking-slot" data-slot="本周日 15:00">本周日 15:00</button><button class="slot-button" type="button" disabled>本周日 17:00 已约满</button></div><div class="notice-box">档期以发布者最终确认为准。若临时需要调整，请先在聊天中沟通。</div></div>`;
    if (step === 3) body = `<form class="form-grid" id="bookingInfoForm" novalidate><div class="form-row"><div class="field"><label for="bookingName">称呼 <span class="required">必填</span></label><input id="bookingName" name="name" value="${esc(state.booking.name)}" maxlength="20"><span class="field-error" data-error="name"></span></div><div class="field"><label for="bookingMobile">手机号 <span class="required">必填</span></label><input id="bookingMobile" name="mobile" type="tel" inputmode="numeric" value="${esc(state.booking.mobile)}" maxlength="11" placeholder="用于接收预约确认"><span class="field-error" data-error="mobile"></span></div></div><div class="field"><label for="bookingNote">想补充的拍摄需求</label><textarea id="bookingNote" name="note" maxlength="160" placeholder="例如 想拍自然一点、希望穿浅色衣服">${esc(state.booking.note)}</textarea></div><div class="notice-box">手机号仅在本次预约确认中使用，不会公开展示。</div><div class="form-error-summary" id="bookingErrors" tabindex="-1"></div></form>`;
    if (step === 4) body = `<div class="form-grid"><div class="order-summary-line"><span>预约服务</span><strong>${esc(item.title)}</strong></div><div class="order-summary-line"><span>服务方案</span><strong>${esc(packageItem.name)} · ${esc(packageItem.desc)}</strong></div><div class="order-summary-line"><span>预约档期</span><strong>${esc(state.booking.slot)}</strong></div><div class="order-summary-line"><span>联系人</span><strong>${esc(state.booking.name)} · ${esc(state.booking.mobile)}</strong></div><div class="amount-summary"><div class="amount-row"><span>服务费用</span><strong>￥${formatMoney(total)}</strong></div><div class="amount-row"><span>平台托管</span><strong>￥${formatMoney(total)}</strong></div><div class="amount-row total"><span>本次支付</span><strong>￥${formatMoney(total)}</strong></div></div><label class="checkbox-row" id="bookingPayAgree"><input type="checkbox"><span>我确认档期与需求无误，并同意预约与托管规则。</span></label><div class="form-error-summary" id="bookingError" tabindex="-1"></div></div>`;
    const footers = {
      1: `<button class="btn btn-secondary" type="button" data-action="close-modal">取消</button><button class="btn btn-primary" type="button" data-action="booking-next">下一步</button>`,
      2: `<button class="btn btn-secondary" type="button" data-action="booking-back">上一步</button><button class="btn btn-primary" type="button" data-action="booking-next">下一步</button>`,
      3: `<button class="btn btn-secondary" type="button" data-action="booking-back">上一步</button><button class="btn btn-primary" type="button" data-action="booking-next">下一步</button>`,
      4: `<span class="modal-footer-note">本次为前端演示，不会产生真实扣款</span><button class="btn btn-secondary" type="button" data-action="booking-back">上一步</button><button class="btn btn-primary" type="button" data-action="booking-next">确认支付</button>`
    };
    openModal({ title: "预约约拍", kicker: `第 ${step} 步，共 4 步`, description: `${state.school} · ${item.owner} 的服务预约`, size: "modal-lg", body: `${renderBookingStepIndicator()}${body}`, footer: footers[step] });
  };

  const bookingNext = () => {
    if (!state.booking) return;
    const step = state.booking.step;
    if (step === 2 && !state.booking.slot) { showToast("请先选择一个可预约档期", true); return; }
    if (step === 3) {
      const form = document.getElementById("bookingInfoForm");
      const data = Object.fromEntries(new FormData(form).entries());
      const errors = {};
      if (!String(data.name || "").trim()) errors.name = "请填写称呼";
      if (!/^1\d{10}$/.test(String(data.mobile || "").trim())) errors.mobile = "请输入 11 位手机号";
      showFormErrors(form, errors, document.getElementById("bookingErrors"));
      if (Object.keys(errors).length) { showToast("预约信息需要补全", true); return; }
      Object.assign(state.booking, data);
    }
    if (step === 4) {
      const agree = document.querySelector("#bookingPayAgree input");
      const error = document.getElementById("bookingError");
      if (!agree.checked) { error.textContent = "请先确认档期与预约规则"; error.classList.add("is-visible"); error.focus(); return; }
      const item = BOUNTIES.find(bounty => bounty.id === state.booking.itemId);
      const option = bookingPackages(item).find(pack => pack.name === state.booking.packageName);
      const total = item.price + option.extra;
      openModal({ title: "预约成功", kicker: "费用已托管", description: "档期与支付信息已记录，等待发布者最终确认。", body: `<div class="success-view"><span class="success-icon">${icon("check")}</span><h3>支付成功，预约已提交</h3><p>“${esc(item.title)}”已预约 ${esc(state.booking.slot)}。托管金额为 ￥${formatMoney(total)}，发布者确认后会通知你。</p></div>`, footer: `<button class="btn btn-secondary" type="button" data-action="close-modal">继续浏览</button><button class="btn btn-primary" type="button" data-action="go-orders">查看订单</button>` });
      showToast("支付完成，预约已进入托管");
      return;
    }
    state.booking.step += 1;
    renderBookingModal();
  };

  const openPostCompose = () => openModal({
    title: "发布动态", kicker: "友善表达", description: "分享日常、寻找搭子，或给同校同学一个回应。", size: "modal-lg",
    body: `<form class="form-grid" id="postComposeForm" novalidate><div class="form-error-summary" id="postErrors" tabindex="-1"></div><div class="field"><label for="postChannel">发布到</label><select id="postChannel" name="channel">${CHANNELS.map(item => `<option value="${item.key}">${item.label}</option>`).join("")}</select></div><div class="field"><label for="postContent">动态内容 <span class="required">必填</span></label><textarea id="postContent" name="content" maxlength="400" placeholder="写清你想分享的事，或描述需要的帮助"></textarea><span class="field-error" data-error="content"></span><span class="input-hint">请尊重他人隐私，不发布攻击、骚扰或未经核实的个人信息。</span></div><label class="checkbox-row"><input name="friendly" type="checkbox"><span>我确认内容友善、真实，并愿意遵守校园社区规范。</span></label><span class="field-error" data-error="friendly"></span></form>`,
    footer: `<span class="modal-footer-note">发布后可继续编辑或删除</span><button class="btn btn-secondary" type="button" data-action="close-modal">取消</button><button class="btn btn-primary" type="button" data-action="submit-post">发布</button>`
  });

  const submitPost = () => {
    const form = document.getElementById("postComposeForm");
    const data = Object.fromEntries(new FormData(form).entries());
    const errors = {};
    if (!String(data.content || "").trim()) errors.content = "请填写动态内容";
    else if (String(data.content).trim().length < 5) errors.content = "再多写几个字，让大家看懂你的意思";
    if (!form.querySelector("[name=friendly]").checked) errors.friendly = "请确认社区友善规范";
    showFormErrors(form, errors, document.getElementById("postErrors"));
    if (Object.keys(errors).length) { showToast("动态还有内容需要补充", true); return; }
    state.posts.unshift({ id: `new-post-${Date.now()}`, channel: data.channel, author: "林小满", initial: "满", meta: "刚刚 · 同校可见", body: String(data.content).trim(), visual: "", likes: 0, comments: 0, tags: ["新动态"] });
    state.feedChannel = data.channel;
    closeModal();
    navigate("feed");
    showToast("动态发布成功");
  };

  const commentSamples = {
    plaza: [{ name: "阿棠", text: "好呀，晚霞真的很适合散步。" }],
    rant: [{ name: "匿名同学", text: "建议先把分工写成清单，再约定一个统一回复时间。" }],
    photos: [{ name: "鹿鸣", text: "这组光感太舒服了，想看完整版。" }],
    secondhand: [{ name: "南栀", text: "请问可以今晚自提吗？" }],
    partner: [{ name: "山雀", text: "我也正想找人一起，时间合适。" }],
    confession: [{ name: "路过同学", text: "祝这份心动被温柔回应。" }]
  };

  const openComments = id => {
    const post = state.posts.find(item => item.id === id);
    if (!post) return;
    const samples = commentSamples[post.channel] || [];
    openModal({
      title: "评论与回应", kicker: `${post.comments} 条讨论`, description: "友善表达，给彼此留下有余地的空间。",
      body: `<div class="form-grid"><p class="notice-box">${esc(post.body)}</p>${samples.map(item => `<div class="notice-box"><strong>${esc(item.name)}</strong><br>${esc(item.text)}</div>`).join("")}<form class="form-grid" id="commentForm" data-id="${post.id}" novalidate><div class="field"><label for="commentContent">写下你的回应</label><textarea id="commentContent" name="content" maxlength="200" placeholder="认真回应，不攻击、不泄露他人隐私"></textarea><span class="field-error" data-error="content"></span></div><div class="form-error-summary" id="commentErrors" tabindex="-1"></div></form></div>`,
      footer: `<button class="btn btn-secondary" type="button" data-action="close-modal">取消</button><button class="btn btn-primary" type="button" data-action="submit-comment" data-id="${post.id}">发表评论</button>`
    });
  };

  const submitComment = id => {
    const form = document.getElementById("commentForm");
    const content = String(form.elements.content.value || "").trim();
    const errors = {};
    if (!content) errors.content = "请先写下评论内容";
    else if (content.length < 3) errors.content = "评论至少需要 3 个字";
    showFormErrors(form, errors, document.getElementById("commentErrors"));
    if (Object.keys(errors).length) return;
    const post = state.posts.find(item => item.id === id);
    if (post) post.comments += 1;
    closeModal();
    renderPage();
    showToast("评论发表成功");
  };

  const openPostActions = id => {
    const post = state.posts.find(item => item.id === id);
    if (!post) return;
    openModal({
      title: "动态操作", kicker: post.author, description: "可以参与讨论，也可以反馈不合适的内容。",
      body: `<div class="form-grid"><div class="notice-box"><strong>${esc(post.author)}</strong><br>${esc(post.body)}</div><button class="btn btn-secondary btn-block" type="button" data-action="comment-post" data-id="${post.id}">${icon("comment")} 查看并发表评论</button><button class="btn btn-secondary btn-block" type="button" data-action="like-post" data-id="${post.id}">${icon("heart")} ${state.likedPosts.has(post.id) ? "取消喜欢" : "喜欢这条动态"}</button><button class="btn btn-danger btn-block" type="button" data-action="report-post" data-id="${post.id}">${icon("flag")} 举报这条动态</button></div>`,
      footer: `<button class="btn btn-secondary" type="button" data-action="close-modal">取消</button>`
    });
  };

  const openReport = id => {
    const post = state.posts.find(item => item.id === id);
    openModal({
      title: "举报动态", kicker: "社区安全", description: "请说明具体情况，平台会尽快核查并保护举报人信息。",
      body: `<form class="form-grid" id="reportForm" data-id="${id}" novalidate><div class="field"><label for="reportReason">举报原因 <span class="required">必填</span></label><select id="reportReason" name="reason"><option value="">请选择原因</option><option>人身攻击或骚扰</option><option>泄露他人隐私</option><option>虚假或诈骗信息</option><option>不适合校园社区的内容</option><option>其他问题</option></select><span class="field-error" data-error="reason"></span></div><div class="field"><label for="reportDetail">补充说明</label><textarea id="reportDetail" name="detail" maxlength="200" placeholder="可补充具体描述，便于核查"></textarea></div><div class="notice-box">本次举报将关联“${esc(post ? post.author : "该动态")}”的内容，不会向对方公开你的身份。</div><div class="form-error-summary" id="reportErrors" tabindex="-1"></div></form>`,
      footer: `<button class="btn btn-secondary" type="button" data-action="close-modal">取消</button><button class="btn btn-danger" type="button" data-action="submit-report" data-id="${id}">提交举报</button>`
    });
  };

  const submitReport = () => {
    const form = document.getElementById("reportForm");
    const reason = form.elements.reason.value;
    const errors = {};
    if (!reason) errors.reason = "请选择举报原因";
    showFormErrors(form, errors, document.getElementById("reportErrors"));
    if (Object.keys(errors).length) return;
    closeModal();
    showToast("举报已提交，平台会尽快核查");
  };

  const selectConversation = id => {
    state.conversationId = id;
    state.chatOpen = true;
    const conversation = CONVERSATIONS.find(item => item.id === id);
    if (conversation) conversation.unread = false;
    renderPage();
  };

  const sendMessage = form => {
    const content = String(form.elements.content.value || "").trim();
    if (!content) { showToast("先写一点内容再发送", true); return; }
    const conversation = selectedConversation();
    const time = "刚刚";
    conversation.messages.push({ from: "me", text: content, time });
    conversation.preview = content;
    conversation.time = time;
    form.reset();
    renderPage();
    showToast("消息已发送");
  };

  const markAllRead = () => {
    state.notifications.forEach(item => { item.read = true; });
    CONVERSATIONS.forEach(item => { item.unread = false; });
    updateUnreadBadge();
    if (modalRoot.classList.contains("is-open") && state.modal && state.modal.title === "通知") {
      const list = modalRoot.querySelector(".notification-list");
      if (list) { list.innerHTML = renderNotificationRows(); hydrateIcons(list); }
    } else {
      renderPage();
    }
    showToast("所有消息已标为已读");
  };

  const openNotification = id => {
    const item = state.notifications.find(notice => notice.id === id);
    if (!item) return;
    item.read = true;
    updateUnreadBadge();
    openModal({
      title: item.title, kicker: "系统通知", description: item.time,
      body: `<div class="form-grid"><div class="notice-box"><strong>${esc(item.title)}</strong><br>${esc(item.text)}</div><div class="notice-box">订单与赏金状态以平台记录为准。如需帮助，可以在消息中找到“平台小助手”。</div></div>`,
      footer: `<button class="btn btn-secondary" type="button" data-action="close-modal">稍后再看</button><button class="btn btn-primary" type="button" data-action="notification-go" data-route="${item.action}">前往查看</button>`
    });
  };

  const openConversationInfo = () => {
    const conversation = selectedConversation();
    openModal({
      title: "会话详情", kicker: conversation.name, description: conversation.bounty,
      body: `<div class="form-grid"><div class="detail-hero"><span class="avatar avatar-rose">${esc(conversation.initial)}</span><div><h3>${esc(conversation.name)}</h3><p class="muted">${esc(state.school)} · 平台内会话</p></div></div><div class="notice-box"><strong>沟通提醒</strong><br>请勿发送与任务无关的敏感个人信息；付款、改期与交付确认都建议保留在平台内。</div><button class="btn btn-danger btn-block" type="button" data-action="report-conversation">举报或屏蔽此会话</button></div>`,
      footer: `<button class="btn btn-secondary" type="button" data-action="close-modal">关闭</button><button class="btn btn-primary" type="button" data-action="back-conversations">返回会话列表</button>`
    });
  };

  const reportConversation = () => openModal({
    title: "举报会话", kicker: "安全中心", description: "说明你遇到的问题，平台会在核查后处理。",
    body: `<div class="form-grid"><div class="field"><label for="conversationReport">举报原因</label><select id="conversationReport"><option>骚扰或不当言语</option><option>引导绕过平台交易</option><option>疑似诈骗</option><option>其他安全问题</option></select></div><label class="checkbox-row"><input type="checkbox" id="conversationBlock"><span>同时暂停接收此用户的会话消息</span></label></div>`,
    footer: `<button class="btn btn-secondary" type="button" data-action="close-modal">取消</button><button class="btn btn-danger" type="button" data-action="submit-conversation-report">提交并屏蔽</button>`
  });

  const ORDER_ROWS = [
    { icon: "camera", title: "图书馆毕业写真", detail: "本周六 16:00 · 苏同学 · 平台托管", status: "进行中" },
    { icon: "box", title: "东门快递代取", detail: "今天 18:00 · 周同学 · 待确认", status: "待完成" },
    { icon: "book", title: "高等数学冲刺辅导", detail: "已完成 · 赏金已结算", status: "已完成" }
  ];

  const openOrders = () => openModal({
    title: "我的订单", kicker: "进行中与历史记录", description: "预约、悬赏和结算状态都在这里。",
    body: `<div class="form-grid"><div class="order-section-title"><span>最近订单</span><span>共 3 条</span></div><div class="order-list">${ORDER_ROWS.map(item => `<div class="order-item"><span class="order-item-icon">${icon(item.icon)}</span><div class="order-item-main"><strong>${esc(item.title)}</strong><span>${esc(item.detail)}</span></div><span class="order-status">${esc(item.status)}</span></div>`).join("")}</div><div class="notice-box">订单出现争议时，可在完成前提交平台仲裁，聊天和交付记录会作为处理参考。</div></div>`,
    footer: `<button class="btn btn-secondary" type="button" data-action="close-modal">关闭</button><button class="btn btn-primary" type="button" data-action="open-publish">再发一条悬赏</button>`
  });

  const openWalletRecords = () => openModal({
    title: "收支明细", kicker: "平台钱包", description: "托管、结算和提现记录可随时查看。",
    body: `<div class="form-grid"><div class="amount-summary"><div class="amount-row"><span>可用余额</span><strong>￥${formatMoney(state.balance)}</strong></div><div class="amount-row"><span>托管中</span><strong>￥180.00</strong></div><div class="amount-row"><span>本月收入</span><strong>￥326.00</strong></div></div><div class="order-list"><div class="order-item"><span class="order-item-icon">${icon("check")}</span><div class="order-item-main"><strong>稿件排版结算</strong><span>今天 09:18</span></div><span class="order-status">加 ￥35.00</span></div><div class="order-item"><span class="order-item-icon">${icon("camera")}</span><div class="order-item-main"><strong>毕业写真托管</strong><span>昨天 16:42</span></div><span class="tag">托管 ￥180.00</span></div><div class="order-item"><span class="order-item-icon">${icon("wallet")}</span><div class="order-item-main"><strong>提现到银行卡</strong><span>周一 11:20</span></div><span class="tag">减 ￥100.00</span></div></div><div class="notice-box">当前为前端演示数据，不会产生真实资金变动。</div></div>`,
    footer: `<button class="btn btn-secondary" type="button" data-action="close-modal">关闭</button><button class="btn btn-primary" type="button" data-action="open-withdraw">提现</button>`
  });

  const openCredit = () => openModal({
    title: "校园信用说明", kicker: "信用成长", description: "每一次守约，都会让下一次合作更顺利。",
    body: `<div class="form-grid"><div class="detail-hero"><span class="bounty-icon">${icon("star")}</span><div><h3>当前信用分 96</h3><p class="muted">状态良好 · 超过 92% 的同校用户</p></div></div><div class="notice-box"><strong>如何提升</strong><br>按时完成、及时沟通改期、获得对方好评，都会增加信用记录。</div><div class="notice-box"><strong>哪些情况会扣分</strong><br>无故取消、长期失联、绕过平台交易或收到有效举报，会影响信用分与曝光。</div><div class="credit-list"><div><span>按时完成</span><strong>12 次</strong></div><div><span>提前沟通</span><strong>9 次</strong></div><div><span>获得好评</span><strong>11 次</strong></div><div><span>有效争议</span><strong>0 次</strong></div></div></div>`,
    footer: `<button class="btn btn-primary" type="button" data-action="close-modal">知道了</button>`
  });

  const openPrivacy = () => openModal({
    title: "账号与隐私", kicker: "安全设置", description: "管理你的可见范围与平台沟通偏好。",
    body: `<div class="form-grid"><label class="checkbox-row"><input type="checkbox" checked><span>允许同校同学在动态中@我</span></label><label class="checkbox-row"><input type="checkbox" checked><span>订单完成后展示我的信用记录</span></label><label class="checkbox-row"><input type="checkbox"><span>允许非好友通过悬赏详情查看我的联系方式</span></label><div class="notice-box">手机号与真实姓名仅在涉及订单确认时使用，不会在公开动态中展示。</div></div>`,
    footer: `<button class="btn btn-secondary" type="button" data-action="close-modal">取消</button><button class="btn btn-primary" type="button" data-action="save-privacy">保存设置</button>`
  });

  const openProfileEdit = () => openModal({
    title: "编辑个人资料", kicker: "公开信息", description: "让同校同学更快了解你，也请保护个人隐私。",
    body: `<form class="form-grid" id="profileForm" novalidate><div class="form-error-summary" id="profileErrors" tabindex="-1"></div><div class="field"><label for="profileName">昵称 <span class="required">必填</span></label><input id="profileName" name="name" maxlength="20" value="${esc(state.profileName || "林小满")}"><span class="field-error" data-error="name"></span></div><div class="form-row"><div class="field"><label for="profileSchool">学校</label><input id="profileSchool" value="${esc(state.school)}" disabled></div><div class="field"><label for="profileMajor">专业</label><input id="profileMajor" value="视觉传达专业" maxlength="30"></div></div><div class="field"><label for="profileIntro">个人介绍</label><textarea id="profileIntro" maxlength="160" placeholder="例如 擅长排版与摄影，空闲时喜欢逛展">热爱生活，也愿意认真完成每一件小事。擅长视觉设计、排版与校园约拍。</textarea></div></form>`,
    footer: `<button class="btn btn-secondary" type="button" data-action="close-modal">取消</button><button class="btn btn-primary" type="button" data-action="save-profile">保存资料</button>`
  });

  const saveProfile = () => {
    const form = document.getElementById("profileForm");
    const name = String(form.elements.name.value || "").trim();
    const errors = {};
    if (!name) errors.name = "请输入昵称";
    showFormErrors(form, errors, document.getElementById("profileErrors"));
    if (Object.keys(errors).length) return;
    state.profileName = name;
    closeModal();
    renderPage();
    document.querySelectorAll(".rail .profile-top h3").forEach(node => { node.textContent = name; });
    const railAvatar = document.querySelector(".rail .avatar-rose span");
    if (railAvatar) railAvatar.textContent = Array.from(name)[0] || "满";
    showToast("个人资料已保存");
  };

  const openWithdraw = () => openModal({
    title: "提现零花钱", kicker: "平台钱包", description: "提现金额将在审核后转入已绑定的收款账户。",
    body: `<form class="form-grid" id="withdrawForm" novalidate><div class="amount-summary"><div class="amount-row"><span>当前可用余额</span><strong>￥${formatMoney(state.balance)}</strong></div><div class="amount-row"><span>预计到账</span><strong>一个工作日内</strong></div></div><div class="field"><label for="withdrawAmount">提现金额 <span class="required">必填</span></label><input id="withdrawAmount" name="amount" type="number" inputmode="decimal" min="1" max="${state.balance}" step="0.01" placeholder="请输入提现金额"><span class="field-error" data-error="amount"></span><span class="input-hint">最低提现 1 元，单次不超过可用余额</span></div><div class="field"><label for="withdrawAccount">到账方式</label><select id="withdrawAccount" name="account"><option>尾号 3856 的银行卡</option><option>校园钱包余额</option></select></div><div class="notice-box">当前为产品演示，提现不会产生真实资金变动。</div><div class="form-error-summary" id="withdrawErrors" tabindex="-1"></div></form>`,
    footer: `<button class="btn btn-secondary" type="button" data-action="close-modal">取消</button><button class="btn btn-primary" type="button" data-action="review-withdraw">确认提现</button>`
  });

  const reviewWithdraw = () => {
    const form = document.getElementById("withdrawForm");
    const amount = Number(form.elements.amount.value);
    const errors = {};
    if (!amount || amount <= 0) errors.amount = "请输入有效的提现金额";
    else if (amount > state.balance) errors.amount = "提现金额不能超过可用余额";
    showFormErrors(form, errors, document.getElementById("withdrawErrors"));
    if (Object.keys(errors).length) { showToast("提现金额需要调整", true); return; }
    state.withdrawAmount = amount;
    openModal({
      title: "确认提现", kicker: "再次核对", description: "确认后将从可用余额中扣除。", size: "modal-sm",
      body: `<div class="form-grid"><div class="amount-summary"><div class="amount-row"><span>提现金额</span><strong>￥${formatMoney(amount)}</strong></div><div class="amount-row"><span>到账方式</span><strong>尾号 3856 的银行卡</strong></div><div class="amount-row"><span>预计到账</span><strong>一个工作日内</strong></div></div><div class="notice-box">请确认收款账户无误。演示环境不会发起真实银行交易。</div></div>`,
      footer: `<button class="btn btn-secondary" type="button" data-action="open-withdraw">返回修改</button><button class="btn btn-primary" type="button" data-action="execute-withdraw">确认提现</button>`
    });
  };

  const executeWithdraw = () => {
    const amount = state.withdrawAmount;
    if (!amount || amount > state.balance) { showToast("余额不足，请重新输入", true); return; }
    state.balance = Math.round((state.balance - amount) * 100) / 100;
    renderPage();
    openModal({
      title: "提现申请已提交", kicker: "等待处理", description: "金额已从可用余额扣除，预计一个工作日内到账。",
      body: `<div class="success-view"><span class="success-icon">${icon("check")}</span><h3>提现申请成功</h3><p>￥${formatMoney(amount)} 已提交至尾号 3856 的银行卡。可在收支明细中查看处理状态。</p></div>`,
      footer: `<button class="btn btn-secondary" type="button" data-action="close-modal">完成</button><button class="btn btn-primary" type="button" data-action="open-wallet-records">查看明细</button>`
    });
    showToast("提现申请已提交");
  };

  const setBountyTab = tab => {
    state.bountyTab = tab;
    state.bountyPrice = "all";
    renderPage();
  };

  const quickEntry = key => {
    if (key === "publish") { openPublish(); return; }
    if (key === "photo") { state.bountyTab = "photo"; navigate("bounty"); return; }
    if (key === "secondhand") { state.feedChannel = "secondhand"; navigate("feed"); return; }
    if (key === "partner") { state.feedChannel = "partner"; navigate("feed"); return; }
    if (key === "errand") { state.bountyTab = "campus"; openSearch("快递"); return; }
    if (key === "study") { state.bountyTab = "campus"; openSearch("辅导"); return; }
  };

  const likePost = id => {
    if (state.likedPosts.has(id)) state.likedPosts.delete(id); else state.likedPosts.add(id);
    renderPage();
    if (state.modal && state.modal.title === "动态操作") openPostActions(id);
    showToast(state.likedPosts.has(id) ? "已喜欢这条动态" : "已取消喜欢");
  };

  const switchSchool = name => {
    if (!SCHOOLS.some(item => item.name === name)) return;
    state.school = name;
    closeModal();
    renderPage();
    showToast(`已切换到${name}`);
  };

  const handleSearchResult = (kind, id) => {
    if (kind === "bounty") { closeModal(); openBountyDetail(id); return; }
    if (kind === "post") {
      const post = state.posts.find(item => item.id === id);
      state.feedChannel = post ? post.channel : "plaza";
      closeModal();
      navigate("feed");
      return;
    }
    if (kind === "school") { switchSchool(id); }
  };

  const handleAction = (action, element) => {
    const id = element.dataset.id;
    switch (action) {
      case "close-modal": closeModal(); break;
      case "open-school": openSchool(); break;
      case "open-search": openSearch(); break;
      case "open-notifications": openNotifications(); break;
      case "open-publish": openPublish(); break;
      case "quick-entry": quickEntry(element.dataset.quick); break;
      case "open-safety": openSafety(); break;
      case "open-filters-help": openFiltersHelp(); break;
      case "set-bounty-tab": setBountyTab(element.dataset.tab); break;
      case "set-bounty-price": state.bountyPrice = element.dataset.price; renderPage(); break;
      case "set-bounty-sort": state.bountySort = element.dataset.sort; renderPage(); break;
      case "reset-bounty-filter": state.bountyPrice = "all"; state.bountySort = "latest"; renderPage(); break;
      case "open-bounty": closeModal(); openBountyDetail(id); break;
      case "apply-bounty": openApply(id); break;
      case "confirm-apply": confirmApply(id); break;
      case "publish-review": openPublishReview(); break;
      case "publish-back": openPublish(); break;
      case "confirm-publish": confirmPublish(); break;
      case "view-new-bounty": closeModal(); navigate("bounty"); break;
      case "start-booking": startBooking(id); break;
      case "booking-package": if (state.booking) { state.booking.packageName = element.dataset.package; renderBookingModal(); } break;
      case "booking-slot": if (state.booking) { state.booking.slot = element.dataset.slot; renderBookingModal(); } break;
      case "booking-back": if (state.booking && state.booking.step > 1) { state.booking.step -= 1; renderBookingModal(); } break;
      case "booking-next": bookingNext(); break;
      case "open-post-compose": openPostCompose(); break;
      case "submit-post": submitPost(); break;
      case "set-feed-channel": state.feedChannel = element.dataset.channel; renderPage(); break;
      case "like-post": likePost(id); break;
      case "comment-post": openComments(id); break;
      case "report-post": openReport(id); break;
      case "submit-comment": submitComment(id); break;
      case "open-post-actions": openPostActions(id); break;
      case "submit-report": submitReport(); break;
      case "set-message-tab": state.messageTab = element.dataset.tab; state.chatOpen = false; renderPage(); break;
      case "select-conversation": selectConversation(id); break;
      case "back-conversations": state.chatOpen = false; closeModal(); renderPage(); break;
      case "open-conversation-info": openConversationInfo(); break;
      case "mark-all-read": markAllRead(); break;
      case "open-notification": openNotification(id); break;
      case "notification-go": closeModal(); navigate(element.dataset.route); break;
      case "report-conversation": reportConversation(); break;
      case "submit-conversation-report": closeModal(); showToast("举报已提交，相关会话已屏蔽"); break;
      case "search-keyword": {
        const input = document.getElementById("dialogSearch");
        if (input) { input.value = element.dataset.keyword; document.getElementById("searchResults").innerHTML = renderSearchResults(input.value); hydrateIcons(modalRoot); input.focus(); }
        break;
      }
      case "search-result": handleSearchResult(element.dataset.kind, id); break;
      case "switch-school": switchSchool(element.dataset.school); break;
      case "open-orders": openOrders(); break;
      case "open-wallet-records": openWalletRecords(); break;
      case "open-credit": openCredit(); break;
      case "open-privacy": openPrivacy(); break;
      case "open-profile-edit": openProfileEdit(); break;
      case "save-profile": saveProfile(); break;
      case "save-privacy": closeModal(); showToast("隐私设置已保存"); break;
      case "open-withdraw": openWithdraw(); break;
      case "review-withdraw": reviewWithdraw(); break;
      case "execute-withdraw": executeWithdraw(); break;
      case "go-messages": closeModal(); state.messageTab = "chat"; navigate("messages"); break;
      case "go-orders": closeModal(); navigate("me"); openOrders(); break;
      default: break;
    }
  };

  document.addEventListener("click", event => {
    if (event.target.matches(".modal-shell")) {
      closeModal();
      return;
    }
    const actionNode = event.target.closest("[data-action]");
    if (actionNode) {
      event.preventDefault();
      handleAction(actionNode.dataset.action, actionNode);
      return;
    }
    const routeNode = event.target.closest("[data-route]");
    if (routeNode) {
      event.preventDefault();
      navigate(routeNode.dataset.route);
    }
  });

  document.addEventListener("submit", event => {
    const form = event.target.closest("form[data-form]");
    if (!form) return;
    event.preventDefault();
    if (form.dataset.form === "home-search") {
      const keyword = String(new FormData(form).get("keyword") || "").trim();
      openSearch(keyword);
    }
    if (form.dataset.form === "send-message") sendMessage(form);
  });

  document.addEventListener("input", event => {
    if (event.target.matches("[name=schoolKeyword]")) {
      const list = document.getElementById("schoolList");
      if (list) { list.innerHTML = renderSchoolOptions(event.target.value); hydrateIcons(list); }
    }
    if (event.target.id === "dialogSearch") {
      const results = document.getElementById("searchResults");
      if (results) { results.innerHTML = renderSearchResults(event.target.value); hydrateIcons(results); }
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modalRoot.classList.contains("is-open")) { closeModal(); return; }
    if (event.key === "Tab" && modalRoot.classList.contains("is-open")) {
      const focusables = [...modalRoot.querySelectorAll("button:not(:disabled),input:not(:disabled),textarea:not(:disabled),select:not(:disabled),[href]")];
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  window.addEventListener("popstate", () => {
    const route = window.location.hash.replace("#/", "");
    if (navRoutes.includes(route)) { state.route = route; renderPage(); }
  });

  const initialRoute = window.location.hash.replace("#/", "");
  state.route = navRoutes.includes(initialRoute) ? initialRoute : "home";
  renderPage();
  hydrateIcons(document);
})();






