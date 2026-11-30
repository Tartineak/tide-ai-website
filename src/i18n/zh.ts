// 中文文案。改文字只需要改这里（英文在 en.ts，两边结构保持一致）。
const zh = {
  htmlLang: 'zh-CN',
  meta: {
    title: 'Tide AI · 为大模型与智能体生产训练数据',
    description:
      'Tide AI 是一家位于深圳的 AI 数据公司，为大模型与智能体团队生产 Agent 轨迹与任务环境、3D 建模数据、多语种语料与后训练数据。',
    joinTitle: '加入 Tide AI · 数据贡献者招募',
    joinDescription:
      'Tide AI 正在招募 Agent 轨迹采集者与 3D 建模师：远程协作，按单结算，不收取任何费用。',
    notFoundTitle: '页面不存在 · Tide AI',
  },
  a11y: {
    skip: '跳到正文',
    home: 'Tide AI 首页',
    mainNav: '主导航',
    menuNav: '网站菜单',
    footerNav: '页脚导航',
    menuOpen: '打开菜单',
    menuClose: '关闭菜单',
  },
  nav: {
    services: '业务',
    case: '案例',
    technology: '技术',
    vision: '愿景',
    join: '加入',
    contact: '联系',
    cta: '洽谈合作',
    lang: 'EN',
    langLabel: 'Switch to English',
    tide: '潮位',
    tideTitle: '页面浏览进度',
  },
  motion: { pause: '暂停动效', play: '播放动效' },

  hero: {
    title: ['AI 的潮水，', '由<em>数据</em>推动。'],
    sub: 'Tide AI 为大模型与智能体团队生产训练数据：Agent 轨迹与任务环境、3D 建模、多语种语料与后训练数据。客户包括国内头部互联网大厂。',
    primary: '洽谈数据合作',
    secondary: '成为数据贡献者',
    city: '深圳 · SHENZHEN',
    coords: '22.5°N 114.1°E',
    timeLabel: '当地时间',
  },

  intro: {
    title: '关于 Tide AI',
    statement:
      '数据的价值不在条数，而在模型能从中学到什么。所以我们交付的，是有完整上下文的任务、能被程序核验的答案，和记录每一步的轨迹。',
    facts: [
      { k: '业务线', v: '4 条' },
      { k: '客户', v: '头部互联网大厂' },
      { k: '研发', v: '自研 Agent 能力' },
      { k: '总部', v: '深圳' },
    ],
  },

  services: {
    title: '四条业务线，一个标准：可用、可验、可复现。',
    indexLabel: '业务列表',
    sample: '示例',
    items: [
      {
        name: 'Agent 轨迹与任务环境',
        summary:
          '复现真实岗位的工作：可运行、可重置的环境，配套任务、专家参考解与评分细则，以及记录每一步操作的完整轨迹。场景覆盖零售、金融、制造、物流、软件等行业。',
        tags: ['可运行环境', '真实岗位任务', 'Rubric · Verifier', '多模型轨迹'],
      },
      {
        name: '3D 建模数据',
        summary:
          '从一张图到一个可编辑的场景。Maya、Blender、3ds Max 全流程建模：既交付白模与精模，也完整记录从零到成型的建模过程。',
        tags: ['建模过程数据', '白模 · 精模', '程序化场景', 'Maya · Blender · 3ds Max'],
      },
      {
        name: '语言数据采集',
        summary:
          '多语种、多方言的语音录制与文本语料：说话人招募、录制、转写、标注与质检，一条线完成。',
        tags: ['语音录制', '方言 · 多语种', '转写标注', '分层质检'],
      },
      {
        name: '后训练数据',
        summary:
          '面向 SFT、偏好对齐与评测：专家示范、对比偏好、可独立核对的评分细则，以及高仿真的办公多文件任务。',
        tags: ['SFT 示范', '偏好数据', '评测集', '办公场景任务'],
      },
    ],
    traj: {
      title: 'task_0427 · 季度库存对账',
      status: '运行中',
      env: 'env: warehouse-erp · v2',
      meta: '6 steps · 00:41',
      steps: [
        { type: 'observe', text: '读取 /files/库存台账_Q3.xlsx' },
        { type: 'observe', text: '读取 /mail/仓库更正说明.eml' },
        { type: 'act', text: 'query GET /erp/stock?sku=A-204' },
        { type: 'think', text: '台账与系统相差 36 件，更正邮件解释了其中 30 件' },
        { type: 'act', text: 'write 对账报告.docx' },
        { type: 'verify', text: 'rubric 12/13 · verifier 通过' },
      ],
    },
    model: { wire: '白模', final: '精模', viewport: 'Viewport · Top · Ortho', alt: '户型正交俯视效果图' },
    speech: {
      langs: ['普通话', '粤语', 'English', '日本語'],
      lines: [
        { t: '00:03.2', lang: '粤语', text: '今日天气几好，出去行下啦。' },
        { t: '00:07.9', lang: '普通话', text: '请把第三季度的报表发我一份。' },
        { t: '00:12.4', lang: 'English', text: 'Could you book a table for four?' },
      ],
    },
    rubric: {
      title: 'Rubric · 差旅费用审核',
      scoreLabel: '得分',
      items: [
        { text: '识别出超标的住宿费用', score: 2, got: 2 },
        { text: '汇率按出差当日换算', score: 2, got: 2 },
        { text: '发现重复报销的发票', score: 2, got: 2 },
        { text: '合计金额误差不超过 1 元', score: 2, got: 2 },
        { text: '引用对应的报销制度条款', score: 2, got: 1 },
        { text: '每条结论都附带材料出处', score: 2, got: 2 },
      ],
    },
  },

  case: {
    title: '一套 1:1 户型场景：从图纸到可编辑模型。',
    body: '依据户型图与参考效果图，在 Blender 中按 1:1 尺寸建模：墙体与门窗洞口、家具灯具、程序化材质和预设机位，交付可以直接修改的完整场景，并附带批量出图脚本。',
    specs: [
      { k: '工具', v: 'Blender' },
      { k: '尺度', v: '1 : 1' },
      { k: '材质', v: '全程序化，无外部贴图' },
      { k: '机位', v: '9 个预设相机' },
      { k: '生成', v: '脚本化，可批量复用' },
    ],
    alts: {
      axo: '户型三维鸟瞰轴测效果图',
      living: '客厅室内效果图',
      bedroom: '主卧室内效果图',
      study: '书房室内效果图',
    },
  },

  tech: {
    title: '我们自己也造 Agent。',
    sub: '所以我们知道 Agent 卡在哪里、缺什么数据，也知道一条数据要满足什么，才算真正可用。下面是一个任务交付包的样子。',
    pkgLabel: '任务交付包示例',
    tree: [
      { name: 'task_0427/', note: '', depth: 0, k: '' },
      { name: 'instruction.md', note: '任务说明：岗位、背景、目标、交付物', depth: 1, k: '' },
      { name: 'environment/', note: '可运行环境：文件、数据库、API、网页', depth: 1, k: 'env' },
      { name: 'data/', note: '数据快照，已脱敏', depth: 2, k: 'env' },
      { name: 'reset.sh', note: '一键重置到初始状态', depth: 2, k: 'env' },
      { name: 'solution/', note: '专家参考解与计算依据', depth: 1, k: 'grade' },
      { name: 'rubric.json', note: '评分细则：每条可独立判定，写明容差', depth: 1, k: 'grade' },
      { name: 'verifier.py', note: '可执行的验证脚本', depth: 1, k: 'grade' },
      { name: 'trajectories/', note: '多个模型的试跑轨迹与得分', depth: 1, k: 'model' },
      { name: 'build/', note: '生成与自检脚本', depth: 1, k: 'prog' },
    ],
    pillars: [
      { k: 'env', title: '环境工程', text: '把文件、数据库、API、网页和桌面应用封装成可启动、可重置、可复现的工作空间。' },
      { k: 'grade', title: '可验证的评分', text: '能用程序核验的，就不靠自述：评分细则、可执行的验证脚本与专家参考解成套交付。' },
      { k: 'model', title: '模型在环', text: '交付前让强模型反复试跑，校准任务难度，检验评分能否区分对与错。' },
      { k: 'prog', title: '程序化生产', text: '用脚本和自研 Agent 辅助生产与自检，把人的时间留给真正需要判断的地方。' },
    ],
    flowTitle: '交付流程',
    phases: [
      { name: '准备', steps: ['需求拆解', '规范与样例'] },
      { name: '生产', steps: ['专家生产', '自动校验'] },
      { name: '验证与交付', steps: ['模型试跑', '人工抽检', '交付验收'] },
    ],
  },

  vision: {
    big: 'All in <em>AI</em>.',
    bigPlain: 'All in AI.',
    body: 'Tide AI 起步于深圳。我们相信，AI 的每一次涨潮都由更好的数据推动。今天，我们为头部团队生产训练数据；接下来，我们要把这些积累变成自己的智能体。',
    roadmap: [
      { when: '2026', title: '起步', text: '团队在深圳组建，承接头部互联网大厂的数据项目。' },
      { when: '2027 年初', title: '成立', text: '公司正式注册成立，扩建专家与数据贡献者网络。' },
      { when: '下一步', title: '智能体', text: '以数据与环境的积累为基础，研发自己的 Agent 产品。' },
    ],
  },

  joinTeaser: {
    title: '正在招募 Agent 轨迹采集者与 3D 建模师。',
    body: '远程协作，按单结算。我们不会以任何名义向你收取费用。',
    roles: ['Agent 轨迹采集者', '3D 建模师'],
    cta: '查看岗位与报名',
  },

  contact: {
    title: '聊聊你的数据需求。',
    body: '数据合作、投资交流，或者想加入我们，都可以直接联系。',
    rows: { email: '邮箱', phone: '电话', wechat: '微信', city: '城市' },
    cityValue: '中国 · 深圳',
    pending: '即将公布',
    copy: '复制',
    copied: '已复制',
    copyFail: '请手动复制',
  },

  footer: {
    tagline: '为大模型与智能体生产训练数据。',
    rights: '© 2026 Tide AI',
    city: '深圳',
    top: '回到顶部',
  },

  join: {
    title: ['把你的专业，', '变成 AI 的<em>训练数据</em>。'],
    sub: '我们正在寻找 Agent 轨迹采集者与 3D 建模师。远程协作、按单结算，首个任务即正式任务。',
    primary: '填写报名表',
    primaryPending: '报名表即将开放',
    secondary: '先联系我们',
    promise: '我们不会以押金、培训费、会员费等任何名义向你收取费用。',
    rolesTitle: '两个方向，按单协作。',
    roles: [
      {
        name: 'Agent 轨迹采集者',
        pay: '按单结算',
        text: '在真实工作场景中完成任务，并按规范记录每一步的操作、依据与结果。你的行业经验，正是模型最缺的东西。',
        reqs: [
          '在某个行业有实际工作经验：零售、金融、制造、物流、软件等',
          '熟练使用 Excel、PPT、邮件与常见办公软件',
          '细心、守规范，能把自己的判断依据写清楚',
        ],
      },
      {
        name: '3D 建模师',
        pay: '按件计费',
        text: '根据图片或参考模型，从零还原白模。你的建模过程本身，就是训练数据。',
        reqs: [
          '熟练使用 Maya；Blender、3ds Max 视项目开放',
          '能根据图片或参考模型准确还原形体与比例',
          '能按约定周期稳定交付',
        ],
      },
    ],
    stepsTitle: '从报名到结算，四步。',
    steps: [
      { title: '在线报名', text: '填写基本信息、擅长方向与作品或经历。' },
      { title: '沟通说明', text: '了解作业规范，安装所需工具或插件。' },
      { title: '正式作业', text: '首个任务即正式任务，按规范完成并提交。' },
      { title: '验收结算', text: '验收通过后按单结算，单价与周期以项目说明为准。' },
    ],
    faqTitle: '报名前，你可能想知道。',
    faq: [
      { q: '需要全职吗？', a: '不需要。按单协作，时间自己安排，在约定周期内交付即可。' },
      {
        q: '怎么计费和结算？',
        a: '按单或按件计费，验收通过后结算。具体单价和结算周期以每个项目的说明为准；未通过验收的任务不计费。',
      },
      { q: '需要什么设备？', a: '一台能流畅运行办公软件或建模软件的电脑，以及稳定的网络。部分项目需要安装指定插件。' },
      {
        q: '会收取任何费用吗？',
        a: '不会。Tide AI 不会以任何名义向贡献者收费。如果有人以 Tide AI 的名义向你收费，请直接联系我们核实。',
      },
      { q: '资料需要保密吗？', a: '需要。作业资料与产出数据归项目方所有，请勿外传。你报名时提交的信息只用于招募沟通。' },
    ],
    ctaTitle: '准备好了，就从第一单开始。',
    privacy: '提交报名即表示你同意我们为招募沟通的目的处理你提供的信息。',
  },

  notFound: {
    heading: '这片海域，还没画进海图。',
    text: '你要找的页面不存在：可能是链接写错了，或者页面已经搬走。',
    home: '回到首页',
    alt: 'This page doesn’t exist.',
    altHome: 'English home',
  },
};

export type Dict = typeof zh;
export default zh;
