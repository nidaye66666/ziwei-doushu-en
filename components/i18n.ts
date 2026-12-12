/**
 * Display-layer English translation (v1).
 *
 * Kept OUTSIDE lib/: the red line forbids touching lib/, so Chinese values
 * produced by the charting engine are translated here at the point of display.
 * Pure view-layer lookup — does not alter chart data, algorithms, routes or
 * API fields. All renderings match docs/translation-terms.md exactly.
 */

export const STAR_NAMES: Record<string, string> = {
  紫微: 'Zi Wei', 天机: 'Tian Ji', 太阳: 'Tai Yang', 武曲: 'Wu Qu',
  天同: 'Tian Tong', 廉贞: 'Lian Zhen', 天府: 'Tian Fu', 太阴: 'Tai Yin',
  贪狼: 'Tan Lang', 巨门: 'Ju Men', 天相: 'Tian Xiang', 天梁: 'Tian Liang',
  七杀: 'Qi Sha', 破军: 'Po Jun',
  文昌: 'Wen Chang', 文曲: 'Wen Qu', 左辅: 'Zuo Fu', 右弼: 'You Bi',
  天魁: 'Tian Kui', 天钺: 'Tian Yue', 禄存: 'Lu Cun', 天马: 'Tian Ma',
  地空: 'Di Kong', 地劫: 'Di Jie', 火星: 'Huo Xing', 铃星: 'Ling Xing',
  擎羊: 'Qing Yang', 陀罗: 'Tuo Luo', 红鸾: 'Hong Luan', 天喜: 'Tian Xi',
  孤辰: 'Gu Chen', 寡宿: 'Gua Su', 八座: 'Ba Zuo', 台辅: 'Tai Fu',
  封诰: 'Feng Gao', 恩光: 'En Guang', 天贵: 'Tian Gui', 龙池: 'Long Chi',
  凤阁: 'Feng Ge', 天才: 'Tian Cai', 天寿: 'Tian Shou', 三台: 'San Tai',
};

export const PALACE_NAMES: Record<string, string> = {
  命宫: 'Fate Palace', 兄弟宫: 'Siblings Palace', 夫妻宫: 'Spouse Palace',
  子女宫: 'Children Palace', 财帛宫: 'Wealth Palace', 疾厄宫: 'Health Palace',
  迁移宫: 'Travel Palace', 交友宫: 'Friends Palace', 仆役宫: 'Friends Palace',
  官禄宫: 'Career Palace', 田宅宫: 'Property Palace', 福德宫: 'Fortune Palace',
  父母宫: 'Parents Palace', 身宫: 'Body Palace',
};

/** Palace base names (used where code calls replace('宫','')). */
export const PALACE_BASE: Record<string, string> = {
  命: 'Fate', 兄弟: 'Siblings', 夫妻: 'Spouse', 子女: 'Children',
  财帛: 'Wealth', 疾厄: 'Health', 迁移: 'Travel', 交友: 'Friends', 仆役: 'Friends',
  官禄: 'Career', 田宅: 'Property', 福德: 'Fortune', 父母: 'Parents', 身: 'Body',
};

export const SIHUA_SHORT: Record<string, string> = { 禄: 'Lu', 权: 'Quan', 科: 'Ke', 忌: 'Ji' };
export const SIHUA_FULL: Record<string, string> = {
  化禄: 'Hua Lu', 化权: 'Hua Quan', 化科: 'Hua Ke', 化忌: 'Hua Ji',
};

export const ELEMENTS: Record<string, string> = {
  金: 'Metal', 木: 'Wood', 水: 'Water', 火: 'Fire', 土: 'Earth',
};

export const JU_NAMES: Record<string, string> = {
  水二局: 'Water II', 木三局: 'Wood III', 金四局: 'Metal IV',
  土五局: 'Earth V', 火六局: 'Fire VI',
};

export const STEMS_ZH: Record<string, string> = {
  甲: 'Jia', 乙: 'Yi', 丙: 'Bing', 丁: 'Ding', 戊: 'Wu', 己: 'Ji',
  庚: 'Geng', 辛: 'Xin', 壬: 'Ren', 癸: 'Gui',
};

export const BRANCHES_ZH: Record<string, string> = {
  子: 'Zi', 丑: 'Chou', 寅: 'Yin', 卯: 'Mao', 辰: 'Chen', 巳: 'Si',
  午: 'Wu', 未: 'Wei', 申: 'Shen', 酉: 'You', 戌: 'Xu', 亥: 'Hai',
};

export const BRIGHTNESS: Record<string, string> = {
  庙旺: 'Bright', 落陷: 'Dim', 平和: 'Moderate', 空宫: 'Empty Palace',
};

export const PATTERNS: Record<string, string> = {
  一生孤贫: 'Yi Sheng Gu Pin', 七杀朝斗: 'Qi Sha Chao Dou', 三奇加会: 'San Qi Jia Hui',
  两重华盖: 'Liang Chong Hua Gai', 刑囚夹印: 'Xing Qiu Jia Yin', 化权入官: 'Hua Quan Ru Guan',
  化禄入财: 'Hua Lu Ru Cai', 双禄朝垣: 'Shuang Lu Chao Yuan', 吉凶相伴: 'Ji Xiong Xiang Ban',
  君子在野: 'Jun Zi Zai Ye', 君臣庆会: 'Jun Chen Qing Hui', 坐贵向贵: 'Zuo Gui Xiang Gui',
  天同天梁格: 'Tian Tong Tian Liang Ge', 巨日同宫: 'Ju Ri Tong Gong', 巨机居卯: 'Ju Ji Ju Mao',
  巨火羊: 'Ju Huo Yang', 府相朝垣: 'Fu Xiang Chao Yuan', 廉杀羊: 'Lian Sha Yang',
  廉贞天相格: 'Lian Zhen Tian Xiang Ge', 文星暗拱: 'Wen Xing An Gong', 日出扶桑: 'Ri Chu Fu Sang',
  日月同临: 'Ri Yue Tong Lin', 日月同宫: 'Ri Yue Tong Gong', 日月夹命: 'Ri Yue Jia Ming',
  日月夹财: 'Ri Yue Jia Cai', 日月并明: 'Ri Yue Bing Ming', 日月照璧: 'Ri Yue Zhao Bi',
  日月藏辉: 'Ri Yue Cang Hui', 昌曲夹命: 'Chang Qu Jia Ming', 明珠出海: 'Ming Zhu Chu Hai',
  明禄暗禄: 'Ming Lu An Lu', 月生沧海: 'Yue Sheng Cang Hai', 月落亥宫: 'Yue Luo Hai Gong',
  机月同梁: 'Ji Yue Tong Liang', 机月同梁三星会: 'Ji Yue Tong Liang San Xing Hui',
  杀破狼: 'Sha Po Lang', 权禄生逢: 'Quan Lu Sheng Feng', 枯木逢春: 'Ku Mu Feng Chun',
  步数无依: 'Bu Shu Wu Yi', 武曲七杀: 'Wu Qu Qi Sha', 武曲守垣: 'Wu Qu Shou Yuan',
  武贪格: 'Wu Tan Ge', 水上驾星: 'Shui Shang Jia Xing', 火铃夹命: 'Huo Ling Jia Ming',
  生不逢时: 'Sheng Bu Feng Shi', 石中隐玉: 'Shi Zhong Yin Yu', 禄衰马困: 'Lu Shuai Ma Kun',
  禄逢两杀: 'Lu Feng Liang Sha', 禄马佩印: 'Lu Ma Pei Yin', 科明暗禄: 'Ke Ming An Lu',
  科权双会: 'Ke Quan Shuang Hui', 科权禄拱: 'Ke Quan Lu Gong', 空劫夹命: 'Kong Jie Jia Ming',
  紫府同宫: 'Zi Fu Tong Gong', 紫府朝垣: 'Zi Fu Chao Yuan', 紫微入命: 'Zi Wei Ru Ming',
  羊刃入庙: 'Yang Ren Ru Miao', 羊陀夹忌: 'Yang Tuo Jia Ji', 荫印拱身: 'Yin Yin Gong Shen',
  衣锦还乡: 'Yi Jin Huan Xiang', 财与囚仇: 'Cai Yu Qiu Chou', 财印夹禄: 'Cai Yin Jia Lu',
  财禄夹马: 'Cai Lu Jia Ma', 财荫夹印: 'Cai Yin Jia Yin', 贪火相逢: 'Tan Huo Xiang Feng',
  辅弼同会: 'Fu Bi Tong Hui', 辅弼夹命: 'Fu Bi Jia Ming', 辅弼拱主: 'Fu Bi Gong Zhu',
  金灿光辉: 'Jin Can Guang Hui', 金舆扶驾: 'Jin Yu Fu Jia', 铃昌陀武: 'Ling Chang Tuo Wu',
  锦上添花: 'Jin Shang Tian Hua', 阳梁昌禄: 'Yang Liang Chang Lu', 风云际会: 'Feng Yun Ji Hui',
  马头带剑: 'Ma Tou Dai Jian', 马头带箭: 'Ma Tou Dai Jian', 马落空亡: 'Ma Luo Kong Wang',
  魁钺同会: 'Kui Yue Tong Hui', 魁钺夹命: 'Kui Yue Jia Ming',
};

/** Translate one term. Unknown input passes through unchanged. */
export function tTerm(s: string): string {
  if (!s) return s;
  return PALACE_NAMES[s] || STAR_NAMES[s] || PATTERNS[s] || SIHUA_FULL[s] ||
    SIHUA_SHORT[s] || JU_NAMES[s] || ELEMENTS[s] || BRIGHTNESS[s] ||
    STEMS_ZH[s] || BRANCHES_ZH[s] || s;
}

/** Translate a palace name with or without the 宫 suffix. */
export function tPalace(p: string | undefined): string {
  if (!p) return '';
  if (PALACE_NAMES[p]) return PALACE_NAMES[p];
  const base = p.endsWith('宫') ? p.slice(0, -1) : p;
  return PALACE_BASE[base] || p;
}

/** Translate a gan-zhi string such as 甲子, or a bare stem/branch. */
export function tGanzhi(s: string): string {
  return s.split('').map(c => STEMS_ZH[c] || BRANCHES_ZH[c] || c).join('');
}

/** Translate a Chinese sentence embedding several terms (pattern prose from lib). */
const ALL_TERMS: [string, string][] = [
  ...Object.entries(PALACE_NAMES),
  ...Object.entries(STAR_NAMES),
  ...Object.entries(SIHUA_FULL),
  ...Object.entries(PATTERNS),
  ...Object.entries(JU_NAMES),
  ...Object.entries(BRIGHTNESS),
].filter(([zh]) => zh.length >= 2).sort((a, b) => b[0].length - a[0].length);

export function tSentence(s: string | undefined): string {
  if (!s) return '';
  let out = s;
  for (const [zh, en] of ALL_TERMS) {
    if (out.includes(zh)) out = out.split(zh).join(en);
  }
  return out;
}
