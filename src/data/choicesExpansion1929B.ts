import type { DecisionChoice, FlagMeta } from '../types/simulator';

export const DEPRESSION_B_EXTRA_FLAGS: Record<string, FlagMeta> = {
  ger_mefo_bills: {
    label: { en: 'Shadow Credit Bills', tr: 'Gölge Kredi Bonoları', az: 'Kölgə Kredit Vekselləri' },
    tone: 'warning',
  },
  ger_prussian_cartels: {
    label: { en: 'Ruhr Cartel Subsidy', tr: 'Ruhr Kartel Sübvansiyonu', az: 'Rur Kartel Subsidiyası' },
    tone: 'warning',
  },
  ussr_nep_concession: {
    label: { en: 'Neo-NEP Private Craft', tr: 'Kısmi NEP Esnekliği', az: 'Qismən NEP Çevikliyi' },
    tone: 'neutral',
  },
  ussr_forced_labor_surge: {
    label: { en: 'Coercive Labor Quotas', tr: 'Zorunlu Çalışma Kotaları', az: 'Məcburi Əmək Kvotaları' },
    tone: 'warning',
  },
};

/**
 * Handcrafted 3rd (Unorthodox/Creative) and 4th (Short-Term Populist/Gamble) choices for:
 * - 1929 Weimar Germany (12 Core Events -> 24 new trilingual choices)
 * - 1929 Soviet Union / USSR (12 Core Events -> 24 new trilingual choices)
 */
export const DEPRESSION_1929_B_CHOICES: Record<string, DecisionChoice[]> = {
  // ==========================================================================
  // 1929 WEIMAR GERMANY (12 Quarters -> 4 Choices Each)
  // ==========================================================================
  'ger-q1-sudden-stop': [
    {
      id: 'ger-q1-c',
      label: 'C',
      title: {
        en: 'Impose early bilateral FX clearing with Central European trade partners',
        tr: 'Orta Avrupa ticaret ortaklarıyla erken döviz kliring anlaşmaları kur',
        az: 'Mərkəzi Avropa tərəfdaşları ilə erkən valyuta klirinq sazişləri bağla',
      },
      description: {
        en: 'Keep factories exporting during the [[sudden-stop|Sudden Stop]] without burning gold—adding bureaucratic export friction.',
        tr: '[[sudden-stop|Ani Sermaye Duruşu]] sırasında altın yakmadan ihracatı sürdür—ancak takas bürokrasisi ve marj kaybını kabul et.',
        az: '[[sudden-stop|Qəfil Dayanma]] zamanı qızıl xərcləmədən ixracı saxla—amma klirinq bürokratiyasını qəbul et.',
      },
      effects: { liquidity: 8, profitability: 6, marketTrust: -4, risk: 4 },
      feedback: {
        en: 'Ruhr machinery continues moving east via clearing accounts, though free-market bankers bristle at trade rationing.',
        tr: 'Ruhr makineleri kliring hesaplarıyla ihracata devam eder ancak serbest piyasa bankacıları kısıtlamalara tepki gösterir.',
        az: 'Rur avadanlıqları klirinq yolu ilə ixrac olunur, lakin bankirlər məhdudiyyətlərdən narazı qalır.',
      },
      balanceSheetNote: {
        en: 'Bilateral clearing shields FX reserves during sudden stops at the cost of lower trade flexibility.',
        tr: 'İkili kliring ani duruşta dövizi korur ama ticaret esnekliğini azaltır.',
        az: 'İkitərəfli klirinq valyutanı qoruyur, amma ticarət çevikliyini azaldır.',
      },
      termsUsed: ['sudden-stop', 'capital-flight'],
    },
    {
      id: 'ger-q1-d',
      label: 'D',
      title: {
        en: 'Suspend foreign bank repayments unilaterally overnight to hoard Reichsbank gold',
        tr: 'Reichsbank altınını korumak için yabancı banka ödemelerini bir gecede tek taraflı durdur',
        az: 'Reyxsbank qızılını saxlamaq üçün xarici bank ödənişlərini bir gecədə dayandır',
      },
      description: {
        en: 'Halt [[capital-flight|Capital Flight]] by brute force—provoking immediate foreign trade embargoes and diplomatic panic.',
        tr: '[[capital-flight|Sermaye Kaçışını]] zorla durdur—ancak ani dış ticaret misillemesi ve diplomatik krizi göze al.',
        az: '[[capital-flight|Kapital Qaçışını]] zorla dayandır—lakin xarici ticarət blokadası riskini al.',
      },
      effects: { liquidity: 16, profitability: -14, marketTrust: -12, risk: 18 },
      feedback: {
        en: 'Gold remains inside Berlin vaults, yet London and New York freeze all German commercial credit lines within hours.',
        tr: 'Altın Berlin kasasında kalır ancak Londra ve New York saatler içinde tüm Alman ticaret kredilerini dondurur.',
        az: 'Qızıl Berlində qalır, lakin London və Nyu-York saatlar içində bütün ticarət kreditlərini dondurur.',
      },
      balanceSheetNote: {
        en: 'Unilateral debt freezes preserve reserves temporarily while severing essential trade-finance arteries.',
        tr: 'Tek taraflı borç dondurma rezervi kısa süre korur ama hayati dış ticaret finansmanını koparır.',
        az: 'Birtərəfli borc dondurulması xarici ticarət maliyyələşməsini kəsir.',
      },
      termsUsed: ['capital-flight', 'reparations'],
    },
  ],
  'ger-q2-unemployment-deadlock': [
    {
      id: 'ger-q2-c',
      label: 'C',
      title: {
        en: 'Introduce work-sharing (shortened 32-hour weeks) to keep more workers on payroll',
        tr: 'Daha fazla işçiyi işte tutmak için 32 saatlik kısa çalışma paylaşımı başlat',
        az: 'Daha çox işçini saxlamaq üçün 32 saatlıq qısaldılmış iş həftəsi tətbiq et',
      },
      description: {
        en: 'Spread available factory hours across more households without blowing up [[automatic-stabilizers|Automatic Stabilizers]]—cutting take-home pay modestly.',
        tr: 'Bütçeyi patlatmadan çalışma saatlerini paylaştır—ancak çalışan başına düşen haftalık ücreti hafifçe düşür.',
        az: 'Büdcəni aşmadan iş saatlarını bölüşdür—amma işçi başına həftəlik gəliri bir qədər azalt.',
      },
      effects: { liquidity: 4, profitability: 8, marketTrust: 6, risk: -6 },
      feedback: {
        en: 'Unemployment rolls rise much more slowly and unions welcome saving jobs, though lower weekly paychecks squeeze household demand.',
        tr: 'İşsizlik kuyrukları çok daha yavaş büyür ve sendikalar işlerin korunmasını olumlu karşılar; ancak haftalık gelirler daralır.',
        az: 'İşsizlik daha yavaş artır, lakin həftəlik gəlirlərin azalması istehlakı zəiflədir.',
      },
      balanceSheetNote: {
        en: 'Work-sharing (Kurzarbeit) preserves human capital and social cohesion during temporary demand downturns.',
        tr: 'Kısa çalışma uygulaması (Kurzarbeit) geçici daralmalarda işgücü bağını ve toplumsal uyumu korur.',
        az: 'Qısaldılmış iş rejimi böhranda işçi bağını və sosial sabitliyi qoruyur.',
      },
      termsUsed: ['automatic-stabilizers', 'fiscal-austerity'],
    },
    {
      id: 'ger-q2-d',
      label: 'D',
      title: {
        en: 'Raid municipal pension & savings funds to cover the Reich unemployment deficit',
        tr: 'Reich işsizlik açığını kapatmak için belediye emeklilik ve tasarruf fonlarına el koy',
        az: 'İşsizlik kəsirini bağlamaq üçün bələdiyyə pensiya və əmanət fondlarını götür',
      },
      description: {
        en: 'Avoid parliamentary tax fights today—destroying local city finances and shattering middle-class faith in Weimar.',
        tr: 'Bugün meclis vergi kavgasından kaçın—ancak belediyeleri iflasa sürükleyip orta sınıfın güvenini yık.',
        az: 'Bu gün parlament mübahisəsindən yayın—lakin şəhər maliyyəsini dağıdıb orta təbəqənin etibarını sarsıt.',
      },
      effects: { liquidity: 12, profitability: -8, marketTrust: -18, risk: 18 },
      feedback: {
        en: 'Berlin patches its deficit for ninety days, yet bankrupt city halls shut clinics and angry savers flock to radical parties.',
        tr: 'Berlin açığını 90 günlüğüne yamalar ancak iflas eden belediyeler hizmetleri durdurur ve öfkeli seçmen radikallere kayar.',
        az: 'Kəsir qısa müddətə bağlanır, lakin bələdiyyələr iflas edir və radikallara dəstək artır.',
      },
      balanceSheetNote: {
        en: 'Raiding sub-national reserves masks central deficits while triggering municipal insolvency and political alienation.',
        tr: 'Yerel fonlara el koymak merkezi açığı gizler ama yerel iflas ve siyasi yabancılaşma doğurur.',
        az: 'Yerli fondların götürülməsi bələdiyyə müflisliyinə və siyasi etimadsızlığa səbəb olur.',
      },
      termsUsed: ['fiscal-austerity'],
    },
  ],
  'ger-q3-article-48': [
    {
      id: 'ger-q3-c',
      label: 'C',
      title: {
        en: 'Form a cross-party Emergency Economic Council with trade unions and industrialists',
        tr: 'Sendikalar ve sanayicilerle partiler üstü Acil Ekonomi Konseyi kur',
        az: 'Həmkarlar və sənayeçilərlə partiyalarüstü Təcili İqtisadi Şura yarat',
      },
      description: {
        en: 'Bypass [[article-48|Article 48]] authoritarianism through corporatist wage-and-credit negotiation—moving slower while protecting legitimacy.',
        tr: '[[article-48|48. Madde]] otoriterliğine sapmadan sendika ve işverenle ortak uzlaşı ara—daha yavaş ama meşru bir yol seç.',
        az: '[[article-48|48-ci Maddə]] fərmanlarından qaçıb sosial tərəfdaşlarla razılaşma qur—daha yavaş, amma legitim yol seç.',
      },
      effects: { liquidity: -6, profitability: 6, marketTrust: 12, risk: -8 },
      feedback: {
        en: 'Negotiations drag late into the night, yet keeping democratic institutions visibly in charge drains momentum from street militias.',
        tr: 'Müzakereler gece yarılarına dek sürer ancak demokratik kurumların işler kalması sokak radikallerinin ivmesini keser.',
        az: 'Danışıqlar çətin keçir, lakin demokratik qurumların işləməsi ekstremizmin sürətini azaldır.',
      },
      balanceSheetNote: {
        en: 'Social-partnership pacts trade decision speed for higher political legitimacy and lower strike risk.',
        tr: 'Toplumsal uzlaşı masaları karar hızından ödün verir ama siyasi meşruiyeti güçlendirir.',
        az: 'Sosial tərəfdaşlıq qərar sürətini azaltsa da, siyasi legitimliyi gücləndirir.',
      },
      termsUsed: ['article-48'],
    },
    {
      id: 'ger-q3-d',
      label: 'D',
      title: {
        en: 'Issue off-book shadow promissory bills backed by Ruhr steel cartels to bypass Parliament',
        tr: 'Meclisi aşmak için Ruhr çelik kartelleri destekli bilanço dışı gölge bonolar çıkar',
        az: 'Parlamenti keçmək üçün Rur polad kartellərinə söykənən kölgə vekselləri burax',
      },
      description: {
        en: 'Fund secret state orders without formal Reichstag votes—blurring democratic accountability and building hidden debt.',
        tr: 'Resmi meclis onayı olmadan gizli kamu siparişlerini fonla—ancak demokratik denetimi zayıflatıp gizli borç biriktir.',
        az: 'Parlament səsverməsi olmadan gizli dövlət sifarişlərini maliyyələşdir—amma gizli borc və demokratik zəiflik yarat.',
      },
      effects: { liquidity: 8, profitability: 10, marketTrust: -16, risk: 14 },
      feedback: {
        en: 'Ruhr furnaces fire up quietly, yet leaked rumors of shadow off-budget bills erode parliamentary trust across Berlin.',
        tr: 'Ruhr fırınları sessizce çalışır ancak bütçe dışı gölge bonolar sızınca parlamentodaki güven ağır yara alır.',
        az: 'Rur zavodları işləyir, lakin büdcədənkənar gizli veksellər parlament etibarını sarsıdır.',
      },
      balanceSheetNote: {
        en: 'Off-budget shadow bills stimulate heavy output while undermining fiscal transparency and constitutional rule.',
        tr: 'Bütçe dışı gölge finansman ağır sanayiyi canlandırır ama mali şeffaflığı ve anayasal düzeni aşındırır.',
        az: 'Büdcədənkənar kölgə maliyyələşmə şəffaflığı və konstitusion nəzarəti zəiflədir.',
      },
      termsUsed: ['article-48', 'fiscal-austerity'],
      addFlags: ['ger_mefo_bills'],
    },
  ],
  'ger-q4-internal-devaluation': [
    {
      id: 'ger-q4-c',
      label: 'C',
      title: {
        en: 'Target deflation solely at regulated cartel prices (coal, rail, rents) while sparing wages',
        tr: 'Ücretlere dokunmadan yalnızca tekelci kartel fiyatlarını (kömür, kira, ray) indir',
        az: 'Əməkhaqqını saxlayıb yalnız inhisarçı kartel qiymətlərini (kömür, icarə) endir',
      },
      description: {
        en: 'Lower industrial input costs without crushing worker consumption—provoking fierce lobbying from heavy-industry magnates.',
        tr: 'İşçi tüketimini ezmeden sanayi girdi maliyetlerini düşür—ancak ağır sanayi kartellerinin sert direnişini göze al.',
        az: 'İşçilərin gəlirini kəsmədən sənaye xərclərini azalt—lakin iri kartellərin etirazını gözə al.',
      },
      effects: { liquidity: -4, profitability: 8, marketTrust: 8, risk: -6 },
      feedback: {
        en: 'Cheaper heating coal and rents ease family budgets across Berlin, though Ruhr magnates threaten to withhold political donations.',
        tr: 'Ucuzlayan kömür ve kiralar aile bütçelerini rahatlatır ancak Ruhr patronları siyasi baskıyı artırır.',
        az: 'Ucuzlaşan kömür və icarələr ailələri rahatladır, lakin iri sənayeçilər etiraz edir.',
      },
      balanceSheetNote: {
        en: 'Cutting monopoly rents boosts real household purchasing power without deepening wage deflation.',
        tr: 'Tekel rantlarını indirmek ücret deflasyonunu derinleştirmeden hanehalkı alım gücünü artırır.',
        az: 'İnhisar qiymətlərinin azaldılması əhalinin real alıcılıq gücünü artırır.',
      },
      termsUsed: ['deflationary-spiral'],
    },
    {
      id: 'ger-q4-d',
      label: 'D',
      title: {
        en: 'Slash civil-service pensions 20% while granting direct cash subsidies to Ruhr cartels',
        tr: 'Memur emekli maaşlarını %20 kesip Ruhr ağır sanayi kartellerine nakit destek aktar',
        az: 'Dövlət pensiyalarını 20% kəsib Rur ağır sənaye kartellərinə subsidiya ver',
      },
      description: {
        en: 'Shore up heavy export balance sheets rapidly—igniting middle-class fury and extreme polarization.',
        tr: 'Ağır sanayi bilançolarını hızla destekle—ancak orta sınıf öfkesini ve sokak radikalleşmesini patlat.',
        az: 'Ağır sənaye balanslarını tez dəstəklə—lakin orta təbəqənin qəzəbini və ekstremizmi alovlandır.',
      },
      effects: { liquidity: 6, profitability: 8, marketTrust: -18, risk: 20 },
      feedback: {
        en: 'Steel conglomerates post healthier export margins while furious pensioners march through Berlin chanting against the Republic.',
        tr: 'Çelik devleri nefes alır ancak öfkeli emekliler Berlin caddelerinde Cumhuriyet aleyhine yürüyüşe geçer.',
        az: 'Polad kartelləri qazanır, lakin qəzəbli pensiyaçılar küçələrə çıxır.',
      },
      balanceSheetNote: {
        en: 'Upward fiscal transfers during mass unemployment shatter democratic legitimacy.',
        tr: 'Kitlesel işsizlikte yukarı yönlü gelir transferi demokratik meşruiyeti parçalar.',
        az: 'Kütləvi işsizlik zamanı yuxarı yönlü transferlər demokratik legitimliyi dağıdır.',
      },
      termsUsed: ['deflationary-spiral', 'gold-standard'],
      addFlags: ['ger_prussian_cartels'],
    },
  ],
  'ger-q5-winter-4m': [
    {
      id: 'ger-q5-c',
      label: 'C',
      title: {
        en: 'Launch voluntary youth agricultural & forestry conservation camps with modest stipends',
        tr: 'Mütevazı harçlıkla gönüllü gençlik ormancılık ve tarım çalışma kampları aç',
        az: 'Münasib ödənişlə könüllü gənclər meşəçilik və kənd iş düşərgələri aç',
      },
      description: {
        en: 'Pull idle youth off radical streets cheaply without triggering hyperinflation fears—delivering modest [[fiscal-multiplier|Fiscal Multiplier]] lift.',
        tr: 'Enflasyon korkusu yaratmadan işsiz gençleri radikal sokaklardan çek—daha mütevazı bir [[fiscal-multiplier|Mali Çarpan]] kabul et.',
        az: 'İnflyasiya qorxusu yaratmadan gəncləri küçələrdən işə cəlb et—daha kiçik iqtisadi təsiri qəbul et.',
      },
      effects: { liquidity: -6, profitability: 6, marketTrust: 8, risk: -10 },
      feedback: {
        en: 'Hundreds of thousands of unemployed youth find warm meals and purpose, taking steam out of paramilitary recruiting without spooking the Reichsbank.',
        tr: 'Yüz binlerce işsiz genç yemek ve iş bulur; Reichsbank’ı ürkütmeden sokak milislerinin üye akışı yavaşlar.',
        az: 'Yüz minlərlə gənc iş və yemək tapır, ekstremist qruplara qoşulma azalır.',
      },
      balanceSheetNote: {
        en: 'Targeted public employment schemes reduce social radicalization at a fraction of heavy-infrastructure costs.',
        tr: 'Hedefli genç istihdamı düşük bütçe maliyetiyle toplumsal radikalleşmeyi azaltır.',
        az: 'Ünvanlı gənclər məşğulluğu az xərclə sosial radikalizmi azaldır.',
      },
      termsUsed: ['fiscal-multiplier'],
    },
    {
      id: 'ger-q5-d',
      label: 'D',
      title: {
        en: 'Print emergency paper marks directly at the Reichsbank to hire 2 million workers immediately',
        tr: '2 milyon işçiyi hemen istihdam etmek için Reichsbank’tan doğrudan kâğıt mark bastır',
        az: '2 milyon işçini dərhal işə götürmək üçün Reyxsbankda birbaşa kağız mark çap et',
      },
      description: {
        en: 'Crush joblessness overnight—triggering 1923 hyperinflation terror and a violent bank run.',
        tr: 'İşsizliği bir gecede düşür—ancak 1923 hiperenflasyon travmasını uyandırıp sert döviz kaçışı başlat.',
        az: 'İşsizliyi dərhal azalt—lakin 1923 hiperinflyasiya qorxusunu oyadıb valyuta qaçışı yarat.',
      },
      effects: { liquidity: -18, profitability: 12, marketTrust: -12, risk: 14 },
      feedback: {
        en: 'Job bureaus buzz with activity, yet terrified German savers remember 1923 wheelbarrows of cash and rush to convert Marks into Swiss Francs.',
        tr: 'İş büroları dolar ancak 1923 travmasını unutmayan tasarruf sahipleri panikle Mark satıp İsviçre Frangına koşar.',
        az: 'İş büroları canlanır, lakin 1923-ü xatırlayan əhali panika ilə xarici valyutaya qaçır.',
      },
      balanceSheetNote: {
        en: 'Unconstrained monetary financing in an inflation-traumatized economy triggers rapid capital flight.',
        tr: 'Enflasyon travmalı bir ekonomide sınırsız para basımı hızla sermaye kaçışını tetikler.',
        az: 'İnflyasiya travması olan ölkədə məhdudiyyətsiz emissiya kapital qaçışına səbəb olur.',
      },
      termsUsed: ['keynesian-stimulus'],
    },
  ],
  'ger-q6-customs-storm': [
    {
      id: 'ger-q6-c',
      label: 'C',
      title: {
        en: 'Offer France joint industrial coal-and-steel cooperation instead of an Austro-German union',
        tr: 'Avusturya gümrük birliği yerine Fransa’ya ortak kömür-çelik sanayi işbirliği öner',
        az: 'Avstriya ittifaqı əvəzinə Fransaya ortaq kömür-polad sənaye əməkdaşlığı təklif et',
      },
      description: {
        en: 'Defuse Parisian [[capital-flight|Capital Flight]] creatively with early European integration—accepting sharp domestic nationalist attacks.',
        tr: 'Erken Avrupa sanayi ortaklığıyla Paris’ten gelen [[capital-flight|Sermaye Çıkışını]] durdur—ancak içerideki milliyetçi saldırıları göze al.',
        az: 'Fransa ilə sənaye əməkdaşlığı qurub [[capital-flight|Kapital Qaçışını]] dayandır—amma daxili millətçi tənqidləri gözə al.',
      },
      effects: { liquidity: 12, profitability: 8, marketTrust: -6, risk: 6 },
      feedback: {
        en: 'Paris banks immediately restore short-term liquidity lines and factories breathe easier, though right-wing newspapers denounce the compromise.',
        tr: 'Paris bankaları kredi hatlarını hemen açar ancak aşırı sağ basın uzlaşmayı sert dille hedef alır.',
        az: 'Paris bankları kredit xətlərini açır, lakin radikal mətbuat razılaşmanı sərt tənqid edir.',
      },
      balanceSheetNote: {
        en: 'Cross-border economic diplomacy lowers geopolitical risk premia at the cost of domestic populist pushback.',
        tr: 'Sınır ötesi iktisadi diplomasi jeopolitik risk primini düşürür ama iç popülist tepki çeker.',
        az: 'İqtisadi diplomatiya xarici risk primini azaldır, lakin daxili siyasi təzyiq yaradır.',
      },
      termsUsed: ['capital-flight', 'systemic-contagion'],
    },
    {
      id: 'ger-q6-d',
      label: 'D',
      title: {
        en: 'Retaliate against Paris by freezing French commercial assets inside Germany',
        tr: 'Paris’e misilleme olarak Almanya’daki Fransız ticari varlıklarını dondur',
        az: 'Parisə cavab olaraq Almaniyadakı Fransa kommersiya aktivlərini dondur',
      },
      description: {
        en: 'Score thunderous nationalist headlines today—turning a financial dispute into full European [[systemic-contagion|Systemic Contagion]].',
        tr: 'Milliyetçi manşetlerde zafer ilan et—ancak finansal gerilimi tam bir Avrupa [[systemic-contagion|Sistemik Bulaşıcılığına]] çevir.',
        az: 'Millətçi başlıqlarda qalib görün—lakin maliyyə böhranını ümumavropa [[systemic-contagion|Yoluxmasına]] çevir.',
      },
      effects: { liquidity: -16, profitability: -10, marketTrust: 6, risk: 20 },
      feedback: {
        en: 'Crowds cheer defiance for a day before international clearing stops completely and Reichsbank reserves hemorrhage.',
        tr: 'Kalabalıklar bir gün alkışlar; ardından uluslararası takas tamamen kilitlenir ve Reichsbank rezervleri erir.',
        az: 'Bir günlük alqışdan sonra beynəlxalq hesablaşmalar tam dayanır və ehtiyatlar sürətlə azalır.',
      },
      balanceSheetNote: {
        en: 'Financial retaliation against major creditors accelerates capital flight and deepens economic isolation.',
        tr: 'Büyük alacaklılara mali misilleme sermaye kaçışını hızlandırır ve ekonomik izolasyonu derinleştirir.',
        az: 'İri kreditorlara maliyyə cavabı kapital qaçışını sürətləndirir.',
      },
      termsUsed: ['systemic-contagion'],
    },
  ],
  'ger-q7-hoover-reparations': [
    {
      id: 'ger-q7-c',
      label: 'C',
      title: {
        en: 'Split the Hoover Moratorium windfall 50/50 between Reichsbank gold buffers and targeted job relief',
        tr: 'Hoover Moratoryumu tasarrufunu Reichsbank rezervleri ile acil istihdam arasında yarı yarıya böl',
        az: 'Huver Moratoriumu qənaətini Reyxsbank ehtiyatları ilə təcili məşğulluq arasında yarı-yarıya böl',
      },
      description: {
        en: 'Balance external reserve safety with domestic [[debt-relief|Debt Relief]] momentum—delivering steady gains without satisfying extremes.',
        tr: 'Dış rezerv güvenliğiyle iç [[debt-relief|Borç Hafifletmesi]] ivmesini dengele—aşırı uçları tatmin etmeden istikrarlı kazanım sağla.',
        az: 'Xarici ehtiyat təhlükəsizliyi ilə daxili iş yerlərini tarazlaşdır—sabit irəliləyiş əldə et.',
      },
      effects: { liquidity: 8, profitability: 6, marketTrust: 8, risk: -8 },
      feedback: {
        en: 'Both foreign lenders and moderate Reichstag deputies see sensible stewardship, buying precious breathing room before summer.',
        tr: 'Hem yabancı alacaklılar hem ılımlı vekiller dengeli yönetimi takdir eder ve yaz öncesi değerli nefes alanı açılır.',
        az: 'Həm xarici kreditorlar, həm mərkəzçi deputatlar tarazlı idarəçiliyi dəstəkləyir.',
      },
      balanceSheetNote: {
        en: 'Splitting fiscal windfalls between balance-sheet repair and demand relief lowers tail risk on both fronts.',
        tr: 'Mali rahatlamayı rezerv onarımı ve talep desteği arasında bölmek iki cephede de kuyruk riskini azaltır.',
        az: 'Fiskal qənaəti ehtiyat və məşğulluq arasında bölmək hər iki riski azaldır.',
      },
      termsUsed: ['reparations', 'debt-relief'],
    },
    {
      id: 'ger-q7-d',
      label: 'D',
      title: {
        en: 'Use the reparation pause to cut heavy-industry corporate taxes while keeping worker taxes high',
        tr: 'Tazminat molasını işçi vergilerini koruyup yalnızca ağır sanayi vergilerini indirmek için kullan',
        az: 'Təzminat fasiləsini işçi vergilərini saxlayıb yalnız ağır sənaye vergilərini azaltmaq üçün istifadə et',
      },
      description: {
        en: 'Boost corporate profit margins fast—triggering bitter worker alienation and surging radical street rallies.',
        tr: 'Şirket kâr marjlarını hızla destekle—ancak işçi kesiminde derin öfke ve radikal yürüyüşleri tetikle.',
        az: 'Şirkət marjalarını tez artır—lakin işçilərdə dərin qəzəb və küçə etirazları yarat.',
      },
      effects: { liquidity: -4, profitability: 12, marketTrust: -16, risk: 18 },
      feedback: {
        en: 'Industrial shares tick higher in Berlin, yet unemployed families feel utterly abandoned by the democratic center.',
        tr: 'Berlin’de sanayi hisseleri hafif yükselir ancak işsiz aileler demokratik merkez tarafından terk edildiklerini hisseder.',
        az: 'Sənaye səhmləri qalxır, lakin işsiz ailələr demokratik hökumətdən üz döndərir.',
      },
      balanceSheetNote: {
        en: 'Skewed corporate tax cuts during severe unemployment erode political stability faster than they lift hiring.',
        tr: 'Ağır işsizlikte tek yanlı şirket vergisi indirimi, istihdam yaratmadan önce siyasi istikrarı aşındırır.',
        az: 'Ağır işsizlikdə birtərəfli şirkət güzəştləri siyasi sabitliyi tez aşındırır.',
      },
      termsUsed: ['reparations'],
      addFlags: ['ger_prussian_cartels'],
    },
  ],
  'ger-q8-danatbank-crash': [
    {
      id: 'ger-q8-c',
      label: 'C',
      title: {
        en: 'Nationalize Danatbank temporarily & merge it with Dresdner Bank under state equity',
        tr: 'Danatbank’ı geçici olarak kamulaştırıp kamu sermayesiyle Dresdner Bank ile birleştir',
        az: 'Danatbankı müvəqqəti milliləşdirib dövlət kapitalı ilə Dresdner Banka birləşdir',
      },
      description: {
        en: 'Stop the [[bank-run|Bank Run]] via orderly state recapitalization—consuming Reichsbank liquidity while preserving depositor savings.',
        tr: 'Düzenli kamu sermayelendirmesiyle [[bank-run|Banka Hücumunu]] durdur—ancak rezerv harca ve banka hissedarlarını sil.',
        az: 'Dövlət kapitallaşması ilə [[bank-run|Bank Panikasını]] dayandır—amma ehtiyat xərclə.',
      },
      effects: { liquidity: -10, profitability: 6, marketTrust: 12, risk: -10 },
      feedback: {
        en: 'Depositors keep their savings and systemic bank contagion halts cleanly, though recapitalization strains the Treasury.',
        tr: 'Mudilerin birikimleri kurtulur ve sistemik bulaşıcılık durur; ancak sermaye enjeksiyonu Hazineyi zorlar.',
        az: 'Əmanətlər xilas olur və yoluxma dayanır, lakin büdcəyə xeyli yük düşür.',
      },
      balanceSheetNote: {
        en: 'State-backed bank mergers with shareholder wipeouts limit moral hazard while restoring deposit safety.',
        tr: 'Hissedarların zarar yazıp mevduatın korunduğu kamu destekli birleşmeler ahlaki tehlikeyi sınırlar.',
        az: 'Səhmdar zərəri və əmanət qorunması ilə birləşmə mənəvi təhlükəni məhdudlaşdırır.',
      },
      termsUsed: ['bank-run', 'systemic-contagion'],
    },
    {
      id: 'ger-q8-d',
      label: 'D',
      title: {
        en: 'Impose a permanent 50% haircut on all bank deposits above 500 Marks to rescue bank solvency',
        tr: 'Bankaları kurtarmak için 500 Mark üzerindeki tüm mevduatlara %50 kalıcı kesinti uygula',
        az: 'Bankları xilas etmək üçün 500 Markdan yuxarı bütün əmanətlərə 50% kəsinti tətbiq et',
      },
      description: {
        en: 'Repair bank balance sheets overnight without printing—wiping out middle-class savers and igniting political explosion.',
        tr: 'Para basmadan banka bilançolarını anında düzelt—ancak orta sınıf tasarruflarını silip siyasi patlama yarat.',
        az: 'Pul çap etmədən bankları xilas et—lakin orta təbəqənin əmanətlərini silib siyasi partlayış yarat.',
      },
      effects: { liquidity: 16, profitability: -12, marketTrust: -24, risk: 24 },
      feedback: {
        en: 'Bank capital ratios jump on paper, yet ruined shopkeepers and savers pour into the streets in fury.',
        tr: 'Banka sermayesi kâğıt üstünde yükselir ancak birikimleri silinen esnaf öfkeyle meydanlara akar.',
        az: 'Bank göstəriciləri düzəlir, lakin əmanətini itirən əhali qəzəblə küçələrə çıxır.',
      },
      balanceSheetNote: {
        en: 'Haircutting ordinary retail deposits destroys trust in the entire financial and political system.',
        tr: 'Sıradan perakende mevduatlara kesinti yapmak tüm finansal ve siyasi sisteme duyulan güveni yıkar.',
        az: 'Adi əmanətlərə kəsinti bütün maliyyə və siyasi etimadı dağıdır.',
      },
      termsUsed: ['systemic-contagion', 'capital-controls'],
    },
  ],
  'ger-q9-mark-devaluation': [
    {
      id: 'ger-q9-c',
      label: 'C',
      title: {
        en: 'Keep official gold parity on paper while introducing a 25% discounted "Export Mark" for trade',
        tr: 'Resmi altın paritesini kâğıt üstünde koru ama ihracatçılara %25 iskontolu "İhracat Markı" aç',
        az: 'Rəsmi qızıl paritetini saxla, amma ixracatçılar üçün 25% endirimli "İxrac Markı" aç',
      },
      description: {
        en: 'Gain de-facto devaluation competitiveness without breaking [[gold-standard|Gold Standard]] treaties—creating complex multi-rate FX bureaucracy.',
        tr: '[[gold-standard|Altın Standardı]] antlaşmasını resmen delmeden fiili ihracat rekabeti kazan—ancak karmaşık çoklu kur bürokrasisini üstlen.',
        az: 'Müqaviləni rəsmi pozmadan ixrac üstünlüyü qazan—amma mürəkkəb çoxlu məzənnə sistemi yarat.',
      },
      effects: { liquidity: 8, profitability: 12, marketTrust: -6, risk: -4 },
      feedback: {
        en: 'German optical and chemical exports regain competitiveness immediately, though exporters spend hours navigating Reichsbank FX permits.',
        tr: 'Alman kimya ve makine ihracatı hızla rekabet kazanır ancak ihracatçılar karmaşık kur izinleriyle boğuşur.',
        az: 'Alman ixracı rəqabət qabiliyyətini qaytarır, lakin bürokratiya xeyli artır.',
      },
      balanceSheetNote: {
        en: 'Multiple exchange rates act as stealth devaluations while introducing administrative distortion.',
        tr: 'Çoklu kur rejimi gizli devalüasyon işlevi görür ama idari bozulma yaratır.',
        az: 'Çoxlu məzənnə gizli devalvasiya kimi işləyir, lakin inzibati xərc yaradır.',
      },
      termsUsed: ['gold-standard', 'deflationary-spiral'],
    },
    {
      id: 'ger-q9-d',
      label: 'D',
      title: {
        en: 'Devalue the Mark abruptly by 45% without capital controls to crush foreign rivals',
        tr: 'Sermaye kontrolsüz ani %45 devalüasyonla tüm yabancı rakipleri fiyatla ez',
        az: 'Kapital nəzarəti olmadan Markı qəfil 45% devalvasiya et',
      },
      description: {
        en: 'Supercharge export pricing overnight—while exploding German dollar-denominated debt burdens and reviving 1923 panic.',
        tr: 'İhracat fiyatını bir gecede ucuzlat—ancak döviz cinsi dış borç yükünü patlatıp 1923 korkusunu dirilt.',
        az: 'İxracı kəskin ucuzlaşdır—lakin xarici borc yükünü qatlayıb 1923 panikasını oyat.',
      },
      effects: { liquidity: -12, profitability: 14, marketTrust: -16, risk: 18 },
      feedback: {
        en: 'Export orders surge briefly, yet dollar-indebted German cities face instant insolvency and housewives panic-buy groceries.',
        tr: 'İhracat siparişleri kısa sıçrar ancak dolar borçlu Alman kentleri iflasa sürüklenir ve halk panikle erzak stoklar.',
        az: 'İxrac artsa da, dollar borclu bələdiyyələr müflis olur və əhali ərzaq panikasına düşür.',
      },
      balanceSheetNote: {
        en: 'Disorderly maxi-devaluations with large foreign-currency debt trigger balance-sheet insolvencies.',
        tr: 'Yüksek döviz borcu varken kontrolsüz sert devalüasyon bilanço iflaslarını tetikler.',
        az: 'Böyük xarici borc fonunda kəskin devalvasiya balans müflisliyinə yol açır.',
      },
      termsUsed: ['gold-standard'],
    },
  ],
  'ger-q10-final-fork': [
    {
      id: 'ger-q10-c',
      label: 'C',
      title: {
        en: 'Issue tradable Tax-Credit Vouchers (Steuergutscheine) to factories that hire unemployed workers',
        tr: 'İşsiz istihdam eden fabrikalara ticareti yapılabilir Vergi Kredisi Kuponları dağıt',
        az: 'İşsizləri işə götürən zavodlara vergi krediti kuponları payla',
      },
      description: {
        en: 'Stimulate private hiring via future tax offsets instead of direct public payrolls—moderate [[fiscal-multiplier|Fiscal Multiplier]] with lower deficit shock.',
        tr: 'Doğrudan kamu borcu yerine gelecek vergi mahsubuyla özel istihdamı destekle—daha ılımlı bir [[fiscal-multiplier|Mali Çarpan]] kabul et.',
        az: 'Birbaşa dövlət xərci əvəzinə gələcək vergi güzəşti ilə özəl məşğulluğu stimullaşdır.',
      },
      effects: { liquidity: -4, profitability: 10, marketTrust: 6, risk: -8 },
      feedback: {
        en: 'Private factories slowly recall skilled machinists using tax vouchers, though unions warn the recovery still feels too timid.',
        tr: 'Özel fabrikalar vergi kuponlarıyla kalifiye işçileri geri çağırmaya başlar ancak sendikalar hızı yetersiz bulur.',
        az: 'Özəl fabriklər işçiləri geri çağırmağa başlayır, amma həmkarlar templəri yavaş sayır.',
      },
      balanceSheetNote: {
        en: 'Tax-voucher employment credits (historically Papen’s 1932 scheme) nudge hiring gently with delayed fiscal impact.',
        tr: 'Vergi kuponu teşvikleri istihdamı kademeli destekler ve bütçe yükünü sonraki yıllara yayar.',
        az: 'Vergi kuponları məşğulluğu tədricən dəstəkləyir və büdcə yükünü bölüşdürür.',
      },
      termsUsed: ['fiscal-multiplier', 'keynesian-stimulus'],
    },
    {
      id: 'ger-q10-d',
      label: 'D',
      title: {
        en: 'Fund massive secret rearmament contracts using off-budget MEFO-style shadow bills',
        tr: 'Bütçe dışı gizli gölge bonolarla dev silahlanma ve ağır sanayi siparişleri başlat',
        az: 'Büdcədənkənar gizli veksellərlə nəhəng hərbi-sənaye sifarişlərinə başla',
      },
      description: {
        en: 'Ignite rapid heavy-industry hiring immediately—poisoning European peace treaties and empowering anti-democratic military cliques.',
        tr: 'Ağır sanayi istihdamını anında patlat—ancak Avrupa barışını ve demokratik sivil kontrolü tehlikeye at.',
        az: 'Ağır sənayedə sürətli iş yerləri aç—lakin demokratik nəzarəti və sülhü təhlükəyə at.',
      },
      effects: { liquidity: -8, profitability: 16, marketTrust: -18, risk: 20 },
      feedback: {
        en: 'Steel mills roar back to full shifts, yet generals and extremists gain dangerous leverage over the fragile Republic.',
        tr: 'Çelik tesisleri tam kapasite çalışır ancak askeri ve radikal klikler kırılgan Cumhuriyet üzerinde tehlikeli güç kazanır.',
        az: 'Polad zavodları tam gücü ilə işləyir, lakin ekstremist qüvvələr respublika üzərində təsir qazanır.',
      },
      balanceSheetNote: {
        en: 'Militarized deficit spending stimulates short-term output at the cost of democratic erosion and war risk.',
        tr: 'Askerileşmiş açık finansmanı kısa vadeli çıktıyı büyütür ama demokrasiyi ve barışı yıkar.',
        az: 'Hərbiləşdirilmiş kəsir qısa çıxış verir, lakin demokratiyanı və sabitliyi təhdid edir.',
      },
      termsUsed: ['keynesian-stimulus'],
      addFlags: ['ger_mefo_bills'],
    },
  ],
  'ger-q11-lausanne-end': [
    {
      id: 'ger-q11-c',
      label: 'C',
      title: {
        en: 'Use the Lausanne settlement to issue a low-interest European reconstruction loan in London & Paris',
        tr: 'Lozan uzlaşmasını kullanarak Londra ve Paris’ten düşük faizli yeniden inşa kredisi çıkar',
        az: 'Lozanna razılaşmasından istifadə edib London və Parisdən ucuz bərpa krediti cəlb et',
      },
      description: {
        en: 'Turn permanent [[debt-relief|Debt Relief]] into fresh international liquidity—accepting new foreign monitoring benchmarks.',
        tr: 'Kalıcı [[debt-relief|Borç Hafifletmesini]] taze dış likiditeye dönüştür—ancak uluslararası mali gözetim koşullarını kabul et.',
        az: 'Daimi [[debt-relief|Borc Güzəştini]] yeni beynəlxalq likvidliyə çevir—amma xarici monitorinq şərtlərini qəbul et.',
      },
      effects: { liquidity: 14, profitability: 8, marketTrust: -4, risk: -6 },
      feedback: {
        en: 'Fresh sterling and franc inflows lower German borrowing costs sharply, though nationalist papers rail against foreign oversight.',
        tr: 'Taze dış fon girişi borçlanma faizlerini hızla düşürür ancak milliyetçi basın dış gözetimi eleştirir.',
        az: 'Yeni xarici vəsait kredit xərclərini salır, lakin millətçi mətbuat xarici nəzarəti tənqid edir.',
      },
      balanceSheetNote: {
        en: 'Re-entering sovereign credit markets after debt relief accelerates investment recovery.',
        tr: 'Borç indirimi sonrası uluslararası kredi piyasasına dönüş yatırım toparlanmasını hızlandırır.',
        az: 'Borc güzəştindən sonra beynəlxalq bazara qayıdış bərpanı sürətləndirir.',
      },
      termsUsed: ['reparations', 'debt-relief'],
    },
    {
      id: 'ger-q11-d',
      label: 'D',
      title: {
        en: 'Refuse even the final token 3-billion-Mark Lausanne bond to stage a nationalist walkout',
        tr: 'Sembolik son 3 milyar Marklık Lozan tahvilini bile reddedip masadan kalk',
        az: 'Simvolik son 3 milyard Marklıq ödənişi belə rədd edib konfransı tərk et',
      },
      description: {
        en: 'Win wild nationalist applause at home—torpedoing European goodwill and freezing capital inflows.',
        tr: 'İçeride milliyetçi coşku topla—ancak Avrupa’daki iyi niyeti dinamitleyip sermaye girişini dondur.',
        az: 'Daxildə millətçi alqış qazan—lakin Avropa dəstəyini və kapital axınını blokla.',
      },
      effects: { liquidity: -14, profitability: -8, marketTrust: -10, risk: 18 },
      feedback: {
        en: 'Extremist rallies cheer your walkout, yet credit markets freeze instantly and Berlin loses its diplomatic breakthrough.',
        tr: 'Radikal mitingler masadan kalkmanızı kutlar ancak kredi piyasaları anında donar.',
        az: 'Radikallar alqışlayır, lakin kredit bazarları dərhal donur.',
      },
      balanceSheetNote: {
        en: 'Rejecting concessional final settlements destroys diplomatic credibility for zero fiscal gain.',
        tr: 'Avantajlı nihai borç uzlaşmasını reddetmek sıfır mali kazançla diplomatik güveni yıkar.',
        az: 'Əlverişli yekun razılaşmanı rədd etmək diplomatik etibarı dağıdır.',
      },
      termsUsed: ['reparations'],
    },
  ],
  'ger-q12-weimar-destiny': [
    {
      id: 'ger-q12-c',
      label: 'C',
      title: {
        en: 'Enact a constitutional Social Market Charter tying central bank independence to job insurance',
        tr: 'Merkez bankası bağımsızlığını işsizlik güvencesiyle birleştiren Sosyal Piyasa Yasası çıkar',
        az: 'Mərkəzi bank müstəqilliyini işsizlik sığortası ilə birləşdirən Sosial Bazar Xartiyası qəbul et',
      },
      description: {
        en: 'Balance sound currency with [[automatic-stabilizers|Automatic Stabilizers]]—requiring modest tax sacrifices from all classes.',
        tr: 'Sağlam para ile [[automatic-stabilizers|Otomatik Dengeleyicileri]] uzlaştır—tüm kesimlerden makul vergi fedakârlığı iste.',
        az: 'Sağlam valyuta ilə [[automatic-stabilizers|Avtomatik Sabitləşdiriciləri]] birləşdir—hər təbəqədən kiçik vergi öhdəliyi al.',
      },
      effects: { liquidity: 4, profitability: 10, marketTrust: 14, risk: -12 },
      feedback: {
        en: 'Moderate parties rally around a durable social-market blueprint, laying foundations for democratic stability.',
        tr: 'Merkez partiler kalıcı bir sosyal piyasa çerçevesinde birleşir ve demokratik istikrar güçlenir.',
        az: 'Mərkəzçi qüvvələr sosial bazar modelində birləşir və demokratik sabitlik möhkəmlənir.',
      },
      balanceSheetNote: {
        en: 'Combining monetary discipline with automatic social buffers creates resilient democratic capitalism.',
        tr: 'Parasal disiplin ile otomatik sosyal tamponların bileşimi dayanıklı demokratik kapitalizm kurar.',
        az: 'Pul intizamı ilə sosial buferlərin birləşməsi dayanıqlı iqtisadiyyat yaradır.',
      },
      termsUsed: ['automatic-stabilizers'],
    },
    {
      id: 'ger-q12-d',
      label: 'D',
      title: {
        en: 'Suspend Reichstag elections for 2 years to "stabilize markets by decree"',
        tr: '"Piyasaları kararnameyle istikrara kavuşturmak" adına seçimleri 2 yıl askıya al',
        az: '"Bazarları sabitləşdirmək" adı ilə parlament seçkilərini 2 il dayandır',
      },
      description: {
        en: 'Silence parliamentary gridlock immediately—fatally hollowing out democratic legitimacy.',
        tr: 'Meclis kilitlenmesini anında sustur—ancak demokratik meşruiyetin altını ölümcül biçimde oy.',
        az: 'Parlament mübahisəsini dərhal kəs—lakin demokratik legitimliyi ölümcül zəiflət.',
      },
      effects: { liquidity: 8, profitability: 4, marketTrust: -24, risk: 24 },
      feedback: {
        en: 'Decrees pass without debate, yet suspending constitutional elections hands extremists the moral weapon they waited for.',
        tr: 'Kararnameler tartışmasız çıkar ancak seçimleri askıya almak aşırılıkçılara bekledikleri kozu verir.',
        az: 'Fərmanlar müzakirəsiz çıxır, lakin seçkilərin dayandırılması ekstremistlərin əlinə fürsət verir.',
      },
      balanceSheetNote: {
        en: 'Sacrificing constitutional legitimacy for executive convenience destroys long-run institutional stability.',
        tr: 'Yürütme kolaylığı uğruna anayasal meşruiyeti feda etmek uzun vadeli istikrarı yok eder.',
        az: 'İcra rahatlığı naminə konstitusion legitimliyi qurban vermək sabitliyi dağıdır.',
      },
      termsUsed: ['keynesian-stimulus'],
    },
  ],

  // ==========================================================================
  // 1929 SOVIET UNION / USSR (12 Quarters -> 4 Choices Each)
  // ==========================================================================
  'ussr-q1-western-machinery': [
    {
      id: 'ussr-q1-c',
      label: 'C',
      title: {
        en: 'Offer foreign engineering firms 10-year timber & mineral concessions in exchange for plants',
        tr: 'Fabrika kurulumu karşılığında Batılı şirketlere 10 yıllık kereste ve maden imtiyazı ver',
        az: 'Zavod qurulması qarşılığında Qərb şirkətlərinə 10 illik meşə və mədən imtiyazı ver',
      },
      description: {
        en: 'Acquire [[capital-goods|Capital Goods]] and [[technology-transfer|Technology Transfer]] without draining [[hard-currency|Hard Currency]]—angering ideological hardliners.',
        tr: '[[hard-currency|Sert Döviz]] harcamadan [[capital-goods|Sermaye Malı]] ve [[technology-transfer|Teknoloji Transferi]] al—ancak ideolojik şahinlerin tepkisini çek.',
        az: '[[hard-currency|Sərt Valyuta]] xərcləmədən avadanlıq al—lakin ideoloji dairələrin etirazını gözə al.',
      },
      effects: { liquidity: 12, profitability: 8, marketTrust: -12, risk: -4 },
      feedback: {
        en: 'Modern tractor lines assemble swiftly without emptying Moscow’s gold reserves, though Party ideologues grumble over foreign concessions.',
        tr: 'Modern traktör hatları Moskova altını tükenmeden kurulur ancak parti ideologları yabancı imtiyazlara sert bakar.',
        az: 'Müasir zavodlar qızıl xərcləmədən qurulur, lakin partiya ideoloqları imtiyazlardan narazı qalır.',
      },
      balanceSheetNote: {
        en: 'Resource-backed concessions conserve foreign exchange at the cost of ideological friction.',
        tr: 'Doğal kaynak imtiyazları dövizi korur ama ideolojik ve egemenlik sürtünmesi yaratır.',
        az: 'Təbii sərvət imtiyazları valyutanı qoruyur, amma ideoloji gərginlik yaradır.',
      },
      termsUsed: ['technology-transfer', 'capital-goods', 'hard-currency'],
      addFlags: ['ussr_nep_concession'],
    },
    {
      id: 'ussr-q1-d',
      label: 'D',
      title: {
        en: 'Strip museum art treasures & church silver to buy maximum US machinery with cash',
        tr: 'Peşin parayla maksimum ABD makinesi almak için müze sanat eserlerini ve gümüşleri sat',
        az: 'Maksimum ABŞ avadanlığı almaq üçün muzey incilərini və tarixi gümüşləri sat',
      },
      description: {
        en: 'Raise instant [[hard-currency|Hard Currency]] without foreign credit—sparking cultural outrage and depleting irreplaceable national assets.',
        tr: 'Dış kredi almadan anında [[hard-currency|Sert Döviz]] topla—ancak kültürel mirası tüketip içeride sessiz tepki biriktir.',
        az: 'Xarici borcsuz dərhal valyuta yığ—lakin əvəzsiz milli sərvətləri itir və narazılıq yarat.',
      },
      effects: { liquidity: 14, profitability: 10, marketTrust: -8, risk: 10 },
      feedback: {
        en: 'Hermitage masterpieces trade in London for blast-furnace turbines, funding machinery fast at immense cultural cost.',
        tr: 'Ermitaj eserleri Londra’da yüksek fırın türbinleriyle takas edilir; makine hızla gelir ama kültürel kayıp ağırdır.',
        az: 'Muzey əsərləri avadanlıqla dəyişdirilir; sənaye tez vəsait alır, amma mədəni itki böyük olur.',
      },
      balanceSheetNote: {
        en: 'Liquidating irreplaceable heritage assets generates one-time hard currency without building sustainable export capacity.',
        tr: 'Geri dönüşsüz kültürel varlık satışı tek seferlik döviz üretir ama kalıcı ihracat gücü kurmaz.',
        az: 'Tarixi sərvətlərin satışı birdəfəlik valyuta verir, davamlı ixrac gücü yaratmır.',
      },
      termsUsed: ['hard-currency', 'capital-goods'],
    },
  ],
  'ussr-q2-five-year-acceleration': [
    {
      id: 'ussr-q2-c',
      label: 'C',
      title: {
        en: 'Concentrate taut quotas strictly on bottleneck sectors (coal, rail, power) while keeping consumer targets flat',
        tr: 'Sıkı hedefleri yalnız darboğaz sektörlere (kömür, demiryolu, elektrik) odakla',
        az: 'Sərt kvotaları yalnız darlıq sahələrinə (kömür, dəmir yolu, enerji) yönəlt',
      },
      description: {
        en: 'Eliminate [[supply-bottleneck|Supply Bottlenecks]] selectively without collapsing the entire [[five-year-plan|Five-Year Plan]]—leaving consumer shelves bare.',
        tr: 'Tüm [[five-year-plan|Beş Yıllık Planı]] kilitlemeden [[supply-bottleneck|Arz Darboğazlarını]] çöz—ancak tüketim mallarında kıtlığı kabul et.',
        az: 'Planı iflic etmədən [[supply-bottleneck|Təchizat Darlıqlarını]] aç—amma istehlak mallarında qıtlığı qəbul et.',
      },
      effects: { liquidity: 10, profitability: 6, marketTrust: 6, risk: 4 },
      feedback: {
        en: 'Coal and rail deliveries finally keep pace with steel furnaces, though urban workers complain about empty shoe and soap stores.',
        tr: 'Kömür ve demiryolu teslimatları çelik fırınlarına yetişir ancak şehirlerde ayakkabı ve sabun rafları boş kalır.',
        az: 'Kömür və dəmir yolu metallurgiyaya çatır, lakin mağazalarda gündəlik mallar qıt qalır.',
      },
      balanceSheetNote: {
        en: 'Prioritizing upstream bottlenecks raises industrial throughput while suppressing near-term household living standards.',
        tr: 'Üst darboğazlara odaklanmak sanayi çıktısını artırır ama kısa vadeli tüketici refahını bastırır.',
        az: 'Əsas darlıqlara fokuslanmaq sənayeni sürətləndirir, lakin istehlak rifahını azaldır.',
      },
      termsUsed: ['supply-bottleneck', 'five-year-plan'],
    },
    {
      id: 'ussr-q2-d',
      label: 'D',
      title: {
        en: 'Allow factories to inflate output reports with shoddy goods to hit "Five in Four" on paper',
        tr: 'Kâğıt üstünde hedef tutsun diye düşük kaliteli seri üretim raporlarına göz yum',
        az: 'Kağız üzərində plan dolsun deyə keyfiyyətsiz istehsal hesabatlarına göz yum',
      },
      description: {
        en: 'Deliver dazzling headline plan numbers to Moscow—masking [[soft-budget-constraint|Soft Budget Constraint]] waste and defective machinery.',
        tr: 'Moskova’ya parlak plan rakamları sun—ancak [[soft-budget-constraint|Yumuşak Bütçe Kısıtı]] israfını ve bozuk makineleri gizle.',
        az: 'Moskvaya gözəl plan rəqəmləri təqdim et—lakin [[soft-budget-constraint|Yumşaq Büdcə]] israfını və qüsurlu texnikanı gizlət.',
      },
      effects: { liquidity: 8, profitability: -12, marketTrust: 10, risk: 14 },
      feedback: {
        en: 'Pravda prints celebratory quota charts, yet half the newly shipped tractors break down in the mud on their first morning.',
        tr: 'Pravda zafer grafikleri basar ancak yeni traktörlerin yarısı ilk sabah tarlada arızalanır.',
        az: 'Qəzetlər uğur xəbərləri yazır, lakin yeni traktorların yarısı ilk gündə sıradan çıxır.',
      },
      balanceSheetNote: {
        en: 'Gross-output tonnage targets without quality accountability generate massive real resource destruction.',
        tr: 'Kalite denetimsiz miktar kotaları büyük ölçekli reel kaynak israfına yol açar.',
        az: 'Keyfiyyət nəzarətsiz kəmiyyət planları böyük resurs itkisinə səbəb olur.',
      },
      termsUsed: ['soft-budget-constraint', 'five-year-plan'],
    },
  ],
  'ussr-q3-collectivization': [
    {
      id: 'ussr-q3-c',
      label: 'C',
      title: {
        en: 'Offer voluntary Machine-Tractor Station (MTS) cooperatives with fair grain prices',
        tr: 'Adil tahıl fiyatıyla gönüllü Makine-Traktör İstasyonu (MTS) kooperatifleri kur',
        az: 'Ədalətli taxıl qiyməti ilə könüllü Maşın-Traktor Stansiyası kooperativləri yarat',
      },
      description: {
        en: 'Narrow the [[price-scissors|Price Scissors]] gently so peasants pool fields voluntarily—requiring industrial goods shipments to villages and slowing party collectivization pace.',
        tr: '[[price-scissors|Fiyat Makasını]] daraltarak köylüyü gönüllü birleştir—ancak köylere sanayi malı ayır ve yavaş tempoyu kabul et.',
        az: '[[price-scissors|Qiymət Qayçısını]] daraldıb kəndliləri könüllü birləşdir—amma kəndə mal göndər və yavaş tempi qəbul et.',
      },
      effects: { liquidity: -4, profitability: 6, marketTrust: -8, risk: -14 },
      feedback: {
        en: 'Peasants keep their livestock alive instead of slaughtering herds in protest, though impatient hardliners accuse Gosplan of "right deviation".',
        tr: 'Köylüler sürülerini kesmek yerine üretime devam eder; ancak sabırsız şahinler Gosplan’ı yavaşlıkla suçlar.',
        az: 'Kəndlilər mal-qaranı qırmır və istehsal qorunur, lakin sərt xətt tərəfdarları sizi tənqid edir.',
      },
      balanceSheetNote: {
        en: 'Incentive-compatible agrarian cooperatives preserve livestock capital and prevent forced-requisition collapse.',
        tr: 'Teşvik uyumlu kooperatifler hayvan varlığını korur ve zorunlu toplama kaynaklı çöküşü önler.',
        az: 'Stimullu kooperativlər kənd kapitalını qoruyur və kəskin çöküşün qarşısını alır.',
      },
      termsUsed: ['price-scissors', 'collectivization'],
      addFlags: ['ussr_nep_concession'],
    },
    {
      id: 'ussr-q3-d',
      label: 'D',
      title: {
        en: 'Deploy urban shock brigades to seize hidden seed grain & expand penal labor camps',
        tr: 'Gizli tohumluk tahıla el koymak için şehirli şok tugayları ve çalışma kamplarını büyüt',
        az: 'Gizli toxumluq taxılı yığmaq üçün şəhər dəstələri göndər və əmək düşərgələrini böyüt',
      },
      description: {
        en: 'Extract maximum grain and forced timber labor immediately—pushing rural famine and revolt danger into the red zone.',
        tr: 'Anında maksimum tahıl ve zorunlu işgücü çıkar—ancak kırsal kıtlık ve isyan tehlikesini kırmızı alarma taşı.',
        az: 'Dərhal maksimum taxıl və məcburi işçi qüvvəsi çıxar—lakin aclıq və üsyan riskini kritik həddə çatdır.',
      },
      effects: { liquidity: 12, profitability: 12, marketTrust: 8, risk: 28 },
      feedback: {
        en: 'Railcars roll full to ports for one season, yet seizing next spring’s seed grain guarantees a horrifying harvest collapse.',
        tr: 'Vagonlar bir mevsim limanlara dolu gider ancak baharlık tohumluğa el koymak korkunç bir hasat çöküşünü garantiler.',
        az: 'Vaqonlar limanlara dolub gedir, lakin yazlıq toxumun götürülməsi dəhşətli məhsul çöküşü yaradır.',
      },
      balanceSheetNote: {
        en: 'Seizing agricultural seed stock destroys future productive capacity and precipitates catastrophic famine.',
        tr: 'Tohumluk stoğuna el koymak gelecek üretim kapasitesini yok eder ve yıkıcı kıtlığı tetikler.',
        az: 'Toxumluq ehtiyatın müsadirəsi gələcək istehsalı məhv edir və aclığa səbəb olur.',
      },
      termsUsed: ['collectivization', 'forced-extraction'],
      addFlags: ['forced_collectivization', 'ussr_forced_labor_surge'],
    },
  ],
  'ussr-q4-grain-exports': [
    {
      id: 'ussr-q4-c',
      label: 'C',
      title: {
        en: 'Negotiate longer 4-year German industrial supplier credits to cut immediate grain sales in half',
        tr: 'Acil tahıl ihracatını yarıya indirmek için 4 yıllık uzun Alman makine kredisi müzakere et',
        az: 'Təcili taxıl ixracını yarıya salmaq üçün 4 illik alman avadanlıq krediti razılaşdır',
      },
      description: {
        en: 'Avoid devastating [[forced-extraction|Forced Extraction]] at rock-bottom [[terms-of-trade|Terms of Trade]]—accepting higher foreign interest costs later.',
        tr: 'Dip [[terms-of-trade|Ticaret Hadlerinden]] yıkıcı [[forced-extraction|Zorunlu Tahıl Çıkarımını]] azalt—ancak ileride daha yüksek dış faiz yükünü kabul et.',
        az: 'Aşağı qiymətlə ağır [[forced-extraction|Məcburi Çıxarışı]] yarıya sal—amma gələcək xarici faiz yükünü qəbul et.',
      },
      effects: { liquidity: 8, profitability: 6, marketTrust: -4, risk: -10 },
      feedback: {
        en: 'German factories desperate for Depression-era orders agree to extended credit terms, sparing millions of tons of peasant grain.',
        tr: 'Buhranda siparişe muhtaç Alman fabrikaları uzun vadeyi kabul eder ve milyonlarca ton köy tahılı kurtulur.',
        az: 'Sifarişə ehtiyacı olan alman zavodları uzun kredit müddətini qəbul edir və kənd taxılı qorunur.',
      },
      balanceSheetNote: {
        en: 'Trade credit stretching avoids fire-sale commodity dumping during depressed global prices.',
        tr: 'Ticari kredi vadesini uzatmak küresel fiyat diplerinde zararına emtia satışını önler.',
        az: 'Kredit müddətinin uzadılması aşağı qiymətlə əmtəə satışının qarşısını alır.',
      },
      termsUsed: ['forced-extraction', 'terms-of-trade'],
    },
    {
      id: 'ussr-q4-d',
      label: 'D',
      title: {
        en: 'Dump Baku oil & Ural timber 30% below world prices to flood European ports with cash sales',
        tr: 'Avrupa limanlarına dünya fiyatının %30 altında Bakü petrolü ve kereste dampingi yap',
        az: 'Avropa limanlarına dünya qiymətindən 30% ucuz Bakı nefti və meşə məhsulu sat',
      },
      description: {
        en: 'Earn rapid [[hard-currency|Hard Currency]] without stripping grain—triggering Western anti-dumping boycotts and burning natural-resource wealth.',
        tr: 'Tahıla dokunmadan hızlı [[hard-currency|Sert Döviz]] kazan—ancak Batı anti-damping boykotlarını ve kaynak israfını göze al.',
        az: 'Taxıla toxunmadan tez [[hard-currency|Sərt Valyuta]] qazan—lakin Qərb anti-dampinq boykotlarını və sərvət itkisini gözə al.',
      },
      effects: { liquidity: 4, profitability: 10, marketTrust: -8, risk: 6 },
      feedback: {
        en: 'Cash pours in from discounted oil tankers, sparing village grain, yet Western trade ministries launch retaliatory Soviet import bans.',
        tr: 'İndirimli petrol tankerlerinden nakit akar ve köy tahılı korunur; ancak Batılı bakanlıklar anti-damping yasakları başlatır.',
        az: 'Ucuz neft satışından valyuta gəlir, lakin Qərb ölkələri anti-dampinq məhdudiyyətləri tətbiq edir.',
      },
      balanceSheetNote: {
        en: 'Predatory commodity dumping erodes unit export revenues and triggers foreign market closures.',
        tr: 'Agresif emtia dampingi birim ihracat gelirini düşürür ve dış pazarların kapanmasına yol açar.',
        az: 'Aqressiv dampinq vahid ixrac gəlirini azaldır və xarici bazarların bağlanmasına səbəb olur.',
      },
      termsUsed: ['hard-currency', 'terms-of-trade'],
    },
  ],
  'ussr-q5-magnitogorsk': [
    {
      id: 'ussr-q5-c',
      label: 'C',
      title: {
        en: 'Scale back blast-furnace size by 25% to match existing coal & rail supply cleanly',
        tr: 'Mevcut kömür ve ray kapasitesine uyması için yüksek fırın ölçeğini %25 küçült',
        az: 'Mövcud kömür və dəmir yolu gücünə uyğun olaraq soba miqyasını 25% kiçilt',
      },
      description: {
        en: 'Solve the [[supply-bottleneck|Supply Bottleneck]] realistically with less hard-currency waste—disappointing grand propaganda targets.',
        tr: 'Daha az döviz israfıyla [[supply-bottleneck|Arz Darboğazını]] gerçekçi biçimde çöz—ancak büyük propaganda hedeflerini küçült.',
        az: 'Daha az israfla [[supply-bottleneck|Təchizat Darlığını]] real həll et—amma böyük təbliğat rəqəmlərini azalt.',
      },
      effects: { liquidity: 6, profitability: 8, marketTrust: -8, risk: -8 },
      feedback: {
        en: 'Smaller furnaces come online smoothly without paralyzing Siberian trains, though Moscow editors grumble at scaled-back slogans.',
        tr: 'Daha dengeli fırınlar Sibirya trenlerini kilitlemeden üretime geçer; ancak Moskova’da hedef revizyonu eleştirilir.',
        az: 'Daha real sobalar qatarları tıxamadan işə düşür, lakin Moskvada plan azaldılması narazılıq doğurur.',
      },
      balanceSheetNote: {
        en: 'Right-sizing capital projects to transport capacity eliminates costly idle bottlenecks.',
        tr: 'Yatırım ölçeğini lojistik kapasiteye uydurmak pahalı atıl darboğazları önler.',
        az: 'Layihə miqyasını nəqliyyat gücünə uyğunlaşdırmaq bahalı dayanmaları önləyir.',
      },
      termsUsed: ['supply-bottleneck'],
    },
    {
      id: 'ussr-q5-d',
      label: 'D',
      title: {
        en: 'Divert food & heating coal trains from civilian cities directly to Magnitogorsk steelworks',
        tr: 'Sivil şehirlerin gıda ve kömür trenlerini doğrudan Magnitogorsk çelik tesislerine yönlendir',
        az: 'Şəhərlərin ərzaq və kömür qatarlarını birbaşa Maqnitoqorsk zavoduna yönəlt',
      },
      description: {
        en: 'Keep blast furnaces blazing at maximum steel tonnage—causing freezing winter apartments and urban bread lines.',
        tr: 'Yüksek fırınları maksimum çelik tonajında tut—ancak şehirlerde soğuk kış ve ekmek kuyruklarını büyüt.',
        az: 'Polad istehsalını zirvədə saxla—lakin şəhərlərdə soyuq qış və çörək qıtlığı yarat.',
      },
      effects: { liquidity: 16, profitability: -4, marketTrust: 6, risk: 18 },
      feedback: {
        en: 'Molten pig iron pours on schedule in the Urals while freezing workers in distant towns protest empty coal yards.',
        tr: 'Urallarda erimiş demir takvime uygun akar ancak uzak kentlerde boş kömür depoları öfke doğurur.',
        az: 'Uralda polad planı dolur, lakin digər şəhərlərdə soyuq və qıtlıq qəzəb doğurur.',
      },
      balanceSheetNote: {
        en: 'Command reallocation hits showcase industrial targets by starving civilian consumption.',
        tr: 'Emirle kaynak kaydırma vitrin sanayi hedeflerini tutturur ama sivil tüketimi çökertir.',
        az: 'Məcburi resurs bölgüsü ağır sənayeni qidalandırır, lakin əhalinin təminatını pisləşdirir.',
      },
      termsUsed: ['supply-bottleneck', 'soft-budget-constraint'],
      addFlags: ['ussr_forced_labor_surge'],
    },
  ],
  'ussr-q6-foreign-engineers': [
    {
      id: 'ussr-q6-c',
      label: 'C',
      title: {
        en: 'Pay Western engineers 50% in rubles + privileged food stores to conserve hard gold',
        tr: 'Altın tasarrufu için Batılı mühendislere ücretin yarısını ruble ve özel erzak mağazasıyla öde',
        az: 'Qızılı qorumaq üçün Qərb mühəndislərinə maaşın yarısını rubl və xüsusi təminatla ver',
      },
      description: {
        en: 'Retain vital [[technology-transfer|Technology Transfer]] at lower gold cost—creating visible inequality between foreign experts and local workers.',
        tr: 'Daha az altınla hayati [[technology-transfer|Teknoloji Transferini]] koru—ancak yabancı uzmanlarla yerli işçiler arasında göze batan eşitsizlik yarat.',
        az: 'Daha az qızılla [[technology-transfer|Texnologiya Transferini]] saxla—amma yerli işçilərlə fərq narazılıq yaratsın.',
      },
      effects: { liquidity: 10, profitability: 6, marketTrust: -6, risk: 4 },
      feedback: {
        en: 'Most engineers stay on site and Moscow saves precious gold, though Soviet machinists resent special foreign Insnab grocery shops.',
        tr: 'Mühendislerin çoğu kalır ve Moskova altın tasarruf eder; ancak yerli işçiler özel yabancı mağazalarına içerler.',
        az: 'Mühəndislərin çoxu qalır və qızıl qorunur, lakin yerli işçilər xüsusi mağazalara görə narazı qalır.',
      },
      balanceSheetNote: {
        en: 'In-kind compensation packages lower hard-currency outlays while generating workplace social friction.',
        tr: 'Ayni ücret paketleri döviz çıkışını düşürür ama işyerinde toplumsal sürtünme doğurur.',
        az: 'Natural ödənişlər valyuta xərcini azaldır, amma iş yerində sosial gərginlik yaradır.',
      },
      termsUsed: ['technology-transfer', 'human-capital'],
    },
    {
      id: 'ussr-q6-d',
      label: 'D',
      title: {
        en: 'Copy foreign blueprints aggressively without licensing & expel Western consultants',
        tr: 'Lisans ödemeden Batı tasarımlarını kopyala ve yabancı danışmanları sınır dışı et',
        az: 'Lisenziya ödəmədən Qərb çertyojlarını kopyala və xarici mütəxəssisləri çıxar',
      },
      description: {
        en: 'Eliminate foreign salary outflows immediately—leading to severe factory defects and diplomatic fallout.',
        tr: 'Yabancı maaş çıkışını anında sıfırla—ancak ağır üretim hatalarını ve Batı ambargosunu göze al.',
        az: 'Xarici maaş xərclərini dərhal sıfırla—lakin yüksək istehsal qüsurlarını və Qərb təzyiqini gözə al.',
      },
      effects: { liquidity: -8, profitability: 12, marketTrust: 6, risk: 14 },
      feedback: {
        en: 'Gold outflows drop overnight, yet without experienced metallurgists to calibrate furnaces, defective steel batches pile up.',
        tr: 'Altın çıkışı anında durur ancak fırınları kalibre edecek uzman kalmayınca hatalı çelik partileri birikir.',
        az: 'Qızıl xərci azalır, lakin mütəxəssis çatışmazlığından qüsurlu məhsullar artır.',
      },
      balanceSheetNote: {
        en: 'Blueprints without tacit engineering human capital yield poor industrial reliability.',
        tr: 'Örtük mühendislik bilgisi olmadan yalnızca plan kopyalamak düşük sanayi verimi üretir.',
        az: 'Mühəndis təcrübəsi olmadan yalnız çertyoj kopyalamaq keyfiyyəti kəskin salır.',
      },
      termsUsed: ['human-capital', 'technology-transfer'],
    },
  ],
  'ussr-q7-urban-rationing': [
    {
      id: 'ussr-q7-c',
      label: 'C',
      title: {
        en: 'Tie tiered food rations strictly to factory piece-rate productivity (shock-worker cards)',
        tr: 'Kademeli gıda karnelerini doğrudan fabrika parça-başı verimliliğine bağla',
        az: 'Ərzaq talonlarını birbaşa zavod məhsuldarlığına bağla (zərbəçi kartları)',
      },
      description: {
        en: 'Motivate urban steel output without diverting heavy-industry [[capital-goods|Capital Goods]]—leaving weaker dependents and elderly on starvation rations.',
        tr: 'Ağır sanayi bütçesini bozmadan üretimi kamçıla—ancak düşük verimli ve yaşlı kesimi ağır kıtlık riskine it.',
        az: 'Ağır sənaye büdcəsini azaltmadan məhsuldarlığı artır—amma zəif qrupları ağır qıtlıq riskində qoy.',
      },
      effects: { liquidity: 10, profitability: 4, marketTrust: -4, risk: 10 },
      feedback: {
        en: 'Top steelworkers earn double bread rations and beat quotas, while low-tier clerks and dependents struggle to survive winter.',
        tr: 'Öncü işçiler yüksek tayınla hedefleri aşar ancak alt kademe aileler kışı çıkarmakta zorlanır.',
        az: 'Qabaqcıl işçilər planı aşır, lakin aşağı təminatlı ailələr ağır qıtlıq yaşayır.',
      },
      balanceSheetNote: {
        en: 'Performance-linked rationing boosts industrial incentives at a sharp humanitarian cost.',
        tr: 'Verimliliğe bağlı karne sistemi sanayi teşvikini artırır ama ağır insani maliyet yaratır.',
        az: 'Məhsuldarlığa bağlı talon sistemi istehsalı artırır, amma sosial çətinliyi böyüdür.',
      },
      termsUsed: ['command-economy', 'capital-goods'],
    },
    {
      id: 'ussr-q7-d',
      label: 'D',
      title: {
        en: 'Permit private urban artisan workshops & tailors to fill consumer shortages under tax',
        tr: 'Tüketim kıtlığını kapatmak için vergili özel şehir zanaatkâr atölyelerine izin ver',
        az: 'İstehlak qıtlığını aradan qaldırmaq üçün vergili özəl sənətkar emalatxanalarına icazə ver',
      },
      description: {
        en: 'Ease urban misery quickly via mini-NEP flexibility—provoking sharp ideological backlash from Party purists.',
        tr: 'Kısmi NEP esnekliğiyle şehirdeki kıtlığı hızla yumuşat—ancak parti içindeki katı ideologların öfkesini göze al.',
        az: 'Qismən NEP çevikliyi ilə şəhər qıtlığını azaldın—amma partiya daxilində kəskin etirazı gözə al.',
      },
      effects: { liquidity: -4, profitability: 8, marketTrust: -14, risk: -12 },
      feedback: {
        en: 'Boots, coats, and hot meals reappear on Moscow side streets within weeks, though Politburo hardliners accuse you of reviving capitalism.',
        tr: 'Haftalar içinde bot, palto ve sıcak yemek geri döner ancak Politbüro şahinleri sizi kapitalizmi diriltmekle suçlar.',
        az: 'Qısa müddətdə geyim və ərzaq bazara qayıdır, lakin sərt ideoloqlar sizi tənqid edir.',
      },
      balanceSheetNote: {
        en: 'Allowing small-scale private services relieves command-economy shortages rapidly at high political risk.',
        tr: 'Küçük ölçekli özel zanaata izin vermek planlı ekonomi kıtlığını hızla giderir ama siyasi tepki çeker.',
        az: 'Kiçik özəl xidmətlərə icazə planlı iqtisadiyyat qıtlığını tez azaldır, amma siyasi risk daşıyır.',
      },
      termsUsed: ['command-economy'],
      addFlags: ['ussr_nep_concession'],
    },
  ],
  'ussr-q8-steppe-warning': [
    {
      id: 'ussr-q8-c',
      label: 'C',
      title: {
        en: 'Freeze grain exports & sell emergency gold reserves to import Canadian wheat quietly',
        tr: 'Tahıl ihracatını dondur ve sessizce Kanada buğdayı almak için acil altın sat',
        az: 'Taxıl ixracını dayandır və gizlicə buğda idxal etmək üçün qızıl ehtiyatı sat',
      },
      description: {
        en: 'Stop famine dead in its tracks without slashing factory shifts—draining precious machinery gold and bruising official pride.',
        tr: 'Fabrikaları durdurmadan kıtlığı kökten önle—ancak makine altınını erit ve resmi gururdan ödün ver.',
        az: 'Zavodları saxlamadan aclığın qarşısını tam al—amma qızıl ehtiyatını azalt.',
      },
      effects: { liquidity: -4, profitability: -14, marketTrust: -6, risk: -22 },
      feedback: {
        en: 'Grain ships unload discreetly at Odessa and millions of rural lives are saved, though machinery imports pause for a year.',
        tr: 'Odessa’ya sessizce yanaşan tahıl gemileri milyonlarca hayatı kurtarır ancak makine ithalatı bir yıl duraksar.',
        az: 'Taxıl gəmiləri milyonlarla insanı aclıqdan xilas edir, lakin avadanlıq idxalı ləngiyir.',
      },
      balanceSheetNote: {
        en: 'Using financial reserves for emergency food imports prevents irreversible demographic and human-capital catastrophe.',
        tr: 'Acil gıda ithalatında rezerv kullanmak telafisiz demografik ve insani felaketi önler.',
        az: 'Təcili ərzaq idxalında qızıl istifadə etmək fəlakətli insan itkisinin qarşısını alır.',
      },
      termsUsed: ['forced-extraction', 'collectivization'],
    },
    {
      id: 'ussr-q8-d',
      label: 'D',
      title: {
        en: 'Seal off famine-hit provinces with internal roadblocks while keeping full grain exports',
        tr: 'Tam tahıl ihracatını sürdürürken kıtlık bölgelerini iç kontrol noktalarıyla kapat',
        az: 'Taxıl ixracını saxlayıb aclıq bölgələrini daxili postlarla bağla',
      },
      description: {
        en: 'Protect urban steel rations and foreign machinery payments—causing catastrophic human tragedy and extreme revolt/collapse danger.',
        tr: 'Şehir tayınlarını ve makine ödemelerini koru—ancak tarihsel bir insani felaketi ve en yüksek isyan riskini göze al.',
        az: 'Şəhər təminatını və avadanlıq ödənişini qoru—lakin dəhşətli faciə və maksimal üsyan riskini gözə al.',
      },
      effects: { liquidity: 12, profitability: 14, marketTrust: 6, risk: 32 },
      feedback: {
        en: 'Machinery invoices clear on time in Berlin, yet unspeakable rural tragedy sweeps across the steppe and threatens total systemic collapse.',
        tr: 'Berlin’deki makine faturaları zamanında ödenir ancak bozkırda korkunç bir kırsal trajedi sistemin temellerini sarsar.',
        az: 'Avadanlıq ödənişləri vaxtında gedir, lakin kəndlərdə dəhşətli faciə sistemi sarsıdır.',
      },
      balanceSheetNote: {
        en: 'Extreme coercive extraction destroys rural labor, livestock, and social legitimacy for generations.',
        tr: 'Aşırı zorlayıcı kaynak çekimi kırsal işgücünü ve toplumsal meşruiyeti kuşaklar boyu yıkar.',
        az: 'Həddən artıq məcburi yığım kənd əmək resurslarını nəsillər boyu zədələyir.',
      },
      termsUsed: ['forced-extraction'],
      addFlags: ['forced_collectivization', 'ussr_forced_labor_surge'],
    },
  ],
  'ussr-q9-dnieper-dam': [
    {
      id: 'ussr-q9-c',
      label: 'C',
      title: {
        en: 'Allocate 60% of Dnieper power to aluminum & steel and 40% to rural electrification',
        tr: 'Dinyeper elektriğinin %60’ını alüminyum-çeliğe, %40’ını kırsal elektriklenmeye ayır',
        az: 'Dnepr enerjisinin 60%-ni metallurgiyaya, 40%-ni kənd elektrikləşməsinə ayır',
      },
      description: {
        en: 'Strike a disciplined industrial-agrarian balance—requiring extra transmission-wire spending and modest pace compromises.',
        tr: 'Sanayi-tarım arasında disiplinli denge kur—ancak ek iletim hattı harcamasını üstlen.',
        az: 'Sənaye və kənd arasında tarazlıq qur—amma əlavə elektrik xətti xərclərini qəbul et.',
      },
      effects: { liquidity: 10, profitability: -6, marketTrust: 6, risk: -6 },
      feedback: {
        en: 'Aluminum smelters start up cleanly while lit Ukrainian collective barns boost winter grain threshing.',
        tr: 'Alüminyum tesisleri devreye girerken aydınlatılan tarım ambarları kış üretimini artırır.',
        az: 'Alüminium zavodları işə düşür və kənd təsərrüfatı məhsuldarlığı artır.',
      },
      balanceSheetNote: {
        en: 'Balanced energy allocation prevents sectoral bottlenecks while raising near-term grid CapEx.',
        tr: 'Dengeli enerji tahsisi sektörel darboğazı önler ama kısa vadeli şebeke yatırımını artırır.',
        az: 'Tarazlı enerji bölgüsü darlıqları önləyir, amma şəbəkə xərcini artırır.',
      },
      termsUsed: ['capital-goods', 'five-year-plan'],
    },
    {
      id: 'ussr-q9-d',
      label: 'D',
      title: {
        en: 'Rush dam turbines above safe load limits to hit prestige electricity slogans early',
        tr: 'Prestij hedeflerini erken tutturmak için türbinleri güvenli yük sınırının üstünde çalıştır',
        az: 'Prestij planını erkən doldurmaq üçün turbinləri təhlükəsiz həddən artıq yüklə',
      },
      description: {
        en: 'Post record kilowatt headlines immediately—risking costly Western turbine burnouts and blackouts.',
        tr: 'Anında rekor elektrik manşeti çıkar—ancak pahalı Batı türbinlerinin yanma ve kesinti riskini al.',
        az: 'Dərhal rekord enerji rəqəmləri göstər—lakin bahalı turbinlərin yanma riskini al.',
      },
      effects: { liquidity: 14, profitability: -10, marketTrust: 8, risk: 14 },
      feedback: {
        en: 'Newspapers celebrate early quota victory right before two overworked generators trip offline for expensive repairs.',
        tr: 'Gazeteler erken zaferi kutlar; hemen ardından aşırı yüklenen iki jeneratör arızalanıp pahalı onarım gerektirir.',
        az: 'Qəzetlər erkən uğuru yazır, lakin həddən artıq yüklənən iki generator sıradan çıxır.',
      },
      balanceSheetNote: {
        en: 'Over-driving capital equipment for short-term quota optics accelerates depreciation and breakdown costs.',
        tr: 'Kısa vadeli kota görüntüsü için makineleri aşırı zorlamak yıpranmayı ve arıza maliyetini katlar.',
        az: 'Texnikanı plan naminə həddən artıq yükləmək qəza və təmir xərclərini artırır.',
      },
      termsUsed: ['five-year-plan'],
    },
  ],
  'ussr-q10-torgsin': [
    {
      id: 'ussr-q10-c',
      label: 'C',
      title: {
        en: 'Barter Soviet manganese, platinum, and flax directly to German creditors instead of cash',
        tr: 'Alman alacaklılara nakit yerine doğrudan manganez, platin ve keten takası öner',
        az: 'Alman kreditorlara nağd əvəzinə birbaşa manqan, platin və kətan barterı təklif et',
      },
      description: {
        en: 'Avert [[sovereign-default|Sovereign Default]] without squeezing rural food—accepting steep barter price haircuts.',
        tr: 'Köylü gıdasına dokunmadan [[sovereign-default|Egemen Temerrüdü]] önle—ancak takas fiyatında ağır iskonto kabul et.',
        az: 'Kənd ərzağına toxunmadan [[sovereign-default|Suveren Defoltu]] önlə—amma qiymət güzəşti et.',
      },
      effects: { liquidity: -4, profitability: 10, marketTrust: 6, risk: -6 },
      feedback: {
        en: 'German smelters eagerly take discounted Soviet manganese and roll over remaining bills cleanly.',
        tr: 'Alman tesisleri iskontolu Sovyet manganezini kabul eder ve kalan borçlar sorunsuz yenilenir.',
        az: 'Alman zavodları endirimli xammalı qəbul edir və borclar problemsiz uzadılır.',
      },
      balanceSheetNote: {
        en: 'Strategic mineral barter preserves external creditworthiness while sacrificing margin on raw exports.',
        tr: 'Stratejik maden takası dış kredi itibarını korur ama hammadde ihracat marjından ödün verir.',
        az: 'Strateji mineral barterı kredit etibarını qoruyur, amma xammal marjasını azaldır.',
      },
      termsUsed: ['hard-currency', 'sovereign-default'],
    },
    {
      id: 'ussr-q10-d',
      label: 'D',
      title: {
        en: 'Default on German machinery bills and dare Berlin to cut off trade during its own depression',
        tr: 'Alman makine faturalarında temerrüde düş ve Berlin’in buhranda ticareti kesemeyeceğine oyna',
        az: 'Alman avadanlıq ödənişlərində defolt et və Berlinin ticarəti kəsə bilməyəcəyinə risk et',
      },
      description: {
        en: 'Keep all gold in Moscow—risking total collapse of European spare-parts supply and credit blacklisting.',
        tr: 'Tüm altını Moskova’da tut—ancak Avrupa yedek parça akışının kesilmesini ve kredi kara listesini göze al.',
        az: 'Bütün qızılı Moskvada saxla—lakin ehtiyat hissələrinin kəsilməsini və kredit blokadasını gözə al.',
      },
      effects: { liquidity: -12, profitability: 14, marketTrust: -14, risk: 18 },
      feedback: {
        en: 'Gold remains untouched, yet German suppliers halt spare-part shipments overnight, idling dozens of half-built Soviet plants.',
        tr: 'Altına dokunulmaz ancak Alman tedarikçiler yedek parça sevkiyatını durdurur ve onlarca yarım tesis kilitlenir.',
        az: 'Qızıl qalsa da, alman təchizatçılar ehtiyat hissələrini dayandırır və zavodlar dayanır.',
      },
      balanceSheetNote: {
        en: 'Defaulting on key technology suppliers disrupts ongoing industrialization far more than the debt saved.',
        tr: 'Kritik teknoloji tedarikçilerine temerrüt, tasarruf edilen borçtan çok daha büyük üretim kaybı yaratır.',
        az: 'Əsas texnologiya təchizatçısına defolt qənaət edilən borcdan daha böyük zərər vurur.',
      },
      termsUsed: ['sovereign-default'],
    },
  ],
  'ussr-q11-kolkhoz-markets': [
    {
      id: 'ussr-q11-c',
      label: 'C',
      title: {
        en: 'Allow Kolkhoz markets strictly under state-capped price ceilings & a 25% market tax',
        tr: 'Kolhoz pazarlarına yalnızca tavan fiyat ve %25 pazar vergisi şartıyla izin ver',
        az: 'Kolxoz bazarlarına yalnız qiymət tavanı və 25% bazar vergisi ilə icazə ver',
      },
      description: {
        en: 'Extract state revenue while easing food scarcity halfway—creating side-alley black markets alongside legal stalls.',
        tr: 'Gıda kıtlığını kısmen yumuşatırken vergi topla—ancak yasal tezgâhların yanında arka sokak karaborsası oluşmasını göze al.',
        az: 'Ərzaq qıtlığını qismən azaldıb vergi yığ—amma qara bazarın yaranmasını gözə al.',
      },
      effects: { liquidity: 4, profitability: 6, marketTrust: 2, risk: -6 },
      feedback: {
        en: 'Vegetables and milk return in modest amounts and Moscow collects tax revenue, though peasants still withhold their best eggs for cash under the counter.',
        tr: 'Sebze ve süt kısmen pazara döner ve vergi toplanır ancak köylüler en iyi ürünleri hâlâ tezgâh altında satar.',
        az: 'Tərəvəz və süd qismən bazara qayıdır, lakin qara bazar hələ də qalır.',
      },
      balanceSheetNote: {
        en: 'Taxed, price-capped peasant markets partially restore food supply while retaining informal-market leakage.',
        tr: 'Tavan fiyatlı ve vergili köylü pazarları arzı kısmen açar ama kayıt dışı sızıntı bırakır.',
        az: 'Məhdudlaşdırılmış bazarlar təklifi qismən bərpa edir, amma gizli ticarət qalır.',
      },
      termsUsed: ['command-economy', 'price-scissors'],
    },
    {
      id: 'ussr-q11-d',
      label: 'D',
      title: {
        en: 'Replace rural cash wages completely with state work-day IOUs (Trudodni) redeemable only after state quotas',
        tr: 'Köy nakit ödemelerini tamamen kaldırıp yalnız devlet kotası sonrası geçerli iş-günü (Trudodni) fişi ver',
        az: 'Kənddə nağd ödənişi tam ləğv edib yalnız plan sonrası verilən əmək-günü (Trudodni) qəbzi tətbiq et',
      },
      description: {
        en: 'Minimize state ruble spending completely—crushing peasant work effort and deepening rural alienation.',
        tr: 'Devlet ruble harcamasını sıfırla—ancak köylü çalışma şevkini kırıp kırsal kriz riskini büyüt.',
        az: 'Dövlət xərcini sıfırla—lakin kəndlilərin iş motivasiyasını çökdür və üsyan riskini artır.',
      },
      effects: { liquidity: 8, profitability: 6, marketTrust: 4, risk: 18 },
      feedback: {
        en: 'Treasury cash outlays plummet, yet uncompensated collective farmers work as slowly as possible and harvest losses mount.',
        tr: 'Hazine harcaması düşer ancak karşılık alamayan çiftçiler işi yavaşlatır ve hasat kayıpları büyür.',
        az: 'Büdcə xərci azalır, lakin motivasiyasını itirən kəndlilər zəif işləyir və məhsul azalır.',
      },
      balanceSheetNote: {
        en: 'Residual non-cash labor claims destroy marginal work incentives in collective agriculture.',
        tr: 'Nakit dışı artık iş-günü sistemi kolektif tarımda marjinal çalışma teşvikini yok eder.',
        az: 'Nağdsız əmək-günü sistemi kənd təsərrüfatında iş stimullarını məhv edir.',
      },
      termsUsed: ['command-economy'],
      addFlags: ['ussr_forced_labor_surge'],
    },
  ],
  'ussr-q12-second-plan': [
    {
      id: 'ussr-q12-c',
      label: 'C',
      title: {
        en: 'Introduce enterprise profit-and-loss accounting (Khozraschet) inside state factories',
        tr: 'Devlet fabrikalarında maliyet-kâr muhasebesi (Khozraschet) disiplini başlat',
        az: 'Dövlət zavodlarında təsərrüfat hesabı (Xozrasçot) və xərc intizamı tətbiq et',
      },
      description: {
        en: 'Harden the [[soft-budget-constraint|Soft Budget Constraint]] inside the [[five-year-plan|Five-Year Plan]]—lifting efficiency while angering wasteful plant directors.',
        tr: '[[five-year-plan|Beş Yıllık Plan]] içinde [[soft-budget-constraint|Yumuşak Bütçe Kısıtını]] sıkılaştır—verimliliği artır ama savurgan fabrika müdürlerini kızdır.',
        az: '[[five-year-plan|Beşillik Plan]] daxilində [[soft-budget-constraint|Yumşaq Büdcəni]] sərtləşdir—səmərəliliyi artır, amma israfçı müdirlərlə toqquş.',
      },
      effects: { liquidity: 8, profitability: 12, marketTrust: -6, risk: -8 },
      feedback: {
        en: 'Waste drops noticeably across Ural plants as directors face real cost audits, though politically connected managers lobby fiercely against budget discipline.',
        tr: 'Gerçek maliyet denetimiyle Ural tesislerinde israf azalır ancak siyasi bağlantılı müdürler disiplin karşıtı lobi yapar.',
        az: 'Xərc auditi ilə zavodlarda israf azalır, lakin bəzi müdirlər sərt intizama qarşı çıxır.',
      },
      balanceSheetNote: {
        en: 'Cost-accounting accountability improves state-enterprise efficiency without abandoning central planning.',
        tr: 'Maliyet muhasebesi hesap verebilirliği merkezi planlamadan kopmadan tesis verimliliğini artırır.',
        az: 'Xərc uçotu intizamı mərkəzi plan daxilində səmərəliliyi yüksəldir.',
      },
      termsUsed: ['soft-budget-constraint', 'five-year-plan'],
    },
    {
      id: 'ussr-q12-d',
      label: 'D',
      title: {
        en: 'Abolish money & retail prices entirely in favor of pure centralized rationing',
        tr: 'Parayı ve perakende fiyatları tamamen kaldırıp tam merkezi karne sistemine geç',
        az: 'Pulu və pərakəndə qiymətləri tam ləğv edib yalnız mərkəzi talon sisteminə keç',
      },
      description: {
        en: 'Pursue radical ideological purity—paralyzing economic calculation and triggering chaotic supply breakdowns.',
        tr: 'Radikal ideolojik saflığa oyna—ancak iktisadi hesaplamayı felç edip ağır tedarik kaosunu göze al.',
        az: 'Radikal ideoloji modelə keç—lakin iqtisadi hesablamaları iflic edib təchizat xaosu yarat.',
      },
      effects: { liquidity: -10, profitability: -14, marketTrust: 6, risk: 22 },
      feedback: {
        en: 'Ideologues cheer the abolition of money for a week before factories lose all way to measure costs and supply chains grind to a halt.',
        tr: 'İdeologlar bir hafta alkışlar ancak fabrikalar maliyet ölçemeyince tüm tedarik zinciri kilitlenir.',
        az: 'Bir həftəlik alqışdan sonra zavodlar xərcləri ölçə bilmir və təchizat zənciri dayanır.',
      },
      balanceSheetNote: {
        en: 'Eliminating monetary prices destroys information signals required to coordinate complex industrial production.',
        tr: 'Parasal fiyatları kaldırmak karmaşık sanayi üretimini koordine eden bilgi sinyallerini yok eder.',
        az: 'Pul qiymətlərinin ləğvi sənayeni koordinasiya edən informasiya siqnallarını məhv edir.',
      },
      termsUsed: ['five-year-plan', 'soft-budget-constraint'],
    },
  ],
};
