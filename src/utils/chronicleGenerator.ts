import type {
  BilingualText,
  DecisionHistoryItem,
  ExecutiveArchetype,
  MetricsState,
  Scenario,
} from '../types/simulator';
import { formatPlayerSalutation } from '../context/PlayerNameContext';

export interface NarrativeChronicle {
  publicationTag: BilingualText;
  headline: BilingualText;
  paragraphs: BilingualText[];
}

const FLAG_STORY_SNIPPETS: Record<string, BilingualText> = {
  // 1637 Amsterdam
  spice_diversified: {
    en: 'refused to gamble the counting-house on flower rumors, anchoring eighty percent of capital in dependable East Indies pepper and nutmeg cargoes',
    tr: 'ticaret evini çiçek dedikodularına teslim etmeyerek sermayenin büyük kısmını güvenilir Doğu Hint karabiber ve muskat kargolarına bağladı',
    az: 'ticarət evini gül şayiələrinə qurban verməyərək kapitalın əsas hissəsini etibarlı Şərq istiot və muskat yüklərinə yönəltdi',
  },
  tulip_margin: {
    en: 'rode the feverish Semper Augustus margin wave early, watching paper profits double on tavern chalkboards before winter frost locked the canals',
    tr: 'Semper Augustus marjin dalgasına erken katılarak kış donu kanalları kilitlemeden önce meyhane tahtalarında kâğıt servetini ikiye katladı',
    az: 'Semper Augustus marja dalğasına erkən qoşularaq qış şaxtasına qədər kağız qazancını ikiqat artırdı',
  },
  merchant_lender: {
    en: 'acted as a shrewd Herengracht financier, collecting 18% interest secured by real silk and clove warehouse receipts',
    tr: 'Herengracht’ta kurnaz bir finansör gibi davranarak gerçek ipek ve karanfil teminatı karşılığında %18 faiz topladı',
    az: 'Herenqraxtda ağıllı maliyyəçi kimi real ipək və mixək girovu ilə 18% faiz gəliri qazandı',
  },
  locked_profit: {
    en: 'defied tavern euphoria by cashing out tulip futures early and locking cold silver guilders inside the Bank of Amsterdam weeks before Haarlem imploded',
    tr: 'meyhane coşkusuna kapılmayıp Haarlem çökmeden haftalar önce lale kontratlarını nakde çevirerek gerçek gümüşü Amsterdam Bankası’na kilitledi',
    az: 'Haarlem çökməzdən həftələr əvvəl fyuçersləri nağda çevirib real gümüşü Amsterdam Bankına qoydu',
  },
  doubled_leverage: {
    en: 'stared directly into the eye of the February 1637 hurricane after doubling leveraged tulip positions at the very peak of winter mania',
    tr: 'kış çılgınlığının tam zirvesinde kaldıraçlı lale pozisyonunu ikiye katlayarak Şubat 1637 fırtınasının tam ortasında kaldı',
    az: 'qış ajiotajının zirvəsində marja mövqeyini ikiqat artıraraq 1637-ci ilin fevral fırtınasının düz mərkəzinə düşdü',
  },
  bought_distressed_spice: {
    en: 'turned the liquidity freeze into a masterstroke by buying prime spice shipments at thirty-percent distress discounts from panicked rivals',
    tr: 'likidite donmasını ustaca fırsata çevirerek panikleyen rakiplerden %30 iskontolu birinci sınıf baharat partileri topladı',
    az: 'likvidlik donmasını fürsətə çevirərək panikadakı rəqiblərdən 30% ucuz ədviyyat partiyaları aldı',
  },
  golden_age_fleet: {
    en: 'closed the year under the States of Holland settlement by launching a brand-new three-masted spice merchantman into the North Sea',
    tr: 'Hollanda Meclisi uzlaşmasıyla yılı kapatıp Kuzey Denizi’ne üç direkli yepyeni bir baharat gemisi indirdi',
    az: 'Hollandiya Məclisi razılaşması ilə ili bağlayıb Şimal dənizinə yeni üçdorlu ticarət gəmisi buraxdı',
  },

  // Scenario 1: CFO
  hedged_fx: {
    en: 'locked in USD cotton import rates via disciplined bank Forward Contracts from the opening currency shock',
    tr: 'ilk kur şokundan itibaren disiplinli banka Forward sözleşmeleriyle USD pamuk ithalat maliyetini sabitledi',
    az: 'ilk məzənnə şokundan etibarən intizamlı bank Forward müqavilələri ilə USD pambıq xərcini sabitlədi',
  },
  fast_cash_cycle: {
    en: 'traded a modest price concession to compress European export receivables from 60 days down to 15 days during peak interest rates',
    tr: 'yüksek faiz ortamında küçük bir fiyat indirimi karşılığında Avrupa tahsilat vadesini 60 günden 15 güne çekti',
    az: 'yüksək faiz dövründə kiçik güzəştlə Avropa debitor müddətini 60 gündən 15 günə endirdi',
  },
  green_certified: {
    en: 'invested boldly in rooftop solar and water-recycling certification to beat the EU Carbon Border Adjustment (CBAM) tariff wall',
    tr: 'AB Sınırda Karbon Düzenlemesi (CBAM) duvarını aşmak için çatı güneş enerjisi ve yeşil sertifikaya cesurca yatırım yaptı',
    az: 'AB Karbon Sərhəd Tənzimləməsini (CBAM) aşmaq üçün günəş enerjisi və yaşıl sertifikata sərmayə qoydu',
  },
  acquired_rival: {
    en: 'capitalized on tight credit conditions by acquiring a distressed Bursa competitor’s modern looms and export contracts',
    tr: 'sıkı kredi ortamında zorlanan Bursalı bir rakibin modern tezgâhlarını ve ihracat kontratlarını satın aldı',
    az: 'sıx kredit şəraitində çətinlik çəkən rəqibin müasir dəzgahlarını və ixrac müqavilələrini satın aldı',
  },
  pe_backed: {
    en: 'opened the data room to a European private equity partner, securing non-debt growth capital to scale across global markets',
    tr: 'Avrupalı özel sermaye fonuna kapıları açarak borçsuz büyüme sermayesiyle küresel ölçeklenmeye geçti',
    az: 'Avropa özəl kapital fonunu cəlb edərək borcsuz böyümə sərmayəsi ilə qlobal bazarlara çıxdı',
  },
  us_expansion_y2: {
    en: 'built a natural USD revenue hedge by breaking into North American retail chains',
    tr: 'Kuzey Amerika perakende zincirlerine açılarak USD gelirleriyle doğal kur koruması kurdu',
    az: 'Şimali Amerika pərakəndə şəbəkələrinə çıxaraq USD gəlirləri ilə təbii məzənnə qoruması yaratdı',
  },

  // Scenario 2: MPC
  orthodox_hawk: {
    en: 'delivered an unmistakable opening rate-hike shock that broke negative real rates and signaled an orthodox regime shift to global bond desks',
    tr: 'açılışta kararlı bir faiz artışı şokuyla negatif reel faizi kırıp küresel tahvil masalarına net bir ortodoks dönüş mesajı verdi',
    az: 'açılışda qətiyyətli faiz artımı ilə mənfi real faizi qıraraq qlobal bazarlara ortodoks dönüş siqnalı verdi',
  },
  fought_fiscal_dominance: {
    en: 'held the line against pre-election fiscal stimulus through firm forward guidance',
    tr: 'seçim öncesi mali genişlemeye karşı kararlı sözlü yönlendirmeyle dezenflasyon patikasını savundu',
    az: 'seçkiqabağı fiskal genişlənməyə qarşı qətiyyətli yönləndirmə ilə dezinflasiya xəttini qorudu',
  },
  rating_upgrade: {
    en: 'convinced international rating agencies of institutional independence, earning a coveted sovereign credit upgrade',
    tr: 'uluslararası kredi derecelendirme kuruluşlarını kurumsal bağımsızlığa ikna ederek ülke not artışını kazandı',
    az: 'beynəlxalq reytinq agentliklərini müstəqilliyə inandıraraq ölkənin kredit reytinqini yüksəltdi',
  },
  repo_facility_active: {
    en: 'contained banking bond-duration stress using Bagehot-style collateralized repo windows without surrendering the policy rate',
    tr: 'politika faizinden taviz vermeden teminatlı repo pencereleriyle bankacılık durasyon stresini başarıyla yatıştırdı',
    az: 'uçot dərəcəsindən geri çəkilmədən girovlu repo pəncərələri ilə bank sektoru gərginliyini sakitləşdirdi',
  },

  // Scenario 3: Medieval
  debased_coinage: {
    en: 'melted copper alloy into the ducal silver mint to pay restless border mercenaries—triggering Gresham’s Law across town markets',
    tr: 'sınır paralı askerlerini ödemek için gümüş sikkeye bakır karıştırarak şehir pazarlarında Gresham Yasasını harekete geçirdi',
    az: 'sərhəd muzdlularını ödəmək üçün gümüş sikkəyə mis qataraq bazarlarda Qreşam qanununu işə saldı',
  },
  free_trade_fairs: {
    en: 'refused predatory guild monopoly bribes and threw open competitive market fairs to independent craftsmen',
    tr: 'tekelci lonca rüşvetlerini reddedip bağımsız zanaatkârlara açık rekabetçi pazar panayırları kurdu',
    az: 'inhisarçı gildiya təkliflərini rədd edərək müstəqil sənətkarlara açıq bazar yarmarkaları yaratdı',
  },
  chartered_bank: {
    en: 'crowned the duchy’s reform era by chartering an independent Royal Bank shielded from arbitrary ducal seizure',
    tr: 'dükalığın reform çağını keyfi el koymalardan bağımsız bir Kraliyet Bankası kurarak taçlandırdı',
    az: 'hersoqluğun islahat dövrünü özbaşına müsadirələrdən qorunan müstəqil Kral Bankı yaradaraq taclandırdı',
  },
  salt_annuities: {
    en: 'converted crushing war debts into long-term salt-mine annuities with Florentine envoys',
    tr: 'ezici savaş borçlarını Floransalı bankerlerle tuz madeni gelirine dayalı uzun vadeli tahvillere dönüştürdü',
    az: 'ağır müharibə borclarını Florensiya bankirləri ilə duz mədəni gəlirinə bağlı uzunmüddətli istiqrazlara çevirdi',
  },

  // Scenario 4: SME
  replacement_pricing: {
    en: 'escaped the inflation illusion early by repricing every shelf unit to future replacement cost',
    tr: 'raf fiyatlarını gelecek yerine koyma maliyetine endeksleyerek enflasyon yanılsamasından erkenden kurtuldu',
    az: 'rəf qiymətlərini gələcək əvəzetmə dəyərinə uyğunlaşdıraraq inflyasiya illüziyasından erkən çıxdı',
  },
  kosgeb_modernized_y2: {
    en: 'leveraged a KOSGEB machinery grant to modernize workshop throughput and cut unit costs',
    tr: 'KOSGEB makine hibesiyle atölye verimliliğini modernize edip birim maliyetleri düşürdü',
    az: 'KOB avadanlıq qrantı ilə emalatxananı modernləşdirib vahid xərcləri aşağı saldı',
  },
  micro_exporter: {
    en: 'opened cross-border ETGB micro-exports to earn resilient hard-currency revenue alongside domestic sales',
    tr: 'yurt içi satışların yanına ETGB mikro ihracat ekleyerek dayanıklı döviz geliri akışı oluşturdu',
    az: 'daxili satışların yanına mikro-ixrac əlavə edərək dayanıqlı valyuta gəliri formalaşdırdı',
  },
  franchisor: {
    en: 'expanded the workshop’s name across Anatolia through a tightly governed franchising and centralized supply network',
    tr: 'merkezi tedarik ve sıkı kalite denetimine dayalı bayilik ağıyla markayı Anadolu’ya taşıdı',
    az: 'mərkəzləşdirilmiş təchizat və keyfiyyət nəzarətinə əsaslanan franşiza şəbəkəsi ilə brendi böyütdü',
  },

  // Scenario 5: 1929
  new_deal_stimulus: {
    en: 'championed bold counter-cyclical public works and deposit safeguards to shatter the deflationary spiral',
    tr: 'deflasyon sarmalını kırmak için cesur kamu yatırımları ve mevduat güvencelerini hayata geçirdi',
    az: 'deflyasiya spiralını qırmaq üçün cəsur ictimai layihələri və əmanət təminatını tətbiq etdi',
  },
  left_gold_standard: {
    en: 'broke free of the Golden Fetters early, unleashing domestic monetary recovery across industrial towns',
    tr: 'Altın Standardı prangasından erkenden kurtularak sanayi kentlerinde parasal toparlanmanın önünü açtı',
    az: 'Qızıl Standart buxovundan erkən azad olaraq sənaye şəhərlərində bərpanı sürətləndirdi',
  },
  founded_tcmb: {
    en: 'chartered the Central Bank of the Republic of Türkiye (TCMB) in 1930, cementing lasting monetary sovereignty',
    tr: '1930 yılında Türkiye Cumhuriyet Merkez Bankası’nı (TCMB) kurarak kalıcı parasal egemenliği perçinledi',
    az: '1930-cu ildə Türkiyə Cümhuriyyəti Mərkəzi Bankını (TCMB) quraraq pul suverenliyini möhkəmləndirdi',
  },
  statism_industrial_plan: {
    en: 'launched Statism (Devletçilik) and Sümerbank state mills to transform an agrarian exporter into an industrializing republic',
    tr: 'Devletçilik ve Sümerbank hamlesiyle tarıma dayalı genç Cumhuriyeti sanayileşen bir ekonomiye taşıdı',
    az: 'Dövlətçilik və Sümerbank zavodları ilə aqrar iqtisadiyyatı sənayeləşən respublikaya çevirdi',
  },
  wtb_jobs_plan: {
    en: 'backed the counter-cyclical WTB job-creation plan in time to pull desperate workers off Berlin’s streets and keep the Republic intact',
    tr: 'çaresiz işsizleri sokaklardan çekmek için döngü karşıtı WTB istihdam planını zamanında devreye alarak Cumhuriyeti korudu',
    az: 'işsizləri küçələrdən çəkmək üçün WTB məşğulluq planını vaxtında işə salaraq Respublikanı qorudu',
  },
  forced_collectivization: {
    en: 'drove ruthless grain procurements and rapid heavy-industry quotas at immense human tension across the steppe',
    tr: 'bozkırda ağır insani gerilim pahasına sert tahıl kotaları ve baş döndürücü ağır sanayi hedeflerini dayattı',
    az: 'çöllərdə ağır sosial gərginlik hesabına sərt taxıl kvotaları və sürətli ağır sənaye hədəflərini tətbiq etdi',
  },
};

function pickPublicationTag(scenario: Scenario): BilingualText {
  switch (scenario.themeId) {
    case 'dutch-golden-age':
      return {
        en: 'AMSTERDAM MERCURIUS · SPRING 1637 CHRONICLE',
        tr: 'AMSTERDAM MERCURIUS · 1637 BAHAR KRONİĞİ',
        az: 'AMSTERDAM MERCURIUS · 1637 BAHAR XRONİKASI',
      };
    case 'corporate-cfo':
      return {
        en: 'EXECUTIVE CASE CHRONICLE · 3-YEAR ANNUAL REPORT',
        tr: 'YÖNETİCİ KRONİĞİ · 3 YILLIK FAALİYET RAPORU',
        az: 'RƏHBƏR XRONİKASI · 3 İLLİK HESABAT',
      };
    case 'central-bank-mpc':
      return {
        en: 'MONETARY HISTORY ARCHIVE · MPC TENURE MEMOIR',
        tr: 'PARA TARİHİ ARŞİVİ · PPK DÖNEM ANISI',
        az: 'PUL TARİXİ ARXİVİ · PPK DÖVRÜ XRONİKASI',
      };
    case 'medieval-treasury':
      return {
        en: 'THE GREAT REALM CHRONICLE OF VALENWOOD',
        tr: 'VALENWOOD BÜYÜK HAZİNE KRONİĞİ',
        az: 'VALENVUD BÖYÜK XƏZİNƏ XRONİKASI',
      };
    case 'turkish-sme':
      return {
        en: 'ANATOLIAN COMMERCE GAZETTE · FOUNDER PROFILE',
        tr: 'ANADOLU TİCARET GAZETESİ · GİRİŞİMCİ ÖYKÜSÜ',
        az: 'TİCARƏT QƏZETİ · SAHİBKAR HEKAYƏSİ',
      };
    case 'great-depression-1929':
      return {
        en: 'HISTORICAL RETROSPECTIVE · AUTUMN 1932 EDITION',
        tr: 'TARİHSEL RETROSPEKTİF · 1932 SONBAHAR BASKISI',
        az: 'TARİXİ RETROSPEKTİV · 1932 PAYIZ NƏŞRİ',
      };
  }
}

export function buildNarrativeChronicle(
  scenario: Scenario,
  archetype: ExecutiveArchetype,
  finalMetrics: MetricsState,
  storyFlags: string[],
  history: DecisionHistoryItem[],
  playerName: string
): NarrativeChronicle {
  const enTitle = formatPlayerSalutation('en', playerName, scenario.playerTitlePrefix);
  const trTitle = formatPlayerSalutation('tr', playerName, scenario.playerTitlePrefix);
  const azTitle = formatPlayerSalutation('az', playerName, scenario.playerTitlePrefix);

  const firstQ = scenario.quarters[0]?.label ?? 'Y1 • Q1';
  const lastQ = scenario.quarters[scenario.quarters.length - 1]?.label ?? 'Y3 • Q4';
  const yearsLabelEn = scenario.quarters.length <= 4 ? 'one tumultuous year' : 'three unforgiving years';
  const yearsLabelTr = scenario.quarters.length <= 4 ? 'fırtınalı bir yıl' : 'çetin üç yıl';
  const yearsLabelAz = scenario.quarters.length <= 4 ? 'fırtınalı bir il' : 'çətin üç il';

  // Pick up to 2 concrete narrative snippets from earned storyFlags
  const matchedSnippets = storyFlags
    .map((f) => FLAG_STORY_SNIPPETS[f])
    .filter((s): s is BilingualText => Boolean(s))
    .slice(0, 2);

  // Fallback to actual pivotal decisions from history if no specific flag snippet matched
  const coreDecisions = history.filter((h) => h.phase === 'core');
  const firstMove = coreDecisions[0];
  const pivotMove = coreDecisions[Math.floor(coreDecisions.length / 2)];
  const closingMove = coreDecisions[coreDecisions.length - 1];

  const liqNameEn = scenario.metricLabels.liquidity.en;
  const liqNameTr = scenario.metricLabels.liquidity.tr;
  const liqNameAz = scenario.metricLabels.liquidity.az ?? liqNameTr;

  const profNameEn = scenario.metricLabels.profitability.en;
  const profNameTr = scenario.metricLabels.profitability.tr;
  const profNameAz = scenario.metricLabels.profitability.az ?? profNameTr;

  const trustNameEn = scenario.metricLabels.marketTrust.en;
  const trustNameTr = scenario.metricLabels.marketTrust.tr;
  const trustNameAz = scenario.metricLabels.marketTrust.az ?? trustNameTr;

  const riskNameEn = scenario.metricLabels.risk.en;
  const riskNameTr = scenario.metricLabels.risk.tr;
  const riskNameAz = scenario.metricLabels.risk.az ?? riskNameTr;

  // Paragraph 1: Atmospheric Opening Chapter
  const p1: BilingualText = {
    en: `When ${enTitle} took command in ${firstQ}, few observers expected the mandate to survive ${yearsLabelEn} intact. Across ${scenario.quarters.length} quarters of shifting macro tides, ${enTitle} forged a reputation as the "${archetype.title.en}"—balancing day-to-day survival against structural decisions that reshaped the ledger from ${firstQ} through ${lastQ}.`,
    tr: `${trTitle}, ${firstQ} döneminde görevi devraldığında çok az gözlemci bu liderliğin ${yearsLabelTr} boyunca ayakta kalacağını öngörüyordu. Dalgalı geçen ${scenario.quarters.length} çeyrek boyunca ${trTitle}, “${archetype.title.tr}” kimliğiyle hafızalara kazındı—günlük kriz müdahalelerini ${firstQ} ile ${lastQ} arasındaki yapısal kararlarla ustaca dengeledi.`,
    az: `${azTitle} ${firstQ} dövründə vəzifəyə başlayanda çox az adam bu idarəçiliyin ${yearsLabelAz} boyunca davam gətirəcəyinə inanırdı. Gərgin keçən ${scenario.quarters.length} rüb ərzində ${azTitle} “${archetype.title.az ?? archetype.title.tr}” adı ilə yadda qaldı—gündəlik böhran qərarlarını ${firstQ}-dən ${lastQ}-ə qədər strateji addımlarla tarazlaşdırdı.`,
  };

  // Paragraph 2: Turning Points Woven From Actual Story Flags & Decisions
  let p2: BilingualText;
  if (matchedSnippets.length >= 2) {
    p2 = {
      en: `Chroniclers point to two defining turning points during the tenure. First, ${enTitle} ${matchedSnippets[0].en}. Later, as pressure peaked, ${enTitle} ${matchedSnippets[1].en}—a sequence of decisions that separated disciplined strategy from reactive panic.`,
      tr: `Dönemi inceleyen tarihçiler ve analistler iki belirleyici kırılma anına dikkat çekiyor. İlk olarak ${trTitle}, ${matchedSnippets[0].tr}. Ardından baskının zirveye çıktığı evrede ${matchedSnippets[1].tr}—bu karar zinciri, disiplinli stratejiyi panik tepkilerinden net biçimde ayırdı.`,
      az: `Dövrü təhlil edən xronikaçılar iki həlledici dönüş nöqtəsini vurğulayırlar. Əvvəlcə ${azTitle} ${matchedSnippets[0].az ?? matchedSnippets[0].tr}. Daha sonra təzyiq pik həddə çatanda ${matchedSnippets[1].az ?? matchedSnippets[1].tr}—bu addımlar intizamlı strategiyanı panikadan kəskin şəkildə fərqləndirdi.`,
    };
  } else if (matchedSnippets.length === 1) {
    const secondClauseEn = closingMove
      ? `before sealing the final chapter by choosing to "${closingMove.choiceTitle.en.toLowerCase()}"`
      : 'while steering calmly through each quarterly shock';
    const secondClauseTr = closingMove
      ? `ve son perdede “${closingMove.choiceTitle.tr}” kararıyla döneme mührünü vurdu`
      : 've her çeyrekteki şokları soğukkanlılıkla yönetti';
    const secondClauseAz = closingMove
      ? `və son mərhələdə “${closingMove.choiceTitle.az ?? closingMove.choiceTitle.tr}” qərarı ilə dövrü tamamladı`
      : 'və hər rübdəki şokları soyuqqanlı idarə etdi';

    p2 = {
      en: `The defining moment of the mandate came when ${enTitle} ${matchedSnippets[0].en}, ${secondClauseEn}. Each quarter tested whether conviction could outlast sudden market turbulence.`,
      tr: `Dönemin en çarpıcı kırılması ${trTitle}’in şu hamlesiyle yaşandı: ${matchedSnippets[0].tr}; ${secondClauseTr}. Her çeyrek, stratejik soğukkanlılığın piyasa fırtınasından uzun ömürlü olup olmadığını sınadı.`,
      az: `Dövrün əsas dönüş anı ${azTitle}-in addımı ilə yaşandı: ${matchedSnippets[0].az ?? matchedSnippets[0].tr}; ${secondClauseAz}. Hər rüb soyuqqanlı strategiyanın bazar fırtınasından güclü olub-olmadığını sınağa çəkdi.`,
    };
  } else {
    const openEn = firstMove?.choiceTitle.en ?? 'stabilizing the initial crisis';
    const openTr = firstMove?.choiceTitle.tr ?? 'ilk krizi dengelemek';
    const openAz = firstMove?.choiceTitle.az ?? openTr;
    const midEn = pivotMove?.choiceTitle.en ?? 'adapting mid-mandate policy';
    const midTr = pivotMove?.choiceTitle.tr ?? 'orta dönem politikasını uyarlamak';
    const midAz = pivotMove?.choiceTitle.az ?? midTr;

    p2 = {
      en: `From the opening resolve to "${openEn}" through the mid-campaign pivot toward "${midEn}", ${enTitle} navigated ${history.length} distinct decisions without surrendering solvency. Every trade-off left a lasting imprint on stakeholders and balance sheets alike.`,
      tr: `Açılıştaki “${openTr}” hamlesinden orta dönemdeki “${midTr}” kararına uzanan çizgide ${trTitle}, toplam ${history.length} kritik kararı ödeme gücünü kaybetmeden yönetti. Her ödünleşme hem paydaş hafızasında hem bilançoda kalıcı iz bıraktı.`,
      az: `Açılışdakı “${openAz}” addımından orta dövrdəki “${midAz}” seçiminə qədər ${azTitle} ümumilikdə ${history.length} qərarı ödəmə qabiliyyətini itirmədən idarə etdi.`,
    };
  }

  // Paragraph 3: Final Legacy & Verdict
  const strengthPhraseEn =
    finalMetrics.risk <= 35
      ? `leaving ${riskNameEn} tightly contained at ${finalMetrics.risk}`
      : finalMetrics.risk >= 65
        ? `even as elevated ${riskNameEn} (${finalMetrics.risk}) reminded observers how thin the margin for error remained`
        : `keeping ${riskNameEn} balanced at ${finalMetrics.risk}`;

  const strengthPhraseTr =
    finalMetrics.risk <= 35
      ? `${riskNameTr} göstergesini ${finalMetrics.risk} gibi son derece güvenli bir düzeyde kilitleyerek`
      : finalMetrics.risk >= 65
        ? `${riskNameTr} seviyesinin ${finalMetrics.risk} bandında kalması hata payının ne denli ince olduğunu hatırlatsa da`
        : `${riskNameTr} düzeyini ${finalMetrics.risk} seviyesinde dengede tutarak`;

  const strengthPhraseAz =
    finalMetrics.risk <= 35
      ? `${riskNameAz} göstəricisini ${finalMetrics.risk} kimi təhlükəsiz həddə saxlayaraq`
      : finalMetrics.risk >= 65
        ? `${riskNameAz} səviyyəsinin ${finalMetrics.risk} olması riskin nə qədər yaxın olduğunu xatırlatsa da`
        : `${riskNameAz} göstəricisini ${finalMetrics.risk} səviyyəsində tarazlaşdıraraq`;

  const p3: BilingualText = {
    en: `By the closing bell of ${lastQ}, the final ledger stood at ${finalMetrics.liquidity} in ${liqNameEn}, ${finalMetrics.profitability} in ${profNameEn}, and ${finalMetrics.marketTrust} in ${trustNameEn}—${strengthPhraseEn}. Future students of this era will study ${enTitle}’s tenure as a textbook demonstration of how economic discipline shapes destiny under pressure.`,
    tr: `${lastQ} kapanış çanı çaldığında nihai bilanço ${liqNameTr} ${finalMetrics.liquidity}, ${profNameTr} ${finalMetrics.profitability} ve ${trustNameTr} ${finalMetrics.marketTrust} seviyelerinde kayda geçti—${strengthPhraseTr} dönem başarıyla mühürlendi. Gelecek kuşaklar ${trTitle}’in bu dönemini, kriz anında iktisadi disiplinin kaderi nasıl değiştirdiğine dair canlı bir örnek olarak okuyacak.`,
    az: `${lastQ} yekununda balans ${liqNameAz} üzrə ${finalMetrics.liquidity}, ${profNameAz} üzrə ${finalMetrics.profitability} və ${trustNameAz} üzrə ${finalMetrics.marketTrust} səviyyəsində bağlandı—${strengthPhraseAz} dövr uğurla tamamlandı. Gələcək tədqiqatçılar ${azTitle}-in bu idarəçiliyini böhran şəraitində iqtisadi intizamın dərsi kimi öyrənəcəklər.`,
  };

  return {
    publicationTag: pickPublicationTag(scenario),
    headline: {
      en: `The ${archetype.title.en}: How ${enTitle} Weathered ${firstQ}–${lastQ}`,
      tr: `${archetype.title.tr}: ${trTitle}, ${firstQ}–${lastQ} Dönemini Nasıl Aştı?`,
      az: `${archetype.title.az ?? archetype.title.tr}: ${azTitle} ${firstQ}–${lastQ} Dövrünü Necə Aşdı?`,
    },
    paragraphs: [p1, p2, p3],
  };
}
