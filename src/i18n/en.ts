// English copy. Keep the same structure as zh.ts.
import type { Dict } from './zh';

const en: Dict = {
  htmlLang: 'en',
  meta: {
    title: 'Tide AI · Training data for models and agents',
    description:
      'Tide AI is a Shenzhen-based AI data company producing agent trajectories and task environments, 3D and multimodal data, speech and multilingual corpora, and post-training and expert evaluation data for model and agent teams.',
    joinTitle: 'Join Tide AI · Contributors wanted',
    joinDescription:
      'Tide AI is recruiting contributors across all its work: agent trajectories, 3D modeling, multimodal and video CoT, digital humans, language data, and post-training and expert evaluation. Remote, paid per task, never any fees.',
    notFoundTitle: 'Page not found · Tide AI',
    insightsTitle: 'Insights · Tide AI',
    insightsDescription: 'Field notes from Tide AI on agents, post-training and data quality — plus a short glossary of AI data terms.',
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
    process: 'How we work',
    insights: 'Insights',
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
    sub: 'Tide AI produces training and evaluation data for model and agent teams: agent trajectories and environments, 3D and multimodal, speech corpora, and post-training and expert evaluation. Our clients include leading Chinese internet companies and several frontier model labs.',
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
    whoTitle: 'Who we are',
    who: [
      'Tide AI is an AI data company rooted in Shenzhen. The team came together in Shenzhen in 2026, and the company is due to be formally incorporated in early 2027.',
      'We produce training and evaluation data for model and agent teams; our clients include leading Chinese internet companies and several frontier model labs. We build agents as well as data: our open-source project SceneGuard won the Open Source Rising Star Award at the GOAI 2026 World AI Open Source Competition.',
    ],
    pillars: [
      {
        title: 'What we make',
        text: 'Four kinds of data: agent trajectories and task environments; 3D and multimodal (3D modeling, multimodal reasoning, video CoT, digital humans); speech and language corpora; post-training and expert evaluation (domain-expert questions, demonstrations, preference data and rubrics).',
      },
      {
        title: 'How we make it',
        text: 'Domain experts and contributors work to written specs, scripts and in-house agents assist production and self-checks, strong models trial-run tasks to calibrate difficulty, and five quality gates check every item.',
      },
      {
        title: 'Why us',
        text: 'We build agents ourselves, so we know where models get stuck and what data they lack. Every task ships with executable verification and grading — not just data, but a finished product that goes straight into training.',
      },
    ],
    facts: [
      { k: 'Services', v: '4 kinds' },
      { k: 'Clients', v: 'Big tech · frontier labs' },
      { k: 'Open source', v: 'GOAI 2026 Rising Star' },
      { k: 'HQ', v: 'Shenzhen' },
    ],
  },

  shift: {
    title: 'In the age of agents, training data has changed.',
    sub: 'Models already answer questions well. The next step is getting real work done — and that takes a different kind of data.',
    before: 'Before',
    after: 'Now',
    so: 'So',
    items: [
      {
        name: 'From answering to acting',
        before: 'Single-turn question–answer pairs',
        after: 'Searching, using tools and editing files inside an environment — dozens of steps per task',
        so: 'Runnable environments and full action trajectories',
      },
      {
        name: 'From labeling to building',
        before: 'Tagging data that already exists',
        after: 'Building a realistic workplace first: files, databases, systems and rules',
        so: 'Data production becomes environment engineering',
      },
      {
        name: 'From looks-right to verifiable',
        before: 'People judging quality by eye',
        after: 'Reinforcement learning needs signals that decide right and wrong automatically',
        so: 'Every task ships with a rubric and a verifier',
      },
    ],
  },

  services: {
    title: 'Four kinds of work. One standard: usable, verifiable, reproducible.',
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
        name: '3D & Multimodal Data',
        summary:
          'Teaching models to understand space, images and time. 3D modeling: from one image to an editable scene, with the full modeling process recorded; multimodal reasoning: image-and-text questions that take several reasoning steps to get right; video CoT: what is seen and what follows from it, written out along the timeline; digital humans: the portrait, lip-sync and motion data used to train them, and finished digital-human avatars and videos.',
        tags: ['3D modeling process', 'Multimodal reasoning', 'Video CoT', 'Digital humans · data & production'],
      },
      {
        name: 'Speech & Language Data',
        summary:
          'Speech recordings and text corpora across languages and dialects: speaker recruiting, recording, transcription, annotation and QA in one pipeline.',
        tags: ['Speech recording', 'Dialects · Languages', 'Transcription', 'Layered QA'],
      },
      {
        name: 'Post-training & Expert Evaluation',
        summary:
          'For SFT, preference alignment and evaluation: questions written and graded by domain experts in medicine, law, finance and engineering, expert demonstrations, pairwise preferences, independently checkable rubrics, and high-fidelity multi-file office tasks.',
        tags: ['Domain-expert questions', 'Expert evaluation', 'SFT · Preference data', 'Rubrics'],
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
    award: {
      label: 'Open source',
      name: 'SceneGuard',
      desc: 'Quality gates and controlled repair for 3D assets',
      prize: 'GOAI 2026 World AI Open Source Competition · Open Source Rising Star Award',
      text: 'Inspection, controlled repair and independent acceptance for GLB 3D assets: a Manager coordinates four specialised agents, turning “find the problem → plan → human approval → edit a copy → independent review → release or roll back” into a traceable workflow. Open source under Apache-2.0.',
      link: 'View the project',
    },
  },

  industries: {
    title: 'From the shop floor to the lab: tasks built on real jobs.',
    sub: 'Agent tasks and post-training data come from real work. Here are some common scenarios — each can be tailored to your needs.',
    items: [
      { name: 'Retail & e-commerce', tasks: ['Store weekly reports', 'Promotion reviews', 'Assortment & replenishment'] },
      { name: 'Finance & research', tasks: ['Earnings breakdowns', 'Trade reconciliation', 'Credit file checks'] },
      { name: 'Software & internet', tasks: ['Bug fixes', 'Writing tests', 'Incident triage'] },
      { name: 'Manufacturing & supply chain', tasks: ['Supplier comparison', 'Stock counts', 'Production scheduling'] },
      { name: 'Logistics & warehousing', tasks: ['Capacity planning', 'Exception handling', 'Storage cost analysis'] },
      { name: 'Healthcare & pharma', tasks: ['Clinical document prep', 'Lab data checks', 'Expiry management'] },
      { name: 'Energy & utilities', tasks: ['Consumption analysis', 'Maintenance scheduling', 'Project budgets'] },
      { name: 'Construction & real estate', tasks: ['Quantity take-offs', 'Schedules', 'Change orders'] },
      { name: 'Legal & accounting', tasks: ['Clause comparison', 'Voucher checks', 'Filing preparation'] },
      { name: 'HR & administration', tasks: ['Résumé screening', 'Shift rosters', 'Expense review'] },
      { name: 'Marketing & content', tasks: ['Campaign reviews', 'Content planning', 'Creative testing'] },
      { name: 'Education & research', tasks: ['Course materials', 'Literature reviews', 'Experiment data'] },
    ],
  },

  process: {
    title: 'How we work: samples first, then scale.',
    sub: 'For a first project we suggest starting with a small sample set. Once both sides are happy with quality and spec, we move to production.',
    phases: [
      {
        name: 'Prepare',
        steps: [
          { title: 'Scoping', text: 'Agree on how the data will be used, the scenarios, volume and acceptance criteria. Sign an NDA first if you need one.' },
          { title: 'Samples', text: 'We produce a small sample set so both sides align on quality and spec before a formal quote.' },
        ],
      },
      {
        name: 'Produce',
        steps: [
          { title: 'Production', text: 'Industry experts produce to spec, scripts check automatically, and you get regular progress updates.' },
          { title: 'Quality gates', text: 'Strong models trial-run tasks to calibrate difficulty; people spot-check a share; anything below bar is reworked.' },
        ],
      },
      {
        name: 'Deliver',
        steps: [{ title: 'Acceptance', text: 'Batches arrive in the agreed format with a self-check report; if acceptance finds problems, we fix them.' }],
      },
    ],
  },

  quality: {
    title: 'Delivered at scale. Every item holds up to checking.',
    sub: 'At volume, “good enough” creeps in fastest. So we split quality into five gates, each with a clear standard and a record.',
    layers: [
      { title: 'Spec first', text: 'Specs and positive/negative examples are written before work starts, and samples are aligned with the client — standards never travel by word of mouth.' },
      { title: 'Checks while producing', text: 'Production tools check format and logic as work is created, so problems are stopped at the source instead of at the end.' },
      { title: 'Full automated checks', text: 'Before delivery, every single item runs through automated checks: format, readability, key-number recalculation and spec counts.' },
      { title: 'Model trial runs', text: 'Strong models run tasks repeatedly; tasks that miss the difficulty target, or whose grading can’t tell right from wrong, are sent back.' },
      { title: 'Human review, closed loop', text: 'Senior reviewers spot-check a share; issues are traced back to the step and the spec, fixed, and only then delivered.' },
    ],
  },

  insights: {
    title: 'Insights from the data front line.',
    sub: 'Field notes on agents, post-training and data quality.',
    all: 'All insights',
    read: '{n} min read',
    back: 'Back to insights',
    pageTitle: 'Insights',
    pageSub: 'Field notes on agents, post-training and data quality — plus a short glossary for newcomers.',
    ctaTitle: 'Want to talk about your data?',
    cta: 'Contact us',
    articles: [
      {
        slug: 'agent-training-data',
        date: '2026-11',
        minutes: 4,
        title: 'From answering to doing: the training data agents need',
        summary: 'Models race ahead on exam-style benchmarks, then stumble in real work. The problem usually isn’t intelligence — it’s that the place they practise is too clean.',
      },
      {
        slug: 'rubrics',
        date: '2026-11',
        minutes: 3,
        title: 'Rubrics matter more than reference answers',
        summary: 'With reinforcement learning, models learn from grading signals. Write the grading badly and models learn to game it. Five principles we work by.',
      },
      {
        slug: '3d-process-data',
        date: '2026-11',
        minutes: 3,
        title: 'Process data in 3D modeling: teaching models to think like modelers',
        summary: 'A finished model file tells you the result, not how it was made. For AI modeling, the process is exactly what matters.',
      },
    ],
    glossaryTitle: 'Glossary',
    glossarySub: 'New to AI data? These terms come up a lot.',
    glossary: [
      { term: 'Agent', text: 'An AI program that plans steps, uses tools and finishes tasks — not just answers questions.' },
      { term: 'Environment', text: 'The workspace an agent can see and act in while doing a task: files, databases, web pages, software.' },
      { term: 'Trajectory', text: 'The full record of how a task was done: what was seen, what was done, and what happened, step by step.' },
      { term: 'Rubric', text: 'A set of checks that decide how well a task was done, each one judgeable on its own.' },
      { term: 'Verifier', text: 'A script that checks results automatically — steadier and more repeatable than human judgment.' },
      { term: 'Post-training', text: 'Training after pre-training, with targeted data that teaches a model to follow instructions, match preferences and build specific skills.' },
      { term: 'SFT (supervised fine-tuning)', text: 'Showing a model high-quality demonstrations so it learns how to answer and how to act.' },
      { term: 'Preference data', text: 'Comparisons or rankings of several answers to the same prompt, telling the model which is better.' },
      { term: 'Reinforcement learning (RL)', text: 'Letting a model try again and again in an environment, adjusting its behaviour from grading signals.' },
      { term: 'Multimodal', text: 'A model’s ability to understand several kinds of input at once: text, images, audio and video.' },
      { term: 'Video CoT', text: 'CoT (chain of thought) means writing reasoning out step by step. Video CoT does this for a video: what is seen along the timeline, and what follows from it.' },
      { term: 'Digital human', text: 'An AI-generated virtual person who can speak, with expressions and movement.' },
      { term: 'Base mesh', text: 'In 3D modeling, the starting model with shape and proportion only — no materials or detail yet.' },
    ],
  },

  clientFaq: {
    title: 'Before we work together.',
    items: [
      {
        q: 'How is pricing set?',
        a: 'By data type and complexity: simple data per item or per piece, agent work per task package or per environment. We produce samples first, then give a formal quote.',
      },
      { q: 'How long does delivery take?', a: 'It depends on volume and complexity. Once samples are agreed we share a schedule; production ships in batches with regular updates.' },
      { q: 'Can we start small?', a: 'Yes. We suggest confirming quality and spec with a small sample set, then scaling up.' },
      { q: 'Can you deliver in our format and to our spec?', a: 'Yes. We deliver to your data format, grading spec and runtime framework — and can help define them if you don’t have one yet.' },
      { q: 'How is confidentiality handled?', a: 'We can sign an NDA first. Rights to the delivered data belong to the client; specific confidentiality and data-security terms are set in the contract.' },
      { q: 'Can you build new scenarios or task types?', a: 'Yes. We first agree on the scenario, difficulty and grading with you, then validate with samples.' },
    ],
  },

  vision: {
    big: 'All in <em>AI</em>.',
    bigPlain: 'All in AI.',
    storyTitle: 'Our story',
    story: [
      {
        title: 'Where it began',
        text: 'Building agents ourselves, we kept seeing the same thing: models answer well but often fail at real work. What they lack isn’t more text — it’s the actual workplace: scattered material, the tools to use, unspoken constraints, and a result that has to be delivered.',
      },
      {
        title: 'Today',
        text: 'So we started bringing real work into the training ground. Today Tide AI produces training data for leading Chinese internet companies and several frontier model labs — from runnable agent environments to 3D and multimodal, speech corpora, and post-training and expert evaluation data — feeding our clients’ training and evaluation pipelines.',
      },
      {
        title: 'What’s next',
        text: 'In early 2027 the company will be formally incorporated in Shenzhen. We’ll keep growing our network of experts and contributors, and turn what we’ve learned about data and environments into agent products of our own. We believe every rising tide in AI is pushed by better data.',
      },
    ],
    roadmap: [
      { when: '2026', title: 'Start', text: 'The team forms in Shenzhen and takes on data projects for leading internet companies and frontier model labs; our open-source project SceneGuard wins the Open Source Rising Star Award at the GOAI 2026 World AI Open Source Competition.' },
      { when: 'Early 2027', title: 'Incorporation', text: 'The company is formally registered; we grow our network of experts and contributors.' },
      { when: 'Next', title: 'Agents', text: 'Building on our data and environments, we develop agent products of our own.' },
    ],
  },

  joinTeaser: {
    title: 'Six directions, now recruiting contributors.',
    body: 'Remote, paid per task. We never charge you anything.',
    roles: ['Agent trajectory contributor', '3D modeler', 'Multimodal and video annotator', 'Digital-human talent and creator', 'Language data contributor', 'Post-training and evaluation expert'],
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
    credit: 'Star map texture: Solar System Scope (CC BY 4.0)',
  },

  join: {
    title: ['Turn your expertise', 'into <em>training data</em>.'],
    sub: 'We’re recruiting across all our work: agent trajectories, 3D modeling, multimodal and video CoT, digital humans, language data, and post-training and expert evaluation. Remote and paid per task — and your first task is a real one.',
    primary: 'Fill in the application',
    primaryPending: 'Application opens soon',
    secondary: 'Contact us first',
    promise: 'We will never charge you a deposit, training fee, membership fee or any other fee.',
    rolesTitle: 'Six directions, paid per task.',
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
      {
        name: 'Multimodal and video annotator',
        pay: 'Paid per task',
        text: 'Write out step-by-step reasoning for images and video: what is seen, what it rests on, and what follows. Multimodal reasoning questions and video CoT both belong here.',
        reqs: [
          'A clear thinker who can set reasoning down step by step',
          'Careful enough to watch and check video closely for long stretches',
          'A background in science, engineering, medicine or law is a plus',
        ],
      },
      {
        name: 'Digital-human talent and creator',
        pay: 'Paid per clip or per piece',
        text: 'Two ways to work with us: appear on camera reading, talking or performing set movements, giving digital-human models portrait, lip-sync and motion data; or create digital-human avatars and videos with digital-human and AI video tools.',
        reqs: [
          'On camera: natural presence, clear speech, a quiet well-lit place to record, and a signed portrait and data-use consent',
          'Creating: hands-on with at least one digital-human or AI video tool; editing or character work a plus',
          'Able to deliver steadily on an agreed schedule',
        ],
      },
      {
        name: 'Language data contributor',
        pay: 'Paid per task',
        text: 'Record read-aloud or conversational speech to spec, or transcribe recordings word for word. Dialect and foreign-language speakers are especially welcome.',
        reqs: [
          'Clear standard Mandarin, or fluent in a dialect or foreign language',
          'A reasonably quiet place to record',
          'Careful enough to transcribe word for word, to spec',
        ],
      },
      {
        name: 'Post-training and evaluation expert',
        pay: 'Paid per task',
        text: 'Use your expertise to write and grade evaluation questions, write model demonstrations, compare answers, and design grading rubrics.',
        reqs: [
          'A degree, or solid depth in a field such as medicine, law, finance, science or engineering',
          'Clear, rigorous writing',
          'Able to read English technical material is a plus',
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
      {
        q: 'What equipment do I need?',
        a: 'Usually a computer that runs office or modeling software smoothly and a stable connection; for language data and similar tasks, each project states its own requirements. Some projects need a specific plugin.',
      },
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
