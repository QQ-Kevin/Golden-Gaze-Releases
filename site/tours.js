// Each cue points into an unmodified, anonymous app capture. Coordinates use a
// 700-unit image width. The visible window is 5:2, independent of device DPI.
(() => {
  'use strict';
  const cues = {
    breaths: [
      ['首领机制  ·  第 2 轮', '先定位 04:14.916 的吐息', [133,195,218], [137,197,101,17]],
      ['首领机制  ·  同期减员', '3 次致命命中来自火球术', [175,173,166], [183,219,139,12]]
    ],
    'death-4': [
      ['死亡分析  ·  队员 17', '两发火球只隔了 3.113 秒', [403,162,262], [437,225,134,18]],
      ['死亡分析  ·  治疗衔接', '两次命中之间，急救回了 313', [422,169,219], [437,196,180,17]]
    ],
    'thorns-wave': [
      ['召唤转火  ·  6 波荆棘', '第一波 13 人，合计 63,597', [131,146,252], [135,163,242,16]],
      ['第一波  ·  前 5 秒伤害', '队员 11 领先，打了 6,308', [384,201,307], [399,232,283,17]],
      ['第一波  ·  整波伤害', '队员 14 最高，打了 10,653', [385,201,204], [398,216,109,17]]
    ],
    pair: [
      ['首领对比  ·  第 4 把灭团', '团队 DPS  7,038.4', [134,51,278], [137,73,193,20]],
      ['首领对比  ·  第 5 把击杀', '团队 DPS  8,895.3', [415,51,281], [418,73,190,20]]
    ],
    guard: [
      ['坦克防护  ·  灵感或先祖', '接怪时覆盖了 44.2%', [132,119,253], [330,121,49,32]],
      ['坦克防护  ·  近战命中', '70 次命中，31 次有增益', [286,119,214], [377,121,61,32]]
    ],
    'aura-providers': [
      ['施加者明细  ·  4 名队员', '队员 34 的先祖坚韧覆盖 19.2%', [9,40,549], [16,96,508,33]],
      ['施加者明细  ·  接怪期间', '队员 07 的灵感覆盖 13.4%', [9,40,549], [16,159,509,33]]
    ],
    replay: [
      ['走位回放  ·  第一轮吐息', '回到 03:58.800，看队伍站位', [183,185,284], [305,196,122,85]],
      ['走位回放  ·  跟随视角', '按职业颜色找到队员 31', [296,220,161], [363,235,29,27]]
    ],
    casttracks: [
      ['施法时间轴  ·  吐息前后', '对照 03:48 到 04:22 的施法', [483,24,211], [499,26,137,18]],
      ['施法时间轴  ·  队员 31', '沿同一行核对施法和空档', [132,180,282], [136,221,274,20]]
    ],
    context: [
      ['提升建议  ·  待核对', '切割断了 74.9 秒，先查转火', [239,229,246], [244,257,230,14]],
      ['提升建议  ·  终结技选择', '另一次断了 15.9 秒，用了两次刺骨', [238,92,284], [244,121,268,15]]
    ],
    whelps: [
      ['目标伤害  ·  合并同名目标', '55 只雏龙，一张榜看转火', [499,25,198], [585,28,107,20]],
      ['雏龙伤害  ·  在场约 354.7 秒', '全团合计 1,241,949 点伤害', [132,170,283], [293,173,97,17]]
    ],
    deathreview: [
      ['演示数据  ·  青岚', '先看护盾吸收的 380 点伤害', [416,148,229], [438,204,179,17]],
      ['演示数据  ·  致命一击', '再看重殴造成的 2,311 点伤害', [416,176,229], [438,235,179,18]]
    ]
  };
  const url = name => 'images/' + (name === 'deathreview' ? '' : 'raid/') + name + '.png';

  // Same Hyjal roster in both captures. Each row contains an anonymous ID,
  // class, class color and damage totals for all attempts and kills respectively.
  const roster = [
    ['08', '萨满',   '#68b4ff', 3261232, 1761100],
    ['04', '萨满',   '#68b4ff', 2914407, 1519344],
    ['14', '潜行者', '#fff468', 2767920, 1506016],
    ['06', '猎人',   '#b8e581', 2491123, 1364119],
    ['15', '战士',   '#ebbc8a', 2461428, 1270458],
    ['12', '战士',   '#ebbc8a', 2356082, 1356207]
  ];
  const ranks = [
    {name:'boss-all', title:'全部 19 场', ms:4993340, damage:32290051},
    {name:'boss-kills', title:'仅击杀 9 场', ms:2566768, damage:17727111}
  ].map((scope, i) => ({...scope, order: [...roster].sort((a,b) => b[3+i] - a[3+i])}));
  const dps = (damage, scope) => damage * 1000 / scope.ms;
  const formatDps = value => value.toLocaleString('en-US',
    {minimumFractionDigits:1, maximumFractionDigits:1});

  function drawRanks(stage, sort, previous) {
    const board = document.createElement('span');
    board.className = 'rank-board';
    const heading = ranks.map((scope, index) =>
      `<span data-sort="${index}" class="${scope === sort ? 'sorted' : ''}">${scope.title}</span>`).join('');
    // Both columns use the same 0–700 DPS scale.
    const rows = sort.order.map((player, i) => {
      const [id, job, color] = player;
      const cells = ranks.map((scope, j) => {
        const pos = scope.order.indexOf(player) + 1;
        const change = j ? ranks[0].order.indexOf(player) + 1 - pos : 0;
        const arrow = change > 0 ? '<b class="up">↑</b>' : change < 0 ? '<b class="down">↓</b>' : '';
        const value = dps(player[3+j], scope);
        return `<span class="rank-score" style="--bar:${value / 7}%">
          <span class="place-no">#${pos}${arrow}</span><strong>${formatDps(value)}</strong></span>`;
      }).join('');
      const offset = previous ? previous.order.indexOf(player) - i : 0;
      return `<span class="rank-row${offset ? ' moving' : ''}" style="--shift:${offset*100}%">
        <span class="rank-player" style="color:${color}">队员 ${id}<small>${job}</small></span>${cells}</span>`;
    }).join('');
    const totals = ranks.map(scope => `<span>${formatDps(dps(scope.damage, scope))}</span>`).join('');
    board.innerHTML = `<span class="rank-title"><strong>个人 DPS</strong>海加尔峰<span>总伤害前 6 名</span></span>
      <span class="rank-head"><span>队员 / 职业</span>${heading}</span>
      ${rows}<span class="rank-team"><span>团队 DPS</span>${totals}</span>`;
    stage.prepend(board);
    stage.setAttribute('aria-label', '按' + sort.title + '排名，' + board.innerText.replace(/\s+/g,' ') + '，查看原图');
  }

  function draw(stage, name, index) {
    const shot = stage.querySelector('img');
    const previous = ranks.find(scope => url(scope.name) === shot.getAttribute('src'));
    if (shot.getAttribute('src') !== url(name)) shot.src = url(name);
    const sort = ranks.find(scope => scope.name === name);
    stage.querySelector('.rank-board')?.remove();
    stage.classList.toggle('is-rank', !!sort);
    if (sort) {
      drawRanks(stage, sort, previous);
      return;
    }
    const [label, headline, [x,y,w], [l,t,a,b]] = cues[name][index];
    const position = (el, left, top, width, height) => {
      el.style.left = (left-x)*100/w + '%';
      el.style.top = (top-y)*250/w + '%';
      el.style.width = width*100/w + '%';
      if (height) el.style.height = height*250/w + '%';
    };
    position(shot, 0, 0, 700);
    position(stage.querySelector('.spot'), l, t, a, b);
    stage.querySelector('.cue').textContent = label;
    stage.querySelector('.finding').textContent = headline;
  }
  window.GazeTour = {count: name => cues[name]?.length ?? 1, draw, url};
})();
