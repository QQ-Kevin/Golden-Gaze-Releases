# 火眼金睛 · 《魔兽世界》国服无限服战斗复盘工具

**[v0.20.5 现已发布](https://github.com/QQ-Kevin/Golden-Gaze-Releases/releases/tag/v0.20.5)**　水晶破坏者之后多久交嘲讽？接手前谁挨了打？[看换坦衔接](guide.md#换坦衔接)　·　[查近五把重复问题](guide.md#近期场次)　·　[导出团长复盘图](guide.md#分享复盘)

**[下载最新版 · Windows x64](https://github.com/QQ-Kevin/Golden-Gaze-Releases/releases/latest)**　·　[图文使用说明](guide.md)　·　[16 张匿名实战截图](raid.md)　·　[第一次使用](#第一次使用)　·　[实战案例](#实战案例)

[![魔兽世界 · 国服无限服 | 火眼金睛 · 谁在摸鱼？谁在救场？团队复盘 · 机制分析 · 个人提升](images/golden-gaze-hero.png)](images/golden-gaze-hero.png)

## 深穴换坦复盘

在「坦克防护」点「换坦衔接」，选择阿梅斯拉克斯的「水晶破坏者」。每轮都能看到嘲讽出手时间、是否命中、接手队员何时吃到第一刀。中途有其他队员阵亡时，点「死亡详情」查致命一击。

[![模拟战斗中的换坦记录，嘲讽免疫和另一名队员的致命近战分别列出](images/swaps.png)](guide.md#换坦衔接)

上图为模拟战斗。另可[逐轮查看深穴八场首领战](guide.md#深穴逐轮复盘)，或在「复盘要点」选好坦克和机制轮次，生成匿名 PNG 发给团队。

## 软件截图

海加尔峰和奥妮克希亚的巢穴实战，角色名已替换为队员编号。点图可放大。**[打开完整实战图册](raid.md)**

| [**召唤转火**](guide.md#召唤转火) · 第一波谁先打？ | [**黑龙复盘**](guide.md#黑龙复盘) · 哪轮吐息最险？ |
| --- | --- |
| [![第一波荆棘的队员贡献](images/raid/thorns-wave.png)](images/raid/thorns-wave.png) | [![奥妮克希亚四轮吐息](images/raid/breaths.png)](images/raid/breaths.png) |
| 第一波有 **13 人**出手，合计 **63,597** 点伤害。点左侧波次，查看队员首击时间和前 5 秒伤害。 | 四轮吐息各有 **3、0、1、3** 次致命命中。第二轮同期阵亡的三名队员，致命技能都是火球术。 |

## 实战案例

[**海加尔峰** · 6 波荆棘，谁先转火救人？](raid.md#海山转火)　·　[**奥妮克希亚** · 吐息时倒下，最后一击是什么？](raid.md#黑龙减员)

<p align="center">
  <a href="images/raid/hyjal-banner.png"><img src="images/raid/hyjal-banner.png" width="77%" alt="海加尔峰实战横幅，6 波荆棘，30 根全打到！"></a>
  <a href="images/raid/onyxia-poster.png"><img src="images/raid/onyxia-poster.png" width="20.5%" alt="奥妮克希亚实战海报，4 次吐息，7 次致命命中"></a>
</p>

## 团队配合

### 光环覆盖

**坦克身上的灵感和先祖坚韧，分别是谁给的？** 这场黑龙战里，队员 07 和 26 提供了灵感，队员 34 和 31 提供了先祖坚韧。坦克接怪 234.04 秒，其中 103.41 秒至少有一种生效，合计覆盖 **44.2%**。多人重叠的时间只算一次。

**悬停查施加者**　选中「灵感 / 先祖任一」，鼠标停在「承伤队员」的坦克名字上，就能对照总覆盖率和每个人的贡献。

[![鼠标停在坦克队员 01 的名字上，弹出灵感和先祖坚韧的总覆盖率、4 名施加者明细及受击时覆盖次数](images/raid/tank-hover.gif)](images/raid/tank-hover.gif)

在[坦克防护](guide.md#坦克防护)里选中坦克，把鼠标移到下方效果行的「施加者」列，就能看分人明细。[放大看静态明细](images/raid/aura-providers.png)　·　[按施加者筛选其他光环](guide.md#按施加者查看光环)

### 承伤与治疗

| [**坦克防护**](guide.md#坦克防护) · 挨打时有增益吗？ | [**治疗衔接**](guide.md#治疗衔接) · 血线掉下去谁先抬血？ |
| --- | --- |
| [![灵感和先祖类增益的施加者、覆盖和空档](images/raid/guard.png)](images/raid/guard.png) | [![全团治疗衔接和低血量首疗](images/raid/care.png)](images/raid/care.png) |
| 坦克受到黑龙近战伤害 70 次，其中 **31 次**有灵感或先祖坚韧（**44.3%**）。悬停时间轴，查那一刻是谁给的。 | 记录到 **34 次**符合条件的低血量首疗。点队员查治疗落点，结合采样和分工核对。 |

## 个人手法

**切割断了 74.9 秒，就一定能补吗？** 队员 12 期间打过黑龙和雏龙，这段被归入「待核对」。另一次 15.9 秒的空档里用了两次刺骨，可以结合连击点和能量检查终结技选择。[了解提升建议的判断条件](guide.md#提升建议)

[![队员 12 的两次切割空档，一次建议回看，另一次因多个目标待核对](images/raid/context.png)](images/raid/context.png)

## 第一次使用

1. **下载并启动。** 在[下载页](https://github.com/QQ-Kevin/Golden-Gaze-Releases/releases/latest)选 `portable.zip`，完整解压后双击 `火眼金睛.exe`。想从开始菜单启动可选 `setup.msi`。两个包任选其一，均自带运行库。[安装与校验](guide.md#安装与更新)
2. **先用演示数据试一次。** 在左下角选「奥妮克希亚」第 2 把，点伤害榜的「青岚」。下方能看到寒冰箭占 **69.5%**，点命中率可查判定明细。在上方曲线拖选几秒，右键恢复整场。
3. **换成自己的战斗。** 按 **Ctrl+O** 或拖入游戏 `Logs` 文件夹里的 `WoWCombatLog*.txt`，再选副本和第几把。[还没有日志？从这里开始记录](guide.md#记录与打开日志)

已安装 v0.20.0 或 v0.20.4 分享版的玩家可点右下角版本号检查更新。v0.19.11 及更早版本需先[手动升级一次](guide.md#安装与更新)。检查更新时会连接 GitHub，战斗日志在本机分析。

[回到截图](#软件截图)　·　[更多图解](raid.md)　·　[安装与更新](guide.md#安装与更新)　·　[下载最新版](https://github.com/QQ-Kevin/Golden-Gaze-Releases/releases/latest)
