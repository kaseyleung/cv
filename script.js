const body = document.body;
const main = document.querySelector('main');
const navigation = document.querySelector('nav');
const hero = document.querySelector('.hero');
if (hero && !hero.querySelector('.hero-canvas')) {
  const canvas = document.createElement('canvas');
  canvas.className = 'hero-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  hero.prepend(canvas);
  const context = canvas.getContext('2d');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = { x: .5, y: .5 };
  let particles = [];
  let frame = 0;
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = hero.clientWidth * ratio;
    canvas.height = hero.clientHeight * ratio;
    canvas.style.width = `${hero.clientWidth}px`;
    canvas.style.height = `${hero.clientHeight}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const columns = Math.ceil(hero.clientWidth / 82) + 1;
    const rows = Math.ceil(hero.clientHeight / 82) + 1;
    particles = Array.from({ length: columns * rows }, (_, index) => ({
      x: (index % columns) * 82 - 20,
      y: Math.floor(index / columns) * 82 - 20,
      phase: Math.random() * Math.PI * 2
    }));
  };
  const draw = (time = 0) => {
    const width = hero.clientWidth;
    const height = hero.clientHeight;
    context.clearRect(0, 0, width, height);
    particles.forEach((particle) => {
      const drift = reducedMotion.matches ? 0 : Math.sin(time * .00045 + particle.phase) * 8;
      const x = particle.x + (pointer.x - .5) * 18 + drift;
      const y = particle.y + (pointer.y - .5) * 18 + Math.cos(time * .00035 + particle.phase) * 8;
      context.fillStyle = particle.phase % 3 > 1.8 ? 'rgba(223,99,65,.48)' : 'rgba(38,38,38,.18)';
      context.fillRect(x, y, 2, 2);
      context.beginPath();
      context.strokeStyle = 'rgba(38,38,38,.08)';
      context.moveTo(x, y);
      context.lineTo(x + 82, y);
      context.stroke();
    });
    if (!reducedMotion.matches) frame = requestAnimationFrame(draw);
  };
  hero.addEventListener('pointermove', (event) => {
    const bounds = hero.getBoundingClientRect();
    pointer.x = (event.clientX - bounds.left) / bounds.width;
    pointer.y = (event.clientY - bounds.top) / bounds.height;
  }, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  reducedMotion.addEventListener?.('change', () => {
    cancelAnimationFrame(frame);
    draw();
  });
  resize();
  draw();
}
if (navigation) navigation.setAttribute('aria-label', '主要导航');
document.querySelectorAll('button').forEach(button => button.type = 'button');
const filterGroups = [
  { node: document.querySelector('.experience .tabs'), label: ['筛选经历', 'Filter experience'] },
  { node: document.querySelector('.portfolio-tabs'), label: ['筛选作品集', 'Filter portfolio'] }
].filter(group => group.node);
filterGroups.forEach(({ node, label }) => {
  node.setAttribute('role', 'group');
  node.setAttribute('aria-label', label[0]);
  node.querySelectorAll('button').forEach(button => {
    button.removeAttribute('role');
    button.removeAttribute('aria-selected');
    button.setAttribute('aria-pressed', String(button.classList.contains('active')));
  });
});
const modelViewer = document.querySelector('.hero-model-placeholder model-viewer');
const modelMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (modelViewer && modelMotion.matches) modelViewer.removeAttribute('auto-rotate');
modelMotion.addEventListener?.('change', (event) => {
  if (!modelViewer) return;
  if (event.matches) modelViewer.removeAttribute('auto-rotate');
  else modelViewer.setAttribute('auto-rotate', '');
});
if (main && !document.querySelector('.skip-link')) {
  const skipLink = document.createElement('a');
  skipLink.className = 'skip-link';
  skipLink.href = `#${main.id || 'main-content'}`;
  skipLink.textContent = '跳到主内容';
  if (!main.id) main.id = 'main-content';
  main.tabIndex = -1;
  document.body.prepend(skipLink);
}
const languageButton = document.querySelector('#lang-toggle');
const themeButton = document.querySelector('#theme');
let language = 'zh';
const data = {
  zh: {"nav": ["简介", "经历", "能力"], "button": "下载 CV ↗", "hero": ["把复杂信息，变成", "值得被看见的表达。", "跨越艺术现场\n与商业现场", "艺术科技 × 商业 × 媒体", "Scroll to explore　↓"], "profile": ["复合型\n表达者。", "香港岭南大学艺术科技与商业理学硕士在读，本科毕业于武汉传媒学院播音与主持艺术专业（GPA 3.8/4.0，专业前 5%）。", "具备文化艺术活动从策划到落地的完整经验：独立统筹并主持由三家金融机构联合主办、150 余位嘉宾出席的大型投资策略报告会，从零撰写策划案、主持稿与应急预案；也在香港与内地承接版画展开幕、政府文化活动的统筹与主持。", ["单月直播 GMV / HKD", "活动参会者满意度", "口才课程授课课时", "内容点击率提升"], "熟悉数字策展、艺术市场分析与文化产业运营，能以粤语、普通话与英语完成公众表达，并善于把内容转化为可衡量的商业与传播结果。"], "exp": {"tabs": ["全部", "工作", "项目"], "roles": ["艺术展览统筹 / 开幕主持", "政府文化活动策划 / 全场主持", "大型活动统筹 / 公关主持", "电商运营 / 直播主播", "口才培训老师", "活动主持 / 商业口播 / 出镜拍摄", "出镜记者 / 新闻配音", "摄制部副部长"], "places": ["香港 · 展览统筹与开幕主持", "广东清远 · 公共文化活动", "清远 · 秋季投资策略报告会（与易方达基金、中国人寿财险联合主办）", "武汉 · 高端家电全品类", "广东清远 · 4–12 岁少儿口才", "武汉 / 广州 · 湖北电视台、光谷泛悦城等", "广东清远 · 电视新闻与「学习强国」专题", "武汉 · 校园官方媒体"], "details": ["参与展览策展与统筹规划，对接艺术家、企业家及高校代表；统筹开幕流程与现场环节衔接，并担任开幕主持，串联策展主题与作品线索，向跨领域观众传递版画艺术语汇。", "参与活动整体策划与统筹协调，衔接主办单位、演出团队与现场执行；担任全场主持，以政务活动的庄重基调把控节奏与串场，兼顾公共文化传播的亲和表达。<a class=\"detail-link\" href=\"https://mp.weixin.qq.com/s/GF86r1J4l22sTxgTpoNMqA\" target=\"_blank\" rel=\"noopener\">查看活动报道 ↗</a>", "独立操盘 2025 年秋季大型投资策略报告会：从零撰写策划案，定义流程、嘉宾动线与互动环节，配套应急预案；独立撰写主持稿与串场话术，引导 150 余位与会者聚焦核心信息，会议获 95% 参会者满意度。", "调研 COLMO 全品类高端家电，针对高净值客群设计差异化讲解逻辑与场景化演示；依据直播实时数据迭代选品、互动与讲解，推动单月 GMV 突破 50 万港元，单场转化率提升 15%–20%，并沉淀标准化讲解 SOP。", "为 4–12 岁学员设计阶梯式课程，累计授课 200+ 课时，家长满意度 95% 以上。", "为湖北电视台及商业合作方完成宣传片出镜与商业口播，优化表达与镜头呈现，带动合作项目传播效果提升 30%。", "以实习记者、新闻配音员身份出镜报道《清新醒狮少年｜广东省龙狮锦标赛获得好成绩》，承担现场采访、出镜播报与新闻配音；参与广东「学习强国」平台「社会治理｜清远清新」专题《警企联动赋能反诈宣传 守护群众「钱袋子」》录制，负责专题配音与素材整理。熟悉文化体育与基层治理题材的新闻表达，能完成出镜、配音与团队协作。", "运营校园官方新媒体账号，结合热点策划选题，推动内容点击率提升 35%；48 小时内响应热搜产出内容，单篇转发破 5,000+。"]}, "cap": ["我如何\n创造价值。", "从洞察到表达，再从表达回到数据。", ["艺术科技", "商业运营", "媒体传播", "语言与工具"], ["数字策展 · 互动媒体 · 文化创新\nNFT 与数字艺术 · 艺术市场分析", "电商运营 · 品牌叙事 · 内容商业化\n数据驱动策略 · 用户增长", "直播带货 · 出镜主持 · 配音旁白\n脚本撰写 · 视频制作 · 多平台运营", "粤语（母语） · 普通话（一级乙等）\n英语（IELTS 6.0） · Premiere · AU · Canva · Figma · Photopea"]], "edu": ["艺术科技与商业硕士", "香港岭南大学 · 2026.09 — 2027.11（预计）", "艺术金融与科技、互动艺术与科技、文化市场营销、数字策展、创意经济", "播音与主持艺术学士", "武汉传媒学院 · 2021.09 — 2025.06", "GPA 3.8 / 4.0 · 专业前 5% · 每学年校级奖学金"], "contact": ["让下一段经历\n从一句你好开始。", "复制邮箱 ↗", "回到顶部 ↑"]},
  en: {"nav": ["Profile", "Experience", "Capabilities"], "button": "Download CV ↗", "hero": ["Turning complex ideas into", "stories worth seeing.", "Bridging art spaces\nand business worlds", "Arts Tech × Business × Media", "Scroll to explore　↓"], "profile": ["Cross-disciplinary\ncommunicator.", "Currently pursuing an MSc in Arts Technology and Business at Lingnan University; BA in Broadcasting and Hosting Arts from Wuhan University of Communication (GPA 3.8/4.0, top 5%).", "End-to-end experience in cultural and arts events: planned and hosted an investment strategy conference co-hosted by three financial institutions with 150+ guests, writing the proposal, script and contingency plan from scratch; also coordinated and hosted printmaking exhibition openings and government cultural events in Hong Kong and the mainland.", ["Monthly livestream GMV / HKD", "Event attendee satisfaction", "Public-speaking teaching hours", "Content click-through improvement"], "Familiar with digital curation, art market analysis and cultural-industry operations; presents in Cantonese, Mandarin and English, and turns content into measurable commercial and communication results."], "exp": {"tabs": ["All", "Work", "Projects"], "roles": ["Arts Exhibition Coordination / Opening Host", "Government Cultural Event Planning / Host", "Event Operations / PR Host", "E-commerce Operations / Livestream Host", "Public Speaking Tutor", "Event Hosting / Commercial Voiceover / On-Camera", "On-Camera Reporter / News Voiceover", "Deputy Head, Video Production"], "places": ["Hong Kong · Exhibition coordination and opening hosting", "Qingyuan, Guangdong · Public cultural event", "Qingyuan · Autumn Investment Strategy Conference (co-hosted with E Fund and China Life P&C)", "Wuhan · Premium home appliances", "Qingyuan, Guangdong · Ages 4–12", "Wuhan / Guangzhou · Hubei TV, Optics Valley Pan Yue City and more", "Qingyuan, Guangdong · TV news and Study Xi feature", "Wuhan · Campus media"], "details": ["Coordinated the exhibition with artists, entrepreneurs and university representatives; managed the opening flow and hosted the opening, linking curatorial themes with the works for cross-disciplinary audiences.", "Planned and coordinated the event across the government host, performers and on-site teams; hosted the full programme with a formal tone suited to a government cultural event while keeping the delivery approachable.<a class=\"detail-link\" href=\"https://mp.weixin.qq.com/s/GF86r1J4l22sTxgTpoNMqA\" target=\"_blank\" rel=\"noopener\">View event coverage ↗</a>", "Led the 2025 Autumn Investment Strategy Conference end to end: wrote the proposal, flow, guest journey and contingency plan from scratch; wrote the full script and hosted 150+ guests, achieving 95% attendee satisfaction.", "Researched COLMO's premium appliance range and built differentiated, scenario-based narratives for high-net-worth audiences; iterated selection and scripting from live data, driving monthly GMV above HK$500K and lifting per-session conversion by 15%–20% with a standardised SOP.", "Designed a progressive curriculum for learners aged 4–12; delivered 200+ lessons with parent satisfaction above 95%.", "Delivered promotional films and commercial voiceovers for Hubei TV and brand partners, improving on-camera delivery and lifting campaign reach by 30%.", "Reported on the Guangdong Dragon and Lion Championship as an on-camera reporter and news voiceover, handling interviews, stand-ups and voiceover; contributed to the Study Xi feature on police-enterprise anti-fraud collaboration, producing the voiceover and organising footage. Experienced in cultural, sports and grassroots-governance storytelling.", "Ran the official campus media account; planned topical content that lifted click-through by 35% and produced rapid-response pieces within 48 hours, with single posts shared 5,000+ times."]}, "cap": ["How I\ncreate value.", "From insight to expression, then back to data.", ["Arts Technology", "Business & Marketing", "Media & Communication", "Languages & Tools"], ["Digital curation · Interactive media · Cultural innovation\nNFT & digital art · Art market analysis", "E-commerce operations · Brand storytelling · Content commercialization\nData-driven strategy · User growth", "Live broadcasting · On-camera hosting · Voiceover\nScriptwriting · Video production · Multi-platform content", "Cantonese (native) · Mandarin (Level 1-B)\nEnglish (IELTS 6.0) · Premiere · AU · Canva · Figma · Photopea"]], "edu": ["MSc in Arts Technology and Business", "Lingnan University · 2026.09 — 2027.11 (Expected)", "Art finance and technology, interactive arts and technology, cultural marketing, digital curation, creative economy", "BA in Broadcasting and Hosting Arts", "Wuhan University of Communication · 2021.09 — 2025.06", "GPA 3.8/4.0 · Top 5% · Annual university scholarship"], "contact": ["Let the next chapter\nstart with a hello.", "Copy email ↗", "Back to top ↑"]}
};
function setText(selector, text) { const node = document.querySelector(selector); if (node) node.textContent = text; }
data.zh.nav = ['简介', '经历', '作品集', '能力']; data.en.nav = ['Profile', 'Experience', 'Portfolio', 'Capabilities'];
data.zh.button = '打印 / 保存 CV ↗'; data.en.button = 'Print / Save CV ↗';
data.zh.contact[1] = '↗'; data.en.contact[1] = '↗';
setText('#print', data.zh.button);
const portfolioIndex = document.querySelector('.portfolio .index');
if (portfolioIndex?.firstChild) portfolioIndex.firstChild.textContent = '06 ';
const portfolioData = [
  { type: 'commercial', year: '2022 — 2026', color: 'ink', zh: { tag: '商业｜政府｜艺术策展', title: '活动主持', summary: '独立统筹各种大型主持活动，覆盖政府、企业、商业与艺术策展现场。', metric: '全案', metricLabel: '策划 · 文稿 · 控场', detail: '可独立完成全案策划、文稿撰写与现场控场，擅长多方协调与临场应变，以专业表达输出价值，提升品牌影响力。' }, en: { tag: 'COMMERCIAL | GOVERNMENT | ARTS', title: 'Event Hosting & MC', summary: 'Independently coordinating large-scale events across government, business, commercial, and arts contexts.', metric: '360°', metricLabel: 'planning to stage', detail: 'Handling end-to-end planning, scripts, stakeholder coordination, and live-room control with agility and professional value that strengthens brand impact.' }, href: 'research.html' },
  { type: 'commercial', year: '2025', color: 'coral', zh: { tag: '商业运营', title: 'COLMO 高端家电直播增长', summary: '把复杂产品参数转化为高净值客群听得懂、愿意行动的购买叙事。', metric: 'HK$500K+', metricLabel: '单月 GMV', detail: '从客群洞察、脚本设计到直播复盘建立可复制的方法论，单场转化率提升 15%–20%。' }, en: { tag: 'COMMERCIAL', title: 'COLMO Livestream Growth', summary: 'Turning complex product specifications into a purchase narrative for high-value audiences.', metric: 'HK$500K+', metricLabel: 'monthly GMV', detail: 'Built a repeatable framework from audience insight and scripting to live-session reviews, lifting conversion by 15%–20%.' }, href: '电商research.html' },
  { type: 'media', year: '2024', color: 'lime', zh: { tag: '媒体传播', title: '华媒青年报 · 热点内容系统', summary: '用更快的响应与更清晰的视觉叙事，让校园媒体成为可持续的内容品牌。', metric: '35%', metricLabel: '点击率提升', detail: '负责选题、拍摄、剪辑与分发，48 小时内完成热点内容响应，单篇转发破 5000+。' }, en: { tag: 'MEDIA', title: 'Huamei Youth · Newsroom System', summary: 'Building a sustainable campus media brand through faster response and clearer visual storytelling.', metric: '35%', metricLabel: 'CTR improvement', detail: 'Led topics, production, editing, and distribution; delivered rapid-response stories within 48 hours with 5,000+ shares per post.' }, href: '华媒research.html' },
  { type: 'art-tech', year: '2026', color: 'ink', zh: { tag: '艺术科技', title: '数字策展与文化创新研究', summary: '在艺术、科技与商业之间搭建新的观看与参与方式。', metric: '03', metricLabel: '核心视角', detail: '围绕数字策展、互动艺术与文化市场营销展开研究，把抽象概念整理成可沟通、可执行的体验框架。' }, en: { tag: 'ARTS TECH', title: 'Digital Curation & Cultural Innovation', summary: 'Creating new ways to experience and participate across art, technology, and business.', metric: '03', metricLabel: 'core lenses', detail: 'Researching digital curation, interactive art, and cultural marketing, translating abstract ideas into communicable experience frameworks.' }, href: 'digital-curation.html' }
];
function renderPortfolio() {
  const grid = document.querySelector('#portfolio-grid');
  if (!grid) return;
  const filter = document.querySelector('.portfolio-tabs .active')?.dataset.workFilter || 'all';
  const locale = language === 'zh' ? 'zh' : 'en';
  grid.innerHTML = portfolioData.filter(item => filter === 'all' || item.type === filter).map((item, index) => { const content = item[locale]; return `<article class="portfolio-card portfolio-${item.color}" data-work-type="${item.type}" style="--delay:${index * 80}ms"><div class="portfolio-art"><span>${item.year}</span><b>${String(index + 1).padStart(2, '0')}</b><i></i></div><div class="portfolio-card-body"><div class="portfolio-meta"><label>${content.tag}</label><span>${item.type.replace('-', ' / ')}</span></div><h3>${content.title}</h3><p>${content.summary}</p>${item.href ? `<a class="portfolio-open" href="${item.href}">${language === 'zh' ? '进入研究页面' : 'Open research page'} ↗</a>` : ''}<div class="portfolio-result"><strong>${content.metric}</strong><span>${content.metricLabel}</span></div><details><summary>${language === 'zh' ? '查看项目说明' : 'View project note'} <span>↗</span></summary><p>${content.detail}</p></details></div></article>`; }).join('');
}
const englishAwards = ['Excellence Award, National College Student Advertising Art Competition (Maker Marketing Category)', '2nd Prize, China University Student Computer Design Competition (Central-South Region)', '2nd Prize, Lei Feng Cup Recitation Competition', '3rd Prize, Hubei Province Translation Competition', '3rd Prize, Hope Star English Talent Competition (City Speech)', '2nd Prize, FLTRP · Guocai Cup English Speaking Competition', '3rd Prize, FLTRP · Guocai Cup National Reading Competition', '1st Prize, Tell Hometown Stories in English Competition', '2nd Prize, Youth in Volunteer Stories Speech Competition', '2nd Prize, FLTRP · Guocai Cup National English Speech Competition'];
const chineseAwards = Array.from(document.querySelectorAll('.awards li')).map(node => node.lastChild.textContent);
function applyLanguage() {
  const t = data[language]; document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en'; document.title = language === 'zh' ? 'Kasey 梁幸琪 · Interactive CV' : 'Kasey Leung · Interactive CV';
  navigation?.setAttribute('aria-label', language === 'zh' ? '主要导航' : 'Main navigation');
  themeButton?.setAttribute('aria-label', language === 'zh' ? '切换明暗主题' : 'Toggle light and dark theme');
  languageButton.setAttribute('aria-label', language === 'zh' ? '切换英文' : 'Switch to Chinese');
  filterGroups.forEach(({ node, label }) => node.setAttribute('aria-label', label[language === 'zh' ? 0 : 1]));
  document.querySelectorAll('nav a').forEach((node, index) => node.textContent = t.nav[index]); setText('#print', t.button); document.querySelector('.lede').innerHTML = `${t.hero[0]}<br><strong>${t.hero[1]}</strong>`; setText('.visual-caption', t.hero[2]); setText('.meta span:nth-child(2)', t.hero[3]); setText('.scroll', t.hero[4]); setText('[data-i18n="proof-gmv"]', language === 'zh' ? '单月直播 GMV' : 'Monthly livestream GMV'); setText('[data-i18n="proof-conversion"]', language === 'zh' ? '单场转化率提升' : 'Per-session conversion lift'); setText('[data-i18n="proof-satisfaction"]', language === 'zh' ? '活动满意度' : 'Event satisfaction'); setText('[data-i18n="results-kicker"]', language === 'zh' ? 'EXPERIENCE / 经历' : 'EXPERIENCE / TIMELINE');
  document.querySelector('.profile h2').innerHTML = `${t.profile[0].replace('\n', '<br>')}`; setText('.profile-grid > div p:nth-child(1)', t.profile[1]); setText('.profile-grid > div p:nth-child(2)', t.profile[2]); setText('.profile-grid > div p:nth-child(3)', t.profile[4]); document.querySelectorAll('.stats span').forEach((node, index) => node.textContent = t.profile[3][index]);
  document.querySelectorAll('.experience .tabs button').forEach((node, index) => node.textContent = t.exp.tabs[index]); document.querySelectorAll('.portfolio-tabs button').forEach((node, index) => node.textContent = language === 'zh' ? ['全部', '商业', '媒体', '艺术科技'][index] : ['All', 'Commercial', 'Media', 'Arts Tech'][index]); setText('[data-i18n="portfolio-kicker"]', language === 'zh' ? 'PORTFOLIO / 作品集' : 'PORTFOLIO / SELECTED WORK'); document.querySelectorAll('.timeline article').forEach((article, index) => { setText(`.timeline article:nth-child(${index + 1}) label`, t.exp.roles[index]); setText(`.timeline article:nth-child(${index + 1}) .muted`, t.exp.places[index]); if (article.dataset.static) return; const detailNode = document.querySelector(`.timeline article:nth-child(${index + 1}) .detail`); if (detailNode) detailNode.innerHTML = t.exp.details[index]; });
  const capTitle = t.cap[0].split('\n'); document.querySelector('.cap-grid h2').innerHTML = `${capTitle[0]}<br><em>${capTitle[1]}</em>`; setText('.cap-grid > div > p', t.cap[1]); document.querySelectorAll('.cap-list h3').forEach((node, index) => node.textContent = t.cap[2][index]); document.querySelectorAll('.cap-list p').forEach((node, index) => node.textContent = t.cap[3][index]);
  ['.edu-grid > div:first-child h3:nth-of-type(1)', '.edu-grid > div:first-child p:nth-of-type(1)', '.edu-grid > div:first-child small:nth-of-type(1)', '.edu-grid > div:first-child h3:nth-of-type(2)', '.edu-grid > div:first-child p:nth-of-type(2)', '.edu-grid > div:first-child small:nth-of-type(2)'].forEach((selector, index) => setText(selector, t.edu[index])); document.querySelectorAll('.awards li').forEach((node, index) => { node.lastChild.textContent = language === 'en' ? englishAwards[index] : chineseAwards[index]; }); const contactTitle = t.contact[0].split('\n'); document.querySelector('.contact h2').innerHTML = `${contactTitle[0]}<br><em>${contactTitle[1]}</em>`; setText('#copy span', t.contact[1]); setText('.contact footer a', t.contact[2]); languageButton.textContent = language === 'zh' ? 'EN' : '中';
}
languageButton.addEventListener('click', () => { language = language === 'zh' ? 'en' : 'zh'; applyLanguage(); renderPortfolio(); });
document.querySelectorAll('.portfolio-tabs button').forEach(tab => tab.addEventListener('click', () => { document.querySelectorAll('.portfolio-tabs button').forEach(item => { item.classList.remove('active'); item.setAttribute('aria-pressed', 'false'); }); tab.classList.add('active'); tab.setAttribute('aria-pressed', 'true'); renderPortfolio(); }));
renderPortfolio();
themeButton.addEventListener('click', () => { body.classList.toggle('dark'); themeButton.textContent = body.classList.contains('dark') ? '☼' : '◐'; }); document.querySelector('#print').addEventListener('click', () => window.print());
const toast = document.querySelector('.toast'); document.querySelector('#copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText('2578157551@qq.com'); } catch { const helper = document.createElement('textarea'); helper.value = '2578157551@qq.com'; helper.style.position = 'fixed'; helper.style.opacity = '0'; document.body.appendChild(helper); helper.select(); document.execCommand('copy'); helper.remove(); } toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 1800); });
document.querySelectorAll('.plus').forEach(button => { const article = button.closest('article'); const detail = article.querySelector('.detail'); detail.hidden = true; button.setAttribute('aria-expanded', 'false'); button.addEventListener('click', () => { const open = article.classList.toggle('open'); detail.hidden = !open; button.setAttribute('aria-expanded', open); button.setAttribute('aria-label', open ? '收起详情' : '展开详情'); button.textContent = open ? '−' : '+'; }); }); document.querySelectorAll('.experience .tabs button').forEach(tab => tab.addEventListener('click', () => { document.querySelectorAll('.experience .tabs button').forEach(item => { item.classList.remove('active'); item.setAttribute('aria-pressed', 'false'); }); tab.classList.add('active'); tab.setAttribute('aria-pressed', 'true'); const filter = tab.dataset.filter; document.querySelectorAll('.timeline article').forEach(item => item.classList.toggle('hidden', filter !== 'all' && item.dataset.type !== filter)); }));

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .14, rootMargin: '0px 0px -8% 0px' });
const observeRevealNodes = () => {
  document.querySelectorAll('.divider, .contact, .timeline article, .cap-list > div, .portfolio-card, .edu-grid > div').forEach((node) => {
    if (!node.dataset.revealBound) {
      node.dataset.revealBound = 'true';
      revealObserver.observe(node);
    }
  });
};
observeRevealNodes();
const portfolioObserver = new MutationObserver(observeRevealNodes);
const portfolioGrid = document.querySelector('#portfolio-grid');
if (portfolioGrid) portfolioObserver.observe(portfolioGrid, { childList: true });

const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
progressBar.setAttribute('aria-hidden', 'true');
document.body.append(progressBar);
const updateScrollState = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  progressBar.style.setProperty('--scroll-progress', `${progress * 100}%`);
  document.querySelector('header')?.classList.toggle('is-scrolled', window.scrollY > 24);
};
window.addEventListener('scroll', updateScrollState, { passive: true });
updateScrollState();

const sectionLinks = [...document.querySelectorAll('nav a')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    sectionLinks.forEach((link) => link.classList.toggle('is-current', link.hash === `#${entry.target.id}`));
  });
}, { rootMargin: '-42% 0px -48% 0px', threshold: 0 });
document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));

const visual = document.querySelector('.visual');
if (visual && !motionPreference.matches && window.matchMedia('(pointer: fine)').matches) {
  visual.addEventListener('pointermove', (event) => {
    const bounds = visual.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - .5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - .5) * 2;
    visual.style.setProperty('--visual-x', `${x * 10}px`);
    visual.style.setProperty('--visual-y', `${y * 10}px`);
    if (modelViewer?.loaded) {
      modelViewer.removeAttribute('auto-rotate');
      const yaw = x * 14;
      const pitch = 75 - y * 10;
      modelViewer.cameraOrbit = `${yaw.toFixed(2)}deg ${pitch.toFixed(2)}deg auto`;
    }
  }, { passive: true });
  visual.addEventListener('pointerleave', () => {
    visual.style.setProperty('--visual-x', '0px');
    visual.style.setProperty('--visual-y', '0px');
    if (modelViewer?.loaded) {
      modelViewer.cameraOrbit = '0deg 75deg auto';
      if (!modelMotion.matches) modelViewer.setAttribute('auto-rotate', '');
    }
  }, { passive: true });
}

const capabilityFeature = document.querySelector('.cap-feature');
const capabilityModel = capabilityFeature?.querySelector('model-viewer');
if (capabilityFeature && capabilityModel && !motionPreference.matches && window.matchMedia('(pointer: fine)').matches) {
  capabilityFeature.addEventListener('pointermove', (event) => {
    const bounds = capabilityFeature.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - .5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - .5) * 2;
    capabilityModel.style.setProperty('--cap-model-x', `${x * 12}px`);
    capabilityModel.style.setProperty('--cap-model-y', `${y * 12}px`);
    if (capabilityModel.loaded) {
      capabilityModel.removeAttribute('auto-rotate');
      capabilityModel.cameraOrbit = `${(x * 18).toFixed(2)}deg ${(75 - y * 12).toFixed(2)}deg auto`;
    }
  }, { passive: true });
  capabilityFeature.addEventListener('pointerleave', () => {
    capabilityModel.style.setProperty('--cap-model-x', '0px');
    capabilityModel.style.setProperty('--cap-model-y', '0px');
    if (capabilityModel.loaded) {
      capabilityModel.cameraOrbit = '0deg 75deg auto';
      if (!modelMotion.matches) capabilityModel.setAttribute('auto-rotate', '');
    }
  }, { passive: true });
}

const animateMetrics = (node) => {
  if (node.dataset.metricAnimated) return;
  node.dataset.metricAnimated = 'true';
  node.classList.add('metric-active');
};
const metricObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateMetrics(entry.target);
      metricObserver.unobserve(entry.target);
    }
  });
}, { threshold: .45 });
document.querySelectorAll('.stats > div, .hero-proof > div').forEach((metric) => metricObserver.observe(metric));

requestAnimationFrame(() => document.body.classList.add('page-ready'));


/* ---------- 2026 refresh: film, reveal, micro-interactions ---------- */
(function () {
  const revealables = [document.querySelector('.film'), document.querySelector('.cred')].filter(Boolean);
  const show = (el) => el.classList.add('is-visible');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        show(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealables.forEach((el) => io.observe(el));
  } else {
    revealables.forEach(show);
  }

  document.querySelectorAll('.plus').forEach((button) => {
    button.addEventListener('click', () => {
      const article = button.closest('article');
      requestAnimationFrame(() => article?.classList.toggle('is-open', button.getAttribute('aria-expanded') === 'true'));
    });
  });

  const video = document.getElementById('intro-video');
  const frame = video?.closest('.film-frame');
  if (!video || !frame) return;
  const playButton = frame.querySelector('.film-play');
  const sync = () => frame.classList.toggle('is-playing', !video.paused);

  const toggle = () => {
    if (video.paused) {
      const played = video.play();
      if (played && typeof played.catch === 'function') played.catch(() => {});
    } else {
      video.pause();
    }
  };

  playButton?.addEventListener('click', (event) => { event.stopPropagation(); toggle(); });
  video.addEventListener('click', toggle);
  video.addEventListener('play', sync);
  video.addEventListener('pause', sync);
  video.addEventListener('ended', () => { sync(); video.currentTime = 0; });

  if ('IntersectionObserver' in window) {
    const vio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (!entry.isIntersecting && !video.paused) video.pause(); });
    }, { threshold: 0.3 });
    vio.observe(video);
  }

  const navLinks = [...document.querySelectorAll('nav a')];
  const sections = navLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const navIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => link.classList.toggle('is-current', link.getAttribute('href') === '#' + entry.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((section) => navIO.observe(section));
  }
})();



/* hero model: graceful fallback when the GLB is unavailable */
(function () {
  const viewer = document.querySelector('.hero-model-placeholder model-viewer');
  const wrap = viewer?.closest('.hero-model-placeholder');
  if (!viewer || !wrap) return;
  let loaded = false;
  const markReady = () => {
    loaded = true;
    wrap.classList.remove('model-failed');
    wrap.classList.add('model-ready');
  };
  var heroTimer;
  var heroFailed = function () { if (!viewer.loaded) wrap.classList.add('model-failed'); };
  viewer.addEventListener('load', markReady);
  viewer.addEventListener('error', heroFailed);
  viewer.addEventListener('loadstart', function () {
    clearTimeout(heroTimer);
    heroTimer = setTimeout(heroFailed, 12000);
  });
})();


/* ---------- V3: playful glass interactions ---------- */
(function () {
  var toast = document.querySelector('.toast');
  var toastTimer;
  function say(message, ms) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, ms || 2200);
  }

  var bar = document.createElement('div');
  bar.className = 'read-progress';
  document.body.appendChild(bar);
  function progress() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    var p = max > 0 ? Math.min(1, doc.scrollTop / max) : 0;
    bar.style.transform = 'scaleX(' + p + ')';
  }
  window.addEventListener('scroll', progress, { passive: true });
  window.addEventListener('resize', progress);
  progress();

  document.querySelectorAll('.hero-cta .chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      var label = chip.textContent;
      say(label.indexOf('15') > -1 ? '好嘞，先看 15 秒 👀' : '走，带你逛逛 ✨', 1500);
    });
  });

  var fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (fine.matches) {
    document.querySelectorAll('.portfolio-card').forEach(function (card) {
      card.addEventListener('pointermove', function (event) {
        var rect = card.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = 'translateY(-6px) rotate(-.3deg) rotateX(' + (-y * 4).toFixed(2) + 'deg) rotateY(' + (x * 5).toFixed(2) + 'deg)';
      });
      card.addEventListener('pointerleave', function () { card.style.transform = ''; });
    });
  }

  var copy = document.querySelector('#copy');
  if (copy) {
    copy.addEventListener('click', function () {
      say('已复制，期待你的消息 ✨', 2400);
      var rect = copy.getBoundingClientRect();
      var colors = ['#b4653f', '#ef7a4f', '#f6c453', '#7ec8a4', '#ffd8c2'];
      for (var i = 0; i < 18; i += 1) {
        var bit = document.createElement('i');
        bit.className = 'confetti';
        bit.style.left = (rect.left + rect.width / 2) + 'px';
        bit.style.top = (rect.top + rect.height / 2) + 'px';
        bit.style.background = colors[i % colors.length];
        document.body.appendChild(bit);
        var angle = Math.random() * Math.PI * 2;
        var distance = 60 + Math.random() * 120;
        var endX = Math.cos(angle) * distance;
        var endY = Math.sin(angle) * distance + 90;
        var anim = bit.animate([
          { transform: 'translate(-50%, -50%) scale(1) rotate(0deg)', opacity: 1 },
          { transform: 'translate(calc(-50% + ' + endX + 'px), calc(-50% + ' + endY + 'px)) scale(.4) rotate(' + Math.round(Math.random() * 360) + 'deg)', opacity: 0 }
        ], { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)' });
        anim.onfinish = function () { this.effect.target.remove(); };
      }
    });
  }

  if (!sessionStorage.getItem('kasey-hello')) {
    setTimeout(function () {
      say('嗨，我是 Kasey 👋 要不要先看 15 秒？', 3200);
      sessionStorage.setItem('kasey-hello', '1');
    }, 1100);
  }
})();



/* ---------- hero visual: 3D <-> portrait toggle ---------- */
(function () {
  var visual = document.querySelector('.visual');
  var badge = visual && visual.querySelector('.visual-badge');
  var placeholder = visual && visual.querySelector('.hero-model-placeholder');
  if (!visual || !badge || !placeholder) return;
  var label = badge.querySelector('.visual-badge-text');
  var toast = document.querySelector('.toast');
  var hintTimer;
  var portrait = false;
  var busy = false;

  function hint(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }

  badge.addEventListener('click', function () {
    if (busy) return;
    if (placeholder.classList.contains('model-failed')) {
      if (portrait) {
        portrait = false;
        visual.classList.remove('show-portrait');
        badge.setAttribute('aria-pressed', 'false');
        if (label) label.textContent = 'OPEN TO WORK';
      }
      hint('3D 模型需要在本地服务器下预览');
      return;
    }
    busy = true;
    visual.classList.add('is-flipping');
    setTimeout(function () {
      portrait = !portrait;
      visual.classList.toggle('show-portrait', portrait);
      badge.setAttribute('aria-pressed', String(portrait));
      if (label) label.textContent = portrait ? 'BACK TO 3D' : 'OPEN TO WORK';
      badge.title = portrait ? '回到 3D 模型' : '点击查看主持现场';
      setTimeout(function () {
        visual.classList.remove('is-flipping');
        setTimeout(function () { busy = false; }, 380);
      }, 30);
    }, 170);
  });
})();



/* ---------- file:// hint: 3D needs a local server ---------- */
(function () {
  if (location.protocol !== 'file:') return;
  var visual = document.querySelector('.visual');
  if (!visual || visual.querySelector('.file-hint')) return;
  var hint = document.createElement('p');
  hint.className = 'file-hint';
  hint.innerHTML = '3D 需本地服务器预览 · 双击 <code>serve.command</code>';
  visual.appendChild(hint);
})();



/* ---------- capability model: graceful fallback ---------- */
(function () {
  document.querySelectorAll('.cap-feature model-viewer').forEach(function (viewer) {
    var figure = viewer.closest('.cap-feature');
    if (!figure) return;
    var ready = function () {
      figure.classList.remove('model-failed');
      figure.classList.add('is-loaded');
    };
    var capTimer;
    var capFailed = function () { if (!viewer.loaded) figure.classList.add('model-failed'); };
    viewer.addEventListener('load', ready);
    viewer.addEventListener('error', capFailed);
    viewer.addEventListener('loadstart', function () {
      clearTimeout(capTimer);
      capTimer = setTimeout(capFailed, 15000);
    });
  });
})();
