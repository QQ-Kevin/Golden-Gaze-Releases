// Each viewport and highlight uses the original anonymous screenshot scaled to 700 units wide.
// Rows on narrow screens reproduce only the relevant values. Index 0 is the header.
window.GazeSlides = {
  ranks: {
    area: '海加尔峰 · 19 场首领战', title: '只看击杀，谁进了前五？',
    stat: '<span>471.8</span> <i>→</i> 528.4 <small>DPS</small>',
    detail: '队员 12 在全部首领战排第 6。只看 9 场击杀，他超过了同为战士的队员 15，升到第 5。',
    caption: '仅击杀 · 9 场伤害榜', file: 'boss-kills',
    view: [135,87.8,275], mark: [139,160.9,265,13.5],
    focus: 2, rows: ["排名|队员|击杀 DPS","第 4|队员 06|531.5","第 5|队员 12|528.4","第 6|队员 15|495.0","第 7|队员 19|485.0"]
  },
  thorns: {
    area: '海加尔峰 · 缚梦者尼苏斯', title: '前 5 秒，谁打荆棘最多？',
    stat: '6,308 <small>点伤害</small>',
    detail: '第一波有 13 人出手。前 5 秒队员 11 打得最多，整波伤害最高的却是队员 14。',
    caption: '第一波 · 前 5 秒伤害', file: 'thorns-wave',
    view: [386,196,309], mark: [397,232.5,288,15],
    focus: 2, rows: ["队员|整波伤害|前 5 秒","队员 14|10,653|5,050","队员 11|8,879|6,308","队员 05|7,627|4,072","队员 03|7,375|4,667"]
  },
  death: {
    area: '奥妮克希亚 · 第二轮吐息', title: '吐息时倒地，死于吐息吗？',
    stat: '3.113 <small>秒</small>',
    detail: '同期倒下的 3 人，最后一击都是火球术。队员 17 连吃两发火球，中间只回了 313 点血。',
    caption: '队员 17 · 阵亡前的伤害与治疗', file: 'death-4',
    view: [416,156,266], mark: [437,225,135,18],
    focus: 3, rows: ["顺序|技能|数值","第 1 发|火球术|−3,423","治疗|急救|+313","第 2 发|火球术|−3,491","间隔|两发火球|3.113 秒"]
  },
  guard: {
    area: '奥妮克希亚 · 接怪防护', title: '谁给坦克上了灵感？',
    stat: '13.4<small>%</small>',
    detail: '队员 07 施加的灵感，覆盖了坦克接怪时间的 13.4%。同一张表还能查其他施加者和增益覆盖。',
    caption: '接怪期间 · 增益来源', file: 'aura-providers',
    view: [5,7,542], mark: [16,159,509,33],
    focus: 3, rows: ["施加者|效果|接怪覆盖","队员 34|先祖坚韧|19.2%","队员 31|先祖坚韧|11.5%","队员 07|灵感|13.4%","队员 26|灵感|0.1%"]
  },
  replay: {
    area: '奥妮克希亚 · 第一轮吐息', title: '吐息前，队伍站在哪里？',
    stat: '03:58<small>.800</small>',
    detail: '这一轮 5 人受到吐息伤害，3 人被直接击杀。把回放停在吐息前，按职业颜色查看队伍站位。',
    caption: '第一轮 · 吐息前的队形', file: 'replay',
    view: [201,181,280], mark: [305,196,122,85],
    focus: 0, rows: []
  },
  practice: {
    area: '奥妮克希亚 · 潜行者', title: '切割断了，哪次值得复盘？',
    stat: '15.9 <small>秒</small>',
    detail: '这段空档里用了两次刺骨，可以回看终结技的选择。另一次中断长达 74.9 秒，先查当时是否需要转火。',
    caption: '提升建议 · 终结技选择', file: 'context',
    view: [231,79,295], mark: [243,120,270,17],
    focus: 2, rows: ["时间|记录|数值","02:09|切割中断|15.9 秒","空档内|刺骨|2 次","空档内|直接伤害|23 次","02:25|切割|再次生效"]
  }
};
