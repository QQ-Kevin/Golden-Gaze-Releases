# 火眼金睛 · 《魔兽世界》国服无限服战斗复盘工具

**[每波谁先转火？](#实战案例)　[吐息时倒下，死因是什么？](raid.md#黑龙减员)　[谁给坦克上了灵感？](#光环覆盖)　[切割断了，有机会补吗？](#个人手法)**

拖入游戏战斗日志就能在本机复盘，无需上传日志。没有日志也可以先打开「演示数据」。

**[下载最新版 · Windows x64](https://github.com/QQ-Kevin/Golden-Gaze-Releases/releases/latest)**　·　[第一次使用](#第一次使用)　·　[图文使用说明](guide.md)　·　[16 张匿名实战截图](raid.md)

[![魔兽世界 · 国服无限服 | 火眼金睛 · 谁在摸鱼？谁在救场？团队复盘 · 机制分析 · 个人提升](https://raw.githubusercontent.com/QQ-Kevin/Golden-Gaze-Releases/v0.20.17/images/golden-gaze-hero.png)](images/golden-gaze-hero.png)

## 实战案例

以下截图来自海加尔峰和奥妮克希亚的巢穴，角色名已替换为队员编号。点图可放大。

| [**海山转火**](guide.md#召唤转火) · 每波荆棘谁先打、谁打得多？ | [**黑龙减员**](guide.md#黑龙复盘) · 吐息时倒下，真是吐息打死的吗？ |
| --- | --- |
| 6 波、30 根荆棘。第一波 **13 人**出手，共打了 **63,597** 点伤害。选一波就能看每个人的首击时间、前 5 秒伤害和总伤害。 | 第二轮吐息期间倒了 **3 人**，最后一击**全是火球术**。按轮次看吐息命中，再回到死亡记录，逐笔核对伤害和治疗。 |
| [![第一波荆棘的队员贡献、首击时间和伤害排名](https://raw.githubusercontent.com/QQ-Kevin/Golden-Gaze-Releases/v0.20.17/images/raid/thorns-wave.png)](images/raid/thorns-wave.png) | [![奥妮克希亚四轮吐息，第二轮没有吐息致命命中](https://raw.githubusercontent.com/QQ-Kevin/Golden-Gaze-Releases/v0.20.17/images/raid/breaths.png)](images/raid/breaths.png) |
| [对比第 4 把灭团和第 5 把击杀](raid.md#海山转火) | [回看走位、两发火球和中间的一次急救](raid.md#黑龙减员) |

## 光环覆盖

**坦克挨打时，灵感或先祖坚韧在吗？** 这场黑龙战里，坦克接怪期间的合计覆盖率为 **44.2%**。黑龙打出 70 次近战伤害，其中 **31 次**至少有一种增益生效。

在[坦克防护](guide.md#坦克防护)里选「灵感 / 先祖任一」，**鼠标停在坦克名字上**，就能看到每个人给了什么、覆盖了多久。队员 34 的先祖坚韧覆盖了 **19.2%** 的接怪时间，队员 07 的灵感覆盖了 **13.4%**。合计时重叠部分只算一次。

[![鼠标停在坦克队员 01 的名字上，弹出灵感和先祖坚韧的总覆盖率、4 名施加者明细及受击时覆盖次数](https://raw.githubusercontent.com/QQ-Kevin/Golden-Gaze-Releases/v0.20.17/images/raid/tank-hover.gif)](images/raid/tank-hover.gif)

[放大看 4 名施加者的明细](images/raid/aura-providers.png)　·　[按施加者筛选其他光环](guide.md#按施加者查看光环)　·　[血线掉下去，谁先抬了一口？](raid.md#团队配合)

## 个人手法

**切割断了 74.9 秒和 15.9 秒，先看哪一段？** 队员 12 在较短的空档里用了两次刺骨，值得先回看当时的连击点和能量。较长的那段里，他打过黑龙和雏龙，系统把它单列为「待核对」，方便结合转火分工判断。[查看提升建议的判断条件](guide.md#提升建议)

[![队员 12 的两次切割空档，一次建议回看，另一次因多个目标待核对](https://raw.githubusercontent.com/QQ-Kevin/Golden-Gaze-Releases/v0.20.17/images/raid/context.png)](images/raid/context.png)

[查看技能占比和命中率](guide.md#命中率)　·　[合并 55 只雏龙看伤害](raid.md#个人手法)　·　[对照施法时间轴](guide.md#施法时间轴)

<details>
<summary>海加尔峰与黑龙实战海报</summary>

<p align="center">
  <a href="images/raid/hyjal-banner.png"><img src="https://raw.githubusercontent.com/QQ-Kevin/Golden-Gaze-Releases/v0.20.17/images/raid/hyjal-banner.png" width="77%" alt="海加尔峰实战横幅，6 波荆棘，30 根全打到！"></a>
  <a href="images/raid/onyxia-poster.png"><img src="https://raw.githubusercontent.com/QQ-Kevin/Golden-Gaze-Releases/v0.20.17/images/raid/onyxia-poster.png" width="20.5%" alt="奥妮克希亚实战海报，4 次吐息，7 次致命命中"></a>
</p>

</details>

## 第一次使用

1. **下载并启动。** 在[下载页](https://github.com/QQ-Kevin/Golden-Gaze-Releases/releases/latest)选 `portable.zip`，完整解压后双击 `火眼金睛.exe`。想从开始菜单启动可选 `setup.msi`。两个包任选其一，均自带运行库。[安装与校验](guide.md#安装与更新)
2. **先用演示数据试一次。** 在左下角选「奥妮克希亚」第 2 把，点伤害榜的「青岚」。下方能看到寒冰箭占 **69.5%**，点命中率可查判定明细。在上方曲线拖选几秒，右键恢复整场。
3. **换成自己的战斗。** 按 **Ctrl+O** 或拖入游戏 `Logs` 文件夹里的 `WoWCombatLog*.txt`，再选副本和第几把。[还没有日志？从这里开始记录](guide.md#记录与打开日志)

从 v0.20.0 起，分享版可点右下角版本号检查更新。v0.19.11 及更早版本需先[手动升级一次](guide.md#安装与更新)。检查更新时会连接 GitHub。

v0.20.18 新增[可选使用统计](guide.md#可选使用统计)，默认关闭。愿意帮助改进复盘功能的玩家，可点右下角「使用统计」了解详情并自主开启，随时可以关闭。战斗日志始终在本机分析。

[回到实战案例](#实战案例)　·　[更多图解](raid.md)　·　[安装与更新](guide.md#安装与更新)　·　[下载最新版](https://github.com/QQ-Kevin/Golden-Gaze-Releases/releases/latest)
