import type {
  BilingualText,
  CharacterProfile,
  EventChartData,
  Scenario,
} from '../types/simulator';

interface EventNarrativePatch {
  speakerId: string;
  situation: BilingualText;
  chartData?: EventChartData;
}

interface ScenarioNarrativePack {
  characters: Record<string, CharacterProfile>;
  coreEvents: Record<string, EventNarrativePatch>;
  poolEvents?: Record<string, { speakerId: string }>;
}

// ============================================================================
// SCENARIO 1: CORPORATE CFO — CHARACTER CAST, DIALOGUE & MINI-CHARTS
// ============================================================================
const SCENARIO_1_NARRATIVE: ScenarioNarrativePack = {
  characters: {
    selin: {
      id: 'selin',
      name: 'Selin Kaya',
      initials: 'SK',
      role: {
        en: 'Treasury & FX Risk Analyst',
        tr: 'Hazine ve Kur Riski Analisti',
        az: 'Xəzinə və Məzənnə Riski Analitiki',
      },
      accent: 'emerald',
    },
    kerem: {
      id: 'kerem',
      name: 'Kerem Demir',
      initials: 'KD',
      role: {
        en: 'Factory Operations Director',
        tr: 'Fabrika Operasyon Direktörü',
        az: 'Fabrik Əməliyyat Direktoru',
      },
      accent: 'amber',
    },
    klaus: {
      id: 'klaus',
      name: 'Klaus Weber',
      initials: 'KW',
      role: {
        en: 'VP of Purchasing · NordMode Germany',
        tr: 'Satın Alma Başkan Yrd. · NordMode Almanya',
        az: 'Satınalma Vitse-Prezidenti · NordMode Almaniya',
      },
      accent: 'sky',
    },
    hakan: {
      id: 'hakan',
      name: 'Hakan Bey',
      initials: 'HB',
      role: {
        en: 'Chairman of the Board',
        tr: 'Yönetim Kurulu Başkanı',
        az: 'Müşahidə Şurasının Sədri',
      },
      accent: 'gold',
    },
  },
  coreEvents: {
    'y1-q1-fx-shock': {
      speakerId: 'selin',
      situation: {
        en: 'Rain lashes against the 18th-floor glass of your Maslak office as Selin drops a printed USD/TRY chart onto your desk: “It broke resistance twenty minutes ago—up 12% overnight while EUR/USD slid.” Your USD cotton bills just spiked, creating acute [[fx-exposure|FX Exposure]], while European receivables sit 60 days out.',
        tr: 'Maslak ofisinizin 18. kat camlarına yağmur vururken Selin elindeki USD/TRY grafiğini masanıza bırakıyor: “Yirmi dakika önce direnç kırıldı—gecelik +%12 sıçradı, üstelik EUR/USD de düştü.” USD pamuk faturalarınız anında kabarıp ağır [[fx-exposure|Kur Riski]] yaratırken Avrupa alacaklarınıza hâlâ 60 gün var.',
        az: 'Maslak ofisinizin 18-ci mərtəbə pəncərəsinə yağış döyərkən Selin USD/TRY qrafikini masanıza qoyur: “İyirmi dəqiqə əvvəl müqavimət qırıldı—gecəlik +12% sıçradı, EUR/USD də düşdü.” USD pambıq hesablarınız kəskin [[fx-exposure|Məzənnə Riski]] yaradır, Avropa yığımlarına isə hələ 60 gün qalır.',
      },
      chartData: {
        type: 'line',
        title: {
          en: 'USD/TRY Intraday Breakout',
          tr: 'USD/TRY Gün İçi Kırılım',
          az: 'USD/TRY Gün İçi Sıçrayış',
        },
        subtitle: {
          en: '5-Day Spot Rate Trajectory (₺)',
          tr: '5 Günlük Spot Kur Hareketi (₺)',
          az: '5 Günlük Spot Məzənnə (₺)',
        },
        points: [
          { label: 'D-4', value: 34.2 },
          { label: 'D-3', value: 34.6 },
          { label: 'D-2', value: 35.1 },
          { label: 'D-1', value: 36.4 },
          { label: 'NOW', value: 38.3, highlight: true },
        ],
      },
    },
    'y1-q2-wage-hike': {
      speakerId: 'kerem',
      situation: {
        en: 'Kerem calls from the Bursa factory floor over the hum of weaving looms, his voice tense: “The ministry just announced a 30% mid-year minimum wage hike—and 420 workers expect payroll in ten days.” With EUR invoices uncollected, a sharp [[working-capital|Working Capital]] gap threatens a [[liquidity-crunch|Liquidity Crunch]].',
        tr: 'Kerem, Bursa’daki dokuma tezgâhlarının gürültüsü arasından gergin bir sesle arıyor: “Bakanlık az önce %30 ara asgari ücret zammını açıkladı—420 işçi on gün sonra maaş bekliyor.” EUR faturalar tahsil edilmeden derin bir [[working-capital|İşletme Sermayesi]] açığı ve [[liquidity-crunch|Likidite Sıkışıklığı]] kapıda.',
        az: 'Kerem Bursa fabrikindəki dəzgahların səsi arasından gərgin zəng edir: “Nazirlik 30%-lik aralıq minimum əməkhaqqı artımı elan etdi—420 işçi on günə maaş gözləyir.” EUR fakturalar ödənilmədiyindən kəskin [[working-capital|İşçi Kapitalı]] boşluğu və [[liquidity-crunch|Likvidlik Sıxışması]] yaranıb.',
      },
      chartData: {
        type: 'bar',
        title: {
          en: '10-Day Payroll Cash Gap',
          tr: '10 Günlük Maaş Nakit Açığı',
          az: '10 Günlük Əməkhaqqı Boşluğu',
        },
        unit: 'M₺',
        points: [
          { label: { en: 'Cash', tr: 'Nakit', az: 'Nağd' }, value: 18 },
          { label: { en: 'Payroll', tr: 'Maaş', az: 'Əməkhaqqı' }, value: 29, highlight: true },
          { label: { en: '60D EUR', tr: '60G EUR', az: '60G EUR' }, value: 44 },
        ],
      },
    },
    'y1-q3-client-negotiation': {
      speakerId: 'klaus',
      situation: {
        en: 'On a crisp Munich video call, Klaus Weber taps a competing Vietnamese supplier sheet against his desk: “European foot traffic is down, CFO. Give NordMode a 5% cut today or we move 35% of your order book east.” High [[price-elasticity|Price Elasticity]] puts your [[economies-of-scale|Economies of Scale]] directly on the line.',
        tr: 'Münih’ten bağlanan Klaus Weber, masasına rakip Vietnam teklifini vuruyor: “Avrupa’da mağaza trafiği düştü. NordMode’a bugün %5 indirim verin, yoksa siparişlerinizin %35’ini doğuya kaydırırız.” Yüksek [[price-elasticity|Fiyat Esnekliği]], [[economies-of-scale|Ölçek Ekonominizi]] bıçak sırtına taşıyor.',
        az: 'Münhendən videozəngdə Klaus Weber Vyetnam rəqibinin təklifini masaya qoyur: “Avropada satışlar düşüb. Bu gün NordMode-a 5% endirim verin, yoxsa sifarişlərin 35%-ni şərqə köçürəcəyik.” Yüksək [[price-elasticity|Qiymət Elastikliyi]] [[economies-of-scale|Miqyas İqtisadiyyatınızı]] sınayır.',
      },
    },
    'y1-q4-rate-hike-audit': {
      speakerId: 'hakan',
      situation: {
        en: 'The boardroom falls silent as the Central Bank ticker flashes +500 bps to 50%. Hakan Bey removes his glasses and looks across the mahogany table: “Commercial credit lines froze an hour ago—[[monetary-tightening|Monetary Tightening]] just tripled our [[cost-of-capital|Cost of Capital]]. How do we defend [[solvency|Solvency]] and [[leverage|Leverage]] entering Year 2?”',
        tr: 'Ekranda Merkez Bankasının +500 baz puanla %50’ye çıktığı an yönetim kurulu odasına sessizlik çöküyor. Hakan Bey gözlüğünü çıkarıp masanın karşısından size bakıyor: “Ticari kredi limitleri bir saat önce dondu—[[monetary-tightening|Parasal Sıkılaştırma]] [[cost-of-capital|Sermaye Maliyetimizi]] uçurdu. 2. Yıla girerken [[solvency|Ödeme Gücümüzü]] ve [[leverage|Kaldıracımızı]] nasıl koruyacağız?”',
        az: 'Mərkəzi Bankın faizi +500 bp qaldıraraq 50%-ə çatdırdığı an şura otağına sükut çökür. Hakan Bəy eynəyini çıxarıb sizə baxır: “Kredit xətləri bir saat əvvəl dondu—[[monetary-tightening|Pul-Kredit Sərtləşdirilməsi]] [[cost-of-capital|Kapital Dəyərimizi]] zirvəyə qaldırdı. 2-ci ilə girərkən [[solvency|Ödəmə Qabiliyyətini]] və [[leverage|Borc Yükünü]] necə qoruyaq?”',
      },
      chartData: {
        type: 'line',
        title: {
          en: 'Central Bank Policy Rate Shock',
          tr: 'Merkez Bankası Politika Faizi Şoku',
          az: 'Mərkəzi Bank Uçot Dərəcəsi Şoku',
        },
        unit: '%',
        points: [
          { label: 'Q1', value: 42.5 },
          { label: 'Q2', value: 45.0 },
          { label: 'Q3', value: 45.0 },
          { label: 'Q4', value: 50.0, highlight: true },
        ],
      },
    },
    'y2-q5-conservative-idle-capacity': {
      speakerId: 'kerem',
      situation: {
        en: 'Walking beside two silent rows of German knitting machines in Bursa, Kerem exhales: “Freezing CapEx saved our cash, boss, but [[capacity-utilization|Capacity Utilization]] just dropped to 62%. Weak [[fixed-cost-absorption|Fixed Cost Absorption]] is eating every lira we earn—should we open [[subcontracting|Subcontracting]] lines?”',
        tr: 'Bursa’da sessiz duran iki sıra örgü makinesinin yanında yürüyen Kerem iç çekiyor: “Yatırımı dondurmak nakdi kurtardı ama [[capacity-utilization|Kapasite Kullanım Oranı]] %62’ye indi. Zayıf [[fixed-cost-absorption|Sabit Maliyet Emilimi]] tüm kârı eritiyor—[[subcontracting|Fason Üretim]] hatları açalım mı?”',
        az: 'Bursada susqun qalmış iki sıra toxuculuq dəzgahının yanında Kerem deyir: “CapEx dondurmaq nağdı xilas etdi, lakin [[capacity-utilization|Güc İstifadəsi]] 62%-ə düşüb. Zəif [[fixed-cost-absorption|Sabit Xərc Udulması]] qazancı əridir—[[subcontracting|Fason İstehsal]] açaqmı?”',
      },
      chartData: {
        type: 'bar',
        title: {
          en: 'Plant Utilization vs Break-Even',
          tr: 'Fabrika Kapasite Kullanımı vs Başabaş',
          az: 'Zavod Yüklənməsi vs Zərərsizlik',
        },
        unit: '%',
        thresholdValue: 75,
        thresholdLabel: { en: 'Break-Even 75%', tr: 'Başabaş %75', az: 'Hədd 75%' },
        points: [
          { label: 'Y1 Q2', value: 88 },
          { label: 'Y1 Q4', value: 76 },
          { label: 'Y2 Q5', value: 62, highlight: true },
        ],
      },
    },
    'y2-q5-us-expansion-customs': {
      speakerId: 'selin',
      situation: {
        en: 'Selin spreads US customs bills of lading across the conference screen: “New York buyers want our spring line, but 90-day ocean freight stretches our [[cash-conversion-cycle|Cash Conversion Cycle]], and CBP flagged cotton [[tariff-classification|Tariff Classification]]. Should we back this with a bank [[letter-of-credit|Letter of Credit]]?”',
        tr: 'Selin ekranına ABD gümrük konşimentolarını yansıtıyor: “New York alıcıları bahar koleksiyonunu istiyor ama 90 günlük deniz yolu [[cash-conversion-cycle|Nakit Dönüşüm Süremizi]] uzatıyor ve gümrük [[tariff-classification|Tarife Sınıflandırması]] denetimi açtı. Banka [[letter-of-credit|Akreditifi]] ile mi ilerleyelim?”',
        az: 'Selin ABŞ gömrük sənədlərini ekrana çıxarır: “Nyu-York alıcıları yaz kolleksiyasını istəyir, lakin 90 günlük dəniz yolu [[cash-conversion-cycle|Nağd Çevrilmə Dövrünü]] uzadır və gömrük [[tariff-classification|Tarif Təsnifatı]] yoxlaması açıb. [[letter-of-credit|Akkreditiv]] istifadə edəkmi?”',
      },
      chartData: {
        type: 'bar',
        title: {
          en: 'Cash Conversion Cycle (Days)',
          tr: 'Nakit Dönüşüm Süresi (Gün)',
          az: 'Nağd Çevrilmə Dövrü (Gün)',
        },
        unit: 'd',
        points: [
          { label: 'EU Avg', value: 60 },
          { label: 'US Sea', value: 90, highlight: true },
          { label: 'L/C Fin', value: 35 },
        ],
      },
    },
    'y2-q5-jv-governance-clash': {
      speakerId: 'hakan',
      situation: {
        en: 'Hakan Bey closes the boardroom door right after a tense call with your new 20% yarn-supplier partner: “The [[equity-dilution|Equity Dilution]] saved us in Q4, yet now they demand board veto power over export pricing. Without clean [[corporate-governance|Corporate Governance]] and arm’s-length [[transfer-pricing|Transfer Pricing]], banks will walk.”',
        tr: 'Hakan Bey %20 ortaklık verdiğiniz iplik tedarikçisiyle yaptığı gergin görüşmeden sonra kapıyı kapatıyor: “[[equity-dilution|Hisse Sulandırılması]] Q4’te bizi kurtardı ama şimdi ihracat fiyatlarında veto istiyorlar. Sağlam [[corporate-governance|Kurumsal Yönetim]] ve piyasa uyumlu [[transfer-pricing|Transfer Fiyatlaması]] olmadan bankalar masadan kalkar.”',
        az: 'Hakan Bəy 20% pay verdiyiniz təchizatçı ilə gərgin danışıqdan sonra qapını bağlayır: “[[equity-dilution|Səhm Seyrəlməsi]] Q4-də bizi qurtardı, amma indi qiymətlərdə veto tələb edirlər. Təmiz [[corporate-governance|Korporativ İdarəetmə]] və [[transfer-pricing|Transfer Qiymətqoyması]] olmasa banklar çəkiləcək.”',
      },
    },
    'y2-q6-cbam-shock': {
      speakerId: 'klaus',
      situation: {
        en: 'Klaus Weber forwards a Brussels customs directive with a blunt note: “As of this quarter, EU [[cbam|Carbon Border Adjustment (CBAM)]] enforces [[scope-3-emissions|Scope 3 Emissions]] audits. Uncertified shipments face a 9% border tariff—either commit to [[green-capex|Green CapEx]] now or lose margin.”',
        tr: 'Klaus Weber, Brüksel gümrük genelgesini kısa bir notla iletiyor: “Bu çeyrekten itibaren AB [[cbam|Sınırda Karbon Düzenlemesi (CBAM)]] zorunlu [[scope-3-emissions|Kapsam 3 Emisyon]] denetimi başlatıyor. Sertifikasız yüklere %9 sınır vergisi geliyor—ya [[green-capex|Yeşil Yatırım]] yapın ya da marjı kaybedin.”',
        az: 'Klaus Weber Brüssel gömrük direktivini qısa qeydlə göndərir: “Bu rübdən AB [[cbam|Sərhəddə Karbon Tənzimləməsi (CBAM)]] [[scope-3-emissions|Scope 3]] auditini məcburi edir. Sertifikatsız yüklərə 9% rüsum var—ya [[green-capex|Yaşıl CapEx]] edin, ya da marjanı itirin.”',
      },
      chartData: {
        type: 'bar',
        title: {
          en: 'EU Export Operating Margin (%)',
          tr: 'AB İhracat Faaliyet Marjı (%)',
          az: 'AB İxrac Əməliyyat Marjası (%)',
        },
        unit: '%',
        points: [
          { label: 'Before', value: 14 },
          { label: 'No Cert (-9%)', value: 5, highlight: true },
          { label: 'Green Cert', value: 16 },
        ],
      },
    },
    'y2-q7-competitor-ma': {
      speakerId: 'hakan',
      situation: {
        en: 'Hakan Bey slides a sealed bank auction dossier across the desk: “Our Bursa rival just defaulted—their modern European looms are hitting the block at 55 cents on the dollar as a [[distressed-asset|Distressed Asset]]. True [[vertical-integration|Vertical Integration]] and [[synergy|Synergy]] like this comes once a decade.”',
        tr: 'Hakan Bey masaya mühürlü bir banka ihale dosyası sürüyor: “Bursa’daki rakibimiz temerrüde düştü—modern Avrupa dokuma tezgâhları ikame değerinin %55’ine [[distressed-asset|Zor Durumdaki Varlık]] olarak satışta. Böylesi bir [[vertical-integration|Dikey Entegrasyon]] ve [[synergy|Sinerji]] on yılda bir gelir.”',
        az: 'Hakan Bəy masaya bank hərrac sənədini qoyur: “Bursadakı rəqibimiz defolt oldu—müasir Avropa dəzgahları 0.55x dəyərlə [[distressed-asset|Endirimli Aktiv]] kimi satılır. Belə [[vertical-integration|Şaquli İnteqrasiya]] və [[synergy|Sinerji]] on ildə bir gəlir.”',
      },
    },
    'y2-q8-tax-audit': {
      speakerId: 'selin',
      situation: {
        en: 'Three tax inspectors leave the glass conference room as Selin checks the ledger: “They opened a full [[tax-audit|Tax Audit]] on our FX hedging gains and [[deferred-tax-asset|Deferred Tax Asset]] restatements—and froze six months of export [[vat-rebate|VAT Rebate]] cash until we decide how to respond.”',
        tr: 'Üç vergi müfettişi toplantı odasından çıkarken Selin defterleri kontrol ediyor: “Kur hedging gelirlerimiz ve [[deferred-tax-asset|Ertelenmiş Vergi Varlığı]] düzeltmeleri için kapsamlı [[tax-audit|Vergi İncelemesi]] açtılar—karar verene kadar altı aylık [[vat-rebate|İhracat KDV İadesi]] nakdimiz bloke.”',
        az: 'Üç vergi müfəttişi iclas otağından çıxarkən Selin qeydlərə baxır: “Hedcinq gəlirlərimiz və [[deferred-tax-asset|Təxirə Salınmış Vergi Aktivi]] üzrə [[tax-audit|Vergi Yoxlaması]] açdılar—altı aylıq [[vat-rebate|İxrac ƏDV Geri Qaytarması]] dondurulub.”',
      },
    },
    'y3-q9-monetary-pivot': {
      speakerId: 'selin',
      situation: {
        en: 'Selin points to the morning Reuters screen with a rare smile—then a frown: “Good news: [[monetary-easing|Monetary Easing]] just kicked off and a [[refinancing|Refinancing]] window opened. Bad news: hot-money inflows pushed the [[reer|Real Effective Exchange Rate]] up 11%, making our TRY payroll pricey in euros.”',
        tr: 'Selin sabah ekranını gösterirken önce gülümsüyor, sonra kaşlarını çatıyor: “İyi haber: [[monetary-easing|Parasal Gevşeme]] başladı ve [[refinancing|Yeniden Finansman]] penceresi açıldı. Kötü haber: sermaye girişleri [[reer|Reel Efektif Döviz Kurunu]] %11 yükseltti; TL maaşlarımız euro bazında pahalılaştı.”',
        az: 'Selin səhər terminalını göstərir: “Yaxşı xəbər: [[monetary-easing|Pul-Kredit Yumşaldılması]] başladı və [[refinancing|Refinansman]] pəncərəsi açıldı. Pis xəbər: kapital axını [[reer|Real Effektiv Məzənnəni]] 11% bahalaşdırıb, əməkhaqqımız avro ifadəsində artıb.”',
      },
      chartData: {
        type: 'line',
        title: {
          en: 'REER Appreciation Index (Base = 100)',
          tr: 'Reel Efektif Kur Endeksi (Baz = 100)',
          az: 'Real Effektiv Məzənnə İndeksi (Baza = 100)',
        },
        thresholdValue: 100,
        thresholdLabel: { en: 'Parity 100', tr: 'Denge 100', az: 'Tarazlıq 100' },
        points: [
          { label: 'Y1 Q4', value: 94 },
          { label: 'Y2 Q2', value: 99 },
          { label: 'Y2 Q4', value: 105 },
          { label: 'Y3 Q9', value: 111, highlight: true },
        ],
      },
    },
    'y3-q10-ai-jit-shift': {
      speakerId: 'kerem',
      situation: {
        en: 'Kerem sends photos of stacked cartons filling Warehouse B: “Bulk seasonal orders are dead—European chains want 2-week micro-batches. Our [[inventory-turnover|Inventory Turnover]] is stalling and a [[deadstock-write-off|Deadstock Write-Off]] looms unless we retool for [[just-in-time|Just-In-Time (JIT)]].”',
        tr: 'Kerem, B Deposunu dolduran kolilerin fotoğrafını gönderiyor: “Toplu sezonluk sipariş devri bitti—Avrupa zincirleri 2 haftalık mikro-parti istiyor. [[inventory-turnover|Stok Devir Hızımız]] düştü; [[just-in-time|Tam Zamanında Üretime (JIT)]] geçmezsek ağır [[deadstock-write-off|Atıl Stok Zararı]] yazacağız.”',
        az: 'Kerem B anbarını dolduran qutuların şəklini göndərir: “İri mövsümi sifarişlər bitdi—Avropa zəncirləri 2 həftəlik mikro-partiyalar istəyir. [[inventory-turnover|Ehtiyat Dövriyyəsi]] yavaşıyıb; [[just-in-time|JIT]] sisteminə keçməsək [[deadstock-write-off|Ehtiyat Silinməsi]] qaçılmazdır.”',
      },
    },
    'y3-q11-pe-valuation': {
      speakerId: 'hakan',
      situation: {
        en: 'Two investment bankers from Zurich just exited the boardroom. Hakan Bey holds up a crisp blue term sheet: “They’re offering a 40% [[minority-stake|Minority Stake]] buyout at a strong [[ev-ebitda-multiple|EV/EBITDA Multiple]] pending [[due-diligence|Due Diligence]]. Do we partner with European PE, race toward an IPO, or recapitalize?”',
        tr: 'Zürih’ten gelen iki yatırım bankacısı toplantı odasından yeni çıktı. Hakan Bey elindeki teklif dosyasını kaldırıyor: “[[due-diligence|Finansal İnceleme]] sonrası güçlü bir [[ev-ebitda-multiple|FD/FAVÖK Çarpanıyla]] %40 [[minority-stake|Azınlık Hissesi]] teklif ediyorlar. Avrupalı fona mı ortak olalım, halka arza mı yürüyelim?”',
        az: 'Sürixdən gələn iki investisiya bankiri otaqdan yenicə çıxdı. Hakan Bəy təklif sənədini qaldırır: “[[due-diligence|Auditdən]] sonra güclü [[ev-ebitda-multiple|EV/EBITDA Əmsalı]] ilə 40% [[minority-stake|Azlıq Payı]] təklif edirlər. Avropa fondunu qəbul edək, yoxsa IPO-ya gedək?”',
      },
      chartData: {
        type: 'bar',
        title: {
          en: 'EV/EBITDA Valuation Benchmarks',
          tr: 'FD/FAVÖK Değerleme Çarpanları',
          az: 'EV/EBITDA Qiymətləndirmə Müqayisəsi',
        },
        unit: 'x',
        points: [
          { label: 'Distressed', value: 3.2 },
          { label: 'Sector Avg', value: 5.4 },
          { label: 'PE Offer', value: 7.2 },
        ],
      },
    },
    'y3-q12-final-assembly': {
      speakerId: 'hakan',
      situation: {
        en: 'Flashbulbs pop softly at the Annual General Assembly as shareholders, bankers, and analysts await your closing keynote. Hakan Bey leans over the podium: “Three years ago we faced collapse—now you define our doctrine on [[roic|ROIC]], [[dividend-payout-ratio|Dividend Payout Ratio]], and [[sustainable-growth-rate|Sustainable Growth Rate]].”',
        tr: 'Olağan Genel Kurul salonunda hissedarlar, bankacılar ve analistler kapanış konuşmanızı bekliyor. Hakan Bey kürsüye eğiliyor: “Üç yıl önce çöküşün eşiğindeydik—şimdi [[roic|ROIC]], [[dividend-payout-ratio|Temettü Dağıtım Oranı]] ve [[sustainable-growth-rate|Sürdürülebilir Büyüme]] doktrinimizi sen belirliyorsun.”',
        az: 'İllik Ümumi Yığıncaqda səhmdarlar, bankirlər və analitiklər yekun çıxışınızı gözləyir. Hakan Bəy tribunaya əyilir: “Üç il əvvəl çöküş astanasındaydıq—indi [[roic|ROIC]], [[dividend-payout-ratio|Dividend Ödənişi]] və [[sustainable-growth-rate|Davamlı Artım]] doktrinamızı sən müəyyən edirsən.”',
      },
    },
  },
  poolEvents: {
    'pool-liquidity-crunch': { speakerId: 'selin' },
    'pool-high-risk-watch': { speakerId: 'hakan' },
    'pool-energy-margin-squeeze': { speakerId: 'kerem' },
    'pool-esg-windfall': { speakerId: 'klaus' },
    'pool-cotton-supply-shock': { speakerId: 'kerem' },
    'pool-inflation-accounting': { speakerId: 'selin' },
    'pool-fx-margin-call': { speakerId: 'selin' },
    'pool-labor-union-strike': { speakerId: 'kerem' },
    'pool-port-logistics': { speakerId: 'klaus' },
    'pool-cyber-erp-outage': { speakerId: 'kerem' },
    'pool-export-incentive-grant': { speakerId: 'hakan' },
    'pool-sovereign-credit-upgrade': { speakerId: 'selin' },
  },
};

// ============================================================================
// SCENARIO 2: CENTRAL BANK MPC — CHARACTER CAST, DIALOGUE & MINI-CHARTS
// ============================================================================
const SCENARIO_2_NARRATIVE: ScenarioNarrativePack = {
  characters: {
    arda: {
      id: 'arda',
      name: 'Dr. Arda Yılmaz',
      initials: 'AY',
      role: {
        en: 'Chief Econometrician',
        tr: 'Baş Ekonometrist',
        az: 'Baş Ekonometrist',
      },
      accent: 'gold',
    },
    leyla: {
      id: 'leyla',
      name: 'Deputy Governor Leyla',
      initials: 'DL',
      role: {
        en: 'Banking & Financial Stability',
        tr: 'Başkan Yardımcısı · Bankacılık & İstikrar',
        az: 'Sədr Müavini · Bank və Maliyyə Sabitliyi',
      },
      accent: 'emerald',
    },
    minister: {
      id: 'minister',
      name: 'Minister of Finance',
      initials: 'MF',
      role: {
        en: 'Treasury & Fiscal Policy',
        tr: 'Hazine ve Maliye Bakanı',
        az: 'Maliyyə Naziri · Fiskal Siyasət',
      },
      accent: 'crimson',
    },
    strategist: {
      id: 'strategist',
      name: 'London Bond Desk',
      initials: 'LB',
      role: {
        en: 'Foreign Institutional Strategists',
        tr: 'Yabancı Kurumsal Tahvil Stratejistleri',
        az: 'Xarici İnstitusional İstiqraz Strateqləri',
      },
      accent: 'sky',
    },
  },
  coreEvents: {
    'mpc-y1-q1-inaugural-rate': {
      speakerId: 'arda',
      situation: {
        en: 'Heavy oak doors lock shut inside the Monetary Policy Committee chamber. Dr. Arda projects a stark red chart onto the wall: “Headline CPI just hit 48% while our policy rate sits at 35%—our [[real-interest-rate|Real Interest Rate]] is −13%. Every [[taylor-rule|Taylor Rule]] model screams that [[monetary-transmission|Monetary Transmission]] is broken.”',
        tr: 'Para Politikası Kurulu salonunun ağır meşe kapıları kapanıyor. Dr. Arda duvara kırmızı bir grafik yansıtıyor: “Manşet TÜFE %48’e ulaştı, politika faizimiz %35—[[real-interest-rate|Reel Faiz]] −%13. Her [[taylor-rule|Taylor Kuralı]] modeli [[monetary-transmission|Parasal Aktarımın]] koptuğunu haykırıyor.”',
        az: 'Pul-Kredit Siyasəti Komitəsi zalının ağır palıd qapıları bağlanır. Dr. Arda divara qırmızı qrafik çıxarır: “İQİ 48%-ə çatıb, uçot dərəcəmiz 35%—[[real-interest-rate|Real Faiz]] −13%-dir. Hər [[taylor-rule|Teylor Qaydası]] modeli [[monetary-transmission|Ötürücülüyün]] qırıldığını göstərir.”',
      },
      chartData: {
        type: 'bar',
        title: {
          en: 'Inflation vs Policy Rate Divergence',
          tr: 'Enflasyon ve Politika Faizi Ayrışması',
          az: 'İnflyasiya və Uçot Dərəcəsi Fərqi',
        },
        subtitle: {
          en: 'Ex-Post Real Rate: -13.0%',
          tr: 'Gerçekleşen Reel Faiz: -%13,0',
          az: 'Faktiki Real Faiz: -13.0%',
        },
        unit: '%',
        points: [
          { label: { en: 'Headline CPI', tr: 'Manşet TÜFE', az: 'Manşet İQİ' }, value: 48.0, highlight: true },
          { label: { en: 'Policy Rate', tr: 'Politika Faizi', az: 'Uçot Dərəcəsi' }, value: 35.0 },
          { label: { en: 'Target', tr: 'Hedef', az: 'Hədəf' }, value: 25.0 },
        ],
      },
    },
    'mpc-y1-q2-sterilization': {
      speakerId: 'leyla',
      situation: {
        en: 'Deputy Governor Leyla taps the morning interbank money-market sheet: “Commercial vaults are swimming in excess TRY—deposit rates sit 600 bps below our policy rate. Until we execute real [[sterilization|Sterilization]] via [[reserve-requirement-ratio|Reserve Requirement Ratio (RRR)]] or [[open-market-operations|Open Market Operations]], savers will keep buying dollars.”',
        tr: 'Başkan Yardımcısı Leyla sabahki bankalararası piyasa raporunu işaret ediyor: “Banka kasaları fazla TL ile dolup taşıyor—mevduat faizi politika faizimizin 600 baz puan altında. [[reserve-requirement-ratio|Zorunlu Karşılık]] ya da [[open-market-operations|Açık Piyasa İşlemleri]] ile [[sterilization|Sterilizasyon]] yapmazsak tasarruf sahipleri dövize koşar.”',
        az: 'Sədr Müavini Leyla səhər bazar hesabatını göstərir: “Banklar artıq likvidlik içindədir—əmanət faizləri uçot dərəcəsindən 600 bp aşağıdır. [[reserve-requirement-ratio|Məcburi Ehtiyat]] və ya [[open-market-operations|ABƏ]] ilə [[sterilization|Sterilizasiya]] etməsək, əhali dollar almağa davam edəcək.”',
      },
    },
    'mpc-y1-q3-fiscal-dominance': {
      speakerId: 'minister',
      situation: {
        en: 'Before the televised briefing, the Minister of Finance catches you in the marble corridor: “Elections are approaching—we just unveiled a public wage and stimulus package. Keep credit flowing, please.” Behind closed doors, Dr. Arda warns that surging [[aggregate-demand|Aggregate Demand]], [[crowding-out|Crowding Out]], and [[fiscal-dominance|Fiscal Dominance]] demand fierce [[forward-guidance|Forward Guidance]].',
        tr: 'Televizyon yayını öncesi Maliye Bakanı mermer koridorda yanınıza yaklaşıyor: “Seçimler yaklaşıyor—kamu maaş ve teşvik paketini açıkladık, kredi musluklarını boğmayın.” Kapalı kapılar ardında ise Dr. Arda, artan [[aggregate-demand|Toplam Talep]], [[crowding-out|Dışlama Etkisi]] ve [[fiscal-dominance|Mali Baskınlığa]] karşı net [[forward-guidance|Sözlü Yönlendirme]] çağrısı yapıyor.',
        az: 'Televiziya brifinqindən əvvəl Maliyyə Naziri mərmər dəhlizdə sizə yaxınlaşır: “Seçkilər yaxınlaşır—büdcə stimulu elan etdik, krediti sıxmayın.” Bağlı qapılar arxasında isə Dr. Arda artan [[aggregate-demand|Məcmu Tələb]], [[crowding-out|Sıxışdırma]] və [[fiscal-dominance|Fiskal Üstünlüyə]] qarşı sərt [[forward-guidance|Sözlü Yönləndirmə]] tələb edir.',
      },
      chartData: {
        type: 'bar',
        title: {
          en: 'Fiscal Deficit Expansion (% GDP)',
          tr: 'Bütçe Açığı Genişlemesi (% GSYH)',
          az: 'Büdcə Kəsiri Artımı (% ÜDM)',
        },
        unit: '%',
        points: [
          { label: 'Q1', value: 2.8 },
          { label: 'Q2', value: 3.4 },
          { label: 'Q3 Stimulus', value: 5.2, highlight: true },
        ],
      },
    },
    'mpc-y1-q4-inflation-report': {
      speakerId: 'arda',
      situation: {
        en: 'Reporters crowd the auditorium as Dr. Arda hands you the final Inflation Report draft: “Household [[inflation-expectations|Inflation Expectations]] are still stuck at 42% against our 25% target. Rebuilding [[anchoring|Anchoring]] without opening a catastrophic [[output-gap|Output Gap]] will define Year 2.”',
        tr: 'Basın mensupları konferans salonunu doldururken Dr. Arda son Enflasyon Raporu taslağını uzatıyor: “Hanehalkı [[inflation-expectations|Enflasyon Beklentileri]] %25 hedefimize karşılık hâlâ %42’de yapışık. Yıkıcı bir [[output-gap|Çıktı Açığı]] yaratmadan [[anchoring|Çıpalama]] kurmak 2. Yılı belirleyecek.”',
        az: 'Jurnalistlər zalı doldurarkən Dr. Arda İnflyasiya Hesabatı layihəsini uzadır: “Əhalinin [[inflation-expectations|İnflyasiya Gözləntiləri]] 25% hədəfə qarşı hələ 42%-dədir. Dərin [[output-gap|Buraxılış Boşluğu]] açmadan [[anchoring|Lövbərlənmə]] qurmaq 2-ci ili müəyyən edəcək.”',
      },
      chartData: {
        type: 'bar',
        title: {
          en: 'Inflation Expectations vs Official Target',
          tr: 'Enflasyon Beklentisi vs Resmi Hedef',
          az: 'İnflyasiya Gözləntisi vs Rəsmi Hədəf',
        },
        unit: '%',
        points: [
          { label: { en: 'Households', tr: 'Hanehalkı', az: 'Əhali' }, value: 42, highlight: true },
          { label: { en: 'Markets', tr: 'Piyasa', az: 'Bazar' }, value: 36 },
          { label: { en: 'CB Target', tr: 'MB Hedef', az: 'MB Hədəf' }, value: 25 },
        ],
      },
    },
    'mpc-y2-q5-carry-inflows': {
      speakerId: 'strategist',
      situation: {
        en: 'A London EM strategist joins your investor roundtable with $8.5B of fresh foreign orders: “Your transparent Q4 anchor lit up every [[carry-trade|Carry Trade]] desk in Canary Wharf.” Local currency appreciation is widening the [[current-account-deficit|Current Account Deficit]] while opening a golden window for [[fx-reserve-accumulation|FX Reserve Accumulation]].',
        tr: 'Londra’dan bir stratejist, 8,5 milyar dolarlık yeni yabancı taleple yatırımcı masasına katılıyor: “Q4’teki şeffaf çıpanız Londra’daki tüm [[carry-trade|Carry Trade]] masalarını harekete geçirdi.” Hızlı reel değerlenme [[current-account-deficit|Cari Açığı]] büyütürken [[fx-reserve-accumulation|Döviz Rezervi Biriktirme]] fırsatı doğuruyor.',
        az: 'Londondan istiqraz strateqi 8.5 milyard dollarlıq sifarişlə iclasa qoşulur: “Q4-dəki şəffaf lövbəriniz bütün [[carry-trade|Carry Trade]] masalarını hərəkətə gətirdi.” Bahalaşma [[current-account-deficit|Cari Kəsiri]] böyüdür, eyni zamanda [[fx-reserve-accumulation|Valyuta Ehtiyatı Toplama]] pəncərəsi açır.',
      },
      chartData: {
        type: 'line',
        title: {
          en: 'Cumulative Foreign Bond Inflows ($B)',
          tr: 'Kümülatif Yabancı Tahvil Girişi ($ Milyar)',
          az: 'Xarici İstiqraz Axını ($ Milyard)',
        },
        unit: 'B',
        points: [
          { label: 'W1', value: 1.2 },
          { label: 'W4', value: 2.9 },
          { label: 'W8', value: 5.4 },
          { label: 'W12', value: 8.5, highlight: true },
        ],
      },
    },
    'mpc-y2-q5-hard-landing-sme': {
      speakerId: 'leyla',
      situation: {
        en: 'Deputy Governor Leyla places a thick file of Anatolia SME delinquency alerts on the council table: “Manufacturing PMI just plunged to 44.2. Moving sharply down the [[phillips-curve|Phillips Curve]], [[npl|Non-Performing Loans (NPL)]] are spiking and regional banks are entering a [[credit-crunch|Credit Crunch]].”',
        tr: 'Başkan Yardımcısı Leyla, Anadolu KOBİ temerrüt dosyasını kurul masasına koyuyor: “İmalat PMI 44,2’ye çakıldı. [[phillips-curve|Phillips Eğrisinde]] sert aşağı indik; [[npl|Takipteki Krediler (NPL)]] sıçrıyor ve bankacılık [[credit-crunch|Kredi Daralmasına]] giriyor.”',
        az: 'Sədr Müavini Leyla KOB gecikmə dosyasını şura masasına qoyur: “İstehsal PMI 44.2-yə düşüb. [[phillips-curve|Fillips Əyrisi]] boyunca işsizlik artır, [[npl|Problemli Kreditlər]] sıçrayır və banklar [[credit-crunch|Kredit Daralmasına]] girir.”',
      },
      chartData: {
        type: 'line',
        title: {
          en: 'Manufacturing PMI Contraction',
          tr: 'İmalat PMI Daralması',
          az: 'İstehsal PMI Daralması',
        },
        thresholdValue: 50,
        thresholdLabel: { en: 'Expansion 50', tr: 'Eşik 50', az: 'Hədd 50' },
        points: [
          { label: 'Q2', value: 51.4 },
          { label: 'Q3', value: 49.0 },
          { label: 'Q4', value: 46.5 },
          { label: 'Q5', value: 44.2, highlight: true },
        ],
      },
    },
    'mpc-y2-q5-fx-managed-spreads': {
      speakerId: 'strategist',
      situation: {
        en: 'Treasury dealers forward live bazaar quotes showing a 7% [[dual-exchange-rate|Dual Exchange Rate]] gap: “Exporters are holding dollars offshore—your [[net-international-reserves|Net International Reserves]] are bleeding every afternoon, putting the [[balance-of-payments|Balance of Payments]] on thin ice.”',
        tr: 'Hazine masası, resmi kur ile piyasa arasında %7’lik [[dual-exchange-rate|Çift Kur]] makası gösteren anlık kotasyonları iletiyor: “İhracatçılar dövizi yurt dışında bekletiyor—[[net-international-reserves|Net Uluslararası Rezervler]] her gün eriyor ve [[balance-of-payments|Ödemeler Dengesi]] ince buz üstünde.”',
        az: 'Xəzinə dilerləri rəsmi məzənnə ilə paralel bazar arasında 7%-lik [[dual-exchange-rate|İkili Məzənnə]] fərqini göndərir: “İxracatçılar dolları xaricdə saxlayır—[[net-international-reserves|Xalis Beynəlxalq Ehtiyatlar]] əriyir və [[balance-of-payments|Tədiyyə Balansı]] gərginləşir.”',
      },
    },
    'mpc-y2-q6-oil-shock': {
      speakerId: 'arda',
      situation: {
        en: 'At 07:15 AM, emergency terminals flash red across the MPC chamber: Brent crude surged 28% overnight. Dr. Arda adjusts his glasses: “Classic [[cost-push-inflation|Cost-Push Inflation]]. If we misjudge [[core-vs-headline-inflation|Core vs. Headline Inflation]], [[second-round-effects|Second-Round Effects]] will rip through wages.”',
        tr: 'Sabah 07:15’te PPK salonundaki terminaller kırmızı yanıyor: Brent petrol gece boyunca %28 sıçradı. Dr. Arda gözlüğünü düzeltiyor: “Klasik [[cost-push-inflation|Maliyet Enflasyonu]]. [[core-vs-headline-inflation|Çekirdek ve Manşet Enflasyon]] ayrımını yanlış okursak [[second-round-effects|İkinci Tur Etkiler]] ücretlere sıçrar.”',
        az: 'Səhər 07:15-də PPK zalında terminallar qırmızı yanır: Brent nefti gecəlik 28% qalxıb. Dr. Arda eynəyini düzəldir: “Klassik [[cost-push-inflation|Xərc İnflyasiyası]]. [[core-vs-headline-inflation|Baza və Ümumi İnflyasiya]] fərqini səhv dəyərləndirsək, [[second-round-effects|İkinci Dalğa Təsirləri]] əməkhaqqına yayılacaq.”',
      },
      chartData: {
        type: 'line',
        title: {
          en: 'Brent Crude Oil Shock ($/bbl)',
          tr: 'Brent Ham Petrol Şoku ($/varil)',
          az: 'Brent Neft Qiymət Şoku ($/barel)',
        },
        unit: '$',
        points: [
          { label: 'M-3', value: 76 },
          { label: 'M-2', value: 79 },
          { label: 'M-1', value: 84 },
          { label: 'NOW', value: 97, highlight: true },
        ],
      },
    },
    'mpc-y2-q7-banking-duration': {
      speakerId: 'leyla',
      situation: {
        en: 'Deputy Governor Leyla calls an urgent Sunday evening session: “Two mid-sized lenders holding long fixed sovereign bonds are bleeding from [[duration-risk|Duration Risk]]. Depositors are nervous—how do we act as [[lender-of-last-resort|Lender of Last Resort]] without unleashing [[moral-hazard|Moral Hazard]]?”',
        tr: 'Başkan Yardımcısı Leyla Pazar akşamı acil oturum çağırıyor: “Uzun vadeli sabit tahvil taşıyan iki orta ölçekli banka [[duration-risk|Vade Riskinden]] kan kaybediyor. Mudiler tedirgin—[[moral-hazard|Ahlaki Tehlike]] yaratmadan [[lender-of-last-resort|Son Başvuru Merci]] rolünü nasıl oynayacağız?”',
        az: 'Sədr Müavini Leyla bazar axşamı təcili iclas çağırır: “Uzunmüddətli sabit istiqraz daşıyan iki bank [[duration-risk|Dürasiya Riskindən]] zərər yazır. Əmanətçilər narahatdır—[[moral-hazard|Mənəvi Risk]] yaratmadan [[lender-of-last-resort|Son İnstansiya Kreditoru]] rolunu necə icra edək?”',
      },
    },
    'mpc-y2-q8-rating-review': {
      speakerId: 'strategist',
      situation: {
        en: 'Sovereign rating analysts from New York and London sit across the gilded MPC table, notebooks open: “We’re auditing your IMF [[reserve-adequacy|Reserve Adequacy (ARA)]] coverage and testing genuine [[central-bank-independence|Central Bank Independence]]. Convince us, and your [[sovereign-spread|Sovereign Spread]] compresses tomorrow.”',
        tr: 'New York ve Londra’dan gelen derecelendirme analistleri PPK masasının karşısında not defterlerini açıyor: “IMF [[reserve-adequacy|Rezerv Yeterliliği (ARA)]] oranınızı ve gerçek [[central-bank-independence|Merkez Bankası Bağımsızlığını]] denetliyoruz. Bizi ikna ederseniz [[sovereign-spread|Ülke Risk Priminiz]] yarın daralır.”',
        az: 'Nyu-York və Londondan gələn reytinq analitikləri PPK masasının qarşısında əyləşiblər: “IMF [[reserve-adequacy|Ehtiyat Kifayətliliyini (ARA)]] və real [[central-bank-independence|Mərkəzi Bank Müstəqilliyini]] yoxlayırıq. Bizi inandırsanız, [[sovereign-spread|Suveren Sprediniz]] sabah daralacaq.”',
      },
    },
    'mpc-y3-q9-services-stickiness': {
      speakerId: 'arda',
      situation: {
        en: 'Dr. Arda highlights the stubborn blue bar on the Year-3 disinflation dashboard: “Goods CPI is down to 18%, yet rents and education refuse to budge from 34% due to [[backward-indexation|Backward Indexation]] and [[price-stickiness|Price Stickiness]]. Do we wait for [[services-disinflation|Services Disinflation]] before cutting?”',
        tr: 'Dr. Arda 3. Yıl dezenflasyon ekranındaki inatçı sütunu işaret ediyor: “Mal enflasyonu %18’e indi ama kira ve eğitim, [[backward-indexation|Geçmişe Dönük Endeksleme]] ve [[price-stickiness|Fiyat Katılığı]] yüzünden %34’te çakılı. İndirim öncesi [[services-disinflation|Hizmet Enflasyonunda Yavaşlama]] bekleyelim mi?”',
        az: 'Dr. Arda 3-cü il ekranındakı inadkar sütunu göstərir: “Mal İQİ 18%-ə düşüb, lakin icarə və təhsil [[backward-indexation|Keçmişə İndeksləşmə]] və [[price-stickiness|Qiymət Yapışqanlığı]] səbəbindən 34%-də qalıb. Endirimdən əvvəl [[services-disinflation|Xidmət Dezinflasiyasını]] gözləyəkmi?”',
      },
      chartData: {
        type: 'bar',
        title: {
          en: 'Goods vs Services Inflation Stickiness',
          tr: 'Mal ve Hizmet Enflasyonu Ayrışması',
          az: 'Mal və Xidmət İnflyasiyası Fərqi',
        },
        unit: '%',
        points: [
          { label: { en: 'Services', tr: 'Hizmet', az: 'Xidmət' }, value: 34, highlight: true },
          { label: { en: 'Goods', tr: 'Mal', az: 'Mal' }, value: 18 },
          { label: { en: 'Target', tr: 'Hedef', az: 'Hədəf' }, value: 12 },
        ],
      },
    },
    'mpc-y3-q10-global-pivot': {
      speakerId: 'strategist',
      situation: {
        en: 'Wall Street screens turn emerald as both the Federal Reserve and ECB announce 50 bps rate cuts. A London bond strategist calls in: “The [[global-liquidity-cycle|Global Liquidity Cycle]] just flipped in your favor—guard your [[interest-rate-differential|Interest Rate Differential]] carefully to draw inflows without sparking [[capital-flight|Capital Flight]].”',
        tr: 'Fed ve ECB’nin eşzamanlı 50 baz puanlık faiz indirimleriyle küresel ekranlar yeşile dönüyor. Londra tahvil masası arıyor: “[[global-liquidity-cycle|Küresel Likidite Döngüsü]] lehinize döndü—[[capital-flight|Sermaye Kaçışı]] yaratmadan fon çekmek için [[interest-rate-differential|Faiz Farkını]] ustaca yönetin.”',
        az: 'Fed və ECB-nin 50 bp faiz endirimi ilə qlobal ekranlar yaşıl yanır. London istiqraz masası zəng edir: “[[global-liquidity-cycle|Qlobal Likvidlik Tsikli]] xeyrinizə döndü—[[capital-flight|Kapital Qaçışı]] yaratmadan axın çəkmək üçün [[interest-rate-differential|Faiz Fərqini]] incə qoruyun.”',
      },
    },
    'mpc-y3-q11-structural-limits': {
      speakerId: 'minister',
      situation: {
        en: 'Outside Parliament, industrial chambers rally for relief as the Minister of Finance briefs you privately: “Exporters insist interest rates can’t fix productivity—they want currency relief.” Dr. Arda whispers that defending the [[neutral-rate|Neutral Rate (r*)]] while urging [[supply-side-reform|Supply-Side Reform]] for [[total-factor-productivity|Total Factor Productivity]] is the true test.',
        tr: 'Meclis önünde sanayi odaları rahatlama talep ederken Maliye Bakanı baş başa görüşmede sesleniyor: “İhracatçılar faizle verimlilik artmaz diyor, kurda nefes istiyorlar.” Dr. Arda ise [[total-factor-productivity|Toplam Faktör Verimliliği]] için [[supply-side-reform|Yapısal Reform]] çağrısı yaparken [[neutral-rate|Nötr Faizi (r*)]] savunmanın asıl sınav olduğunu fısıldıyor.',
        az: 'Parlament qarşısında sənayeçilər dəstək istəyərkən Maliyyə Naziri qeyd edir: “İxracatçılar faizlə məhsuldarlıq artmaz deyir, məzənnədə rahatlıq istəyirlər.” Dr. Arda isə [[total-factor-productivity|TFP]] üçün [[supply-side-reform|Struktur İslahat]] çağırışı edərkən [[neutral-rate|Neytral Faizi (r*)]] qorumağın əsas imtahan olduğunu bildirir.',
      },
    },
    'mpc-y3-q12-monetary-legacy': {
      speakerId: 'leyla',
      situation: {
        en: 'Before the packed parliamentary chamber, Deputy Governor Leyla hands you the bound Monetary Policy Charter for your final address: “Three years on the stagflation tightrope—now codify whether our successor inherits a strict [[price-stability-mandate|Price Stability Mandate]] under an [[inflation-targeting-regime|Inflation Targeting Regime]] or broader [[macroeconomic-equilibrium|Macroeconomic Equilibrium]] flexibility.”',
        tr: 'Dolu Meclis kürsüsü öncesi Başkan Yardımcısı Leyla son konuşmanız için Para Politikası Tüzüğünü uzatıyor: “Stagflasyon ipinde geçen üç yılın ardından halefimize [[inflation-targeting-regime|Enflasyon Hedeflemesi Rejimi]] altında katı bir [[price-stability-mandate|Fiyat İstikrarı Görevi]] mi, yoksa [[macroeconomic-equilibrium|Makroekonomik Denge]] esnekliği mi bırakacağınızı ilan edin.”',
        az: 'Dolu Parlament zalı qarşısında Sədr Müavini Leyla yekun çıxışınız üçün Nizamnaməni uzadır: “Staqflyasiya ipində keçən üç ildən sonra varisimizə [[inflation-targeting-regime|İnflyasiya Hədəfləməsi Rejimi]] altında sərt [[price-stability-mandate|Qiymət Sabitliyi Mandatı]], yoxsa [[macroeconomic-equilibrium|Makroiqtisadi Tarazlıq]] çevikliyi qoyacağınızı elan edin.”',
      },
    },
  },
  poolEvents: {
    'mpc-pool-speculative-attack': { speakerId: 'strategist' },
    'mpc-pool-stagflation-protests': { speakerId: 'minister' },
    'mpc-pool-hyperinflation-dollarization': { speakerId: 'arda' },
    'mpc-pool-imf-consultation': { speakerId: 'strategist' },
    'mpc-pool-bond-auction-stress': { speakerId: 'leyla' },
    'mpc-pool-export-boom': { speakerId: 'arda' },
    'mpc-pool-agricultural-drought': { speakerId: 'arda' },
    'mpc-pool-fintech-cbdc': { speakerId: 'leyla' },
  },
};

const NARRATIVE_PACKS: Record<string, ScenarioNarrativePack> = {
  'fx-shock-textile-exporter': SCENARIO_1_NARRATIVE,
  'central-bank-mpc': SCENARIO_2_NARRATIVE,
};

export function applyNarrativeEnrichment(scenario: Scenario): Scenario {
  const pack = NARRATIVE_PACKS[scenario.id];
  if (!pack) return scenario;

  return {
    ...scenario,
    characters: pack.characters,
    quarters: scenario.quarters.map((q) => ({
      ...q,
      coreEvents: q.coreEvents.map((ev) => {
        const patch = pack.coreEvents[ev.id];
        if (!patch) return ev;
        return {
          ...ev,
          speakerId: patch.speakerId,
          situation: patch.situation,
          chartData: patch.chartData ?? ev.chartData,
        };
      }),
    })),
    eventPool: scenario.eventPool.map((pe) => {
      const pPatch = pack.poolEvents?.[pe.id];
      if (!pPatch) return pe;
      return {
        ...pe,
        speakerId: pPatch.speakerId,
      };
    }),
  };
}
