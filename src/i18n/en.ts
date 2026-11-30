// English copy. Keep the same structure as zh.ts.
import type { Dict } from './zh';

const en: Dict = {
  htmlLang: 'en',
  meta: {
    title: 'Tide AI · Training data for models and agents',
    description:
      'Tide AI is a Shenzhen-based AI data company producing agent trajectories and task environments, 3D modeling data, multilingual corpora and post-training data for model and agent teams.',
    joinTitle: 'Join Tide AI · Contributors wanted',
    joinDescription:
      'Tide AI is recruiting agent trajectory contributors and 3D modelers: remote, paid per task, never any fees.',
    notFoundTitle: 'Page not found · Tide AI',
  },
  a11y: {
    skip: 'Skip to content',
    home: 'Tide AI home',
    mainNav: 'Main navigation',
    menuNav: 'Site menu',
    footerNav: 'Footer',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
  nav: {
    services: 'Services',
    case: 'Case',
    technology: 'Technology',
    vision: 'Vision',
    join: 'Join',
    contact: 'Contact',
    cta: 'Talk to us',
    lang: '中文',
    langLabel: '切换到中文',
    tide: 'Tide',
    tideTitle: 'Page progress',
  },
  motion: { pause: 'Pause motion', play: 'Play motion' },

  hero: {
    title: ['The tide of AI', 'is moved by <em>data</em>.'],
    sub: 'Tide AI produces training data for model and agent teams: agent trajectories and task environments, 3D modeling, multilingual corpora and post-training data. Our clients include leading Chinese internet companies.',
    primary: 'Discuss a data project',
    secondary: 'Become a contributor',
    city: 'Shenzhen · 深圳',
    coords: '22.5°N 114.1°E',
    timeLabel: 'Local time',
  },

  intro: {
    title: 'About Tide AI',
    statement:
      'Data isn’t valuable for its row count, but for what a model can learn from it. So we deliver tasks with full context, answers a program can verify, and trajectories that record every step.',
    facts: [
      { k: 'Service lines', v: '4' },
      { k: 'Clients', v: 'Leading internet companies' },
      { k: 'R&D', v: 'In-house agents' },
      { k: 'HQ', v: 'Shenzhen' },
    ],
  },

  services: {
    title: 'Four lines of work. One standard: usable, verifiable, reproducible.',
    indexLabel: 'Service lines',
    sample: 'Example',
    items: [
      {
        name: 'Agent Trajectories & Environments',
        summary:
          'Reproductions of real jobs: runnable, resettable environments with tasks, expert reference solutions and grading rubrics, plus full trajectories that record every action. Scenarios span retail, finance, manufacturing, logistics, software and more.',
        tags: ['Runnable environments', 'Real-job tasks', 'Rubric · Verifier', 'Multi-model trajectories'],
      },
      {
        name: '3D Modeling Data',
        summary:
          'From a single image to an editable scene. End-to-end modeling in Maya, Blender and 3ds Max — base meshes and finished models, plus a full record of the modeling process from zero to final.',
        tags: ['Modeling-process data', 'Base mesh · Final model', 'Procedural scenes', 'Maya · Blender · 3ds Max'],
      },
      {
        name: 'Language Data Collection',
        summary:
          'Speech recordings and text corpora across languages and dialects: speaker recruiting, recording, transcription, annotation and QA in one pipeline.',
        tags: ['Speech recording', 'Dialects · Languages', 'Transcription', 'Layered QA'],
      },
      {
        name: 'Post-training Data',
        summary:
          'For SFT, preference alignment and evaluation: expert demonstrations, pairwise preferences, rubrics that can be checked independently, and high-fidelity multi-file office tasks.',
        tags: ['SFT demonstrations', 'Preference data', 'Eval sets', 'Office tasks'],
      },
    ],
    traj: {
      title: 'task_0427 · Q3 inventory reconciliation',
      status: 'running',
      env: 'env: warehouse-erp · v2',
      meta: '6 steps · 00:41',
      steps: [
        { type: 'observe', text: 'read /files/inventory_ledger_Q3.xlsx' },
        { type: 'observe', text: 'read /mail/warehouse_correction.eml' },
        { type: 'act', text: 'query GET /erp/stock?sku=A-204' },
        { type: 'think', text: 'Ledger and system differ by 36 units; the correction explains 30' },
        { type: 'act', text: 'write reconciliation_report.docx' },
        { type: 'verify', text: 'rubric 12/13 · verifier passed' },
      ],
    },
    model: { wire: 'Base mesh', final: 'Final', viewport: 'Viewport · Top · Ortho', alt: 'Top-down orthographic render of the apartment' },
    speech: {
      langs: ['Mandarin', 'Cantonese', 'English', 'Japanese'],
      lines: [
        { t: '00:03.2', lang: 'Cantonese', text: '今日天气几好，出去行下啦。' },
        { t: '00:07.9', lang: 'Mandarin', text: '请把第三季度的报表发我一份。' },
        { t: '00:12.4', lang: 'English', text: 'Could you book a table for four?' },
      ],
    },
    rubric: {
      title: 'Rubric · Travel expense audit',
      scoreLabel: 'Score',
      items: [
        { text: 'Flags the over-limit hotel charge', score: 2, got: 2 },
        { text: 'Converts currency at the travel-date rate', score: 2, got: 2 },
        { text: 'Catches the duplicated receipt', score: 2, got: 2 },
        { text: 'Total is within ¥1', score: 2, got: 2 },
        { text: 'Cites the matching policy clause', score: 2, got: 1 },
        { text: 'Every finding links to its source', score: 2, got: 2 },
      ],
    },
  },

  case: {
    title: 'A 1:1 apartment scene, from floor plan to editable model.',
    body: 'Built in Blender at 1:1 scale from a floor plan and reference renders: walls with door and window openings, furniture and lighting, procedural materials and preset cameras — delivered as a complete, editable scene with batch-render scripts.',
    specs: [
      { k: 'Tool', v: 'Blender' },
      { k: 'Scale', v: '1 : 1' },
      { k: 'Materials', v: 'Fully procedural, no external textures' },
      { k: 'Cameras', v: '9 presets' },
      { k: 'Build', v: 'Scripted and reusable' },
    ],
    alts: {
      axo: 'Axonometric bird’s-eye render of the apartment',
      living: 'Living room render',
      bedroom: 'Master bedroom render',
      study: 'Study render',
    },
  },

  tech: {
    title: 'We build agents, too.',
    sub: 'So we know where agents get stuck, what data they lack, and what a single data point has to meet to be genuinely usable. Here is what one task package looks like.',
    pkgLabel: 'Example task package',
    tree: [
      { name: 'task_0427/', note: '', depth: 0, k: '' },
      { name: 'instruction.md', note: 'Task brief: role, context, goal, deliverables', depth: 1, k: '' },
      { name: 'environment/', note: 'Runnable workspace: files, databases, APIs, web apps', depth: 1, k: 'env' },
      { name: 'data/', note: 'Data snapshot, de-identified', depth: 2, k: 'env' },
      { name: 'reset.sh', note: 'One-step reset to the initial state', depth: 2, k: 'env' },
      { name: 'solution/', note: 'Expert reference solution and working', depth: 1, k: 'grade' },
      { name: 'rubric.json', note: 'Grading rubric: every item checkable on its own, tolerances stated', depth: 1, k: 'grade' },
      { name: 'verifier.py', note: 'Executable verifier', depth: 1, k: 'grade' },
      { name: 'trajectories/', note: 'Trial runs by several models, with scores', depth: 1, k: 'model' },
      { name: 'build/', note: 'Generation and self-check scripts', depth: 1, k: 'prog' },
    ],
    pillars: [
      { k: 'env', title: 'Environment engineering', text: 'Files, databases, APIs, web and desktop apps packaged into workspaces that launch, reset and reproduce.' },
      { k: 'grade', title: 'Verifiable grading', text: 'If a program can check it, we don’t rely on self-reports: rubrics, executable verifiers and expert reference solutions ship together.' },
      { k: 'model', title: 'Model in the loop', text: 'Before delivery, strong models run each task repeatedly to calibrate difficulty and confirm the grading separates right from wrong.' },
      { k: 'prog', title: 'Programmatic production', text: 'Scripts and in-house agents assist production and self-checks, so human time goes where judgment is needed.' },
    ],
    flowTitle: 'Delivery',
    phases: [
      { name: 'Prepare', steps: ['Scoping', 'Spec & samples'] },
      { name: 'Produce', steps: ['Expert production', 'Automated checks'] },
      { name: 'Verify & deliver', steps: ['Model trial runs', 'Human spot checks', 'Acceptance'] },
    ],
  },

  vision: {
    big: 'All in <em>AI</em>.',
    bigPlain: 'All in AI.',
    body: 'Tide AI started in Shenzhen. We believe every rising tide in AI is pushed by better data. Today we produce training data for leading teams; next, we’ll turn that experience into agents of our own.',
    roadmap: [
      { when: '2026', title: 'Start', text: 'The team forms in Shenzhen and takes on data projects for leading internet companies.' },
      { when: 'Early 2027', title: 'Incorporation', text: 'The company is formally registered; we grow our network of experts and contributors.' },
      { when: 'Next', title: 'Agents', text: 'Building on our data and environments, we develop agent products of our own.' },
    ],
  },

  joinTeaser: {
    title: 'Now recruiting agent trajectory contributors and 3D modelers.',
    body: 'Remote, paid per task. We never charge you anything.',
    roles: ['Agent trajectory contributor', '3D modeler'],
    cta: 'See roles and apply',
  },

  contact: {
    title: 'Let’s talk about your data.',
    body: 'Data projects, investment conversations, or joining the team — reach out directly.',
    rows: { email: 'Email', phone: 'Phone', wechat: 'WeChat', city: 'City' },
    cityValue: 'Shenzhen, China',
    pending: 'Coming soon',
    copy: 'Copy',
    copied: 'Copied',
    copyFail: 'Copy it manually',
  },

  footer: {
    tagline: 'Training data for models and agents.',
    rights: '© 2026 Tide AI',
    city: 'Shenzhen',
    top: 'Back to top',
  },

  join: {
    title: ['Turn your expertise', 'into <em>training data</em>.'],
    sub: 'We’re looking for agent trajectory contributors and 3D modelers. Remote and paid per task — and your first task is a real one.',
    primary: 'Fill in the application',
    primaryPending: 'Application opens soon',
    secondary: 'Contact us first',
    promise: 'We will never charge you a deposit, training fee, membership fee or any other fee.',
    rolesTitle: 'Two directions, paid per task.',
    roles: [
      {
        name: 'Agent trajectory contributor',
        pay: 'Paid per task',
        text: 'Complete tasks in realistic work scenarios and record every action, reason and result to spec. Your industry experience is exactly what models lack.',
        reqs: [
          'Hands-on work experience in an industry: retail, finance, manufacturing, logistics, software and more',
          'Fluent with Excel, PowerPoint, email and everyday office software',
          'Careful, consistent, and able to write down the reasoning behind your decisions',
        ],
      },
      {
        name: '3D modeler',
        pay: 'Paid per piece',
        text: 'Rebuild base meshes from scratch, working from images or reference models. Your modeling process itself becomes the training data.',
        reqs: [
          'Fluent in Maya; Blender and 3ds Max open depending on the project',
          'Able to reproduce shape and proportion accurately from images or reference models',
          'Delivers reliably on the agreed schedule',
        ],
      },
    ],
    stepsTitle: 'From application to payment, in four steps.',
    steps: [
      { title: 'Apply online', text: 'Share your basics, your strengths, and your portfolio or experience.' },
      { title: 'Onboarding', text: 'Learn the spec and install the tools or plugins you’ll need.' },
      { title: 'Real work', text: 'Your first task is a real task — complete it to spec and submit.' },
      { title: 'Review & pay', text: 'Accepted tasks are paid per task; rates and payment cycles follow each project’s terms.' },
    ],
    faqTitle: 'Before you apply.',
    faq: [
      { q: 'Is this full-time?', a: 'No. You work per task on your own schedule and deliver within the agreed window.' },
      {
        q: 'How am I paid?',
        a: 'Per task or per piece, after the work is accepted. Rates and payment cycles follow each project’s terms; tasks that don’t pass review aren’t paid.',
      },
      { q: 'What equipment do I need?', a: 'A computer that runs office or modeling software smoothly, and a stable connection. Some projects require a specific plugin.' },
      {
        q: 'Will I ever be charged a fee?',
        a: 'Never. Tide AI does not charge contributors for anything. If someone asks you to pay in Tide AI’s name, contact us to verify.',
      },
      { q: 'Is the material confidential?', a: 'Yes. Task materials and output data belong to the project owner — please don’t share them. What you submit when applying is used only for recruiting.' },
    ],
    ctaTitle: 'Ready? Start with your first task.',
    privacy: 'By applying, you agree that we process the information you provide for recruiting purposes.',
  },

  notFound: {
    heading: 'This part of the chart is still blank.',
    text: 'The page you’re looking for doesn’t exist: the link may be mistyped, or the page has moved.',
    home: 'Back to home',
    alt: '这个页面不存在。',
    altHome: '中文首页',
  },
};

export default en;
