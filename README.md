# 火眼金睛 · 《魔兽世界》国服无限服战斗复盘工具

导入本地战斗日志，查每波转火伤害，回看倒坦前 10 秒，找出自己的施法空档。

**[下载最新版 · Windows x64](https://github.com/QQ-Kevin/Golden-Gaze-Releases/releases/latest)**　·　**[图文使用说明](guide.md)**　·　[第一次使用](#第一次使用)　·　[软件截图](#软件截图)　·　[保存团群海报](https://raw.githubusercontent.com/QQ-Kevin/Golden-Gaze-Releases/main/images/poster.png)

![火眼金睛 · 魔兽世界国服无限服战斗复盘 · 谁在摸鱼？](images/golden-gaze.png)

## 第一次使用

1. **下载并启动。** 在[下载页](https://github.com/QQ-Kevin/Golden-Gaze-Releases/releases/latest)选 `portable.zip`，完整解压后双击 `火眼金睛.exe`。想从开始菜单启动可选 `setup.msi`。两个包任选其一，均自带运行库。[安装与校验](guide.md#安装与更新)
2. **先用演示数据试一次。** 在左下角选「奥妮克希亚」第 2 把，点伤害榜的「青岚」。下方能看到寒冰箭占 **69.5%**，点命中率可查判定明细。在上方曲线拖选几秒，右键恢复整场。
3. **换成自己的战斗。** 按 **Ctrl+O** 或拖入游戏 `Logs` 文件夹里的 `WoWCombatLog*.txt`，再选副本和第几把。[还没有日志？从这里开始记录](guide.md#记录与打开日志)

**v0.20.0**　[点名字查连续减员](guide.md#排查灭团)　·　[看荆棘救援和逐波伤害](guide.md#召唤转火)　·　[对比多目标血量](guide.md#多目标血量)

本版起支持自动检查更新。点右下角版本号可手动检查或关闭自动检查。v0.19.11 及更早版本需要先[手动升级一次](guide.md#安装与更新)。

[![本场排名，左下选场次，中间选队员，下方看技能占比和命中率](images/home.png)](images/home.png)

## 软件截图

下图来自分享版的模拟战斗。点截图看大图，点功能名看操作步骤。

| [![全团一起变强 · 转火配合与坦克防护](images/team.png)](#团队配合) | [![练好每一招 · 技能间隔与增益覆盖](images/technique.png)](#个人手法) |
| --- | --- |
| [**死亡分析**](guide.md#排查灭团) · 倒地前 10 秒，谁打了最后一下？ | [**施法时间轴**](guide.md#施法时间轴) · 哪次读条被打断了？ |
| [![死亡分析，回查伤害、治疗、吸收和阵亡前光环](images/deathreview.png)](images/deathreview.png) | [![施法时间轴，查看起手、成功、失败与被打断](images/casttracks.png)](images/casttracks.png) |
| [**走位回放**](guide.md#走位回放) · 出机制时，队员站在哪？ | [**首领对比**](guide.md#对比与汇总) · 同一段时间，两把差在哪？ |
| [![走位回放，按职业颜色追踪队员](images/replay.png)](images/replay.png) | [![首领对比，将灭团和击杀场次按时间对齐](images/pair.png)](images/pair.png) |

## 团队配合

| [**逐波查转火**](guide.md#召唤转火) | [**核对坦克防护**](guide.md#坦克防护) |
| --- | --- |
| [![第 1 波荆棘的首击时间和伤害排名](images/thorns-wave.png)](images/thorns-wave.png) | [![灵感与先祖之力的覆盖率和承伤明细](images/guard.png)](images/guard.png) |
| 按 **Ctrl+K** 搜「藤蔓」，选「波次对比」再点第 1 波。队员 01 在 **0.1 秒**时率先命中，队员 02 打出了本波 **75%** 的伤害。 | 按 **Ctrl+K** 搜「灵感」，选承伤队员。全程覆盖 **40%**，首领近战造成伤害的 6 次里有 **3 次**带增益。勾「只看未覆盖」查具体时刻。 |

## 个人手法

在伤害榜选队员，点技能表旁的「提升建议」。图中两次影袭相隔 **7 秒**，中间用了 6 次剔骨。点「查看事件」核对动作顺序，再看切割中断的 **5 秒**里能否提前留出资源。[跟着图解查一次技能空档](guide.md#提升建议)

[![个人提升建议，查看转火、切割空档和影袭间隔](images/practice.png)](images/practice.png)

**分享复盘**　到「复盘要点」点「导出匿名报告」。截图前勾选「隐藏姓名」并检查文件名，避免公开真实日志。[更多操作和快捷键](guide.md#快捷键)

[回到第一步](#第一次使用)　·　[图文使用说明](guide.md)　·　[下载最新版](https://github.com/QQ-Kevin/Golden-Gaze-Releases/releases/latest)
