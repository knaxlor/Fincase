import type { DecisionChoice, FlagMeta } from '../types/simulator';

export const DEPRESSION_A_EXTRA_FLAGS: Record<string, FlagMeta> = {
  usa_wallst_pool: {
    label: { en: 'Wall Street Banker Pool', tr: 'Wall Street Banker Havuzu', az: 'Wall Street Bankir Fondu' },
    tone: 'neutral',
  },
  usa_silver_populism: {
    label: { en: 'Free Silver Populism', tr: 'Popülist Gümüş Baskısı', az: 'Populist Gümüş Siyasəti' },
    tone: 'warning',
  },
  usa_tariff_cartels: {
    label: { en: 'Domestic Price Cartels', tr: 'Yerli Fiyat Kartelleri', az: 'Daxili Qiymət Kartelləri' },
    tone: 'warning',
  },
  tr_barter_monopoly: {
    label: { en: 'State Export Monopoly', tr: 'Devlet İhracat Tekeli', az: 'Dövlət İxrac İnhisarı' },
    tone: 'neutral',
  },
  tr_emergency_levy: {
    label: { en: 'Wartime Crisis Levy', tr: 'Olağanüstü Buhran Vergisi', az: 'Fövqəladə Böhran Vergisi' },
    tone: 'warning',
  },
  tr_foreign_concession: {
    label: { en: 'Foreign Debt Concession', tr: 'Yabancı İmtiyaz Riski', az: 'Xarici İmtiyaz Riski' },
    tone: 'warning',
  },
};

/**
 * Handcrafted 3rd (Unorthodox/Creative) and 4th (Short-Term Populist/Gamble) choices for:
 * - 1929 United States (12 Core Events -> 24 new trilingual choices)
 * - 1929 Republic of Türkiye (12 Core Events -> 24 new trilingual choices)
 */
export const DEPRESSION_1929_A_CHOICES: Record<string, DecisionChoice[]> = {
  // ==========================================================================
  // 1929 UNITED STATES (12 Quarters -> 4 Choices Each)
  // ==========================================================================
  'usa-q1-black-tuesday': [
    {
      id: 'usa-q1-c',
      label: 'C',
      title: {
        en: 'Assemble a private Morgan-Rockefeller Wall Street banker rescue pool',
        tr: 'J.P. Morgan ve Rockefeller liderliğinde özel banker kurtarma havuzu kur',
        az: 'Morqan və Rokfeller başçılığı ilə özəl bankir xilasetmə fondu yarat',
      },
      description: {
        en: 'Use private Wall Street balance sheets to stabilize blue-chip stocks without committing Fed reserves—risking [[moral-hazard|Moral Hazard]] optics.',
        tr: 'Fed rezervlerini harcamadan büyük banka havuzuyla borsayı dengele—ancak [[moral-hazard|Ahlaki Tehlike]] ve halk tepkisi riski al.',
        az: 'Fed ehtiyatlarını xərcləmədən iri bankirlərin fondu ilə bazarı sakitləşdir—amma [[moral-hazard|Mənəvi Təhlükə]] tənqidi al.',
      },
      effects: { liquidity: 8, profitability: 6, marketTrust: -8, risk: 6 },
      feedback: {
        en: 'Richard Whitney’s dramatic floor bids steady stocks for forty-eight hours, yet Main Street resents Wall Street insiders managing their own crisis.',
        tr: 'Borsa salonundaki büyük alımlar 48 saat sakinlik sağlar ancak halk krizin Wall Street elitlerine bırakılmasına tepki gösterir.',
        az: 'İri alışlar 48 saat sakitlik yaradır, lakin əhali böhranın Wall Street elitasına buraxılmasına etiraz edir.',
      },
      balanceSheetNote: {
        en: 'Private liquidity pools buy brief calm but lack the unlimited balance sheet of a true Lender of Last Resort.',
        tr: 'Özel kurtarma havuzları kısa süreli nefes açar ama gerçek bir Son Kredi Merciinin gücüne ulaşamaz.',
        az: 'Özəl fondlar qısa sakitlik yaratsa da, Mərkəzi Bankın sınırsız gücünü əvəz etmir.',
      },
      termsUsed: ['moral-hazard', 'lender-of-last-resort'],
      addFlags: ['usa_wallst_pool'],
    },
    {
      id: 'usa-q1-d',
      label: 'D',
      title: {
        en: 'Shut down the New York Stock Exchange for 30 days & ban short selling',
        tr: 'New York Borsasını 30 gün kapat ve açığa satışı tamamen yasakla',
        az: 'Nyu-York Birjasını 30 gün bağla və qısa satışı qadağan et',
      },
      description: {
        en: 'Halt ticker-tape panic immediately by freezing trading—trapping collateral in a severe [[liquidity-trap|Liquidity Trap]] and fueling curb-market rumors.',
        tr: 'İşlemleri dondurarak borsa paniğini anında sustur—ancak teminatları [[liquidity-trap|Likidite Tuzağına]] hapsedip sokak dedikodularını büyüt.',
        az: 'Ticarəti donduraraq panikanı dərhal dayandır—lakin aktivləri [[liquidity-trap|Likvidlik Tələsinə]] sal.',
      },
      effects: { liquidity: -12, profitability: 6, marketTrust: -14, risk: 14 },
      feedback: {
        en: 'Ticker machines fall silent, yet nervous depositors assume the worst and rush local commercial banks demanding cash.',
        tr: 'Borsa makineleri susar ancak en kötüsünden korkan mudiler nakit çekmek için yerel bankalara hücum eder.',
        az: 'Birja susur, lakin ən pisdən qorxan əmanətçilər yerli banklara axışır.',
      },
      balanceSheetNote: {
        en: 'Closing financial markets hides price discovery while driving panic straight into the banking system.',
        tr: 'Piyasaları kapatmak fiyat oluşumunu gizler ama paniği doğrudan bankacılık sistemine iter.',
        az: 'Bazarları bağlamaq panikanı gizlətmir, əksinə birbaşa bank sisteminə yönəldir.',
      },
      termsUsed: ['liquidity-trap', 'margin-call'],
    },
  ],
  'usa-q2-wage-pledges': [
    {
      id: 'usa-q2-c',
      label: 'C',
      title: {
        en: 'Offer targeted federal tax credits strictly to factories keeping 100% payrolls',
        tr: 'İşçi çıkarmayan fabrikalara hedefli federal vergi indirimi sağla',
        az: 'İşçiləri ixtisar etməyən zavodlara ünvanlı federal vergi güzəşti ver',
      },
      description: {
        en: 'Encourage industrial hiring via supply-side tax relief instead of full [[keynesian-stimulus|Keynesian Stimulus]]—squeezing federal cash receipts.',
        tr: 'Doğrudan kamu harcaması yerine vergi indirimiyle istihdamı koru—ancak bütçe nakdini daralt ve sınırlı [[fiscal-multiplier|Mali Çarpan]] kabul et.',
        az: 'Birbaşa dövlət xərci əvəzinə vergi güzəşti ilə iş yerlərini qoru—amma büdcə gəlirini azalt.',
      },
      effects: { liquidity: -8, profitability: 10, marketTrust: 6, risk: -4 },
      feedback: {
        en: 'Auto plants delay layoffs for a season, though weak consumer orders limit how far tax credits alone can lift output.',
        tr: 'Otomotiv tesisleri işten çıkarmaları bir dönem erteler ancak zayıf tüketici talebi vergi teşvikinin etkisini sınırlar.',
        az: 'Avtomobil zavodları ixtisarları gecikdirir, lakin zəif tələb vergi güzəştinin təsirini məhdudlaşdırır.',
      },
      balanceSheetNote: {
        en: 'Corporate tax credits have a lower fiscal multiplier than direct public works during acute demand slumps.',
        tr: 'Talep çöküşünde kurumlar vergisi indirimlerinin çarpan etkisi doğrudan kamu yatırımlarından düşüktür.',
        az: 'Tələb böhranında vergi güzəştinin multiplikatoru birbaşa dövlət layihələrindən aşağıdır.',
      },
      termsUsed: ['keynesian-stimulus', 'fiscal-multiplier'],
    },
    {
      id: 'usa-q2-d',
      label: 'D',
      title: {
        en: 'Issue populist cash handouts funded by printing unbacked Treasury greenbacks',
        tr: 'Karşılıksız Hazine kâğıdı basarak halka acil nakit dağıtımı başlat',
        az: 'Təminatsız Xəzinə pulları çap edib əhaliyə təcili nağd yardım payla',
      },
      description: {
        en: 'Ignite instant street spending and political applause—terrifying Gold Standard bondholders and sparking bank reserve flight.',
        tr: 'Anında sokak harcaması ve alkış topla—ancak Altın Standardı tahvil piyasasını korkutup altın çıkışını tetikle.',
        az: 'Dərhal xərcləmə və alqış qazan—lakin Qızıl Standart bazarını qorxudub qızıl axınına səbəb ol.',
      },
      effects: { liquidity: -10, profitability: 12, marketTrust: -16, risk: 14 },
      feedback: {
        en: 'Retail stores see a brief burst of shoppers, yet European holders dump dollars for gold bullion in alarm.',
        tr: 'Mağazalarda kısa bir alışveriş dalgası yaşanır ancak Avrupalı yatırımcılar panikle dolar satıp altın çeker.',
        az: 'Mağazalarda qısa canlanma yaranır, lakin xarici investorlar dolları satıb qızıl çəkməyə başlayır.',
      },
      balanceSheetNote: {
        en: 'Unanchored fiat printing under a fixed gold peg triggers immediate external reserve drains.',
        tr: 'Sabit altın çıpası altında karşılıksız para basımı anında dış rezerv çıkışına yol açar.',
        az: 'Sabit qızıl standartı altında təminatsız emissiya dərhal ehtiyat itkisinə səbəb olur.',
      },
      termsUsed: ['fiscal-multiplier'],
      addFlags: ['usa_silver_populism'],
    },
  ],
  'usa-q3-smoot-hawley': [
    {
      id: 'usa-q3-c',
      label: 'C',
      title: {
        en: 'Negotiate bilateral reciprocal trade pacts lowering tariffs selectively',
        tr: 'Seçili ortaklarla karşılıklı gümrük indirimine dayalı ikili anlaşmalar yap',
        az: 'Seçilmiş tərəfdaşlarla qarşılıqlı gömrük endirimi müqavilələri bağla',
      },
      description: {
        en: 'Avoid blanket [[protectionism|Protectionism]] and [[beggar-thy-neighbor|Beggar-Thy-Neighbor]] retaliation while shielding a few vulnerable farm crops.',
        tr: 'Genel [[protectionism|Korumacılık]] ve misillemeden kaçın; hassas tarım ürünlerini korurken sanayi ticaretini açık tut.',
        az: 'Ümumi [[protectionism|Proteksionizmdən]] yayın; həssas kənd məhsullarını qoruyub sənaye ticarətini saxla.',
      },
      effects: { liquidity: 4, profitability: 8, marketTrust: 6, risk: 4 },
      feedback: {
        en: 'Canada and Britain hold off on retaliatory tariffs, though Midwest senators complain you didn’t protect every crop equally.',
        tr: 'Kanada ve İngiltere misillemeden vazgeçer ancak tarım eyaletleri korumanın yetersiz olduğunu savunur.',
        az: 'Kanada və Britaniya cavab tariflərini dayandırır, lakin fermer ştatları qorumanı az sayır.',
      },
      balanceSheetNote: {
        en: 'Reciprocal trade diplomacy cushions export volume while balancing domestic lobbying pressures.',
        tr: 'Karşılıklı ticaret diplomasisi ihracat hacmini korurken iç lobi baskılarını dengeler.',
        az: 'Qarşılıqlı ticarət diplomatiyası ixracı qoruyur və daxili lobbi təzyiqini tarazlaşdırır.',
      },
      termsUsed: ['protectionism', 'beggar-thy-neighbor'],
    },
    {
      id: 'usa-q3-d',
      label: 'D',
      title: {
        en: 'Pair high industrial tariffs with subsidized export dumping of surplus US wheat',
        tr: 'Yüksek sanayi tarifesini, sübvansiyonlu ucuz buğday ihracatıyla birleştir',
        az: 'Yüksək sənaye tarifini subsidiyalı ucuz buğda ixracı ilə birləşdir',
      },
      description: {
        en: 'Appease both factories and farm lobbies today—provoking ferocious global trade wars and collapsing foreign solvency.',
        tr: 'Hem sanayi hem çiftçi lobisini bugün memnun et—ancak küresel ticaret savaşlarını alevlendirip dış borçluları batır.',
        az: 'Həm zavodları, həm fermerləri razı sal—lakin qlobal ticarət müharibəsini alovlandır.',
      },
      effects: { liquidity: -8, profitability: 8, marketTrust: -16, risk: 18 },
      feedback: {
        en: 'Domestic lobbies applaud briefly before twenty-five nations slam their ports shut to American machinery and automobiles.',
        tr: 'Yerli lobiler kısa süre alkışlar; hemen ardından 25 ülke Amerikan makine ve otomobillerine limanlarını kapatır.',
        az: 'Daxili lobbilər alqışlayır, lakin 25 ölkə Amerika mallarına dərhal sərt cavab tarifləri tətbiq edir.',
      },
      balanceSheetNote: {
        en: 'Aggressive trade dumping compounds global deflation and boomerangs onto domestic exporters.',
        tr: 'Agresif ticaret dampingi küresel deflasyonu büyütür ve yerli ihracatçıyı vurur.',
        az: 'Aqressiv ticarət dampinqi qlobal deflyasiyanı dərinləşdirir və öz ixracatçına zərbə vurur.',
      },
      termsUsed: ['beggar-thy-neighbor', 'protectionism'],
      addFlags: ['usa_tariff_cartels'],
    },
  ],
  'usa-q4-bank-wave': [
    {
      id: 'usa-q4-c',
      label: 'C',
      title: {
        en: 'Merge failing rural lenders into regional branching banks with Fed backing',
        tr: 'Zayıf kırsal bankaları Fed desteğiyle güçlü bölgesel bankalarla birleştir',
        az: 'Zəif regional bankları Fed dəstəyi ilə iri banklara birləşdir',
      },
      description: {
        en: 'Contain the [[bank-run|Bank Run]] structurally through consolidated capitalization—triggering fierce anti-monopoly opposition from state politicians.',
        tr: 'Bölgesel birleşmelerle [[bank-run|Banka Hücumunu]] yapısal olarak durdur—ancak yerel eyalet siyasetçilerinin tekel eleştirisini göze al.',
        az: 'Birləşmə yolu ilə [[bank-run|Bank Panikasını]] dayandır—amma yerli siyasətçilərin inhisar tənqidini gözə al.',
      },
      effects: { liquidity: 10, profitability: 6, marketTrust: -6, risk: -6 },
      feedback: {
        en: 'Consolidated regional banks weather deposit withdrawals cleanly, though small-town lawmakers protest losing independent local banks.',
        tr: 'Birleşen bölgesel bankalar çekilişlere dayanır ancak kasaba temsilcileri yerel bankaların kapanmasına tepki gösterir.',
        az: 'Birləşmiş banklar böhrana tab gətirir, lakin kiçik şəhər siyasətçiləri yerli bankların itirilməsinə etiraz edir.',
      },
      balanceSheetNote: {
        en: 'Branch diversification insulates banks from localized agricultural shocks, as seen in Canada during the 1930s.',
        tr: 'Şube çeşitlendirmesi bankaları yerel tarım şoklarına karşı korur (1930’larda Kanada örneğinde olduğu gibi).',
        az: 'Filial şaxələndirməsi bankları yerli aqrar şoklara qarşı qoruyur.',
      },
      termsUsed: ['bank-run', 'deflationary-spiral'],
    },
    {
      id: 'usa-q4-d',
      label: 'D',
      title: {
        en: 'Freeze rural bank withdrawals for 60 days without federal guarantees',
        tr: 'Federal garanti vermeden kırsal bankalarda para çekimini 60 gün dondur',
        az: 'Federal təminat vermədən kənd banklarında pul çıxarışını 60 gün dondur',
      },
      description: {
        en: 'Stop vault drains physically overnight—igniting nationwide terror and paralyzing farm-belt commerce.',
        tr: 'Kasaların boşalmasını fiziken durdur—ancak ülke genelinde korku dalgası yaratıp kırsal ticareti kilitle.',
        az: 'Kassaların boşalmasını zorla dayandır—lakin ölkə boyu qorxu yaradıb ticarəti iflic et.',
      },
      effects: { liquidity: 12, profitability: -14, marketTrust: -18, risk: 18 },
      feedback: {
        en: 'Vault doors lock shut in Iowa and Kansas, yet frightened depositors in Chicago and New York immediately line up to pull cash before they’re next.',
        tr: 'Kırsal kasalar kilitlenir ancak sıranın kendilerine geleceğinden korkan Chicago ve New York mudileri bankalara hücum eder.',
        az: 'Regional banklar bağlanır, lakin iri şəhərlərdəki əmanətçilər panika ilə pullarını çəkməyə qaçırlar.',
      },
      balanceSheetNote: {
        en: 'Uninsured withdrawal freezes amplify systemic contagion rather than restoring depositor confidence.',
        tr: 'Garantisiz çekim kısıtlaması güveni onarmaz, sistemik bulaşıcılığı hızlandırır.',
        az: 'Təminatsız dondurma etibarı qaytarmır, əksinə sistemik panikanı sürətləndirir.',
      },
      termsUsed: ['bank-run'],
    },
  ],
  'usa-q5-bank-of-us': [
    {
      id: 'usa-q5-c',
      label: 'C',
      title: {
        en: 'Broker a forced takeover of Bank of United States by New York clearinghouse giants',
        tr: 'New York takas bankalarını Bank of United States’i devralmaya zorla',
        az: 'Nyu-York iri banklarını Bank of United States-i satın almağa məcbur et',
      },
      description: {
        en: 'Keep branches open without taxpayer funds—requiring a quiet Fed liquidity sweetening and upsetting big bank shareholders.',
        tr: 'Vergi mükellefi parası harcamadan şubeleri açık tut—ancak büyük bankalara gizli Fed desteği verip hissedarları ger.',
        az: 'Büdcə xərci olmadan şöbələri açıq saxla—lakin iri banklara xüsusi Fed dəstəyi verib mübahisə yarat.',
      },
      effects: { liquidity: -8, profitability: 6, marketTrust: 12, risk: -6 },
      feedback: {
        en: 'Queues melt away by Monday morning as depositors see major New York banks honoring every passbook, though bankers grumble at absorbing bad real-estate loans.',
        tr: 'Mudiler büyük bankaların hesapları devraldığını görünce kuyruklar dağılır; ancak devralan bankalar batık gayrimenkul kredilerinden yakınır.',
        az: 'Əmanətçilər iri bankların zəmanətini görüb sakitləşir, lakin bankirlər problemli kreditlərdən narazı qalır.',
      },
      balanceSheetNote: {
        en: 'Coordinated private resolution halts contagion cheaply when backed by timely central bank liquidity.',
        tr: 'Merkez bankası likiditesiyle desteklenen özel devralma bulaşıcılığı düşük maliyetle durdurur.',
        az: 'Mərkəzi bank dəstəkli özəl birləşmə yoluxmanı daha az xərclə dayandırır.',
      },
      termsUsed: ['bank-run', 'moral-hazard'],
    },
    {
      id: 'usa-q5-d',
      label: 'D',
      title: {
        en: 'Issue an optimistic White House radio speech insisting banking is "fundamentally sound"',
        tr: 'Müdahale etmeden Beyaz Saray’dan bankaların "temelden sağlam" olduğu konuşması yap',
        az: 'Müdaxilə etmədən bankların "tam sağlam" olduğunu bəyan edən radio çıxışı et',
      },
      description: {
        en: 'Avoid spending cash or angering orthodox bankers—letting reality crush credibility as tellers run out of banknotes.',
        tr: 'Nakit harcamadan ve ortodoksları kızdırmadan sözle güven ver—ancak gerçekler vurunca güvenilirliği ağır yarala.',
        az: 'Xərc çəkmədən sözlə sakitləşdirməyə çalış—lakin banklar bağlandıqca etimadı itir.',
      },
      effects: { liquidity: -10, profitability: -8, marketTrust: -16, risk: 16 },
      feedback: {
        en: 'Citizens switch off their radios and mock official optimism as shuttered bank doors contradict every promise.',
        tr: 'Halk kapalı banka kapılarını görünce resmi iyimserlikle alay eder ve güven hızla çöker.',
        az: 'Bağlı bank qapılarını görən əhali rəsmi nikbinliyə inamını tam itirir.',
      },
      balanceSheetNote: {
        en: 'Hollow jawboning without liquidity backstops permanently damages institutional credibility.',
        tr: 'Likidite desteği olmayan boş söylemler kurumsal güvenilirliği kalıcı biçimde yıkar.',
        az: 'Likvidlik dəstəyi olmayan boş bəyanatlar institusional etibarı dağıdır.',
      },
      termsUsed: ['bank-run', 'deposit-insurance'],
    },
  ],
  'usa-q6-debt-deflation': [
    {
      id: 'usa-q6-c',
      label: 'C',
      title: {
        en: 'Enact mandatory farm & home mortgage principal write-downs shared with lenders',
        tr: 'Çiftçi ve konut ipoteklerinde borç anaparasını bankalarla paylaşarak indir',
        az: 'Fermer və mənzil ipoteka borclarının əsas məbləğini banklarla bölərək azalt',
      },
      description: {
        en: 'Break Irving Fisher’s [[deflationary-spiral|Deflationary Spiral]] via direct [[debt-restructuring|Debt Restructuring]]—sparing families while squeezing bank equity.',
        tr: 'Doğrudan [[debt-restructuring|Borç Yapılandırmasıyla]] [[deflationary-spiral|Deflasyon Sarmalını]] kır—aileleri kurtar ama banka sermayesini sıkıştır.',
        az: 'Birbaşa [[debt-restructuring|Borc Restrukturizasiyası]] ilə [[deflationary-spiral|Deflyasiyanı]] qır—ailələri qoru, amma bank kapitalını sıx.',
      },
      effects: { liquidity: -12, profitability: 10, marketTrust: 8, risk: -6 },
      feedback: {
        en: 'Foreclosure auctions drop sharply across the heartland, though regional mortgage lenders suffer painful capital write-downs.',
        tr: 'İcra mezatları hızla azalır ancak bölgesel ipotek bankaları sert sermaye zararı yazar.',
        az: 'Müsadirələr azalır, lakin ipoteka bankları ciddi kapital itkisi yaşayır.',
      },
      balanceSheetNote: {
        en: 'Orderly principal reductions restore household solvency while transferring near-term losses onto bank balance sheets.',
        tr: 'Düzenli anapara indirimi hanehalkı ödeme gücünü onarır ama kısa vadeli zararı banka bilançolarına yansıtır.',
        az: 'Borc endirimi əhalinin ödəmə qabiliyyətini bərpa edir, amma banklara qısa zərər yazır.',
      },
      termsUsed: ['deflationary-spiral', 'debt-restructuring'],
    },
    {
      id: 'usa-q6-d',
      label: 'D',
      title: {
        en: 'Mandate legal cartel price floors across steel, coal, and farm commodities',
        tr: 'Çelik, kömür ve tarım ürünlerinde yasal kartel taban fiyatları ilan et',
        az: 'Polad, kömür və kənd təsərrüfatı məhsullarında məcburi minimum qiymət karteli qur',
      },
      description: {
        en: 'Try to halt falling prices by suspending antitrust rules—inflating costs for strapped consumers without boosting real demand.',
        tr: 'Rekabet yasasını askıya alıp fiyatları zorla yukarıda tut—ancak gerçek talebi artırmadan tüketici maliyetini yükselt.',
        az: 'Rəqabət qaydalarını dayandırıb qiymətləri süni yüksək saxla—lakin real tələbi artırmadan istehlakçını sıx.',
      },
      effects: { liquidity: 4, profitability: -8, marketTrust: -12, risk: 14 },
      feedback: {
        en: 'Big cartels fix high prices, yet jobless households buy even less—deepening factory output cuts.',
        tr: 'Büyük karteller fiyatları sabitler ancak işsiz haneler daha da az tüketir ve fabrika üretimi daralır.',
        az: 'Kartellər qiyməti yüksəldir, lakin işsiz əhali daha az alır və istehsal daralır.',
      },
      balanceSheetNote: {
        en: 'Artificial cartel price floors restrict output volume rather than curing aggregate demand deficiency.',
        tr: 'Yapay kartel taban fiyatları toplam talep eksikliğini çözmez, aksine üretim hacmini kısar.',
        az: 'Süni qiymət kartelləri tələb çatışmazlığını həll etmir, istehsalı daha da azaldır.',
      },
      termsUsed: ['deflationary-spiral'],
      addFlags: ['usa_tariff_cartels'],
    },
  ],
  'usa-q7-hoover-moratorium': [
    {
      id: 'usa-q7-c',
      label: 'C',
      title: {
        en: 'Swap European war debts for long-term US export purchase commitments',
        tr: 'Avrupa savaş borçlarını uzun vadeli Amerikan malı alım taahhütleriyle takas et',
        az: 'Avropa müharibə borclarını uzunmüddətli Amerika məhsulu alış öhdəliyinə dəyiş',
      },
      description: {
        en: 'Turn uncollectible [[reparations|Reparations]] into creative [[debt-relief|Debt Relief]] tied to American factory orders—irritating strict Treasury hawks.',
        tr: 'Tahsil edilemeyen [[reparations|Tazminatları]] Amerikan fabrika siparişlerine bağlı [[debt-relief|Borç Hafifletmesine]] çevir—ancak Hazine şahinlerini kızdır.',
        az: 'Yığılmayan [[reparations|Təzminatları]] Amerika fabrik sifarişlərinə bağlı [[debt-relief|Borc Güzəştinə]] çevir.',
      },
      effects: { liquidity: -6, profitability: 12, marketTrust: 6, risk: -4 },
      feedback: {
        en: 'European capitals welcome the pragmatic trade-for-debt bridge, reviving orders for Detroit trucks and Pittsburgh steel.',
        tr: 'Avrupa başkentleri ticaret-borç takasını memnuniyetle karşılar ve Amerikan sanayi siparişleri canlanır.',
        az: 'Avropa paytaxtları təklifi qəbul edir və Amerika zavodlarına sifarişlər qayıdır.',
      },
      balanceSheetNote: {
        en: 'Debt-for-trade agreements convert impaired sovereign claims into active export demand.',
        tr: 'Borç karşılığı ticaret anlaşmaları tahsili zor alacakları canlı ihracat talebine dönüştürür.',
        az: 'Borc əvəzinə ticarət sazişləri ölü borcları canlı ixrac tələbinə çevirir.',
      },
      termsUsed: ['reparations', 'debt-relief'],
    },
    {
      id: 'usa-q7-d',
      label: 'D',
      title: {
        en: 'Recall all US bank deposits from Europe immediately to ring-fence Wall Street',
        tr: 'Wall Street’i korumak için Avrupa’daki tüm ABD banka fonlarını derhal geri çağır',
        az: 'Wall Street-i qorumaq üçün Avropadakı bütün ABŞ bank vəsaitlərini dərhal geri çək',
      },
      description: {
        en: 'Pull cash home fast—accelerating [[systemic-contagion|Systemic Contagion]] across Vienna, Berlin, and London that boomerangs onto US exports.',
        tr: 'Nakdi hızla eve çek—ancak Viyana, Berlin ve Londra’da [[systemic-contagion|Sistemik Bulaşıcılığı]] patlatıp ABD ihracatını çökert.',
        az: 'Nağdı tez geri çək—lakin Avropada [[systemic-contagion|Sistemik Yoluxmanı]] sürətləndirib öz ixracını vur.',
      },
      effects: { liquidity: 14, profitability: -14, marketTrust: -14, risk: 16 },
      feedback: {
        en: 'New York banks haul gold home for a week, but the ensuing European collapse freezes transatlantic trade completely.',
        tr: 'New York bankaları bir hafta altın toplar ancak Avrupa’nın çöküşü transatlantik ticareti tamamen dondurur.',
        az: 'Qısa müddətdə qızıl qayıdır, lakin Avropanın çökməsi bütün xarici ticarəti iflic edir.',
      },
      balanceSheetNote: {
        en: 'Beggar-thy-neighbor capital repatriation triggers global contagion that feeds back into domestic output.',
        tr: 'Tek taraflı sermaye geri çekilişi küresel bulaşıcılığı ateşleyerek iç üretimi vurur.',
        az: 'Birtərəfli kapital geriçəkilməsi qlobal böhranı dərinləşdirib daxili iqtisadiyyata zərbə vurur.',
      },
      termsUsed: ['systemic-contagion'],
    },
  ],
  'usa-q8-gold-standard-shock': [
    {
      id: 'usa-q8-c',
      label: 'C',
      title: {
        en: 'Stay on Gold temporarily but impose emergency foreign gold-export controls',
        tr: 'Altın Standardında kal ama yabancı altın çıkışına acil sermaye kontrolü koy',
        az: 'Qızıl Standartda qal, amma xaricə qızıl çıxarışına təcili nəzarət qoy',
      },
      description: {
        en: 'Stop the European gold drain without hiking rates—bending [[gold-standard|Gold Standard]] orthodoxy while unsettling foreign central banks.',
        tr: 'Faiz artırmadan altın çıkışını durdur—ancak [[gold-standard|Altın Standardı]] kurallarını esnetip yabancı merkez bankalarını tedirgin et.',
        az: 'Faiz qaldırmadan qızıl çıxışını dayandır—amma [[gold-standard|Qızıl Standart]] qaydalarını pozaraq xarici etimadı azalt.',
      },
      effects: { liquidity: 12, profitability: 6, marketTrust: -10, risk: 4 },
      feedback: {
        en: 'Gold bullion stays inside New York vaults and domestic loans avoid a rate shock, though Paris and Zurich complain you broke gold convertibility.',
        tr: 'Altın New York kasasında kalır ve iç krediler faiz şokundan kurtulur; ancak Paris ve Zürih konvertibilite ihlaline tepki gösterir.',
        az: 'Qızıl ehtiyatları qorunur və faiz şoku önlənir, lakin xarici mərkəzi banklar etiraz edir.',
      },
      balanceSheetNote: {
        en: 'Capital controls insulate domestic liquidity while sacrificing full international currency convertibility.',
        tr: 'Sermaye kontrolleri iç likiditeyi korur ama tam uluslararası konvertibilite itibarından ödün verir.',
        az: 'Kapital nəzarəti daxili likvidliyi qoruyur, lakin beynəlxalq konvertasiya etibarını azaldır.',
      },
      termsUsed: ['gold-standard', 'monetary-sovereignty'],
    },
    {
      id: 'usa-q8-d',
      label: 'D',
      title: {
        en: 'Monetize silver bullion aggressively (Free Silver) to inflate prices overnight',
        tr: 'Fiyatları bir gecede şişirmek için sınırsız gümüş basımı (Free Silver) ilan et',
        az: 'Qiymətləri sürətlə qaldırmaq üçün məhdudiyyətsiz gümüş emissiyası elan et',
      },
      description: {
        en: 'Delight populist western mining states and debtors—while triggering chaotic currency flight and bond-market turmoil.',
        tr: 'Batı madencilik eyaletlerini ve borçluları sevindir—ancak kaotik kur dalgalanması ve tahvil paniği yarat.',
        az: 'Borcluları və mədən ştatlarını sevindir—lakin istiqraz bazarında xaos və kapital qaçışı yarat.',
      },
      effects: { liquidity: 14, profitability: 10, marketTrust: -18, risk: 16 },
      feedback: {
        en: 'Commodity prices spike sharply on populist euphoria, yet bond yields jump as investors fear uncontrolled currency debasement.',
        tr: 'Emtia fiyatları hızla sıçrar ancak yatırımcılar kontrolsüz devalüasyondan korkarak tahvil satar.',
        az: 'Əmtəə qiymətləri sıçrayır, lakin investorlar nəzarətsiz dəyərdəndüşmədən qorxub istiqrazları satırlar.',
      },
      balanceSheetNote: {
        en: 'Unpredictable bimetallic populism disrupts bond pricing and raises long-term inflation risk premia.',
        tr: 'Öngörülemez gümüş popülizmi tahvil fiyatlamasını bozar ve uzun vadeli enflasyon risk primini yükseltir.',
        az: 'Qeyri-sabit populist emissiya istiqraz bazarını pozur və risk primini artırır.',
      },
      termsUsed: ['deflationary-spiral', 'monetary-sovereignty'],
      addFlags: ['usa_silver_populism'],
    },
  ],
  'usa-q9-revenue-act': [
    {
      id: 'usa-q9-c',
      label: 'C',
      title: {
        en: 'Enact a progressive wealth & luxury surcharge while sparing middle-class consumption',
        tr: 'Orta sınıf tüketimini koruyup yalnızca servet ve lüks tüketime geçici ek vergi koy',
        az: 'Orta təbəqəni qoruyub yalnız böyük sərvət və lüksə müvəqqəti vergi tətbiq et',
      },
      description: {
        en: 'Avoid broad [[fiscal-austerity|Fiscal Austerity]] on mass spending—raising modest budget cash at the cost of business-investment jitters.',
        tr: 'Geniş tabanlı [[fiscal-austerity|Mali Kemer Sıkmadan]] kaçın—bütçeye nefes aç ama iş dünyasının yatırım iştahını soğut.',
        az: 'Geniş [[fiscal-austerity|Fiskal Qənaətdən]] yayın—büdcəyə gəlir gətir, amma biznes sərmayəsini bir az soyut.',
      },
      effects: { liquidity: 8, profitability: -6, marketTrust: 6, risk: -4 },
      feedback: {
        en: 'Working families keep spending power intact and bond deficits narrow modestly, though Wall Street moguls complain bitterly.',
        tr: 'Çalışan ailelerin alım gücü korunur ve açık hafifçe daralır; ancak iş dünyası servet vergisine sert tepki gösterir.',
        az: 'Əhalinin alıcılıq qabiliyyəti qorunur, lakin iri biznes dairələri sərvət vergisinə narazı qalır.',
      },
      balanceSheetNote: {
        en: 'Targeted top-bracket taxes preserve higher marginal-propensity-to-consume demand better than regressive sales taxes.',
        tr: 'Üst gelir dilimine odaklı vergi, tüketim eğilimi yüksek geniş kitlelerin talebini daha az bastırır.',
        az: 'Yüksək gəlirlərə yönəlik vergi kütləvi istehlak tələbini daha az sıxır.',
      },
      termsUsed: ['fiscal-austerity', 'automatic-stabilizers'],
    },
    {
      id: 'usa-q9-d',
      label: 'D',
      title: {
        en: 'Impose a flat 5% national retail sales tax on groceries & basic goods',
        tr: 'Temel gıda ve perakende ürünlere %5 genel ulusal satış vergisi getir',
        az: 'Əsas ərzaq və pərakəndə mallara 5% ümumi satış vergisi tətbiq et',
      },
      description: {
        en: 'Maximize immediate Treasury cash receipts—crushing working-class consumption and fueling fierce street protests.',
        tr: 'Hazine gelirini anında yükselt—ancak dar gelirli tüketimini ezip sokak öfkesini büyüt.',
        az: 'Büdcə gəlirini tez artır—lakin kütləvi istehlakı boğub küçə etirazlarını alovlandır.',
      },
      effects: { liquidity: 14, profitability: -14, marketTrust: -14, risk: 18 },
      feedback: {
        en: 'Treasury cash ticks up briefly, yet families cut food and clothing purchases further and unemployment queues lengthen.',
        tr: 'Hazine nakdi kısa süre artar ancak aileler gıda ve giyim harcamasını daha da kısar ve işsizlik büyür.',
        az: 'Büdcə gəliri qısa artsa da, ailələr xərcləri daha çox kəsir və işsizlik artır.',
      },
      balanceSheetNote: {
        en: 'Regressive consumption taxes during depressions directly shrink aggregate demand and deepen output losses.',
        tr: 'Buhranda regresif tüketim vergileri toplam talebi doğrudan daraltarak üretim kaybını büyütür.',
        az: 'Böhranda reqressiv istehlak vergiləri ümumi tələbi birbaşa azaldır.',
      },
      termsUsed: ['fiscal-austerity'],
    },
  ],
  'usa-q10-glass-steagall': [
    {
      id: 'usa-q10-c',
      label: 'C',
      title: {
        en: 'Direct Fed credit straight into municipal water, school, and transit bonds',
        tr: 'Fed alımlarını doğrudan belediye su, okul ve ulaşım tahvillerine yönlendir',
        az: 'Fed alışlarını birbaşa bələdiyyə məktəb, su və nəqliyyat istiqrazlarına yönəlt',
      },
      description: {
        en: 'Bypass timid commercial banks stuck in a [[liquidity-trap|Liquidity Trap]]—funding local payrolls directly while blurring central bank orthodoxy.',
        tr: '[[liquidity-trap|Likidite Tuzağındaki]] çekingen bankaları aşarak yerel istihdamı fonla—ancak merkez bankası ortodoksisinden uzaklaş.',
        az: '[[liquidity-trap|Likvidlik Tələsindəki]] bankları keçərək yerli layihələri maliyyələşdir—amma ortodoks qaydalardan uzaqlaş.',
      },
      effects: { liquidity: -6, profitability: 14, marketTrust: -4, risk: -6 },
      feedback: {
        en: 'City teachers and bridge crews get paid again almost immediately, though conservative economists question Fed municipal lending.',
        tr: 'Belediye işçileri ve öğretmenler yeniden maaş almaya başlar ancak muhafazakâr iktisatçılar Fed’in yerel tahvil alımını eleştirir.',
        az: 'Yerli layihələr və maaşlar canlanır, lakin mühafizəkar iqtisadçılar Fed-in bu rolunu tənqid edir.',
      },
      balanceSheetNote: {
        en: 'Direct public-sector credit channels break monetary transmission blockages at the cost of quasi-fiscal mission creep.',
        tr: 'Doğrudan yerel tahvil alımı parasal aktarım tıkanmasını aşar ama yarı-mali görev genişlemesi yaratır.',
        az: 'Birbaşa bələdiyyə maliyyələşməsi ötürmə blokunu açır, lakin yarı-fiskal risk yaradır.',
      },
      termsUsed: ['liquidity-trap', 'monetary-transmission'],
    },
    {
      id: 'usa-q10-d',
      label: 'D',
      title: {
        en: 'Cut Fed rates to 0.5% and force commercial banks to lend by executive decree',
        tr: 'Fed faizini %0,5’e indir ve ticari bankaları kararnameyle kredi vermeye zorla',
        az: 'Fed faizini 0.5%-ə endir və bankları fərmanla kredit verməyə məcbur et',
      },
      description: {
        en: 'Try to command [[monetary-transmission|Monetary Transmission]] by force—spooking depositors over forced bad loans.',
        tr: '[[monetary-transmission|Parasal Aktarımı]] zorla çalıştırmaya çalış—ancak zorunlu riskli krediler yüzünden mudileri ürküt.',
        az: '[[monetary-transmission|Pul Ötürməsini]] məcburiyyətlə işə sal—lakin zəif kreditlərə görə əmanətçiləri qorxut.',
      },
      effects: { liquidity: -12, profitability: 8, marketTrust: -14, risk: 16 },
      feedback: {
        en: 'Forced lending pushes credit to shaky borrowers while nervous savers pull deposits out of coerced banks.',
        tr: 'Zorunlu kredi zayıf borçlulara akar; tedirgin mudiler ise baskı altındaki bankalardan mevduat çeker.',
        az: 'Məcburi kreditlər riskli borclulara gedir, əmanətçilər isə pullarını geri çəkirlər.',
      },
      balanceSheetNote: {
        en: 'Coercing bank lending undermines underwriting discipline and weakens depositor trust.',
        tr: 'Bankaları kredi vermeye zorlamak kredi değerlendirme disiplinini ve mudi güvenini bozar.',
        az: 'Məcburi kreditləşmə bank intizamını və əmanətçi etibarını pozur.',
      },
      termsUsed: ['monetary-transmission'],
    },
  ],
  'usa-q11-bonus-army': [
    {
      id: 'usa-q11-c',
      label: 'C',
      title: {
        en: 'Offer low-interest veteran farm/home loans backed by future 1945 bonus certificates',
        tr: '1945 ikramiye sertifikaları teminatıyla gazilere düşük faizli ev/çiftlik kredisi aç',
        az: '1945 sertifikatları girovu ilə veteranlara ucuz ev və təsərrüfat krediti ver',
      },
      description: {
        en: 'Deliver dignified relief without blowing the federal budget—requiring administrative time and leaving radical marchers partly unsatisfied.',
        tr: 'Bütçeyi patlatmadan onurlu destek sağla—ancak idari maliyet üstlen ve radikal grupların kısmi tepkisini göze al.',
        az: 'Büdcəni aşmadan dəstək ver—lakin inzibati xərc çək və bəzi qrupların narazılığını qəbul et.',
      },
      effects: { liquidity: -8, profitability: 8, marketTrust: 10, risk: -8 },
      feedback: {
        en: 'Most veterans accept the collateralized certificates peacefully and return home, avoiding bloodshed on Pennsylvania Avenue.',
        tr: 'Gazilerin büyük çoğunluğu teminatlı kredi çözümünü barışçıl biçimde kabul eder ve başkentte çatışma yaşanmaz.',
        az: 'Veteranların əksəriyyəti təklifi sakit qəbul edir və paytaxtda toqquşmanın qarşısı alınır.',
      },
      balanceSheetNote: {
        en: 'Collateralized benefit advances smooth household liquidity with modest fiscal cost.',
        tr: 'Teminatlı hak avansları makul bütçe maliyetiyle hanehalkı likiditesini rahatlatır.',
        az: 'Girovlu avanslar münasib büdcə xərci ilə əhalinin vəziyyətini yüngülləşdirir.',
      },
      termsUsed: ['keynesian-stimulus', 'fiscal-multiplier'],
    },
    {
      id: 'usa-q11-d',
      label: 'D',
      title: {
        en: 'Pay the full $2.4B veterans’ bonus immediately in unbacked cash',
        tr: '2,4 milyar dolarlık tüm gazi ikramiyesini karşılıksız nakit olarak hemen öde',
        az: '2.4 milyard dollarlıq bütün veteran bonusunu təminatsız nağd pulla dərhal ödə',
      },
      description: {
        en: 'Win overwhelming street cheers overnight—triggering a massive Treasury funding shock and gold outflows.',
        tr: 'Bir gecede sokaklarda büyük alkış topla—ancak devasa Hazine açık şoku ve altın çıkışı riski al.',
        az: 'Bir gecədə böyük populyarlıq qazan—lakin kəskin büdcə şoku və qızıl axını riskini aç.',
      },
      effects: { liquidity: -18, profitability: 12, marketTrust: -8, risk: 16 },
      feedback: {
        en: 'Veterans celebrate wildly and local retail jumps, yet Treasury bond yields spike sharply on deficit fears.',
        tr: 'Gaziler coşkuyla kutlama yapar ve perakende canlanır ancak bütçe açığı korkusuyla Hazine faizleri sıçrar.',
        az: 'Veteranlar sevinir və ticarət canlanır, lakin kəsir qorxusundan istiqraz faizləri sıçrayır.',
      },
      balanceSheetNote: {
        en: 'Unfunded lump-sum payouts spark temporary consumption surges while destabilizing sovereign debt markets.',
        tr: 'Karşılıksız toplu ödemeler geçici tüketim sıçraması yaratır ama borç piyasalarını sarsar.',
        az: 'Mənbəsiz kütləvi ödənişlər müvəqqəti canlanma versə də, dövlət borc bazarını sarsıdır.',
      },
      termsUsed: ['fiscal-multiplier'],
    },
  ],
  'usa-q12-new-deal-charter': [
    {
      id: 'usa-q12-c',
      label: 'C',
      title: {
        en: 'Combine FDIC Deposit Insurance & Glass-Steagall separation with moderate balanced budgets',
        tr: 'FDIC mevduat sigortası ve banka ayrımını dengeli bütçe disipliniyle birleştir',
        az: 'FDIC əmanət sığortası və bank islahatını tarazlı büdcə intizamı ilə birləşdir',
      },
      description: {
        en: 'Repair banking architecture via [[deposit-insurance|Deposit Insurance]] without massive deficits—delivering steadier but slower industrial recovery.',
        tr: 'Devasa bütçe açıkları vermeden [[deposit-insurance|Mevduat Sigortasıyla]] bankacılığı onar—ancak daha yavaş bir sanayi toparlanmasını kabul et.',
        az: 'Böyük kəsirlər olmadan [[deposit-insurance|Əmanət Sığortası]] ilə bankları bərpa et—amma daha yavaş sənaye artımını qəbul et.',
      },
      effects: { liquidity: 10, profitability: 6, marketTrust: 12, risk: -10 },
      feedback: {
        en: 'Bank runs end permanently and bond markets applaud your fiscal restraint, though job creation ramps up more gradually than under massive public works.',
        tr: 'Banka hücumları kalıcı biçimde biter ve tahvil piyasaları mali disiplini alkışlar; ancak istihdam artışı daha kademeli ilerler.',
        az: 'Bank panikaları birdəfəlik bitir, lakin məşğulluq artımı daha yavaş gedir.',
      },
      balanceSheetNote: {
        en: 'Institutional banking reform plus disciplined fiscal pacing builds durable confidence with lower debt ratios.',
        tr: 'Kurumsal bankacılık reformu ve mali disiplin daha düşük borçla kalıcı güven inşa eder.',
        az: 'Bank islahatı və büdcə intizamı daha az borcla davamlı etimad qurur.',
      },
      termsUsed: ['deposit-insurance'],
    },
    {
      id: 'usa-q12-d',
      label: 'D',
      title: {
        en: 'Nationalize Wall Street banks & impose wartime price/wage controls nationwide',
        tr: 'Wall Street bankalarını kamulaştır ve ülke çapında fiyat-ücret kontrolü ilan et',
        az: 'Wall Street banklarını milliləşdir və ölkə üzrə qiymət-əməkhaqqı nəzarəti tətbiq et',
      },
      description: {
        en: 'Seize total command over credit and jobs immediately—sparking constitutional battles and private capital flight.',
        tr: 'Kredi ve istihdamda tam devlet kontrolü kur—ancak anayasal krizleri ve özel sermaye kaçışını göze al.',
        az: 'Kredit və iş yerlərində tam dövlət nəzarəti qur—lakin kapital qaçışı və hüquqi böhran riski al.',
      },
      effects: { liquidity: -10, profitability: 8, marketTrust: -18, risk: 16 },
      feedback: {
        en: 'Emergency state jobs open fast, yet private investment freezes completely amid Supreme Court challenges.',
        tr: 'Kamu istihdamı hızla açılır ancak anayasal davalar ortasında özel sektör yatırımları tamamen donar.',
        az: 'Dövlət işləri tez açılır, lakin özəl sərmayə tamamilə dayanır.',
      },
      balanceSheetNote: {
        en: 'Sudden financial nationalization suppresses private capital formation and creates institutional uncertainty.',
        tr: 'Ani finansal kamulaştırma özel sermaye oluşumunu bastırır ve kurumsal belirsizlik doğurur.',
        az: 'Qəfil milliləşdirmə özəl kapital yığımını dayandırır və qeyri-müəyyənlik yaradır.',
      },
      termsUsed: ['keynesian-stimulus'],
    },
  ],

  // ==========================================================================
  // 1929 REPUBLIC OF TÜRKİYE (12 Quarters -> 4 Choices Each)
  // ==========================================================================
  'tr-q1-tariff-autonomy': [
    {
      id: 'tr-q1-c',
      label: 'C',
      title: {
        en: 'Enact selective tariffs: high duties on luxury goods, zero duty on industrial machines',
        tr: 'Seçici tarife uygula: lüks tüketime yüksek vergi, sanayi makinesine sıfır gümrük',
        az: 'Seçici tarif tətbiq et: lüks mallara yüksək rüsum, zavod avadanlığına sıfır rüsum',
      },
      description: {
        en: 'Use newly won [[tariff-autonomy|Tariff Autonomy]] surgically to shrink the [[trade-deficit|Trade Deficit]] while keeping factory equipment affordable—raising moderate customs revenue.',
        tr: '[[tariff-autonomy|Gümrük Özerkliğini]] cerrahi biçimde kullan; [[trade-deficit|Dış Ticaret Açığını]] daraltıp makine ithalatını ucuz tut—ancak kısa vadede daha az gümrük geliri kabul et.',
        az: '[[tariff-autonomy|Gömrük Muxtariyyətini]] ağılla istifadə et; [[trade-deficit|Ticarət Kəsirini]] azaldıb avadanlıq idxalını ucuz saxla.',
      },
      effects: { liquidity: 8, profitability: 10, marketTrust: 6, risk: -6 },
      feedback: {
        en: 'Luxury perfume and silk imports drop sharply while Anatolian textile workshops import modern looms duty-free.',
        tr: 'Lüks ithalat hızla düşerken Anadolu atölyeleri modern tezgâhları gümrüksüz getirmeye başlar.',
        az: 'Lüks idxal kəskin düşür, yerli fabriklər isə müasir dəzgahları rüsumsuz gətirir.',
      },
      balanceSheetNote: {
        en: 'Differentiated tariff schedules curb consumer deficits while lowering capital-goods investment costs.',
        tr: 'Farklılaştırılmış tarife tüketim açığını kısarken sermaye malı yatırım maliyetini düşürür.',
        az: 'Fərqləndirilmiş tarif istehlak kəsirini azaldır və avadanlıq sərmayəsini ucuzlaşdırır.',
      },
      termsUsed: ['tariff-autonomy', 'trade-deficit'],
    },
    {
      id: 'tr-q1-d',
      label: 'D',
      title: {
        en: 'Impose a sudden total ban on all foreign consumer imports overnight',
        tr: 'Bir gecede tüm yabancı tüketim mallarına kesin ithalat yasağı koy',
        az: 'Bir gecədə bütün xarici istehlak mallarının idxalını tam qadağan et',
      },
      description: {
        en: 'Slam the [[trade-deficit|Trade Deficit]] shut immediately—sparking coastal smuggling networks and urban shortages of medicine and cloth.',
        tr: '[[trade-deficit|Dış Ticaret Açığını]] anında sıfırla—ancak kıyı kaçakçılığını ve şehirlerde temel mal kıtlığını göze al.',
        az: '[[trade-deficit|Ticarət Kəsirini]] dərhal bağla—lakin qaçaqmalçılıq və şəhər qıtlığı riskini gözə al.',
      },
      effects: { liquidity: 16, profitability: -10, marketTrust: -12, risk: 14 },
      feedback: {
        en: 'FX outflows stop cold, yet urban shelves empty quickly and smuggling boats thrive along Aegean coves.',
        tr: 'Döviz çıkışı anında durur ancak şehir rafları boşalır ve Ege kıyılarında kaçakçılık patlar.',
        az: 'Valyuta çıxışı dayanır, lakin mağazalarda qıtlıq və qaçaqmalçılıq baş qaldırır.',
      },
      balanceSheetNote: {
        en: 'Blanket import bans protect reserves briefly while creating severe domestic supply bottlenecks and black markets.',
        tr: 'Genel ithalat yasakları rezervi kısa süre korur ama iç arz darboğazı ve karaborsa doğurur.',
        az: 'Ümumi idxal qadağaları qısa müddətdə ehtiyatı qoruyur, amma qara bazar yaradır.',
      },
      termsUsed: ['trade-deficit'],
      addFlags: ['tr_barter_monopoly'],
    },
  ],
  'tr-q2-tpkk-law': [
    {
      id: 'tr-q2-c',
      label: 'C',
      title: {
        en: 'Create a bankers’ FX consortium (Bankalar Konsorsiyumu) to smooth seasonal currency swings',
        tr: 'Mevsimsel kur dalgalarını yumuşatmak için Bankalar Döviz Konsorsiyumu kur',
        az: 'Mövsümi məzənnə dalğalarını yumşaltmaq üçün Banklar Valyuta Konsorsiumu yarat',
      },
      description: {
        en: 'Pool national and foreign bank liquidity before full [[capital-controls|Capital Controls]]—steadying the Lira while giving foreign banks temporary leverage.',
        tr: 'Katı [[capital-controls|Sermaye Kontrolü]] öncesi banka likiditesini havuzda topla—Lirayı dengele ama yabancı bankalara geçici pazarlık gücü ver.',
        az: 'Sərt [[capital-controls|Kapital Nəzarəti]] əvəzinə bank konsorsiumu qur—Liranı sabitləşdir, amma xarici bankların təsirini qəbul et.',
      },
      effects: { liquidity: 10, profitability: 4, marketTrust: -4, risk: -6 },
      feedback: {
        en: 'The winter FX panic cools down smoothly in Galata, though foreign banks demand steep fees for keeping the pool liquid.',
        tr: 'Galata’daki kış döviz paniği sakinleşir ancak yabancı bankalar havuz için yüksek komisyon talep eder.',
        az: 'Valyuta panikası sakitləşir, lakin xarici banklar xidmət üçün yüksək komissiya istəyir.',
      },
      balanceSheetNote: {
        en: 'Historical 1930 Turkish Banking Consortium bridged the gap until TCMB opened, trading fee costs for exchange stability.',
        tr: 'Tarihi 1930 Bankalar Konsorsiyumu TCMB kurulana kadar köprü görevi gördü; komisyon maliyetiyle kur istikrarı sağladı.',
        az: 'Banklar konsorsiumu Mərkəzi Bank qurulana qədər məzənnə körpüsü rolunu oynadı.',
      },
      termsUsed: ['capital-controls', 'exchange-rate-peg'],
    },
    {
      id: 'tr-q2-d',
      label: 'D',
      title: {
        en: 'Confiscate private citizen gold jewelry & foreign banknotes by emergency decree',
        tr: 'Acil kararnameyle vatandaşların elindeki tüm altın ve dövize el koy',
        az: 'Fövqəladə fərmanla əhalinin əlindəki qızıl və valyutanı müsadirə et',
      },
      description: {
        en: 'Refill state vaults rapidly—shattering public trust and driving savings underground.',
        tr: 'Devlet kasasını hızla doldur—ancak vatandaş güvenini yıkıp tasarrufları yeraltına it.',
        az: 'Dövlət xəzinəsini tez doldur—lakin əhalinin etibarını dağıdıb yığımları gizlətməyə sövq et.',
      },
      effects: { liquidity: 20, profitability: -10, marketTrust: -22, risk: 18 },
      feedback: {
        en: 'Gold bars enter Ankara’s vault, yet families bury heirloom coins in gardens and merchant deposits flee the banking system.',
        tr: 'Kasaya altın girer ancak aileler birikimlerini toprağa gömer ve ticari mevduatlar bankacılık sisteminden çekilir.',
        az: 'Xəzinəyə qızıl daxil olur, lakin əhali yığımlarını banklardan çəkib gizlədir.',
      },
      balanceSheetNote: {
        en: 'Coercive asset seizures destroy property-rights trust and cause lasting financial disintermediation.',
        tr: 'Zorla varlık müsaderesi mülkiyet güvenini yıkar ve uzun süreli finansal kaçış yaratır.',
        az: 'Məcburi müsadirə mülkiyyət etibarını sarsıdır və bank sistemindən qaçış yaradır.',
      },
      termsUsed: ['capital-flight'],
      addFlags: ['tr_emergency_levy'],
    },
  ],
  'tr-q3-founding-tcmb': [
    {
      id: 'tr-q3-c',
      label: 'C',
      title: {
        en: 'Co-fund TCMB by offering public citizen shares alongside domestic national banks',
        tr: 'TCMB sermayesini yerli bankalar ve vatandaşlara açık hisse halka arzıyla topla',
        az: 'TCMB kapitalını yerli banklar və vətəndaşlara açıq səhm satışı ilə topla',
      },
      description: {
        en: 'Achieve [[monetary-sovereignty|Monetary Sovereignty]] with lower Treasury cash drain—requiring careful governance between state and private shareholders.',
        tr: 'Hazine nakdini daha az zorlayarak [[monetary-sovereignty|Parasal Egemenliği]] kur—ancak karma hissedar yapısının yönetim dengesini koru.',
        az: 'Büdcəni az yükləyərək [[monetary-sovereignty|Pul Suverenliyini]] qur—amma qarışıq idarəetmə tarazlığını qoru.',
      },
      effects: { liquidity: 4, profitability: 6, marketTrust: 14, risk: -6 },
      feedback: {
        en: 'Citizens and chambers of commerce proudly buy TCMB shares, anchoring a historic independent [[central-bank-charter|Central Bank Charter]].',
        tr: 'Vatandaşlar ve ticaret odaları gururla TCMB hisselerine katılır; bağımsız [[central-bank-charter|Merkez Bankası Yasası]] güçlü temelle açılır.',
        az: 'Vətəndaşlar və palatalar TCMB səhmlərinə qatılır və müstəqil mərkəzi bank qurulur.',
      },
      balanceSheetNote: {
        en: 'Broad domestic ownership strengthens central bank legitimacy while preserving state gold liquidity.',
        tr: 'Geniş yurt içi ortaklık yapısı merkez bankası meşruiyetini güçlendirirken Hazine nakdini korur.',
        az: 'Geniş yerli səhmdarlıq mərkəzi bankın legitimliyini gücləndirir və xəzinəni qoruyur.',
      },
      termsUsed: ['central-bank-charter', 'monetary-sovereignty'],
      addFlags: ['founded_tcmb'],
    },
    {
      id: 'tr-q3-d',
      label: 'D',
      title: {
        en: 'Place money printing directly inside the Ministry of Finance without an independent bank',
        tr: 'Bağımsız banka kurmadan para basma yetkisini doğrudan Maliye Bakanlığına bağla',
        az: 'Müstəqil bank yaratmadan pul çapını birbaşa Maliyyə Nazirliyinə bağla',
      },
      description: {
        en: 'Save charter capital today and gain direct fiscal funding—sacrificing institutional credibility and inviting inflation fears.',
        tr: 'Kuruluş sermayesinden tasarruf et ve bütçeye doğrudan para basma gücü ver—ancak kurumsal güveni ve enflasyon disiplinini zedele.',
        az: 'Quruluş xərcindən qənaət et—lakin institusional etibarı və inflyasiya intizamını zədələ.',
      },
      effects: { liquidity: 14, profitability: -6, marketTrust: -16, risk: 16 },
      feedback: {
        en: 'Ankara saves gold upfront, yet Galata merchants immediately fear paper-money printing and push exchange rates up.',
        tr: 'Ankara başlangıç altını tasarruf eder ancak Galata piyasası karşılıksız emisyon korkusuyla kuru yukarı iter.',
        az: 'İlkin xərc azalır, lakin bazarlar nəzarətsiz emissiyadan qorxub məzənnəyə təzyiq göstərir.',
      },
      balanceSheetNote: {
        en: 'Subordinating money issuance directly to the Treasury undermines currency trust and monetary anchoring.',
        tr: 'Emisyonu doğrudan Hazineye bağlamak para birimine duyulan güveni zedeler.',
        az: 'Pul buraxılışını birbaşa büdcəyə tabe etmək valyuta etimadını zəiflədir.',
      },
      termsUsed: ['monetary-sovereignty'],
    },
  ],
  'tr-q4-ottoman-debt': [
    {
      id: 'tr-q4-c',
      label: 'C',
      title: {
        en: 'Offer to settle Ottoman installments in Anatolian tobacco, chrome & grain exports',
        tr: 'Osmanlı borç taksitlerini döviz yerine tütün, krom ve tahıl ihracatıyla ödemeyi öner',
        az: 'Osmanlı borc ödənişlərini valyuta əvəzinə tütün, xrom və taxıl ixracı ilə təklif et',
      },
      description: {
        en: 'Protect scarce gold while honoring [[sovereign-solvency|Sovereign Solvency]] creatively—requiring steep price discounts to persuade Paris creditors.',
        tr: 'Kıt altını koruyarak [[sovereign-solvency|Devlet Ödeme Gücünü]] göster—ancak Paris alacaklılarını ikna etmek için ihracat fiyatında iskonto ver.',
        az: 'Qıt qızılı qoruyaraq borcu əmtəə ilə ödə—amma Paris kreditorlarını razı salmaq üçün qiymət güzəşti et.',
      },
      effects: { liquidity: 12, profitability: -8, marketTrust: 8, risk: -6 },
      feedback: {
        en: 'French bondholders accept partial in-kind commodity settlements, sparing TCMB gold vaults while trimming farmer export margins.',
        tr: 'Fransız tahvil sahipleri kısmi mal karşılığı ödemeyi kabul eder; altın korunur ama ihracat marjı daralır.',
        az: 'Kreditorlar qismən əmtəə ödənişini qəbul edir; qızıl qorunur, amma ixrac marjası azalır.',
      },
      balanceSheetNote: {
        en: 'Commodity-linked debt service preserves hard-currency reserves during severe terms-of-trade shocks.',
        tr: 'Emtiaya dayalı borç ödemesi ticaret hadleri şokunda döviz rezervini korur.',
        az: 'Əmtəə ilə borc ödənişi ticarət şokunda valyuta ehtiyatlarını qoruyur.',
      },
      termsUsed: ['sovereign-solvency', 'terms-of-trade'],
    },
    {
      id: 'tr-q4-d',
      label: 'D',
      title: {
        en: 'Unilaterally repudiate all Ottoman debts forever without negotiating with Paris',
        tr: 'Paris ile müzakere etmeden tüm Osmanlı borçlarını tek taraflı tamamen reddet',
        az: 'Parislə danışıqsız bütün Osmanlı borclarını birtərəfli ləğv et',
      },
      description: {
        en: 'Save maximum gold immediately and spark nationalist applause—while getting locked out of European machinery trade credits.',
        tr: 'Anında altın tasarrufu ve iç coşku sağla—ancak Avrupa ticaret kredilerine ve makine tedarikine tamamen kapan.',
        az: 'Dərhal qızıl qoru—lakin Avropa ticarət kreditlərindən və avadanlıq bazarından təcrid ol.',
      },
      effects: { liquidity: 18, profitability: -10, marketTrust: -14, risk: 18 },
      feedback: {
        en: 'Gold stays in Ankara, yet European courts threaten to seize Turkish export ships docked in Marseille and Genoa.',
        tr: 'Altın Ankara’da kalır ancak Avrupa mahkemeleri Marsilya ve Cenova’daki Türk ticaret gemilerine haciz tehdidi çıkarır.',
        az: 'Qızıl Ankarada qalır, lakin Avropa məhkəmələri xarici limanlardakı gəmilərə həbs təhlükəsi yaradır.',
      },
      balanceSheetNote: {
        en: 'Hostile sovereign repudiation isolates an industrializing nation from vital trade credit and machinery imports.',
        tr: 'Tek taraflı borç reddi sanayileşen bir ülkeyi hayati ticaret kredilerinden ve makine ithalatından koparır.',
        az: 'Birtərəfli borc imtinası ölkəni xarici ticarət kreditlərindən təcrid edir.',
      },
      termsUsed: ['debt-moratorium', 'sovereign-solvency'],
      addFlags: ['tr_foreign_concession'],
    },
  ],
  'tr-q5-crop-collapse': [
    {
      id: 'tr-q5-c',
      label: 'C',
      title: {
        en: 'Build state grain silos & issue tradable warehouse receipts so farmers wait for better prices',
        tr: 'Devlet tahıl siloları kur ve çiftçiye sezon dışı satabilmesi için makbuz senedi ver',
        az: 'Dövlət taxıl anbarları qur və fermerlərə yüksək qiyməti gözləmək üçün anbar qəbzi ver',
      },
      description: {
        en: 'Strengthen rural [[terms-of-trade|Terms of Trade]] structurally without open-ended [[agricultural-subsidies|Subsidies]]—taking moderate construction outlays today.',
        tr: 'Sınırsız [[agricultural-subsidies|Sübvansiyon]] yerine silo altyapısıyla köylüyü koru—bugün yatırım harca ama uzun vadeli çözüm kur.',
        az: 'Sərhədsiz subsidiya əvəzinə anbar infrastrukturu ilə fermerləri qoru—bu gün sərmayə qoy.',
      },
      effects: { liquidity: -12, profitability: 10, marketTrust: 10, risk: -8 },
      feedback: {
        en: 'Farmers stop dumping harvests at harvest-week firesale prices, though villages still wait impatiently for cash this winter.',
        tr: 'Çiftçiler hasat haftasında zararına satış yapmaktan kurtulur; ancak kış nakdi için biraz sabır gerekir.',
        az: 'Fermerlər məhsulu ucuz satmaq məcburiyyətindən qurtulur, lakin nağd dönüşü bir qədər vaxt aparır.',
      },
      balanceSheetNote: {
        en: 'Storage infrastructure reduces seasonal price collapse and improves agricultural market efficiency.',
        tr: 'Depolama altyapısı mevsimsel fiyat çöküşünü yumuşatarak tarım piyasasını güçlendirir.',
        az: 'Anbar infrastrukturu mövsümi qiymət çöküşünü yumşaldır.',
      },
      termsUsed: ['agricultural-subsidies', 'terms-of-trade'],
    },
    {
      id: 'tr-q5-d',
      label: 'D',
      title: {
        en: 'Levy an emergency urban salary surtax (Buhran Vergisi) to fund rural bailouts',
        tr: 'Kırsal kurtarmayı finanse etmek için şehirli maaşlarına ağır Buhran Vergisi koy',
        az: 'Kənd dəstəyini maliyyələşdirmək üçün şəhər maaşlarına ağır Böhran Vergisi tətbiq et',
      },
      description: {
        en: 'Keep the central budget balanced while helping farmers—squeezing urban civil servants and dampening city retail.',
        tr: 'Bütçeyi denk tutup köylüyü kurtar—ancak şehirli memur ve işçilerin alım gücünü sertçe kıs.',
        az: 'Büdcəni taraz saxlayıb kəndə dəstək ver—amma şəhər işçilərinin gəlirini kəskin azalt.',
      },
      effects: { liquidity: 8, profitability: -10, marketTrust: -8, risk: -6 },
      feedback: {
        en: 'Anatolian villages stabilize without deficit spending, yet Istanbul and Ankara shopkeepers suffer from shrinking urban paychecks.',
        tr: 'Anadolu köyleri bütçe açığı olmadan nefes alır ancak İstanbul ve Ankara esnafı daralan şehirli maaşlarından etkilenir.',
        az: 'Kəndlər nəfəs alır, lakin şəhər ticarəti azalan maaşlara görə zəifləyir.',
      },
      balanceSheetNote: {
        en: 'Redistributive crisis surtaxes protect fiscal balance while transferring demand contraction to urban households.',
        tr: 'Yeniden dağıtıcı kriz vergileri bütçeyi dengeler ama talep daralmasını kentli hanelere aktarır.',
        az: 'Böhran vergiləri büdcəni qoruyur, amma tələb daralmasını şəhərlərə ötürür.',
      },
      termsUsed: ['agricultural-subsidies'],
      addFlags: ['tr_emergency_levy'],
    },
  ],
  'tr-q6-clearing-quotas': [
    {
      id: 'tr-q6-c',
      label: 'C',
      title: {
        en: 'Charter a semi-public Export Marketing Union to barter tobacco directly for German rails',
        tr: 'Tütünü doğrudan Alman ray ve lokomotifiyle takas eden İhracat Birliği kur',
        az: 'Tütünü birbaşa alman rels və lokomotivləri ilə dəyişən İxrac Birliyi yarat',
      },
      description: {
        en: 'Improve [[balance-of-trade|Balance of Trade]] through direct commodity-for-capital-goods barter—leaving smaller private exporters complaining of red tape.',
        tr: 'Doğrudan mal-makine takasıyla [[balance-of-trade|Ticaret Dengesini]] güçlendir—ancak küçük özel ihracatçıların bürokrasi tepkisini göze al.',
        az: 'Birbaşa əmtəə-avadanlıq barterı ilə [[balance-of-trade|Ticarət Balansını]] gücləndir—amma kiçik ixracatçıların narazılığını gözə al.',
      },
      effects: { liquidity: 8, profitability: 10, marketTrust: -6, risk: -4 },
      feedback: {
        en: 'Anatolian tobacco clears directly for steel rails without a single gold coin leaving Ankara, though İzmir brokers grumble at state oversight.',
        tr: 'Tek bir altın çıkmadan tütün karşılığı çelik ray gelir ancak İzmirli komisyoncular devlet denetiminden yakınır.',
        az: 'Qızıl çıxmadan tütün qarşılığında dəmir yolu avadanlığı gəlir, lakin yerli vasitəçilər narazı qalır.',
      },
      balanceSheetNote: {
        en: 'Direct barter treaties preserve FX reserves during global trade freezes while increasing administrative friction.',
        tr: 'Doğrudan takas anlaşmaları küresel donmada dövizi korur ama idari sürtünmeyi artırır.',
        az: 'Birbaşa barter sazişləri valyutanı qoruyur, lakin inzibati bürokratiyanı artırır.',
      },
      termsUsed: ['balance-of-trade', 'tariff-autonomy'],
      addFlags: ['tr_barter_monopoly'],
    },
    {
      id: 'tr-q6-d',
      label: 'D',
      title: {
        en: 'Auction import quota permits to the highest-bidding Istanbul merchant syndicates',
        tr: 'İthalat kota izinlerini en yüksek bedeli veren İstanbul tüccarlarına açık artırmayla sat',
        az: 'İdxal kvota icazələrini ən yüksək ödəyən tacir sindikatlarına hərracla sat',
      },
      description: {
        en: 'Raise quick Treasury cash from quota scarcity—driving up urban consumer prices and fueling monopoly resentment.',
        tr: 'Kota kıtlığından anında Hazine geliri topla—ancak kent fiyatlarını şişirip tekel öfkesi yarat.',
        az: 'Kvota qıtlığından tez büdcə gəliri yığ—lakin qiymətləri şişirdib inhisar narazılığı yarat.',
      },
      effects: { liquidity: 16, profitability: -8, marketTrust: -14, risk: 12 },
      feedback: {
        en: 'Auction proceeds swell budget cash, yet winning syndicates mark up imported sugar and tools sharply.',
        tr: 'İhale geliri bütçeyi şişirir ancak kotayı alan gruplar ithal şeker ve alet fiyatlarını sertçe yükseltir.',
        az: 'Hərrac büdcəyə pul gətirir, lakin qalib qruplar idxal mallarını kəskin bahalaşdırır.',
      },
      balanceSheetNote: {
        en: 'Quota auctions capture tariff rents for the Treasury while passing higher markups directly to consumers.',
        tr: 'Kota ihaleleri rantı Hazineye aktarır ancak yüksek fiyat yükünü doğrudan tüketiciye yansıtır.',
        az: 'Kvota hərracları büdcəyə gəlir gətirsə də, qiymət yükünü istehlakçıya ötürür.',
      },
      termsUsed: ['tariff-autonomy'],
    },
  ],
  'tr-q7-statism-pivot': [
    {
      id: 'tr-q7-c',
      label: 'C',
      title: {
        en: 'Channel capital through İş Bankası mixed public-private industrial partnerships',
        tr: 'Sanayileşmeyi İş Bankası öncülüğünde kamu-özel karma ortaklıklarla yürüt',
        az: 'Sənayeləşməni İş Bankı vasitəsilə dövlət-özəl qarışıq tərəfdaşlıqla apar',
      },
      description: {
        en: 'Pursue [[import-substitution|Import Substitution]] with commercial bank discipline—achieving steadier efficiency at a slower scale than full state mills.',
        tr: 'Ticari banka disipliniyle [[import-substitution|İthal İkamesi]] yürüt—daha verimli ama tam devlet fabrikalarından daha yavaş ölçeklenmeyi kabul et.',
        az: 'Kommersiya bankı intizamı ilə [[import-substitution|İdxal Əvəzləməsi]] apar—daha səmərəli, amma daha yavaş miqyasla.',
      },
      effects: { liquidity: -8, profitability: 12, marketTrust: 10, risk: -4 },
      feedback: {
        en: 'Celal Bayar’s banking model launches profitable sugar and glass ventures with clean balance sheets, though remote eastern provinces wait longer.',
        tr: 'Celal Bayar’ın bankacılık modeli kârlı şeker ve cam girişimleri kurar; ancak doğu illerine yatırım biraz daha yavaş ulaşır.',
        az: 'Bank modeli gəlirli zavodlar qurur, lakin ucqar bölgələrə sərmayə daha yavaş çatır.',
      },
      balanceSheetNote: {
        en: 'Mixed public-private industrial banks blend commercial discipline with strategic national development.',
        tr: 'Kamu-özel karma sanayi bankaları ticari disiplin ile ulusal kalkınmayı dengeler.',
        az: 'Dövlət-özəl tərəfdaşlıq kommersiya intizamını milli inkişafla birləşdirir.',
      },
      termsUsed: ['import-substitution', 'capital-goods'],
      addFlags: ['statism_industrial_plan'],
    },
    {
      id: 'tr-q7-d',
      label: 'D',
      title: {
        en: 'Grant 25-year foreign industrial concessions to European cartels to save domestic gold',
        tr: 'Yerli altın harcamamak için Avrupa şirketlerine 25 yıllık fabrika imtiyazı ver',
        az: 'Yerli qızıl xərcləməmək üçün Avropa şirkətlərinə 25 illik zavod imtiyazı ver',
      },
      description: {
        en: 'Bring in [[capital-goods|Capital Goods]] without budget strain—reviving bitter memories of Ottoman capitulations.',
        tr: 'Bütçeyi zorlamadan [[capital-goods|Sermaye Malı]] getir—ancak Osmanlı kapitülasyonlarını hatırlatan sert siyasi tepkiyi göze al.',
        az: 'Büdcəni yükləmədən avadanlıq cəlb et—lakin milli suverenliklə bağlı kəskin etirazı gözə al.',
      },
      effects: { liquidity: 12, profitability: 8, marketTrust: -20, risk: 14 },
      feedback: {
        en: 'Foreign plants break ground quickly, yet Ankara’s press erupts against surrendering industrial sovereignty to foreign syndicates.',
        tr: 'Yabancı tesisler hızla kurulur ancak Ankara basını sanayi egemenliğinin devredilmesine sert tepki gösterir.',
        az: 'Xarici zavodlar tez qurulur, lakin cəmiyyətdə sənaye suverenliyinin itirilməsinə qarşı kəskin etiraz yaranır.',
      },
      balanceSheetNote: {
        en: 'Long-term foreign monopolies conserve initial fiscal outlays at a heavy cost to domestic autonomy and trust.',
        tr: 'Uzun vadeli yabancı tekeller ilk bütçe harcamasını azaltır ama ulusal özerkliği ve güveni ağır zedeler.',
        az: 'Uzunmüddətli xarici imtiyazlar ilkin xərci azaldır, amma suveren etibarı zədələyir.',
      },
      termsUsed: ['capital-goods'],
      addFlags: ['tr_foreign_concession'],
    },
  ],
  'tr-q8-sterling-shock': [
    {
      id: 'tr-q8-c',
      label: 'C',
      title: {
        en: 'Adopt a managed trade-weighted currency basket (50% Franc, 50% Sterling)',
        tr: 'Ticaret ağırlıklı karma kur sepeti uygula (%50 Fransız Frangı, %50 Sterlin)',
        az: 'Ticarət çəkili qarışıq valyuta səbəti tətbiq et (50% Frank, 50% Sterlinq)',
      },
      description: {
        en: 'Split the difference between the [[gold-standard|Gold Standard]] Franc and floating Sterling—smoothing exporter shock at higher central-bank management complexity.',
        tr: '[[gold-standard|Altın Standardı]] Frangı ile dalgalanan Sterlin arasında denge kur—ihracat şokunu yumuşat ama teknik rezerv yönetimini zorlaştır.',
        az: 'Qızıl Frankı ilə Sterlinq arasında tarazlıq qur—ixrac şokunu yumşalt, amma ehtiyat idarəçiliyini mürəkkəbləşdir.',
      },
      effects: { liquidity: 6, profitability: 8, marketTrust: 4, risk: -4 },
      feedback: {
        en: 'Neither Paris lenders nor Aegean exporters suffer an extreme jolt, though TCMB’s new dealing desk works late rebalancing the two anchors.',
        tr: 'Ne Paris alacaklıları ne Ege ihracatçıları aşırı şok yaşar; ancak TCMB masası sepeti dengelemek için yoğun mesai harcar.',
        az: 'Nə kreditorlar, nə ixracatçılar kəskin şok yaşayır, lakin TCMB səbəti daim tənzimləməli olur.',
      },
      balanceSheetNote: {
        en: 'Basket pegs dampen bilateral exchange volatility while requiring active reserve-composition management.',
        tr: 'Sepet kur çıpası ikili kur oynaklığını törpüler ama aktif rezerv kompozisyonu yönetimi gerektirir.',
        az: 'Valyuta səbəti dalğalanmanı yumşaldır, amma fəal ehtiyat idarəçiliyi tələb edir.',
      },
      termsUsed: ['exchange-rate-peg', 'gold-standard'],
    },
    {
      id: 'tr-q8-d',
      label: 'D',
      title: {
        en: 'Float the Lira freely with zero TCMB intervention to test market equilibrium',
        tr: 'Piyasa dengesini görmek için Lirayı TCMB müdahalesi olmadan tamamen dalgalanmaya bırak',
        az: 'Bazar tarazlığını görmək üçün Liranı TCMB müdaxiləsi olmadan sərbəst burax',
      },
      description: {
        en: 'Save TCMB reserves completely—risking sharp speculative depreciation in thin 1931 Galata markets.',
        tr: 'TCMB rezervini hiç harcama—ancak sığ 1931 Galata piyasasında sert spekülatif sıçrama riskini göze al.',
        az: 'Ehtiyatları xərcləmə—lakin dar 1931 bazarında kəskin spekulyativ dalğalanmanı gözə al.',
      },
      effects: { liquidity: 10, profitability: -6, marketTrust: -14, risk: 14 },
      feedback: {
        en: 'Reserves stay locked in vaults, yet volatile daily Lira swings freeze forward export contracts across Izmir and Istanbul.',
        tr: 'Rezerv kasada kalır ancak günlük sert kur sıçramaları İzmir ve İstanbul’da vadeli ticaret sözleşmelerini dondurur.',
        az: 'Ehtiyatlar qorunsa da, gündəlik sərt məzənnə dəyişikliyi ticarət müqavilələrini dondurur.',
      },
      balanceSheetNote: {
        en: 'Pure floats in thin, underdeveloped FX markets amplify speculative noise and import-price uncertainty.',
        tr: 'Sığ döviz piyasalarında tam dalgalanma spekülatif oynaklığı ve ithalat belirsizliğini büyütür.',
        az: 'Dar valyuta bazarlarında tam üzən məzənnə qeyri-müəyyənliyi artırır.',
      },
      termsUsed: ['exchange-rate-peg'],
    },
  ],
  'tr-q9-railways': [
    {
      id: 'tr-q9-c',
      label: 'C',
      title: {
        en: 'Build shorter feeder branch lines linking farms to existing ports first',
        tr: 'Önce çiftlikleri mevcut limanlara bağlayan düşük maliyetli kısa hatlar döşe',
        az: 'Əvvəlcə kəndləri mövcud limanlara bağlayan ucuz qısa dəmir yolu xətləri çək',
      },
      description: {
        en: 'Capture faster [[fiscal-multiplier|Fiscal Multiplier]] export payoff at half the upfront cash cost—delaying strategic east-west trunk integration.',
        tr: 'Yarı nakit maliyetle hızlı [[fiscal-multiplier|Mali Çarpan]] ve ihracat geliri sağla—ancak doğu-batı ana hat bütünleşmesini geciktir.',
        az: 'Yarı xərclə sürətli ixrac gəliri al—lakin ölkədaxili əsas xətt inteqrasiyasını ləngit.',
      },
      effects: { liquidity: -4, profitability: 10, marketTrust: 4, risk: -4 },
      feedback: {
        en: 'Export grain reaches Samsun and Mersin faster within months, though eastern Anatolian governors lobby hard for the main trunk line.',
        tr: 'İhracat tahılı aylarca erken limanlara iner ancak doğu vilayetleri ana demiryolu hattının gecikmesinden yakınır.',
        az: 'İxrac taxılı limanlara tez çatır, lakin şərq vilayətləri əsas xəttin gecikməsindən narazı qalır.',
      },
      balanceSheetNote: {
        en: 'Phased infrastructure sequencing delivers quicker cash payback while postponing nationwide network externalities.',
        tr: 'Kademeli altyapı yatırımı daha hızlı nakit dönüşü sağlar ama ulusal ağ etkisini erteler.',
        az: 'Mərhələli infrastruktur daha tez gəlir gətirir, lakin ümumi şəbəkə effektini gecikdirir.',
      },
      termsUsed: ['fiscal-multiplier'],
    },
    {
      id: 'tr-q9-d',
      label: 'D',
      title: {
        en: 'Print unbacked Treasury bills to fund rapid double-track rail construction everywhere',
        tr: 'Ülkenin her yanında çift hatlı demiryolunu karşılıksız emisyonla hızla başlat',
        az: 'Təminatsız emissiya ilə bütün ölkədə sürətli dəmir yolu tikintisinə başla',
      },
      description: {
        en: 'Maximize immediate construction employment—breaking balanced-budget orthodoxy and triggering Lira inflation risk.',
        tr: 'Anında büyük inşaat istihdamı yarat—ancak denk bütçe ilkesini kırıp enflasyon ve kur riski başlat.',
        az: 'Böyük tikinti məşğulluğu yarat—lakin tarazlı büdcəni pozub inflyasiya riski doğur.',
      },
      effects: { liquidity: -14, profitability: 14, marketTrust: -12, risk: 18 },
      feedback: {
        en: 'Rail tracks advance rapidly across plateaus, yet surging paper money pushes urban prices up and strains TCMB’s peg.',
        tr: 'Raylar hızla ilerler ancak artan para arzı şehir fiyatlarını yukarı iter ve TCMB kur çıpasını zorlar.',
        az: 'Tikinti sürətlənir, lakin artan emissiya qiymətləri qaldırır və məzənnəni sıxır.',
      },
      balanceSheetNote: {
        en: 'Monetizing long-gestation public infrastructure fuels inflation before productivity gains materialize.',
        tr: 'Geri dönüşü uzun altyapıyı para basarak finanse etmek, verimlilik gelmeden enflasyonu körükler.',
        az: 'Uzunmüddətli infrastrukturu emissiya ilə maliyyələşdirmək inflyasiya doğurur.',
      },
      termsUsed: ['fiscal-multiplier', 'import-substitution'],
      addFlags: ['tr_emergency_levy'],
    },
  ],
  'tr-q10-technical-credit': [
    {
      id: 'tr-q10-c',
      label: 'C',
      title: {
        en: 'Split machinery sourcing across both Soviet and Western European suppliers',
        tr: 'Makine tedarikini hem Sovyet hem Batı Avrupalı tedarikçiler arasında bölüştür',
        az: 'Avadanlıq təchizatını həm Sovet, həm Qərbi Avropa təchizatçıları arasında böl',
      },
      description: {
        en: 'Diversify [[technology-transfer|Technology Transfer]] and diplomatic leverage—accepting slightly higher blended financing costs and spare-parts complexity.',
        tr: '[[technology-transfer|Teknoloji Transferini]] ve diplomatik dengeyi çeşitlendir—ancak karma yedek parça ve biraz daha yüksek maliyeti kabul et.',
        az: '[[technology-transfer|Texnologiya Transferini]] şaxələndir—amma biraz daha yüksək xərc və ehtiyat hissə mürəkkəbliyini qəbul et.',
      },
      effects: { liquidity: -8, profitability: 12, marketTrust: 10, risk: -6 },
      feedback: {
        en: 'Ankara plays both blocs skillfully for competitive pricing, though Kayseri engineers must master two different machinery standards.',
        tr: 'Ankara iki bloku da rekabetçi fiyat için ustaca dengeler; ancak mühendisler iki ayrı makine standardına uyum sağlamak zorunda kalır.',
        az: 'Ankara hər iki tərəflə tarazlıq qurur, lakin mühəndislər iki ayrı standarta uyğunlaşmalı olur.',
      },
      balanceSheetNote: {
        en: 'Multi-source procurement reduces geopolitical dependency at the cost of higher maintenance complexity.',
        tr: 'Çoklu tedarik jeopolitik bağımlılığı azaltır ama bakım ve yedek parça karmaşıklığını artırır.',
        az: 'Çoxmənbəli təchizat geosiyasi asılılığı azaldır, amma texniki xidmət xərcini artırır.',
      },
      termsUsed: ['technology-transfer', 'capital-goods'],
    },
    {
      id: 'tr-q10-d',
      label: 'D',
      title: {
        en: 'Buy cheap second-hand obsolete looms from bankrupt European mills with cash',
        tr: 'Batan Avrupa fabrikalarından nakit parayla ucuz ikinci el eski tezgâh satın al',
        az: 'Müflis Avropa zavodlarından nağd pulla ucuz köhnə dəzgahlar al',
      },
      description: {
        en: 'Avoid foreign credit strings completely—at the cost of low productivity, frequent breakdowns, and drained cash.',
        tr: 'Dış kredi bağından tamamen kurtul—ancak düşük verimlilik, sık arıza ve peşin nakit çıkışını göze al.',
        az: 'Xarici kreditdən tam yayın—amma zəif məhsuldarlıq, tez-tez nasazlıq və nağd itkisini gözə al.',
      },
      effects: { liquidity: -14, profitability: 4, marketTrust: -6, risk: 10 },
      feedback: {
        en: 'The old looms arrive quickly with no debt attached, yet constant breakdowns force costly repair delays.',
        tr: 'Eski tezgâhlar borçsuz gelir ancak sık arızalar üretimi aksatıp bakım masraflarını şişirir.',
        az: 'Köhnə dəzgahlar borcsuz gəlir, lakin tez-tez sıradan çıxması istehsalı ləngidir.',
      },
      balanceSheetNote: {
        en: 'Buying obsolete capital goods saves headline price while locking in high unit costs and weak competitiveness.',
        tr: 'Eski teknoloji makine almak ilk fiyatı düşürür ama yüksek birim maliyet ve zayıf rekabet gücü bırakır.',
        az: 'Köhnə avadanlıq ilkin qiyməti azaldır, amma yüksək vahid xərc yaradır.',
      },
      termsUsed: ['capital-goods'],
    },
  ],
  'tr-q11-sumerbank-plan': [
    {
      id: 'tr-q11-c',
      label: 'C',
      title: {
        en: 'Focus Sümerbank exclusively on raw inputs (yarn, coal, iron) while leaving finished retail to private firms',
        tr: 'Sümerbank’ı yalnız ara mala (iplik, demir, kömür) odakla; nihai üretimi özel sektöre bırak',
        az: 'Sümerbankı yalnız xammal və aralıq mallara yönəlt; son istehsalı özəl sektora saxla',
      },
      description: {
        en: 'Prevent state [[crowding-out|Crowding Out]] under the [[five-year-plan|Five-Year Plan]]—boosting private SME margins at slower headline factory counts.',
        tr: '[[five-year-plan|Beş Yıllık Planda]] özel sektörü dışlamadan temel girdiyi sağla—ancak daha kademeli sanayi büyümesini kabul et.',
        az: '[[five-year-plan|Beşillik Planda]] özəl sektoru sıxışdırmadan aralıq mal istehsal et.',
      },
      effects: { liquidity: -6, profitability: 12, marketTrust: 12, risk: -6 },
      feedback: {
        en: 'Private weavers cheer affordable domestic yarn while Ankara avoids running bloated retail shops.',
        tr: 'Özel dokumacılar ucuz yerli ipliği alkışlar; devlet de hantal perakende işletmekten kurtulur.',
        az: 'Özəl toxucular ucuz yerli ipliyi alqışlayır və dövlət ağır pərakəndə yükündən qaçır.',
      },
      balanceSheetNote: {
        en: 'Targeting upstream bottlenecks complements private entrepreneurship rather than displacing it.',
        tr: 'Ara malı darboğazlarına odaklanmak özel girişimciliği dışlamak yerine tamamlar.',
        az: 'Aralıq mal darlıqlarına fokuslanmaq özəl sahibkarlığı tamamlayır.',
      },
      termsUsed: ['import-substitution', 'five-year-plan'],
      addFlags: ['statism_industrial_plan'],
    },
    {
      id: 'tr-q11-d',
      label: 'D',
      title: {
        en: 'Finance massive simultaneous heavy-industry megaprojects with short-term domestic bank loans',
        tr: 'Aynı anda dev ağır sanayi projelerini kısa vadeli iç banka kredileriyle zorla başlat',
        az: 'Eyni anda nəhəng ağır sənaye layihələrini qısamüddətli yerli bank kreditləri ilə başlat',
      },
      description: {
        en: 'Chase dramatic industrialization speed—straining domestic liquidity and crowding out farm and merchant credit.',
        tr: 'Çarpıcı sanayileşme hızı hedefle—ancak yerli likiditeyi gerip çiftçi ve tüccar kredisini kurut.',
        az: 'Sürətli sənayeləşmə hədəflə—lakin daxili likvidliyi sıxıb ticarət kreditlərini daralt.',
      },
      effects: { liquidity: -16, profitability: 16, marketTrust: -8, risk: 18 },
      feedback: {
        en: 'Smokestacks rise across Anatolia at record speed, yet Ziraat and İş Bankası warn private merchants are starved for working capital.',
        tr: 'Bacalar hızla yükselir ancak bankalar özel tüccarların işletme kredisi bulamadığını raporlar.',
        az: 'Zavodlar sürətlə qurulur, lakin özəl tacirlər kredit çatışmazlığından əziyyət çəkir.',
      },
      balanceSheetNote: {
        en: 'Over-leveraging thin domestic banks for long-horizon CapEx creates severe maturity mismatch and credit crowding-out.',
        tr: 'Sığ iç bankaları uzun vadeli yatırımla aşırı yüklemek vade uyumsuzluğu ve dışlama etkisi doğurur.',
        az: 'Yerli bankaları uzunmüddətli layihələrlə həddən artıq yükləmək kredit sıxıntısı yaradır.',
      },
      termsUsed: ['five-year-plan', 'crowding-out'],
    },
  ],
  'tr-q12-republican-doctrine': [
    {
      id: 'tr-q12-c',
      label: 'C',
      title: {
        en: 'Pair Statism with an export-promotion & cooperative-agriculture charter',
        tr: 'Devletçiliği ihracat teşviki ve tarım satış kooperatifleri yasasıyla birleştir',
        az: 'Dövlətçiliyi ixrac təşviqi və kənd təsərrüfatı kooperativləri ilə birləşdir',
      },
      description: {
        en: 'Balance industrial [[import-substitution|Import Substitution]] with stronger rural exports—requiring modest ongoing credit support.',
        tr: 'Sanayide [[import-substitution|İthal İkamesini]] güçlü kırsal ihracat kooperatifleriyle dengele—ancak düzenli kredi desteği ayır.',
        az: 'Sənayeni güclü aqrar ixrac kooperativləri ilə tarazlaşdır—amma müntəzəm kredit dəstəyi ayır.',
      },
      effects: { liquidity: -6, profitability: 14, marketTrust: 12, risk: -8 },
      feedback: {
        en: 'Aegean figs, hazelnuts, and cotton organize into strong export cooperatives alongside thriving Anatolian factories.',
        tr: 'Ege inciri, fındık ve pamuk güçlü ihracat kooperatiflerinde birleşirken Anadolu fabrikaları büyür.',
        az: 'Aqrar məhsullar güclü ixrac kooperativlərində birləşir və zavodlarla paralel inkişaf edir.',
      },
      balanceSheetNote: {
        en: 'Dual industrial-agrarian modernization prevents rural stagnation during import-substitution phases.',
        tr: 'Sanayi-tarım eşgüdümlü kalkınma, ithal ikamesi döneminde kırsal durgunluğu önler.',
        az: 'Sənaye və aqrar sektorun paralel inkişafı kənd durğunluğunun qarşısını alır.',
      },
      termsUsed: ['import-substitution', 'sovereign-solvency'],
    },
    {
      id: 'tr-q12-d',
      label: 'D',
      title: {
        en: 'Close the economy into near-total autarky with permanent state ration cards',
        tr: 'Ekonomiyi neredeyse tam kapalı otarşiye ve kalıcı karne düzenine geçir',
        az: 'İqtisadiyyatı tam qapalı avtarkiyaya və daimi talon rejiminə keçir',
      },
      description: {
        en: 'Eliminate external trade exposure permanently—sacrificing productivity gains, consumer choice, and commercial morale.',
        tr: 'Dış ticaret kırılganlığını tamamen sil—ancak verimlilik artışını, tüketici refahını ve ticari dinamizmi feda et.',
        az: 'Xarici ticarət riskini sıfırla—lakin məhsuldarlığı, istehlak rifahını və ticarət dinamikasını qurban ver.',
      },
      effects: { liquidity: 10, profitability: -14, marketTrust: -16, risk: 14 },
      feedback: {
        en: 'Gold outflows vanish entirely, yet isolated factories fall behind modern technology and urban discontent simmers.',
        tr: 'Döviz çıkışı tamamen biter ancak dışa kapalı tesisler teknolojide geri kalır ve şehirlerde hoşnutsuzluk artar.',
        az: 'Valyuta çıxışı dayanır, lakin qapalı fabriklər texnologiyadan geri qalır və narazılıq artır.',
      },
      balanceSheetNote: {
        en: 'Extreme autarky forfeits comparative advantage and slows long-run technological upgrading.',
        tr: 'Aşırı otarşi karşılaştırmalı üstünlükten vazgeçer ve uzun vadeli teknoloji yükselişini durdurur.',
        az: 'Həddən artıq avtarkiya müqayisəli üstünlüyü və texnoloji inkişafı itirir.',
      },
      termsUsed: ['monetary-sovereignty', 'sovereign-solvency'],
    },
  ],
};
