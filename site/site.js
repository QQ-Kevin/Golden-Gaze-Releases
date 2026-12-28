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
  const tour = window.GazeTour;
  const stage = byId('preview');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const controls = document.querySelector('.playback');
  let steps = [], current = 0, paused = motion.matches, onScreen = false, timerId;
  const play = byId('play');
  function schedule() {
    clearTimeout(timerId);
    const running = onScreen && !paused && !document.hidden && !document.querySelector('dialog[open]');
    stage.classList.toggle('playing', running);
    play.textContent = paused ? '播放' : '暂停';
    if (running) timerId = setTimeout(() => showStep(current + 1), 4300);
  }
  function showStep(n) {
    current = (n + steps.length) % steps.length;
    const { name, index, button, description } = steps[current];
    for (const b of byId('views').children) b.setAttribute('aria-pressed', String(button === b));
    byId('full-shot').href = stage.href = tour.url(name);
    stage.setAttribute('aria-label', description + '，查看原图');
    byId('shot').alt = description;
    tour.draw(stage, name, index);
    stage.dataset.step = (current + 1) + ' / ' + steps.length;
    // Restart the pointer cue even when two steps share the same capture.
    stage.getAnimations({subtree:true}).forEach(a => a.currentTime = 0);
    schedule();
  }
  function seek(n) { paused = true; showStep(n) }
  byId('prev').onclick = () => seek(current-1);
  byId('next').onclick = () => seek(current+1);
  play.onclick = () => { paused = !paused; schedule() };
  controls.hidden = false;
  motion.onchange = () => { paused = motion.matches; schedule() };
  document.addEventListener('visibilitychange', schedule);
  stage.onfocus = () => { if (stage.matches(':focus-visible')) { paused = true; schedule() } };
  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.addEventListener('close', schedule);
    dialog.addEventListener('beforetoggle', () => queueMicrotask(schedule));
  });
  new IntersectionObserver(entries => {
    onScreen = entries[0].isIntersecting;
    schedule();
  }).observe(stage);
  function setTour(images) {
    const views = buttons(byId('views'), images.map(image => image[1]), i =>
      seek(steps.findIndex(s => s.button === views[i])));
    steps = images.flatMap(([name,,description], i) =>
      Array.from({length:tour.count(name)}, (_,index) => ({name,index,button:views[i],description})));
    showStep(0);
  }
  const topics = document.querySelectorAll('[data-case]');
  function selectCase(topic) {
    const item = cases[topic.dataset.case];
    topics.forEach(button => button.setAttribute('aria-pressed', String(button === topic)));
    byId('encounter').textContent = item.name;
    byId('question').textContent = item.question;
    byId('case-link').href = guide + item.section;
    byId('result').hidden = true;
    setTour(item.images);
    buttons(byId('answers'), item.choices, (i, answers) => {
      answers[item.answer].classList.add('correct');
      byId('verdict').textContent = (i === item.answer ? '答对了！' : '答案是' + item.choices[item.answer] + '。') + item.fact;
      byId('explanation').textContent = item.detail;
      byId('result').hidden = false;
      if (item === cases.death) showStep(tour.count('breaths'));
      if (item === cases.ranks) showStep(steps.length - 1);
    });
  }
  topics.forEach(topic => {
    topic.onclick = () => {
      selectCase(topic);
      if (stage.getBoundingClientRect().bottom > window.innerHeight) byId('cases').scrollIntoView();
    };
  });
  function linkedCase() {
    const linked = Array.from(topics).find(t => location.hash === '#case-' + t.dataset.case);
    if (!linked) return false;
    selectCase(linked);
    byId('cases').scrollIntoView({behavior:'instant'});
    return true;
  }
  document.querySelector('.secondary').onclick = () => selectCase(topics[0]);
  if (!linkedCase()) selectCase(topics[0]);
  window.addEventListener('hashchange', linkedCase);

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
  const sections = Array.from(nav.querySelectorAll('a[href^="#"]'));
  function currentSection() {
    const last = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
    let current = sections[0];
    sections.forEach(a => {
      a.removeAttribute('aria-current');
      if (last || document.querySelector(a.hash).getBoundingClientRect().top <= 115) current = a;
    });
    current.setAttribute('aria-current', 'location');
  }
  window.addEventListener('scroll', currentSection, {passive: true});
  window.addEventListener('resize', currentSection);
  currentSection();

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
      byId(link.dataset.dialog).showModal();
    };
  });
  const gallery = byId('gallery'), scale = byId('scale'), large = byId('large');
  function resizeImage(original) {
    gallery.classList.toggle('original', original);
    scale.textContent = original ? '适应屏幕' : '原图大小';
    scale.setAttribute('aria-pressed', String(original));
  }
  const demoMovie = 'images/motion/demo.webp';
  const showingDemo = () => large.getAttribute('src') === demoMovie;
  scale.onclick = () => {
    if (showingDemo()) {
      large.src = byId('demo').href;
      resizeImage(false);
      return;
    }
    resizeImage(!gallery.classList.contains('original'));
  };
  large.onclick = e => {
    if (showingDemo()) { scale.click(); return }
    const x = e.offsetX / large.clientWidth, y = e.offsetY / large.clientHeight;
    scale.click();
    const view = large.parentElement;
    view.scrollLeft = x * large.clientWidth - view.clientWidth / 2;
    view.scrollTop = y * large.clientHeight - view.clientHeight / 2;
  };
  for (const link of [byId('demo'), stage, byId('full-shot')]) {
    link.onclick = e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      const order = e.target.closest('[data-sort]');
      if (link === stage && order) {
        byId('views').children[order.dataset.sort].click();
        return;
      }
      large.alt = byId('caption').textContent = link.id !== 'demo' ? byId('shot').alt : '演示数据 · 青岚阵亡前 10 秒';
      large.src = link.id === 'demo' && !motion.matches ? demoMovie : link.href;
      resizeImage(false);
      if (showingDemo()) scale.textContent = '查看原图';
      gallery.showModal();
      schedule();
    };
  }

  large.addEventListener('error', () => { if (showingDemo()) scale.click() });
  const site = location.protocol === 'https:' ? location.href.split(/[?#]/)[0] : repo;
  const copy = {
    command: ['/combatlog', '已复制 /combatlog'],
    download: [latest, '下载地址已复制，发到电脑上打开即可'],
    share: ['「火眼金睛」可以复盘魔兽世界国服无限服的战斗，回看倒地前 10 秒，逐波查转火，对比全部首领战和仅击杀的 DPS。日志在本机分析，没日志也能用内置演示试一次。' + site, '分享文案已复制']
  };
  function challenge() {
    const key = document.querySelector('[data-case][aria-pressed=true]').dataset.case;
    const item = cases[key];
    const link = site === repo ? repo : site + '#case-' + key;
    return [item.name + '｜' + item.question + '\n' + item.choices.join(' / ') + '\n火眼金睛 · 无限服实战复盘 ' + link, '题目已复制，粘贴到团群就能分享'];
  }
  let timer;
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
        clearTimeout(timer);
        timer = setTimeout(() => status.hidePopover(), 2400);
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
