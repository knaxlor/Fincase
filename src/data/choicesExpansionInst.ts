import type { DecisionChoice, FlagMeta } from '../types/simulator';

export const INST_EXTRA_FLAGS: Record<string, FlagMeta> = {
  med_tax_farming: {
    label: { en: 'Corrupt Tax Farming', tr: 'İltizam / Vergi Satışı Riski', az: 'İltizam Vergi Riski' },
    tone: 'warning',
  },
  med_forced_labor: {
    label: { en: 'Corvée Forced Labor', tr: 'Angarya İşgücü Tepkisi', az: 'Məcburi Əmək Narazılığı' },
    tone: 'warning',
  },
  med_privateer_raids: {
    label: { en: 'Privateer Trade Raids', tr: 'Korsan Ticaret Misillemesi', az: 'Dəniz Qulduru Riski' },
    tone: 'warning',
  },
  mpc_fx_protected_deposit: {
    label: { en: 'FX-Linked Deposit Scheme', tr: 'Kur Korumalı Yük Riski', az: 'Məzənnə Zəmanətli Yük' },
    tone: 'warning',
  },
  mpc_admin_price_freeze: {
    label: { en: 'Suppressed Tariff Debt', tr: 'Baskılanmış Fiyat Birikimi', az: 'Baskılanmış Qiymət Yükü' },
    tone: 'warning',
  },
  mpc_gold_swap_drain: {
    label: { en: 'Off-Balance FX Swaps', tr: 'Bilanço Dışı Swap Riski', az: 'Balansdankənar Swap Riski' },
    tone: 'warning',
  },
};

/**
 * Handcrafted 4th choices for:
 * - Scenario 3: Medieval Duchy Royal Treasurer (13 core events)
 * - Scenario 2: Central Bank MPC Member (14 core events)
 */
export const INST_EXPANSION_CHOICES: Record<string, DecisionChoice[]> = {
  // ==========================================================================
  // SCENARIO 3: MEDIEVAL DUCHY (13 Core Events -> +1 Choice D Each)
  // ==========================================================================
  'med-y1-q1-empty-vault': [
    {
      id: 'med-q1-d',
      label: 'D',
      title: {
        en: 'Auction royal tax-collection rights to ruthless merchant tax-farmers upfront',
        tr: 'Vergi toplama hakkını peşin altın karşılığı acımasız mültezimlere sat',
        az: 'Vergi yığım hüququnu nağd qızıl qarşılığında sərt iltizamçılara sat',
      },
      description: {
        en: 'Raise instant coin without [[coin-debasement|Coin Debasement]] or Venetian debt—unleashing predatory rural extortion and long-term revolt risk.',
        tr: '[[coin-debasement|Sikke Tağşişi]] yapmadan peşin altın bul—ancak köylerde acımasız vergi zulmünü ve isyan ateşini körükle.',
        az: '[[coin-debasement|Sikkə Tağşişi]] etmədən tez qızıl tap—lakin kəndlərdə sərt vergi zülmü və üsyan riski yarat.',
      },
      effects: { liquidity: 22, profitability: -6, marketTrust: -8, risk: 18 },
      feedback: {
        en: 'Captain Thorne’s mercenaries are paid in pure silver before sundown, yet private tax-farmers squeeze villages ruthlessly to triple their investment.',
        tr: 'Paralı askerler gün batmadan saf gümüşle ödenir ancak özel mültezimler ödediklerini üçe katlamak için köylüyü ezer.',
        az: 'Muzdlular saf gümüşlə ödənilir, lakin iltizamçılar kəndliləri amansız sıxışdıraraq üsyan toxumu səpirlər.',
      },
      balanceSheetNote: {
        en: 'Tax farming monetizes future fiscal revenues upfront at an exorbitant social and administrative cost.',
        tr: 'İltizam sistemi gelecekteki vergi gelirini bugünden nakde çevirir ama ağır toplumsal ve idari maliyet yaratır.',
        az: 'İltizam gələcək vergiləri bu gün nağda çevirir, amma ağır sosial və idari zərər vurur.',
      },
      termsUsed: ['coin-debasement', 'seigniorage'],
      addFlags: ['med_tax_farming'],
    },
  ],
  'med-y1-q2-bread-ceiling': [
    {
      id: 'med-q2-d',
      label: 'D',
      title: {
        en: 'Issue targeted bread-ration tokens strictly to poor urban families',
        tr: 'Fiyatı serbest bırakıp yalnızca yoksul ailelere hedefli ekmek karnesi dağıt',
        az: 'Qiyməti sərbəst saxlayıb yalnız yoxsul ailələrə ünvanlı çörək talonu ver',
      },
      description: {
        en: 'Avoid [[price-ceiling|Price Ceiling]] [[black-market|Black Market]] shortages by keeping bakers incentivized while shielding the poorest—straining royal coffers and guild nerves.',
        tr: 'Fırıncıları üretmeye devam ettirerek [[price-ceiling|Tavan Fiyat]] ve [[black-market|Karaborsa]] kıtlığını önle—ancak hazineyi zorla ve loncaları kızdır.',
        az: 'Çörəkçiləri stimullaşdırıb [[price-ceiling|Qiymət Tavanı]] və [[black-market|Qara Bazar]] qıtlığını önlə—amma xəzinəyə yük sal.',
      },
      effects: { liquidity: -14, profitability: 8, marketTrust: -6, risk: -12 },
      feedback: {
        en: 'Bakers keep ovens roaring and bread never vanishes from shelves, though royal clerks struggle to stop counterfeit ration tokens.',
        tr: 'Fırınlar çalışmaya devam eder ve ekmek raflardan kaybolmaz; ancak hazine memurları sahte karneleri önlemekte zorlanır.',
        az: 'Çörəkxanalar fasiləsiz işləyir və qıtlıq yaranmır, lakin talon nəzarəti xəzinəni yorur.',
      },
      balanceSheetNote: {
        en: 'Targeted transfers preserve market price signals and prevent deadweight loss better than blanket price caps.',
        tr: 'Hedefli sosyal transferler piyasa fiyat sinyalini korur ve genel tavan fiyatlardan çok daha az refah kaybı yaratır.',
        az: 'Ünvanlı yardımlar bazar siqnalını qoruyur və ümumi qiymət tavanından daha səmərəlidir.',
      },
      termsUsed: ['price-ceiling', 'black-market', 'deadweight-loss'],
    },
  ],
  'med-y1-q3-guild-monopoly': [
    {
      id: 'med-q3-d',
      label: 'D',
      title: {
        en: 'Charter a rival Royal Wool Workshop to break guild power directly',
        tr: 'Lonca gücünü kırmak için doğrudan Kraliyet Yün İmalathanesi kur',
        az: 'Gildiya gücünü qırmaq üçün birbaşa Kral Yun Emalatxanası aç',
      },
      description: {
        en: 'Counter [[rent-seeking|Rent-Seeking]] with state-owned competition instead of selling a [[monopoly-charter|Monopoly Charter]]—burning upfront gold and infuriating Master Vane.',
        tr: '[[monopoly-charter|Tekel Fermanı]] satmak yerine kamu imalathanesiyle [[rent-seeking|Rant Arayışını]] kır—ancak peşin altın harca ve Lonca Başkanı Vane’i çileden çıkar.',
        az: '[[monopoly-charter|İnhisar Fərmanı]] satmaq əvəzinə dövlət emalatxanası ilə [[rent-seeking|Rant Axtarışını]] qır—amma qızıl xərclə və gildiyanı qəzəbləndir.',
      },
      effects: { liquidity: -16, profitability: 12, marketTrust: -14, risk: 6 },
      feedback: {
        en: 'Royal looms undercut guild prices and delight ordinary weavers, yet Master Vane organizes a bitter merchant boycott across town.',
        tr: 'Kraliyet tezgâhları lonca fiyatlarını kırıp halkı sevindirir ancak Lonca Başkanı Vane şehirde sert bir tüccar boykotu başlatır.',
        az: 'Kral dəzgahları qiymətləri salır, lakin tacirlər gildiyası şəhərdə sərt boykot elan edir.',
      },
      balanceSheetNote: {
        en: 'State entry breaks private cartel rents at the cost of heavy upfront fiscal outlay and entrenched guild backlash.',
        tr: 'Kamu işletmesi kartel rantını kırar ancak yüksek başlangıç sermayesi ve lonca direnci doğurur.',
        az: 'Dövlət rəqabəti kartel rantını qırır, lakin yüksək xərc və gildiya müqaviməti yaradır.',
      },
      termsUsed: ['rent-seeking', 'monopoly-charter'],
    },
  ],
  'med-y1-q4-great-council': [
    {
      id: 'med-q4-d',
      label: 'D',
      title: {
        en: 'Sell hereditary noble titles & knighthoods to wealthy urban merchants',
        tr: 'Zengin şehirli tüccarlara altın karşılığı soyluluk unvanları sat',
        az: 'Varlı şəhər tacirlərinə qızıl qarşılığında zadəgan titulları sat',
      },
      description: {
        en: 'Boost immediate [[fiscal-capacity|Fiscal Capacity]] without risking [[sovereign-default|Sovereign Default]]—infuriating old feudal barons while eroding future tax rolls.',
        tr: '[[sovereign-default|Egemen Temerrüt]] riskine girmeden anında altın topla—ancak eski feodal lordları kızdır ve yeni soyluların vergi muafiyetiyle gelecek gelirini daralt.',
        az: '[[sovereign-default|Suveren Defolt]] riski olmadan tez qızıl yığ—lakin köhnə zadəganları qəzəbləndir və gələcək vergi bazasını daralt.',
      },
      effects: { liquidity: 20, profitability: -8, marketTrust: -14, risk: 10 },
      feedback: {
        en: 'Ambitious silk merchants pour gold into the treasury for crests and coats of arms, while proud border lords storm out of the Great Council.',
        tr: 'Hırslı tüccarlar arma ve unvan için hazineye altın yağdırır; ancak gururlu sınır lordları Büyük Konsey’i öfkeyle terk eder.',
        az: 'Varlı tacirlər titullar üçün qızıl ödəyir, lakin köhnə feodal lordlar Şuranı qəzəblə tərk edir.',
      },
      balanceSheetNote: {
        en: 'Selling tax-exempt offices generates one-time cash windfalls while permanently shrinking the taxable base.',
        tr: 'Vergiden muaf unvan satışı tek seferlik gelir yaratır ama uzun vadeli vergi tabanını kalıcı biçimde aşındırır.',
        az: 'Vergidən azad titulların satışı birdəfəlik gəlir gətirsə də, gələcək vergi bazasını daraldır.',
      },
      termsUsed: ['fiscal-capacity', 'sovereign-default'],
      addFlags: ['mercantilist_y2'],
    },
  ],
  'med-y2-q5-greshams-law': [
    {
      id: 'med-q5a-d',
      label: 'D',
      title: {
        en: 'Peg a dual-tier ledger: silver florins for trade, copper tokens for local wages',
        tr: 'Çift katmanlı sistem kur: ticarette saf gümüş, yerel ücretlerde bakır jeton',
        az: 'İkiqat sistem qur: ticarətdə saf gümüş, yerli ödənişlərdə mis jeton',
      },
      description: {
        en: 'Adapt pragmatically to [[currency-substitution|Currency Substitution]] without a painful full recall—leaving wage earners exposed to creeping copper depreciation.',
        tr: 'Ağır tam geri çağırma yapmadan [[currency-substitution|Para İkamesine]] uyum sağla—ancak ücretlilerin bakır enflasyonuyla ezilme riskini göze al.',
        az: 'Ağır islahat olmadan [[currency-substitution|Valyuta Əvəzlənməsinə]] uyğunlaş—lakin işçilərin mis inflyasiyası ilə itirməsini gözə al.',
      },
      effects: { liquidity: 8, profitability: 6, marketTrust: -10, risk: 12 },
      feedback: {
        en: 'Wholesale merchants resume trading in silver while shopkeepers grumble as copper tokens steadily lose buying power.',
        tr: 'Büyük tüccarlar gümüşle ticarete döner ancak esnaf ve işçiler bakır jetonların eriyen alım gücüne öfkelenir.',
        az: 'Böyük tacirlər gümüşlə ticarətə qayıdır, amma mis jetonların dəyəri düşdükcə narazılıq artır.',
      },
      balanceSheetNote: {
        en: 'Dual-currency regimes preserve wholesale liquidity while transferring inflation burdens onto lower-income earners.',
        tr: 'Çift paralı düzen büyük ticareti korurken enflasyon yükünü dar gelirli kesime yıkar.',
        az: 'İkiqat valyuta sistemi böyük ticareti qoruyur, amma inflyasiya yükünü işçilərin üzərinə atır.',
      },
      termsUsed: ['currency-substitution', 'intrinsic-value'],
    },
  ],
  'med-y2-q5-baronial-smuggling': [
    {
      id: 'med-q5b-d',
      label: 'D',
      title: {
        en: 'License royal privateers to raid rival duchy river barges in retaliation',
        tr: 'Misilleme olarak rakip dükalığın nehir teknelerine korsanlık beratı ver',
        az: 'Cavab olaraq rəqib hersoqluğun çay gəmilərinə dəniz qulduru icazəsi ver',
      },
      description: {
        en: 'Punish [[tax-evasion|Tax Evasion]] through aggressive river raiding—bringing quick plunder gold while escalating border war risk.',
        tr: '[[tax-evasion|Vergi Kaçakçılığını]] korsan akınlarıyla cezalandır—hızlı ganimet kazan ama sınır savaşı ve ticaret misillemesi riskini fırlat.',
        az: '[[tax-evasion|Vergidən Yayınmanı]] quldur basqınları ilə cəzalandır—tez qənimət qazan, amma müharibə riskini artır.',
      },
      effects: { liquidity: 16, profitability: -10, marketTrust: -10, risk: 22 },
      feedback: {
        en: 'Captured barges refill royal coffers fast, yet furious neighboring princes mass armored riders along your river frontier.',
        tr: 'Ele geçirilen tekneler hazineyi hızla doldurur ancak öfkeli komşu prensler nehir sınırına zırhlı birlikler yığar.',
        az: 'Ələ keçirilən gəmilər xəzinəni doldurur, lakin qonşu knyazlar sərhədə qoşun yığır.',
      },
      balanceSheetNote: {
        en: 'Predatory trade raiding yields windfall loot while destroying regional commerce and inviting military retaliation.',
        tr: 'Ticaret akınları anlık ganimet getirir ama bölgesel ticareti felç edip askeri misillemeyi davet eder.',
        az: 'Ticarət basqınları tez gəlir gətirsə də, regional ticarəti dağıdır və müharibə riskini artırır.',
      },
      termsUsed: ['tax-evasion'],
      addFlags: ['med_privateer_raids'],
    },
  ],
  'med-y2-q6-plague-quarantine': [
    {
      id: 'med-q6-d',
      label: 'D',
      title: {
        en: 'Impose feudal corvée (forced unpaid labor) on surrounding villages to clear ports',
        tr: 'Limanları açmak için çevre köylere ücretsiz angarya çalışma zorunluluğu getir',
        az: 'Limanları açmaq üçün ətraf kəndlərə məcburi ödənişsiz əmək tətbiq et',
      },
      description: {
        en: 'Bypass the [[wage-price-spiral|Wage-Price Spiral]] without spending royal gold—fueling simmering peasant rage across the countryside.',
        tr: 'Hazine altını harcamadan [[wage-price-spiral|Ücret-Fiyat Sarmalını]] zorla kır—ancak kırsalda patlamaya hazır köylü öfkesi biriktir.',
        az: 'Qızıl xərcləmədən [[wage-price-spiral|Əməkhaqqı-Qiymət Spiralını]] zorla dayandır—amma kəndlərdə kəskin üsyan riski yarat.',
      },
      effects: { liquidity: 10, profitability: 6, marketTrust: -14, risk: 24 },
      feedback: {
        en: 'Docks reopen cheaply on paper, yet terrified villagers flee into the forest and torches begin appearing near manor gates.',
        tr: 'İskeleler kâğıt üstünde ucuza açılır ancak korkan köylüler ormana kaçar ve malikâne kapılarında meşaleler görünmeye başlar.',
        az: 'Limanlar ucuz açılsa da, kəndlilər meşələrə qaçır və üsyan təhlükəsi kəskin böyüyür.',
      },
      balanceSheetNote: {
        en: 'Coerced labor suppresses immediate fiscal outlays at the cost of collapsing productivity and severe revolt risk.',
        tr: 'Zorunlu angarya anlık bütçe giderini bastırır ama verimliliği çökertir ve ağır isyan riski yaratır.',
        az: 'Məcburi əmək cari xərci azaldır, lakin məhsuldarlığı çökdürür və üsyan riski yaradır.',
      },
      termsUsed: ['wage-price-spiral', 'supply-side-shock'],
      addFlags: ['med_forced_labor'],
    },
  ],
  'med-y2-q7-iron-bank-debt': [
    {
      id: 'med-q7-d',
      label: 'D',
      title: {
        en: 'Grant Florentine bankers a 10-year customs toll concession in exchange for debt relief',
        tr: 'Borç silinmesi karşılığında Floransalı bankerlere 10 yıllık gümrük imtiyazı ver',
        az: 'Borcun silinməsi qarşılığında Florensiya bankirlərinə 10 illik gömrük imtiyazı ver',
      },
      description: {
        en: 'Complete a creative [[debt-restructuring|Debt Restructuring]] preserving [[creditworthiness|Creditworthiness]]—while surrendering prized sovereign port revenues to foreigners.',
        tr: '[[creditworthiness|Kredi İtibarını]] koruyan yaratıcı bir [[debt-restructuring|Borç Yapılandırması]] yap—ancak değerli liman gümrüklerini yabancılara devret.',
        az: '[[creditworthiness|Kredit Etibarını]] qoruyan [[debt-restructuring|Borc Restrukturizasiyası]] et—lakin liman gəlirlərini xaricilərə ver.',
      },
      effects: { liquidity: 12, profitability: -10, marketTrust: -12, risk: -6 },
      feedback: {
        en: 'The Iron Bank cancels war arrears cleanly, yet local merchants fume seeing Florentine clerks collecting tolls on Valenwood’s own docks.',
        tr: 'Demir Banka savaş borcunu temizce kapatır; ancak yerel tüccarlar kendi iskelelerinde Floransalı memurları görünce öfkelenir.',
        az: 'Bank müharibə borcunu bağlayır, lakin yerli tacirlər öz limanlarında xarici məmurları görməyə etiraz edirlər.',
      },
      balanceSheetNote: {
        en: 'Debt-for-concession swaps avert default while alienating domestic stakeholders and forfeiting future fiscal streams.',
        tr: 'Borç karşılığı imtiyaz takası temerrüdü önler ancak yerli tepki doğurur ve gelecek gelirleri devreder.',
        az: 'Borc əvəzinə imtiyaz defoltu önləyir, lakin gələcək dövlət gəlirlərini azaldır.',
      },
      termsUsed: ['debt-restructuring', 'creditworthiness'],
    },
  ],
  'med-y2-q8-oakhaven-embargo': [
    {
      id: 'med-q8-d',
      label: 'D',
      title: {
        en: 'Open smuggling corridors & secretly sell Valenwood wool through neutral southern ports',
        tr: 'Güneydeki tarafsız limanlar üzerinden gizli ticaret koridorları aç',
        az: 'Cənubdakı neytral limanlar vasitəsilə gizli ticarət dəhlizləri aç',
      },
      description: {
        en: 'Bypass Oakhaven’s [[beggar-thy-neighbor|Beggar-Thy-Neighbor]] blockade without sparking a [[retaliatory-tariff|Retaliatory Tariff]] war—losing customs oversight to middlemen.',
        tr: '[[retaliatory-tariff|Misilleme Tarifesi]] savaşı açmadan Oakhaven ablukasını aş—ancak aracı komisyonları ve gümrük kaçağını göze al.',
        az: '[[retaliatory-tariff|Cavab Tarifi]] müharibəsi açmadan blokadanı aş—lakin vasitəçi itkilərini və nəzarət zəifləməsini gözə al.',
      },
      effects: { liquidity: 6, profitability: 12, marketTrust: -10, risk: 8 },
      feedback: {
        en: 'Your wool reaches northern looms via neutral ships and weavers stay employed, though smugglers skim a fat cut of royal duties.',
        tr: 'Yününüz tarafsız gemilerle kuzeye ulaşır ve dokumacılar çalışmaya devam eder; ancak kaçakçılar gümrükten pay tırtıklar.',
        az: 'Yununuz neytral gəmilərlə bazarlara çatır, lakin vasitəçilər rüsumların bir hissəsini aparır.',
      },
      balanceSheetNote: {
        en: 'Trade rerouting preserves export output during embargoes while raising intermediary costs and governance leakage.',
        tr: 'Ticaret yönlendirme ambargo altında üretimi korur ama aracı maliyetini ve vergi kaçağını artırır.',
        az: 'Ticarətin yönləndirilməsi ixracı qoruyur, amma vasitəçi xərclərini artırır.',
      },
      termsUsed: ['beggar-thy-neighbor', 'retaliatory-tariff'],
    },
  ],
  'med-y3-q9-northern-siege': [
    {
      id: 'med-q9-d',
      label: 'D',
      title: {
        en: 'Pay a steep gold Danegeld tribute to Oakhaven to buy an immediate truce',
        tr: 'Kuşatmayı hemen bitirmek için Oakhaven’a yüksek altın haraç (ateşkes bedeli) öde',
        az: 'Mühasirəni dərhal bitirmək üçün Oakhaven-ə ağır qızıl xəracı ödə',
      },
      description: {
        en: 'Avoid [[war-economy|War Economy]] [[crowding-out|Crowding Out]] and civilian ruin completely—at the cost of an empty vault and humiliated lords.',
        tr: '[[war-economy|Savaş Ekonomisi]] ve [[crowding-out|Dışlama Etkisinden]] tamamen kaçın—ancak hazineyi boşaltıp lordların onurunu incit.',
        az: '[[war-economy|Müharibə İqtisadiyyatı]] dağıntısından yayın—lakin xəzinəni boşalt və zadəganların nüfuzunu zədələ.',
      },
      effects: { liquidity: -24, profitability: 10, marketTrust: -18, risk: -14 },
      feedback: {
        en: 'Oakhaven’s siege towers pack up overnight and trade roads reopen instantly, yet Duke Cassian’s knights seethe over buying peace with gold.',
        tr: 'Kuşatma kuleleri bir gecede çekilir ve ticaret yolları hemen açılır; ancak şövalyeler barışı altınla satın almanıza öfkelenir.',
        az: 'Mühasirə bir gecədə bitir və yollar açılır, lakin cəngavərlər sülhün qızılla alınmasına qəzəblənir.',
      },
      balanceSheetNote: {
        en: 'Buying off aggression spares physical infrastructure at a severe cost to sovereign deterrence and reserves.',
        tr: 'Saldırganlığı haraçla durdurmak fiziki altyapıyı korur ama caydırıcılık ve rezervleri ağır biçimde zedeler.',
        az: 'Təcavüzü xəracla dayandırmaq infrastrukturu qoruyur, lakin ehtiyatları və nüfuzu zədələyir.',
      },
      termsUsed: ['war-economy', 'crowding-out'],
    },
  ],
  'med-y3-q10-chartered-bank': [
    {
      id: 'med-q10-d',
      label: 'D',
      title: {
        en: 'Authorize aggressive fractional-reserve paper bills backed by just 15% silver',
        tr: 'Yalnızca %15 gümüş karşılıklı agresif kâğıt banka bonosu basımına izin ver',
        az: 'Yalnız 15% gümüş təminatlı aqressiv kağız banknot buraxılışına icazə ver',
      },
      description: {
        en: 'Supercharge credit via high [[fractional-reserve|Fractional Reserve]] expansion—creating boom liquidity today while risking a sudden bank panic.',
        tr: 'Yüksek [[fractional-reserve|Kısmi Rezerv]] genişlemesiyle krediyi patlat—bugün bolluk yarat ama ani banka hücumu riskini yükselt.',
        az: 'Yüksək [[fractional-reserve|Qismən Ehtiyat]] genişlənməsi ilə krediti artır—amma qəfil bank panikası riskini yüksəlt.',
      },
      effects: { liquidity: 22, profitability: 12, marketTrust: -12, risk: 22 },
      feedback: {
        en: 'Cheap bank bills spark a construction boom across Valenwood, yet Archivist Clara warns one bad rumor could empty the silver vault in an afternoon.',
        tr: 'Ucuz banka bonoları inşaat patlaması başlatır ancak Arşivci Clara tek bir söylentinin gümüş kasasını bir öğleden sonra boşaltabileceğini söyler.',
        az: 'Ucuz banknotlar tikinti bumu yaradır, lakin bir şayiə gümüş kassasını bir günə boşalda bilər.',
      },
      balanceSheetNote: {
        en: 'Thin reserve ratios maximize credit velocity while magnifying systemic bank-run vulnerability.',
        tr: 'Düşük rezerv oranı kredi hızını artırır ama sistemik banka hücumu kırılganlığını büyütür.',
        az: 'Aşağı ehtiyat norması kredit sürətini artırır, lakin bank panikası riskini böyüdür.',
      },
      termsUsed: ['fractional-reserve', 'central-banking'],
    },
  ],
  'med-y3-q11-land-reform': [
    {
      id: 'med-q11-d',
      label: 'D',
      title: {
        en: 'Create royal long-term tenant leases splitting crop gains 50/50 between lords and farmers',
        tr: 'Ürün artışını lordlar ve çiftçiler arasında paylaşan uzun vadeli kraliyet kiracılığı kur',
        az: 'Məhsul artımını zadəganlarla fermerlər arasında bölən uzunmüddətli icarə sistemi qur',
      },
      description: {
        en: 'Improve [[land-tenure|Land Tenure]] incentives without confiscating noble deeds—requiring royal surveying funds and delicate compromise.',
        tr: 'Lordların tapularına el koymadan [[land-tenure|Toprak Mülkiyeti]] teşvikini güçlendir—ancak kadastro masrafı öde ve her iki tarafı kısmen tatmin et.',
        az: 'Zadəgan torpaqlarını müsadirə etmədən [[land-tenure|Torpaq Hüquqlarını]] yaxşılaşdır—amma kadastr xərci çək.',
      },
      effects: { liquidity: -10, profitability: 12, marketTrust: 6, risk: -8 },
      feedback: {
        en: 'Neither barons nor peasants get everything they wanted, yet secure 30-year leases bring abandoned fields quietly back under the plow.',
        tr: 'Ne lordlar ne köylüler her istediğini alır ancak 30 yıllık güvenceli kiracılık terk edilmiş tarlaları yeniden üretime kazandırır.',
        az: 'Heç bir tərəf tam qalib olmur, lakin 30 illik etibarlı icarə tərk edilmiş torpaqları yenidən əkinə qaytarır.',
      },
      balanceSheetNote: {
        en: 'Gradual tenure reform unlocks agricultural productivity without triggering aristocratic civil strife.',
        tr: 'Kademeli mülkiyet reformu aristokratik çatışma çıkarmadan tarımsal verimliliği artırır.',
        az: 'Mərhələli torpaq islahatı daxili qarşıdurma yaratmadan kənd təsərrüfatı məhsuldarlığını artırır.',
      },
      termsUsed: ['land-tenure', 'property-rights'],
    },
  ],
  'med-y3-q12-coronation-ledger': [
    {
      id: 'med-q12-d',
      label: 'D',
      title: {
        en: 'Host an extravagant royal jubilee & debt amnesty funded by fresh silver minting',
        tr: 'Yeni sikke basımıyla finanse edilen görkemli bir taç jübilesi ve borç affı ilan et',
        az: 'Yeni sikkə zərbi ilə təntənəli yubiley və ümumi borc əfvi elan et',
      },
      description: {
        en: 'Win thunderous street applause and instant popularity—at the expense of [[sound-money|Sound Money]] and [[fiscal-sustainability|Fiscal Sustainability]].',
        tr: 'Sokaklarda coşkulu alkış ve anlık popülerlik kazan—ancak [[sound-money|Sağlam Para]] ve [[fiscal-sustainability|Mali Sürdürülebilirliği]] feda et.',
        az: 'Küçələrdə böyük alqış qazan—lakin [[sound-money|Sağlam Pul]] və [[fiscal-sustainability|Fiskal Davamlılığı]] qurban ver.',
      },
      effects: { liquidity: -14, profitability: -10, marketTrust: 12, risk: 14 },
      feedback: {
        en: 'Banners wave and crowds cheer your name through the coronation week, even as Archivist Clara quietly notes rising bread prices in the ledger.',
        tr: 'Taç haftasında meydanlar adınızla inler ancak Arşivci Clara deftere yükselen ekmek fiyatlarını sessizce not düşer.',
        az: 'Meydanlar adınızı alqışlayır, lakin Arxivçi Klara dəftərə artan çörək qiymətlərini qeyd edir.',
      },
      balanceSheetNote: {
        en: 'Populist fiscal giveaways boost short-term acclaim while undermining long-term monetary credibility.',
        tr: 'Popülist mali dağıtımlar kısa vadeli alkış getirir ama uzun vadeli parasal güveni zedeler.',
        az: 'Populist fiskal hədiyyələr qısamüddətli alqış gətirsə də, uzunmüddətli etimadı zəiflədir.',
      },
      termsUsed: ['sound-money', 'fiscal-sustainability'],
    },
  ],

  // ==========================================================================
  // SCENARIO 2: CENTRAL BANK MPC MEMBER (14 Core Events -> +1 Choice D Each)
  // ==========================================================================
  'mpc-y1-q1-inaugural-rate': [
    {
      id: 'mpc-q1-d',
      label: 'D',
      title: {
        en: 'Keep headline rate flat but introduce a Treasury-backed FX-protected deposit scheme',
        tr: 'Politika faizini sabit tut ama Hazine destekli Kur Korumalı Mevduat (KKM) başlat',
        az: 'Uçot dərəcəsini sabit saxla, amma Məzənnə Zəmanətli Əmanət sxemi başlat',
      },
      description: {
        en: 'Halt retail dollarization without visible rate pain—bypassing [[taylor-rule|Taylor Rule]] discipline and planting huge hidden fiscal liabilities.',
        tr: 'Görünür faiz acısı yaşatmadan dolarizasyonu durdur—ancak [[taylor-rule|Taylor Kuralını]] çiğneyip devasa gizli Hazine yükü biriktir.',
        az: 'Görünən faiz artımı olmadan dollarlaşmanı dayandır—lakin [[taylor-rule|Teylor Qaydasını]] pozub gizli büdcə yükü yarat.',
      },
      effects: { liquidity: 12, profitability: -8, marketTrust: -12, risk: 14 },
      feedback: {
        en: 'Household FX buying pauses overnight and politicians cheer, yet Deputy Governor Leyla warns the central bank just wrote a massive unhedged currency option.',
        tr: 'Hanehalkı döviz talebi bir gecede durur ancak Leyla Hanım, Merkez Bankası’nın devasa bir açık kur opsiyonu yazdığı uyarısını yapar.',
        az: 'Əhalinin valyuta alışı müvəqqəti dayanır, lakin Mərkəzi Bank böyük gizli məzənnə öhdəliyi götürür.',
      },
      balanceSheetNote: {
        en: 'FX-indexed deposit guarantees calm spot FX temporarily while transferring huge quasi-fiscal risk onto the sovereign balance sheet.',
        tr: 'Kur garantili mevduat kısa vadede kuru yatıştırır ama kamu bilançosuna ağır yarı-mali risk yükler.',
        az: 'Məzənnə zəmanətli əmanətlər qısa müddətdə valyutanı sakitləşdirir, amma dövlət balansına ağır yük yığır.',
      },
      termsUsed: ['taylor-rule', 'monetary-transmission'],
      addFlags: ['mpc_fx_protected_deposit', 'unorthodox_caps'],
    },
  ],
  'mpc-y1-q2-sterilization': [
    {
      id: 'mpc-q2-d',
      label: 'D',
      title: {
        en: 'Launch asymmetric interest-rate corridor auctions to absorb liquidity quietly',
        tr: 'Likiditeyi sessizce çekmek için asimetrik faiz koridoru depo ihaleleri aç',
        az: 'Likvidliyi sakitcə yığmaq üçün asimmetrik faiz dəhlizi hərracları aç',
      },
      description: {
        en: 'Use technical [[open-market-operations|Open Market Operations]] to lift overnight funding rates without headline shocks—confusing markets on your true policy stance.',
        tr: 'Manşet şoku yaratmadan teknik [[open-market-operations|Açık Piyasa İşlemleriyle]] gecelik fonlamayı yukarı çek—ancak politika sinyali şeffaflığından ödün ver.',
        az: 'Başlıq şoku yaratmadan texniki [[open-market-operations|Açıq Bazar Əməliyyatları]] ilə faizi qaldır—lakin siyasət şəffaflığını bir az zəiflət.',
      },
      effects: { liquidity: 6, profitability: 8, marketTrust: -8, risk: 4 },
      feedback: {
        en: 'Overnight deposit rates climb quietly and excess liquidity shrinks, though foreign analysts complain about opaque multi-rate complexity.',
        tr: 'Mevduat faizleri sessizce yükselir ve fazla likidite daralır; ancak yabancı analistler çoklu faiz yapısının şeffaf olmadığından yakınır.',
        az: 'Əmanət faizləri sakitcə yüksəlir, lakin xarici analitiklər çoxqatlı faiz strukturunun şəffaf olmamasından şikayətlənir.',
      },
      balanceSheetNote: {
        en: 'Corridor sterilization tightens money markets discreetly at the expense of communication simplicity.',
        tr: 'Koridor sterilizasyonu para piyasasını sessizce sıkılaştırır ama iletişim sadeleşmesini zayıflatır.',
        az: 'Dəhliz sterilizasiyası bazarı sakit sıxlaşdırır, lakin kommunikasiya sadəliyini azaldır.',
      },
      termsUsed: ['open-market-operations', 'sterilization'],
    },
  ],
  'mpc-y1-q3-fiscal-dominance': [
    {
      id: 'mpc-q3-d',
      label: 'D',
      title: {
        en: 'Sell FX reserves discreetly through state banks to hold the exchange rate flat',
        tr: 'Kamu bankaları üzerinden sessizce döviz satarak kuru seçim sonuna kadar tut',
        az: 'Dövlət bankları vasitəsilə gizlicə valyuta satıb məzənnəni sabit saxla',
      },
      description: {
        en: 'Suppress visible inflation headlines amid [[fiscal-dominance|Fiscal Dominance]]—burning scarce reserves and storing up a post-election FX snap.',
        tr: '[[fiscal-dominance|Mali Baskınlık]] altında manşet enflasyonu geçici bastır—ancak kıt rezervleri eritip seçim sonrası sert kur şoku biriktir.',
        az: '[[fiscal-dominance|Fiskal Dominantlıq]] altında manşet inflyasiyanı müvəqqəti basdır—lakin ehtiyatları əridib məzənnə şoku topla.',
      },
      effects: { liquidity: -18, profitability: 6, marketTrust: -14, risk: 14 },
      feedback: {
        en: 'Headline prices look calmer for sixty days, yet Dr. Arda’s screen flashes red as net reserves sink and offshore swap desks smell blood.',
        tr: 'Manşet fiyatlar 60 gün sakin görünür ancak net rezervler erirken Dr. Arda’nın ekranı kırmızı alarm verir.',
        az: 'Qiymətlər müvəqqəti sakit görünür, lakin xalis ehtiyatlar kəskin azalır və bazar təzyiqi böyüyür.',
      },
      balanceSheetNote: {
        en: 'Backdoor FX intervention depletes external buffers without resolving underlying aggregate demand excess.',
        tr: 'Arka kapı döviz satışı dış tamponları tüketir ama temel toplam talep fazlalığını çözmez.',
        az: 'Gizli valyuta müdaxiləsi ehtiyatları əridir, lakin əsas tələb təzyiqini həll etmir.',
      },
      termsUsed: ['fiscal-dominance', 'aggregate-demand'],
      addFlags: ['mpc_gold_swap_drain'],
    },
  ],
  'mpc-y1-q4-inflation-report': [
    {
      id: 'mpc-q4-d',
      label: 'D',
      title: {
        en: 'Urge the cabinet to freeze administered utility & transit prices for 6 months',
        tr: 'Kabineye enerji ve ulaşım kamu fiyatlarını 6 ay dondurma önerisi sun',
        az: 'Hökumətə kommunal və nəqliyyat tariflərini 6 ay dondurmağı təklif et',
      },
      description: {
        en: 'Pull down short-term [[inflation-expectations|Inflation Expectations]] administratively—creating suppressed tariff deficits that will explode later.',
        tr: 'Kısa vadeli [[inflation-expectations|Enflasyon Beklentilerini]] idari olarak aşağı çek—ancak ileride patlayacak kamu zararı biriktir.',
        az: 'Qısamüddətli [[inflation-expectations|İnflyasiya Gözləntilərini]] inzibati yolla endir—lakin sonradan partlayacaq tarif kəsiri topla.',
      },
      effects: { liquidity: -8, profitability: 10, marketTrust: -12, risk: 12 },
      feedback: {
        en: 'Headline CPI prints softer this winter, yet bond investors look straight through suppressed utility tariffs and widen inflation breakevens.',
        tr: 'Manşet TÜFE bu kış yumuşak gelir ancak tahvil yatırımcıları baskılanmış kamu tarifelerini görerek risk primini artırır.',
        az: 'Manşet inflyasiya qışda yumşalır, lakin investorlar gizli büdcə kəsirini görüb etimadı azaldırlar.',
      },
      balanceSheetNote: {
        en: 'Administered price freezes delay inflation recognition while widening state enterprise fiscal deficits.',
        tr: 'İdari fiyat dondurma enflasyonu gizlerken kamu iktisadi teşebbüslerinin açığını büyütür.',
        az: 'İnzibati tarif dondurulması inflyasiyanı gizlədir, amma dövlət kəsirini böyüdür.',
      },
      termsUsed: ['inflation-expectations', 'anchoring'],
      addFlags: ['mpc_admin_price_freeze', 'fx_managed_y2'],
    },
  ],
  'mpc-y2-q5-carry-inflows': [
    {
      id: 'mpc-q5a-d',
      label: 'D',
      title: {
        en: 'Sterilize inflows by raising FX reserve requirements & buying gold bullion',
        tr: 'Girişleri sterilize etmek için döviz zorunlu karşılıklarını artır ve fiziki altın al',
        az: 'Axınları sterilizasiya etmək üçün valyuta ehtiyat normunu artır və qızıl al',
      },
      description: {
        en: 'Build sovereign [[fx-reserve-accumulation|FX Reserve Accumulation]] in gold while slowing hot [[carry-trade|Carry Trade]] money—raising commercial bank funding friction.',
        tr: 'Sıcak [[carry-trade|Carry Trade]] akımını frenleyip altınla [[fx-reserve-accumulation|Rezerv Birikimi]] yap—ancak bankaların fonlama maliyetini yükselt.',
        az: 'İsti [[carry-trade|Carry Trade]] axınını yavaşıdıb qızılla [[fx-reserve-accumulation|Ehtiyat Topla]]—amma bank xərclərini artır.',
      },
      effects: { liquidity: 14, profitability: -6, marketTrust: 6, risk: 4 },
      feedback: {
        en: 'Central bank gold vaults strengthen impressively, though tighter FX reserve rules slightly squeeze commercial bank margins.',
        tr: 'Merkez Bankası altın kasası güçlenir ancak sıkılaşan zorunlu karşılıklar banka kârlılığını bir miktar baskılar.',
        az: 'Mərkəzi Bankın qızıl ehtiyatı güclənir, lakin sərt normalar bank marjasını bir qədər sıxır.',
      },
      balanceSheetNote: {
        en: 'Diversifying reserve accumulation into gold hedges geopolitical risk while adding modest liquidity sterilization costs.',
        tr: 'Rezervleri altına çeşitlendirmek jeopolitik riski dengeler ama sterilizasyon maliyetini hafifçe artırır.',
        az: 'Ehtiyatları qızıla yönəltmək riski azaldır, amma sterilizasiya xərcini bir az artırır.',
      },
      termsUsed: ['fx-reserve-accumulation', 'carry-trade'],
    },
  ],
  'mpc-y2-q5-hard-landing-sme': [
    {
      id: 'mpc-q5b-d',
      label: 'D',
      title: {
        en: 'Relax NPL classification rules temporarily so banks hide distressed SME loans',
        tr: 'Bankalar batık KOBİ kredilerini erteleyebilsin diye NPL kurallarını geçici gevşet',
        az: 'Banklar problemli KOB kreditlərini gizlətsin deyə NPL qaydalarını müvəqqəti yumşalt',
      },
      description: {
        en: 'Mask rising [[npl|Non-Performing Loans (NPL)]] and ease the [[credit-crunch|Credit Crunch]] on paper—breeding zombie firms and hidden banking rot.',
        tr: 'Kâğıt üzerinde [[npl|Takipteki Kredileri]] gizleyip [[credit-crunch|Kredi Sıkışıklığını]] yumuşat—ancak zombi şirketler ve gizli bilanço çürümesi üret.',
        az: 'Kağız üzərində [[npl|Problemli Kreditləri]] gizlədib [[credit-crunch|Kredit Sıxıntısını]] yumşalt—amma zombi şirkətlər yarat.',
      },
      effects: { liquidity: -4, profitability: 6, marketTrust: -16, risk: 14 },
      feedback: {
        en: 'Headline bank capital ratios stay pretty this quarter, yet Deputy Governor Leyla warns evergreening bad loans always explodes twice as loud later.',
        tr: 'Banka sermaye oranları bu çeyrek parlak görünür ancak Leyla Hanım, batık kredileri ötelemenin ileride iki kat sert patlayacağını vurgular.',
        az: 'Bank göstəriciləri bu rüb yaxşı görünür, amma problemli kreditlərin gizlədilməsi gələcək böhranı böyüdür.',
      },
      balanceSheetNote: {
        en: 'Regulatory forbearance conceals credit losses temporarily while misallocating credit toward insolvent borrowers.',
        tr: 'Düzenleyici esneklik kredi zararlarını gizlerken kaynakları ödeme gücü olmayan şirketlere hapseder.',
        az: 'Tənzimləyici güzəşt zərərləri gizlədir və kreditləri zəif borclulara bağlayır.',
      },
      termsUsed: ['npl', 'credit-crunch'],
    },
  ],
  'mpc-y2-q5-fx-managed-spreads': [
    {
      id: 'mpc-q5c-d',
      label: 'D',
      title: {
        en: 'Expand off-balance-sheet FX swaps with domestic commercial banks',
        tr: 'Yurt içi ticari bankalarla bilanço dışı döviz swap hacmini genişlet',
        az: 'Yerli kommersiya bankları ilə balansdankənar valyuta svop həcmini artır',
      },
      description: {
        en: 'Inflate gross [[net-international-reserves|International Reserves]] optics without fixing the [[dual-exchange-rate|Dual Exchange Rate]]—deepening swap rollover vulnerability.',
        tr: '[[dual-exchange-rate|Çift Kur]] sorununu çözmeden brüt rezerv görüntüsünü şişir—ancak swap yenileme kırılganlığını büyüt.',
        az: '[[dual-exchange-rate|İkili Məzənnə]] problemini həll etmədən ümumi ehtiyat görüntüsünü şişirt—amma svop riskini artır.',
      },
      effects: { liquidity: 14, profitability: -8, marketTrust: -14, risk: 16 },
      feedback: {
        en: 'Gross reserve headlines look reassuring for a month, yet bond desks strip out borrowed swaps immediately and widen sovereign spreads.',
        tr: 'Brüt rezerv manşeti bir ay rahatlatıcı görünür ancak tahvil masaları ödünç swapları anında düşerek risk primini açar.',
        az: 'Ümumi ehtiyat rəqəmi yaxşı görünsə də, bazarlar borc svopunu çıxıb risk primini yüksəldir.',
      },
      balanceSheetNote: {
        en: 'Borrowed reserve optics fail to fool institutional markets and amplify maturity mismatch during capital outflows.',
        tr: 'Ödünç rezerv görüntüsü kurumsal piyasaları ikna etmez ve sermaye çıkışında vade riskini büyütür.',
        az: 'Borc ehtiyat görüntüsü investorları inandırmır və kapital çıxışında riski artırır.',
      },
      termsUsed: ['net-international-reserves', 'dual-exchange-rate'],
      addFlags: ['mpc_gold_swap_drain'],
    },
  ],
  'mpc-y2-q6-oil-shock': [
    {
      id: 'mpc-q6-d',
      label: 'D',
      title: {
        en: 'Open a subsidized central bank FX window exclusively for state energy importers',
        tr: 'Kamu enerji ithalatçıları için Merkez Bankası’ndan özel döviz penceresi aç',
        az: 'Dövlət enerji idxalçıları üçün xüsusi Mərkəzi Bank valyuta pəncərəsi aç',
      },
      description: {
        en: 'Shield spot currency markets from [[cost-push-inflation|Cost-Push Inflation]] energy bills—draining net FX reserves directly.',
        tr: 'Enerji faturalarının [[cost-push-inflation|Maliyet Enflasyonu]] etkisini spot piyasadan gizle—ancak net döviz rezervlerini doğrudan erit.',
        az: 'Enerji ödənişlərinin [[cost-push-inflation|Xərc İnflyasiyası]] təsirini bazardan kənarlaşdır—amma xalis ehtiyatları birbaşa xərclə.',
      },
      effects: { liquidity: -16, profitability: 10, marketTrust: -6, risk: 8 },
      feedback: {
        en: 'Spot exchange rates remain calm despite the oil spike, yet monthly energy transfers carve a deep notch out of net FX buffers.',
        tr: 'Petrol sıçramasına rağmen spot kur sakin kalır ancak aylık enerji transferleri net döviz rezervinden büyük parça koparır.',
        az: 'Neft bahalaşsa da spot məzənnə sakit qalır, lakin enerji ödənişləri valyuta ehtiyatlarını ciddi azaldır.',
      },
      balanceSheetNote: {
        en: 'Direct central bank FX sales to energy importers smooth spot volatility at the direct expense of reserve adequacy.',
        tr: 'Enerji ithalatçılarına doğrudan döviz satışı kur oynaklığını törpüler ama rezerv yeterliliğini eritir.',
        az: 'Enerji idxalçılarına birbaşa valyuta satışı dalğalanmanı azaltsa da, ehtiyatları zəiflədir.',
      },
      termsUsed: ['cost-push-inflation', 'core-vs-headline-inflation'],
    },
  ],
  'mpc-y2-q7-banking-duration': [
    {
      id: 'mpc-q7-d',
      label: 'D',
      title: {
        en: 'Allow banks to value underwater bonds at historical cost (HTM accounting tweak)',
        tr: 'Bankaların zarar yazan tahvilleri alış maliyetiyle (HTM) değerlemesine izin ver',
        az: 'Bankların zərərli istiqrazları alış qiyməti ilə (HTM) uçota almasına icazə ver',
      },
      description: {
        en: 'Mask unrealized [[duration-risk|Duration Risk]] without printing money—avoiding immediate [[moral-hazard|Moral Hazard]] bailouts while leaving solvency opaque.',
        tr: 'Para basmadan gerçekleşmemiş [[duration-risk|Durasyon Riskini]] muhasebe kuralıyla ört—ancak bilanço şeffaflığını ve yatırımcı güvenini zedele.',
        az: 'Pul çap etmədən [[duration-risk|Müddət Riskini]] mühasibat qaydası ilə ört—amma şəffaflığı və etibarı zədələ.',
      },
      effects: { liquidity: 4, profitability: 4, marketTrust: -12, risk: 10 },
      feedback: {
        en: 'Bank balance sheets avoid immediate accounting hits, yet bank equity analysts apply steep valuation discounts for hidden bond losses.',
        tr: 'Banka bilançoları anlık zarar yazmaktan kurtulur ancak hisse analistleri gizli tahvil zararları nedeniyle bankalara iskonto uygular.',
        az: 'Bank balansları ani zərərdən qaçır, lakin analitiklər gizli itkilərə görə etimadı azaldırlar.',
      },
      balanceSheetNote: {
        en: 'Accounting reclassifications ease short-term capital ratios without resolving underlying interest-rate duration exposure.',
        tr: 'Muhasebe sınıflama değişiklikleri anlık sermaye oranını korur ama temel faiz durasyon riskini yok etmez.',
        az: 'Mühasibat dəyişikliyi qısa göstəriciləri qorusa da, əsas faiz riskini aradan qaldırmır.',
      },
      termsUsed: ['duration-risk', 'moral-hazard'],
    },
  ],
  'mpc-y2-q8-rating-review': [
    {
      id: 'mpc-q8-d',
      label: 'D',
      title: {
        en: 'Dismiss rating agencies publicly and pivot toward bilateral regional credit lines',
        tr: 'Kredi derecelendirme kuruluşlarını kamuoyu önünde eleştirip bölgesel kredilere yönel',
        az: 'Reytinq agentliklərini tənqid edib regional ikitərəfli kredit xətlərinə yönəl',
      },
      description: {
        en: 'Rally domestic political backing while rejecting [[central-bank-independence|Independence]] scrutiny—widening Western [[sovereign-spread|Sovereign Spreads]].',
        tr: 'Yurt içi siyasi destek kazan—ancak Batı tahvil piyasalarında [[sovereign-spread|Ülke Risk Primini]] sertçe aç.',
        az: 'Daxili siyasi dəstək qazan—lakin Qərb bazarlarında [[sovereign-spread|Suveren Spredi]] kəskin genişləndir.',
      },
      effects: { liquidity: 10, profitability: -6, marketTrust: -18, risk: 12 },
      feedback: {
        en: 'A regional swap deposit arrives quickly, yet global pension funds freeze new Eurobond allocations and borrowing spreads jump 180 bps.',
        tr: 'Bölgesel bir depo hattı hızla gelir ancak küresel fonlar yeni Eurobond alımını durdurur ve borçlanma faizleri 180 baz puan sıçrar.',
        az: 'Regional vəsait tez gəlir, lakin qlobal fondlar istiqraz alışını dayandırır və borc xərci yüksəlir.',
      },
      balanceSheetNote: {
        en: 'Confronting institutional rating frameworks raises external funding costs and narrows sovereign investor diversity.',
        tr: 'Derecelendirme çerçeveleriyle çatışmak dış borçlanma maliyetini yükseltir ve yatırımcı tabanını daraltır.',
        az: 'Reytinq qurumları ilə qarşıdurma xarici borc xərcini artırır və investor bazasını daraldır.',
      },
      termsUsed: ['central-bank-independence', 'sovereign-spread'],
    },
  ],
  'mpc-y3-q9-services-stickiness': [
    {
      id: 'mpc-q9-d',
      label: 'D',
      title: {
        en: 'Pair a modest 100 bps rate cut with strict quantitative caps on retail loan growth',
        tr: '100 baz puanlık küçük bir faiz indirimini sıkı kredi büyüme sınırıyla dengele',
        az: '100 baza bəndi kiçik endirimi pərakəndə kredit artım limiti ilə tarazlaşdır',
      },
      description: {
        en: 'Ease SME stress while restraining [[backward-indexation|Backward Indexation]] demand via credit ceilings—at the cost of distorting bank loan pricing.',
        tr: 'Kredi tavanıyla [[backward-indexation|Geriye Dönük Endeksleme]] talebini frenlerken KOBİ stresini azalt—ancak kredi fiyatlamasını boz.',
        az: 'Kredit limiti ilə tələbi cilovlayaraq kiçik biznesi rahatlat—lakin bank kredit qiymətlərini bir qədər təhrif et.',
      },
      effects: { liquidity: -4, profitability: 6, marketTrust: -4, risk: -6 },
      feedback: {
        en: 'Factory owners breathe slightly easier without igniting a consumer binge, though banks grumble over complex monthly growth ceilings.',
        tr: 'Sanayiciler tüketim patlaması olmadan hafif nefes alır ancak bankalar karmaşık aylık kredi kotalarından yakınır.',
        az: 'İstehsalçılar bir qədər rahat nəfəs alır, lakin banklar mürəkkəb kredit limitlərindən narazı qalır.',
      },
      balanceSheetNote: {
        en: 'Hybrid policy mixes ease headline rate tension while introducing microeconomic credit-allocation friction.',
        tr: 'Karma politika bileşimi faiz gerilimini azaltır ama kredi tahsisinde mikro sürtünme yaratır.',
        az: 'Qarışıq siyasət faiz gərginliyini yumşaltsa da, kredit bölgüsündə sürtünmə yaradır.',
      },
      termsUsed: ['backward-indexation', 'services-disinflation'],
    },
  ],
  'mpc-y3-q10-global-pivot': [
    {
      id: 'mpc-q10-d',
      label: 'D',
      title: {
        en: 'Use global rate cuts to unwind FX reserves & retire expensive central bank swaps',
        tr: 'Küresel faiz indirimini fırsat bilip pahalı döviz swaplarını tamamen kapat',
        az: 'Qlobal faiz endirimlərindən yararlanıb bahalı valyuta svoplarını tam bağla',
      },
      description: {
        en: 'Clean up the central bank balance sheet during the favorable [[global-liquidity-cycle|Global Liquidity Cycle]]—temporarily slowing domestic credit relief.',
        tr: 'Elverişli [[global-liquidity-cycle|Küresel Likidite Döngüsünde]] Merkez Bankası bilançosunu temizle—ancak yurt içi kredi rahatlamasını geciktir.',
        az: 'Əlverişli [[global-liquidity-cycle|Qlobal Likvidlik Tsiklində]] Mərkəzi Bank balansını təmizlə—amma daxili kredit yumşalmasını ləngit.',
      },
      effects: { liquidity: 14, profitability: 6, marketTrust: 10, risk: 8 },
      feedback: {
        en: 'Net reserves excluding swaps turn cleanly positive for the first time in years, winning deep Wall Street applause while domestic builders wait longer for cheap credit.',
        tr: 'Swap hariç net rezervler yıllar sonra ilk kez net artıya geçer; küresel piyasalar alkışlarken yurt içi inşaat sektörü biraz daha bekler.',
        az: 'Svoplar çıxılmaqla xalis ehtiyatlar müsbətə çıxır; qlobal bazarlar alqışlasa da, daxili sektor ucuz kredit gözləyir.',
      },
      balanceSheetNote: {
        en: 'Retiring central bank swap liabilities during global easing permanently improves external shock resilience.',
        tr: 'Küresel gevşeme döneminde swap yükümlülüklerini kapatmak dış şok dayanıklılığını kalıcı artırır.',
        az: 'Qlobal yumşalma zamanı svop öhdəliklərini bağlamaq xarici şoklara dayanıqlığı artırır.',
      },
      termsUsed: ['global-liquidity-cycle', 'interest-rate-differential'],
    },
  ],
  'mpc-y3-q11-structural-limits': [
    {
      id: 'mpc-q11-d',
      label: 'D',
      title: {
        en: 'Offer exporters subsidized FX conversion bonuses funded by central bank seigniorage',
        tr: 'İhracatçılara Merkez Bankası kaynaklı döviz dönüşüm destek primi ver',
        az: 'İxracatçılara Mərkəzi Bank hesabına valyuta konvertasiya bonusu ödə',
      },
      description: {
        en: 'Placate manufacturers without moving off the [[neutral-rate|Neutral Rate (r*)]]—printing quiet quasi-fiscal liquidity that slows disinflation.',
        tr: '[[neutral-rate|Doğal Faizden]] sapmadan ihracatçıyı yatıştır—ancak dezenflasyonu yavaşlatan sessiz emisyon maliyeti üstlen.',
        az: '[[neutral-rate|Neytral Faizdən]] dönmədən ixracatçıları sakitləşdir—amma inflyasiyanı ləngidən emissiya xərci yarat.',
      },
      effects: { liquidity: 8, profitability: -10, marketTrust: -8, risk: -6 },
      feedback: {
        en: 'Exporter associations stop lobbying against you, yet Dr. Arda notes the extra currency conversion bonuses leak back into domestic liquidity.',
        tr: 'İhracatçı birlikleri muhalefeti bırakır ancak Dr. Arda, dönüşüm primlerinin iç likiditeyi yeniden genişlettiğini raporlar.',
        az: 'İxracatçılar etirazı dayandırır, lakin bonuslar daxili pul kütləsini yenidən artırır.',
      },
      balanceSheetNote: {
        en: 'Central bank export subsidies blur fiscal and monetary boundaries and dilute disinflation discipline.',
        tr: 'Merkez Bankası kaynaklı ihracat destekleri maliye-para sınırı bulandırır ve dezenflasyonu geciktirir.',
        az: 'Mərkəzi Bank ixrac subsidiyaları fiskal-monetar sərhədi pozur və dezinflasiyanı ləngidir.',
      },
      termsUsed: ['neutral-rate', 'supply-side-reform'],
    },
  ],
  'mpc-y3-q12-monetary-legacy': [
    {
      id: 'mpc-q12-d',
      label: 'D',
      title: {
        en: 'Propose an explicit nominal GDP & exchange-rate band hybrid doctrine',
        tr: 'Nominal GSYH büyümesi ve esnek kur bandını birleştiren hibrit bir rejim öner',
        az: 'Nominal ÜDM artımı və çevik məzənnə dəhlizini birləşdirən hibrid rejim təklif et',
      },
      description: {
        en: 'Chart an unorthodox emerging-market alternative to pure [[inflation-targeting-regime|Inflation Targeting]]—balancing growth optics while testing market clarity.',
        tr: 'Saf [[inflation-targeting-regime|Enflasyon Hedeflemesine]] alternatif gelişmekte olan ülke modeli sun—büyümeyi destekle ama piyasa şeffaflığını sına.',
        az: 'Saf [[inflation-targeting-regime|İnflyasiya Hədəfləməsinə]] alternativ hibrid model qur—artımı dəstəklə, amma bazar aydınlığını sına.',
      },
      effects: { liquidity: 6, profitability: 6, marketTrust: -8, risk: -6 },
      feedback: {
        en: 'Academic economists debate your innovative framework enthusiastically, while conservative bond funds demand clearer inflation anchor rules.',
        tr: 'Akademik iktisatçılar yenilikçi modelinizi tartışırken muhafazakâr tahvil fonları daha net bir enflasyon çıpası talep eder.',
        az: 'İqtisadçılar modelinizi müzakirə edir, lakin mühafizəkar fondlar daha aydın inflyasiya lövbəri istəyir.',
      },
      balanceSheetNote: {
        en: 'Multi-target monetary frameworks offer cyclical flexibility at the cost of reduced rule-based predictability.',
        tr: 'Çok hedefli para politikası döngüsel esneklik sunar ama kural bazlı öngörülebilirliği azaltır.',
        az: 'Çoxhədəfli pul rejimi çeviklik versə də, qayda əsaslı proqnozlaşdırmanı zəiflədir.',
      },
      termsUsed: ['inflation-targeting-regime', 'macroeconomic-equilibrium'],
    },
  ],
};
