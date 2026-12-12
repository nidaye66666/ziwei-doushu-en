# Zi Wei Dou Shu — English Translation Terms (v1)

This is the single source of truth for all user-visible English copy in the site.
Rule: **one Chinese term → exactly one English rendering, site-wide. No synonyms.**

Translation convention (matches the project's existing `SHIER_SHEN_EN` table in
`lib/ziwei/shier-shen.ts`): divination proper nouns use **pinyin** (capitalized words,
no tone marks); ordinary UI words use plain English. Pinyin keeps the terms searchable
and consistent with the English AI prompt (`Keep divination proper nouns as pinyin+English`).
Code comments, variable names and API field names stay in Chinese and are out of scope.

---

## 1. Major stars — 十四主星 (source: `lib/ziwei/constants.ts` STAR_DESCRIPTIONS)

| 中文 | English |
|---|---|
| 紫微 | Zi Wei |
| 天机 | Tian Ji |
| 太阳 | Tai Yang |
| 武曲 | Wu Qu |
| 天同 | Tian Tong |
| 廉贞 | Lian Zhen |
| 天府 | Tian Fu |
| 太阴 | Tai Yin |
| 贪狼 | Tan Lang |
| 巨门 | Ju Men |
| 天相 | Tian Xiang |
| 天梁 | Tian Liang |
| 七杀 | Qi Sha |
| 破军 | Po Jun |

## 2. Auxiliary / lucky / sha / minor stars — 辅星·吉星·煞星·杂曜

| 中文 | English |
|---|---|
| 文昌 | Wen Chang |
| 文曲 | Wen Qu |
| 左辅 | Zuo Fu |
| 右弼 | You Bi |
| 天魁 | Tian Kui |
| 天钺 | Tian Yue |
| 禄存 | Lu Cun |
| 天马 | Tian Ma |
| 地空 | Di Kong |
| 地劫 | Di Jie |
| 火星 | Huo Xing |
| 铃星 | Ling Xing |
| 擎羊 | Qing Yang |
| 陀罗 | Tuo Luo |
| 红鸾 | Hong Luan |
| 天喜 | Tian Xi |
| 孤辰 | Gu Chen |
| 寡宿 | Gua Su |
| 八座 | Ba Zuo |
| 台辅 | Tai Fu |
| 封诰 | Feng Gao |
| 恩光 | En Guang |
| 天贵 | Tian Gui |
| 龙池 | Long Chi |
| 凤阁 | Feng Ge |
| 天才 | Tian Cai |
| 天寿 | Tian Shou |
| 三台 | San Tai |

## 3. Palaces — 宫位 (source: `lib/ziwei/constants.ts` PALACE_NAMES_ORDER)

| 中文 | English |
|---|---|
| 命宫 | Fate Palace |
| 兄弟宫 | Siblings Palace |
| 夫妻宫 | Spouse Palace |
| 子女宫 | Children Palace |
| 财帛宫 | Wealth Palace |
| 疾厄宫 | Health Palace |
| 迁移宫 | Travel Palace |
| 交友宫 / 仆役宫 | Friends Palace |
| 官禄宫 | Career Palace |
| 田宅宫 | Property Palace |
| 福德宫 | Fortune Palace |
| 父母宫 | Parents Palace |
| 身宫 | Body Palace |

When the suffix 宫 is stripped for compactness (e.g. `palaceName.replace('宫','')`),
use the base name without " Palace": 命→Fate, 兄弟→Siblings, 夫妻→Spouse, 子女→Children,
财帛→Wealth, 疾厄→Health, 迁移→Travel, 交友/仆役→Friends, 官禄→Career, 田宅→Property,
福德→Fortune, 父母→Parents, 身→Body.

## 4. Four Transformations — 四化

| 中文 | English (short form) | English (full form) |
|---|---|---|
| 禄 | Lu | 化禄 = Hua Lu (Prosperity) |
| 权 | Quan | 化权 = Hua Quan (Power) |
| 科 | Ke | 化科 = Hua Ke (Renown) |
| 忌 | Ji | 化忌 = Hua Ji (Affliction) |

The badge labels (禄/权/科/忌) render as **Lu / Quan / Ke / Ji**; inline prose
(化禄 etc.) renders as **Hua Lu / Hua Quan / Hua Ke / Hua Ji**.

## 5. Five Elements & element phases — 五行与五行局

| 中文 | English |
|---|---|
| 金 | Metal |
| 木 | Wood |
| 水 | Water |
| 火 | Fire |
| 土 | Earth |
| 水二局 | Water II |
| 木三局 | Wood III |
| 金四局 | Metal IV |
| 土五局 | Earth V |
| 火六局 | Fire VI |
| 纳音五行 | Na Yin Five Elements |

## 6. Time & cycles — 大限·流年·时辰·干支

| 中文 | English |
|---|---|
| 命盘 / 本命 | Chart / Natal |
| 大限 | Decade Fortune |
| 流年 | Annual Fortune |
| 本命盘 | Natal Chart |
| 起盘 | Cast Chart |
| 重新起盘 | Recast Chart |
| 合盘 | Compatibility |
| 子时 / 丑时 / 寅时 / 卯时 / 辰时 / 巳时 / 午时 / 未时 / 申时 / 酉时 / 戌时 / 亥时 | Zi Hour / Chou Hour / Yin Hour / Mao Hour / Chen Hour / Si Hour / Wu Hour / Wei Hour / Shen Hour / You Hour / Xu Hour / Hai Hour |
| 甲·乙·丙·丁·戊·己·庚·辛·壬·癸 | Jia·Yi·Bing·Ding·Wu·Ji·Geng·Xin·Ren·Gui |
| 子·丑·寅·卯·辰·巳·午·未·申·酉·戌·亥 | Zi·Chou·Yin·Mao·Chen·Si·Wu·Wei·Shen·You·Xu·Hai |
| 真太阳时 | True Solar Time |
| 出生时间 | Birth Time |
| 出生日期 | Birth Date |
| 出生地点 | Birthplace |
| 性别 | Gender |
| 男命 / 女命 | Male chart / Female chart |

## 7. Star brightness — 亮度

| 中文 | English |
|---|---|
| 庙旺 | Bright |
| 落陷 | Dim |
| 平和 | Moderate |
| 空宫 | Empty Palace |

## 8. Pattern names — 格局名 (source: `lib/ziwei/patterns*.ts`)

Pattern names use pinyin, with "Ge" kept where the Chinese name ends in 格.
The suffix-free names are transliterated syllable by syllable.

| 中文 | English |
|---|---|
| 一生孤贫 | Yi Sheng Gu Pin |
| 七杀朝斗 | Qi Sha Chao Dou |
| 三奇加会 | San Qi Jia Hui |
| 两重华盖 | Liang Chong Hua Gai |
| 刑囚夹印 | Xing Qiu Jia Yin |
| 化权入官 | Hua Quan Ru Guan |
| 化禄入财 | Hua Lu Ru Cai |
| 双禄朝垣 | Shuang Lu Chao Yuan |
| 吉凶相伴 | Ji Xiong Xiang Ban |
| 君子在野 | Jun Zi Zai Ye |
| 君臣庆会 | Jun Chen Qing Hui |
| 坐贵向贵 | Zuo Gui Xiang Gui |
| 天同天梁格 | Tian Tong Tian Liang Ge |
| 巨日同宫 | Ju Ri Tong Gong |
| 巨机居卯 | Ju Ji Ju Mao |
| 巨火羊 | Ju Huo Yang |
| 府相朝垣 | Fu Xiang Chao Yuan |
| 廉杀羊 | Lian Sha Yang |
| 廉贞天相格 | Lian Zhen Tian Xiang Ge |
| 文星暗拱 | Wen Xing An Gong |
| 日出扶桑 | Ri Chu Fu Sang |
| 日月同临 | Ri Yue Tong Lin |
| 日月同宫 | Ri Yue Tong Gong |
| 日月夹命 | Ri Yue Jia Ming |
| 日月夹财 | Ri Yue Jia Cai |
| 日月并明 | Ri Yue Bing Ming |
| 日月照璧 | Ri Yue Zhao Bi |
| 日月藏辉 | Ri Yue Cang Hui |
| 昌曲夹命 | Chang Qu Jia Ming |
| 明珠出海 | Ming Zhu Chu Hai |
| 明禄暗禄 | Ming Lu An Lu |
| 月生沧海 | Yue Sheng Cang Hai |
| 月落亥宫 | Yue Luo Hai Gong |
| 机月同梁 | Ji Yue Tong Liang |
| 机月同梁三星会 | Ji Yue Tong Liang San Xing Hui |
| 杀破狼 | Sha Po Lang |
| 权禄生逢 | Quan Lu Sheng Feng |
| 枯木逢春 | Ku Mu Feng Chun |
| 步数无依 | Bu Shu Wu Yi |
| 武曲七杀 | Wu Qu Qi Sha |
| 武曲守垣 | Wu Qu Shou Yuan |
| 武贪格 | Wu Tan Ge |
| 水上驾星 | Shui Shang Jia Xing |
| 火铃夹命 | Huo Ling Jia Ming |
| 生不逢时 | Sheng Bu Feng Shi |
| 石中隐玉 | Shi Zhong Yin Yu |
| 禄衰马困 | Lu Shuai Ma Kun |
| 禄逢两杀 | Lu Feng Liang Sha |
| 禄马佩印 | Lu Ma Pei Yin |
| 科明暗禄 | Ke Ming An Lu |
| 科权双会 | Ke Quan Shuang Hui |
| 科权禄拱 | Ke Quan Lu Gong |
| 空劫夹命 | Kong Jie Jia Ming |
| 紫府同宫 | Zi Fu Tong Gong |
| 紫府朝垣 | Zi Fu Chao Yuan |
| 紫微入命 | Zi Wei Ru Ming |
| 羊刃入庙 | Yang Ren Ru Miao |
| 羊陀夹忌 | Yang Tuo Jia Ji |
| 荫印拱身 | Yin Yin Gong Shen |
| 衣锦还乡 | Yi Jin Huan Xiang |
| 财与囚仇 | Cai Yu Qiu Chou |
| 财印夹禄 | Cai Yin Jia Lu |
| 财禄夹马 | Cai Lu Jia Ma |
| 财荫夹印 | Cai Yin Jia Yin |
| 贪火相逢 | Tan Huo Xiang Feng |
| 辅弼同会 | Fu Bi Tong Hui |
| 辅弼夹命 | Fu Bi Jia Ming |
| 辅弼拱主 | Fu Bi Gong Zhu |
| 金灿光辉 | Jin Can Guang Hui |
| 金舆扶驾 | Jin Yu Fu Jia |
| 铃昌陀武 | Ling Chang Tuo Wu |
| 锦上添花 | Jin Shang Tian Hua |
| 阳梁昌禄 | Yang Liang Chang Lu |
| 风云际会 | Feng Yun Ji Hui |
| 马头带剑 | Ma Tou Dai Jian |
| 马头带箭 | Ma Tou Dai Jian |
| 马落空亡 | Ma Luo Kong Wang |
| 魁钺同会 | Kui Yue Tong Hui |
| 魁钺夹命 | Kui Yue Jia Ming |

> Note: 马头带剑 and 马头带箭 are two distinct pattern IDs but share the same pinyin
> rendering "Ma Tou Dai Jian" — this is intentional (one reading per name, no new synonym).

## 9. Common UI labels — 通用界面词

These are translated in plain English (not pinyin) wherever they appear as buttons,
headings, form labels, metadata or ARIA labels.

| 中文 | English |
|---|---|
| 紫微命盘 | Zi Wei Chart |
| 紫微斗数 | Zi Wei Dou Shu |
| 紫微斗数命盘 | Zi Wei Dou Shu Chart |
| 紫微研究 | Zi Wei Research |
| 倪海厦 / 倪师 | Ni Haixia / Master Ni |
| 天纪 / 地纪 / 人纪 | Tian Ji / Di Ji / Ren Ji |
| 排盘体系 | Charting System |
| 命盘呈现 | Chart Presentation |
| AI 解读 | AI Interpretation |
| 格局识别 | Pattern Detection |
| 知识库 | Knowledge Base |
| 古籍原典库 | Classics Library |
| 首页 | Home |
| 返回 / 返回首页 | Back / Back to Home |
| 立即起盘 / 免费起盘 | Cast Chart Now / Cast Free Chart |
| 开始合盘分析 | Start Compatibility Analysis |
| 合盘分析 | Compatibility Analysis |
| 立即解读 | Interpret |
| 继续追问 | Ask More |
| 搜索 | Search |
| 服务条款 | Terms of Service |
| 隐私政策 | Privacy Policy |
| 主题切换 | Toggle Theme |
| 亮色 / 暗色 | Light / Dark |
| 仅供学习参考 | For study and reference only |
| 命运掌握在自己手中 | Your destiny is in your own hands |
