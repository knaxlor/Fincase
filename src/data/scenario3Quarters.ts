import type { QuarterDefinition } from '../types/simulator';

export const SCENARIO_3_QUARTERS: QuarterDefinition[] = [
  // ==========================================================================
  // YEAR 1 (Q1 – Q4): EMPTY COFFERS, COIN DEBASEMENT & GRAIN CRISIS
  // ==========================================================================
  {
    quarterNumber: 1,
    year: 1,
    quarterOfYear: 1,
    label: 'Y1 • Q1',
    theme: {
      en: 'The Empty Vault & Mercenary Ultimatum',
      tr: 'Boş Hazine ve Paralı Asker Ültimatomu',
      az: 'Boş Xəzinə və Muzdlu Əsgər Ultimatumu',
    },
    macroBaseline: {
      coinPurityPct: 88.0,
      crownDebtFlorins: 120,
      grainPriceIndex: 105,
      garrisonStrength: 62,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'med-y1-q1-empty-vault',
        speakerId: 'thorne',
        title: {
          en: 'The Empty Vault & Mercenary Ultimatum',
          tr: 'Boş Hazine ve Paralı Asker Ültimatomu',
          az: 'Boş Xəzinə və Muzdlu Əsgər Ultimatumu',
        },
        situation: {
          en: 'Candlelight flickers across the damp stone vault as Captain Thorne slams his gauntleted fist onto your parchment ledger: “My northern mercenaries haven’t seen silver in two seasons—pay them by Friday, or the mountain pass opens to Oakhaven.” Archivist Clara whispers that stretching silver via [[coin-debasement|Coin Debasement]] yields instant [[seigniorage|Seigniorage]], yet warns of [[greshams-law|Gresham’s Law]].',
          tr: 'Nemli taş mahzende mum ışığı titrerken Yüzbaşı Thorne zırhlı yumruğunu parşömen defterinize indiriyor: “Kuzeydeki paralı askerler iki mevsimdir gümüş görmedi—Cuma’ya kadar ödenmezse geçit Oakhaven’a açılır.” Arşivci Clara, [[coin-debasement|Sikke Tağşişi]] ile anında [[seigniorage|Senyoraj]] yaratılabileceğini ancak [[greshams-law|Gresham Yasası]] riskini fısıldıyor.',
          az: 'Nəm daş zirzəmidə şam işığı titrəyərkən Kapitan Torn zirehli yumruğunu perqament dəftərinə vurur: “Şimal muzdluları iki mövsümdür gümüş görməyib—cüməyə kimi ödəməsəniz, keçid Oakhavenə açılacaq.” Arxivçi Klara [[coin-debasement|Sikkə Tağşişi]] ilə dərhal [[seigniorage|Senyoraj]] qazanmağın mümkün olduğunu, amma [[greshams-law|Qreşem Qanunu]] təhlükəsini pıçıldayır.',
        },
        marketSignal: {
          en: 'VAULT SILVER: 14,000 Fl. · MERCENARY ARREARS: 38,000 Fl. · NORTHERN PASS ALERT',
          tr: 'KASA GÜMÜŞÜ: 14.000 Fl. · ASKER ALACAĞI: 38.000 Fl. · KUZEY GEÇİDİ ALARMI',
          az: 'XƏZİNƏ GÜMÜŞÜ: 14.000 Fl. · ƏSGƏR BORCU: 38.000 Fl. · ŞİMAL KEÇİDİ HƏYƏCANI',
        },
        keyTerms: ['seigniorage', 'coin-debasement', 'greshams-law'],
        chartData: {
          type: 'bar',
          title: {
            en: 'Vault Reserves vs Mercenary Payroll Due',
            tr: 'Hazine Stoku vs Paralı Asker Ödemesi',
            az: 'Xəzinə Ehtiyatı vs Muzdlu Ödənişi',
          },
          subtitle: {
            en: 'Immediate Treasury Deficit: -24k Florins',
            tr: 'Anlık Hazine Açığı: -24 Bin Florin',
            az: 'Dərhal Xəzinə Kəsiri: -24 Min Florin',
          },
          unit: 'k',
          points: [
            { label: { en: 'Vault Silver', tr: 'Hazine', az: 'Xəzinə' }, value: 14 },
            { label: { en: 'Army Arrears', tr: 'Ordu Borcu', az: 'Ordu Borcu' }, value: 38, highlight: true },
            { label: { en: 'Q1 Tax Intake', tr: 'Q1 Vergi', az: 'Q1 Vergi' }, value: 19 },
          ],
        },
        choices: [
          {
            id: 'med-q1-a',
            label: 'A',
            title: {
              en: 'Mint debased silver-copper coins to pay troops',
              tr: 'Gümüşü bakırla karıştırıp tağşişli sikke basarak orduyu öde',
              az: 'Gümüşü mislə qatıb əyarı aşağı sikkə zərb edərək ordunu ödə',
            },
            description: {
              en: 'Melt remaining silver reserves with 30% copper alloy via [[coin-debasement|Coin Debasement]] to capture emergency [[seigniorage|Seigniorage]] and settle Captain Thorne’s payroll immediately.',
              tr: 'Kalan gümüşü %30 bakır alaşımıyla eritip [[coin-debasement|Sikke Tağşişi]] yoluyla acil [[seigniorage|Senyoraj]] üret ve Yüzbaşı Thorne’un maaşlarını hemen öde.',
              az: 'Qalan gümüşü 30% mislə qarışdırıb [[coin-debasement|Sikkə Tağşişi]] ilə təcili [[seigniorage|Senyoraj]] yarat və Kapitan Tornun ordusunu ödə.',
            },
            effects: { liquidity: 20, profitability: -20, marketTrust: 0, risk: 10 },
            macroEffects: { coinPurityPct: -18, garrisonStrength: 10, grainPriceIndex: 8 },
            feedback: {
              en: 'The mercenaries stay at their posts, but foreign moneychangers quickly spot the dull copper sheen—triggering price hikes and setting Gresham’s Law in motion.',
              tr: 'Paralı askerler mevzilerinde kalır ancak yabancı sarraflar bakır parıltısını hızla fark eder; fiyatlar tırmanır ve Gresham Yasası işlemeye başlar.',
              az: 'Muzdlu əsgərlər postlarında qalır, lakin sərraflar mis qatqısını tez aşkarlayır; qiymətlər qalxır və Qreşem Qanunu işə düşür.',
            },
            balanceSheetNote: {
              en: 'Hidden inflation tax: sovereign cash expands instantly, but currency credibility and real purchasing power take a structural hit.',
              tr: 'Gizli enflasyon vergisi: nakit anında artar ancak sikke güvenilirliği ve reel alım gücü yapısal darbe alır.',
              az: 'Gizli inflyasiya vergisi: nağd vəsait dərhal artır, lakin pulun etibarlılığı və real alıcılıq qabiliyyəti zədələnir.',
            },
            termsUsed: ['coin-debasement', 'seigniorage', 'greshams-law'],
            addFlags: ['debased_coinage'],
          },
          {
            id: 'med-q1-b',
            label: 'B',
            title: {
              en: 'Pledge crown lands to Venetian bankers at 22% interest',
              tr: 'Kraliyet arazilerini teminat verip Venedikli bankerlerden %22 faizle borçlan',
              az: 'Kral torpaqlarını girov qoyub Venesiya bankirlərindən 22% faizlə borc al',
            },
            description: {
              en: 'Preserve silver purity by mortgaging royal timberlands to Venice at steep sovereign rates—avoiding [[coin-debasement|Coin Debasement]] at the cost of heavy future debt service.',
              tr: 'Kraliyet ormanlarını Venedik’e rehin verip yüksek faizle nakit bul; [[coin-debasement|Sikke Tağşişinden]] kaçın ama ağır borç yükü üstlen.',
              az: 'Kral meşələrini Venesiyaya girov qoyub yüksək faizlə vəsait cəlb et; [[coin-debasement|Sikkə Tağşişindən]] yayın, amma ağır borc yükü götür.',
            },
            effects: { liquidity: 25, profitability: 5, marketTrust: -10, risk: 5 },
            macroEffects: { crownDebtFlorins: 65, garrisonStrength: 12 },
            feedback: {
              en: 'Pure Venetian gold fills the vault and keeps coinage sound, yet proud barons resent foreign bankers holding mortgages over Valenwood’s ancestral estates.',
              tr: 'Saf Venedik altınları kasayı doldurup sikke ayarını korur; ancak mağrur lordlar yabancı bankerlerin ülke topraklarına ipotek koymasına öfkelenir.',
              az: 'Saf Venesiya qızılları xəzinəni doldurub sikkə əyarını qoruyur; lakin zadəganlar xarici bankirlərin ölkə torpaqlarını girov götürməsindən narazıdır.',
            },
            balanceSheetNote: {
              en: 'Preserves monetary integrity (no monetization) while elevating external sovereign leverage and refinancing risk in Year 2.',
              tr: 'Parasal bütünlüğü korur ancak dış borç kaldıracını ve 2. Yıldaki yeniden finansman riskini belirgin biçimde artırır.',
              az: 'Pul sabitliyini qoruyur, lakin xarici borc yükünü və 2-ci ildə yenidən maliyyələşmə riskini kəskin yüksəldir.',
            },
            termsUsed: ['sovereign-bond', 'creditworthiness'],
            addFlags: ['foreign_bank_debt'],
          },
          {
            id: 'med-q1-c',
            label: 'C',
            title: {
              en: 'Levy an emergency poll tax on townsfolk',
              tr: 'Şehir halkına acil baş vergisi (maktu vergi) sal',
              az: 'Şəhər əhalisinə fövqəladə can vergisi tətbiq et',
            },
            description: {
              en: 'Collect a flat emergency head tax across every household by sundown—raising silver without debt or debasement, but imposing a harsh [[regressive-tax|Regressive Tax]].',
              tr: 'Gün batımına kadar her haneden maktu baş vergisi topla; borçsuz ve tağşişsiz gümüş sağla ancak sert bir [[regressive-tax|Regresif Vergi]] yükle.',
              az: 'Axşama qədər hər ailədən sabit can vergisi yığ; borcsuz və tağşişsiz gümüş topla, amma sərt [[regressive-tax|Reqressiv Vergi]] tətbiq et.',
            },
            effects: { liquidity: 15, profitability: 0, marketTrust: -10, risk: 25 },
            macroEffects: { garrisonStrength: 6, grainPriceIndex: 4 },
            feedback: {
              en: 'Tax collectors return with chests of silver, but furious bakers and weavers jeer outside the citadel gates as unrest surges across the lower wards.',
              tr: 'Tahsildarlar gümüş sandıklarıyla döner ancak öfkeli fırıncı ve dokumacılar kale kapısında toplanır; alt mahallelerde huzursuzluk fırlar.',
              az: 'Vergi yığanlar gümüş sandıqlarla qayıdır, lakin qəzəbli sənətkarlar qala qapısında toplaşır və narazılıq kəskin artır.',
            },
            balanceSheetNote: {
              en: 'Immediate fiscal intake without sovereign leverage, but high political-economy cost pushes social instability dangerously high.',
              tr: 'Borçsuz anlık mali tahsilat sağlar ancak politik-iktisadi maliyeti toplumsal istikrarsızlığı tehlikeli eşiğe iter.',
              az: 'Borcsuz sürətli fiskal gəlir gətirsə də, yüksək sosial-siyasi bədəl üsyan riskini təhlükəli həddə qaldırır.',
            },
            termsUsed: ['regressive-tax', 'fiscal-capacity'],
            addFlags: ['heavy_taxation'],
          },
        ],
      },
    ],
  },

  {
    quarterNumber: 2,
    year: 1,
    quarterOfYear: 2,
    label: 'Y1 • Q2',
    theme: {
      en: 'The Bread Price Ceiling (Narh Decree)',
      tr: 'Ekmek Tavan Fiyatı (Narh Fermanı)',
      az: 'Çörək Qiymət Tavanı Fərmanı',
    },
    macroBaseline: {
      grainPriceIndex: 175,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'med-y1-q2-bread-ceiling',
        speakerId: 'cassian',
        title: {
          en: 'The Bread Price Ceiling (Narh Decree)',
          tr: 'Ekmek Tavan Fiyatı (Narh Fermanı)',
          az: 'Çörək Qiymət Tavanı Fərmanı',
        },
        situation: {
          en: 'From the palace balcony, starving crowds chant as frost ruins the spring wheat harvest and bread prices double. Duke Cassian grips your shoulder: “Sign the [[price-ceiling|Price Ceiling]] edict tonight—cut bread prices in half by royal decree!” Master Vane smirks from the shadows, knowing binding caps breed a [[black-market|Black Market]] and [[deadweight-loss|Deadweight Loss]].',
          tr: 'Saray balkonundan aç kalabalıkların feryadı yükseliyor; don bahar buğdayını vurdu ve ekmek fiyatı ikiye katlandı. Dük Cassian omzunuzu sıkıyor: “Bu gece [[price-ceiling|Tavan Fiyat (Narh)]] fermanını imzala—ekmeği yarı fiyatına indir!” Lonca Başkanı Vane ise bağlayıcı tavanların [[black-market|Karaborsa]] ve [[deadweight-loss|Dara Kaybı]] doğuracağını bilerek süzüyor.',
          az: 'Saray eyvanından ac izdihamın səsi gəlir; şaxta yaz buğdasını məhv edib və çörək ikiqat bahalaşıb. Hersoq Kassian çiyninizdən tutur: “Bu gecə [[price-ceiling|Qiymət Tavanı]] fərmanını imzala—çörəyi yarı qiymətə endir!” Gildiya başçısı Veyn isə sərt məhdudiyyətin [[black-market|Qara Bazar]] və [[deadweight-loss|Ölü Çəki İtkisi]] yaradacağını bilərək gülümsəyir.',
        },
        marketSignal: {
          en: 'WHEAT PRICE +98% · BAKERY QUEUES AT DAWN · CROWD AT PALACE GATES',
          tr: 'BUĞDAY FİYATI +%98 · ŞAFAKTA FIRIN KUYRUKLARI · SARAY KAPISINDA KALABALIK',
          az: 'BUĞDA QİYMƏTİ +98% · SÜBH ÇÖRƏK NÖVBƏLƏRİ · SARAY QAPISINDA İZDİHAM',
        },
        keyTerms: ['price-ceiling', 'black-market', 'deadweight-loss'],
        chartData: {
          type: 'line',
          title: {
            en: 'Valenwood Grain Price Index',
            tr: 'Valenwood Tahıl Fiyat Endeksi',
            az: 'Valenvud Taxıl Qiymət İndeksi',
          },
          subtitle: {
            en: 'Base 100 = Normal Harvest',
            tr: 'Baz 100 = Normal Hasat',
            az: 'Baza 100 = Normal Məhsul',
          },
          thresholdValue: 130,
          thresholdLabel: { en: 'Riot Line', tr: 'İsyan Eşiği', az: 'Üsyan Həddi' },
          points: [
            { label: 'M-3', value: 100 },
            { label: 'M-2', value: 112 },
            { label: 'M-1', value: 141 },
            { label: 'NOW', value: 198, highlight: true },
          ],
        },
        choices: [
          {
            id: 'med-q2-a',
            label: 'A',
            title: {
              en: 'Enforce a strict royal Price Ceiling on bread',
              tr: 'Şehir muhafızlarıyla sıkı bir Ekmek Tavan Fiyatı (Narh) uygula',
              az: 'Şəhər keşikçiləri ilə sərt Çörək Qiymət Tavanı tətbiq et',
            },
            description: {
              en: 'Cap loaf prices below flour cost via [[price-ceiling|Price Ceiling]] patrols—calming the crowd tonight while risking empty ovens and an illicit [[black-market|Black Market]].',
              tr: 'Ekmek fiyatını un maliyetinin altında [[price-ceiling|Tavan Fiyat]] ile dondur; bu gece kalabalığı yatıştır ama boş fırın ve [[black-market|Karaborsa]] riskini göze al.',
              az: 'Çörək qiymətini un xərcindən aşağı [[price-ceiling|Qiymət Tavanı]] ilə dondur; bu gecə izdihamı sakitləşdir, amma boş sobalar və [[black-market|Qara Bazar]] riskini gözə al.',
            },
            effects: { liquidity: -5, profitability: -10, marketTrust: -15, risk: -10 },
            macroEffects: { grainPriceIndex: -25 },
            feedback: {
              en: 'The crowd cheers the decree tonight, yet millers quietly hide grain sacks in cellars—creating severe Deadweight Loss and black-market smuggling by next season.',
              tr: 'Kalabalık fermanı alkışlar ancak değirmenciler un çuvallarını mahzenlere saklar; bir sonraki çeyrekte ağır Dara Kaybı ve karaborsa patlar.',
              az: 'İzdiham fərmanı alqışlayır, lakin dəyirmançılar unu zirzəmilərdə gizlədir; növbəti rübdə ağır Ölü Çəki İtkisi və qara bazar baş qaldırır.',
            },
            balanceSheetNote: {
              en: 'Binding price controls suppress symptoms while destroying supply incentives; watch for black-market fallout in Q3.',
              tr: 'Bağlayıcı fiyat kontrolleri belirtiyi bastırır ama arz iştahını yok eder; Q3’te karaborsa tepkisi doğacaktır.',
              az: 'Sərt qiymət nəzarəti əlaməti gizlədir, amma təklif stimulunu məhv edir; Q3-də qara bazar fəsadları ortaya çıxacaq.',
            },
            termsUsed: ['price-ceiling', 'black-market', 'deadweight-loss'],
            addFlags: ['bread_price_cap'],
          },
          {
            id: 'med-q2-b',
            label: 'B',
            title: {
              en: 'Subsidize southern grain imports with treasury gold',
              tr: 'Hazine altınıyla güney limanlarından tahıl ithalatını sübvanse et',
              az: 'Xəzinə qızılı ilə cənub limanlarından taxıl idxalını subsidiyalaşdır',
            },
            description: {
              en: 'Pay merchant ships to bring southern wheat into Valenwood harbor, boosting real supply without distorting bakery pricing or causing [[deadweight-loss|Deadweight Loss]].',
              tr: 'Güney limanlarından acil buğday getirmek için tüccar gemilerine ödeme yap; [[deadweight-loss|Dara Kaybı]] yaratmadan gerçek arzı artır.',
              az: 'Cənub limanlarından təcili buğda gətirmək üçün tacir gəmilərini maliyyələşdir; [[deadweight-loss|Ölü Çəki İtkisi]] yaratmadan real təklifi artır.',
            },
            effects: { liquidity: -20, profitability: 5, marketTrust: 10, risk: -15 },
            macroEffects: { grainPriceIndex: -45 },
            feedback: {
              en: 'Grain barges dock within days, flooding bakeries with flour and defusing unrest peacefully—though the royal chests grow noticeably lighter.',
              tr: 'Tahıl gemileri günler içinde limana yanaşır, fırınlar dolup taşar ve isyan yatışır; ancak kraliyet sandıkları belirgin biçimde hafifler.',
              az: 'Taxıl gəmiləri günlər ərzində limana çatır, çörəkçilər işə qayıdır və narazılıq sönür; lakin xəzinə ehtiyatı ciddi azalır.',
            },
            balanceSheetNote: {
              en: 'Fiscally expensive counter-cyclical supply expansion; preserves market price signals and prevents famine.',
              tr: 'Mali açıdan maliyetli ancak piyasa sinyallerini koruyan ve kıtlığı önleyen etkili bir arz genişlemesi.',
              az: 'Fiskal baxımdan baha başa gələn, lakin bazar mexanizmlərini qoruyan və aclığın qarşısını alan təklif genişlənməsi.',
            },
            termsUsed: ['buffer-stock', 'supply-elasticity'],
          },
          {
            id: 'med-q2-c',
            label: 'C',
            title: {
              en: 'Let prices float and release royal emergency granaries',
              tr: 'Fiyatları serbest bırak ve kraliyet acil tahıl ambarlarını aç',
              az: 'Qiymətləri sərbəst burax və kraliyyətin ehtiyat taxıl anbarlarını aç',
            },
            description: {
              en: 'Avoid price controls and open strategic [[buffer-stock|Buffer Stock]] granaries to cool market wheat prices organically while keeping incentives for private importers intact.',
              tr: 'Fiyat yasağından kaçın; stratejik [[buffer-stock|Tampon Stok]] ambarlarını açarak özel ithalat iştahını bozmadan fiyatları organik olarak soğut.',
              az: 'Qiymət qadağasından yayın; strateji [[buffer-stock|Bufer Ehtiyatı]] anbarlarını açaraq özəl idxal stimulunu pozmadan qiymətləri soyut.',
            },
            effects: { liquidity: -10, profitability: 10, marketTrust: 5, risk: -5 },
            macroEffects: { grainPriceIndex: -28 },
            feedback: {
              en: 'High prices attract neighboring grain carts while royal granary rations protect the poorest wards—an economically textbook response with modest treasury cost.',
              tr: 'Yüksek fiyatlar komşu bölgelerden tahıl arabalarını çekerken kraliyet ambarları yoksul mahalleleri korur; iktisadi açıdan dengeli bir çözüm.',
              az: 'Yüksək qiymətlər qonşu bölgələrdən taxıl axını cəlb edir, kral anbarları isə yoxsul məhəllələri qoruyur—iqtisadi cəhətdən tarazlı qərar.',
            },
            balanceSheetNote: {
              en: 'Buffer stock release smooths volatility without creating black markets or exhausting liquid bullion.',
              tr: 'Tampon stok kullanımı, karaborsa doğurmadan ve likit altını tüketmeden fiyat oynaklığını yumuşatır.',
              az: 'Bufer ehtiyatının istifadəsi qara bazar yaratmadan və nağd qızılı tükətmədən qiymət sıçrayışını yumşaldır.',
            },
            termsUsed: ['buffer-stock', 'famine-economics'],
          },
        ],
      },
    ],
  },

  {
    quarterNumber: 3,
    year: 1,
    quarterOfYear: 3,
    label: 'Y1 • Q3',
    theme: {
      en: 'The Wool & Iron Guild Monopoly',
      tr: 'Yün ve Demir Loncası Tekeli',
      az: 'Yun və Dəmir Gildiyası İnhisarı',
    },
    macroBaseline: {
      grainPriceIndex: 138,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'med-y1-q3-guild-monopoly',
        speakerId: 'vane',
        title: {
          en: 'The Wool & Iron Guild Monopoly',
          tr: 'Yün ve Demir Loncası Tekeli',
          az: 'Yun və Dəmir Gildiyası İnhisarı',
        },
        situation: {
          en: 'Master Vane glides into your chamber carrying a velvet chest overflowing with stamped florins: “Grant my Merchants’ Guild an exclusive [[monopoly-charter|Monopoly Charter]] banning unlicensed rural weavers, and this gold is yours today.” Archivist Clara frowns—classic [[rent-seeking|Rent-Seeking]] dressed up as [[tariff-protection|Tariff Protection]].',
          tr: 'Lonca Başkanı Vane, damgalı florinlerle taşan kadife bir sandıkla odanıza süzülüyor: “Tüccar Loncamıza ruhsatsız köy dokumacılarını yasaklayan bir [[monopoly-charter|Tekel Beratı]] verin, bu altın bugün hazinenizde olsun.” Arşivci Clara kaşlarını çatıyor—[[tariff-protection|Gümrük Korumacılığı]] kılığına bürünmüş klasik [[rent-seeking|Rant Kollama]].',
          az: 'Gildiya başçısı Veyn florinlərlə dolu məxmər sandıqla otağa daxil olur: “Tacirlər Gildiyamıza kənd toxucularını qadağan edən eksklüziv [[monopoly-charter|İnhisar Fərmanı]] verin, bu qızıl bu gün sizin olsun.” Arxivçi Klara qaşlarını çatır—[[tariff-protection|Gömrük Qoruması]] pərdəsi altında klassik [[rent-seeking|Renta Axtarışı]].',
        },
        marketSignal: {
          en: 'GUILD TRIBUTE OFFER: +35k Fl. · INDEPENDENT LOOMS +22% OUTPUT',
          tr: 'LONCA HARAÇ TEKLİFİ: +35 Bin Fl. · BAĞIMSIZ TEZGÂHLAR +%22 ÜRETİM',
          az: 'GİLDİYA TƏKLİFİ: +35 Min Fl. · MÜSTƏQİL DƏZGAHLAR +22% İSTEHSAL',
        },
        keyTerms: ['rent-seeking', 'monopoly-charter', 'tariff-protection'],
        flagConsequences: [
          {
            id: 'med-q3-bread-black-market',
            requiredFlag: 'bread_price_cap',
            tone: 'warning',
            title: {
              en: 'Consequence: Black-Market Bread Shortage',
              tr: 'Sonuç: Karaborsa Ekmek Kıtlığı',
              az: 'Nəticə: Qara Bazar Çörək Qıtlığı',
            },
            description: {
              en: 'Your Q2 bread price ceiling drove half the city’s bakers out of business; underground loaves sell at triple the decree price, sparking street fury.',
              tr: 'Q2’deki ekmek tavan fiyatı fırıncıların yarısını kepenk kapatmaya itti; el altından ekmek resmi fiyatın üç katına satılıyor ve sokakta öfke büyüyor.',
              az: 'Q2-dəki çörək qiymət tavanı çörəkçilərin yarısını bağlanmağa məcbur etdi; gizli satışda çörək 3 qat bahalaşıb və küçələrdə qəzəb artır.',
            },
            effects: { liquidity: 0, profitability: -5, marketTrust: -5, risk: 15 },
            macroEffects: { grainPriceIndex: 24 },
          },
        ],
        choices: [
          {
            id: 'med-q3-a',
            label: 'A',
            title: {
              en: 'Sell the exclusive Monopoly Charter for upfront gold',
              tr: 'Peşin altın karşılığında münhasır Tekel Beratını sat',
              az: 'Nağd qızıl müqabilində eksklüziv İnhisar Fərmanını sat',
            },
            description: {
              en: 'Accept Master Vane’s tribute and grant the [[monopoly-charter|Monopoly Charter]], rewarding [[rent-seeking|Rent-Seeking]] elites in exchange for immediate bullion.',
              tr: 'Vane’in peşin altını karşılığında [[monopoly-charter|Tekel Beratını]] onayla; anlık hazine girişi uğruna [[rent-seeking|Rant Kollama]] düzenini ödüllendir.',
              az: 'Veynin nağd qızılı müqabilində [[monopoly-charter|İnhisar Fərmanını]] təsdiqlə; dərhal xəzinə gəliri naminə [[rent-seeking|Renta Axtarışını]] mükafatlandır.',
            },
            effects: { liquidity: 25, profitability: -10, marketTrust: 15, risk: 10 },
            macroEffects: { crownDebtFlorins: -15 },
            feedback: {
              en: 'The royal chests swell and guild masters toast your name, yet cloth prices jump 30% as displaced village weavers march into town demanding work.',
              tr: 'Kraliyet sandıkları dolar ve lonca ustaları şerefinize kadeh kaldırır; ancak işsiz kalan köy dokumacıları şehre yürürken kumaş fiyatları %30 fırlar.',
              az: 'Kral sandıqları dolur və gildiya ustaları sizi alqışlayır; lakin işsiz qalan kənd toxucuları şəhərə axışır və parça qiymətləri 30% artır.',
            },
            balanceSheetNote: {
              en: 'One-off fiscal windfall trades long-run competitive export capacity for short-term bullion and entrenched cartel power.',
              tr: 'Tek seferlik mali giriş, uzun vadeli rekabetçi ihracat kapasitesini kısa vadeli altın ve kartel gücüne feda eder.',
              az: 'Birdəfəlik maliyyə gəliri uzunmüddətli rəqabət qabiliyyətini qısamüddətli qızıla və kartel hakimiyyətinə qurban verir.',
            },
            termsUsed: ['monopoly-charter', 'rent-seeking'],
            addFlags: ['guild_monopoly'],
          },
          {
            id: 'med-q3-b',
            label: 'B',
            title: {
              en: 'Reject the monopoly and charter open free-trade fairs',
              tr: 'Tekeli reddet ve serbest ticaret panayırları aç',
              az: 'İnhisarı rədd et və açıq azad ticarət yarmarkaları qur',
            },
            description: {
              en: 'Turn down Vane’s bribe and invite independent craftsmen and foreign buyers to seasonal tax-light fairs—crushing [[rent-seeking|Rent-Seeking]] to ignite export volume.',
              tr: 'Vane’in teklifini geri çevir ve bağımsız zanaatkârlar ile yabancı tüccarları serbest panayırlara davet et; [[rent-seeking|Rant Kollamayı]] kırıp ticareti canlandır.',
              az: 'Veynin təklifini rədd et və müstəqil sənətkarları azad yarmarkalara dəvət et; [[rent-seeking|Renta Axtarışını]] qıraraq ticarəti canlandır.',
            },
            effects: { liquidity: -5, profitability: 15, marketTrust: -20, risk: -10 },
            macroEffects: { grainPriceIndex: -8 },
            feedback: {
              en: 'Master Vane storms out vowing political revenge, yet bustling free fairs cut cloth prices and send Valenwood’s wool exports surging.',
              tr: 'Usta Vane siyasi intikam yeminiyle salonu terk eder; ancak hareketlenen serbest panayırlar kumaş fiyatlarını düşürüp ihracatı sıçratır.',
              az: 'Usta Veyn siyasi intiqam andı içərək zalı tərk edir; lakin canlanan azad yarmarkalar qiymətləri endirir və yun ixracını artırır.',
            },
            balanceSheetNote: {
              en: 'Foregoes upfront cash and alienates vested guild elites, but expands trade surplus and consumer welfare.',
              tr: 'Peşin nakitten vazgeçip yerleşik loncaları kızdırır ama dış ticaret fazlasını ve tüketici refahını büyütür.',
              az: 'Nağd gəlirdən imtina edib gildiyaları qəzəbləndirsə də, ticarət profisitini və istehlakçı rifahını yüksəldir.',
            },
            termsUsed: ['rent-seeking', 'comparative-advantage'],
            addFlags: ['free_trade_fairs'],
          },
          {
            id: 'med-q3-c',
            label: 'C',
            title: {
              en: 'Impose balanced export tariffs while taxing guild profits',
              tr: 'Dengeli dış ticaret tarifesi uygula ve lonca kârlarını vergilendir',
              az: 'Tarazlı ixrac rüsumu qoy və gildiya mənfəətlərini vergiyə cəlb et',
            },
            description: {
              en: 'Keep entry open to independent workshops while pairing moderate [[tariff-protection|Tariff Protection]] with an audited profit levy on guild warehouses.',
              tr: 'Bağımsız atölyelere kapıyı açık tutarken ölçülü [[tariff-protection|Gümrük Korumacılığını]] lonca depolarına uygulanan kâr vergisiyle dengele.',
              az: 'Müstəqil emalatxanalara yolu açıq saxlayaraq ölçülü [[tariff-protection|Gömrük Qorumasını]] gildiya mənfəət vergisi ilə tarazlaşdır.',
            },
            effects: { liquidity: 10, profitability: 5, marketTrust: -5, risk: 0 },
            feedback: {
              en: 'Neither faction gets everything it wants, yet steady customs inflows stabilize the ledger without crippling rural production.',
              tr: 'Hiçbir taraf tam istediğini alamaz ancak düzenli gümrük gelirleri kırsal üretimi boğmadan hazine defterini dengeler.',
              az: 'Heç bir tərəf tam istədiyini almasa da, sabit gömrük gəlirləri kənd istehsalını boğmadan xəzinəni tarazlaşdırır.',
            },
            balanceSheetNote: {
              en: 'Broadens recurring fiscal base cleanly while avoiding monopoly deadweight loss.',
              tr: 'Tekel dara kaybına düşmeden tekrarlayan mali gelir tabanını dengeli biçimde genişletir.',
              az: 'İnhisar itkisinə düşmədən davamlı vergi bazasını tarazlı şəkildə genişləndirir.',
            },
            termsUsed: ['tariff-protection', 'fiscal-capacity'],
          },
        ],
      },
    ],
  },

  {
    quarterNumber: 4,
    year: 1,
    quarterOfYear: 4,
    label: 'Y1 • Q4',
    theme: {
      en: 'Year-1 Great Council Audit',
      tr: '1. Yıl Büyük Konsey Denetimi',
      az: '1-ci İl Böyük Şura Auditi',
    },
    macroBaseline: {
      crownDebtFlorins: 132,
      grainPriceIndex: 122,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'med-y1-q4-great-council',
        speakerId: 'cassian',
        title: {
          en: 'Year-1 Great Council Audit',
          tr: '1. Yıl Büyük Konsey Denetimi',
          az: '1-ci İl Böyük Şura Auditi',
        },
        situation: {
          en: 'Winter blizzards seal the mountain passes as Duke Cassian convenes the Great Council under iron chandeliers: “One year has passed, Treasurer—have we escaped [[sovereign-default|Sovereign Default]], or merely postponed it?” Barons debate whether [[mercantilism|Mercantilism]], noble tax audits, or paper credit can build durable [[fiscal-capacity|Fiscal Capacity]] for Year 2.',
          tr: 'Kış fırtınası dağ geçitlerini kapatırken Dük Cassian demir avizeler altında Büyük Konseyi topluyor: “Bir yıl doldu Hazinedar—[[sovereign-default|Devlet Temerrüdünden]] kurtulduk mu yoksa sadece erteledik mi?” Lordlar 2. Yıl için [[mercantilism|Merkantilizm]], vergi denetimi ya da kâğıt kredi seçeneklerini tartışıyor.',
          az: 'Qış çovğunu dağ keçidlərini bağlayarkən Hersoq Kassian dəmir çilçıraqlar altında Böyük Şuranı toplayır: “Bir il keçdi, Xəzinədar—[[sovereign-default|Suveren Defoltdan]] xilas olduq, yoxsa sadəcə təxirə saldıq?” Şura 2-ci il üçün [[mercantilism|Merkantilizm]], audit və ya kağız krediti müzakirə edir.',
        },
        marketSignal: {
          en: 'WINTER AUDIT · YEAR-2 FISCAL DOCTRINE VOTE · COUNCIL SPLIT',
          tr: 'KIŞ DENETİMİ · 2. YIL MALİ DOKTRİN OYLAMASI · KONSEY BÖLÜNDÜ',
          az: 'QIŞ AUDİTİ · 2-Cİ İL FİSKAL DOKTRİNA SƏSVERMƏSİ · ŞURA BÖLÜNÜB',
        },
        keyTerms: ['sovereign-default', 'fiscal-capacity', 'mercantilism'],
        chartData: {
          type: 'bar',
          title: {
            en: 'Year-1 Royal Revenue Mix (k Florins)',
            tr: '1. Yıl Kraliyet Gelir Dağılımı (Bin Fl.)',
            az: '1-ci İl Xəzinə Gəlir Bölgüsü (Min Fl.)',
          },
          unit: 'k',
          points: [
            { label: { en: 'Customs', tr: 'Gümrük', az: 'Gömrük' }, value: 42 },
            { label: { en: 'Land Tax', tr: 'Toprak', az: 'Torpaq' }, value: 28 },
            { label: { en: 'War Cost', tr: 'Savaş', az: 'Müharibə' }, value: 64, highlight: true },
          ],
        },
        choices: [
          {
            id: 'med-q4-a',
            label: 'A',
            title: {
              en: 'Launch a state-backed mining & ironworks venture',
              tr: 'İhracatı artırmak için devlet destekli maden ve demirhane kur',
              az: 'İxracı artırmaq üçün dövlət dəstəkli mədən və dəmirxana qur',
            },
            description: {
              en: 'Invest treasury gold in western iron foundries following classic [[mercantilism|Mercantilism]] to build export capacity and arm the border garrison domestically.',
              tr: 'Klasik [[mercantilism|Merkantilizm]] çizgisinde batı tepelerinde demirhaneler kurarak ihracat kapasitesini ve yerli silah üretimini büyüt.',
              az: 'Klassik [[mercantilism|Merkantilizm]] xətti ilə qərb təpələrində dəmirxanalar quraraq ixrac gücünü və yerli silah istehsalını artır.',
            },
            effects: { liquidity: -15, profitability: 10, marketTrust: 10, risk: -5 },
            macroEffects: { garrisonStrength: 8 },
            feedback: {
              en: 'Foundry chimneys smoke across the western hills, winning praise from artisans and soldiers—though upfront capital spending squeezes your winter vault.',
              tr: 'Batı tepelerinde dökümhane bacaları tütmeye başlar; zanaatkârlar ve ordu memnun kalır ama peşin yatırım kış kasanızı daraltır.',
              az: 'Qərb təpələrində dəmirxana bacaları tüstülənir; sənətkarlar və ordu razı qalır, lakin ilkin sərmayə qış xəzinəsini sıxır.',
            },
            balanceSheetNote: {
              en: 'Shifts liquid gold into long-term productive state CapEx; sets a mercantilist strategic pathway for Year 2.',
              tr: 'Likit altını uzun vadeli devlet sanayi yatırımına dönüştürür; 2. Yıl için merkantilist yolu açar.',
              az: 'Nağd qızılı uzunmüddətli dövlət sənaye sərmayəsinə çevirir; 2-ci il üçün merkantilist kursu müəyyən edir.',
            },
            termsUsed: ['mercantilism', 'fiscal-capacity'],
            addFlags: ['mercantilist_y2'],
          },
          {
            id: 'med-q4-b',
            label: 'B',
            title: {
              en: 'Audit noble tax exemptions and reclaim embezzled fiefdoms',
              tr: 'Lordların vergi muafiyetlerini denetle ve zimmetli tımarları geri al',
              az: 'Zadəganların vergi güzəştlərini yoxla və mənimsənilmiş torpaqları qaytar',
            },
            description: {
              en: 'Send royal auditors into baronial estates to end illicit exemptions and expand structural [[fiscal-capacity|Fiscal Capacity]]—risking fierce aristocratic backlash.',
              tr: 'Kraliyet müfettişlerini baron arazilerine gönderip keyfi muafiyetleri kaldır ve [[fiscal-capacity|Mali Kapasiteyi]] büyüt; soylu tepkisini göze al.',
              az: 'Kral müfəttişlərini baron mülklərinə göndərib gizli güzəştləri ləğv et və [[fiscal-capacity|Fiskal Potensialı]] artır; zadəgan qəzəbini gözə al.',
            },
            effects: { liquidity: 15, profitability: 5, marketTrust: -20, risk: 10 },
            macroEffects: { crownDebtFlorins: -18 },
            feedback: {
              en: 'Hidden ledgers reveal decades of unpaid feudal dues, refilling your treasury—yet furious border barons begin whispering treason in their castles.',
              tr: 'Gizli defterler yıllardır ödenmemiş feodal borçları ortaya çıkarıp hazineyi doldurur; ancak öfkeli sınır baronları kalelerinde isyan fısıldaşır.',
              az: 'Gizli dəftərlər illərlə ödənilməmiş vergiləri üzə çıxarıb xəzinəni doldurur; lakin qəzəbli sərhəd baronları qəsrlərində sui-qəsd planlayır.',
            },
            balanceSheetNote: {
              en: 'Expands permanent tax base and lowers sovereign debt, but sharpens political-economy conflict with landed elites.',
              tr: 'Kalıcı vergi tabanını genişletir ve borcu düşürür ancak toprak sahibi elitlerle politik çatışmayı keskinleştirir.',
              az: 'Daimi vergi bazasını genişləndirir və borcu azaldır, lakin feodal elita ilə siyasi qarşıdurmanı dərinləşdirir.',
            },
            termsUsed: ['fiscal-capacity', 'audit-trail'],
            addFlags: ['noble_crackdown_y2'],
          },
          {
            id: 'med-q4-c',
            label: 'C',
            title: {
              en: 'Issue transferable Royal Promissory Notes (Tallies)',
              tr: 'Devredilebilir Kraliyet Borç Senetleri (Çetele) ihraç et',
              az: 'Dövriyyəli Kraliyyət Vekselləri (Kredit Çubuqları) burax',
            },
            description: {
              en: 'Circulate notched wooden tallies and parchment promissory notes receivable for taxes—easing cash shortages without defaulting while risking monetary dilution.',
              tr: 'Vergi ödemesinde geçerli çetele ve parşömen senetleri dolaşıma sok; [[sovereign-default|Temerrütten]] kaçın ama parasal sulanma riskini üstlen.',
              az: 'Vergi ödənişində qəbul edilən kağız vekselləri dövriyyəyə burax; [[sovereign-default|Defoltdan]] yayın, amma pulun dəyərdən düşmə riskini götür.',
            },
            effects: { liquidity: 15, profitability: -10, marketTrust: 5, risk: 5 },
            macroEffects: { coinPurityPct: -6, crownDebtFlorins: 22 },
            feedback: {
              en: 'Merchants accept royal tallies at a 10% discount to gold, keeping payroll moving—yet doubling paper circulation tests market faith in Valenwood’s coinage.',
              tr: 'Tüccarlar kraliyet senetlerini altına kıyasla %10 iskontoyla kabul ederek nakit çarkını döndürür; ancak kâğıt arzı para güvenini sınar.',
              az: 'Tacirlər kral veksellərini qızıla nisbətən 10% endirimlə qəbul edib dövriyyəni saxlayır; lakin kağız emissiyası etimadı sınağa çəkir.',
            },
            balanceSheetNote: {
              en: 'Early proto-fiat liquidity injection; bridges fiscal deficits now but risks Gresham’s Law monetary disorder in Q5.',
              tr: 'Erken dönem kâğıt para benzeri likidite enjeksiyonu; açığı kapatır ancak Q5’te Gresham Yasası riskini tetikler.',
              az: 'Erkən kağız pul tipli likvidlik inyeksiyası; kəsiri bağlayır, lakin Q5-də Qreşem Qanunu böhranına yol aça bilər.',
            },
            termsUsed: ['sovereign-default', 'money-supply'],
            addFlags: ['paper_credit_y2'],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // YEAR 2 (Q5 – Q8): MONETARY DISORDER, TRADE WARS & SOVEREIGN CREDIT
  // ==========================================================================
  {
    quarterNumber: 5,
    year: 2,
    quarterOfYear: 1,
    label: 'Y2 • Q5',
    theme: {
      en: 'Consequences of Year 1',
      tr: '1. Yılın Stratejik Sonuçları',
      az: '1-ci İlin Strateji Nəticələri',
    },
    macroBaseline: {
      grainPriceIndex: 130,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'med-y2-q5-greshams-law',
        requiredAnyFlags: ['debased_coinage', 'paper_credit_y2'],
        speakerId: 'clara',
        title: {
          en: "Gresham's Law in Action",
          tr: 'Gresham Yasası İş Başında',
          az: 'Qreşem Qanunu Fəaliyyətdə',
        },
        situation: {
          en: 'Archivist Clara tips two cloth sacks onto your brass assay scales, and the beam drops hard to the left: “Look—merchants hoard every pure old silver florin for its [[intrinsic-value|Intrinsic Value]], while paying taxes strictly in clipped copper coins and discounted tallies.” Rapid [[currency-substitution|Currency Substitution]] threatens outright [[hyperinflation|Hyperinflation]].',
          tr: 'Arşivci Clara iki keseyi pirinç ayar terazisine boşaltıyor ve kefe sertçe sola düşüyor: “Bakın—tüccarlar saf gümüş florinleri [[intrinsic-value|İçsel Değeri]] için saklıyor, vergiyi ise kırpılmış bakır sikkelerle ödüyor.” Hızlanan [[currency-substitution|Para İkamesi]] tam bir [[hyperinflation|Hiperenflasyon]] tehdidi doğuruyor.',
          az: 'Arxivçi Klara iki kisəni tunc əyar tərəzisinə boşaldır və göz kəskin sola əyilir: “Baxın—tacirlər saf gümüş florinləri [[intrinsic-value|Daxili Dəyərinə]] görə gizlədir, vergini isə əyarı düşmüş mis pulla ödəyir.” Sürətlənən [[currency-substitution|Valyuta Əvəzlənməsi]] [[hyperinflation|Hiperinflyasiya]] təhlükəsi yaradır.',
        },
        marketSignal: {
          en: 'PURE SILVER HOARDED · COPPER COIN DISCOUNT -32% · MARKET PRICES SURGING',
          tr: 'SAF GÜMÜŞ YASTIK ALTINDA · BAKIR SİKKE İSKONTOSU -%32 · FİYATLAR FIRLIYOR',
          az: 'SAF GÜMÜŞ GİZLƏDİLİR · MİS SİKKƏ ENDİRİMİ -32% · QİYMƏTLƏR SIÇRAYIR',
        },
        keyTerms: ['currency-substitution', 'hyperinflation', 'intrinsic-value'],
        chartData: {
          type: 'bar',
          title: {
            en: 'Tax Vault Coin Composition (%)',
            tr: 'Vergi Kasası Sikke Dağılımı (%)',
            az: 'Vergi Xəzinəsi Sikkə Tərkibi (%)',
          },
          unit: '%',
          points: [
            { label: { en: 'Pure Silver', tr: 'Saf Gümüş', az: 'Saf Gümüş' }, value: 14 },
            { label: { en: 'Debased', tr: 'Tağşişli', az: 'Tağşişli' }, value: 58, highlight: true },
            { label: { en: 'Tallies', tr: 'Senetler', az: 'Veksellər' }, value: 28 },
          ],
        },
        choices: [
          {
            id: 'med-q5a-a',
            label: 'A',
            title: {
              en: 'Recall debased coins and execute a painful currency reform',
              tr: 'Tağşişli sikkeleri toplat ve sancılı bir para reformu yap',
              az: 'Keyfiyyətsiz sikkələri yığ və ağrılı pul islahatı apar',
            },
            description: {
              en: 'Re-mint full-weight silver florins backed by strict [[intrinsic-value|Intrinsic Value]] standards—absorbing a steep treasury loss now to stop [[hyperinflation|Hyperinflation]].',
              tr: 'Katı [[intrinsic-value|İçsel Değer]] standardıyla tam ayarlı gümüş florin bas; [[hyperinflation|Hiperenflasyonu]] durdurmak için anlık hazine maliyetini üstlen.',
              az: 'Sərt [[intrinsic-value|Daxili Dəyər]] standartı ilə tam əyarlı gümüş florin zərb et; [[hyperinflation|Hiperinflyasiyanı]] dayandırmaq üçün xəzinə itkisini qəbul et.',
            },
            effects: { liquidity: -20, profitability: 25, marketTrust: -10, risk: 10 },
            macroEffects: { coinPurityPct: 22, grainPriceIndex: -14 },
            feedback: {
              en: 'Debtors groan as cheap money vanishes overnight, yet foreign merchants immediately accept the new gleaming Valenwood florin at full par.',
              tr: 'Ucuz para bir gecede kaybolunca borçlular sızlanır; ancak yabancı tüccarlar yeni parlayan Valenwood florinini anında başabaş kabul eder.',
              az: 'Ucuz pul bir gecədə yoxa çıxanda borclular narazı qalır; lakin xarici tacirlər yeni parlayan Valenvud florinini dərhal nominal dəyərlə qəbul edir.',
            },
            balanceSheetNote: {
              en: 'Painful monetary stabilization (like modern currency reform): sacrifices short-term cash to restore sound-money credibility.',
              tr: 'Sancılı parasal istikrar programı: sağlam para güvenini geri kazanmak için kısa vadeli nakit feda edilir.',
              az: 'Ağrılı pul sabitləşməsi: sağlam pul etibarını bərpa etmək üçün qısamüddətli nağd vəsait fəda edilir.',
            },
            termsUsed: ['intrinsic-value', 'sound-money', 'hyperinflation'],
            removeFlags: ['debased_coinage'],
          },
          {
            id: 'med-q5a-b',
            label: 'B',
            title: {
              en: 'Declare debased coins legal tender under penalty of treason',
              tr: 'Tağşişli sikkeleri ihanet cezası tehdidiyle zorunlu yasal para ilan et',
              az: 'Əyarı aşağı sikkələri xəyanət cəzası ilə məcburi qanuni pul elan et',
            },
            description: {
              en: 'Force merchants by royal edict to accept debased coins at face value—fighting [[currency-substitution|Currency Substitution]] with gallows instead of metal backing.',
              tr: 'Tüccarları tağşişli sikkeleri nominal değerden kabule zorla; [[currency-substitution|Para İkamesini]] gümüş yerine ceza tehdidiyle bastırmaya çalış.',
              az: 'Tacirləri keyfiyyətsiz sikkələri nominal dəyərlə qəbul etməyə məcbur et; [[currency-substitution|Valyuta Əvəzlənməsini]] güclə boğmağa çalış.',
            },
            effects: { liquidity: 5, profitability: -15, marketTrust: -15, risk: 15 },
            macroEffects: { coinPurityPct: -8, grainPriceIndex: 26 },
            feedback: {
              en: 'Market stalls close early rather than trade real wool for copper slugs; prices triple in secret alleys as capital flees to Venice.',
              tr: 'Esnaf gerçek yünü bakır pula değişmektense kepenk indirir; gizli sokaklarda fiyatlar üçe katlanır ve sermaye Venedik’e kaçar.',
              az: 'Sənətkarlar real yunu mis pula dəyişməkdənsə dükanları bağlayır; gizli bazarlarda qiymətlər üçqat artır və kapital Venesiyaya qaçır.',
            },
            balanceSheetNote: {
              en: 'Coercive legal-tender edicts cannot override economic value—accelerating currency collapse and capital flight.',
              tr: 'Zorlayıcı yasal para fermanları ekonomik değeri bastıramaz; para çöküşünü ve sermaye kaçışını hızlandırır.',
              az: 'Məcburi fərmanlar iqtisadi dəyəri əvəz edə bilməz; pul çöküşünü və kapital qaçışını sürətləndirir.',
            },
            termsUsed: ['currency-substitution', 'hyperinflation'],
          },
          {
            id: 'med-q5a-c',
            label: 'C',
            title: {
              en: 'Collect royal taxes strictly in silver bullion or grain',
              tr: 'Kraliyet vergilerini yalnızca saf gümüş külçe veya tahıl olarak tahsil et',
              az: 'Kraliyyət vergilərini yalnız saf gümüş külçə və ya taxılla topla',
            },
            description: {
              en: 'Refuse clipped coins at tax gates, indexing sovereign revenues directly to real [[intrinsic-value|Intrinsic Value]] and physical grain stores.',
              tr: 'Vergi kapılarında kırpılmış sikkeleri reddet; devlet gelirlerini doğrudan [[intrinsic-value|İçsel Değerli]] gümüş ve tahıla endeksle.',
              az: 'Vergi qapılarında kəsilmiş sikkələri qəbul etmə; dövlət gəlirlərini birbaşa [[intrinsic-value|Daxili Dəyərli]] gümüş və taxıla bağla.',
            },
            effects: { liquidity: 10, profitability: 10, marketTrust: -5, risk: 5 },
            macroEffects: { coinPurityPct: 8, grainPriceIndex: -6 },
            feedback: {
              en: 'Real tax collections rebound sharply and hoarded silver re-enters royal coffers, though smaller merchants grumble over assay delays at city gates.',
              tr: 'Reel vergi tahsilatı hızla toparlanır ve saklanan gümüşler yeniden hazineye akar; ancak küçük tüccarlar kapılardaki tartım gecikmelerinden yakınır.',
              az: 'Real vergi yığımı sürətlə bərpa olunur və gizlədilmiş gümüş yenidən xəzinəyə axır; kiçik tacirlər isə yoxlama ləngimələrindən şikayətlənir.',
            },
            balanceSheetNote: {
              en: 'Indexes sovereign revenue against inflation erosion (Olivera-Tanzi effect defense) while gently restoring coin demand.',
              tr: 'Devlet gelirini enflasyon aşınmasına (Olivera-Tanzi etkisi) karşı korurken gümüş talebini kademeli güçlendirir.',
              az: 'Dövlət gəlirlərini inflyasiya aşınmasından qoruyur və gümüş sikkəyə tələbi tədricən bərpa edir.',
            },
            termsUsed: ['intrinsic-value', 'assay'],
          },
        ],
      },
      {
        id: 'med-y2-q5-baronial-smuggling',
        speakerId: 'vane',
        title: {
          en: 'Baronial Conspiracy & River Smuggling',
          tr: 'Baron Komplosu ve Nehir Kaçakçılığı',
          az: 'Baron Sui-Qəsdi və Çay Qaçaqmalçılığı',
        },
        situation: {
          en: 'Master Vane unrolls a river chart marked with red ink: “Your Year-1 squeeze angered the border barons—they’re diverting wool barges to rival coves in open [[tax-evasion|Tax Evasion]].” Unless you forge a [[customs-union|Customs Union]] or leverage [[comparative-advantage|Comparative Advantage]], royal river duties will dry up.',
          tr: 'Usta Vane kırmızı mürekkeple işaretli nehir haritasını açıyor: “1. Yıl politikanız sınır baronlarını kızdırdı—yün mavnalarını açık bir [[tax-evasion|Vergi Kaçakçılığıyla]] rakip koylara yönlendiriyorlar.” Bir [[customs-union|Gümrük Birliği]] veya [[comparative-advantage|Karşılaştırmalı Üstünlük]] hamlesi yapılmazsa nehir gelirleri kuruyacak.',
          az: 'Usta Veyn qırmızı mürəkkəblə işarələnmiş çay xəritəsini açır: “1-ci il siyasətiniz sərhəd baronlarını qəzəbləndirib—yun gəmilərini açıq [[tax-evasion|Vergidən Yayınma]] ilə rəqib limanlara yönəldirlər.” [[customs-union|Gömrük İttifaqı]] və ya [[comparative-advantage|Müqayisəli Üstünlük]] addımı atmasanız, rüsumlar quruyacaq.',
        },
        marketSignal: {
          en: 'RIVER CUSTOMS -34% · SMUGGLER COVES ACTIVE · BORDER BARONS DEFIANT',
          tr: 'NEHİR GÜMRÜĞÜ -%34 · KAÇAKÇI KOYLARI AKTİF · SINIR BARONLARI İTAATSİZ',
          az: 'ÇAY GÖMRÜYÜ -34% · QAÇAQMALÇI LİMANLARI AKTİV · BARONLAR İTAƏTSİZ',
        },
        keyTerms: ['customs-union', 'tax-evasion', 'comparative-advantage'],
        chartData: {
          type: 'line',
          title: {
            en: 'River Customs Collections (k Florins)',
            tr: 'Nehir Gümrük Tahsilatı (Bin Fl.)',
            az: 'Çay Gömrük Yığımı (Min Fl.)',
          },
          unit: 'k',
          points: [
            { label: 'Q1', value: 44 },
            { label: 'Q2', value: 41 },
            { label: 'Q3', value: 36 },
            { label: 'Q5', value: 27, highlight: true },
          ],
        },
        choices: [
          {
            id: 'med-q5b-a',
            label: 'A',
            title: {
              en: 'Negotiate a river-toll revenue-sharing pact with the barons',
              tr: 'Baronlarla nehir geçiş geliri paylaşım anlaşması yap',
              az: 'Baronlarla çay keçid rüsumlarının bölgüsü sazişi bağla',
            },
            description: {
              en: 'Establish a unified [[customs-union|Customs Union]] along the river, granting border lords 25% of collected duties in exchange for shutting down smuggling coves.',
              tr: 'Nehir boyunca ortak bir [[customs-union|Gümrük Birliği]] kur; kaçakçılığı bitirmeleri karşılığında sınır baronlarına tahsilattan %25 pay ver.',
              az: 'Çay boyu vahid [[customs-union|Gömrük İttifaqı]] qur; qaçaqmalçılığı dayandırmaları müqabilində baronlara yığımın 25%-ni ver.',
            },
            effects: { liquidity: 10, profitability: 5, marketTrust: 20, risk: -10 },
            feedback: {
              en: 'Barons dismantle illegal checkpoints overnight and align their guards with royal customs—restoring river trade and cementing aristocratic loyalty.',
              tr: 'Baronlar yasa dışı bariyerleri bir gecede kaldırıp muhafızlarını kraliyet gümrüğüne bağlar; nehir ticareti ve soylu sadakati hızla güçlenir.',
              az: 'Baronlar qeyri-qanuni postları bir gecədə ləğv edib mühafizəçilərini kral gömrüyünə tabe edir; ticarət və sədaqət güclənir.',
            },
            balanceSheetNote: {
              en: 'Classic fiscal federalism: sharing a slice of customs revenue turns adversarial elites into enforcers of the tax base.',
              tr: 'Klasik mali federalizm: gümrük gelirinden pay vermek muhalif elitleri vergi tabanının koruyucusuna dönüştürür.',
              az: 'Klassik fiskal federalizm: gömrük gəlirini bölüşmək rəqib elitanı vergi bazasının qoruyucusuna çevirir.',
            },
            termsUsed: ['customs-union', 'political-economy'],
          },
          {
            id: 'med-q5b-b',
            label: 'B',
            title: {
              en: 'Deploy royal galleys to blockade smuggler coves',
              tr: 'Kaçakçı koylarını ablukaya almak için kraliyet kadırgalarını gönder',
              az: 'Qaçaqmalçı körfəzlərini blokadaya almaq üçün kral qalerlərini göndər',
            },
            description: {
              en: 'Crack down on [[tax-evasion|Tax Evasion]] by force, seizing contraband barges and fining complicit river lords.',
              tr: '[[tax-evasion|Vergi Kaçakçılığını]] güç kullanarak bastır; kaçak mavnalara el koy ve işbirlikçi lordlara ağır ceza kes.',
              az: '[[tax-evasion|Vergidən Yayınmanı]] güclə yatır; qaçaq gəmiləri müsadirə et və əlbir lordları cərimələ.',
            },
            effects: { liquidity: -15, profitability: 5, marketTrust: -15, risk: 10 },
            macroEffects: { garrisonStrength: -6 },
            feedback: {
              en: 'Royal patrols capture several contraband wool barges, yet patrolling every bend drains gold and leaves border lords nursing bitter grudges.',
              tr: 'Kraliyet devriyeleri birkaç kaçak yün mavnasını yakalar ancak her kıvrımı korumak altın tüketir ve sınır lordlarının kinini büyütür.',
              az: 'Kral patrulları bir neçə qaçaq gəmini tutur, lakin hər körfəzi qorumaq xəzinəni yorur və sərhəd lordlarının qəzəbini artırır.',
            },
            balanceSheetNote: {
              en: 'High enforcement cost relative to recovered duties—illustrating why coercive collection often underperforms incentive alignment.',
              tr: 'Geri kazanılan gelire kıyasla yüksek denetim maliyeti; zorlayıcı tahsilatın teşvik uyumunun gerisinde kaldığını gösterir.',
              az: 'Bərpa olunan gəlirlə müqayisədə yüksək nəzarət xərci—məcburi yığımın təşviq mexanizmindən zəif olduğunu göstərir.',
            },
            termsUsed: ['tax-evasion'],
          },
          {
            id: 'med-q5b-c',
            label: 'C',
            title: {
              en: 'Lower transit tolls below rival rates to attract volume',
              tr: 'Ticaret hacmini çekmek için geçiş vergilerini rakiplerin altına indir',
              az: 'Ticarət həcmini cəlb etmək üçün keçid rüsumlarını rəqiblərdən aşağı sal',
            },
            description: {
              en: 'Use Laffer-curve economics and Valenwood’s [[comparative-advantage|Comparative Advantage]] in river logistics to make smuggling unprofitable.',
              tr: 'Laffer eğrisi mantığı ve Valenwood’un nehir lojistiğindeki [[comparative-advantage|Karşılaştırmalı Üstünlüğüyle]] kaçakçılığı kârsız hale getir.',
              az: 'Laffer əyrisi məntiqi və Valenvudun çay logistikasındakı [[comparative-advantage|Müqayisəli Üstünlüyü]] ilə qaçaqmalçılığı sərfəsiz et.',
            },
            effects: { liquidity: 5, profitability: 10, marketTrust: 5, risk: -5 },
            feedback: {
              en: 'Captains gladly pay low official tolls for safe royal escorts rather than risk rocky smuggler coves—total customs volume rebounds cleanly.',
              tr: 'Kaptanlar kayalık kaçak koylarda risk almak yerine güvenli kraliyet eskortu için düşük resmi harcı memnuniyetle öder; toplam hacim toparlanır.',
              az: 'Kapitanlar təhlükəli qaçaq körfəzlərdə risk etməkdənsə təhlükəsiz kral mühafizəsi üçün aşağı rəsmi rüsum ödəməyi seçir; ticarət canlanır.',
            },
            balanceSheetNote: {
              en: 'Laffer Curve win: lower unit tax rate expands legal volume enough to raise net sovereign collections.',
              tr: 'Laffer Eğrisi kazancı: daha düşük birim vergi oranı yasal hacmi büyüterek net tahsilatı artırır.',
              az: 'Laffer Əyrisi qazancı: daha aşağı tarif qanuni ticarət həcmini artıraraq xalis xəzinə gəlirini yüksəldir.',
            },
            termsUsed: ['laffer-curve', 'comparative-advantage'],
          },
        ],
      },
    ],
  },

  {
    quarterNumber: 6,
    year: 2,
    quarterOfYear: 2,
    label: 'Y2 • Q6',
    theme: {
      en: 'The Plague Quarantine & Labor Shortage',
      tr: 'Veba Karantinası ve İşgücü Kıtlığı',
      az: 'Vəba Karantini və İşçi Çatışmazlığı',
    },
    macroBaseline: {
      grainPriceIndex: 148,
      garrisonStrength: 58,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'med-y2-q6-plague-quarantine',
        speakerId: 'clara',
        title: {
          en: 'The Plague Quarantine & Labor Shortage',
          tr: 'Veba Karantinası ve İşgücü Kıtlığı',
          az: 'Vəba Karantini və İşçi Çatışmazlığı',
        },
        situation: {
          en: 'Bellmen walk the harbor fog as a coastal fever forces forty-day port quarantines. Archivist Clara covers her mouth with a vinegar cloth: “Trade has frozen—this [[supply-side-shock|Supply-Side Shock]] killed a fifth of our dockworkers, and surviving masons demand triple wages.” A raging [[wage-price-spiral|Wage-Price Spiral]] looms unless you decide on [[public-health-expenditure|Public Health Expenditure]].',
          tr: 'Liman sisinde çan sesleri yankılanırken kıyı humması kırk günlük karantina başlatıyor. Arşivci Clara sirkeli mendiliyle konuşuyor: “Ticaret dondu—bu [[supply-side-shock|Arz Yönlü Şok]] liman işçilerinin beşte birini aldı, sağ kalan ustalar üç kat ücret istiyor.” [[public-health-expenditure|Kamu Sağlığı Harcaması]] yapılmazsa [[wage-price-spiral|Ücret-Fiyat Sarmalı]] kapıda.',
          az: 'Liman dumanında zəng səsləri eşidilir—sahil qızdırması qırx günlük karantinə səbəb olub. Arxivçi Klara həyəcanla bildirir: “Ticarət donub—bu [[supply-side-shock|Təklif Yönlü Şok]] liman işçilərinin beşdə birini aparıb, sağ qalan ustalar üçqat əməkhaqqı tələb edir.” [[public-health-expenditure|İctimai Səhiyyə Xərcləri]] olmadan [[wage-price-spiral|Əməkhaqqı-Qiymət Spiralı]] qaçılmazdır.',
        },
        marketSignal: {
          en: 'PORT QUARANTINE 40 DAYS · ARTISAN WAGES +185% · WORKSHOPS IDLE',
          tr: 'LİMAN KARANTİNASI 40 GÜN · ZANAATKÂR ÜCRETİ +%185 · ATÖLYELER KAPALI',
          az: 'LİMAN KARANTİNİ 40 GÜN · SƏNƏTKAR MAAŞI +185% · EMALATXANALAR DAYANIB',
        },
        keyTerms: ['supply-side-shock', 'wage-price-spiral', 'public-health-expenditure'],
        chartData: {
          type: 'line',
          title: {
            en: 'Artisan Daily Wage Index (Silver Pence)',
            tr: 'Zanaatkâr Günlük Ücret Endeksi (Gümüş)',
            az: 'Sənətkar Gündəlik Əməkhaqqı (Gümüş)',
          },
          unit: 'd',
          points: [
            { label: 'Pre', value: 12 },
            { label: 'M1', value: 18 },
            { label: 'M2', value: 27 },
            { label: 'NOW', value: 34, highlight: true },
          ],
        },
        choices: [
          {
            id: 'med-q6-a',
            label: 'A',
            title: {
              en: 'Fund quarantine hospitals and grain relief for port workers',
              tr: 'Karantina hastanelerini ve liman işçileri için tahıl yardımını finanse et',
              az: 'Karantin xəstəxanalarını və liman işçiləri üçün taxıl yardımını maliyyələşdir',
            },
            description: {
              en: 'Deploy substantial [[public-health-expenditure|Public Health Expenditure]] to isolate the fever swiftly, protect surviving human capital, and keep port families fed.',
              tr: 'Salgını hızla söndürmek, hayatta kalan beşeri sermayeyi korumak ve liman ailelerini doyurmak için güçlü [[public-health-expenditure|Kamu Sağlığı Harcaması]] yap.',
              az: 'Epidemiyanı tez söndürmək, insan kapitalını qorumaq və liman ailələrini dəstəkləmək üçün güclü [[public-health-expenditure|İctimai Səhiyyə Xərcləri]] ayır.',
            },
            effects: { liquidity: -20, profitability: -5, marketTrust: 10, risk: -20 },
            macroEffects: { grainPriceIndex: -10, garrisonStrength: 6 },
            feedback: {
              en: 'Clean lazarettos contain the outbreak in six weeks instead of six months; citizens praise the Crown’s stewardship, though royal gold reserves dip sharply.',
              tr: 'Düzenli karantina hastaneleri salgını altı ay yerine altı haftada durdurur; halk yönetime şükran duyar ancak hazine altını belirgin biçimde azalır.',
              az: 'Təmiz karantin xəstəxanaları epidemiyanı altı ay əvəzinə altı həftəyə dayandırır; xalq razı qalır, lakin xəzinə qızılı azalır.',
            },
            balanceSheetNote: {
              en: 'High upfront fiscal outlay protects long-term labor supply and prevents social collapse.',
              tr: 'Yüksek başlangıç mali harcaması, uzun vadeli işgücü arzını korur ve toplumsal çöküşü engeller.',
              az: 'Yüksək ilkin büdcə xərci uzunmüddətli işçi qüvvəsini qoruyur və sosial çöküşün qarşısını alır.',
            },
            termsUsed: ['public-health-expenditure', 'supply-side-shock'],
          },
          {
            id: 'med-q6-b',
            label: 'B',
            title: {
              en: 'Enforce medieval labor statutes freezing wages by decree',
              tr: 'Salgın öncesi ücretleri yasa ile donduran zorunlu emek fermanı çıkar',
              az: 'Vəbadan əvvəlki maaşları qanunla donduran məcburi əmək fərmanı ver',
            },
            description: {
              en: 'Like England’s 1351 Statute of Labourers, ban wage hikes by royal law to please landowners and halt the [[wage-price-spiral|Wage-Price Spiral]] cheaply.',
              tr: '1351 İngiliz Emek Yasası gibi ücret artışlarını fermanla yasakla; toprak sahiplerini memnun et ve [[wage-price-spiral|Ücret-Fiyat Sarmalını]] ucuza bastırmaya çalış.',
              az: '1351-ci il Əmək Qanunu kimi əməkhaqqı artımını qadağan et; torpaq sahiblərini razı sal və [[wage-price-spiral|Əməkhaqqı-Qiymət Spiralını]] zorla dayandır.',
            },
            effects: { liquidity: 5, profitability: -5, marketTrust: 10, risk: 25 },
            macroEffects: { grainPriceIndex: 14 },
            feedback: {
              en: 'Noble estate owners applaud, but desperate artisans flee to rival duchies or strike openly—igniting fierce peasant fury across the countryside.',
              tr: 'Toprak sahibi soylular alkışlar ancak zanaatkârlar rakip dükalıklara kaçar veya iş bırakır; kırsalda şiddetli köylü öfkesi patlak verir.',
              az: 'Zadəganlar alqışlayır, lakin sənətkarlar rəqib hersoqluqlara qaçır və ya tətil edir; kəndlərdə kəskin üsyan əhvalı alovlanır.',
            },
            balanceSheetNote: {
              en: 'Wage controls cannot abolish true labor scarcity—triggering labor flight, deadweight loss, and revolt risk.',
              tr: 'Ücret yasakları gerçek işgücü kıtlığını gideremez; emek göçünü, dara kaybını ve isyan riskini tırmandırır.',
              az: 'Əməkhaqqı qadağası real işçi qıtlığını aradan qaldırmır; əmək axınına və yüksək üsyan riskinə yol açır.',
            },
            termsUsed: ['wage-price-spiral', 'deadweight-loss'],
          },
          {
            id: 'med-q6-c',
            label: 'C',
            title: {
              en: 'Grant tax holidays to surviving workshops to restart output',
              tr: 'Üretimi canlandırmak için ayakta kalan atölyelere vergi tatili tanı',
              az: 'İstehsalı bərpa etmək üçün sağ qalan emalatxanalara vergi tətili ver',
            },
            description: {
              en: 'Cut excise levies for two quarters so workshops can invest in labor-saving looms and offset the [[supply-side-shock|Supply-Side Shock]] through higher productivity.',
              tr: 'Atölyelerin işgücü tasarrufu sağlayan yeni tezgâhlara yatırım yapabilmesi ve [[supply-side-shock|Arz Şokunu]] verimlilikle aşması için iki çeyrek vergi indirimi tanı.',
              az: 'Emalatxanaların məhsuldar dəzgahlara sərmayə qoyması və [[supply-side-shock|Təklif Şokunu]] aşması üçün iki rüb vergi güzəşti tətbiq et.',
            },
            effects: { liquidity: -10, profitability: 15, marketTrust: 5, risk: -10 },
            macroEffects: { grainPriceIndex: -6 },
            feedback: {
              en: 'Master weavers adopt water-powered fulling mills to replace scarce labor, turning a deadly labor shock into a surprising productivity leap.',
              tr: 'Dokuma ustaları kıt emeğin yerine su gücüyle çalışan yeni tezgâhlar kurar; ağır işgücü şoku beklenmedik bir verimlilik sıçramasına dönüşür.',
              az: 'Toxucu ustaları azalan işçi qüvvəsini su gücü ilə işləyən dəzgahlarla əvəz edir; ağır böhran gözlənilməz məhsuldarlıq sıçrayışına çevrilir.',
            },
            balanceSheetNote: {
              en: 'Supply-side fiscal stimulus boosts capital deepening and export competitiveness at modest short-term revenue cost.',
              tr: 'Arz yönlü mali teşvik, makul kısa vadeli gelir maliyetiyle sermaye derinleşmesini ve ihracat gücünü artırır.',
              az: 'Təklif yönlü fiskal təşviq mülayim xərclə kapital dərinləşməsini və ixrac rəqabətini gücləndirir.',
            },
            termsUsed: ['supply-side-shock', 'labor-productivity'],
          },
        ],
      },
    ],
  },

  {
    quarterNumber: 7,
    year: 2,
    quarterOfYear: 3,
    label: 'Y2 • Q7',
    theme: {
      en: 'Foreign Banker Debt Restructuring',
      tr: 'Yabancı Bankerlerle Borç Yapılandırması',
      az: 'Xarici Bankirlərlə Borc Restrukturizasiyası',
    },
    macroBaseline: {
      crownDebtFlorins: 165,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'med-y2-q7-iron-bank-debt',
        speakerId: 'cassian',
        title: {
          en: 'Foreign Banker Debt Restructuring',
          tr: 'Yabancı Bankerlerle Borç Yapılandırması',
          az: 'Xarici Bankirlərlə Borc Restrukturizasiyası',
        },
        situation: {
          en: 'Silk-robed envoys from the Iron Bank of Florence unseal maturing [[sovereign-bond|Sovereign Bond]] deeds in the throne room. Duke Cassian pales: “They warn that if we miss this balloon payment, Florence will finance Oakhaven’s army instead!” Preserving [[creditworthiness|Creditworthiness]] demands either painful cash repayment or skillful [[debt-restructuring|Debt Restructuring]].',
          tr: 'Floransa Demir Bankasının ipek cübbeli elçileri taht salonunda vadesi dolan [[sovereign-bond|Devlet Tahvillerini]] açıyor. Dük Cassian’ın benzi atıyor: “Bu ödemeyi aksatırsak Floransa’nın Oakhaven ordusunu finanse edeceğini söylüyorlar!” [[creditworthiness|Kredi İtibarını]] korumak için nakit ödeme ya da ustaca bir [[debt-restructuring|Borç Yapılandırması]] şart.',
          az: 'Florensiya Dəmir Bankının ipək geyimli elçiləri taxt zalında vaxtı çatan [[sovereign-bond|Suveren İstiqrazları]] açır. Hersoq Kassianın rəngi qaçır: “Bu ödənişi gecikdirsək, Florensiya Oakhaven ordusunu maliyyələşdirəcəyini bildirir!” [[creditworthiness|Kredit Etibarlılığını]] qorumaq üçün ödəniş və ya ustaca [[debt-restructuring|Borc Restrukturizasiyası]] lazımdır.',
        },
        marketSignal: {
          en: 'FLORENCE WAR BONDS MATURING · DEFAULT THREAT · RIVAL DUCHY WATCHING',
          tr: 'FLORANSA SAVAŞ TAHVİLLERİ VADESİ GELDİ · TEMERRÜT TEHDİDİ',
          az: 'FLORENSİYA MÜHARİBƏ İSTİQRAZLARI BİTİR · DEFOLT TƏHLÜKƏSİ',
        },
        keyTerms: ['debt-restructuring', 'creditworthiness', 'sovereign-bond'],
        flagConsequences: [
          {
            id: 'med-q7-venetian-interest-bite',
            requiredFlag: 'foreign_bank_debt',
            tone: 'warning',
            title: {
              en: 'Consequence: 22% Venetian Mortgage Interest Due',
              tr: 'Sonuç: %22 Venedik İpotek Faizi Ödemesi',
              az: 'Nəticə: 22%-lik Venesiya Girov Faizi Ödənişi',
            },
            description: {
              en: 'Compounding 22% interest from your Q1 Venetian land mortgage drains extra silver right as Florentine envoys arrive.',
              tr: 'Q1’deki %22 faizli Venedik arazi ipoteğinin biriken faizi tam Floransa elçileri geldiğinde ek gümüş eritiyor.',
              az: 'Q1-dəki 22%-lik Venesiya torpaq girovunun yığılmış faizi tam Florensiya elçiləri gələndə əlavə gümüş aparır.',
            },
            effects: { liquidity: -10, profitability: 0, marketTrust: 0, risk: 5 },
            macroEffects: { crownDebtFlorins: 20 },
          },
        ],
        choices: [
          {
            id: 'med-q7-a',
            label: 'A',
            title: {
              en: 'Repay principal on time by liquidating royal silver plate',
              tr: 'Saray gümüşlerini eritip anaparayı tam vaxtında öde',
              az: 'Saray gümüşlərini satıb əsas borcu tam vaxtında ödə',
            },
            description: {
              en: 'Melt palace ceremonial silver and pay Florence in full—forging an ironclad reputation for [[creditworthiness|Creditworthiness]] across European banking houses.',
              tr: 'Saray tören gümüşlerini eritip Floransa’ya eksiksiz ödeme yap; Avrupa bankaları nezdinde sarsılmaz [[creditworthiness|Kredi İtibarı]] kazan.',
              az: 'Saray gümüşlərini əridib Florensiyaya tam ödəniş et; Avropa bank evləri qarşısında sarsılmaz [[creditworthiness|Kredit Etibarlılığı]] qazan.',
            },
            effects: { liquidity: -25, profitability: 10, marketTrust: 15, risk: 0 },
            macroEffects: { crownDebtFlorins: -60 },
            feedback: {
              en: 'Florentine bankers bow deeply and slash Valenwood’s future borrowing spreads—though the royal vaults echo nearly hollow.',
              tr: 'Floransalı bankerler saygıyla eğilir ve Valenwood’un gelecekteki borçlanma faizini sertçe düşürür; ancak kraliyet kasası neredeyse boşalır.',
              az: 'Florensiya bankirləri hörmətlə baş əyir və Valenvudun gələcək faiz spredini endirir; lakin xəzinə demək olar boşalır.',
            },
            balanceSheetNote: {
              en: 'Heavy liquidity sacrifice achieves dramatic sovereign deleveraging and prime credit standing.',
              tr: 'Ağır likidite fedakârlığıyla güçlü borç azaltımı ve birinci sınıf devlet kredi itibarı sağlanır.',
              az: 'Ağır likvidlik fədakarlığı ilə güclü borc azaldılması və birinci dərəcəli kredit nüfuzu qazanılır.',
            },
            termsUsed: ['creditworthiness', 'sovereign-bond'],
          },
          {
            id: 'med-q7-b',
            label: 'B',
            title: {
              en: 'Convert war debt into perpetual salt-mine annuities',
              tr: 'Kısa vadeli borcu tuz madeni gelirine dayalı sürekli tahvillere çevir',
              az: 'Qısamüddətli borcu duz mədəni gəlirinə söykənən daimi annuitetə çevir',
            },
            description: {
              en: 'Execute a modern-style [[debt-restructuring|Debt Restructuring]]: swap maturing principal for lower-coupon perpetual [[sovereign-bond|Sovereign Bonds]] backed by royal salt revenues.',
              tr: 'Modern tarzda [[debt-restructuring|Borç Yapılandırması]] yap: vadesi gelen anaparayı kraliyet tuz madeni gelirine dayalı düşük kuponlu sürekli tahvillere çevir.',
              az: 'Müasir üslubda [[debt-restructuring|Borc Restrukturizasiyası]] apar: borcu kraliyyət duz mədəni gəliri ilə təmin edilən daimi istiqrazlara çevir.',
            },
            effects: { liquidity: 5, profitability: 5, marketTrust: 10, risk: -5 },
            macroEffects: { crownDebtFlorins: -20 },
            feedback: {
              en: 'Florentine envoys eagerly accept tradable salt-backed annuities—relieving immediate cash pressure while turning foreign creditors into stakeholders in Valenwood’s peace.',
              tr: 'Floransa elçileri tuz gelirine dayalı alınıp satılabilir sürekli tahvilleri memnuniyetle kabul eder; nakit baskısı diner ve alacaklılar barışa ortak olur.',
              az: 'Florensiya elçiləri duz gəlirinə əsaslanan daimi annuitetləri məmnuniyyətlə qəbul edir; nağd təzyiq azalır və kreditorlar sülhdə maraqlı tərəfə çevrilir.',
            },
            balanceSheetNote: {
              en: 'Masterstroke of sovereign liability management: eliminates rollover cliff while preserving full creditworthiness.',
              tr: 'Devlet borç yönetiminde ustalık hamlesi: vade uçurumunu ortadan kaldırıp tam kredi itibarını korur.',
              az: 'Suveren borc idarəetməsində ustalıq addımı: vaxt uçurumunu aradan qaldırır və tam kredit etibarlılığını saxlayır.',
            },
            termsUsed: ['debt-restructuring', 'sovereign-bond', 'creditworthiness'],
            addFlags: ['salt_annuities'],
          },
          {
            id: 'med-q7-c',
            label: 'C',
            title: {
              en: 'Repudiate foreign usury debt unilaterally',
              tr: 'Yabancı tefeci borçlarını tek taraflı reddet (moratoryum ilan et)',
              az: 'Xarici sələmçi borclarından birtərəfli qaydada imtina et',
            },
            description: {
              en: 'Declare Florentine interest rates sinful usury and refuse repayment—preserving silver today at the cost of outright [[sovereign-default|Sovereign Default]].',
              tr: 'Floransa faizlerini tefecilik ilan edip ödemeyi reddet; bugün gümüşü kasada tut ama açık [[sovereign-default|Devlet Temerrüdünü]] göze al.',
              az: 'Florensiya faizlərini sələmçilik elan edib ödənişdən imtina et; bu gün gümüşü saxla, amma açıq [[sovereign-default|Suveren Defoltu]] gözə al.',
            },
            effects: { liquidity: 20, profitability: -15, marketTrust: -20, risk: 20 },
            macroEffects: { crownDebtFlorins: -90 },
            feedback: {
              en: 'The vault keeps its silver, but Florence freezes Valenwood merchant letters of credit across Europe—and opens a war credit line to Oakhaven.',
              tr: 'Gümüş kasada kalır ancak Floransa tüm Avrupa’da Valenwood tüccarlarının kredi mektuplarını dondurur ve Oakhaven’a savaş kredisi açar.',
              az: 'Gümüş xəzinədə qalır, lakin Florensiya bütün Avropada Valenvud tacirlərinin akkreditivlərini dondurur və Oakhavenə müharibə krediti açır.',
            },
            balanceSheetNote: {
              en: 'Sovereign repudiation wipes paper debt but destroys external trade finance and invites geopolitical retaliation.',
              tr: 'Tek taraflı borç reddi kâğıt borcu siler ama dış ticaret finansmanını yok edip jeopolitik misillemeyi davet eder.',
              az: 'Birtərəfli imtina kağız borcu silir, lakin xarici ticarət maliyyələşməsini məhv edir və geosiyasi təhlükə yaradır.',
            },
            termsUsed: ['sovereign-default', 'creditworthiness'],
          },
        ],
      },
    ],
  },

  {
    quarterNumber: 8,
    year: 2,
    quarterOfYear: 4,
    label: 'Y2 • Q8',
    theme: {
      en: 'The Rival Duchy Embargo',
      tr: 'Rakip Dükalık Ambargosu',
      az: 'Rəqib Hersoqluğun Embarqosu',
    },
    macroBaseline: {
      grainPriceIndex: 132,
      garrisonStrength: 60,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'med-y2-q8-oakhaven-embargo',
        speakerId: 'vane',
        title: {
          en: 'The Rival Duchy Embargo',
          tr: 'Rakip Dükalık Ambargosu',
          az: 'Rəqib Hersoqluğun Embarqosu',
        },
        situation: {
          en: 'Master Vane bursts into the council chamber waving a wax-sealed proclamation from neighboring Oakhaven: “They’ve banned our fine wool exports and are dumping cheap iron into our markets—classic [[beggar-thy-neighbor|Beggar-Thy-Neighbor Policy]]!” A widening [[trade-deficit|Trade Deficit]] drains silver southward as guilds clamor for a [[retaliatory-tariff|Retaliatory Tariff]].',
          tr: 'Usta Vane komşu Oakhaven’ın balmumu mühürlü fermanını sallayarak salona dalıyor: “Kaliteli yün ihracatımızı yasaklayıp pazarımıza ucuz demir yığıyorlar—tam bir [[beggar-thy-neighbor|Komşuyu Yoksullaştırma Politikası]]!” Büyüyen [[trade-deficit|Dış Ticaret Açığı]] gümüşümüzü güneye akıtırken loncalar [[retaliatory-tariff|Misilleme Gümrük Vergisi]] istiyor.',
          az: 'Usta Veyn qonşu Oakhavenin möhürlü fərmanını yelləyərək zala daxil olur: “Keyfiyyətli yun ixracımızı qadağan edib bazarımıza ucuz dəmir tökürlər—klassik [[beggar-thy-neighbor|Qonşunu Yoxsullaşdırma Siyasəti]]!” Genişlənən [[trade-deficit|Ticarət Kəsiri]] gümüşü ölkədən çıxarır, gildiyalar isə [[retaliatory-tariff|Cavab Gömrük Tarifi]] tələb edir.',
        },
        marketSignal: {
          en: 'OAKHAVEN WOOL BAN · CHEAP IRON DUMPING · BULLION OUTFLOW RISING',
          tr: 'OAKHAVEN YÜN YASAĞI · UCUZ DEMİR DAMPİNGİ · GÜMÜŞ ÇIKIŞI ARTIYOR',
          az: 'OAKHAVEN YUN QADAĞASI · UCUZ DƏMİR DAMPİNQİ · GÜMÜŞ AXINI ARTIR',
        },
        keyTerms: ['beggar-thy-neighbor', 'trade-deficit', 'retaliatory-tariff'],
        chartData: {
          type: 'bar',
          title: {
            en: 'Valenwood Bilateral Trade Balance (k Fl.)',
            tr: 'Valenwood İkili Ticaret Dengesi (Bin Fl.)',
            az: 'Valenvud İkitərəfli Ticarət Balansı (Min Fl.)',
          },
          unit: 'k',
          points: [
            { label: { en: 'Wool Exports', tr: 'Yün İhr.', az: 'Yun İxr.' }, value: 22 },
            { label: { en: 'Iron Imports', tr: 'Demir İth.', az: 'Dəmir İdx.' }, value: 49, highlight: true },
            { label: { en: 'Net Bullion', tr: 'Net Gümüş', az: 'Xalis Gümüş' }, value: 12 },
          ],
        },
        choices: [
          {
            id: 'med-q8-a',
            label: 'A',
            title: {
              en: 'Impose symmetric retaliatory tariffs on Oakhaven goods',
              tr: 'Oakhaven mallarına simetrik misilleme gümrük vergisi koy',
              az: 'Oakhaven mallarına simmetrik cavab gömrük rüsumu tətbiq et',
            },
            description: {
              en: 'Slap a 40% [[retaliatory-tariff|Retaliatory Tariff]] on Oakhaven iron and timber—raising border cash and satisfying angry guilds while escalating trade hostilities.',
              tr: 'Oakhaven demir ve kerestesine %40 [[retaliatory-tariff|Misilleme Gümrük Vergisi]] koy; sınır geliri toplayıp loncaları memnun et ama ticaret savaşını büyüt.',
              az: 'Oakhaven dəmir və taxtasına 40% [[retaliatory-tariff|Cavab Gömrük Tarifi]] qoy; sərhəd gəliri topla və gildiyaları razı sal, amma ticarət müharibəsini böyüt.',
            },
            effects: { liquidity: 10, profitability: -5, marketTrust: 10, risk: 5 },
            feedback: {
              en: 'Customs gates collect swift duties and blacksmiths cheer, yet rising tool prices slow farm output and harden Oakhaven’s war hawks.',
              tr: 'Gümrük kapıları hızlı gelir toplar ve demirciler sevinir; ancak pahalanan tarım aletleri verimi düşürür ve Oakhaven’daki savaş yanlılarını sertleştirir.',
              az: 'Gömrük qapıları sürətli gəlir toplayır və dəmirçilər sevinir; lakin bahalaşan alətlər kənd təsərrüfatını ləngidir və Oakhavendə müharibə tərəfdarlarını gücləndirir.',
            },
            balanceSheetNote: {
              en: 'Tariff revenue helps short-term coffers but shrinks mutual trade volume and raises border tensions.',
              tr: 'Gümrük geliri kısa vadede kasayı besler ancak karşılıklı ticareti daraltır ve sınır gerilimini artırır.',
              az: 'Tarif gəliri qısamüddətli xəzinəni dəstəkləsə də, qarşılıqlı ticarəti daraldır və sərhəd gərginliyini yüksəldir.',
            },
            termsUsed: ['retaliatory-tariff', 'beggar-thy-neighbor'],
          },
          {
            id: 'med-q8-b',
            label: 'B',
            title: {
              en: 'Negotiate a bilateral specialization & free-trade treaty',
              tr: 'Kaliteli yünde uzmanlaşan ikili serbest ticaret anlaşması imzala',
              az: 'Keyfiyyətli yunda ixtisaslaşan ikitərəfli azad ticarət müqaviləsi bağla',
            },
            description: {
              en: 'Offer low iron duties in exchange for lifting the wool embargo—unlocking Ricardian [[comparative-advantage|Comparative Advantage]] to erase the [[trade-deficit|Trade Deficit]].',
              tr: 'Yün ambargosunun kalkması karşılığında düşük demir tarifesi öner; Ricardo’nun [[comparative-advantage|Karşılaştırmalı Üstünlüğüyle]] [[trade-deficit|Dış Ticaret Açığını]] kapat.',
              az: 'Yun embarqosunun qaldırılması müqabilində aşağı dəmir rüsumu təklif et; [[comparative-advantage|Müqayisəli Üstünlüklə]] [[trade-deficit|Ticarət Kəsirini]] bağla.',
            },
            effects: { liquidity: 5, profitability: 20, marketTrust: -5, risk: -10 },
            feedback: {
              en: 'Cheap Oakhaven iron equips your farmers while high-margin Valenwood wool floods northern fairs—reversing the bullion drain cleanly.',
              tr: 'Ucuz Oakhaven demiri çiftçilerinizi donatırken yüksek marjlı Valenwood yünü kuzey pazarlarına akar; gümüş çıkışı tersine döner.',
              az: 'Ucuz Oakhaven dəmiri fermerlərinizi təchiz edir, yüksək marjalı Valenvud yunu isə şimal bazarlarına axır; gümüş itkisi dayanır.',
            },
            balanceSheetNote: {
              en: 'Positive-sum specialization lifts trade surplus and cools war fervor, despite mild grumbling from local iron guilds.',
              tr: 'Pozitif toplamlı uzmanlaşma, yerli demir loncalarının sızlanmasına karşın ticaret fazlasını büyütür ve savaş ateşini düşürür.',
              az: 'Müsbət cəmli ixtisaslaşma yerli dəmir gildiyalarının narazılığına baxmayaraq ticarət profisitini artırır və müharibə riskini azaldır.',
            },
            termsUsed: ['comparative-advantage', 'trade-deficit'],
          },
          {
            id: 'med-q8-c',
            label: 'C',
            title: {
              en: 'Subsidize domestic arms and toolsmiths directly',
              tr: 'Yerli silah ve alet ustalarını doğrudan sübvanse et',
              az: 'Yerli silah və alət ustalarını birbaşa subsidiyalaşdır',
            },
            description: {
              en: 'Use treasury gold to modernize Valenwood’s forges without starting a tariff war—strengthening industrial self-reliance and garrison readiness.',
              tr: 'Tarife savaşı başlatmadan Valenwood demirhanelerini modernize etmek için hazine desteği ver; sanayi ve garnizon gücünü büyüt.',
              az: 'Tarif müharibəsi açmadan Valenvud dəmirxanalarını modernləşdirmək üçün xəzinə dəstəyi ayır; sənaye və qarnizon gücünü artır.',
            },
            effects: { liquidity: -15, profitability: 5, marketTrust: 10, risk: -5 },
            macroEffects: { garrisonStrength: 10 },
            feedback: {
              en: 'Domestic toolmakers match Oakhaven’s steel quality and stock the northern fortress armory—earning guild respect at a steep gold outlay.',
              tr: 'Yerli ustalar Oakhaven çeliğinin kalitesini yakalayıp kuzey kalesi cephaneliğini doldurur; yüksek altın harcamasıyla lonca güveni kazanılır.',
              az: 'Yerli ustalar Oakhaven poladının keyfiyyətinə çatır və şimal qalasının cəbbəxanasını doldurur; yüksək xərc bahasına etimad qazanılır.',
            },
            balanceSheetNote: {
              en: 'Targeted industrial subsidy avoids consumer price spikes from tariffs while fortifying military readiness ahead of Year 3.',
              tr: 'Hedefli sanayi sübvansiyonu tarife kaynaklı fiyat artışından kaçınırken 3. Yıl öncesi savunma hazırlığını güçlendirir.',
              az: 'Ünvanlı sənaye subsidiyası tarif bahalaşmasından yayınaraq 3-cü il öncəsi müdafiə hazırlığını gücləndirir.',
            },
            termsUsed: ['mercantilism', 'tariff-protection'],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // YEAR 3 (Q9 – Q12): SIEGE ECONOMY, INSTITUTIONAL REFORM & LEGACY
  // ==========================================================================
  {
    quarterNumber: 9,
    year: 3,
    quarterOfYear: 1,
    label: 'Y3 • Q9',
    theme: {
      en: 'The Northern Siege & War Economy',
      tr: 'Kuzey Kuşatması ve Savaş Ekonomisi',
      az: 'Şimal Mühasirəsi və Müharibə İqtisadiyyatı',
    },
    macroBaseline: {
      grainPriceIndex: 155,
      garrisonStrength: 55,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'med-y3-q9-northern-siege',
        speakerId: 'thorne',
        title: {
          en: 'The Northern Siege & War Economy',
          tr: 'Kuzey Kuşatması ve Savaş Ekonomisi',
          az: 'Şimal Mühasirəsi və Müharibə İqtisadiyyatı',
        },
        situation: {
          en: 'Smoke rises along the northern ridge as Captain Thorne bursts in covered in road dust: “Oakhaven’s trebuchets have encircled Frostgate Fortress! We need total [[war-economy|War Economy]] mobilization before the walls crack.” Balancing military [[resource-allocation|Resource Allocation]] without triggering devastating civilian [[crowding-out|Crowding Out]] is your ultimate test.',
          tr: 'Kuzey sırtlarından dumanlar yükselirken Yüzbaşı Thorne yol tozu içinde içeri dalıyor: “Oakhaven mancınıkları Buzkapı Kalesini kuşattı! Surlar çatlamadan tam [[war-economy|Savaş Ekonomisi]] seferberliği şart.” Sivil ekonomide ağır [[crowding-out|Dışlama Etkisi]] yaratmadan [[resource-allocation|Kaynak Tahsisi]] yapmak en zor sınavınız.',
          az: 'Şimal dağlarından tüstü qalxarkən Kapitan Torn yol tozu içində zala daxil olur: “Oakhaven mancanaqları Buzqapı Qalasını mühasirəyə alıb! Divarlar dağılmadan tam [[war-economy|Müharibə İqtisadiyyatı]] səfərbərliyi lazımdır.” Mülki sektorda ağır [[crowding-out|Sıxışdırma]] yaratmadan [[resource-allocation|Resurs Bölgüsü]] aparmaq ən çətin imtahanınızdır.',
        },
        marketSignal: {
          en: 'FROSTGATE UNDER SIEGE · GARRISON RATIONS 30 DAYS · MOBILIZATION ORDER',
          tr: 'BUZKAPI KUŞATMA ALTINDA · GARNİZON ERZAKI 30 GÜN · SEFERBERLİK EMRİ',
          az: 'BUZQAPI MÜHASİRƏDƏ · QARNİZON ƏRZAĞI 30 GÜN · SƏFƏRBƏRLİK ƏMRİ',
        },
        keyTerms: ['war-economy', 'crowding-out', 'resource-allocation'],
        chartData: {
          type: 'bar',
          title: {
            en: 'War Mobilization Resource Allocation (%)',
            tr: 'Savaş Seferberliği Kaynak Dağılımı (%)',
            az: 'Müharibə Səfərbərliyi Resurs Bölgüsü (%)',
          },
          unit: '%',
          points: [
            { label: { en: 'Defense', tr: 'Savunma', az: 'Müdafiə' }, value: 58, highlight: true },
            { label: { en: 'Food/Civil', tr: 'Gıda/Sivil', az: 'Ərzaq/Mülki' }, value: 29 },
            { label: { en: 'Trade', tr: 'Ticaret', az: 'Ticarət' }, value: 13 },
          ],
        },
        choices: [
          {
            id: 'med-q9-a',
            label: 'A',
            title: {
              en: 'Issue voluntary Patriotic War Bonds to merchants and clergy',
              tr: 'Varlıklı tüccar ve ruhban sınıfına gönüllü Vatansever Savaş Tahvili çıkar',
              az: 'Varlı tacirlərə və ruhanilərə könüllü Vətənpərvər Müharibə İstiqrazları burax',
            },
            description: {
              en: 'Mobilize idle private savings through fair-yield [[sovereign-bond|Sovereign Bonds]]—financing the [[war-economy|War Economy]] cleanly without seizing farms or crushing workshops.',
              tr: 'Atıl özel tasarrufları adil getirili [[sovereign-bond|Devlet Tahvilleriyle]] harekete geçir; çiftliklere el koymadan [[war-economy|Savaş Ekonomisini]] finanse et.',
              az: 'Boş özəl əmanətləri ədalətli gəlirli [[sovereign-bond|Suveren İstiqrazlarla]] cəlb et; təsərrüfatları müsadirə etmədən [[war-economy|Müharibə İqtisadiyyatını]] maliyyələşdir.',
            },
            effects: { liquidity: 20, profitability: 5, marketTrust: 10, risk: -5 },
            macroEffects: { crownDebtFlorins: 45, garrisonStrength: 16 },
            feedback: {
              en: 'Patriotic bonds oversubscribe in ten days, funding relief convoys that break the siege while keeping farms and trade intact.',
              tr: 'Vatansever tahviller on günde rekor talep toplar; ikmal konvoyları kuşatmayı kırarken tarlalar ve atölyeler çalışmaya devam eder.',
              az: 'Vətənpərvər istiqrazlar on günə tam satılır; təchizat karvanları mühasirəni yarır, kənd təsərrüfatı və ticarət isə qorunur.',
            },
            balanceSheetNote: {
              en: 'Optimal wartime public finance: shifts consumption into defense voluntarily without destroying private property incentives.',
              tr: 'Optimum savaş maliyesi: özel mülkiyet teşviklerini yıkmadan tüketimi gönüllü olarak savunmaya aktarır.',
              az: 'Optimal müharibə maliyyəsi: mülkiyyət hüquqlarını pozmadan vəsaiti könüllü şəkildə müdafiəyə yönəldir.',
            },
            termsUsed: ['war-economy', 'sovereign-bond', 'resource-allocation'],
          },
          {
            id: 'med-q9-b',
            label: 'B',
            title: {
              en: 'Requisition civilian horses, iron, and grain by decree',
              tr: 'Sivil at, demir ve tahıla kraliyet fermanıyla zorla el koy',
              az: 'Mülki atları, dəmiri və taxılı fərmanla məcburi müsadirə et',
            },
            description: {
              en: 'Commandeer private farm wagons and grain directly for the front—forcing rapid [[resource-allocation|Resource Allocation]] at the cost of severe [[crowding-out|Crowding Out]].',
              tr: 'Özel çiftlik arabalarına ve tahıla cephe için doğrudan el koy; ağır [[crowding-out|Dışlama Etkisi]] pahasına hızlı [[resource-allocation|Kaynak Tahsisi]] yap.',
              az: 'Özəl təsərrüfat arabalarını və taxılı birbaşa cəbhə üçün müsadirə et; ağır [[crowding-out|Sıxışdırma]] bahasına təcili [[resource-allocation|Resurs Bölgüsü]] apar.',
            },
            effects: { liquidity: 15, profitability: -10, marketTrust: -20, risk: 25 },
            macroEffects: { grainPriceIndex: 28, garrisonStrength: 10 },
            feedback: {
              en: 'Frostgate holds, but stripping villages of plow horses ruins the autumn harvest and turns loyal peasants into furious insurgents.',
              tr: 'Buzkapı dayanır ancak köylerin saban atlarına el konulması sonbahar hasadını mahveder ve sadık köylüleri isyana sürükler.',
              az: 'Buzqapı dayanır, lakin kəndlərin iş heyvanlarının alınması payız məhsulunu məhv edir və dinc kəndliləri üsyana qaldırır.',
            },
            balanceSheetNote: {
              en: 'Confiscatory requisitioning destroys productive capital stock and triggers extreme internal political risk.',
              tr: 'Müsadere yoluyla kaynak toplama üretken sermaye stokunu yok eder ve iç isyan riskini zirveye taşır.',
              az: 'Müsadirə istehsal kapitalını məhv edir və daxili üsyan riskini maksimum həddə qaldırır.',
            },
            termsUsed: ['war-economy', 'crowding-out'],
          },
          {
            id: 'med-q9-c',
            label: 'C',
            title: {
              en: 'Hire elite foreign siege engineers to end the war swiftly',
              tr: 'Kuşatmayı hızla bitirmek için seçkin yabancı mühendisler kirala',
              az: 'Mühasirəni sürətlə bitirmək üçün elit xarici mühəndislər tut',
            },
            description: {
              en: 'Spend hard vault gold on Italian artillery masters to shatter Oakhaven’s camp in weeks—preserving civilian commerce at a heavy cash outlay.',
              tr: 'Oakhaven kampını haftalar içinde dağıtmak için İtalyan topçu ustalarına nakit altın öde; sivil ticareti koru ama kasayı ağır yükle.',
              az: 'Oakhaven düşərgəsini həftələr ərzində dağıtmaq üçün italiyalı mühəndislərə nağd qızıl ödə; mülki ticarəti qoru, amma böyük xərc çək.',
            },
            effects: { liquidity: -25, profitability: 0, marketTrust: 10, risk: -15 },
            macroEffects: { garrisonStrength: 22 },
            feedback: {
              en: 'Precision counter-batteries silence Oakhaven’s trebuchets in twelve days, forcing an early truce—though your treasury chests are drastically depleted.',
              tr: 'İsabetli karşı atışlar Oakhaven mancınıklarını on iki günde susturup erken ateşkesi zorlar; ancak hazine sandıkları ciddi ölçüde boşalır.',
              az: 'Dəqiq əks-atəş Oakhaven mancanaqlarını on iki günə susdurur və erkən barışığa məcbur edir; lakin xəzinə kəskin azalır.',
            },
            balanceSheetNote: {
              en: 'High upfront cash burn minimizes duration of war disruption and avoids civilian capital destruction.',
              tr: 'Yüksek peşin nakit harcaması, savaşın süresini kısaltarak sivil ekonominin tahrip olmasını engeller.',
              az: 'Yüksək ilkin nağd xərc müharibə müddətini qısaldaraq mülki iqtisadiyyatın dağılmasının qarşısını alır.',
            },
            termsUsed: ['war-economy', 'resource-allocation'],
          },
        ],
      },
    ],
  },

  {
    quarterNumber: 10,
    year: 3,
    quarterOfYear: 2,
    label: 'Y3 • Q10',
    theme: {
      en: 'Creation of the Royal Chartered Bank',
      tr: 'İmtiyazlı Kraliyet Bankasının Kuruluşu',
      az: 'İmtiyazlı Kraliyyət Bankının Yaradılması',
    },
    macroBaseline: {
      grainPriceIndex: 118,
      garrisonStrength: 74,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'med-y3-q10-chartered-bank',
        speakerId: 'clara',
        title: {
          en: 'Creation of the Royal Chartered Bank',
          tr: 'İmtiyazlı Kraliyet Bankasının Kuruluşu',
          az: 'İmtiyazlı Kraliyyət Bankının Yaradılması',
        },
        situation: {
          en: 'As peace envoys draft the border treaty, Archivist Clara lays an architectural blueprint across your desk: “Never again should one bad harvest or border war bankrupt Valenwood. Let us charter an institution of [[central-banking|Central Banking]]—using disciplined [[fractional-reserve|Fractional Reserve]] notes to build lasting [[institutional-credibility|Institutional Credibility]].”',
          tr: 'Barış elçileri sınır anlaşmasını yazarken Arşivci Clara masanıza bir kurum tasarısı seriyor: “Bir daha tek bir kötü hasat ya da sınır savaşı Valenwood’u iflas ettirmemeli. Disiplinli [[fractional-reserve|Kısmi Rezerv]] sistemiyle kalıcı [[institutional-credibility|Kurumsal Güvenilirlik]] kuracak bir [[central-banking|Merkez Bankası]] kuralım.”',
          az: 'Sülh elçiləri sərhəd müqaviləsini hazırlayarkən Arxivçi Klara masanıza yeni layihə qoyur: “Bir daha pis məhsul və ya sərhəd savaşı Valenvudu müflis etməməlidir. İntizamlı [[fractional-reserve|Kəsrli Ehtiyat]] sistemi ilə davamlı [[institutional-credibility|İnstitusional Etibarlılıq]] quran [[central-banking|Mərkəzi Bank]] yaradaq.”',
        },
        marketSignal: {
          en: 'PEACE TREATY DRAFTED · BANK OF VALENWOOD CHARTER BEFORE COUNCIL',
          tr: 'BARIŞ ANLAŞMASI HAZIR · VALENWOOD BANKASI TÜZÜĞÜ KONSEYDE',
          az: 'SÜLH MÜQAVİLƏSİ HAZIRDIR · VALENVUD BANKI NİZAMNAMƏSİ ŞURADA',
        },
        keyTerms: ['central-banking', 'fractional-reserve', 'institutional-credibility'],
        chartData: {
          type: 'bar',
          title: {
            en: 'Sovereign Borrowing Rate by Institution (%)',
            tr: 'Kurumsal Yapıya Göre Borçlanma Faizi (%)',
            az: 'İnstitusional Quruluşa Görə Borc Faizi (%)',
          },
          unit: '%',
          points: [
            { label: { en: 'Arbitrary', tr: 'Keyfi', az: 'Özbaşına' }, value: 22, highlight: true },
            { label: { en: 'Guild Bank', tr: 'Lonca', az: 'Gildiya' }, value: 11 },
            { label: { en: 'Indep. CB', tr: 'Bağımsız', az: 'Müstəqil' }, value: 6 },
          ],
        },
        choices: [
          {
            id: 'med-q10-a',
            label: 'A',
            title: {
              en: 'Grant an independent charter shielded from royal seizure',
              tr: 'Dük’ün keyfi müdahalesine kapalı bağımsız banka beratı ver',
              az: 'Hersoqun özbaşına müdaxiləsindən qorunan müstəqil nizamnamə ver',
            },
            description: {
              en: 'Enshrine independent [[central-banking|Central Banking]] governance with audited gold reserves—maximizing [[institutional-credibility|Institutional Credibility]] and slashing borrowing costs.',
              tr: 'Denetimli altın rezervleriyle bağımsız [[central-banking|Merkez Bankacılığı]] tüzüğünü yasalaştır; [[institutional-credibility|Kurumsal Güvenilirliği]] zirveye taşıyıp borçlanma faizini düşür.',
              az: 'Yoxlanılan qızıl ehtiyatları ilə müstəqil [[central-banking|Mərkəzi Bankçılıq]] nizamnaməsini təsdiqlə; [[institutional-credibility|İnstitusional Etibarlılığı]] maksimuma çatdır.',
            },
            effects: { liquidity: 10, profitability: 20, marketTrust: 15, risk: -10 },
            macroEffects: { coinPurityPct: 8, crownDebtFlorins: -25 },
            feedback: {
              en: 'Merchants from Venice to Bruges deposit bullion in the Bank of Valenwood, trusting that no Duke can raid its vaults—turning your florin into a regional reserve.',
              tr: 'Venedik’ten Brugge’e kadar tüccarlar hiçbir Dük’ün el koyamayacağına güvenerek altınlarını Valenwood Bankasına yatırır; florininiz bölgesel rezerv paraya dönüşür.',
              az: 'Venesiyadan Brüqqeyə qədər tacirlər heç bir Hersoqun toxuna bilməyəcəyinə inanaraq qızıllarını Valenvud Bankına yatırır; florin regional ehtiyat valyutasına çevrilir.',
            },
            balanceSheetNote: {
              en: 'Institutional breakthrough (like the Bank of Amsterdam / England): credible commitment lowers sovereign yields permanently.',
              tr: 'Kurumsal dönüm noktası (Amsterdam / İngiltere Bankası örneği): güvenilir taahhüt devlet borçlanma maliyetini kalıcı olarak düşürür.',
              az: 'İnstitusional dönüş nöqtəsi (Amsterdam / İngiltərə Bankı nümunəsi): etibarlı öhdəlik dövlət borc faizlərini daimi azaldır.',
            },
            termsUsed: ['central-banking', 'institutional-credibility', 'fractional-reserve'],
            addFlags: ['chartered_bank'],
          },
          {
            id: 'med-q10-b',
            label: 'B',
            title: {
              en: 'Keep the bank strictly under royal treasury control',
              tr: 'Bankayı sıkı biçimde kraliyet hazinesinin kontrolünde tut',
              az: 'Bankı sərt şəkildə kraliyyət xəzinəsinin nəzarətində saxla',
            },
            description: {
              en: 'Retain full authority to print notes and tap reserves whenever the Duke requires emergency cash—sacrificing [[institutional-credibility|Institutional Credibility]] for direct discretion.',
              tr: 'Dük acil nakit istediğinde banknot basma ve rezerve erişme yetkisini elinde tut; [[institutional-credibility|Kurumsal Güvenilirlik]] pahasına mutlak kontrol sağla.',
              az: 'Hersoqa təcili pul lazım olduqda emissiya və ehtiyatlara çıxış hüququnu saxla; [[institutional-credibility|İnstitusional Etibarlılıq]] hesabına tam nəzarəti qoru.',
            },
            effects: { liquidity: 15, profitability: -10, marketTrust: -5, risk: 5 },
            macroEffects: { coinPurityPct: -6 },
            feedback: {
              en: 'You gain instant access to fresh credit notes, yet skeptical foreign depositors stay away—fearing the bank is merely a royal piggy bank.',
              tr: 'Yeni kredi senetlerine anında erişirsiniz ancak kuşkucu yabancı mudiler bankanın saray kumbarasına dönüşeceğinden korkup uzak durur.',
              az: 'Yeni kredit veksellərinə dərhal çıxış qazanırsınız, lakin xarici əmanətçilər bankın saray kassasına çevriləcəyindən çəkinib uzaq durur.',
            },
            balanceSheetNote: {
              en: 'Fiscal dominance over monetary issuance undermines note par value and keeps risk premiums elevated.',
              tr: 'Para ihracı üzerindeki mali baskınlık banknot itibarını aşındırır ve risk primini yüksek tutar.',
              az: 'Pul emissiyası üzərində fiskal üstünlük banknotların etibarını zəiflədir və risk mükafatını yüksək saxlayır.',
            },
            termsUsed: ['central-banking', 'fiscal-dominance'],
          },
          {
            id: 'med-q10-c',
            label: 'C',
            title: {
              en: 'Partner with merchant guilds as joint shareholders',
              tr: 'Tüccar loncalarıyla ortak hissedarlı bir banka kur',
              az: 'Tacir gildiyaları ilə ortaq səhmdarlı bank yarat',
            },
            description: {
              en: 'Co-capitalize the bank with Master Vane’s merchant houses—mobilizing huge private bullion into [[fractional-reserve|Fractional Reserve]] lending while sharing governance.',
              tr: 'Bankanın sermayesini Usta Vane’in tüccar evleriyle ortak kur; yüksek özel altını [[fractional-reserve|Kısmi Rezerv]] kredisine çekerken yönetimi paylaş.',
              az: 'Bankın kapitalını Usta Veynin tacir evləri ilə birgə formalaşdır; böyük özəl qızılı [[fractional-reserve|Kəsrli Ehtiyat]] kreditinə yönəldib idarəetməni bölüş.',
            },
            effects: { liquidity: 20, profitability: 5, marketTrust: 15, risk: 0 },
            macroEffects: { crownDebtFlorins: -15 },
            feedback: {
              en: 'Guild vaults pour gold into the bank’s founding capital, unleashing brisk commercial lending—though merchant directors lobby hard for favorable rates.',
              tr: 'Lonca kasaları bankanın kuruluş sermayesine altın akıtır ve ticari krediler hızlanır; ancak tüccar yöneticiler kendi lehlerine faiz baskısı kurar.',
              az: 'Gildiya xəzinələri bankın nizamnamə kapitalına qızıl yatırır və ticarət krediti canlanır; lakin tacir direktorlar öz xeyirlərinə faiz lobbiçiliyi edir.',
            },
            balanceSheetNote: {
              en: 'Strong immediate capitalization and coalition harmony, with moderate risk of guild-leaning credit allocation.',
              tr: 'Güçlü başlangıç sermayesi ve koalisyon uyumu sağlar; ancak kredi dağılımında lonca kayırmacılığı riski barındırır.',
              az: 'Güclü ilkin kapitallaşma və siyasi harmoniya yaradır, lakin kredit bölgüsündə gildiya təsiri riski qalır.',
            },
            termsUsed: ['fractional-reserve', 'vested-interests'],
          },
        ],
      },
    ],
  },

  {
    quarterNumber: 11,
    year: 3,
    quarterOfYear: 3,
    label: 'Y3 • Q11',
    theme: {
      en: 'Land Reform & Agrarian Productivity',
      tr: 'Toprak Reformu ve Tarımsal Verimlilik',
      az: 'Torpaq İslahatı və Aqrar Məhsuldarlıq',
    },
    macroBaseline: {
      grainPriceIndex: 108,
      garrisonStrength: 78,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'med-y3-q11-land-reform',
        speakerId: 'cassian',
        title: {
          en: 'Land Reform & Agrarian Productivity',
          tr: 'Toprak Reformu ve Tarımsal Verimlilik',
          az: 'Torpaq İslahatı və Aqrar Məhsuldarlıq',
        },
        situation: {
          en: 'Returning siege veterans kneel along the palace steps holding burnt deeds—their ancestral farms were swallowed by baronial estates during the war. Duke Cassian looks out over the valley: “Unimproved serf estates suffer [[diminishing-returns|Diminishing Returns]]. Should we reform [[land-tenure|Land Tenure]] and protect peasant [[property-rights|Property Rights]], or preserve the lords’ feudal domains?”',
          tr: 'Kuşatmadan dönen gaziler ellerinde yanmış tapularla saray merdivenlerinde diz çöküyor—savaşta ata tarlaları baron malikânelerine katılmış. Dük Cassian vadiye bakıyor: “Bakımsız feodal topraklar [[diminishing-returns|Azalan Verimlere]] çarptı. [[land-tenure|Toprak Rejimini]] yenileyip köylünün [[property-rights|Mülkiyet Haklarını]] mı koruyalım, yoksa lordların düzenini mi?”',
          az: 'Mühasirədən qayıdan veteranlar əllərində yanmış sənədlərlə saray pilləkənlərində dayanır—müharibədə onların torpaqları baron mülklərinə qatılıb. Hersoq Kassian vadiyə baxır: “Köhnə feodal mülklər [[diminishing-returns|Azalan Gəlirliliyə]] dirənib. [[land-tenure|Torpaq Rejimini]] dəyişib kəndlinin [[property-rights|Mülkiyyət Hüquqlarını]] qoruyaqmı?”',
        },
        marketSignal: {
          en: 'VETERANS DEMANDING LAND · GRAIN YIELDS STAGNANT · LORDS WATCHING',
          tr: 'GAZİLER TOPRAK TALEP EDİYOR · TAHIL VERİMİ DURGUN · LORDLAR TETİKTE',
          az: 'VETERANLAR TORPAQ TƏLƏB EDİR · TAXIL MƏHSULDARLIĞI DURĞUN · LORDLAR NARAHAT',
        },
        keyTerms: ['property-rights', 'diminishing-returns', 'land-tenure'],
        choices: [
          {
            id: 'med-q11-a',
            label: 'A',
            title: {
              en: 'Guarantee secure peasant land titles with fixed fair tithes',
              tr: 'Sabit adil öşürle güvenceli köylü toprak tapuları çıkar',
              az: 'Sabit ədalətli vergi ilə etibarlı kəndli torpaq mülkiyyəti ver',
            },
            description: {
              en: 'Codify enforceable [[property-rights|Property Rights]] and modern [[land-tenure|Land Tenure]] so smallholders invest in irrigation, reversing [[diminishing-returns|Diminishing Returns]].',
              tr: 'Çiftçilerin sulamaya yatırım yapıp [[diminishing-returns|Azalan Verimleri]] aşması için yasal [[property-rights|Mülkiyet Hakları]] ve modern [[land-tenure|Toprak Rejimi]] kur.',
              az: 'Fermerlərin suvarmaya sərmayə qoyub [[diminishing-returns|Azalan Gəlirliliyi]] aşması üçün qanuni [[property-rights|Mülkiyyət Hüquqları]] və müasir [[land-tenure|Torpaq Rejimi]] qur.',
            },
            effects: { liquidity: -5, profitability: 15, marketTrust: -15, risk: -25 },
            macroEffects: { grainPriceIndex: -16 },
            feedback: {
              en: 'Conservative lords fume in the council, yet free farmers dig canals and plant clover—sparking a historic harvest boom and ending peasant unrest.',
              tr: 'Muhafazakâr lordlar konseyde öfkelenir ancak özgür çiftçiler sulama kanalları açıp verimi katlar; tarihi bir hasat bolluğu başlar ve isyan tehlikesi erir.',
              az: 'Mühafizəkar lordlar şurada qəzəblənir, lakin azad fermerlər suvarma kanalları çəkib məhsuldarlığı artırır; böyük bolluq başlayır və üsyan riski sönür.',
            },
            balanceSheetNote: {
              en: 'Institutional gold standard (North / Acemoglu): secure property rights expand real agricultural GDP and long-run tax capacity.',
              tr: 'Kurumsal iktisat kazanımı: güvenli mülkiyet hakları reel tarımsal üretimi ve uzun vadeli vergi kapasitesini büyütür.',
              az: 'İnstitusional iqtisadiyyat qazancı: etibarlı mülkiyyət hüquqları real aqrar istehsalı və uzunmüddətli vergi bazasını böyüdür.',
            },
            termsUsed: ['property-rights', 'land-tenure', 'diminishing-returns'],
          },
          {
            id: 'med-q11-b',
            label: 'B',
            title: {
              en: 'Distribute conquered borderlands to veteran soldiers',
              tr: 'Sınır şeridindeki boş arazileri gazi askerlere dağıt',
              az: 'Sərhəd boyu torpaqları veteran əsgərlərə payla',
            },
            description: {
              en: 'Reward returning veterans with freehold border plots—creating loyal soldier-farmers without stripping core baronial estates.',
              tr: 'Dönen gazilere sınır boyunda mülk araziler ver; merkez baronların topraklarına dokunmadan sadık asker-çiftçiler yetiştir.',
              az: 'Qayıdan veteranlara sərhəddə mülk torpaqlar ver; mərkəzi baronların mülklərinə toxunmadan sadiq əsgər-fermerlər formalaşdır.',
            },
            effects: { liquidity: -10, profitability: 10, marketTrust: 10, risk: -15 },
            macroEffects: { garrisonStrength: 12, grainPriceIndex: -8 },
            feedback: {
              en: 'A shrewd political compromise: veterans fortify the northern frontier while farming fresh fields, winning cheers from both lords and commons.',
              tr: 'Ustaca bir politik uzlaşı: gaziler hem kuzey sınırını tahkim eder hem yeni tarlalar sürer; hem lordlar hem halk kararı alkışlar.',
              az: 'Ustaca siyasi kompromis: veteranlar həm şimal sərhədini qoruyur, həm yeni torpaqları əkir; həm lordlar, həm xalq razı qalır.',
            },
            balanceSheetNote: {
              en: 'Balances institutional property expansion with political-economy stability and lower frontier defense costs.',
              tr: 'Mülkiyet genişlemesini politik-iktisadi istikrar ve daha düşük sınır savunma maliyetiyle dengeler.',
              az: 'Mülkiyyət genişlənməsini siyasi sabitlik və daha aşağı sərhəd müdafiə xərci ilə tarazlaşdırır.',
            },
            termsUsed: ['property-rights', 'political-economy'],
          },
          {
            id: 'med-q11-c',
            label: 'C',
            title: {
              en: 'Preserve feudal noble estates in exchange for knightly levies',
              tr: 'Şövalye desteği karşılığında feodal soylu malikânelerini koru',
              az: 'Cəngavər dəstəyi müqabilində feodal zadəgan mülklərini qoru',
            },
            description: {
              en: 'Back baronial claims over disputed farmland in return for feudal tribute and mounted knights—accepting agrarian [[diminishing-returns|Diminishing Returns]].',
              tr: 'Feodal haraç ve şövalye desteği karşılığında baronların arazi haklarını onayla; tarımda [[diminishing-returns|Azalan Verimleri]] kabullen.',
              az: 'Feodal ödəniş və cəngavər dəstəyi müqabilində baronların torpaq iddiasını təsdiqlə; aqrar sektorda [[diminishing-returns|Azalan Gəlirliliyi]] qəbul et.',
            },
            effects: { liquidity: 10, profitability: -5, marketTrust: 20, risk: 15 },
            macroEffects: { garrisonStrength: 8, grainPriceIndex: 10 },
            feedback: {
              en: 'Lords pledge unwavering loyalty and silver tribute, yet dispossessed veterans and hungry villagers gather bitterly in tavern backrooms.',
              tr: 'Lordlar sarsılmaz sadakat ve gümüş haraç sunar ancak topraksız kalan gaziler ve aç köylüler öfkeyle örgütlenmeye başlar.',
              az: 'Lordlar sarsılmaz sədaqət və gümüş ödəniş təqdim edir, lakin torpaqsız qalan veteranlar və kəndlilər arasında qəzəb artır.',
            },
            balanceSheetNote: {
              en: 'Extractive feudal equilibrium keeps elites happy and fills coffers briefly, but depresses productivity and fuels revolt risk.',
              tr: 'Sömürücü feodal denge elitleri memnun edip kısa vadeli nakit getirir ama verimliliği boğar ve isyan riskini büyütür.',
              az: 'Ekstraktiv feodal tarazlıq elitanı razı salıb qısamüddətli gəlir gətirsə də, məhsuldarlığı boğur və üsyan riskini artırır.',
            },
            termsUsed: ['diminishing-returns', 'vested-interests'],
          },
        ],
      },
    ],
  },

  {
    quarterNumber: 12,
    year: 3,
    quarterOfYear: 4,
    label: 'Y3 • Q12',
    theme: {
      en: 'The Coronation & Great Realm Ledger',
      tr: 'Taç Giyme ve Büyük Dükalık Defteri',
      az: 'Tacqoyma və Böyük Hersoqluq Dəftəri',
    },
    macroBaseline: {
      grainPriceIndex: 102,
      garrisonStrength: 82,
    },
    triggerDynamicEvent: false,
    includeBoardAllocation: false,
    coreEvents: [
      {
        id: 'med-y3-q12-coronation-ledger',
        speakerId: 'clara',
        title: {
          en: 'The Coronation & Great Realm Ledger',
          tr: 'Taç Giyme ve Büyük Dükalık Defteri',
          az: 'Tacqoyma və Böyük Hersoqluq Dəftəri',
        },
        situation: {
          en: 'Trumpets echo across the torchlit cathedral as Lords, Guilds, and Commons gather for the three-year reckoning. Archivist Clara places the brass-bound Great Realm Ledger before you: “Three years ago we inherited empty stone vaults and mutinous troops. Now seal your final charter for [[fiscal-sustainability|Fiscal Sustainability]], [[sound-money|Sound Money]], and lasting [[economic-prosperity|Economic Prosperity]].”',
          tr: 'Meşaleli katedralde borazanlar yankılanırken Lordlar, Loncalar ve Halk üç yıllık hesaplaşma için toplanıyor. Arşivci Clara pirinç ciltli Büyük Dükalık Defterini önünüze koyuyor: “Üç yıl önce boş mahzenler ve isyankâr askerler devraldık. Şimdi [[fiscal-sustainability|Mali Sürdürülebilirlik]], [[sound-money|Sağlam Para]] ve kalıcı [[economic-prosperity|Ekonomik Refah]] için son fermanınızı mühürleyin.”',
          az: 'Məşəlli məbəddə şeypurlar səslənərkən Lordlar, Gildiyalar və Xalq üçillik hesabat üçün toplaşıb. Arxivçi Klara tunc cildli Böyük Dəftəri önünüzə qoyur: “Üç il əvvəl boş zirzəmilər və üsyankar ordu təhvil aldıq. İndi [[fiscal-sustainability|Fiskal Davamlılıq]], [[sound-money|Sağlam Pul]] və davamlı [[economic-prosperity|İqtisadi Rifah]] üçün son fərmanınızı möhürləyin.”',
        },
        marketSignal: {
          en: '3-YEAR MANDATE FINALE · GREAT REALM LEDGER CLOSING CHARTER',
          tr: '3 YILLIK GÖREV FİNALİ · BÜYÜK DÜKALIK DEFTERİ KAPANIŞ FERMANI',
          az: '3 İLLİK SƏLAHİYYƏT FİNALI · BÖYÜK HERSOQLUQ DƏFTƏRİ YEKUN FƏRMANI',
        },
        keyTerms: ['fiscal-sustainability', 'sound-money', 'economic-prosperity'],
        choices: [
          {
            id: 'med-q12-a',
            label: 'A',
            title: {
              en: 'Enshrine a Magna Carta of Taxation & Sound Coinage',
              tr: 'Vergide Temsil ve Sağlam Sikke için Büyük Şart (Magna Carta) ilan et',
              az: 'Vergi Şəffaflığı və Sağlam Sikkə üzrə Böyük Xartiya elan et',
            },
            description: {
              en: 'Bind future Dukes by constitutional law against arbitrary taxation and coin debasement—anchoring [[sound-money|Sound Money]] and [[fiscal-sustainability|Fiscal Sustainability]] for generations.',
              tr: 'Gelecek Dükleri keyfi vergi ve sikke tağşişine karşı anayasal kuralla sınırla; nesiller boyu [[sound-money|Sağlam Para]] ve [[fiscal-sustainability|Mali Sürdürülebilirliği]] çıpala.',
              az: 'Gələcək hersoqları özbaşına vergi və sikkə tağşişinə qarşı konstitusiya qaydası ilə məhdudlaşdır; nəsillər boyu [[sound-money|Sağlam Pul]] və [[fiscal-sustainability|Fiskal Davamlılığı]] təmin et.',
            },
            effects: { liquidity: 0, profitability: 15, marketTrust: 15, risk: -15 },
            macroEffects: { coinPurityPct: 4 },
            feedback: {
              en: 'Lords, merchants, and townsfolk stand in thunderous applause as the crimson wax seal dries—Valenwood enters a golden century of institutional rule.',
              tr: 'Kızıl balmumu mühür kururken lordlar, tüccarlar ve halk ayağa kalkıp alkışlar; Valenwood kurumsal hukukun altın yüzyılına girer.',
              az: 'Qırmızı mum möhür quruyarkən lordlar, tacirlər və xalq ayağa qalxıb alqışlayır; Valenvud institusional hüququn qızıl əsrinə qədəm qoyur.',
            },
            balanceSheetNote: {
              en: 'Constitutional fiscal rules compress sovereign risk permanently and elevate institutional credibility to peak levels.',
              tr: 'Anayasal mali kurallar ülke risk primini kalıcı olarak düşürür ve kurumsal güvenilirliği zirveye taşır.',
              az: 'Konstitusion fiskal qaydalar ölkə risk mükafatını daimi azaldır və institusional etibarlılığı zirvəyə qaldırır.',
            },
            termsUsed: ['sound-money', 'fiscal-sustainability', 'institutional-credibility'],
          },
          {
            id: 'med-q12-b',
            label: 'B',
            title: {
              en: 'Build a massive golden war chest to dominate regional trade',
              tr: 'Bölgesel ticarete hükmetmek için dev bir altın savaş hazinesi biriktir',
              az: 'Regional ticarətə hökm etmək üçün nəhəng qızıl müharibə xəzinəsi topla',
            },
            description: {
              en: 'Maintain wartime customs surcharges to stockpile unrivaled bullion reserves—securing hard-power liquidity and mercantilist dominance.',
              tr: 'Eşsiz külçe rezervi biriktirmek için savaş dönemi gümrük ek vergilerini sürdür; sert güç likiditesi ve merkantilist üstünlük kur.',
              az: 'Rəqibsiz külçə ehtiyatı toplamaq üçün yüksək gömrük rüsumlarını saxla; sərt maliyyə gücü və merkantilist üstünlük yarat.',
            },
            effects: { liquidity: 20, profitability: 5, marketTrust: 5, risk: 5 },
            macroEffects: { garrisonStrength: 8 },
            feedback: {
              en: 'No rival duchy dares challenge Valenwood’s overflowing stone vaults, though heavy customs duties keep neighboring courts wary.',
              tr: 'Hiçbir rakip dükalık Valenwood’un taşan taş mahzenlerine meydan okuyamaz; ancak yüksek gümrükler komşu sarayları tetikte tutar.',
              az: 'Heç bir rəqib hersoqluq Valenvudun dolub-daşan xəzinəsinə meydan oxuya bilmir, lakin yüksək rüsumlar qonşu sarayları gərgin saxlayır.',
            },
            balanceSheetNote: {
              en: 'Fortress bullion balance sheet maximizes liquidity and deterrence with modest geopolitical friction.',
              tr: 'Kale tipi altın bilançosu likiditeyi ve caydırıcılığı maksimize ederken sınırlı jeopolitik gerilim bırakır.',
              az: 'Qala tipli qızıl balansı likvidliyi və çəkindirmə gücünü maksimallaşdırır, mülayim geosiyasi gərginlik saxlayır.',
            },
            termsUsed: ['mercantilism', 'fiscal-sustainability'],
          },
          {
            id: 'med-q12-c',
            label: 'C',
            title: {
              en: 'Abolish war taxes and invest surplus in universities & roads',
              tr: 'Savaş vergilerini kaldır ve fazlayı üniversite ile yollara yatır',
              az: 'Müharibə vergilərini ləğv et və profisiti universitet və yollara yatır',
            },
            description: {
              en: 'Channel fiscal surplus into paved trade highways, bridges, and scholars—betting on human capital to drive generational [[economic-prosperity|Economic Prosperity]].',
              tr: 'Mali fazlayı taş döşeli ticaret yollarına, köprülere ve bilginlere yönlendir; nesiller boyu [[economic-prosperity|Ekonomik Refah]] için beşeri sermayeye yatırım yap.',
              az: 'Büdcə profisitini ticarət yollarına, körpülərə və alimlərə yönəlt; nəsillər boyu [[economic-prosperity|İqtisadi Rifah]] üçün insan kapitalına sərmayə qoy.',
            },
            effects: { liquidity: -15, profitability: 15, marketTrust: 10, risk: -20 },
            macroEffects: { grainPriceIndex: -6 },
            feedback: {
              en: 'Caravans glide along paved highways while scholars flock to Valenwood’s new academy—lighting a Renaissance of trade and peaceful civic pride.',
              tr: 'Kervanlar taş döşeli yollardan akarken bilginler Valenwood’un yeni akademisine koşar; ticaret ve barış dolu bir Rönesans başlar.',
              az: 'Karvanlar yeni daş yollardan axır, alimlər isə Valenvudun yeni akademiyasına toplanır—ticarət və sülh dolu İntibah başlayır.',
            },
            balanceSheetNote: {
              en: 'High-multiplier public infrastructure and human-capital investment boosts long-run productivity and social cohesion.',
              tr: 'Yüksek çarpanlı kamu altyapısı ve beşeri sermaye yatırımı, uzun vadeli verimliliği ve toplumsal barışı zirveye çıkarır.',
              az: 'Yüksək multiplikatorlu ictimai infrastruktur və insan kapitalı investisiyası uzunmüddətli məhsuldarlığı və sabitliyi gücləndirir.',
            },
            termsUsed: ['economic-prosperity', 'fiscal-sustainability'],
          },
        ],
      },
    ],
  },
];
