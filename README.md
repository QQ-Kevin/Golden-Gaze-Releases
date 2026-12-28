<h1 align="center">火眼金睛 · 战斗复盘</h1>

<p align="center"><strong>《魔兽世界》国服无限服</strong>　·　Windows x64</p>

<p align="center">
  <a href="https://qq-kevin.github.io/Golden-Gaze-Releases/?utm_source=github"><strong>🌐 访问官网</strong></a> · <a href="https://github.com/QQ-Kevin/Golden-Gaze-Releases/releases/latest"><strong>下载最新版</strong></a> · <a href="guide.md">图文指南</a>
</p>

<a href="https://qq-kevin.github.io/Golden-Gaze-Releases/?utm_source=github">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="images/golden-gaze-hero.png">
    <img width="100%" src="images/motion/hero.webp" alt="火眼金睛 · 魔兽世界国服无限服战斗复盘，点击横幅进入官网">
  </picture>
</a>

[**v0.20.30 · 快速上手**](#第一次使用)　并排看**全部首领战**和**仅击杀**的个人 DPS 与排名。翻看上一把时，后台继续跟读新战斗。

**没有日志？先在官网试一道实战题**，答完就能看匿名截图和解析。

[首领榜](https://qq-kevin.github.io/Golden-Gaze-Releases/?utm_source=github#case-ranks) · [减员](https://qq-kevin.github.io/Golden-Gaze-Releases/?utm_source=github#case-death) · [转火](https://qq-kevin.github.io/Golden-Gaze-Releases/?utm_source=github#case-thorns) · [防护](https://qq-kevin.github.io/Golden-Gaze-Releases/?utm_source=github#case-guard) · [走位](https://qq-kevin.github.io/Golden-Gaze-Releases/?utm_source=github#case-replay) · [手法](https://qq-kevin.github.io/Golden-Gaze-Releases/?utm_source=github#case-practice)

## 实战案例

### 海山 · 只看击杀，谁的名次变了？

<a href="images/raid/boss-all.png">
  <picture>
    <source media="(max-width: 520px) and (prefers-reduced-motion: reduce)" srcset="images/motion/boss-ranks-mobile-still.png">
    <source media="(max-width: 520px)" srcset="images/motion/boss-ranks-mobile.webp">
    <source media="(prefers-reduced-motion: reduce)" srcset="images/motion/boss-ranks-still.png">
    <img width="100%" src="images/motion/boss-ranks.webp" alt="海加尔峰个人 DPS 前六名对照。队员 08 两榜第一，队员 12 从全部 19 场的第六名升到仅击杀 9 场的第五名。">
  </picture>
</a>

**队员 08 两榜都是第一**，个人 DPS 分别为 **653.1** 和 **686.1**。只看击杀时，队员 12 以 **528.4 DPS** 超过队员 15，从第 6 名升到第 5 名。

打开日志后先选 **首领战**，伤害榜同一行就能看队员的总排名、DPS 和击杀表现。点左上角 **战斗范围** 切到 **全部击杀**，点队员看击杀场次的技能构成，再去死亡分析或召唤转火逐场复盘。两种范围都按玩家本体对敌总伤害排名，包含首领战中的召唤物，排除场外小怪。

[全部 19 场原图](images/raid/boss-all.png)　·　[仅击杀 9 场原图](images/raid/boss-kills.png)　·　[统计方法](guide.md#对比与汇总)

### 海山 · 谁先打到荆棘，谁打得最多？

缚梦者尼苏斯第 5 把出了 **6 波、30 根荆棘**。选中第一波，能看到 13 名队员合计打了 **63,597** 点伤害。

- **最早命中**　队员 20 的闪电之盾在荆棘出现后 **0.034 秒**命中。
- **前 5 秒伤害最高**　队员 11 打了 **6,308** 点。
- **整波伤害最高**　队员 14 打了 **10,653** 点。

<a href="images/raid/thorns-wave.png">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="images/raid/thorns-wave.png">
    <img width="100%" src="images/motion/thorns.webp" alt="第 1 波 13 人出手，队员 11 前 5 秒伤害最高，队员 14 全波伤害最高">
  </picture>
</a>

[看每波贡献](guide.md#召唤转火)　·　[对比灭团和击杀](raid.md#海山转火)

### 黑龙 · 吐息期间倒了 3 人，致命一击是什么？

第二轮吐息期间，3 人都死于**火球术**。队员 17 在 **3.113 秒**内连吃两发火球，中间只靠急救回了 **313** 点生命。

先看第一轮吐息前 **03:58.800** 的站位，再看第二轮机制和队员 17 的承伤记录。

<a href="images/raid/replay.png">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="images/raid/replay.png">
    <img width="100%" src="images/motion/dragon.webp" alt="回看黑龙吐息前的站位、机制与两次火球术之间的急救">
  </picture>
</a>

[回放队形](guide.md#走位回放)　·　[看两发火球之间的治疗](raid.md#黑龙减员)

**总伤害第一，关键目标也打得最多吗？** 在「本场排名」打开[有效输出](guide.md#有效输出)，把首领本体、关键转火和其他目标分开看。有效伤害只累加前两类，并扣掉过量。可以按分工调整目标分类、选择是否计入宠物，也能切到「全部首领」或「只看击杀」看整晚排名。

## 光环覆盖

**坦克挨打时，谁给了灵感或先祖坚韧？** 在「坦克防护」选「灵感 / 先祖任一」，鼠标停在坦克名字上，就能看每位施加者覆盖了多久、赶上了几次近战命中。

<a href="images/raid/aura-providers.png">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="images/raid/aura-providers.png">
    <img width="100%" src="images/motion/protection.webp" alt="从接怪覆盖切到近战命中，再查看先祖坚韧和灵感的施加者">
  </picture>
</a>

这场黑龙战里，按接怪时间算，增益覆盖了 **44.2%**。按实际挨打的次数算，**70 刀里有 31 刀**带着增益。点开最长的 **24.072 秒**空档，还能查那段时间挨了哪几刀、谁先抬了血线。

[看悬停操作](images/raid/tank-hover.gif)　·　[看 4 名施加者明细](images/raid/aura-providers.png)　·　[按施加者查其他光环](guide.md#按施加者查看光环)　·　[查换坦和嘲讽](guide.md#换坦衔接)　·　[查低血量后的第一口治疗](guide.md#治疗衔接)

## 个人手法

### 55 只雏龙，合起来打了多少伤害？

全团对雏龙打了 **1,241,949** 点伤害。DPS 按日志里雏龙在场的约 **354.7 秒**计算，多只同时在场的时间只算一次。点选队员，还能在技能占比旁查命中率和未命中原因。

<a href="images/raid/whelps.png">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="images/raid/whelps.png">
    <img width="100%" src="images/motion/targets.webp" alt="合并 55 只雏龙，查看团队伤害和按在场时间计算的 DPS">
  </picture>
</a>

[核对 DPS 用时](guide.md#分身在场时间怎么算)　·　[查看命中率](guide.md#命中率)

### 潜行者的切割断了，当时有机会补吗？

- **空档 74.9 秒**　队员 12 先后打过黑龙和雏龙，先核对这段时间的转火分工。
- **空档 15.9 秒**　同一名队员用了两次刺骨，可以回看当时的连击点和能量，判断哪次适合补切割。

<a href="images/raid/context.png">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="images/raid/context.png">
    <img width="100%" src="images/motion/rotation.webp" alt="先核对 74.9 秒空档的转火，再看 15.9 秒空档的两次刺骨">
  </picture>
</a>

[查看提升建议](guide.md#提升建议)　·　[对照施法时间轴](guide.md#施法时间轴)

[16 张匿名实战截图](raid.md)　·　[海加尔峰实战海报](images/raid/hyjal-banner.png)　·　[奥妮克希亚实战海报](images/raid/onyxia-poster.png)

## 团长复盘

| 想查什么 | 从这里开始 |
| --- | --- |
| 整晚打得怎么样？ | 选「首领战」，在团队排名打开「整晚复盘」。点队员看转火、阵亡和同一首领最近两把的开场表现，可保存匿名成绩单。 |
| 开怪时发生了什么？ | [开怪排查](guide.md#开怪排查)把首刀目标、队友第一次动作、第一笔伤害和嘲讽分开列出。疑似引怪还要结合现场判断。 |
| 这把从哪儿开始崩的？ | [复盘要点](guide.md#排查灭团)定位首次连续减员。「团队风险」再查多人承伤、漏断、驱散和[减伤协同](guide.md#减伤协同)。 |
| 哪一轮机制出了问题？ | 按轮回看[深穴](guide.md#深穴逐轮复盘)和[黑龙吐息](guide.md#黑龙复盘)，看[多目标血量](guide.md#多目标血量)。荒野之王可逐波查[小精灵的凝视与引爆](guide.md#召唤转火)。 |
| 改分工后有好转吗？ | [首领对比](guide.md#对比与汇总)对齐两把的共同时间，[变化追踪](guide.md#变化追踪)核对近期减员、漏断和转火。跨日志可看「开荒趋势」。 |
| 下一把怎么安排？ | [团长摘要](guide.md#团长摘要)提取要优先核对的记录。复制匿名文字，或选好机制轮次和坦克，[保存复盘图](guide.md#分享复盘)发给队友。 |

## 第一次使用

1. **打开客户端。** 在[下载页](https://github.com/QQ-Kevin/Golden-Gaze-Releases/releases/latest)选择免安装版 `portable.zip`，完整解压后双击 `火眼金睛.exe`。也可选安装版 `setup.msi`，两种都自带运行库。
2. **先试一把。** 点「演示数据」，选「奥妮克希亚」第 2 把，再点伤害榜的「青岚」。下方能看到寒冰箭占 **69.5%**。在曲线上拖选几秒，右键恢复整场。
3. **复盘自己的团。** [开启战斗日志](guide.md#记录与打开日志)后，把 `Logs` 里的 `WoWCombatLog*.txt` 拖入窗口。先选战斗范围，再看排名或复盘。按 **Ctrl+G** 重选范围，单场按 **Ctrl+K** 搜索功能。
4. **边打边看。** 点「实时跟读」选游戏的 `Logs` 目录，新建日志也能跟上。翻看旧战斗时，点「跟读有更新」再选「回到最新战斗并自动跟读」。

从 v0.20.0 起，点右下角版本号可[检查更新](guide.md#安装与更新)，有匹配的增量包时会优先下载。[使用统计](guide.md#可选使用统计)默认关闭，开启后也不会上传战斗日志。

**官网**　[qq-kevin.github.io/Golden-Gaze-Releases/](https://qq-kevin.github.io/Golden-Gaze-Releases/?utm_source=github)　·　[下载最新版](https://github.com/QQ-Kevin/Golden-Gaze-Releases/releases/latest)　·　[反馈问题](https://github.com/QQ-Kevin/Golden-Gaze-Releases/issues)
