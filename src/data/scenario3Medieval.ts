import type {
  DynamicPoolEvent,
  QuarterlyStance,
  Scenario,
} from '../types/simulator';
import { SCENARIO_3_QUARTERS } from './scenario3Quarters';

const SCENARIO_3_EVENT_POOL: DynamicPoolEvent[] = [
  {
    id: 'med-pool-coin-clippers',
    speakerId: 'clara',
    categoryBadge: {
      en: 'MONETARY INTEGRITY ALERT',
      tr: 'SİKKE GÜVENLİĞİ ALARMI',
      az: 'SİKKƏ TƏHLÜKƏSİZLİYİ HƏYƏCANI',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'profitability',
      operator: '<',
      value: 35,
    },
    priority: 100,
    title: {
      en: 'Coin Clipping Syndicate Exposed',
      tr: 'Sikke Kırpma Şebekesi Ortaya Çıktı',
      az: 'Sikkə Kəsmə Şəbəkəsi Aşkarlandı',
    },
    description: {
      en: 'Archivist Clara holds a jagged florin to the torchlight: “Underground clippers are shaving silver edges off royal coins—every baker now weighs coins on brass scales, driving [[transaction-costs|Transaction Costs]] sky-high.” Without milled-edge re-minting and strict [[assay|Assay]] enforcement, stealth [[coin-debasement|Debasement]] will paralyze trade.',
      tr: 'Arşivci Clara tırtıklı bir florini meşale ışığına tutuyor: “Yeraltı şebekeleri sikkelerin kenarından gümüş tıraşlıyor—artık her esnaf parayı terazide tartıyor ve [[transaction-costs|İşlem Maliyetleri]] fırladı.” Sıkı [[assay|Ayar Denetimi]] yapılmazsa gizli [[coin-debasement|Tağşiş]] ticareti kilitleyecek.',
      az: 'Arxivçi Klara kənarı yonulmuş florini işığa tutur: “Gizli dəstələr sikkələrin qırağından gümüş kəsir—hər tacir pulu tərəzidə çəkir, [[transaction-costs|Əməliyyat Xərcləri]] sıçrayıb.” Sərt [[assay|Əyar Yoxlaması]] olmadan gizli [[coin-debasement|Tağşiş]] ticarəti iflic edəcək.',
    },
    marketSignal: {
      en: 'COIN PURITY < 35 · SILVER SHAVINGS IN LOWER WARD · SCALES AT EVERY STALL',
      tr: 'SİKKE AYARI < 35 · ALT MAHALLEDE GÜMÜŞ KIRPINTISI · TEZGÂHLARDA TERAZİ',
      az: 'SİKKƏ ƏYARI < 35 · GÜMÜŞ QIRINTILARI · HƏR DÜKANDA TƏRƏZİ',
    },
    terms: ['coin-debasement', 'transaction-costs', 'assay'],
    choices: [
      {
        id: 'med-pool-clip-a',
        label: 'A',
        title: {
          en: 'Mint grooved-edge coins and fund royal Assay inspectors',
          tr: 'Tırtıllı kenarlı sikke bas ve kraliyet Ayar Denetçileri ata',
          az: 'Kənarı naxışlı sikkə zərb et və Əyar Müfəttişləri təyin et',
        },
        description: {
          en: 'Adopt grooved coin edges that expose clipping immediately and deploy [[assay|Assay]] officers to slash market [[transaction-costs|Transaction Costs]].',
          tr: 'Kırpmayı anında belli eden tırtıllı sikke basımına geç ve [[transaction-costs|İşlem Maliyetlerini]] düşürmek için [[assay|Ayar Denetçileri]] görevlendir.',
          az: 'Kəsilməni dərhal göstərən naxışlı sikkəyə keç və [[transaction-costs|Əməliyyat Xərclərini]] azaltmaq üçün [[assay|Əyar Müfəttişləri]] yerləşdir.',
        },
        effects: { liquidity: -10, profitability: 15, marketTrust: 5, risk: -5 },
        macroEffects: { coinPurityPct: 10 },
        feedback: {
          en: 'Clippers lose their livelihood overnight and merchants pack away their scales, restoring swift commerce across the market square.',
          tr: 'Kırpıcılar bir gecede işsiz kalır ve tüccarlar terazileri kaldırır; pazar meydanında hızlı ticaret geri döner.',
          az: 'Saxtakarlar bir gecədə dayanır və tacirlər tərəziləri yığışdırır; bazarda sürətli ticarət bərpa olunur.',
        },
        balanceSheetNote: {
          en: 'Lowers verification friction across the entire economy, lifting velocity and coin acceptance.',
          tr: 'Tüm ekonomide doğrulama sürtünmesini düşürerek ticaret hızını ve sikke kabulünü yükseltir.',
          az: 'Bütün iqtisadiyyatda yoxlama xərclərini azaldaraq ticarət sürətini və sikkəyə inamı artırır.',
        },
        termsUsed: ['assay', 'transaction-costs'],
      },
      {
        id: 'med-pool-clip-b',
        label: 'B',
        title: {
          en: 'Ignore clipping and keep tax collectors accepting by weight only',
          tr: 'Kırpmayı görmezden gel, vergiyi yalnızca ağırlıkla tahsil et',
          az: 'Kəsilməyə göz yum, vergini yalnız çəki ilə qəbul et',
        },
        description: {
          en: 'Save minting gold today while letting private merchants absorb mounting [[transaction-costs|Transaction Costs]] and creeping [[coin-debasement|Debasement]].',
          tr: 'Darphane masrafından kaçın; artan [[transaction-costs|İşlem Maliyetlerini]] ve [[coin-debasement|Tağşiş]] yükünü özel piyasaya bırak.',
          az: 'Zərbxana xərcindən yayın; artan [[transaction-costs|Əməliyyat Xərclərini]] və [[coin-debasement|Tağşiş]] yükünü bazara burax.',
        },
        effects: { liquidity: 5, profitability: -10, marketTrust: -10, risk: 10 },
        macroEffects: { coinPurityPct: -5 },
        feedback: {
          en: 'Royal tax intake holds steady by weight, yet retail commerce slows to a crawl as angry shoppers argue over every shaved silver edge.',
          tr: 'Ağırlık bazlı vergi geliri korunur ancak her alışverişte yaşanan tartım kavgaları şehir ticaretini felç eder.',
          az: 'Çəki üzrə vergi yığımı qorunsa da, hər alış-verişdə yaşanan çəki mübahisələri ticarəti ləngidir.',
        },
        balanceSheetNote: {
          en: 'Fails to fix monetary medium-of-exchange quality, imposing a hidden tax on every private trade.',
          tr: 'Paranın değişim aracı kalitesini onarmadığı için her özel işlemde gizli bir maliyet yaratır.',
          az: 'Pulun mübadilə keyfiyyətini düzəltmədiyi üçün hər əməliyyatda gizli xərc yaradır.',
        },
        termsUsed: ['coin-debasement', 'transaction-costs'],
      },
    ],
  },

  {
    id: 'med-pool-peasant-riot',
    speakerId: 'thorne',
    categoryBadge: {
      en: 'CIVIL UNREST ALERT',
      tr: 'HALK İSYANI ALARMI',
      az: 'XALQ ÜSYANI HƏYƏCANI',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'risk',
      operator: '>',
      value: 70,
    },
    priority: 105,
    title: {
      en: 'Peasant Tax Riot at the Salt Bridge',
      tr: 'Tuz Köprüsünde Köylü Vergi İsyanı',
      az: 'Duz Körpüsündə Kəndli Vergi Üsyanı',
    },
    description: {
      en: 'Captain Thorne rides back with ash on his cloak: “Torch-bearing villagers have blockaded the tax collector’s bridge, demanding abolition of the salt levy!” Because salt is a necessity, the [[tax-incidence|Tax Incidence]] of this [[regressive-tax|Regressive Tax]] crushes the poor—pushing revenues past the peak of the [[laffer-curve|Laffer Curve]].',
      tr: 'Yüzbaşı Thorne pelerininde küllerle dönüyor: “Meşaleli köylüler tahsildar köprüsünü kapattı, tuz vergisinin kalkmasını istiyorlar!” Bu [[regressive-tax|Regresif Verginin]] [[tax-incidence|Nihai Yükü]] yoksulları ezerken tahsilat [[laffer-curve|Laffer Eğrisinin]] ötesine düşmüş durumda.',
      az: 'Kapitan Torn külə bulaşmış plaşla qayıdır: “Məşəlli kəndlilər vergi körpüsünü bağlayıb duz vergisinin ləğvini tələb edirlər!” Bu [[regressive-tax|Reqressiv Verginin]] [[tax-incidence|Yükü]] yoxsulları əzir və yığım [[laffer-curve|Laffer Əyrisinin]] pikini keçib.',
    },
    marketSignal: {
      en: 'REVOLT RISK > 70 · SALT BRIDGE BLOCKADED · TAX COLLECTORS FLEEING',
      tr: 'İSYAN RİSKİ > 70 · TUZ KÖPRÜSÜ KAPALI · TAHSİLDARLAR KAÇIYOR',
      az: 'ÜSYAN RİSKİ > 70 · DUZ KÖRPÜSÜ BAĞLIDIR · VERGİYIĞANLAR QAÇIR',
    },
    terms: ['regressive-tax', 'tax-incidence', 'laffer-curve'],
    choices: [
      {
        id: 'med-pool-riot-a',
        label: 'A',
        title: {
          en: 'Repeal the salt tax and shift duties onto luxury silk & wine',
          tr: 'Tuz vergisini kaldırıp lüks ipek ve şaraba vergi kaydır',
          az: 'Duz vergisini ləğv et və lüks ipək ilə şəraba vergi tətbiq et',
        },
        description: {
          en: 'Replace the hated [[regressive-tax|Regressive Tax]] with a progressive luxury excise—moving back to the productive side of the [[laffer-curve|Laffer Curve]].',
          tr: 'Nefret edilen [[regressive-tax|Regresif Vergiyi]] lüks tüketim vergisiyle değiştir; [[laffer-curve|Laffer Eğrisinde]] verimli bölgeye dön.',
          az: 'Nifrət edilən [[regressive-tax|Reqressiv Vergini]] lüks aksizlə əvəz et; [[laffer-curve|Laffer Əyrisində]] səmərəli zonaya qayıt.',
        },
        effects: { liquidity: -10, profitability: 5, marketTrust: -5, risk: -25 },
        feedback: {
          en: 'Villagers extinguish their torches and reopen the bridge within hours; while nobles grumble at pricier wine, compliance across rural markets rebounds.',
          tr: 'Köylüler meşaleleri söndürüp saatler içinde köprüyü açar; soylular şarap zammına söylense de kırsal vergi uyumu hızla toparlanır.',
          az: 'Kəndlilər məşəlləri söndürüb saatlar içində körpünü açır; zadəganlar şərab vergisinə narazı qalsa da kənd ticarəti bərpa olunur.',
        },
        balanceSheetNote: {
          en: 'Improves equity of tax incidence and slashes insurrection risk with moderate short-term revenue dip.',
          tr: 'Vergi adaletini iyileştirir ve ölçülü gelir maliyetiyle isyan riskini sert biçimde düşürür.',
          az: 'Vergi ədalətini yaxşılaşdırır və mülayim gəlir itkisi ilə üsyan riskini kəskin azaldır.',
        },
        termsUsed: ['regressive-tax', 'tax-incidence', 'laffer-curve'],
      },
      {
        id: 'med-pool-riot-b',
        label: 'B',
        title: {
          en: 'Send mounted garrison troops to clear the bridge by force',
          tr: 'Köprüyü zorla açmak için süvari garnizonunu gönder',
          az: 'Körpünü güclə açmaq üçün süvari qarnizonunu göndər',
        },
        description: {
          en: 'Enforce royal authority and preserve the salt levy—risking bloodshed and wider revolt.',
          tr: 'Kraliyet otoritesini ve tuz vergisini zorla koru; kan dökülmesi ve daha büyük ayaklanma riskini üstlen.',
          az: 'Kraliyyət nüfuzunu və duz vergisini güclə qoru; qan tökülməsi və geniş üsyan riskini gözə al.',
        },
        effects: { liquidity: 5, profitability: -5, marketTrust: 5, risk: 15 },
        macroEffects: { garrisonStrength: -8 },
        feedback: {
          en: 'Cavalry disperse the crowd, yet burned tollhouses and martyred villagers turn quiet discontent into open rebellion across three counties.',
          tr: 'Süvariler kalabalığı dağıtır ancak yanan gişeler ve öfkeli köyler sessiz tepkiyi üç bölgede açık başkaldırıya dönüştürür.',
          az: 'Süvarilər izdihamı dağıtsa da, yanan postlar sakit narazılığı üç bölgədə açıq qiyama çevirir.',
        },
        balanceSheetNote: {
          en: 'Coercive collection preserves nominal levy rates while eroding garrison strength and triggering severe revolt risk.',
          tr: 'Zorlayıcı tahsilat kâğıt üzerinde vergiyi korur ama garnizonu yıpratıp isyan riskini tırmandırır.',
          az: 'Məcburi yığım kağız üzərində vergini saxlasa da, qarnizonu zəiflədir və üsyan riskini təhlükəli həddə qaldırır.',
        },
        termsUsed: ['regressive-tax', 'political-economy'],
      },
    ],
  },

  {
    id: 'med-pool-venetian-fleet',
    speakerId: 'vane',
    categoryBadge: {
      en: 'MARITIME WINDFALL',
      tr: 'DENİZ TİCARETİ FIRSATI',
      az: 'DƏNİZ TİCARƏTİ FÜRSƏTİ',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'liquidity',
      operator: '>',
      value: 60,
    },
    priority: 90,
    title: {
      en: 'Venetian Merchant Fleet Arrival',
      tr: 'Venedik Ticaret Filosu Limana Ulaştı',
      az: 'Venesiya Ticarət Donanması Limana Çatdı',
    },
    description: {
      en: 'White sails fill Valenwood Bay as Master Vane grins: “Twelve Venetian galleons want our fine wool and offer gold florins for harbor privileges!” Welcoming the fleet boosts your [[balance-of-trade|Balance of Trade]] and [[port-duty|Port Duty]] intake—though sudden gold inflows also trigger David Hume’s [[specie-flow|Specie Flow]] effects.',
      tr: 'Valenwood Körfezi beyaz yelkenlerle dolarken Usta Vane gülümsüyor: “On iki Venedik kalyonu yünümüzü almak ve liman imtiyazı için altın florin ödemek istiyor!” Filoyu ağırlamak [[balance-of-trade|Dış Ticaret Dengesini]] ve [[port-duty|Liman Resmini]] güçlendirir; ancak [[specie-flow|Madeni Para Akımı]] etkisine dikkat.',
      az: 'Valenvud körfəzi ağ yelkənlərlə dolarkən Usta Veyn gülümsəyir: “On iki Venesiya gəmisi yunumuzu almaq və liman hüququ üçün qızıl florin təklif edir!” Donanmanı qəbul etmək [[balance-of-trade|Ticarət Balansını]] və [[port-duty|Liman Rüsumunu]] gücləndirir.',
    },
    marketSignal: {
      en: 'ROYAL COFFERS > 60 · 12 VENETIAN GALLEONS · GOLD FLORIN INFLOW',
      tr: 'HAZİNE > 60 · 12 VENEDİK KALYONU · ALTIN FLORİN GİRİŞİ',
      az: 'XƏZİNƏ > 60 · 12 VENESİYA GƏMİSİ · QIZIL FLORİN AXINI',
    },
    terms: ['balance-of-trade', 'specie-flow', 'port-duty'],
    choices: [
      {
        id: 'med-pool-ven-a',
        label: 'A',
        title: {
          en: 'Grant competitive Port Duties and build permanent Venetian piers',
          tr: 'Rekabetçi Liman Resmi tanı ve kalıcı Venedik iskeleleri inşa et',
          az: 'Rəqabətli Liman Rüsumu tətbiq et və daimi Venesiya körpüləri tik',
        },
        description: {
          en: 'Offer fair [[port-duty|Port Duty]] rates to make Valenwood a recurring trade hub, strengthening long-run [[balance-of-trade|Balance of Trade]] surpluses.',
          tr: 'Valenwood’u kalıcı ticaret üssü yapmak için adil [[port-duty|Liman Resmi]] uygula ve uzun vadeli [[balance-of-trade|Dış Ticaret Dengesini]] güçlendir.',
          az: 'Valenvudu daimi ticarət mərkəzinə çevirmək üçün ədalətli [[port-duty|Liman Rüsumu]] qoy və uzunmüddətli [[balance-of-trade|Ticarət Balansını]] gücləndir.',
        },
        effects: { liquidity: 10, profitability: 15, marketTrust: 10, risk: -5 },
        macroEffects: { coinPurityPct: 4 },
        feedback: {
          en: 'Venetian captains sign five-year berth contracts, anchoring recurring gold exports without overheating domestic prices.',
          tr: 'Venedikli kaptanlar beş yıllık liman anlaşması imzalar; iç fiyatları şişirmeden kalıcı altın ihracat akışı kurulur.',
          az: 'Venesiya kapitanları beşillik liman müqaviləsi imzalayır; daxili qiymətləri qızdırmadan davamlı qızıl ixracı qurulur.',
        },
        balanceSheetNote: {
          en: 'Converts a one-time fleet visit into recurring export cash flow and deeper port trade infrastructure.',
          tr: 'Tek seferlik filo ziyaretini sürdürülebilir ihracat nakit akışına ve güçlü liman altyapısına dönüştürür.',
          az: 'Birdəfəlik gəlişi davamlı ixrac pul axınına və güclü liman infrastrukturuna çevirir.',
        },
        termsUsed: ['port-duty', 'balance-of-trade'],
      },
      {
        id: 'med-pool-ven-b',
        label: 'B',
        title: {
          en: 'Charge steep emergency harbor tariffs for maximum gold now',
          tr: 'Anlık azami altın için fahiş liman harcı kes',
          az: 'Dərhal maksimum qızıl üçün yüksək liman rüsumu tut',
        },
        description: {
          en: 'Extract maximum one-time bullion via punitive [[port-duty|Port Duty]] surcharges while accepting slower repeat trade and local [[specie-flow|Specie Flow]] inflation.',
          tr: 'Tek seferde en yüksek altını çekmek için yüksek [[port-duty|Liman Resmi]] uygula; tekrar ticaret kaybını göze al.',
          az: 'Birdəfəlik maksimum qızıl yığmaq üçün yüksək [[port-duty|Liman Rüsumu]] qoy; gələcək gəmilərin getməsi riskini qəbul et.',
        },
        effects: { liquidity: 20, profitability: -5, marketTrust: -5, risk: 5 },
        macroEffects: { grainPriceIndex: 8 },
        feedback: {
          en: 'Your vaults swell with Venetian ducats today, yet the Admiral vows to steer next autumn’s fleet toward rival southern harbors.',
          tr: 'Kasalarınız bugün Venedik dukalarıyla dolar ancak Amiral gelecek sonbahar filosunu rakip güney limanlarına çevirmeye yemin eder.',
          az: 'Xəzinəniz bu gün Venesiya qızılları ilə dolur, lakin Admiral növbəti payız donanmasını rəqib limanlara yönəldəcəyini bildirir.',
        },
        balanceSheetNote: {
          en: 'Short-term fiscal extraction sacrifices recurring maritime comparative advantage.',
          tr: 'Kısa vadeli mali tahsilat uğruna uzun vadeli deniz ticareti avantajı kaybedilir.',
          az: 'Qısamüddətli fiskal qazanc naminə uzunmüddətli dəniz ticarəti üstünlüyü itirilir.',
        },
        termsUsed: ['port-duty', 'specie-flow'],
      },
    ],
  },

  {
    id: 'med-pool-silver-vein',
    speakerId: 'clara',
    categoryBadge: {
      en: 'MACRO DISCOVERY',
      tr: 'MAKRO KEŞİF',
      az: 'MAKRO KƏŞF',
    },
    triggerCondition: { type: 'default' },
    priority: 55,
    title: {
      en: 'Silver Vein Discovery in the Western Hills',
      tr: 'Batı Tepelerinde Zengin Gümüş Damarı Bulundu',
      az: 'Qərb Təpələrində Zəngin Gümüş Yatağı Tapıldı',
    },
    description: {
      en: 'Miners bring gleaming raw ore to the Mint as Archivist Clara warns calmly: “Sudden silver wealth can double our [[money-supply|Money Supply]] overnight—if we spend it recklessly, we’ll trigger a 16th-century [[price-revolution|Price Revolution]] and [[resource-curse|Resource Curse]] that ruins our wool workshops.”',
      tr: 'Madenciler darphaneye saf gümüş cevheri getirirken Arşivci Clara soğukkanlılıkla uyarıyor: “Ani gümüş zenginliği [[money-supply|Para Arzını]] bir gecede katlayabilir—kontrolsüz harcarsak atölyelerimizi çökerten bir [[price-revolution|Fiyat Devrimi]] ve [[resource-curse|Kaynak Laneti]] başlar.”',
      az: 'Mədənçilər zərbxanaya saf gümüş filizi gətirərkən Arxivçi Klara xəbərdarlıq edir: “Qəfil gümüş sərvəti [[money-supply|Pul Təklifini]] bir gecədə qatlayıb emalatxanalarımızı dağıdan [[price-revolution|Qiymət İnqilabı]] və [[resource-curse|Resurs Lənəti]] yarada bilər.”',
    },
    marketSignal: {
      en: 'WESTERN SILVER STRIKE · BULLION SUPPLY SURGING · INFLATION RISK',
      tr: 'BATI GÜMÜŞ KEŞFİ · KÜLÇE ARZI PATLIYOR · ENFLASYON RİSKİ',
      az: 'QƏRB GÜMÜŞ YATAĞI · KÜLÇƏ TƏKLİFİ ARTIR · İNFLYASİYA RİSKİ',
    },
    terms: ['resource-curse', 'price-revolution', 'money-supply'],
    choices: [
      {
        id: 'med-pool-silv-a',
        label: 'A',
        title: {
          en: 'Sterilize half the silver into a Sovereign Reserve Vault',
          tr: 'Gümüşün yarısını sterilize edip Uzun Vadeli Rezerv Mahzeninde sakla',
          az: 'Gümüşün yarısını sterilizasiya edib Strateji Ehtiyat Fonduna ayır',
        },
        description: {
          en: 'Avoid the [[resource-curse|Resource Curse]] by pacing minting carefully—retiring foreign debt and storing surplus silver bullion outside domestic [[money-supply|Money Supply]].',
          tr: '[[resource-curse|Kaynak Lanetinden]] kaçınmak için darphane hızını sınırla; dış borç ödeyip fazla gümüşü iç [[money-supply|Para Arzının]] dışında tut.',
          az: '[[resource-curse|Resurs Lənətindən]] qorunmaq üçün zərb sürətini məhdudlaşdır; xarici borcu ödəyib artıq gümüşü daxili [[money-supply|Pul Təklifindən]] kənar saxla.',
        },
        effects: { liquidity: 15, profitability: 10, marketTrust: 10, risk: -10 },
        macroEffects: { coinPurityPct: 6, crownDebtFlorins: -20 },
        feedback: {
          en: 'By acting like a medieval sovereign wealth fund, you strengthen reserves and retire debt without triggering domestic price inflation.',
          tr: 'Ortaçağın varlık fonu gibi davranarak iç enflasyonu körüklemeden rezervleri güçlendirip dış borcu azaltırsınız.',
          az: 'Orta əsrin suveren fondu kimi davranaraq daxili inflyasiya yaratmadan ehtiyatları gücləndirib borcu azaldırsınız.',
        },
        balanceSheetNote: {
          en: 'Sterilizing commodity windfalls prevents Dutch Disease and turns volatile extraction into permanent solvency.',
          tr: 'Emtia rüzgâr gelirini sterilize etmek Hollanda Hastalığını önler ve kalıcı ödeme gücü sağlar.',
          az: 'Xammal gəlirini sterilizasiya etmək Hollandiya Xəstəliyini önləyir və daimi ödəmə qabiliyyəti yaradır.',
        },
        termsUsed: ['resource-curse', 'money-supply'],
      },
      {
        id: 'med-pool-silv-b',
        label: 'B',
        title: {
          en: 'Mint all silver immediately to lavishly fund court & army',
          tr: 'Tüm gümüşü anında sikkeye çevirip saray ve ordu harcamalarını patlat',
          az: 'Bütün gümüşü dərhal zərb edib saray və ordu xərclərini kəskin artır',
        },
        description: {
          en: 'Flood the duchy with fresh silver coins today—pleasing Duke Cassian and troops while risking a full [[price-revolution|Price Revolution]].',
          tr: 'Dükalığı anında yeni gümüş sikkelerle doldur; Dük’ü ve orduyu sevindir ama [[price-revolution|Fiyat Devrimi]] riskini üstlen.',
          az: 'Hersoqluğu yeni gümüş sikkələrlə doldur; Hersoqu və ordunu sevindir, amma [[price-revolution|Qiymət İnqilabı]] riskini gözə al.',
        },
        effects: { liquidity: 25, profitability: -15, marketTrust: 5, risk: 10 },
        macroEffects: { grainPriceIndex: 22, garrisonStrength: 8 },
        feedback: {
          en: 'Banquets and bonuses thrill the palace, yet bread and wool prices surge 40% as too much silver chases the same supply of goods.',
          tr: 'Şölenler ve ikramiyeler sarayı coşturur ancak aynı mal miktarını kovalayan aşırı gümüş ekmek ve yün fiyatlarını %40 sıçratır.',
          az: 'Ziyafətlər sarayı sevindirir, lakin eyni əmtəə həcmini qovalayan artıq gümüş çörək və yun qiymətlərini 40% qaldırır.',
        },
        balanceSheetNote: {
          en: 'Classic Quantity Theory (MV = PY) lesson: unsterilized money-supply surges erode real export competitiveness.',
          tr: 'Klasik Miktar Teorisi (MV = PY) dersi: sterilize edilmemiş para arzı patlaması reel ihracat gücünü eritir.',
          az: 'Klassik Miqdar Nəzəriyyəsi (MV = PY) dərsi: nəzarətsiz pul təklifi artımı real ixrac gücünü zəiflədir.',
        },
        termsUsed: ['price-revolution', 'resource-curse', 'money-supply'],
      },
    ],
  },

  {
    id: 'med-pool-alchemist-scheme',
    speakerId: 'cassian',
    categoryBadge: {
      en: 'TREASURY DESPERATION',
      tr: 'HAZİNE ÇARESİZLİĞİ',
      az: 'XƏZİNƏ BÖHRANI',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'liquidity',
      operator: '<',
      value: 30,
    },
    priority: 102,
    title: {
      en: "The Alchemist's Gold Scheme",
      tr: 'Saray Simyacısının Altın Vaadi',
      az: 'Saray Kimyagərinin Qızıl Sxemi',
    },
    description: {
      en: 'With coffers scraping bare stone, Duke Cassian introduces a velvet-cloaked charlatan promising to transmute lead into pure gold using your last treasury chest. Clara pulls you aside: “This is pure [[asymmetric-information|Asymmetric Information]], a [[speculative-bubble|Speculative Bubble]], and textbook [[moral-hazard|Moral Hazard]]—he risks your gold while risking none of his own!”',
      tr: 'Hazine sandıkları dibi görmüşken Dük Cassian, son altınlarınızla kurşunu saf altına dönüştüreceğini vadeden bir simyacıyı tanıtıyor. Clara sizi kenara çekiyor: “Bu katıksız [[asymmetric-information|Asimetrik Bilgi]], [[speculative-bubble|Spekülatif Balon]] ve [[moral-hazard|Ahlaki Tehlike]]—kendi parası değil, sizin son hazineniz riskte!”',
      az: 'Xəzinə dibinə düşmüşkən Hersoq Kassian son qızıl sandığınızla qurğuşunu qızıla çevirəcəyini vəd edən kimyagəri təqdim edir. Klara sizi kənara çəkir: “Bu açıq [[asymmetric-information|Asimmetrik İnformasiya]], [[speculative-bubble|Spekulyativ Köpük]] və [[moral-hazard|Mənəvi Riskdir]]!”',
    },
    marketSignal: {
      en: 'ROYAL COFFERS < 30 · LEAD-TO-GOLD PITCH · COURT GAMBLING FEVER',
      tr: 'HAZİNE < 30 · KURŞUNDAN ALTIN VAADİ · SARAYDA KUMAR ATEŞİ',
      az: 'XƏZİNƏ < 30 · QURĞUŞUNDAN QIZIL VƏDİ · SARAYDA SPEKULYASİYA',
    },
    terms: ['speculative-bubble', 'asymmetric-information', 'moral-hazard'],
    choices: [
      {
        id: 'med-pool-alch-a',
        label: 'A',
        title: {
          en: 'Expose the fraud via public Assay test and auction palace luxuries',
          tr: 'Halka açık Ayar testiyle sahtekârlığı ifşa et ve saray lükslerini sat',
          az: 'Açıq Əyar testi ilə fırıldağı ifşa et və saray lüksünü hərraca çıxar',
        },
        description: {
          en: 'Refuse the [[speculative-bubble|Speculative Bubble]], use independent verification to pierce [[asymmetric-information|Asymmetric Information]], and raise real cash honestly.',
          tr: '[[speculative-bubble|Spekülatif Balonu]] reddet, [[asymmetric-information|Asimetrik Bilgiyi]] bağımsız testle del ve dürüst yoldan nakit üret.',
          az: '[[speculative-bubble|Spekulyativ Köpüyü]] rədd et, müstəqil yoxlama ilə [[asymmetric-information|Asimmetrik İnformasiyanı]] aş və dürüst nağd vəsait topla.',
        },
        effects: { liquidity: 10, profitability: 10, marketTrust: 10, risk: -10 },
        feedback: {
          en: 'Clara’s crucible exposes the trick hollow wand in front of the whole court—boosting merchant confidence in your sober stewardship while auctioned tapestries bring honest silver.',
          tr: 'Clara’nın potası tüm sarayın önünde hileli asayı ifşa eder; tüccarların aklıselim yönetiminize güveni artarken açık artırmayla dürüst gümüş sağlanır.',
          az: 'Klaranın yoxlaması bütün saray qarşısında fırıldağı üzə çıxarır; tacirlərin etimadı yüksəlir və hərracla real gümüş toplanır.',
        },
        balanceSheetNote: {
          en: 'Protects scarce liquidity from fraud and reinforces institutional due diligence.',
          tr: 'Kıt likiditeyi dolandırıcılıktan korur ve kurumsal durum tespitini (due diligence) güçlendirir.',
          az: 'Məhdud likvidliyi fırıldaqçılıqdan qoruyur və institusional yoxlama intizamını gücləndirir.',
        },
        termsUsed: ['asymmetric-information', 'speculative-bubble'],
      },
      {
        id: 'med-pool-alch-b',
        label: 'B',
        title: {
          en: 'Fund the alchemist’s furnace with the last treasury chest',
          tr: 'Son hazine sandığıyla simyacının fırınını finanse et',
          az: 'Son xəzinə sandığı ilə kimyagərin ocağını maliyyələşdir',
        },
        description: {
          en: 'Gamble on miraculous gold creation—falling straight into [[moral-hazard|Moral Hazard]] and a catastrophic [[speculative-bubble|Speculative Bubble]].',
          tr: 'Mucizevi altın üretimine kumar oyna; doğrudan [[moral-hazard|Ahlaki Tehlike]] ve [[speculative-bubble|Spekülatif Balona]] düş.',
          az: 'Möcüzəvi qızıl istehsalına qumar oyna; birbaşa [[moral-hazard|Mənəvi Risk]] və [[speculative-bubble|Spekulyativ Köpük]] tələsinə düş.',
        },
        effects: { liquidity: -15, profitability: -10, marketTrust: -15, risk: 15 },
        feedback: {
          en: 'By dawn the alchemist has vanished across the harbor with your last chest of gold, leaving only charred lead and roaring laughter across rival courts.',
          tr: 'Şafakta simyacı son altın sandığınızla limandan kaçmıştır; geriye yalnızca yanmış kurşun ve rakip sarayların kahkahaları kalır.',
          az: 'Sübh tezdən kimyagər son qızıl sandığınızla qaçır; geridə yalnız yanmış qurğuşun və rəqib sarayların istehzası qalır.',
        },
        balanceSheetNote: {
          en: 'Total loss of liquid principal plus severe reputational damage to sovereign financial governance.',
          tr: 'Likit anaparanın tamamen kaybı ve devlet mali yönetişimine ağır itibar darbesi.',
          az: 'Nağd əsas vəsaitin tam itkisi və dövlət maliyyə idarəçiliyinə ağır nüfuz zərbəsi.',
        },
        termsUsed: ['speculative-bubble', 'moral-hazard'],
      },
    ],
  },

  {
    id: 'med-pool-locust-famine',
    speakerId: 'thorne',
    categoryBadge: {
      en: 'AGRICULTURAL SHOCK',
      tr: 'TARIMSAL ŞOK',
      az: 'AQRAR ŞOK',
    },
    triggerCondition: { type: 'default' },
    priority: 60,
    title: {
      en: 'Locust Swarm & Eastern Valley Famine',
      tr: 'Çekirge İstilası ve Doğu Vadisi Kıtlığı',
      az: 'Çəyirtkə Hücumu və Şərq Vadisi Aclığı',
    },
    description: {
      en: 'Dark clouds of locusts strip the eastern wheat valley bare in two afternoons. Captain Thorne reports panic buying in town: “Short-run grain [[supply-elasticity|Supply Elasticity]] is zero until next autumn!” Under [[famine-economics|Famine Economics]], deploying a [[buffer-stock|Buffer Stock]] separates survival from collapse.',
      tr: 'Kara çekirge sürüleri iki günde doğu buğday vadisini kurutuyor. Yüzbaşı Thorne şehirde panik alımlarını bildiriyor: “Gelecek sonbahara kadar tahılda [[supply-elasticity|Arz Esnekliği]] sıfır!” [[famine-economics|Kıtlık Ekonomisinde]] [[buffer-stock|Tampon Stok]] hayatta kalma ile çöküş arasındaki çizgidir.',
      az: 'Qara çəyirtkə sürüləri iki gündə şərq buğda vadisini məhv edir. Kapitan Torn şəhərdə panika olduğunu bildirir: “Növbəti payıza qədər taxılda [[supply-elasticity|Təklif Elastikliyi]] sıfırdır!” [[famine-economics|Aclıq İqtisadiyyatında]] [[buffer-stock|Bufer Ehtiyatı]] həlledicidir.',
    },
    marketSignal: {
      en: 'EASTERN HARVEST -70% · SHORT-RUN SUPPLY INELASTIC · GRAIN HOARDING',
      tr: 'DOĞU HASADI -%70 · KISA VADELİ ARZ ESNEKSİZ · TAHIL İSTİFÇİLİĞİ',
      az: 'ŞƏRQ MƏHSULU -70% · QISAMÜDDƏTLİ TƏKLİF ELASTİK DEYİL · MÖHTƏKİRLİK',
    },
    terms: ['supply-elasticity', 'buffer-stock', 'famine-economics'],
    choices: [
      {
        id: 'med-pool-loc-a',
        label: 'A',
        title: {
          en: 'Release Buffer Stock grain vouchers for vulnerable parishes',
          tr: 'Kırılgan köylere Tampon Stok tahıl kuponları dağıt',
          az: 'Həssas kəndlərə Bufer Ehtiyatı taxıl kuponları payla',
        },
        description: {
          en: 'Apply Amartya Sen’s [[famine-economics|Famine Economics]]: protect rural purchasing power with targeted [[buffer-stock|Buffer Stock]] vouchers while keeping grain roads open.',
          tr: 'Amartya Sen’in [[famine-economics|Kıtlık Ekonomisini]] uygula: ticaret yollarını açık tutarken yoksul köylerin alım gücünü [[buffer-stock|Tampon Stok]] kuponlarıyla koru.',
          az: 'Amartya Senin [[famine-economics|Aclıq İqtisadiyyatını]] tətbiq et: yolları açıq saxlayaraq həssas kəndləri [[buffer-stock|Bufer Ehtiyatı]] kuponları ilə dəstəklə.',
        },
        effects: { liquidity: -15, profitability: 5, marketTrust: 5, risk: -15 },
        macroEffects: { grainPriceIndex: -15 },
        feedback: {
          en: 'Targeted food vouchers prevent mass migration and keep rural farm labor alive for next spring’s planting.',
          tr: 'Hedefli tahıl kuponları kitlesel göçü önler ve gelecek bahar ekimi için kırsal işgücünü ayakta tutar.',
          az: 'Ünvanlı taxıl kuponları kütləvi köçün qarşısını alır və gələn yaz əkini üçün kənd işçi qüvvəsini qoruyur.',
        },
        balanceSheetNote: {
          en: 'Counter-cyclical relief preserves human capital and averts a catastrophic agrarian tax-base collapse.',
          tr: 'Döngü karşıtı yardım beşeri sermayeyi korur ve tarımsal vergi tabanının çökmesini engeller.',
          az: 'Tsikl-əleyhinə yardım insan kapitalını qoruyur və aqrar vergi bazasının çökməsinin qarşısını alır.',
        },
        termsUsed: ['famine-economics', 'buffer-stock'],
      },
      {
        id: 'med-pool-loc-b',
        label: 'B',
        title: {
          en: 'Seal city granaries for the garrison and let rural markets clear',
          tr: 'Şehir ambarlarını garnizona ayır ve kırsalı kendi haline bırak',
          az: 'Şəhər anbarlarını qarnizon üçün bağla və kəndi bazara burax',
        },
        description: {
          en: 'Protect military rations and treasury gold while ignoring inelastic famine pricing in the eastern valley.',
          tr: 'Askeri erzakı ve hazine altınını koru; doğu vadisindeki esneksiz kıtlık fiyatlarına müdahale etme.',
          az: 'Hərbi ərzağı və xəzinə qızılını qoru; şərq vadisindəki aclıq qiymətlərinə müdaxilə etmə.',
        },
        effects: { liquidity: 5, profitability: -5, marketTrust: -10, risk: 20 },
        macroEffects: { grainPriceIndex: 25, garrisonStrength: 5 },
        feedback: {
          en: 'Soldiers remain fed, yet thousands of starving eastern villagers abandon their farms and camp angrily outside the capital walls.',
          tr: 'Askerler tok kalır ancak binlerce aç doğu köylüsü tarlalarını terk edip başkent surları önünde öfkeyle toplanır.',
          az: 'Əsgərlər tox qalsa da, minlərlə ac kəndli torpaqlarını tərk edib paytaxt divarları önündə qəzəblə toplaşır.',
        },
        balanceSheetNote: {
          en: 'Short-term cash savings cause severe labor loss and dangerous social instability.',
          tr: 'Kısa vadeli nakit tasarrufu, ağır işgücü kaybına ve tehlikeli toplumsal istikrarsızlığa yol açar.',
          az: 'Qısamüddətli qənaət ağır işçi itkisinə və təhlükəli sosial sabitsizliyə gətirib çıxarır.',
        },
        termsUsed: ['supply-elasticity', 'famine-economics'],
      },
    ],
  },

  {
    id: 'med-pool-guild-assassination',
    speakerId: 'vane',
    categoryBadge: {
      en: 'COURT INTRIGUE ALERT',
      tr: 'SARAY ENTRİKASI ALARMI',
      az: 'SARAY İNTRİQASI HƏYƏCANI',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'marketTrust',
      operator: '<',
      value: 30,
    },
    priority: 103,
    title: {
      en: 'Guild Conspiracy & Puppet Treasurer Plot',
      tr: 'Lonca Komplosu ve Kukla Hazinedar Planı',
      az: 'Gildiya Sui-Qəsdi və Marionet Xəzinədar Planı',
    },
    description: {
      en: 'A coded letter intercepted at the wharf reveals angry guild masters and border lords plotting to oust you and install a pliant puppet treasurer. Master Vane warns coolly: “In [[political-economy|Political Economy]], ignoring [[vested-interests|Vested Interests]] invites [[institutional-capture|Institutional Capture]]—compromise or break the cabal.”',
      tr: 'Rıhtımda ele geçirilen şifreli bir mektup, öfkeli lonca ustalarıyla sınır lordlarının sizi devirip uysal bir kukla hazinedar atamayı planladığını açığa çıkarıyor. Usta Vane soğukkanlılıkla uyarıyor: “[[political-economy|Politik İktisatta]] [[vested-interests|Yerleşik Çıkar Gruplarını]] yok saymak [[institutional-capture|Kurumsal Ele Geçirmeyi]] davet eder.”',
      az: 'Limanda ələ keçirilən şifrəli məktub qəzəbli gildiya ustaları və baronların sizi devirib marionet xəzinədar gətirmək planını ifşa edir. Usta Veyn soyuqqanlılıqla deyir: “[[political-economy|Siyasi İqtisadda]] [[vested-interests|Maraq Qruplarını]] görməzdən gəlmək [[institutional-capture|İnstitusional Ələ Keçirmə]] yaradır.”',
    },
    marketSignal: {
      en: 'LOYALTY < 30 · INTERCEPTED CIPHER LETTER · CABAL FORMING',
      tr: 'SADAKAT < 30 · ŞİFRELİ MEKTUP ELE GEÇİRİLDİ · DARBE PLANI',
      az: 'SƏDAQƏT < 30 · ŞİFRƏLİ MƏKTUB TUTULDU · SUİ-QƏSD PLANI',
    },
    terms: ['political-economy', 'institutional-capture', 'vested-interests'],
    choices: [
      {
        id: 'med-pool-plot-a',
        label: 'A',
        title: {
          en: 'Offer transparent Council representation on trade policy',
          tr: 'Ticaret politikasında şeffaf Konsey temsiliyeti öner',
          az: 'Ticarət siyasətində şəffaf Şura təmsilçiliyi təklif et',
        },
        description: {
          en: 'Channel [[vested-interests|Vested Interests]] into an open advisory Trade Council—defusing the coup without surrendering to [[institutional-capture|Institutional Capture]].',
          tr: '[[vested-interests|Yerleşik Çıkar Gruplarını]] açık bir Ticaret Danışma Konseyine dâhil et; [[institutional-capture|Kurumsal Ele Geçirmeye]] boyun eğmeden komployu dağıt.',
          az: '[[vested-interests|Maraq Qruplarını]] açıq Ticarət Məsləhət Şurasına cəlb et; [[institutional-capture|İnstitusional Ələ Keçirməyə]] yol vermədən sui-qəsdi neytrallaşdır.',
        },
        effects: { liquidity: -5, profitability: 5, marketTrust: 20, risk: -10 },
        feedback: {
          en: 'Moderate merchants break away from the conspirators to join your open council, isolating the hardliners and restoring court stability.',
          tr: 'Ilımlı tüccarlar komplo grubundan ayrılıp açık konseyinize katılır; aşırı uçlar yalnızlaşır ve saray istikrarı geri gelir.',
          az: 'Mötədil tacirlər sui-qəsdçilərdən ayrılıb açıq şuranıza qoşulur; radikallar təklənir və saray sabitliyi bərpa olunur.',
        },
        balanceSheetNote: {
          en: 'Inclusive political-economy coalition building stabilizes reform continuity without granting monopoly rents.',
          tr: 'Kapsayıcı koalisyon kurmak, tekel rantı vermeden reformların sürekliliğini güvenceye alır.',
          az: 'İnklüziv koalisiya qurmaq inhisar imtiyazı vermədən islahatların davamlılığını təmin edir.',
        },
        termsUsed: ['political-economy', 'vested-interests'],
      },
      {
        id: 'med-pool-plot-b',
        label: 'B',
        title: {
          en: 'Arrest ringleaders and confiscate their guild halls',
          tr: 'Elebaşlarını tutukla ve lonca konaklarına el koy',
          az: 'Başçıları həbs et və onların gildiya binalarını müsadirə et',
        },
        description: {
          en: 'Smash the cabal swiftly via royal guards and seize conspirator chests—risking sharp commercial fear.',
          tr: 'Kraliyet muhafızlarıyla komployu sertçe ez ve komplo sandıklarına el koy; ticari güven sarsıntısını göze al.',
          az: 'Kral keşikçiləri ilə sui-qəsdi sərt yatır və əmlaklarını müsadirə et; ticarət qorxusunu gözə al.',
        },
        effects: { liquidity: 15, profitability: -10, marketTrust: 5, risk: 10 },
        feedback: {
          en: 'The plot collapses and seized bullion boosts your vault, yet honest merchants quietly move inventories abroad fearing arbitrary confiscation.',
          tr: 'Komplo çöker ve el konulan altınlar kasayı doldurur; ancak dürüst tüccarlar keyfi müsadere korkusuyla mallarını yurt dışına kaydırır.',
          az: 'Sui-qəsd yatırılır və müsadirə olunan qızıl xəzinəni doldurur, lakin dürüst tacirlər qorxudan mallarını xaricə çıxarır.',
        },
        balanceSheetNote: {
          en: 'Short-term cash seizure weakens perceived property rights and lowers private investment.',
          tr: 'Kısa vadeli el koyma mülkiyet güvenini zedeler ve özel yatırımı yavaşlatır.',
          az: 'Qısamüddətli müsadirə mülkiyyət təhlükəsizliyini zədələyir və özəl sərmayəni azaldır.',
        },
        termsUsed: ['institutional-capture', 'property-rights'],
      },
    ],
  },

  {
    id: 'med-pool-double-entry',
    speakerId: 'clara',
    categoryBadge: {
      en: 'RENAISSANCE INNOVATION',
      tr: 'RÖNESANS YENİLİĞİ',
      az: 'İNTİBAH İNNOVASİYASI',
    },
    triggerCondition: { type: 'default' },
    priority: 58,
    title: {
      en: 'Monastic Double-Entry Bookkeeping',
      tr: 'Manastır Bilginlerinden Çift Taraflı Kayıt Sistemi',
      az: 'Rahib Alimlərdən İkili Mühasibat Uçotu',
    },
    description: {
      en: 'Archivist Clara returns from Venice carrying Luca Pacioli’s fresh treatise on [[double-entry-bookkeeping|Double-Entry Bookkeeping]]: “Every debit matches a credit! Installing a true royal [[balance-sheet|Balance Sheet]] and verifiable [[audit-trail|Audit Trail]] will catch embezzling tax farmers and reveal our real net worth.”',
      tr: 'Arşivci Clara Venedik’ten Luca Pacioli’nin [[double-entry-bookkeeping|Çift Taraflı Kayıt Sistemi]] risalesiyle dönüyor: “Her borç bir alacakla eşleşiyor! Gerçek bir kraliyet [[balance-sheet|Bilançosu]] ve [[audit-trail|Denetim İzi]] kurarsak zimmetçi mültezimleri anında yakalarız.”',
      az: 'Arxivçi Klara Venesiyadan Luka Paçolinin [[double-entry-bookkeeping|İkili Mühasibat Uçotu]] traktatı ilə qayıdır: “Hər debet bir kreditlə bərabərdir! Real kraliyyət [[balance-sheet|Balansı]] və [[audit-trail|Audit İzi]] qursaq, mənimsəmələri dərhal ifşa edərik.”',
    },
    marketSignal: {
      en: 'PACIOLI LEDGER METHOD · TAX LEAKAGE ESTIMATED AT 18% · AUDIT REFORM',
      tr: 'PACIOLI DEFTER YÖNTEMİ · VERGİ KAÇAĞI TAHMİNİ %18 · DENETİM REFORMU',
      az: 'PAÇOLİ UÇOT METODU · VERGİ SIZMASI 18% · AUDİT İSLAHATI',
    },
    terms: ['double-entry-bookkeeping', 'balance-sheet', 'audit-trail'],
    choices: [
      {
        id: 'med-pool-acc-a',
        label: 'A',
        title: {
          en: 'Mandate Double-Entry ledgers across all royal customs & mints',
          tr: 'Tüm gümrük ve darphanelerde Çift Taraflı Kayıt sistemini zorunlu kıl',
          az: 'Bütün gömrük və zərbxanalarda İkili Mühasibat Uçotunu məcburi et',
        },
        description: {
          en: 'Train royal scribes in [[double-entry-bookkeeping|Double-Entry Bookkeeping]] to build a clean [[balance-sheet|Balance Sheet]] and airtight [[audit-trail|Audit Trail]].',
          tr: 'Kraliyet kâtiplerini [[double-entry-bookkeeping|Çift Taraflı Kayıt]] konusunda eğit; şeffaf [[balance-sheet|Bilanço]] ve kesintisiz [[audit-trail|Denetim İzi]] kur.',
          az: 'Kral katiblərinə [[double-entry-bookkeeping|İkili Mühasibat Uçotunu]] öyrət; şəffaf [[balance-sheet|Balans]] və möhkəm [[audit-trail|Audit İzi]] qur.',
        },
        effects: { liquidity: 10, profitability: 10, marketTrust: 10, risk: -10 },
        macroEffects: { crownDebtFlorins: -12 },
        feedback: {
          en: 'Within one quarter, missing customs tallies vanish—recovering 18% more net silver without raising a single tax rate on citizens.',
          tr: 'Bir çeyrek içinde kayıp gümrük gelirleri kesilir; halka tek bir ek vergi koymadan net gümüş tahsilatı %18 artar.',
          az: 'Bir rüb ərzində gömrük itkiləri dayanır; əhaliyə heç bir yeni vergi qoymadan xalis gümüş yığımı 18% artır.',
        },
        balanceSheetNote: {
          en: 'Pure institutional efficiency gain: closing administrative leakage raises revenue and lowers sovereign risk simultaneously.',
          tr: 'Saf kurumsal verimlilik kazancı: idari sızıntıyı kapatmak hem geliri artırır hem risk primini düşürür.',
          az: 'Xalis institusional səmərəlilik qazancı: inzibati sızmanı bağlamaq həm gəliri artırır, həm riski azaldır.',
        },
        termsUsed: ['double-entry-bookkeeping', 'balance-sheet', 'audit-trail'],
      },
      {
        id: 'med-pool-acc-b',
        label: 'B',
        title: {
          en: 'Keep traditional tally sticks to avoid irritating old tax farmers',
          tr: 'Eski mültezimleri kızdırmamak için geleneksel çetele sistemini sürdür',
          az: 'Köhnə vergiyığanları incitməmək üçün ənənəvi uçotu saxla',
        },
        description: {
          en: 'Save clerk training fees and appease entrenched collectors, leaving the Crown blind to hidden arrears.',
          tr: 'Kâtip eğitim masrafından tasarruf et ve eski tahsildarları koru; ancak gizli kaçaklara göz yum.',
          az: 'Katib təlimi xərcindən yayın və köhnə yığanları razı sal, amma gizli sızmalara göz yum.',
        },
        effects: { liquidity: 0, profitability: -5, marketTrust: 5, risk: 5 },
        feedback: {
          en: 'Old collectors smile warmly, yet silent leakage continues to drain thousands of florins from every harvest and port shipment.',
          tr: 'Eski tahsildarlar memnun kalır ancak sessiz sızıntılar her hasat ve liman sevkiyatından binlerce florin götürmeye devam eder.',
          az: 'Köhnə vergiyığanlar məmnun qalır, lakin gizli sızmalar hər mövsüm minlərlə florin itirməyə davam edir.',
        },
        balanceSheetNote: {
          en: 'Weak internal controls perpetuate fiscal leakage and opaque sovereign accounting.',
          tr: 'Zayıf iç kontroller mali sızıntıyı ve şeffaf olmayan devlet muhasebesini kalıcı kılar.',
          az: 'Zəif daxili nəzarət fiskal sızmanı və qeyri-şəffaf dövlət uçotunu davam etdirir.',
        },
        termsUsed: ['audit-trail', 'balance-sheet'],
      },
    ],
  },
];

const SCENARIO_3_STANCES: QuarterlyStance[] = [
  {
    id: 'med-stance-sound-mint',
    code: 'STANCE-A',
    title: {
      en: 'Mint Assay & Sound Coinage',
      tr: 'Darphane Ayarı ve Sağlam Sikke',
      az: 'Zərbxana Əyarı və Sağlam Sikkə',
    },
    description: {
      en: 'Direct Archivist Clara to run strict silver assays—lifting coin purity & trade confidence while modestly slowing mint seigniorage.',
      tr: 'Arşivci Clara’ya sıkı gümüş ayar denetimi emri ver; senyoraj hızını hafif kısarken sikke kalitesini ve ticaret güvenini artır.',
      az: 'Arxivçi Klaraya sərt gümüş əyar yoxlaması tapşır; senyoraj sürətini yüngül azaldaraq sikkə keyfiyyətini və ticarət etimadını artır.',
    },
    effects: { liquidity: -3, profitability: 6, marketTrust: 4, risk: -3 },
    macroEffects: { coinPurityPct: 3 },
    modifier: {
      id: 'mod-sound-mint',
      label: {
        en: 'Sound Florin Standard (+3 Coin Purity next Q)',
        tr: 'Sağlam Florin Standardı (Gelecek Q +3 Ayar)',
        az: 'Sağlam Florin Standartı (Növbəti Q +3 Əyar)',
      },
      description: {
        en: 'Verified silver purity earns a +3 Coin Purity & Trade bonus on next quarter’s primary decree.',
        tr: 'Doğrulanmış gümüş ayarı gelecek çeyrek ana kararında +3 Sikke Ayarı & Ticaret bonusu sağlar.',
        az: 'Təsdiqlənmiş gümüş əyarı növbəti rüb əsas qərarda +3 Sikkə Əyarı və Ticarət bonusu verir.',
      },
      nextQuarterBonus: { profitability: 3 },
    },
  },
  {
    id: 'med-stance-tax-collection',
    code: 'STANCE-B',
    title: {
      en: 'Royal Vault Replenishment',
      tr: 'Kraliyet Hazinesi Tahsilat Seferberliği',
      az: 'Kral Xəzinəsini Doldurma Kursu',
    },
    description: {
      en: 'Tighten customs gate collections and audit arrears to replenish liquid gold reserves, at mild political friction.',
      tr: 'Likit altın rezervini doldurmak için gümrük tahsilatını ve birikmiş alacakları sıkılaştır; hafif gerilim göze al.',
      az: 'Nağd qızıl ehtiyatını artırmaq üçün gömrük yığımını və gecikmiş borcları sərtləşdir; yüngül gərginlik gözə al.',
    },
    effects: { liquidity: 7, profitability: 0, marketTrust: -2, risk: 2 },
    macroEffects: { crownDebtFlorins: -8 },
    modifier: {
      id: 'mod-vault-fill',
      label: {
        en: 'Active Vault Intake (+3 Coffers next Q)',
        tr: 'Aktif Hazine Tahsilatı (Gelecek Q +3 Hazine)',
        az: 'Aktiv Xəzinə Yığımı (Növbəti Q +3 Xəzinə)',
      },
      description: {
        en: 'Tighter customs administration yields +3 Royal Coffers on next quarter’s primary decree.',
        tr: 'Sıkı gümrük idaresi gelecek çeyrek ana kararında +3 Kraliyet Hazinesi bonusu kazandırır.',
        az: 'Sərt gömrük idarəçiliyi növbəti rüb əsas qərarda +3 Kral Xəzinəsi bonusu gətirir.',
      },
      nextQuarterBonus: { liquidity: 3 },
    },
  },
  {
    id: 'med-stance-guild-banquet',
    code: 'STANCE-C',
    title: {
      en: 'Noble & Guild Court Diplomacy',
      tr: 'Lordlar ve Loncalar Diplomasisi',
      az: 'Zadəgan və Gildiya Diplomatiyası',
    },
    description: {
      en: 'Host council consultations and grant transparent port charters to strengthen baronial and merchant loyalty.',
      tr: 'Baron ve tüccar sadakatini güçlendirmek için konsey istişareleri düzenle ve şeffaf liman beratları sun.',
      az: 'Baron və tacir sədaqətini möhkəmləndirmək üçün şura məsləhətləşmələri keçir və şəffaf liman qaydaları ver.',
    },
    effects: { liquidity: -4, profitability: 2, marketTrust: 7, risk: -2 },
    modifier: {
      id: 'mod-court-diplomacy',
      label: {
        en: 'Court Coalition (+3 Loyalty next Q)',
        tr: 'Saray Koalisyonu (Gelecek Q +3 Sadakat)',
        az: 'Saray Koalisiyası (Növbəti Q +3 Sədaqət)',
      },
      description: {
        en: 'Goodwill among lords and guilds adds +3 Loyalty on next quarter’s primary decree.',
        tr: 'Lordlar ve loncalarla uyum, gelecek çeyrek ana kararında +3 Sadakat bonusu sağlar.',
        az: 'Lordlar və gildiyalarla harmoniya növbəti rüb əsas qərarda +3 Sədaqət bonusu verir.',
      },
      nextQuarterBonus: { marketTrust: 3 },
    },
  },
  {
    id: 'med-stance-granary-watch',
    code: 'STANCE-D',
    title: {
      en: 'Granary Buffers & Border Watch',
      tr: 'Tahıl Tamponu ve Sınır Tahkimatı',
      az: 'Taxıl Buferi və Sərhəd Mühafizəsi',
    },
    description: {
      en: 'Stockpile emergency wheat and pay Captain Thorne’s frontier patrols promptly to suppress peasant revolt and siege risk.',
      tr: 'Acil buğday stokla ve isyan ile kuşatma riskini bastırmak için Yüzbaşı Thorne’un sınır devriyelerini düzenli öde.',
      az: 'Ehtiyat buğda topla və üsyan ilə mühasirə riskini azaltmaq üçün Kapitan Tornun sərhəd patrullarını vaxtında ödə.',
    },
    effects: { liquidity: -4, profitability: 0, marketTrust: 2, risk: -7 },
    macroEffects: { grainPriceIndex: -6, garrisonStrength: 6 },
    modifier: {
      id: 'mod-granary-shield',
      label: {
        en: 'Civic & Border Shield (-3 Revolt Risk next Q)',
        tr: 'Halk & Sınır Kalkanı (Gelecek Q -3 Risk)',
        az: 'İctimai və Sərhəd Qalxanı (Növbəti Q -3 Risk)',
      },
      description: {
        en: 'Full granaries and paid patrols trim -3 Revolt & Siege Risk on next quarter’s primary decree.',
        tr: 'Dolu ambarlar ve düzenli devriyeler gelecek çeyrek ana kararında -3 İsyan & Kuşatma Riski indirimi sağlar.',
        az: 'Dolu anbarlar və ödənmiş patrullar növbəti rüb əsas qərarda -3 Üsyan və Mühasirə Riski endirimi verir.',
      },
      nextQuarterBonus: { risk: -3 },
    },
  },
];

export const SCENARIO_3_MEDIEVAL_DUCHY: Scenario = {
  id: 'medieval-duchy',
  code: 'CASE-03 // HISTORICAL POLITICAL ECONOMY',
  title: {
    en: 'Royal Treasurer of the Crumbling Duchy: Coinage, Guilds & Siege',
    tr: 'Çöken Dükalığın Kraliyet Hazinedarı: Sikke, Loncalar ve Kuşatma',
    az: 'Çökən Hersoqluğun Kral Xəzinədarı: Sikkə, Gildiyalar və Mühasirə',
  },
  subtitle: {
    en: 'Command Valenwood’s empty stone vaults across 12 medieval quarters—navigating coin debasement, narh price caps, guild monopolies, plague shocks, and siege finance.',
    tr: '12 ortaçağ çeyreği boyunca Valenwood’un boş hazinesini yönetin; sikke tağşişi, narh fermanları, lonca tekelleri, veba şoku ve kuşatma ekonomisiyle yüzleşin.',
    az: '12 orta əsr rübü boyunca Valenvudun boş xəzinəsini idarə edin; sikkə tağşişi, qiymət tavanı, gildiya inhisarları, vəba və mühasirə maliyyəsini aşın.',
  },
  role: {
    en: 'Lord High Treasurer · Duchy of Valenwood',
    tr: 'Baş Kraliyet Hazinedarı · Valenwood Dükalığı',
    az: 'Baş Kral Xəzinədarı · Valenvud Hersoqluğu',
  },
  companyContext: {
    en: 'Once-wealthy river trade duchy now bankrupt from border wars, predatory guilds, and harvest shocks—every historical decree mirrors a timeless principle of modern macroeconomics.',
    tr: 'Sınır savaşları, tekelci loncalar ve hasat şoklarıyla iflasın eşiğindeki nehir ticareti dükalığı; her tarihsel karar modern iktisadın temel bir yasasını yansıtır.',
    az: 'Sərhəd müharibələri, inhisarçı gildiyalar və məhsul şokları ilə müflisləşən ticarət hersoqluğu; hər tarixi qərar müasir iqtisadiyyatın əsas qanununu əks etdirir.',
  },
  difficulty: 'Intermediate',
  difficultyTr: 'Orta–İleri',
  difficultyAz: 'Orta–Yüksək',
  difficultyLevel: 4,
  playerTitlePrefix: {
    en: 'Lord Treasurer',
    tr: 'Baş Hazinedar',
    az: 'Baş Xəzinədar',
  },
  estimatedMinutes: 45,
  themeId: 'medieval-treasury',
  totalHorizonQuarters: 12,
  archetypeProfile: 'medieval',
  scoreLabel: {
    en: 'Realm Ledger Score',
    tr: 'Hazine Başarı Skoru',
    az: 'Xəzinə Uğur Balı',
  },
  metricLabels: {
    liquidity: {
      en: 'Royal Coffers',
      tr: 'Kraliyet Hazinesi',
      az: 'Kral Xəzinəsi',
      shortEn: 'GOLD',
      shortTr: 'ALTIN',
      shortAz: 'QIZIL',
    },
    profitability: {
      en: 'Coin Purity & Trade',
      tr: 'Sikke Ayarı & Ticaret',
      az: 'Sikkə Əyarı & Ticarət',
      shortEn: 'COIN',
      shortTr: 'AYAR',
      shortAz: 'ƏYAR',
    },
    marketTrust: {
      en: 'Noble & Guild Loyalty',
      tr: 'Lordlar & Lonca Sadakati',
      az: 'Zadəgan & Gildiya Sədaqəti',
      shortEn: 'LOYAL',
      shortTr: 'SADAKAT',
      shortAz: 'SƏDAQƏT',
    },
    risk: {
      en: 'Revolt & Siege Risk',
      tr: 'İsyan & Kuşatma Riski',
      az: 'Üsyan & Mühasirə Riski',
      shortEn: 'REVOLT',
      shortTr: 'İSYAN',
      shortAz: 'ÜSYAN',
    },
  },
  macroIndicators: [
    {
      key: 'coinPurityPct',
      label: {
        en: 'Silver Coin Purity',
        tr: 'Gümüş Sikke Ayarı',
        az: 'Gümüş Sikkə Əyarı',
      },
      shortLabel: { en: 'PURITY', tr: 'AYAR', az: 'ƏYAR' },
      suffix: { en: '%', tr: '%', az: '%' },
      decimals: 1,
      colorRule: 'amber',
      min: 20,
      max: 100,
    },
    {
      key: 'crownDebtFlorins',
      label: {
        en: 'Crown Debt',
        tr: 'Taht Borcu',
        az: 'Tac Borcu',
      },
      shortLabel: { en: 'DEBT', tr: 'BORÇ', az: 'BORC' },
      suffix: { en: 'k Fl.', tr: 'B Fl.', az: 'M Fl.' },
      decimals: 0,
      colorRule: 'highBad',
      warnAbove: 170,
      goodBelow: 90,
      min: 0,
      max: 450,
    },
    {
      key: 'grainPriceIndex',
      label: {
        en: 'Grain Price Index',
        tr: 'Tahıl Fiyat Endeksi',
        az: 'Taxıl Qiymət İndeksi',
      },
      shortLabel: { en: 'GRAIN', tr: 'TAHIL', az: 'TAXIL' },
      decimals: 0,
      colorRule: 'highBad',
      warnAbove: 150,
      goodBelow: 110,
      min: 70,
      max: 300,
    },
    {
      key: 'garrisonStrength',
      label: {
        en: 'Border Garrison',
        tr: 'Sınır Garnizonu',
        az: 'Sərhəd Qarnizonu',
      },
      shortLabel: { en: 'GUARD', tr: 'ORDU', az: 'ORDU' },
      suffix: { en: '%', tr: '%', az: '%' },
      decimals: 0,
      colorRule: 'neutral',
      min: 10,
      max: 100,
    },
  ],
  keyConcepts: [
    "Gresham's Law",
    'Price Ceiling',
    'Rent-Seeking',
    'Central Banking',
    'Laffer Curve',
    'Property Rights',
  ],
  initialMetrics: {
    liquidity: 35,
    profitability: 45,
    marketTrust: 40,
    risk: 50,
  },
  initialMacro: {
    coinPurityPct: 88.0,
    crownDebtFlorins: 120,
    grainPriceIndex: 105,
    garrisonStrength: 62,
  },
  characters: {
    cassian: {
      id: 'cassian',
      name: 'Duke Cassian',
      initials: 'DC',
      role: {
        en: 'Sovereign Ruler of Valenwood',
        tr: 'Valenwood Dükü',
        az: 'Valenvud Hersoqu',
      },
      accent: 'crimson',
    },
    vane: {
      id: 'vane',
      name: 'Master Vane',
      initials: 'MV',
      role: {
        en: "Head of the Merchants' Guild",
        tr: 'Tüccarlar Loncası Başkanı',
        az: 'Tacirlər Gildiyasının Başçısı',
      },
      accent: 'amber',
    },
    clara: {
      id: 'clara',
      name: 'Archivist Clara',
      initials: 'AC',
      role: {
        en: 'Royal Mint Master & Chief Assayer',
        tr: 'Kraliyet Darphane ve Ayar Ustası',
        az: 'Kral Zərbxanası və Əyar Ustası',
      },
      accent: 'gold',
    },
    thorne: {
      id: 'thorne',
      name: 'Captain Thorne',
      initials: 'CT',
      role: {
        en: 'Commander of the Northern Garrison',
        tr: 'Kuzey Sınır Garnizonu Komutanı',
        az: 'Şimal Sərhəd Qarnizonu Komandiri',
      },
      accent: 'sky',
    },
  },
  quarters: SCENARIO_3_QUARTERS,
  eventPool: SCENARIO_3_EVENT_POOL,
  quarterlyStances: SCENARIO_3_STANCES,
  flagDirectory: {
    debased_coinage: {
      label: {
        en: 'Debased Coinage',
        tr: 'Tağşişli Sikke',
        az: 'Tağşişli Sikkə',
      },
      tone: 'warning',
    },
    foreign_bank_debt: {
      label: {
        en: 'Venetian Land Mortgage',
        tr: 'Venedik Arazi İpoteği',
        az: 'Venesiya Torpaq Girovu',
      },
      tone: 'warning',
    },
    heavy_taxation: {
      label: {
        en: 'Emergency Poll Tax',
        tr: 'Acil Baş Vergisi',
        az: 'Fövqəladə Can Vergisi',
      },
      tone: 'warning',
    },
    bread_price_cap: {
      label: {
        en: 'Narh Bread Ceiling',
        tr: 'Ekmek Narh Fermanı',
        az: 'Çörək Qiymət Tavanı',
      },
      tone: 'warning',
    },
    guild_monopoly: {
      label: {
        en: 'Guild Monopoly Charter',
        tr: 'Lonca Tekel Beratı',
        az: 'Gildiya İnhisar Fərmanı',
      },
      tone: 'neutral',
    },
    free_trade_fairs: {
      label: {
        en: 'Free-Trade Market Fairs',
        tr: 'Serbest Ticaret Panayırları',
        az: 'Azad Ticarət Yarmarkaları',
      },
      tone: 'positive',
    },
    mercantilist_y2: {
      label: {
        en: 'Mercantilist Ironworks',
        tr: 'Merkantilist Demirhaneler',
        az: 'Merkantilist Dəmirxanalar',
      },
      tone: 'neutral',
    },
    noble_crackdown_y2: {
      label: {
        en: 'Noble Tax Audit',
        tr: 'Soylu Vergi Denetimi',
        az: 'Zadəgan Vergi Auditi',
      },
      tone: 'neutral',
    },
    paper_credit_y2: {
      label: {
        en: 'Royal Promissory Tallies',
        tr: 'Kraliyet Çetele Senetleri',
        az: 'Kraliyyət Kredit Vekselləri',
      },
      tone: 'warning',
    },
    salt_annuities: {
      label: {
        en: 'Perpetual Salt Annuities',
        tr: 'Sürekli Tuz Tahvilleri',
        az: 'Daimi Duz Annuitetləri',
      },
      tone: 'positive',
    },
    chartered_bank: {
      label: {
        en: 'Independent Chartered Bank',
        tr: 'Bağımsız İmtiyazlı Banka',
        az: 'Müstəqil İmtiyazlı Bank',
      },
      tone: 'positive',
    },
  },
  failStates: {
    liquidity: {
      metric: 'liquidity',
      code: 'ROYAL BANKRUPTCY',
      headline: {
        en: 'Empty Stone Vaults — Crown Bankruptcy & Mutiny',
        tr: 'Boş Hazine Mahzeni — Kraliyet İflası ve Askeri İsyan',
        az: 'Boş Xəzinə — Kraliyyət Müflisliyi və Ordu Üsyanı',
      },
      economicReason: {
        en: 'Royal Coffers hit zero. Unpaid border mercenaries open the northern mountain pass to Oakhaven while Venetian creditors seize Valenwood’s customs houses.',
        tr: 'Kraliyet Hazinesi sıfırlandı. Maaşsız sınır askerleri kuzey geçidini Oakhaven’a açarken Venedikli alacaklılar gümrük kapılarına el koydu.',
        az: 'Kral Xəzinəsi sıfırlandı. Ödənişsiz sərhəd əsgərləri şimal keçidini Oakhavenə açır, Venesiya kreditorları isə gömrük qapılarını ələ keçirir.',
      },
      remediationTip: {
        en: 'Modern Equivalent: Sovereign liquidity crises strike even asset-rich states when cash buffers vanish before debt rollovers or emergency outlays.',
        tr: 'Modern Karşılığı: Varlık zengini devletler bile vade yenilemeleri veya acil harcamalar öncesi nakit tamponunu tüketirse likidite temerrüdüne düşer.',
        az: 'Müasir Ekvivalenti: Aktivlərlə zəngin dövlətlər belə təcili ödənişlərdən əvvəl likvidlik buferini itirdikdə defolta uğrayır.',
      },
    },
    profitability: {
      metric: 'profitability',
      code: 'MONETARY COLLAPSE',
      headline: {
        en: 'Worthless Copper Florins — Total Currency Rejection',
        tr: 'Değersiz Bakır Florinler — Para ve Ticaret Çöküşü',
        az: 'Dəyərsiz Mis Florinlər — Pul və Ticarət Çöküşü',
      },
      economicReason: {
        en: 'Coin Purity & Trade Surplus collapsed to zero. Merchants refuse Valenwood coinage entirely, reverting to barter and foreign ducats as trade grinds to a halt.',
        tr: 'Sikke Ayarı ve Ticaret Dengesi sıfırlandı. Tüccarlar Valenwood parasını tamamen reddedip takasa ve yabancı altınlara geçince ticaret durdu.',
        az: 'Sikkə Əyarı və Ticarət Balansı sıfırlandı. Tacirlər Valenvud pulundan tam imtina edib barterə və xarici qızıla keçdikdə ticarət dayandı.',
      },
      remediationTip: {
        en: 'Modern Equivalent: Chronic deficit monetization destroys a fiat currency’s store-of-value function, triggering full dollarization and hyperinflation.',
        tr: 'Modern Karşılığı: Sürekli bütçe açığı monetizasyonu paranın değer saklama işlevini yok ederek tam dolarizasyon ve hiperenflasyon doğurur.',
        az: 'Müasir Ekvivalenti: Davamlı kəsir monetizasiyası milli valyutanın dəyər funksiyasını məhv edərək tam dollarlaşma və hiperinflyasiya yaradır.',
      },
    },
    marketTrust: {
      metric: 'marketTrust',
      code: 'BARONIAL DEPOSITION',
      headline: {
        en: 'Coalition Collapse — Ousted by Lords & Guilds',
        tr: 'Koalisyon Çöküşü — Lordlar ve Loncalar Sizi Devirdi',
        az: 'Koalisiya Çöküşü — Lordlar və Gildiyalar Sizi Devirdi',
      },
      economicReason: {
        en: 'Noble & Guild Loyalty hit zero. Furious barons and merchants lock the cathedral doors, arrest you at dawn, and install a puppet treasurer.',
        tr: 'Lordlar ve Lonca Sadakati sıfırlandı. Öfkeli baronlar ve tüccarlar şafak vakti sizi görevden alıp kendi kukla hazinedarlarını atadı.',
        az: 'Zadəgan və Gildiya Sədaqəti sıfırlandı. Qəzəbli baronlar və tacirlər sübh tezdən sizi kənarlaşdırıb marionet xəzinədar təyin etdilər.',
      },
      remediationTip: {
        en: 'Modern Equivalent: Political-economy constraints matter—technically sound reforms still fail if vested stakeholders are not brought into a durable coalition.',
        tr: 'Modern Karşılığı: Politik-iktisadi kısıtlar gerçektir; teknik olarak doğru reformlar bile güçlü paydaş koalisyonu kurulmazsa yarıda kalır.',
        az: 'Müasir Ekvivalenti: Siyasi-iqtisadi reallıqlar vacibdir—texniki cəhətdən düzgün islahatlar belə davamlı koalisiya olmadan uğursuz olur.',
      },
    },
    risk: {
      metric: 'risk',
      code: 'PALACE COUP / COLLAPSE',
      headline: {
        en: 'Palace Coup & Siege Collapse — The Duchy Falls',
        tr: 'Saray Darbesi ve Kuşatma Çöküşü — Dükalık Düştü',
        az: 'Saray Çevrilişi və Mühasirə Çöküşü — Hersoqluq Süqut Etdi',
      },
      economicReason: {
        en: 'Peasant Revolt & Siege Risk reached 100. Starving crowds storm the inner citadel just as Oakhaven’s vanguard breaches the northern walls.',
        tr: 'İsyan ve Kuşatma Riski 100’e ulaştı. Oakhaven öncüleri kuzey surlarını aşarken aç kalabalıklar iç kaleyi bastı ve dükalık çöktü.',
        az: 'Üsyan və Mühasirə Riski 100-ə çatdı. Oakhaven qüvvələri şimal divarlarını aşarkən ac izdiham iç qalaya daxil oldu və hersoqluq süqut etdi.',
      },
      remediationTip: {
        en: 'Modern Equivalent: Fiscal austerity and regressive taxes pushed past social tolerance trigger sovereign political collapse faster than bond markets.',
        tr: 'Modern Karşılığı: Toplumsal dayanma sınırını aşan kemer sıkma ve regresif vergiler, tahvil piyasalarından bile önce siyasi çöküşü tetikler.',
        az: 'Müasir Ekvivalenti: Sosial dözüm həddini aşan sərt qənaət və reqressiv vergilər siyasi çöküşü istiqraz bazarlarından da tez gətirir.',
      },
    },
  },
  interviewTakeaways: [
    {
      topic: {
        en: "Coin Debasement & Gresham's Law → Modern Deficit Monetization & Dollarization",
        tr: 'Sikke Tağşişi & Gresham Yasası → Modern Para Basımı & Dolarizasyon',
        az: 'Sikkə Tağşişi və Qreşem Qanunu → Müasir Monetizasiya və Dollarlaşma',
      },
      talkingPoint: {
        en: 'In finance or macro interviews, connect medieval silver dilution directly to modern monetary financing: when a state prints unbacked money to cover deficits, citizens hoard hard currency (USD/gold) and dump weak local money—eroding seigniorage and triggering inflation.',
        tr: 'Mülakatlarda ortaçağ sikke tağşişini doğrudan modern bütçe açığı monetizasyonuna bağlayın: karşılıksız para basıldığında haneler sert dövizi saklayıp yerel paradan kaçar.',
        az: 'Müsahibələrdə orta əsr tağşişini müasir kəsir monetizasiyası ilə əlaqələndirin: təminatsız pul emissiyası əhalini xarici valyutaya yönəldir və inflyasiyanı sürətləndirir.',
      },
    },
    {
      topic: {
        en: 'Narh Price Ceilings → Modern Rent Controls & Energy Price Caps',
        tr: 'Narh (Tavan Fiyat) → Modern Kira Kontrolleri & Enerji Fiyat Tavanları',
        az: 'Qiymət Tavanları → Müasir Kirayə və Enerji Qiymət Məhdudiyyətləri',
      },
      talkingPoint: {
        en: 'Explain why binding price ceilings create deadweight loss, shortages, and black markets—whereas targeted supply subsidies, open imports, or buffer-stock releases protect vulnerable households without breaking price signals.',
        tr: 'Bağlayıcı tavan fiyatların neden dara kaybı, kıtlık ve karaborsa doğurduğunu; buna karşın hedefli destek ve tampon stokların fiyat mekanizmasını bozmadan yoksulları koruduğunu vurgulayın.',
        az: 'Sərt qiymət tavanlarının niyə qıtlıq və qara bazar yaratdığını, ünvanlı yardım və bufer ehtiyatlarının isə bazar siqnallarını pozmadan əhalini qoruduğunu izah edin.',
      },
    },
    {
      topic: {
        en: 'Guild Monopolies vs. Property Rights → Institutional Economics (North & Acemoglu)',
        tr: 'Lonca Tekelleri vs. Mülkiyet Hakları → Kurumsal İktisat (North & Acemoglu)',
        az: 'Gildiya İnhisarları vs. Mülkiyyət Hüquqları → İnstitusional İqtisadiyyat',
      },
      talkingPoint: {
        en: 'Contrast extractive rent-seeking (monopoly charters, arbitrary taxation) against inclusive institutions (independent central banking, secure land titles, double-entry auditing)—the core driver of long-run sovereign creditworthiness and GDP growth.',
        tr: 'Sömürücü rant kollama (tekel beratları, keyfi vergi) ile kapsayıcı kurumları (bağımsız merkez bankası, güvenli mülkiyet, şeffaf denetim) karşılaştırın; uzun vadeli kredi notunun anahtarı budur.',
        az: 'Ekstraktiv renta axtarışını inklüziv institutlarla (müstəqil mərkəzi bank, etibarlı mülkiyyət hüququ, şəffaf audit) müqayisə edin—uzunmüddətli rifahın açarı budur.',
      },
    },
  ],
  flagInterviewTakeaways: {
    chartered_bank: {
      topic: {
        en: 'Pathway Insight: Independent Chartered Bank → Modern Central Bank Independence',
        tr: 'Yol Çıktısı: Bağımsız İmtiyazlı Banka → Modern Merkez Bankası Bağımsızlığı',
        az: 'Yol Çıxarışı: Müstəqil İmtiyazlı Bank → Müasir Mərkəzi Bank Müstəqilliyi',
      },
      talkingPoint: {
        en: 'Just like the founding of the Bank of England (1694), shielding your Chartered Bank from royal seizure lowered sovereign borrowing spreads dramatically—a classic case-interview proof that credible commitment reduces cost of capital.',
        tr: '1694’te İngiltere Bankasının kuruluşu gibi bankayı keyfi müdahaleden korumak borçlanma faizini kalıcı olarak düşürdü; güvenilir taahhüdün sermaye maliyetini nasıl indirdiğinin kanıtıdır.',
        az: '1694-cü il İngiltərə Bankı nümunəsində olduğu kimi bankı özbaşına müdaxilədən qorumaq dövlət borc faizlərini kəskin aşağı saldı—etibarlı öhdəliyin kapital xərcini azaltmasının sübutudur.',
      },
    },
    salt_annuities: {
      topic: {
        en: 'Pathway Insight: Perpetual Salt Annuities → Sovereign Liability Management',
        tr: 'Yol Çıktısı: Sürekli Tuz Tahvilleri → Devlet Borç ve Vade Yönetimi',
        az: 'Yol Çıxarışı: Daimi Duz Annuitetləri → Suveren Borc İdarəetməsi',
      },
      talkingPoint: {
        en: 'Swapping short-term war loans into revenue-backed perpetual annuities mirrors modern sovereign debt reprofiling (Brady Bonds / Consols)—eliminating rollover cliffs while preserving creditor trust.',
        tr: 'Kısa vadeli savaş borçlarını gelir teminatlı sürekli tahvillere çevirmek, modern devlet borcu vade uzatma işlemlerinin (Consol / Brady Tahvilleri) tarihsel karşılığıdır.',
        az: 'Qısamüddətli müharibə borclarını gəlir təminatlı daimi annuitetlərə çevirmək müasir suveren borc yenidən strukturlaşdırmasının tarixi əksidir.',
      },
    },
    debased_coinage: {
      topic: {
        en: 'Pathway Insight: Coin Debasement → Monetary Financing Trap',
        tr: 'Yol Çıktısı: Sikke Tağşişi → Parasal Finansman Tuzağı',
        az: 'Yol Çıxarışı: Sikkə Tağşişi → Pul Maliyyələşdirməsi Tələsi',
      },
      talkingPoint: {
        en: 'Your Q1 copper-alloy minting bought quick fiscal relief but triggered Year-2 Gresham’s Law hoarding—an ideal talking point on why central banks avoid monetizing fiscal deficits.',
        tr: 'Q1’deki bakır alaşımlı tağşiş anlık nefes aldırdı ama 2. Yılda Gresham Yasası istifçiliğini tetikledi; merkez bankalarının neden bütçe açığını monetize etmediğine net bir örnektir.',
        az: 'Q1-dəki mis qatqılı tağşiş qısamüddətli rahatlıq versə də 2-ci ildə Qreşem Qanununu işə saldı—mərkəzi bankların niyə büdcə kəsirini monetizasiya etmədiyinə ideal nümunədir.',
      },
    },
    free_trade_fairs: {
      topic: {
        en: 'Pathway Insight: Open Free-Trade Fairs → Deregulation & Trade Openness',
        tr: 'Yol Çıktısı: Serbest Ticaret Panayırları → Rekabet ve Ticaret Açıklığı',
        az: 'Yol Çıxarışı: Azad Ticarət Yarmarkaları → Rəqabət və Açıq Bazar',
      },
      talkingPoint: {
        en: 'Rejecting the guild monopoly sacrificed upfront tribute but unlocked competitive exports and consumer surplus—demonstrating how anti-monopoly competition policy expands the long-run tax base.',
        tr: 'Lonca tekelini reddetmek peşin haraçtan vazgeçirdi ancak rekabetçi ihracatı ve tüketici refahını büyüterek uzun vadeli vergi tabanını genişletti.',
        az: 'Gildiya inhisarını rədd etmək birdəfəlik gəlirdən imtina etsə də, rəqabətli ixracı və istehlakçı rifahını artıraraq uzunmüddətli vergi bazasını böyütdü.',
      },
    },
  },
};
