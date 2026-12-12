'use client';
import { motion, AnimatePresence } from 'framer-motion';
import type { Star } from '@/lib/ziwei/types';
import { STAR_DESCRIPTIONS } from '@/lib/ziwei/constants';
import { tTerm, tPalace, tSentence, SIHUA_SHORT, ELEMENTS, BRIGHTNESS } from './i18n';

interface StarDetailPanelProps {
  star: Star | null;
  palaceName?: string;
  onClose: () => void;
}

// Detailed reading of each star in the Ni Haixia system.
const STAR_DETAIL: Record<string, {
  niHaixia: string;
  classical: string;
  bestPalace: string;
  worstPalace: string;
  career: string;
  relationship: string;
  wealth: string;
  health: string;
}> = {
  '紫微': {
    niHaixia: 'Master Ni regards Zi Wei as the Emperor Star. Those with it in the Fate Palace carry an aloof air, prefer solitude and dislike being ruled. Zi Wei needs Zuo Fu and You Bi on either side to express its imperial quality; otherwise it is a lone ruler, rich but not noble. Zi Wei is best in the Chen or Xu palace, where with Tian Fu it forms a double-star pattern, excelling in both wealth and career. It most fears Huo Xing, Ling Xing, Qing Yang and Tuo Luo sharing its palace; with sha stars it stays noble but lonely, with power but no wealth.',
    classical: 'Classic verse: "The imperial seat of Zi Wei in the Fate Palace brings supreme honour, commanding all stars; those enthroned attain authority and eminence." Southern scholar note: "Zi Wei guarding fate in Chen brings wealth and career, capable of high command; in Zi the wealth and honour do not last."',
    bestPalace: 'Fate Palace (Chen/Xu), Career Palace',
    worstPalace: 'Health Palace, Spouse Palace',
    career: 'Politics, management, independent entrepreneurship — a natural Imperial temperament suited to independent leadership roles',
    relationship: 'Passive in love, strong self-esteem, needs the partner to take the lead; prone to loneliness, later marriage is favorable',
    wealth: 'Stable wealth, better at preserving than pursuing; Chen/Xu brings both wealth and career, best for accumulative investing',
    health: 'Earth element: watch the spleen, stomach and digestion; avoid overwork and keep regular routines',
  },
  '天机': {
    niHaixia: 'Master Ni calls Tian Ji the Staff Star, the cleverest star — but cleverness shown too openly harms the body. Tian Ji with Hua Ji is the trickiest, representing cleverness undone by itself. Tian Ji belongs to Wood, changeable and nimble; in the Fate Palace the mind is quick but often plans more than it decides. It must leave its homeland to develop; adaptability is its greatest trait.',
    classical: 'Classic verse: "Tian Ji makes a person shrewd and fond of enterprise; belonging to Wood, it brings many schemes; away from kin it thrives." Southern scholar note: "In a bright palace Tian Ji gives sharpness and planning skill; in a dim palace it fades and turns all to commerce."',
    bestPalace: 'Fate Palace (Mao), Career Palace',
    worstPalace: 'Spouse Palace',
    career: 'Technical expert, strategist, researcher, IT, planning — thinking beats doing; suited to developing away from home',
    relationship: 'Changeable feelings, too many ideas, hard to stay faithful; later marriage favored, and after marriage learning to let go of worries',
    wealth: 'Earns through wisdom and skill, not good at keeping money; stable wealth through a technical profession',
    health: 'Wood element: watch the liver, gallbladder and nervous system; overthinking causes insomnia — practice calm meditation',
  },
  '太阳': {
    niHaixia: 'Master Ni sees Tai Yang as the great-masculine star, bright and upright from Mao to Wu, then gradually dimming after Wu. Those with Tai Yang in Fate are generous and face-conscious; favorable in male charts, too forceful in female charts. Tai Yang represents the father and elders; in the Fate Palace it gives an outgoing, cheerful nature that likes being seen, best in public office or public causes. When dim, diligent early and lazy later, lonely and toilsome.',
    classical: 'Classic verse: "Tai Yang in Wu is bright — glory shines, rank and fame, best in male charts; when dim, lonely and toilsome, diligent first then lazy." Southern scholar note: "Tai Yang guarding fate in Wu brings wealth and career and high command; in Chen, wealth and career improve in midlife; a Yi-year native meets great benefit even with afflictions."',
    bestPalace: 'Fate Palace (Mao–Wu), Career Palace',
    worstPalace: 'Spouse Palace (female charts), Health Palace',
    career: 'Public office, politics, management, PR, education, media — likes standing before a crowd, suited to public causes',
    relationship: 'Males have good but fickle luck; females are independent and strong; marriage needs adjustment — seek a gentle, considerate partner',
    wealth: 'Wealth comes from effort; generous and unaccumulative; strong when bright, fluctuating when dim',
    health: 'Fire element: watch the heart and eyes; when dim, prone to overwork — ensure adequate rest',
  },
  '武曲': {
    niHaixia: 'Master Ni regards Wu Qu as the Wealth Ruler, hard and unyielding, most fearing solitude and affliction. Those with Wu Qu in Fate are strong-willed, suited to finance and money management, but too blunt in love and easily hurt others. Wu Qu with Hua Ji warns of sudden injury or blood-related accidents. In Chen/Xu/Chou/Wei it is strong; with Qi Sha it forms the General-Wealth pattern, an excellent wealth configuration.',
    classical: 'Classic verse: "Wu Qu is Metal, hard by nature, with much affliction in life; guarding fate in a strong palace brings high command." Southern scholar note: "Wu Qu guarding fate with all four directions auspicious brings wealth and career; in military office with auxiliaries and literary stars it brings great rank; with Qi Sha it forms the General-Wealth pattern and great riches."',
    bestPalace: 'Fate Palace (Chen/Xu/Chou/Wei), Wealth Palace, Career Palace',
    worstPalace: 'Spouse Palace',
    career: 'Finance, police and military, accounting, engineering — strong execution, suited to fields needing drive and decisiveness',
    relationship: 'Direct in love, lacking romance; needs a gentle partner to balance — guard against solitary affliction in relationships',
    wealth: 'A wealth star by nature, extremely strong wealth and money skill; Chen/Xu brings wealth and career together',
    health: 'Metal element: watch the lungs, respiratory system and teeth; with Hua Ji guard against sudden injury',
  },
  '天同': {
    niHaixia: 'Master Ni calls Tian Tong the Fortune Star, the laziest star. In Fate it enjoys comfort, dislikes competition and suits stable work. Tian Tong with Tian Liang in the same palace is best — comfort with security. Tian Tong with Hua Lu is the sweetest prosperity, a life free of worry and full of ease. It fears Dim most; when dim its blessing fades and sha stars must be resolved.',
    classical: 'Classic verse: "Tian Tong is the star of Fortune; enthroned it enjoys blessing, a life of ease without toil." Southern scholar note: "Tian Tong guarding fate with no sha in the three directions brings a happy life and ample food; with lucky stars, both wealth and rank, gentle and popular."',
    bestPalace: 'Fate Palace, Fortune Palace',
    worstPalace: 'Career Palace',
    career: 'Service, entertainment, catering, the arts — a relaxed, pleasant environment suits best; avoid high-pressure competition',
    relationship: 'Gentle in love, not proactive, tends to accept passively; marriage is fairly stable, nature easygoing and amiable',
    wealth: 'Wealth not outstanding, relies on steady salary, not good at speculation; comfortable but rarely very rich',
    health: 'Water element: watch the kidneys and bladder; weak constitution — moderate exercise and a relaxed mindset',
  },
  '廉贞': {
    niHaixia: 'Master Ni regards Lian Zhen as the secondary romance star, brilliant but emotionally complex. Lian Zhen with Hua Ji is fierce, bringing lawsuits, imprisonment and accidents. With Tian Xiang it turns ill to good, forming a pattern of administration and authority. Lian Zhen is Fire, with a fierce nature and many ups and downs; gifted, but only by staying upright can one achieve greatness.',
    classical: 'Classic verse: "Lian Zhen is the secondary romance star, brilliant but with many emotional turns; with Tian Xiang ill turns to good, forming the administrative-seal pattern and wielding authority." Southern scholar note: "Lian Zhen guarding fate with lucky stars brings outstanding talent; with Hua Ji it brings lawsuits and blood-related danger — beware."',
    bestPalace: 'Career Palace (with Tian Xiang), Fate Palace (with Hua Lu)',
    worstPalace: 'Fate Palace (with Hua Ji), Spouse Palace',
    career: 'Arts, entertainment, law, public office (with Tian Xiang) — gifted, but only upright conduct ensures lasting success',
    relationship: 'Many romances, complex feelings, prone to entanglements; later marriage favored, choose a steady partner',
    wealth: 'Fluctuating wealth earned through talent; with Hua Ji guard against financial disputes and legal risk',
    health: 'Fire element: watch the heart, blood and liver; with Hua Ji guard against accidents and surgery — watch for blood-related danger',
  },
  '天府': {
    niHaixia: 'Master Ni calls Tian Fu the Treasury Star, a preserving star — it does not actively make money but can hold it. In Fate it is steady and conservative; best in female charts, supporting the husband and prospering the family. Tian Fu most likes Zi Wei in the same or opposite palace, forming a double-star pattern with wealth and career together. It fears empty obliteration stars on either side; with them the treasury runs dry and wealth cannot be kept.',
    classical: 'Classic verse: "Tian Fu is the Treasury Star; guarding fate it is steady and conservative, accumulating wealth and prospering the family; in a female chart it supports husband and children." Southern scholar note: "Tian Fu guarding fate with auspicious threes brings wealth and career, honour and peace; meeting emptiness the treasury leaks and wealth is hard to gather."',
    bestPalace: 'Fate Palace, Wealth Palace, Property Palace',
    worstPalace: 'Travel Palace',
    career: 'Administration, finance, insurance, real estate — seeks stability over risk, suited to preserving careers',
    relationship: 'Stable in love, family-oriented, a good partner; values family security and financial guarantees',
    wealth: 'Excellent wealth, strong at keeping it; best for accumulative investing and property purchase',
    health: 'Earth element: watch the spleen and digestion; a sturdy constitution — keep regular diet and lifestyle',
  },
  '太阴': {
    niHaixia: 'Master Ni regards Tai Yin as a wealth star, favorable in female charts, and a representative of mother and wife in male charts. When bright, wealth is excellent; when dim, wealth is blocked. Tai Yin with Hua Ji warns of issues with female relatives. In Hai or Zi it is bright and shining — elegant, delicate, emotionally rich, valuing inner and spiritual life.',
    classical: 'Classic verse: "Tai Yin is a wealth star, favorable in female charts; in Hai and Zi fully bright, wealth flourishes; in Wu it dims — melancholy and emotional, wealth plain." Southern scholar note: "Tai Yin guarding fate when bright brings ample wealth, especially in female charts; when dim, one must strive to prosper, with delicate feelings."',
    bestPalace: 'Fate Palace (Hai/Zi), Wealth Palace',
    worstPalace: 'Fate Palace (Wu, dim)',
    career: 'Finance, banking, real estate, the arts, education — delicate and patient, suited to work needing beauty and gentleness',
    relationship: 'Gentle and delicate in love, values inner feelings; needs a stable relationship that gives security',
    wealth: 'Very strong when bright, needs effort when dim; careful money management, good at accumulating, averse to risk',
    health: 'Water element: watch the kidneys and uterus (female charts); mood swings affect health — keep a cheerful mind',
  },
  '贪狼': {
    niHaixia: 'Master Ni calls Tan Lang the most multi-talented star, with the heaviest romance. With Hua Lu in Fate it is charming and universally liked. Tan Lang develops late — true success comes after middle age. It is brightest in Yin or Shen, with strong romance and exceptional talent; with Hua Lu wealth flows, but emptiness brings a life of many setbacks and difficulty in gathering wealth.',
    classical: 'Classic verse: "Tan Lang brings prosperity, many talents and the heaviest romance; yet few pass thirty, and most develop late. When dim with sha stars it turns auspicious — this is the principle of dim Tan Lang." Southern scholar note: "Tan Lang guarding fate with lucky stars brings long life and prosperity; but a bad end may follow, so cultivate virtue for a good ending."',
    bestPalace: 'Fate Palace (with Hua Lu), Fortune Palace, Travel Palace',
    worstPalace: 'Health Palace',
    career: 'Arts, entertainment, PR, sales, feng-shui and the five arts — relies on connections and talent, a versatile type',
    relationship: 'Very strong romance, varied feelings; later marriage favored — after marriage, restrain romance for a lasting union',
    wealth: 'Earns through connections and talent; wealth stabilizes in later life, flows freely with Hua Lu — preserve early on',
    health: 'Wood (with Water) element: watch the liver and kidneys; excessive romance drains energy — practice moderation',
  },
  '巨门': {
    niHaixia: 'Master Ni regards Ju Men as the star of argument and dispute, but with Hua Lu or Hua Quan it turns auspicious, making money through eloquence. In Fate it is suspicious and a skilled debater, suited to law, teaching and sales. It most fears Hua Ji, bringing endless disputes and even lawsuits. It is better in Zi or Wu, where eloquence supports a career built on words.',
    classical: 'Classic verse: "Ju Men is a dark star ruling disputes; with Hua Lu and Hua Quan it turns to eloquence as a livelihood and brings wealth." Southern scholar note: "Ju Men guarding fate with prosperity or power is very lucky for those who earn by words; with Hua Ji, disputes entangle and lawsuits follow — speak cautiously."',
    bestPalace: 'Career Palace (with Hua Lu/Hua Quan), Fate Palace (Zi/Wu)',
    worstPalace: 'Spouse Palace, Health Palace (with Hua Ji)',
    career: 'Lawyer, teacher, salesperson, host, negotiator — eloquence is the core advantage',
    relationship: 'Suspicious and anxious, prone to overthinking; communication is the key to marriage — choose a patient partner',
    wealth: 'Earns through eloquence and skill; better wealth with Hua Lu, with Hua Ji guard against disputes over money',
    health: 'Water element: watch the kidneys, ears and mouth; too much thinking harms the body — learn to relax',
  },
  '天相': {
    niHaixia: 'Master Ni says Tian Xiang is the Seal Star, in charge of administration. In Fate it is proper and by-the-book, suited to public administration. It needs a strong star beside it to shine; alone it is plain. It most likes Lian Zhen, forming the Lian-Xiang pattern and wielding administrative authority; it most fears Po Jun in the same palace, forming an affliction-seal pattern considered inauspicious.',
    classical: 'Classic verse: "Tian Xiang is the Seal Star ruling administration; with Lian Zhen ill turns to good and one wields administrative power." Southern scholar note: "Tian Xiang guarding fate is proper and upright, suited to public service; with Lian Zhen it becomes a pillar of the state; with Po Jun affliction is unavoidable."',
    bestPalace: 'Career Palace, Fate Palace (with Lian Zhen)',
    worstPalace: 'Wealth Palace, Fate Palace (with Po Jun)',
    career: 'Public office, administration, secretary, assistant — skilled at supportive roles, needs a strong star to lead the way',
    relationship: 'Stable in love, honest and dependable, a good partner — but needs the other person to set the direction',
    wealth: 'Steady wealth from salary, not suited to risky investment; conservative money management suits best',
    health: 'Water element: watch the kidneys and lymphatic system; average constitution — keep regular habits',
  },
  '天梁': {
    niHaixia: 'Master Ni regards Tian Liang as the Shelter Star, able to protect others, and a symbol of medicine and religion. In Fate it has elder connections, many trials early and comfort later. It most fears Hua Ji, indicating problems with elders or health. With Tai Yang in the same palace it is best — sun and moon both bright, patrons sheltering you — a life of helpful people and eventual peace.',
    classical: 'Classic verse: "Tian Liang is the Shelter Star, granting protection; enthroned it has elder ties, tempered early and at ease later." Southern scholar note: "Tian Liang guarding fate needs lucky stars to flourish; with Tai Yang sun and moon shine together, bringing rank and lifelong patrons."',
    bestPalace: 'Fate Palace, Parents Palace, Fortune Palace',
    worstPalace: 'Fate Palace (with Hua Ji), Wealth Palace',
    career: 'Medicine, religion, law, social work, charity — loves helping others, with a heart to shelter all',
    relationship: 'Often with an older partner, or love comes late; patience is needed for the right match',
    wealth: 'Wealth through patrons; poor early, stable later — preserve rather than charge ahead',
    health: 'Earth element: watch the spleen and bones; take elderly health seriously — prevent and regulate early',
  },
  '七杀': {
    niHaixia: 'Master Ni calls Qi Sha the General Star, decisive and forceful but with a solitary, afflicting nature. In Fate it must have auxiliary stars to soften its solitude, or relations with kin are thin. With Wu Qu in the same palace it forms the General-Wealth pattern — excellent. It most fears the Zhu Luo triple limits (Qing Yang, Tuo Luo, Huo Xing and Ling Xing all shining), bringing great ill fortune — guard against accidents. With Hua Lu it reverses to good, making a great general.',
    classical: 'Classic verse: "Qi Sha is the General Star, decisive and forceful; enthroned it is heavy with solitude and thin kinship." Southern scholar note: "Qi Sha guarding fate with auspicious combinations brings great rank; meeting the Zhu Luo limits (sheep-goat and fire-bell) brings great ill fortune — guard against accidents and affliction."',
    bestPalace: 'Fate Palace (with auxiliaries), Career Palace',
    worstPalace: 'Spouse Palace, Parents Palace',
    career: 'Police and military, entrepreneurship, trading, independent command — needs quick decisions and drive',
    relationship: 'Solitary and afflicting in love, hard to find a suitable partner; needs someone who accepts a strong personality; later marriage favored',
    wealth: 'Highly volatile wealth — great riches and great swings; with Wu Qu it forms the General-Wealth pattern and great rank',
    health: 'Metal element: watch the lungs and large intestine; an impatient temper harms the body — learn emotional control',
  },
  '破军': {
    niHaixia: 'Master Ni says Po Jun is the star most able to break old ground and build new, and one of the most solitary. It turns good only with Hua Lu, meaning it can break and then establish. In Fate, kin relations are thin but pioneering power is immense. Po Jun suits reform and innovation; with Hua Lu wealth turns favorable, and one breakthrough after another achieves a career.',
    classical: 'Classic verse: "Po Jun best breaks the old and creates the new; enthroned it is solitary with thin kinship, yet its pioneering power is immense; with Hua Lu it breaks then establishes and achieves great things." Southern scholar note: "Po Jun guarding fate brings many turns; with Hua Lu, wealth rebuilds after loss and improves at last — achievement in later life."',
    bestPalace: 'Career Palace (with Hua Lu), Travel Palace',
    worstPalace: 'Spouse Palace, Parents Palace',
    career: 'Pioneering ventures, police and military, reform, change management — a pathfinder constantly opening new fields',
    relationship: 'Many turns in love, unstable unions, thin kinship; choose an independent, highly tolerant partner',
    wealth: 'Large swings in wealth, improving with Hua Lu; preserving causes decline — keep creating new ground to accumulate',
    health: 'Water element: watch the kidneys, bladder and reproductive system; a fluctuating constitution — keep regular exercise',
  },
};

const levelConfig = {
  major: { label: 'Major Star', color: 'text-amber-400 border-amber-500/30 bg-amber-500/10' },
  lucky: { label: 'Lucky Star', color: 'text-sky-400 border-sky-500/30 bg-sky-500/10' },
  sha:   { label: 'Sha Star', color: 'text-red-400 border-red-500/30 bg-red-500/10' },
  minor: { label: 'Minor Star', color: 'text-slate-400 border-slate-500/25 bg-slate-500/10' },
};

const siHuaColors: Record<string, string> = {
  'Lu': 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  'Quan': 'text-blue-400 bg-blue-500/10 border-blue-500/30',
  'Ke': 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
  'Ji': 'text-red-400 bg-red-500/10 border-red-500/30',
};

const AUX_STAR_NOTES: Record<string, string> = {
  文昌: 'When Wen Chang enters a palace, studies and exams go smoothly, documents and seals are favored, and writing-related work suits you. Classic verse: "Wen Chang brings literary success and victory in exams."',
  文曲: 'When Wen Qu enters a palace, talent shines, eloquence is strong and artistic flair is high. Classic verse: "Wen Qu is the star of talent, versed in both letters and arms."',
  左辅: 'When Zuo Fu enters a palace, patrons help and matters receive goodwill support. Classic verse: "Zuo Fu is the star of assistance, bringing many patrons and turning ill to well."',
  右弼: 'When You Bi enters a palace, patrons help — often women — and matters receive assistance. Classic verse: "You Bi is the star of hidden help, with many female patrons."',
  天魁: 'When Tian Kui enters a palace, patrons of those born by day — often men — turn danger to safety. Classic verse: "Tian Kui is the heavenly noble, bringing sure support."',
  天钺: 'When Tian Yue enters a palace, patrons of those born at night — often women — add auspicious energy. Classic verse: "Tian Yue is the jade-hall noble, granting hidden help."',
  禄存: 'When Lu Cun enters a palace, wealth is preserved; the palace holds financial energy of a conservative kind. Classic verse: "Lu Cun is the wealth star, a steady saver."',
  天马: 'When Tian Ma enters a palace, life is restless and wealth comes through movement; be proactive rather than passive. Classic verse: "Tian Ma is motion; with Lu, wealth comes from movement."',
  地空: 'When Di Kong enters a palace, its matters feel empty and energy scatters; watch mental health. Classic verse: "Di Kong rules emptiness; in the Fate Palace it brings confusion."',
  地劫: 'When Di Jie enters a palace, unexpected losses threaten its matters; be careful with money and wary of rivals. Classic verse: "Di Jie rules robbery; in the Fate Palace wealth is harmed."',
  火星: 'When Huo Xing enters a palace, its matters are impatient and impulsive with mood swings, but with Tan Lang the effect reverses to good. Classic verse: "Huo Xing is impatient; with Tan Lang it forms Huo Tan, bringing sudden gain."',
  铃星: 'When Ling Xing enters a palace, hidden obstacles arise; beware of behind-the-back rivals and keep a low profile. Classic verse: "Ling Xing is a hidden sha; in the Fate Palace, enemies work in secret."',
  擎羊: 'When Qing Yang enters a palace, affliction follows; its matters face setbacks, injury or accidents. Classic verse: "Qing Yang is the star of affliction; guard against injury."',
  陀罗: 'When Tuo Luo enters a palace, disputes linger and matters are delayed; prepare early. Classic verse: "Tuo Luo brings disputes and delay; in the Fate Palace, action is slow."',
};

export default function StarDetailPanel({ star, palaceName, onClose }: StarDetailPanelProps) {
  const desc = star ? STAR_DESCRIPTIONS[star.name] : null;
  const detail = star ? STAR_DETAIL[star.name] : null;
  const typeConfig = star ? levelConfig[star.type as keyof typeof levelConfig] : null;

  return (
    <AnimatePresence>
      {star && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.2 }}
          className="card-glass rounded-xl overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: '1px solid var(--t-border)' }}>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold" style={{ color: 'var(--t-gold)' }}>{tTerm(star.name)}</span>
              {typeConfig && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full border ${typeConfig.color}`}>
                  {typeConfig.label}
                </span>
              )}
              {star.siHua && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full border font-medium ${siHuaColors[SIHUA_SHORT[star.siHua]] || ''}`}>
                  Hua {SIHUA_SHORT[star.siHua]}
                </span>
              )}
            </div>
            <button onClick={onClose} className="transition-colors text-lg leading-none" style={{ color: 'var(--t-faint)' }}>×</button>
          </div>

          <div className="p-4 space-y-4 overflow-y-auto max-h-[560px]">
            {desc && (
              <div className="flex flex-wrap gap-1.5">
                {[
                  `Five Elements · ${ELEMENTS[desc.element] || desc.element}`,
                  `Nature · ${tSentence(desc.nature)}`,
                  ...(palaceName ? [`Position · ${tPalace(palaceName)}`] : []),
                  ...(star.brightness ? [BRIGHTNESS[star.brightness] || star.brightness] : []),
                ].map(tag => (
                  <div key={tag} className="text-[10px] px-2 py-1 rounded-full"
                    style={{
                      border: '1px solid var(--t-border)',
                      color: tag.includes('Bright') ? '#eab308' : tag.includes('Dim') ? '#ef4444' : 'var(--t-text2)',
                    }}>
                    {tag}
                  </div>
                ))}
              </div>
            )}

            {desc && (
              <div>
                <div className="text-[10px] tracking-widest mb-1.5" style={{ color: 'var(--t-faint)' }}>Star Traits</div>
                <div className="flex flex-wrap gap-1.5">
                  {desc.keywords.split('·').map(k => (
                    <span key={k} className="text-[11px] px-2 py-0.5 rounded-full"
                      style={{ color: 'var(--t-gold)', border: '1px solid rgba(212,168,67,0.2)', background: 'rgba(212,168,67,0.06)' }}>
                      {tSentence(k.trim())}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {detail && (
              <div className="rounded-xl p-3" style={{ background: 'rgba(212,168,67,0.04)', border: '1px solid rgba(212,168,67,0.12)' }}>
                <div className="text-[10px] tracking-widest mb-1.5 flex items-center gap-1" style={{ color: 'var(--t-gold)', opacity: 0.7 }}>
                  Classical Text
                </div>
                <p className="text-[11px] leading-relaxed italic" style={{ color: 'var(--t-gold)', opacity: 0.8 }}>{detail.classical}</p>
              </div>
            )}

            {detail && (
              <>
                <div>
                  <div className="text-[10px] tracking-widest mb-1.5 flex items-center gap-1.5" style={{ color: 'var(--t-faint)' }}>
                    <span className="w-3 h-px inline-block" style={{ background: 'var(--t-border-acc)' }} />
                    Master Ni Haixia’s Reading
                    <span className="w-3 h-px inline-block" style={{ background: 'var(--t-border-acc)' }} />
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--t-text2)' }}>{detail.niHaixia}</p>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {[
                    { label: 'Career', value: detail.career, icon: '◈' },
                    { label: 'Love', value: detail.relationship, icon: '♡' },
                    { label: 'Wealth', value: detail.wealth, icon: '◆' },
                    { label: 'Health', value: detail.health, icon: '☯' },
                  ].map(item => (
                    <div key={item.label} className="card-inner rounded-lg p-3">
                      <div className="text-[10px] mb-1 flex items-center gap-1" style={{ color: 'var(--t-faint)' }}>
                        <span>{item.icon}</span>
                        <span>{item.label}</span>
                      </div>
                      <p className="text-[11px] leading-relaxed" style={{ color: 'var(--t-text2)' }}>{item.value}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="text-[10px] p-2.5 rounded-lg" style={{ border: '1px solid rgba(74,222,128,0.15)', background: 'rgba(74,222,128,0.05)' }}>
                    <div className="text-emerald-500 mb-0.5 font-medium">Best Palaces</div>
                    <div className="text-emerald-500/70">{tSentence(detail.bestPalace)}</div>
                  </div>
                  <div className="text-[10px] p-2.5 rounded-lg" style={{ border: '1px solid rgba(248,113,113,0.15)', background: 'rgba(248,113,113,0.05)' }}>
                    <div className="text-red-500 mb-0.5 font-medium">Cautious Palaces</div>
                    <div className="text-red-500/70">{tSentence(detail.worstPalace)}</div>
                  </div>
                </div>
              </>
            )}

            {!detail && star.type !== 'major' && (
              <div className="text-xs leading-relaxed" style={{ color: 'var(--t-text2)' }}>
                {AUX_STAR_NOTES[star.name] || `${tTerm(star.name)} assists in this palace.`}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
