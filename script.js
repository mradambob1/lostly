/* Lostly: client-side university Lost & Found demo. Data lives in localStorage. */
'use strict';

const KEY = 'lostly.items.v1', LANG_KEY = 'lostly.lang', ADMIN_KEY = 'lostly.admin';
const ADMIN = { user: 'admin', pass: 'lostly2026' }; // demonstration only, visible to anyone

const CATS = {
  electronics: ['📱', 'Electronics', '电子产品'],
  bags:        ['🎒', 'Bags and wallets', '包袋与钱包'],
  keys:        ['🔑', 'Keys and ID cards', '钥匙与证件'],
  clothing:    ['🧣', 'Clothing and accessories', '服装与配饰'],
  books:       ['📚', 'Books and stationery', '书籍与文具'],
  jewelry:     ['⌚', 'Jewelry and watches', '首饰与手表'],
  other:       ['📦', 'Other', '其他']
};

// key: [English, Chinese]
const T = {
  navBrowse:['Browse','浏览'], navReport:['Report','发布'], navCompleted:['Completed','已完成'], navAdmin:['Admin','管理'],
  heroPill:['Built for university students across China','为全国高校学生打造'],
  hero1:['Lost something on campus?',"校园里丢了东西？"], hero2:["Let's bring it home.",'我们帮你找回来。'],
  heroSub:['Report lost or found belongings in under a minute and help fellow students reconnect with what matters to them.','一分钟发布失物或招领信息，帮助同学与他们珍视的物品重聚。'],
  searchPh:['Search by item name…','按物品名称搜索…'], searchBtn:['Search','搜索'],
  reportLost:['Report Lost','我丢了东西'], reportFound:['Report Found','我捡到东西'],
  statLost:['Active lost','寻物中'], statFound:['Active found','待认领'], statDone:['Completed','已完成'],
  recent:['Recently reported items','最近发布'], all:['All','全部'], lost:['Lost','寻物'], found:['Found','招领'],
  allCats:['All categories','全部分类'],
  empty:['No listings match your search or filters.','没有符合搜索或筛选条件的信息。'],
  emptyDone:['No completed reports yet.','暂无已完成的记录。'],
  emptyAdmin:['Nothing to show here.','这里暂无内容。'],
  formTitle:['Report an item','发布物品信息'], formSub:['Clear details and a photo make a match much more likely.','详细描述和照片能大大提高找回的几率。'],
  fStatus:['Lost or found?','丢失还是拾获？'], iLost:['I lost this','我丢失了'], iFound:['I found this','我捡到了'],
  fName:['Item name *','物品名称 *'], fCategory:['Category *','分类 *'], fDesc:['Description *','详细描述 *'],
  fUni:['University name *','大学名称 *'], fCampus:['Campus *','校区 *'], fLocation:['Specific location *','具体地点 *'], fDate:['Date *','日期 *'],
  phUni:['e.g. Zhejiang University','例如：浙江大学'], phCampus:['e.g. Zijingang','例如：紫金港校区'], phLocation:['Library, dormitory, cafeteria, classroom…','图书馆、宿舍、食堂、教室…'],
  fPhoto:['Photo (optional)','照片（选填）'], photoHint:['📷 Click to choose a photo','📷 点击选择照片'], removePhoto:['Remove photo','移除照片'],
  fContactType:['Contact preference','首选联系方式'], phone:['Phone','电话'], wechat:['WeChat ID','微信号'], email:['Email','邮箱'],
  fContact:['Contact information *','联系信息 *'], fReporter:['Your name (optional)','你的姓名（选填）'], fShowName:['Display my name publicly','公开显示我的姓名'],
  privacy:['Demo version: everything is stored in this browser only. Please do not enter full ID numbers or other sensitive data.','演示版本：所有数据仅保存在此浏览器中。请勿填写完整证件号码等敏感信息。'],
  cancel:['Cancel','取消'], submit:['Publish report','发布'],
  completedTitle:['Completed reports','已完成的记录'], completedSub:['Listings that were found, returned or resolved.','已找到、已归还或已解决的信息。'],
  category:['Category','分类'], university:['University','大学'], campus:['Campus','校区'], location:['Location','地点'], date:['Date','日期'], reporter:['Reported by','发布者'],
  anonymous:['Anonymous student','匿名同学'],
  markAs:['Mark this listing as:','将此信息标记为：'], sFound:['Found','已找到'], sReturned:['Returned','已归还'], sResolved:['Resolved','已解决'],
  flag:['Report this listing','举报此信息'], flagged:['Already reported for review','已举报，等待审核'],
  flagPrompt:['Why should an admin review this listing?','请说明需要管理员审核的原因：'],
  adminTitle:['Admin panel','管理面板'],
  adminWarn:['⚠️ Demonstration only. This login is checked in client-side JavaScript and provides no real security. It must not be used as production authentication.','⚠️ 仅供演示。此登录仅在浏览器端 JavaScript 中校验，不提供任何真实安全保护，不可用于生产环境。'],
  username:['Username','用户名'], password:['Password','密码'], login:['Sign in','登录'], logout:['Sign out','退出'],
  tabAll:['All listings','全部信息'], tabActive:['Active','进行中'], tabDone:['Completed','已完成'], tabFlagged:['Needs review','待审核'],
  view:['View','查看'], resolve:['Mark resolved','标记为已解决'], reopen:['Reopen','重新开放'], dismiss:['Dismiss report','驳回举报'], del:['Delete','删除'],
  confirmDel:['Permanently delete this listing?','确定永久删除这条信息？'],
  mSaved:['Your report has been published.','你的信息已发布。'], mResolved:['Listing moved to Completed.','信息已移至“已完成”。'],
  mReopened:['Listing reopened.','信息已重新开放。'], mDeleted:['Listing deleted.','信息已删除。'], mFlagged:['Thanks. An admin can now review it.','感谢反馈，管理员可以审核此信息了。'],
  mDismissed:['Report dismissed.','举报已驳回。'], mBadLogin:['Incorrect username or password.','用户名或密码错误。'],
  mStorage:['Could not save: browser storage is full or unavailable. Try a smaller photo.','保存失败：浏览器存储空间已满或不可用。请尝试更小的照片。'],
  mBadImage:['That file could not be read as an image. Try a JPG or PNG.','无法读取该图片，请使用 JPG 或 PNG。'],
  mRequired:['Please fill in all required fields.','请填写所有必填项。'],
  footer1:['Lostly · University Lost & Found Platform · Web Development Final Project, 2026','Lostly · 高校失物招领平台 · Web 开发期末项目，2026'],
  footer2:['Demonstration version built with HTML, CSS and JavaScript. Data is stored locally in your browser.','演示版本，使用 HTML、CSS 与 JavaScript 构建。数据仅保存在本地浏览器中。']
};

function daysAgo(n) {
  const d = new Date(Date.now() - n * 864e5);
  return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
}
function samples() {
  const s = (id, type, category, n, name, desc, uni, campus, loc, contactType, contact, reporter, status) =>
    ({ id, type, category, date: daysAgo(n), createdAt: Date.now() - n * 864e5, name, description: desc,
       university: uni, campus, location: loc, contactType, contact, reporter, showName: !!reporter,
       photo: null, status: status || 'active', flag: null });
  return [
    s('s1','lost','electronics',1,['AirPods Pro in a blue case','蓝色保护套 AirPods Pro'],['White AirPods Pro in a navy silicone case with a small panda keychain.','白色 AirPods Pro，深蓝色硅胶套，挂有熊猫小挂件。'],['Tsinghua University','清华大学'],['Main Campus','校本部'],['North Library, 3rd floor','北馆三楼'],'wechat','demo_lixin',['Li Xin','李欣']),
    s('s2','found','keys',2,['Student campus card','学生校园卡'],['Campus card found near the card reader. Tell me the name on it to claim.','在刷卡机旁捡到一张校园卡，说出卡上姓名即可认领。'],['Fudan University','复旦大学'],['Handan','邯郸校区'],['Danyuan Cafeteria','旦苑食堂'],'email','demo.finder@example.com',null),
    s('s3','lost','bags',3,['Black canvas backpack','黑色帆布双肩包'],['Contains lecture notes, a grey pencil case and a water bottle. Orange zipper pull.','内有课堂笔记、灰色笔袋和水杯，拉链头为橙色。'],['Zhejiang University','浙江大学'],['Zijingang','紫金港校区'],['East Teaching Building, Room 204','东教学楼 204 教室'],'phone','000-0000-0001',['Chen Wei','陈伟']),
    s('s4','found','books',4,['Calculus textbook','《高等数学》教材'],['Advanced Mathematics, volume 2, with handwritten notes in the margins.','《高等数学》下册，页边有手写笔记。'],['Nanjing University','南京大学'],['Xianlin','仙林校区'],['Du Xia Library','杜厦图书馆'],'wechat','demo_wangyu',['Wang Yu','王雨']),
    s('s5','found','clothing',5,['Grey wool scarf','灰色羊毛围巾'],['Soft grey scarf left on a bench by the entrance.','遗落在入口长椅上的灰色软围巾。'],['Peking University','北京大学'],['Yanyuan','燕园校区'],['Dormitory 31 lobby','31 号宿舍楼大厅'],'email','demo.zhang@example.com',['Zhang Min','张敏']),
    s('s6','lost','jewelry',6,['Silver wristwatch','银色手表'],['Silver watch with a brown leather strap. A gift from my grandfather.','银色表盘、棕色皮表带，是爷爷送我的礼物。'],['Shanghai Jiao Tong University','上海交通大学'],['Minhang','闵行校区'],['Gymnasium changing room','体育馆更衣室'],'phone','000-0000-0002',null),
    s('s7','found','other',9,['Blue folding umbrella','蓝色折叠雨伞'],['Returned to its owner two days after posting.','发布两天后已归还失主。'],['Wuhan University','武汉大学'],['Main Campus','文理学部'],['Classroom 3-101','三区 101 教室'],'wechat','demo_liu',['Liu Yang','刘洋'],'returned')
  ];
}

const $ = s => document.querySelector(s);
let lang = 'en', items = [], filter = { q: '', type: 'all', cat: 'all' }, adminTab = 'all', photoData = null, openId = null;
const read = (store, k) => { try { return store.getItem(k); } catch { return null; } };
const write = (store, k, v) => { try { store.setItem(k, v); } catch {} };
let isAdmin = read(sessionStorage, ADMIN_KEY) === '1';

const t = k => T[k][lang === 'zh' ? 1 : 0];
const loc = v => Array.isArray(v) ? v[lang === 'zh' ? 1 : 0] : (v || ''); // samples are bilingual
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cat = k => CATS[k] || CATS.other;
const catName = k => cat(k)[lang === 'zh' ? 2 : 1];
const statusLabel = s => t({found:'sFound', returned:'sReturned', resolved:'sResolved'}[s] || 'sResolved');

function load() {
  const raw = read(localStorage, KEY);
  if (raw !== null) {
    try { const v = JSON.parse(raw); if (Array.isArray(v)) return v; } catch {}
  }
  const seed = samples();
  write(localStorage, KEY, JSON.stringify(seed));
  return seed;
}
// Persist first; only update in-memory state if the write succeeded.
function save(next) {
  try { localStorage.setItem(KEY, JSON.stringify(next)); items = next; return true; }
  catch { toast(t('mStorage')); return false; }
}
const patch = (id, changes) => save(items.map(i => i.id === id ? { ...i, ...changes } : i));

let toastTimer;
function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

const thumb = i => i.photo && /^data:image\/jpeg;base64,/.test(i.photo)
  ? `<img src="${esc(i.photo)}" alt="">` : cat(i.category)[0];

function cardHTML(i) {
  const done = i.status !== 'active';
  return `<button class="item" data-open="${esc(i.id)}">
    <div class="thumb"><span class="badge ${done ? 'done' : i.type === 'found' ? 'found' : ''}">${done ? statusLabel(i.status) : t(i.type)}</span>${thumb(i)}</div>
    <div class="body"><span class="cat">${esc(catName(i.category))}</span>
      <h3>${esc(loc(i.name))}</h3><p>${esc(loc(i.description))}</p>
      <div class="meta">🎓 ${esc(loc(i.university))}</div>
      <div class="meta">📍 ${esc(loc(i.campus))} · ${esc(loc(i.location))}</div>
      <div class="meta">🗓 ${esc(i.date)}</div></div></button>`;
}

function render() {
  const active = items.filter(i => i.status === 'active');
  const done = items.filter(i => i.status !== 'active');
  $('#statLost').textContent = active.filter(i => i.type === 'lost').length;
  $('#statFound').textContent = active.filter(i => i.type === 'found').length;
  $('#statDone').textContent = done.length;

  $('#chips').innerHTML = [['all', t('allCats')], ...Object.keys(CATS).map(k => [k, cat(k)[0] + ' ' + catName(k)])]
    .map(([k, l]) => `<button class="chip ${filter.cat === k ? 'on' : ''}" data-cat="${k}">${esc(l)}</button>`).join('');

  const q = filter.q.trim().toLowerCase();
  const shown = active
    .filter(i => (filter.type === 'all' || i.type === filter.type)
      && (filter.cat === 'all' || i.category === filter.cat)
      && (!q || [].concat(i.name).some(n => n.toLowerCase().includes(q))))
    .sort((a, b) => b.createdAt - a.createdAt);
  $('#grid').innerHTML = shown.map(cardHTML).join('') || `<div class="empty">${t('empty')}</div>`;
  $('#doneGrid').innerHTML = done.map(cardHTML).join('') || `<div class="empty">${t('emptyDone')}</div>`;

  $('#login').hidden = isAdmin;
  $('#dash').hidden = !isAdmin;
  const list = items.filter(i => adminTab === 'all' || (adminTab === 'active' && i.status === 'active')
    || (adminTab === 'done' && i.status !== 'active') || (adminTab === 'flagged' && i.flag));
  $('#adminList').innerHTML = !isAdmin ? '' : list.map(i => `<div class="arow" data-id="${esc(i.id)}">
    <div class="thumb">${thumb(i)}</div>
    <div class="t"><b>${esc(loc(i.name))}</b>${t(i.type)} · ${esc(catName(i.category))} · ${esc(loc(i.university))} · ${esc(i.date)}${i.status !== 'active' ? ' · ' + statusLabel(i.status) : ''}${i.flag ? '<br>🚩 ' + esc(i.flag) : ''}</div>
    <button class="btn ghost" data-act="view">${t('view')}</button>
    ${i.status === 'active' ? `<button class="btn navy" data-act="resolve">${t('resolve')}</button>` : `<button class="btn ghost" data-act="reopen">${t('reopen')}</button>`}
    ${i.flag ? `<button class="btn ghost" data-act="dismiss">${t('dismiss')}</button>` : ''}
    <button class="btn danger" data-act="del">${t('del')}</button></div>`).join('') || `<div class="empty">${t('emptyAdmin')}</div>`;

  if (openId) renderModal();
}

function renderModal() {
  const i = items.find(x => x.id === openId);
  if (!i) { $('#modal').close(); return; }
  const done = i.status !== 'active';
  const who = i.showName && i.reporter && loc(i.reporter) ? loc(i.reporter) : t('anonymous');
  $('#modalBody').innerHTML = `<div class="detail"><button class="close" data-close aria-label="Close">×</button>
    <div class="thumb">${thumb(i)}</div>
    <div class="dbody"><span class="cat">${done ? statusLabel(i.status) : t(i.type)}</span>
      <h3>${esc(loc(i.name))}</h3><div class="desc">${esc(loc(i.description))}</div>
      <dl class="info">
        <dt>${t('category')}</dt><dd>${esc(catName(i.category))}</dd>
        <dt>${t('university')}</dt><dd>${esc(loc(i.university))}</dd>
        <dt>${t('campus')}</dt><dd>${esc(loc(i.campus))}</dd>
        <dt>${t('location')}</dt><dd>${esc(loc(i.location))}</dd>
        <dt>${t('date')}</dt><dd>${esc(i.date)}</dd>
        <dt>${t('reporter')}</dt><dd>${esc(who)}</dd></dl>
      <div class="contact"><b>${t(['phone','wechat','email'].includes(i.contactType) ? i.contactType : 'phone')}</b><span>${esc(i.contact)}</span></div>
      ${done ? '' : `<div>${t('markAs')}</div><div class="row">
        <button class="btn navy" data-resolve="found">${t('sFound')}</button>
        <button class="btn navy" data-resolve="returned">${t('sReturned')}</button>
        <button class="btn navy" data-resolve="resolved">${t('sResolved')}</button></div>`}
      <div>${i.flag ? `<small class="muted">🚩 ${t('flagged')}</small>` : `<button class="btn danger" data-flag>🚩 ${t('flag')}</button>`}</div>
    </div></div>`;
}

function openModal(id) { openId = id; renderModal(); if (!$('#modal').open) $('#modal').showModal(); }

function applyLang() {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(e => e.textContent = t(e.dataset.i18n));
  document.querySelectorAll('[data-i18n-ph]').forEach(e => e.placeholder = t(e.dataset.i18nPh));
  $('#langBtn').textContent = lang === 'zh' ? '🌐 English' : '🌐 中文';
  const sel = $('#catSelect'), cur = sel.value;
  sel.innerHTML = Object.keys(CATS).map(k => `<option value="${k}">${esc(catName(k))}</option>`).join('');
  if (cur) sel.value = cur;
  if (photoData) $('#dropText').textContent = '';
  render();
}

function route() {
  const [page, arg] = location.hash.slice(1).split('/');
  const view = ['home','report','completed','admin'].includes(page) ? page : 'home';
  document.querySelectorAll('.view').forEach(v => v.hidden = v.id !== 'view-' + view);
  document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === view));
  if (view === 'report' && (arg === 'lost' || arg === 'found')) $('#form').elements.type.value = arg;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// Downscale and re-encode as JPEG so photos fit within localStorage limits (~5 MB).
function compress(file, max = 800, quality = .72) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      const g = c.getContext('2d');
      g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); resolve(c.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('bad image')); };
    img.src = url;
  });
}

let photoJob = 0;
function setPhoto(data) {
  photoData = data;
  $('#preview').hidden = $('#removePhoto').hidden = !data;
  if (data) $('#preview').src = data; else { $('#preview').removeAttribute('src'); $('#photo').value = ''; }
  $('#dropText').textContent = data ? '' : t('photoHint');
}
$('#photo').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return;
  const job = ++photoJob;
  $('#submitBtn').disabled = true;
  try { const d = await compress(f); if (job === photoJob) setPhoto(d); }
  catch { if (job === photoJob) { setPhoto(null); toast(t('mBadImage')); } }
  if (job === photoJob) $('#submitBtn').disabled = false;
});
$('#removePhoto').onclick = () => setPhoto(null);

$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target.elements, v = k => f[k].value.trim();
  if (['name','description','university','campus','location','date','contact'].some(k => !v(k))) return toast(t('mRequired'));
  const item = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), createdAt: Date.now(),
    type: f.type.value, category: v('category'), name: v('name'), description: v('description'),
    university: v('university'), campus: v('campus'), location: v('location'), date: v('date'),
    contactType: v('contactType'), contact: v('contact'), reporter: v('reporter'), showName: f.showName.checked,
    photo: photoData, status: 'active', flag: null
  };
  if (!save([item, ...items])) return;
  e.target.reset(); f.date.value = daysAgo(0); setPhoto(null);
  filter = { q: '', type: 'all', cat: 'all' }; $('#search').value = '';
  document.querySelectorAll('#typeSeg button').forEach(b => b.classList.toggle('on', b.dataset.type === 'all'));
  render(); location.hash = '#home'; toast(t('mSaved'));
});

$('#search').addEventListener('input', e => { filter.q = e.target.value; render(); });
$('#searchForm').addEventListener('submit', e => { e.preventDefault(); $('#listings').scrollIntoView(); });
$('#typeSeg').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  filter.type = b.dataset.type;
  document.querySelectorAll('#typeSeg button').forEach(x => x.classList.toggle('on', x === b));
  render();
});
$('#chips').addEventListener('click', e => {
  const b = e.target.closest('[data-cat]'); if (b) { filter.cat = b.dataset.cat; render(); }
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-open]'); if (b) openModal(b.dataset.open);
});
$('#modal').addEventListener('close', () => openId = null);
$('#modal').addEventListener('click', e => {
  if (e.target.id === 'modal' || e.target.closest('[data-close]')) return $('#modal').close();
  const r = e.target.closest('[data-resolve]');
  if (r && patch(openId, { status: r.dataset.resolve })) { $('#modal').close(); render(); toast(t('mResolved')); }
  if (e.target.closest('[data-flag]')) {
    const why = prompt(t('flagPrompt'));
    if (why && why.trim() && patch(openId, { flag: why.trim().slice(0, 300) })) { render(); $('#modal').close(); toast(t('mFlagged')); }
  }
});

$('#login').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target.elements;
  if (f.user.value.trim() === ADMIN.user && f.pass.value === ADMIN.pass) {
    isAdmin = true; write(sessionStorage, ADMIN_KEY, '1'); e.target.reset(); render();
  } else toast(t('mBadLogin'));
});
$('#logout').onclick = () => { isAdmin = false; write(sessionStorage, ADMIN_KEY, '0'); render(); };
$('#adminSeg').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  adminTab = b.dataset.tab;
  document.querySelectorAll('#adminSeg button').forEach(x => x.classList.toggle('on', x === b));
  render();
});
$('#adminList').addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b || !isAdmin) return;
  const id = b.closest('[data-id]').dataset.id, a = b.dataset.act;
  if (a === 'view') return openModal(id);
  let ok = false, msg = '';
  if (a === 'resolve') { ok = patch(id, { status: 'resolved' }); msg = 'mResolved'; }
  if (a === 'reopen') { ok = patch(id, { status: 'active' }); msg = 'mReopened'; }
  if (a === 'dismiss') { ok = patch(id, { flag: null }); msg = 'mDismissed'; }
  if (a === 'del') { if (!confirm(t('confirmDel'))) return; ok = save(items.filter(i => i.id !== id)); msg = 'mDeleted'; }
  if (ok) { render(); toast(t(msg)); }
});

$('#langBtn').onclick = () => { lang = lang === 'en' ? 'zh' : 'en'; write(localStorage, LANG_KEY, lang); applyLang(); };
window.addEventListener('hashchange', route);

lang = read(localStorage, LANG_KEY) === 'zh' ? 'zh' : 'en';
items = load();
$('#form').elements.date.value = daysAgo(0);
$('#form').elements.date.max = daysAgo(0);
applyLang();
route();
