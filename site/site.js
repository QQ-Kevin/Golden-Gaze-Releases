(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const repo = 'https://github.com/QQ-Kevin/Golden-Gaze-Releases';
  const latest = repo + '/releases/latest';
  const guide = repo + '/blob/main/guide.md#';
  document.documentElement.classList.add('enhanced');

  // Each question uses only the public, anonymized images from the project atlas.
  const dragon = '奥妮克希亚的巢穴';
  const cases = {
    ranks: {
      name: '海加尔峰 · 首领战 DPS',
      question: '只看击杀，谁升到了第 5 名？',
      choices: ['队员 12', '队员 15', '名次没变'], answer: 0,
      fact: '队员 12 的 DPS 从 471.8 升到 528.4。',
      detail: '算上 10 场灭团，队员 15 以 492.9 DPS 领先队员 12。只看击杀，队员 15 是 495.0 DPS，排在第 6。打开日志后先选「首领战」，对照同一行的全部 DPS 和击杀 DPS。点左上角「战斗范围」切到「全部击杀」，点队员查技能构成，再按同一范围逐场复盘。',
      section: '对比与汇总',
      images: [['boss-all','全部 19 场','海加尔峰个人 DPS 对比，按全部 19 场排序'], ['boss-kills','仅击杀 9 场','海加尔峰个人 DPS 对比，按 9 场击杀排序']]
    },
    death: {
      name: dragon,
      question: '第二轮吐息前后倒了 3 人，几个是被吐息击杀的？',
      choices: ['0 人', '1 人', '2 人', '3 人'], answer: 0,
      fact: '三人的最后一击都是火球术。',
      detail: '队员 17 先吃了 3,423 点伤害，中间急救回了 313 点。两发火球只隔了 3.113 秒，第二发打了 3,491 点。下次躲吐息时，可以提前分配移动中的治疗。',
      section: '黑龙复盘',
      images: [['breaths', '四轮吐息', '四轮吐息及同期的火球术记录'], ['death-4', '两发火球', '队员 17 倒地前的火球术和急救记录']]
    },
    thorns: {
      name: '海加尔峰 · 缚梦者尼苏斯',
      question: '6 波荆棘共 30 根，第一波有多少人出手？',
      choices: ['6 人', '13 人', '19 人', '30 人'], answer: 1,
      fact: '第一波有 13 人出手，共造成 63,597 点伤害。',
      detail: '30 根荆棘都有伤害记录。要判断是否及时解围，可以选中某一波，先看首击时间，再对照前 5 秒伤害和受困时长。',
      section: '召唤转火',
      images: [['thorns-wave', '第一波', '尼苏斯第一波荆棘的首击时间和伤害'], ['pair', '两把对比', '第 4 把灭团和第 5 把击杀的曲线对比']]
    },
    guard: {
      name: dragon,
      question: '黑龙打出 70 次近战伤害，有几次带着灵感或先祖类增益？',
      choices: ['21 次', '31 次', '44 次'], answer: 1,
      fact: '31 次命中时有增益，占 44.3%。',
      detail: '这和按接怪时间算出的 44.2% 略有差异。悬停在承伤队员上，能查到各位施加者。再看 24.072 秒的最长空档里，坦克实际挨了哪几刀。',
      section: '坦克防护',
      images: [['guard', '近战命中', '坦克防护与接怪空档'], ['aura-providers', '增益来源', '四名施加者的覆盖时间与命中次数']]
    },
    replay: {
      name: dragon,
      question: '第一轮吐息有 5 人承伤，直接造成了几次致命命中？',
      choices: ['1 次', '3 次', '5 次'], answer: 1,
      fact: '这轮吐息有 3 次致命命中。',
      detail: '把回放拉到 03:58.800，按职业颜色观察吐息落地前的队形。再对照施法时间轴，看看大家从什么时候开始移动。坐标采样不完整时还要结合现场判断。',
      section: '走位回放',
      images: [['replay', '走位轨迹', '第一轮吐息前的队伍站位'], ['casttracks', '施法时间轴', '吐息前后的施法时间轴']]
    },
    practice: {
      name: '奥妮克希亚的巢穴 · 潜行者',
      question: '切割断了两次，哪一段更值得先看终结技的选择？',
      choices: ['74.9 秒的空档', '15.9 秒的空档'], answer: 1,
      fact: '先查 15.9 秒的那一段。',
      detail: '这段时间用了两次刺骨，可以检查连击点和能量。另一次空档更长，但期间打过黑龙和雏龙，需要先核对转火分工。',
      section: '提升建议',
      images: [['context', '切割空档', '两段切割空档的不同判断条件'], ['whelps', '雏龙伤害', '55 只雏龙的合并伤害']]
    }
  };

  function buttons(parent, labels, select) {
    const group = labels.map((label, i) => {
      const button = document.createElement('button');
      button.textContent = label;
      button.setAttribute('aria-pressed', 'false');
      button.onclick = () => {
        group.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
        select(i, group);
      };
      return button;
    });
    parent.replaceChildren(...group);
    return group;
  }
  const topics = Array.from(document.querySelectorAll('[data-case]'));
  const slides = window.GazeSlides;
  const stage = byId('preview'), shot = byId('shot'), play = byId('play');
  const progress = document.createElement('em');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 4000;
  let current = 0, paused = motion.matches, visible = false, timer, animation;
  const currentKey = () => topics[current].dataset.case;
  const original = file => 'images/raid/' + file + '.png';

  // Do not advance while someone is reading a dialog, away from the tab, or waiting for an image.
  function schedule() {
    clearTimeout(timer);
    animation?.cancel();
    const active = visible && !byId('cases').hidden && !paused && !document.hidden && !document.querySelector('dialog[open]')
      && !stage.matches('.pending:not(.failed)');
    byId('case-content').setAttribute('aria-live', paused ? 'polite' : 'off');
    play.title = paused ? '继续轮播' : '暂停轮播';
    play.setAttribute('aria-label', play.title);
    byId('play-icon').setAttribute('d', paused ? 'M5 3v14l11-7z' : 'M7 4v12M13 4v12');
    if (!active) return;
    if (!motion.matches) animation = progress.animate([{transform:'scaleX(0)'}, {transform:'scaleX(1)'}], duration);
    timer = setTimeout(() => show(current + 1), duration);
  }
  function positionShot() {
    const {view:[x,y,w], mark:[a,b,c,d]} = slides[currentKey()];
    const width = stage.clientWidth;
    if (!width) return;
    const px = n => (width / w * n) + 'px';
    Object.assign(shot.style, {width:px(700), left:px(-x), top:px(-y)});
    Object.assign(byId('focus-box').style, {left:px(a-x), top:px(b-y), width:px(c), height:px(d)});
  }
  function loadComplete() {
    if (!shot.complete) return;
    stage.classList.remove('pending', 'failed');
    if (!shot.naturalWidth) stage.classList.add('pending', 'failed');
    schedule();
  }
  shot.onload = shot.onerror = loadComplete;
  new ResizeObserver(positionShot).observe(stage);
  function show(n) {
    current = (n + topics.length) % topics.length;
    const key = currentKey(), item = slides[key];
    topics.forEach((button,i) => button.setAttribute('aria-pressed', String(i === current)));
    topics[current].append(progress);
    byId('number').textContent = String(current+1).padStart(2,'0') + ' / ' + String(topics.length).padStart(2,'0');
    byId('area').textContent = item.area;
    byId('headline').textContent = item.title;
    // Formatting is part of the bundled slides, never copied from the URL or the release feed.
    byId('stat').innerHTML = item.stat;
    byId('detail').textContent = item.detail;
    byId('frame').textContent = item.caption;
    byId('case-link').href = guide + cases[key].section;
    stage.classList.toggle('map', !item.rows.length);
    stage.classList.remove('failed');
    stage.classList.add('pending');
    stage.querySelector('.excerpt').replaceChildren(...item.rows.map((line,index) => {
      const row = document.createElement('span');
      row.className = index === item.focus ? 'tr key' : 'tr';
      for (const value of line.split('|')) {
        const cell = document.createElement('span');
        cell.textContent = value;
        row.append(cell);
      }
      return row;
    }));
    byId('full-shot').href = stage.href = original(item.file);
    shot.alt = item.caption;
    stage.setAttribute('aria-label', item.caption + '，放大实战截图');
    shot.src = stage.href;
    positionShot();
    if (!motion.matches) {
      document.querySelectorAll('.stage .copy, .stage .preview').forEach(el =>
        el.animate([{opacity:0.45}, {opacity:1}], {duration:260, easing:'ease-out'}));
    }
    if (shot.complete) loadComplete();
    else schedule();
  }
  function choose(index) {
    paused = true;
    show(index);
  }
  topics.forEach((button,i) => button.onclick = () => choose(i));
  byId('prev').onclick = () => choose(current-1);
  byId('next').onclick = () => choose(current+1);
  play.onclick = () => { paused = !paused; schedule() };
  byId('cases').addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    choose(current + (event.key === 'ArrowLeft' ? -1 : 1));
    topics[current].focus({preventScroll:true});
  });
  byId('cases').addEventListener('focusin', event => {
    if (event.target !== play && event.target.matches(':focus-visible')) { paused = true; schedule() }
  });
  let start, suppressClick = false;
  stage.addEventListener('touchstart', e => {
    suppressClick = false;
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  stage.addEventListener('touchend', e => {
    if (!start || e.touches.length) return;
    const delta = start.clientX - e.changedTouches[0].clientX;
    if (Math.abs(delta) < 44 || Math.abs(delta) < Math.abs(start.clientY-e.changedTouches[0].clientY)) return;
    suppressClick = true;
    choose(current + Math.sign(delta));
    setTimeout(() => { suppressClick = false }, 400);
  }, {passive:true});
  motion.onchange = () => { if (motion.matches) paused = true; schedule() };
  document.addEventListener('visibilitychange', schedule);
  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.addEventListener('close', schedule);
    dialog.addEventListener('beforetoggle', () => queueMicrotask(schedule));
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(stage);

  // Keep the original quizzes and both pieces of evidence available on demand.
  function quiz() {
    const item = cases[currentKey()];
    byId('encounter').textContent = item.name;
    byId('question').textContent = item.question;
    byId('result').hidden = true;
    buttons(byId('answers'), item.choices, (i, answers) => {
      answers[item.answer].classList.add('correct');
      byId('verdict').textContent = (i === item.answer ? '答对了！' : '答案是' + item.choices[item.answer] + '。') + item.fact;
      byId('explanation').textContent = item.detail;
      byId('result').hidden = false;
    });
    byId('evidence').replaceChildren(...item.images.map(([file, label, description]) => {
      const a = document.createElement('a');
      a.href = original(file);
      a.textContent = label + ' ↗';
      a.onclick = e => openImage(e, a, description);
      return a;
    }));
  }
  byId('another').onclick = () => { choose(current+1); quiz(); byId('answers').firstChild.focus() };
  function linkedCase() {
    const match = location.hash.match(/^#(case|quiz)-([a-z]+)$/);
    const index = match ? topics.findIndex(t => t.dataset.case === match[2]) : -1;
    if (index < 0) return;
    choose(index);
    byId('cases').scrollIntoView({behavior:'instant'});
    if (match[1] === 'quiz') byId('quiz').click();
  }
  const nav = byId('nav'), formats = byId('formats');
  function toggle(panel, trigger, show) {
    if (panel === nav) nav.classList.toggle('open', show);
    else panel.hidden = !show;
    trigger.setAttribute('aria-expanded', String(show));
  }
  const menuButton = byId('nav-toggle'), formatButton = byId('options');
  menuButton.onclick = () => toggle(nav, menuButton, !nav.classList.contains('open'));
  formatButton.onclick = () => toggle(formats, formatButton, formats.hidden);
  document.addEventListener('click', e => {
    if (!menuButton.contains(e.target)) toggle(nav, menuButton, false);
    if (!formatButton.contains(e.target)) toggle(formats, formatButton, false);
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!formats.hidden) { toggle(formats, formatButton, false); formatButton.focus() }
    if (nav.classList.contains('open')) { toggle(nav, menuButton, false); menuButton.focus() }
  });
  // Keep a native link and browser history for each page. Switching away only
  // suspends the timer, so returning preserves the current case and pause state.
  const pages = Array.from(document.querySelectorAll('#main > section'));
  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  document.querySelector('.skip').onclick = event => {
    event.preventDefault();
    const page = pages.find(el => !el.hidden);
    page.tabIndex = -1;
    page.focus();
  };
  function route(focus) {
    const hash = location.hash;
    const page = pages.find(el => hash === '#' + el.id)
      || (hash === '#releases' ? byId('updates') : byId('cases'));
    for (const el of pages) el.hidden = el !== page;
    document.documentElement.classList.add('routed');
    for (const link of links) {
      if (link.hash === (page.id === 'cases' ? '#home' : '#' + page.id)) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    toggle(nav, menuButton, false);
    toggle(formats, formatButton, false);
    if (focus) {
      document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
      page.tabIndex = -1;
      page.focus({preventScroll:true});
    }
    window.scrollTo({top:0,behavior:'instant'});
    if (page.id === 'cases') {
      positionShot();
      linkedCase();
    }
    schedule();
  }

  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.querySelector('.dismiss').onclick = () => dialog.close();
    dialog.addEventListener('click', e => {
      if (e.target !== dialog) return;
      const {left, right, top, bottom} = dialog.getBoundingClientRect();
      if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom) dialog.close();
    });
  });
  document.querySelectorAll('[data-dialog]').forEach(link => {
    link.onclick = e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      if (link.dataset.dialog === 'challenge') { paused = true; quiz() }
      byId(link.dataset.dialog).showModal();
      schedule();
    };
  });
  const gallery = byId('gallery'), scale = byId('scale'), large = byId('large');
  function resizeImage(original) {
    gallery.classList.toggle('original', original);
    scale.textContent = original ? '适应屏幕' : '原图大小';
    scale.setAttribute('aria-pressed', String(original));
  }
  scale.onclick = () => resizeImage(!gallery.classList.contains('original'));
  large.onclick = e => {
    const x = e.offsetX / large.clientWidth, y = e.offsetY / large.clientHeight;
    scale.click();
    const view = large.parentElement;
    view.scrollLeft = x * large.clientWidth - view.clientWidth / 2;
    view.scrollTop = y * large.clientHeight - view.clientHeight / 2;
  };
  function openImage(event, link, description) {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    if (suppressClick && link === stage) return;
    paused = true;
    large.alt = byId('caption').textContent = description;
    large.src = link.href;
    resizeImage(false);
    gallery.showModal();
    schedule();
  }
  for (const link of [byId('demo'), stage, byId('full-shot')]) {
    link.onclick = e => openImage(e, link, link.id === 'demo' ? '演示数据 · 青岚阵亡前 10 秒' : shot.alt);
  }
  show(0);
  route(false);
  window.addEventListener('hashchange', () => route(true));

  const site = location.protocol === 'https:' ? location.href.split(/[?#]/)[0] : repo;
  const copy = {
    command: ['/combatlog', '已复制 /combatlog'],
    download: [latest, '下载地址已复制，发到电脑上打开即可'],
    share: ['「火眼金睛」可以复盘魔兽世界国服无限服的战斗，回看倒地前 10 秒，逐波查转火，对比全部首领战和仅击杀的 DPS。日志在本机分析，没日志也能用内置演示试一次。' + site, '分享文案已复制']
  };
  function challenge() {
    const key = currentKey();
    const item = cases[key];
    const link = site === repo ? repo : site + '#quiz-' + key;
    return [item.name + '｜' + item.question + '\n' + item.choices.join(' / ') + '\n火眼金睛 · 无限服实战复盘 ' + link, '题目已复制，粘贴到团群就能分享'];
  }
  let toastTimer;
  document.querySelectorAll('[data-copy]').forEach(button => {
    button.onclick = async () => {
      const [text, tip] = button.dataset.copy === 'challenge' ? challenge() : copy[button.dataset.copy];
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const manual = byId('manual'), field = manual.querySelector('textarea');
        field.value = text;
        manual.showModal();
        field.select();
        return;
      }
      const status = byId('status');
      status.textContent = tip;
      if (status.showPopover) {
        status.showPopover();
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => status.hidePopover(), 2400);
      } else {
        button.textContent = tip;
      }
    };
  });

  // Offline preview and rate-limited browsers keep the tested release in index.html.
  byId('zip').href = byId('portable').href;
  async function checkRelease() {
    const response = await fetch('https://api.github.com/repos/QQ-Kevin/Golden-Gaze-Releases/releases/latest',
      {credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(4500)});
    if (!response.ok) return;
    const release = await response.json(), tag = release.tag_name;
    const current = byId('version').textContent;
    if (release.draft || release.prerelease || !/^v\d+\.\d+\.\d+$/.test(tag) || tag.localeCompare(current, 'en', {numeric:true}) <= 0) return;
    const prefix = repo + '/releases/download/' + tag + '/';
    const file = 'GoldenGaze-' + tag + '-win-x64-';
    const targets = {zip:file + 'portable.zip', msi:file + 'setup.msi', sha:'SHA256.txt'};
    if (![...Object.values(targets), 'SHA256.sig'].every(name =>
      release.assets.some(asset => asset.browser_download_url === prefix + name && asset.size > 0))) return;
    for (const [id, name] of Object.entries(targets)) byId(id).href = prefix + name;
    byId('portable').href = byId('zip').href;
    byId('version').textContent = tag;
    const link = document.createElement('a'), heading = document.createElement('h3');
    link.href = repo + '/releases/tag/' + tag;
    link.textContent = tag + '　查看最新版本说明 ↗';
    heading.append(link);
    byId('releases').prepend(heading);
  }
  if (location.protocol === 'https:') checkRelease().catch(() => {});
})();
