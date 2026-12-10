import type { DecisionChoice, FlagMeta } from '../types/simulator';

export const CORE_EXTRA_FLAGS: Record<string, FlagMeta> = {
  ams_barter_syndicate: {
    label: { en: 'Bulb Barter Syndicate', tr: 'Takas Sendikası', az: 'Barter Sindikatı' },
    tone: 'neutral',
  },
  ams_counterfeit_rumor: {
    label: { en: 'Tainted Paper Rumor', tr: 'Şaibeli Senet Riski', az: 'Şübhəli Sənəd Riski' },
    tone: 'warning',
  },
  sme_shrinkflation_gamble: {
    label: { en: 'Shrinkflation Backlash', tr: 'Gramaj Küçültme Riski', az: 'Çəki Azaltma Riski' },
    tone: 'warning',
  },
  sme_offbook_cash: {
    label: { en: 'Informal Cash Exposure', tr: 'Kayıt Dışı Kasa Riski', az: 'Qeyri-Rəsmi Kassa Riski' },
    tone: 'warning',
  },
  sme_short_term_usury: {
    label: { en: 'Factoring & Bridge Debt', tr: 'Yüksek Faizli Köprü Borcu', az: 'Bahalı Körpü Borcu' },
    tone: 'warning',
  },
  cfo_synthetic_collar: {
    label: { en: 'Zero-Cost FX Collar', tr: 'Sıfır Maliyetli Kur Koridoru', az: 'Sıfır Xərcli Valyuta Dəhlizi' },
    tone: 'neutral',
  },
  cfo_payroll_deferral: {
    label: { en: 'Overtime & Tax Deferral', tr: 'SGK & Fazla Mesai Erteleme', az: 'Sosial Ödəniş Gecikməsi' },
    tone: 'warning',
  },
  cfo_gray_subcontract: {
    label: { en: 'Unverified Subcontractors', tr: 'Denetimsiz Fason Riski', az: 'Nəzarətsiz Subpodrat Riski' },
    tone: 'warning',
  },
  cfo_aggressive_window: {
    label: { en: 'Window-Dressed Books', tr: 'Makyajlı Bilanço Riski', az: 'Bəzədilmiş Balans Riski' },
    tone: 'warning',
  },
};

/**
 * Handcrafted 4th (and 3rd where needed) choices for:
 * - Scenario 0: 1637 Amsterdam Merchant (4 core events)
 * - Scenario 4: Anatolian SME & Merchant Owner (13 core events)
 * - Scenario 1: Corporate CFO Textile Exporter (14 core events)
 */
export const CORE_EXPANSION_CHOICES: Record<string, DecisionChoice[]> = {
  // ==========================================================================
  // 1637 AMSTERDAM MERCHANT (4 Core Events -> 4 Choices Each)
  // ==========================================================================
  'ams-q1-spice-vs-tulip': [
    {
      id: 'ams-q1-d',
      label: 'D',
      title: {
        en: 'Form a tavern bulb-barter syndicate swapping spice crates for rare bulbs',
        tr: 'Baharat sandıklarını nadir soğanlarla takas eden meyhane sendikası kur',
        az: 'Ədviyyat yeşiklərini nadir soğanlarla dəyişən barter sindikatı qur',
      },
      description: {
        en: 'Avoid borrowing cash by bartering physical nutmeg directly for [[futures-contract|Futures Contracts]], riding the [[speculative-bubble|Speculative Bubble]] with hidden delivery risk.',
        tr: 'Nakit borçlanmadan fiziksel muskatı doğrudan [[futures-contract|Vadeli İşlem Sözleşmeleriyle]] takas et; gizli teslimat riskiyle [[speculative-bubble|Spekülatif Balona]] katıl.',
        az: 'Nağd borc almadan real muskatı birbaşa [[futures-contract|Fyuçers Müqavilələri]] ilə dəyiş; gizli risklə [[speculative-bubble|Spekulyativ Köpüyə]] qoşul.',
      },
      effects: { liquidity: 8, profitability: 12, marketTrust: -10, risk: 16 },
      feedback: {
        en: 'You preserve vault guilders while pocketing flashy paper tulips, yet conservative VOC captains view tavern barter deals with deep suspicion.',
        tr: 'Kasadaki guldenleri koruyup gösterişli lale senetleri alırsınız; ancak muhafazakâr VOC kaptanları meyhane takaslarına şüpheyle bakar.',
        az: 'Kassadakı quldenləri qoruyub lələ sənədləri alırsınız, lakin VOC kapitanları bu sövdələşmələrə şübhə ilə yanaşır.',
      },
      balanceSheetNote: {
        en: 'Swapping liquid inventory for illiquid speculative claims raises hidden counterparty risk.',
        tr: 'Likit stoğu likit olmayan spekülatif kâğıtlarla takas etmek gizli karşı taraf riskini büyütür.',
        az: 'Likvid ehtiyatı spekulyativ kağızlarla dəyişmək gizli qarşı tərəf riski yaradır.',
      },
      termsUsed: ['futures-contract', 'speculative-bubble'],
      addFlags: ['ams_barter_syndicate'],
    },
  ],
  'ams-q2-tavern-futures': [
    {
      id: 'ams-q2-d',
      label: 'D',
      title: {
        en: 'Sell unbacked option promises to desperate newcomers for upfront tavern fees',
        tr: 'Acemi alıcılara peşin komisyon karşılığı teminatsız opsiyon senedi yaz',
        az: 'Təcrübəsiz alıcılara əvvəlcədən komissiya ilə təminatsız opsion sat',
      },
      description: {
        en: 'Collect instant silver premiums from feverish tavern buyers—planting severe [[counterparty-risk|Counterparty Risk]] if [[market-crash|Market Crash]] litigation erupts.',
        tr: 'Coşkulu alıcılardan anında gümüş primi topla—ancak [[market-crash|Piyasa Çöküşü]] patlarsa ağır [[counterparty-risk|Karşı Taraf Riski]] ve dava riskini göze al.',
        az: 'Həyəcanlı alıcılardan dərhal gümüş primi yığ—lakin [[market-crash|Bazar Çöküşü]] baş verərsə ağır [[counterparty-risk|Qarşı Tərəf Riskini]] gözə al.',
      },
      effects: { liquidity: 16, profitability: 10, marketTrust: -16, risk: 22 },
      feedback: {
        en: 'Silver pours onto your desk overnight, but writing unhedged tavern promises tags your house with speculative scandal whispers.',
        tr: 'Masanıza bir gecede gümüş yağar ancak teminatsız senet yazmak ticaret evinizin adını spekülasyon skandalıyla anılır kılar.',
        az: 'Masanıza bir gecədə gümüş axır, lakin təminatsız sənədlər evinizin adını qalmaqallı şayiələrə bağlayır.',
      },
      balanceSheetNote: {
        en: 'Collecting naked option premiums inflates short-term cash while creating unlimited tail-risk liabilities.',
        tr: 'Açık opsiyon primi toplamak kısa vadeli nakdi şişirirken sınırsız kuyruk riski yükümlülüğü yaratır.',
        az: 'Təminatsız opsion primi yığmaq qısamüddətli nağdı artırsa da, böyük gizli öhdəlik yaradır.',
      },
      termsUsed: ['counterparty-risk', 'market-crash'],
      addFlags: ['ams_counterfeit_rumor'],
    },
  ],
  'ams-q3-haarlem-crash': [
    {
      id: 'ams-q3-d',
      label: 'D',
      title: {
        en: 'Sue defaulting tavern buyers in magistrates’ court for 100% contract value',
        tr: 'Temerrüde düşen meyhane alıcılarına %100 bedel için hemen dava aç',
        az: 'Ödəniş etməyən alıcılara tam məbləğ üçün dərhal məhkəmə davası aç',
      },
      description: {
        en: 'Demand strict [[contract-enforcement|Contract Enforcement]] rather than compromise—freezing legal fees and alienating the guild community.',
        tr: 'Uzlaşmak yerine katı [[contract-enforcement|Sözleşme İcrası]] talep et—dava masraflarını bağlayıp lonca çevresiyle köprüleri at.',
        az: 'Razılaşmaq əvəzinə sərt [[contract-enforcement|Müqavilə İcrası]] tələb et—məhkəmə xərclərini artır və gildiya ilə gərginlik yarat.',
      },
      effects: { liquidity: -10, profitability: 6, marketTrust: -14, risk: 12 },
      feedback: {
        en: 'Your lawyers fill Haarlem courts with writs, yet bankrupt weavers have no silver to seize and fellow merchants shun your rigid tactics.',
        tr: 'Avukatlarınız Haarlem mahkemelerini dilekçelerle doldurur; ancak iflas eden dokumacılarda haczedilecek gümüş yoktur ve esnaf sizden uzaklaşır.',
        az: 'Vəkilləriniz məhkəmələri iddia ilə doldurur, lakin müflis alıcılardan pul çıxmır və tacirlər sizdən uzaqlaşır.',
      },
      balanceSheetNote: {
        en: 'Pursuing 100% legal recovery against insolvent counterparties burns cash in legal fees with minimal recovery.',
        tr: 'Ödeme gücü kalmamış borçlulara tam haciz zorlamak, düşük tahsilatla yüksek dava maliyeti doğurur.',
        az: 'Ödəmə qabiliyyətsiz borclulara qarşı sərt məhkəmə xərcləri artırır, real yığımı azaldır.',
      },
      termsUsed: ['contract-enforcement'],
    },
  ],
  'ams-q4-holland-settlement': [
    {
      id: 'ams-q4-c',
      label: 'C',
      title: {
        en: 'Pivot into maritime insurance underwriting for rival Baltic grain fleets',
        tr: 'Baltık tahıl filoları için deniz sigortacılığı sendikasına ortak ol',
        az: 'Baltik taxıl donanmaları üçün dəniz sığortası sindikatına qoşul',
      },
      description: {
        en: 'Use [[diversification|Diversification]] and [[risk-hedging|Risk Hedging]] expertise to earn steady insurance premiums—accepting storm tail exposure.',
        tr: '[[diversification|Çeşitlendirme]] ve [[risk-hedging|Riskten Korunma]] tecrübenle düzenli sigorta primi kazan; fırtına hasar riskini üstlen.',
        az: '[[diversification|Diversifikasiya]] və [[risk-hedging|Riskdən Qorunma]] təcrübənlə sığorta primi qazan; fırtına riskini qəbul et.',
      },
      effects: { liquidity: 10, profitability: 12, marketTrust: -4, risk: 10 },
      feedback: {
        en: 'Premium guilders flow in from Baltic captains, giving your house an innovative new income stream alongside moderate storm exposure.',
        tr: 'Baltık kaptanlarından düzenli prim akar; makul bir fırtına riski karşılığında yenilikçi bir gelir kanalı açarsınız.',
        az: 'Baltik kapitanlarından sabit sığorta haqqı gəlir; fırtına riski qarşılığında yeni gəlir mənbəyi yaranır.',
      },
      balanceSheetNote: {
        en: 'Underwriting diversifies merchant earnings beyond commodity spreads while introducing contingent claims risk.',
        tr: 'Sigortacılık gelirleri emtia marjları ötesinde çeşitlendirir ama koşullu tazminat yükümlülüğü ekler.',
        az: 'Sığortaçılıq gəlirləri şaxələndirir, lakin potensial zərər öhdəliyi əlavə edir.',
      },
      termsUsed: ['diversification', 'risk-hedging'],
    },
    {
      id: 'ams-q4-d',
      label: 'D',
      title: {
        en: 'Lobby city burghers for a state bailout while secretly buying cheap bulbs',
        tr: 'Belediyeden kurtarma desteği isteyip gizlice ucuz lale soğanı topla',
        az: 'Şəhər şurasından yardım istəyib gizlicə ucuz lələ soğanları al',
      },
      description: {
        en: 'Gamble on political connections and a speculative rebound—triggering sharp [[moral-hazard|Moral Hazard]] criticism if leaked.',
        tr: 'Siyasi bağlantılara ve spekülatif sıçramaya oyna—sızarsa ağır [[moral-hazard|Ahlaki Tehlike]] eleştirisini göze al.',
        az: 'Siyasi əlaqələrə və qiymət qayıdışına risk et—aşkarlanarsa ağır [[moral-hazard|Mənəvi Təhlükə]] tənqidi doğuracaq.',
      },
      effects: { liquidity: 14, profitability: -8, marketTrust: -16, risk: 16 },
      feedback: {
        en: 'A small municipal rebate cushions cash briefly, but pamphlets mocking your double game damage your Beurs prestige.',
        tr: 'Küçük bir belediye indirimi kasayı geçici rahatlatır ancak ikili oyununuzu alaya alan broşürler Borsa itibarınızı zedeler.',
        az: 'Kiçik güzəşt kassanı müvəqqəti rahatlatsa da, ikili oyun barədə şayiələr nüfuzunuzu zədələyir.',
      },
      balanceSheetNote: {
        en: 'Rent-seeking bailouts erode institutional credibility and trap capital in impaired assets.',
        tr: 'Rant arayışlı kurtarma talepleri kurumsal itibarı aşındırır ve sermayeyi verimsiz varlıklara bağlar.',
        az: 'Yardım lobbiçiliyi etibarı zəiflədir və kapitalı dəyərsiz aktivlərə bağlayır.',
      },
      termsUsed: ['moral-hazard'],
      addFlags: ['ams_counterfeit_rumor'],
    },
  ],

  // ==========================================================================
  // SCENARIO 4: ANATOLIAN SME & MERCHANT OWNER (13 Core Events -> +1 Choice D Each)
  // ==========================================================================
  'sme-y1-q1-replacement-cost': [
    {
      id: 'sme-q1-d',
      label: 'D',
      title: {
        en: 'Keep shelf prices frozen but quietly shrink bag weight by 15% (Shrinkflation)',
        tr: 'Etiket fiyatını sabit tut ama paket gramajını gizlice %15 küçült',
        az: 'Qiyməti sabit saxla, amma paket çəkisini gizlicə 15% azalt',
      },
      description: {
        en: 'Protect nominal [[markup-pricing|Markup Pricing]] without sticker shock—risking angry regular customers if they weigh the bag.',
        tr: 'Etiket şoku yaratmadan nominal [[markup-pricing|Maliyet Artı Fiyatlamayı]] koru—ancak müdavimler fark ederse sert tepki riskini göze al.',
        az: 'Qiymət artımı göstərmədən [[markup-pricing|Marjanı]] qoru—lakin müştərilər fərq etsə etimad itkisini gözə al.',
      },
      effects: { liquidity: 10, profitability: 12, marketTrust: -18, risk: 12 },
      feedback: {
        en: 'Margins jump immediately, yet eagle-eyed café owners notice lighter 850g bags and grumble loudly across Kemeraltı.',
        tr: 'Marjlar hızla toparlanır ancak keskin gözlü kafe sahipleri 850 gramlık paketleri fark edip Kemeraltı’nda tepki gösterir.',
        az: 'Marja dərhal qalxır, lakin diqqətli alıcılar yüngülləşmiş paketləri görüb narazılıq bildirirlər.',
      },
      balanceSheetNote: {
        en: 'Covert shrinkflation rescues short-term gross margin at the expense of long-term brand goodwill.',
        tr: 'Gizli gramaj küçültme kısa vadeli brüt kârı kurtarırken uzun vadeli marka itibarını aşındırır.',
        az: 'Gizli çəki azaltma qısamüddətli gəliri qoruyur, lakin uzunmüddətli brend etibarını zədələyir.',
      },
      termsUsed: ['markup-pricing', 'replacement-cost'],
      addFlags: ['sme_shrinkflation_gamble'],
    },
  ],
  'sme-y1-q2-pos-commissions': [
    {
      id: 'sme-q2-d',
      label: 'D',
      title: {
        en: 'Push informal cash-only sales without receipts to dodge POS fees & VAT',
        tr: 'POS komisyonu ve vergiden kaçınmak için fişsiz nakit satışı zorla',
        az: 'POS komissiyasından yayınmaq üçün qəbzsiz nağd satışa üstünlük ver',
      },
      description: {
        en: 'Boost immediate drawer cash and cut bank [[discount-rate|Discount Rate]] drag—planting a severe tax audit time bomb.',
        tr: 'Kasa nakdini anında artırıp banka [[discount-rate|İskonto Oranı]] yükünü sıfırla—ancak ağır vergi cezası saatli bombası kur.',
        az: 'Kassadakı nağdı dərhal artır və [[discount-rate|Endirim Dərəcəsi]] xərcini azalt—lakin ciddi vergi yoxlaması riskini aç.',
      },
      effects: { liquidity: 18, profitability: 10, marketTrust: -16, risk: 24 },
      feedback: {
        en: 'Your cash box fills up fast, but corporate buyers walk away without e-invoices and tax-inspector rumors spook Mehmet Bey.',
        tr: 'Kasanız hızla dolar ancak e-Fatura isteyen kurumsal alıcılar kaçar ve Mehmet Bey vergi incelemesi uyarısı verir.',
        az: 'Kassanız sürətlə dolur, lakin rəsmi qaimə istəyən alıcılar gedir və vergi riski kəskin yüksəlir.',
      },
      balanceSheetNote: {
        en: 'Informality inflates near-term cash flow while destroying bankability and creating massive contingent tax penalties.',
        tr: 'Kayıt dışılık kısa vadeli nakdi şişirir ancak kredi limitlerini öldürür ve yüksek vergi cezası riski doğurur.',
        az: 'Qeyri-rəsmilik qısa müddətdə nağdı artırsa da, bank etibarını və vergi təhlükəsizliyini dağıdır.',
      },
      termsUsed: ['discount-rate', 'receivables'],
      addFlags: ['sme_offbook_cash'],
    },
  ],
  'sme-y1-q3-lease-shock': [
    {
      id: 'sme-q3-d',
      label: 'D',
      title: {
        en: 'Refuse the hike and drag the landlord into a 14-month eviction lawsuit',
        tr: 'Zammı reddet ve ev sahibini 14 aylık tahliye davasına sürükle',
        az: 'Artımı rədd et və ev sahibi ilə uzun məhkəmə prosesinə gir',
      },
      description: {
        en: 'Pay only the legal statutory cap on [[fixed-overhead|Fixed Overhead]] while courts crawl—freezing landlord cooperation and risking sudden eviction later.',
        tr: 'Mahkeme sürerken [[fixed-overhead|Sabit Gideri]] yasal sınırda tut—ancak ev sahibiyle savaşıp ani tahliye riski biriktir.',
        az: 'Məhkəmə uzanarkən [[fixed-overhead|Sabit Xərci]] aşağı saxla—amma ev sahibi ilə kəskin münaqişə və risk topla.',
      },
      effects: { liquidity: 12, profitability: 6, marketTrust: -14, risk: 18 },
      feedback: {
        en: 'Monthly rent stays low for now, yet the furious landlord blocks signage repairs and whispers against you across the bazaar.',
        tr: 'Aylık kira şimdilik düşük kalır ama öfkeli mülk sahibi tadilat izni vermez ve çarşıda gerginlik büyür.',
        az: 'Aylıq icarə müvəqqəti aşağı qalır, lakin ev sahibi təmirə mane olur və bazarda nüfuz zədələnir.',
      },
      balanceSheetNote: {
        en: 'Litigating commercial leases buys temporary cash relief while creating operational and legal tail risk.',
        tr: 'Kira davası geçici nakit nefesi açar ancak operasyonel belirsizlik ve tahliye riski yaratır.',
        az: 'İcarə məhkəməsi müvəqqəti qənaət gətirsə də, gələcək fəaliyyət riski yaradır.',
      },
      termsUsed: ['fixed-overhead', 'operating-leverage'],
    },
  ],
  'sme-y1-q4-tax-kosgeb': [
    {
      id: 'sme-q4-d',
      label: 'D',
      title: {
        en: 'Defer provisional tax & SGK installments to buy speculative raw bean inventory',
        tr: 'Geçici vergi ve SGK ödemesini erteleyip spekülatif hammadde stoğu al',
        az: 'Vergi və sosial ödənişləri gecikdirib spekulyativ xammal ehtiyatı al',
      },
      description: {
        en: 'Treat tax arrears as cheap funding instead of formal [[capex|CapEx]]—losing the [[tax-shield|Tax Shield]] on timely compliance and spiking penalty risk.',
        tr: 'Vergi gecikmesini ucuz kredi gibi kullan—ancak düzenli ödeme [[tax-shield|Vergi Kalkanını]] kaybedip ağır gecikme zammı riski biriktir.',
        az: 'Vergi gecikməsini ucuz kredit kimi istifadə et—amma [[tax-shield|Vergi Qalxanını]] itirib cərimə riskini artır.',
      },
      effects: { liquidity: 14, profitability: 10, marketTrust: -12, risk: 22 },
      feedback: {
        en: 'Your warehouse overflows with cheap green beans, yet tax penalties begin compounding monthly and Nazlı Hanım flags your credit file.',
        tr: 'Deponuz ucuz çekirdekle dolar ancak aylık gecikme faizi işlemeye başlar ve Nazlı Hanım kredi dosyanıza uyarı düşer.',
        az: 'Anbarınız xammalla dolur, lakin aylıq cərimələr artır və bank kredit dosyenizə xəbərdarlıq düşür.',
      },
      balanceSheetNote: {
        en: 'Funding inventory through statutory tax arrears destroys bank eligibility and triggers steep statutory penalties.',
        tr: 'Stok finansmanını vergi borcuyla yapmak banka kredi notunu bozar ve ağır gecikme zammı doğurur.',
        az: 'Ehtiyatları vergi borcu ilə maliyyələşdirmək bank etibarını pozur və ağır cərimələr yaradır.',
      },
      termsUsed: ['tax-shield', 'capex'],
      addFlags: ['sme_short_term_usury'],
    },
  ],
  'sme-y2-q5-branch-drain': [
    {
      id: 'sme-q5a-d',
      label: 'D',
      title: {
        en: 'Sublease half the flagship floor to a local pastry partner to slash rent',
        tr: 'Yeni şubenin yarısını yerel bir pastaneye alt kiralayıp kirayı bölüş',
        az: 'Yeni filialın yarısını yerli şirniyyatçıya sub-icarə verib xərci böl',
      },
      description: {
        en: 'Lower your [[burn-rate|Burn Rate]] and [[break-even-point|Break-Even Point]] creatively through shared foot traffic—trading away some brand exclusivity.',
        tr: 'Ortak müşteri trafiğiyle [[burn-rate|Nakit Yakım Hızını]] ve [[break-even-point|Başabaş Noktasını]] düşür—ancak marka kontrolünden kısmen ödün ver.',
        az: 'Ortaq müştəri axını ilə [[burn-rate|Nağd Xərcləməsini]] və [[break-even-point|Zərərsizlik Nöqtəsini]] azalt—lakin brend nəzarətindən bir az güzəştə get.',
      },
      effects: { liquidity: 12, profitability: 8, marketTrust: -8, risk: -6 },
      feedback: {
        en: 'Shared rent halves your monthly cash bleed immediately, though occasional pastry-counter clutter softens your artisanal aesthetic.',
        tr: 'Ortak kira aylık nakit erimesini anında yarıya indirir; ancak ortak tezgâh düzeni butik kimliğinizi bir miktar seyreltir.',
        az: 'Ortaq icarə aylıq nağd itkisini yarıya endirir, lakin ortaq məkan butik üslubunuzu bir az zəiflədir.',
      },
      balanceSheetNote: {
        en: 'Co-tenancy converts fixed real-estate overhead into shared occupancy cost, accelerating store break-even.',
        tr: 'Ortak kiracılık sabit mağaza giderini bölüşerek şubenin başabaş noktasına ulaşmasını hızlandırır.',
        az: 'Ortaq icarə sabit mağaza xərcini azaldaraq zərərsizlik nöqtəsinə tez çatmağa kömək edir.',
      },
      termsUsed: ['burn-rate', 'break-even-point'],
    },
  ],
  'sme-y2-q5-b2b-hotel-tender': [
    {
      id: 'sme-q5b-d',
      label: 'D',
      title: {
        en: 'Accept unhedged 90-day hotel checks & slash price 12% to beat all rivals',
        tr: 'Sigortasız 90 gün vadeli otel çeklerini kabul et ve %12 fiyat kır',
        az: 'Sığortasız 90 günlük çekləri qəbul et və rəqibləri keçmək üçün 12% endirim et',
      },
      description: {
        en: 'Win maximum [[volume-discount|Volume Discount]] scale immediately by absorbing full [[counterparty-risk|Counterparty Risk]] and thin unit margins.',
        tr: 'Tüm [[counterparty-risk|Karşı Taraf Riskini]] ve ince marjı üstlenerek [[volume-discount|Hacim İskontosu]] ile ihaleyi kesin al.',
        az: 'Bütün [[counterparty-risk|Qarşı Tərəf Riskini]] üzərinə götürərək [[volume-discount|Həcm Endirimi]] ilə tenderi qazan.',
      },
      effects: { liquidity: -16, profitability: 12, marketTrust: 10, risk: 22 },
      feedback: {
        en: 'Your trucks dominate the resort strip, yet 90 days of uninsured receivables leave your register exposed to any tourist season slump.',
        tr: 'Kamyonlarınız sahil otellerini domine eder ancak 90 günlük sigortasız çekler kasanızı olası bir turizm durgunluğuna açık bırakır.',
        az: 'Maşınlarınız otelləri təmin edir, lakin 90 günlük sığortasız çeklər kassanızı yüksək risk altında qoyur.',
      },
      balanceSheetNote: {
        en: 'Chasing top-line revenue via uninsured long-term trade credit creates severe working-capital fragility.',
        tr: 'Sigortasız uzun vadeli ticari krediyle ciro kovalamak işletme sermayesini aşırı kırılgan kılar.',
        az: 'Sığortasız uzunmüddətli kommersiya krediti dövriyyə kapitalını çox həssaslaşdırır.',
      },
      termsUsed: ['volume-discount', 'counterparty-risk'],
      addFlags: ['sme_short_term_usury'],
    },
  ],
  'sme-y2-q6-artisan-poaching': [
    {
      id: 'sme-q6-d',
      label: 'D',
      title: {
        en: 'Offer informal under-the-table cash stipends to keep senior roasters',
        tr: 'Kıdemli ustaları tutmak için elden kayıt dışı nakit ek ödeme teklif et',
        az: 'Təcrübəli ustaları saxlamaq üçün qeyri-rəsmi nağd əlavə ödəniş et',
      },
      description: {
        en: 'Contain formal [[unit-labor-cost|Unit Labor Cost]] taxes while retaining [[human-capital|Human Capital]]—exposing the firm to labor-ministry fines.',
        tr: 'Resmi [[unit-labor-cost|Birim İşgücü Maliyeti]] primlerini düşük tutup [[human-capital|Beşeri Sermayeyi]] koru—ancak ağır müfettiş cezası riski al.',
        az: 'Rəsmi [[unit-labor-cost|Əmək Xərclərini]] az saxlayıb [[human-capital|İnsan Kapitalını]] qoru—amma yoxlama cəriməsi riski al.',
      },
      effects: { liquidity: -6, profitability: 10, marketTrust: -10, risk: 20 },
      feedback: {
        en: 'Ayşe Hanım’s roasters stay on the floor for now, yet Mehmet Bey warns that informal payroll invites crippling SGK audits.',
        tr: 'Ustalar şimdilik atölyede kalır ancak Mehmet Bey kayıt dışı ödemenin ağır SGK cezası getireceği konusunda sert uyarı yapar.',
        az: 'Ustalar işdə qalır, lakin baş mühasib qeyri-rəsmi ödənişin ağır cərimə riski yaratdığını bildirir.',
      },
      balanceSheetNote: {
        en: 'Informal payroll practices suppress near-term payroll taxes at the cost of severe regulatory and legal exposure.',
        tr: 'Kayıt dışı ücretlendirme kısa vadeli prim yükünü düşürür ama yüksek yasal ve denetim riski biriktirir.',
        az: 'Qeyri-rəsmi ödəniş qısa müddətdə xərci azaldır, lakin yüksək hüquqi risk toplayır.',
      },
      termsUsed: ['unit-labor-cost', 'human-capital'],
      addFlags: ['sme_offbook_cash'],
    },
  ],
  'sme-y2-q7-cek-zinciri': [
    {
      id: 'sme-q7-d',
      label: 'D',
      title: {
        en: 'Swap delinquent retailer debts for their excess coffee & packaging stock (Barter)',
        tr: 'Sıkışan müşterilerin borcuna karşılık ellerindeki hammaddeyi takasla al',
        az: 'Borclu alıcıların borcu əvəzinə anbarlarındakı xammalı barterlə götür',
      },
      description: {
        en: 'Bypass the [[liquidity-contagion|Liquidity Contagion]] through creative in-kind collateral recovery instead of booking a full [[bad-debt-provision|Bad Debt Provision]].',
        tr: 'Tam [[bad-debt-provision|Şüpheli Alacak Karşılığı]] yazmak yerine yaratıcı ayni takasla [[liquidity-contagion|Likidite Bulaşıcılığını]] aş.',
        az: 'Tam zərər yazmaq əvəzinə yaradıcı barter üsulu ilə [[liquidity-contagion|Likvidlik Yoluxmasını]] aş.',
      },
      effects: { liquidity: -6, profitability: 8, marketTrust: 10, risk: -6 },
      feedback: {
        en: 'You salvage real inventory value and save two loyal buyers from ruin, though sorting uneven bartered stock slows down workshop cash conversion.',
        tr: 'Reel stok değeri kurtarır ve iki sadık müşteriyi batmaktan kurtarırsınız; ancak karışık takas mallarını eritmek nakde dönüşü yavaşlatır.',
        az: 'Real ehtiyat dəyərini xilas edirsiniz, lakin barter mallarını nağda çevirmək əlavə vaxt aparır.',
      },
      balanceSheetNote: {
        en: 'Asset-for-debt barter reduces credit write-offs during systemic crunches while temporarily tying up storage liquidity.',
        tr: 'Borç karşılığı mal takası sistemik krizde alacak kaybını azaltır ama geçici olarak nakit hızını yavaşlatır.',
        az: 'Borc əvəzinə əmtəə barterı zərəri azaldır, lakin anbar likvidliyini müvəqqəti bağlayır.',
      },
      termsUsed: ['liquidity-contagion', 'bad-debt-provision'],
    },
  ],
  'sme-y2-q8-micro-export': [
    {
      id: 'sme-q8-d',
      label: 'D',
      title: {
        en: 'Borrow FX credit to open an unverified European retail warehouse overnight',
        tr: 'Döviz kredisi çekip Avrupa’da hemen kendi perakende deponu aç',
        az: 'Valyuta krediti götürüb Avropada dərhal öz anbarını aç',
      },
      description: {
        en: 'Skip gradual [[micro-export-etgb|Micro-Export (ETGB)]] testing and chase rapid [[fx-revenue-diversification|FX Revenue Diversification]] with heavy upfront debt.',
        tr: 'Kademeli [[micro-export-etgb|Mikro İhracat]] testini atla; yüksek borçla hemen büyük [[fx-revenue-diversification|Döviz Geliri]] ölçeğine sıçra.',
        az: 'Mərhələli [[micro-export-etgb|Mikro-İxracı]] keçib böyük borcla dərhal xarici anbar aç.',
      },
      effects: { liquidity: -18, profitability: 18, marketTrust: 6, risk: 22 },
      feedback: {
        en: 'European orders surge quickly, yet steep German customs fees and fixed warehouse rent stretch your debt service dangerously thin.',
        tr: 'Avrupa siparişleri hızla büyür ancak gümrük masrafları ve sabit depo kirası borç ödeme gücünüzü tehlikeli biçimde gerer.',
        az: 'Avropa sifarişləri sürətlə artır, lakin yüksək anbar icarəsi borc yükünü kəskin böyüdür.',
      },
      balanceSheetNote: {
        en: 'Premature foreign fixed-cost expansion multiplies currency and execution risk before unit economics are proven.',
        tr: 'Birim ekonomi kanıtlanmadan yurt dışı sabit yatırım yapmak kur ve uygulama riskini katlar.',
        az: 'Vahid iqtisadiyyat sübut olunmadan xaricdə sabit xərc yaratmaq riski qatlayır.',
      },
      termsUsed: ['micro-export-etgb', 'fx-revenue-diversification'],
      addFlags: ['micro_exporter'],
    },
  ],
  'sme-y3-q9-refinancing-window': [
    {
      id: 'sme-q9-d',
      label: 'D',
      title: {
        en: 'Shift liabilities into low-rate EUR loans assuming the Lira stays flat',
        tr: 'TL yatay gider varsayımıyla tüm borcu düşük faizli EUR kredisine çevir',
        az: 'Lirə sabit qalar fərziyyəsi ilə bütün borcu ucuz EUR kreditinə çevir',
      },
      description: {
        en: 'Slash nominal [[wacc|WACC]] immediately via foreign [[leverage|Leverage]]—exposing domestic TL cash flows to an unhedged FX shock.',
        tr: 'Döviz [[leverage|Kaldıracı]] ile nominal [[wacc|WACC]] maliyetini anında düşür—ancak TL gelirlerini korumasız kur şokuna aç.',
        az: 'Valyuta [[leverage|Kaldıracı]] ilə nominal [[wacc|WACC]] xərcini azalt—amma daxili gəlirləri məzənnə şokuna aç.',
      },
      effects: { liquidity: 16, profitability: 14, marketTrust: -8, risk: 22 },
      feedback: {
        en: 'Interest payments plunge overnight and profits look dazzling, yet Mehmet Bey warns a single FX jump could wipe out a year’s earnings.',
        tr: 'Faiz giderleri bir gecede düşer ve kâr parlar; ancak Mehmet Bey tek bir kur sıçramasının yıllık kârı silebileceğini hatırlatır.',
        az: 'Faiz ödənişləri kəskin azalır, lakin bir məzənnə sıçrayışı illik mənfəəti silə bilər.',
      },
      balanceSheetNote: {
        en: 'Currency mismatch between EUR debt and predominantly TRY revenue creates latent solvency risk.',
        tr: 'EUR borç ile ağırlıklı TRY gelir arasındaki kur uyumsuzluğu gizli ödeme gücü riski yaratır.',
        az: 'EUR borc ilə daxili gəlir arasındakı valyuta uyğunsuzluğu gizli müflislik riski yaradır.',
      },
      termsUsed: ['wacc', 'leverage'],
      addFlags: ['sme_short_term_usury'],
    },
  ],
  'sme-y3-q10-franchise-demand': [
    {
      id: 'sme-q10-d',
      label: 'D',
      title: {
        en: 'Sell 15 rapid-fire franchise licenses with zero quality vetting for quick cash',
        tr: 'Hızlı nakit için denetimsiz 15 bayilik lisansını bir anda sat',
        az: 'Tez nağd pul üçün keyfiyyət yoxlaması olmadan 15 franşiza sat',
      },
      description: {
        en: 'Harvest huge upfront [[franchising-model|Franchising]] fees immediately—triggering a classic [[principal-agent-problem|Principal-Agent Problem]] that harms [[brand-equity|Brand Equity]].',
        tr: 'Anında yüksek [[franchising-model|Bayilik]] giriş ücreti topla—ancak [[principal-agent-problem|Asil-Vekil Sorunuyla]] [[brand-equity|Marka Değerini]] riske at.',
        az: 'Dərhal böyük [[franchising-model|Franşiza]] haqqı yığ—lakin [[principal-agent-problem|Əsas-Agent Problemi]] ilə [[brand-equity|Brend Dəyərini]] riskə at.',
      },
      effects: { liquidity: 26, profitability: 10, marketTrust: -22, risk: 18 },
      feedback: {
        en: 'Franchise fees flood your bank account, yet sloppy new outlets serve stale coffee under your name and spark furious online reviews.',
        tr: 'Bayilik ücretleri hesabınızı doldurur ancak özensiz yeni şubeler adınızla bayat kahve satarak sosyal medyada tepki toplar.',
        az: 'Franşiza haqları kassanı doldurur, amma nəzarətsiz filiallar keyfiyyətsiz məhsulla brend adınızı zədələyir.',
      },
      balanceSheetNote: {
        en: 'Uncontrolled franchising converts long-term brand equity into one-off cash fees while amplifying reputational risk.',
        tr: 'Denetimsiz bayilik, uzun vadeli marka değerini tek seferlik nakde çevirirken itibar riskini büyütür.',
        az: 'Nəzarətsiz franşiza uzunmüddətli brend dəyərini birdəfəlik nağd pula qurban verir.',
      },
      termsUsed: ['franchising-model', 'principal-agent-problem', 'brand-equity'],
      addFlags: ['sme_shrinkflation_gamble'],
    },
  ],
  'sme-y3-q11-growth-fund': [
    {
      id: 'sme-q11-d',
      label: 'D',
      title: {
        en: 'Use investor term-sheet hype to extract a risky leveraged founder dividend',
        tr: 'Yatırımcı ilgisini kullanıp krediyle kendine büyük kurucu temettüsü dağıt',
        az: 'İnvestor marağından istifadə edib kreditlə özünə böyük dividend çıxar',
      },
      description: {
        en: 'Inflate headline [[valuation|Valuation]] talks without giving up [[equity-dilution|Dilution]]—draining operating cash and weakening [[corporate-governance|Corporate Governance]].',
        tr: '[[equity-dilution|Hisse Seyrelmesi]] yaşamadan [[valuation|Değerleme]] rüzgârıyla nakit çek—ancak [[corporate-governance|Kurumsal Yönetimi]] ve bilançoyu zayıflat.',
        az: '[[equity-dilution|Pay Seyrəlməsi]] olmadan kreditlə nağd çıxar—lakin [[corporate-governance|Korporativ İdarəetməni]] zəiflət.',
      },
      effects: { liquidity: -18, profitability: 8, marketTrust: -16, risk: 22 },
      feedback: {
        en: 'You pocket personal liquidity today, yet both the growth fund and Nazlı Hanım recoil at the sudden jump in company debt.',
        tr: 'Kişisel nakit elde edersiniz ancak hem büyüme fonu hem Nazlı Hanım şirket borcundaki ani sıçramaya sert tepki verir.',
        az: 'Şəxsi gəlir əldə edirsiniz, lakin həm fond, həm bank borc artımına kəskin etiraz edir.',
      },
      balanceSheetNote: {
        en: 'Debt-funded founder payouts strip equity buffers right when scaling capital is needed most.',
        tr: 'Borçla finanse edilen temettü dağıtımı, büyüme döneminde özkaynak tamponunu eritir.',
        az: 'Borcla maliyyələşdirilən dividend böyümə mərhələsində kapital buferini zəiflədir.',
      },
      termsUsed: ['valuation', 'corporate-governance'],
      addFlags: ['sme_short_term_usury'],
    },
  ],
  'sme-y3-q12-regional-institution': [
    {
      id: 'sme-q12-d',
      label: 'D',
      title: {
        en: 'Sell the brand outright to a conglomerate at peak EBITDA multiple',
        tr: 'Markayı zirve çarpanla büyük bir holdinge tamamen sat ve çıkış yap',
        az: 'Brendi pik dəyərləndirmə ilə böyük holdinqə tam sat və çıxış et',
      },
      description: {
        en: 'Monetize your [[brand-legacy|Brand Legacy]] and [[free-cash-flow|Free Cash Flow]] into maximum cash—surrendering founder control and workshop culture.',
        tr: '[[brand-legacy|Marka Mirasını]] ve [[free-cash-flow|Serbest Nakit Akışını]] en yüksek nakde çevir—ancak atölye kültüründen ve kontrolden vazgeç.',
        az: '[[brand-legacy|Brend Mirasını]] və [[free-cash-flow|Sərbəst Pul Axınını]] maksimum nağda çevir—amma nəzarəti təhvil ver.',
      },
      effects: { liquidity: 24, profitability: 6, marketTrust: -14, risk: -8 },
      feedback: {
        en: 'You seal a landmark cash exit for Kemeraltı entrepreneurs, though loyal staff mourn the loss of an independent family roastery.',
        tr: 'Kemeraltı tarihine geçen büyük bir nakit çıkış yaparsınız; ancak sadık ekip bağımsız aile atölyesinin vedasına üzülür.',
        az: 'Böyük nağd çıxış reallaşdırırsınız, lakin sadiq işçilər müstəqil emalatxananın satılmasına kədərlənir.',
      },
      balanceSheetNote: {
        en: 'Strategic M&A exit maximizes immediate liquidity and removes operating risk at the cost of future independence.',
        tr: 'Stratejik satış anlık likiditeyi zirveye taşır ve işletme riskini bitirir ama bağımsızlığı sonlandırır.',
        az: 'Strateji satış ani likvidliyi maksimuma çatdırır, lakin gələcək müstəqilliyi bitirir.',
      },
      termsUsed: ['brand-legacy', 'free-cash-flow'],
    },
  ],

  // ==========================================================================
  // SCENARIO 1: CORPORATE CFO TEXTILE EXPORTER (14 Core Events -> +1 Choice D Each)
  // ==========================================================================
  'y1-q1-fx-shock': [
    {
      id: 'q1-d',
      label: 'D',
      title: {
        en: 'Structure a zero-cost FX Collar (buy USD cap, sell EUR upside)',
        tr: 'Sıfır maliyetli Kur Koridoru (FX Collar) kur: tavan al, taban sat',
        az: 'Sıfır xərcli Valyuta Dəhlizi (FX Collar) qur: tavan al, üst qazancı sat',
      },
      description: {
        en: 'Avoid upfront [[forward-contract|Forward Contract]] fees by capping [[fx-exposure|FX Exposure]] via an options collar—giving up windfall gains if rates reverse.',
        tr: 'Peşin [[forward-contract|Forward]] komisyonu ödemeden opsiyon koridoruyla [[fx-exposure|Kur Riskini]] sınırla—ancak kur düşerse oluşacak kârdan feragat et.',
        az: 'Əvvəlcədən komissiya ödəmədən [[fx-exposure|Məzənnə Riskini]] opsion dəhlizi ilə məhdudlaşdır—amma məzənnə düşsə əlavə qazancdan imtina et.',
      },
      effects: { liquidity: 4, profitability: -8, marketTrust: 6, risk: -6 },
      feedback: {
        en: 'A clever treasury structure: zero cash leaves the vault today and extreme tail losses are capped, though complex option accounting narrows your upside band.',
        tr: 'Akıllıca bir hazine yapısı: bugün kasadan nakit çıkmaz ve aşırı zarar sınırlandırılır; ancak opsiyon muhasebesi yukarı yönlü kâr bandını daraltır.',
        az: 'Ağıllı xəzinə həlli: bu gün nağd çıxmır və böyük zərər məhdudlaşır, lakin üst qazanc daralır.',
      },
      balanceSheetNote: {
        en: 'Zero-cost collars preserve immediate liquidity by financing downside protection with surrendered upside.',
        tr: 'Sıfır maliyetli kur koridoru, yukarı yönlü getiriden vazgeçerek aşağı yönlü korumayı nakitsiz finanse eder.',
        az: 'Sıfır xərcli dəhliz yuxarı qazancdan imtina edərək aşağı yönlü qorumanı nağdsız maliyyələşdirir.',
      },
      termsUsed: ['fx-exposure', 'forward-contract'],
      addFlags: ['cfo_synthetic_collar'],
    },
  ],
  'y1-q2-wage-hike': [
    {
      id: 'q2-d',
      label: 'D',
      title: {
        en: 'Cut overtime shifts & defer social security (SGK) taxes into statutory installments',
        tr: 'Fazla mesaiyi kes ve SGK primlerini yasal taksitlendirmeye ertele',
        az: 'Əlavə növbələri ləğv et və sosial ödənişləri sonraya təxirə sal',
      },
      description: {
        en: 'Ease immediate [[working-capital|Working Capital]] stress without tapping [[short-term-debt|Short-Term Debt]]—risking delivery delays and losing early-payment tax rebates.',
        tr: '[[short-term-debt|Kısa Vadeli Borca]] girmeden [[working-capital|İşletme Sermayesi]] baskısını azalt—ancak sevkiyat gecikmesi ve prim indirimi kaybını göze al.',
        az: '[[short-term-debt|Qısamüddətli Borc]] almadan [[working-capital|İşçi Kapitalı]] təzyiqini azalt—lakin gecikmə və güzəşt itkisini gözə al.',
      },
      effects: { liquidity: 12, profitability: -6, marketTrust: -12, risk: 14 },
      feedback: {
        en: 'Payroll clears without new bank debt, yet losing the 5% timely-SGK discount and slowing factory output irritates European merchandisers.',
        tr: 'Yeni banka borcu almadan maaşlar ödenir ancak %5 düzenli SGK indirimi yanar ve yavaşlayan üretim Avrupalı alıcıları gerer.',
        az: 'Yeni borcsuz əməkhaqqı ödənilir, lakin güzəşt itkisi və yavaşlayan istehsal alıcıları narazı salır.',
      },
      balanceSheetNote: {
        en: 'Statutory deferral preserves short-term cash while forfeiting payroll incentives and elevating compliance friction.',
        tr: 'Prim erteleme kısa vadeli nakit sağlar ama teşvik indirimini yakar ve denetim riskini artırır.',
        az: 'Ödəniş təxirəsalması qısa nağd qoruyur, amma güzəştləri itirir və riski artırır.',
      },
      termsUsed: ['working-capital', 'short-term-debt'],
      addFlags: ['cfo_payroll_deferral'],
    },
  ],
  'y1-q3-client-negotiation': [
    {
      id: 'q3-d',
      label: 'D',
      title: {
        en: 'Hold headline price but quietly downgrade cotton yarn grade via unverified workshops',
        tr: 'Fiyatı sabit tut ama gizlice düşük kalite iplik ve denetimsiz fason kullan',
        az: 'Qiyməti saxla, amma gizlicə ucuz iplik və nəzarətsiz subpodrata keç',
      },
      description: {
        en: 'Protect short-term [[contribution-margin|Contribution Margin]] without conceding to Klaus—planting a severe quality-audit time bomb.',
        tr: 'Klaus’a indirim vermeden kısa vadeli [[contribution-margin|Katkı Payını]] koru—ancak yıkıcı kalite denetimi riski yarat.',
        az: 'Endirim vermədən qısamüddətli [[contribution-margin|Töhfə Marjasını]] qoru—lakin ciddi keyfiyyət riski yarat.',
      },
      effects: { liquidity: 8, profitability: 12, marketTrust: -18, risk: 20 },
      feedback: {
        en: 'Unit margins look fat this quarter, yet Kerem warns German lab inspectors will catch the cheaper yarn blend on arrival.',
        tr: 'Birim marjlar bu çeyrek yüksek görünür ancak Kerem, Alman laboratuvar testlerinin düşük kalite karışımı yakalayacağı uyarısında bulunur.',
        az: 'Bu rüb marja yüksək görünür, lakin alman keyfiyyət yoxlaması ucuz ipliyi aşkarlaya bilər.',
      },
      balanceSheetNote: {
        en: 'Covert quality degradation inflates one-quarter gross margin while risking catastrophic contract chargebacks.',
        tr: 'Gizli kalite düşüşü tek çeyreklik marjı artırır ama ağır sözleşme cezaları ve müşteri kaybı riski taşır.',
        az: 'Gizli keyfiyyət azalması bir rüblük mənfəət verir, amma müqavilə cərimələri riski yaradır.',
      },
      termsUsed: ['contribution-margin'],
      addFlags: ['cfo_gray_subcontract'],
    },
  ],
  'y1-q4-rate-hike-audit': [
    {
      id: 'q4-d',
      label: 'D',
      title: {
        en: 'Sale-and-leaseback of the Bursa factory land to inject immediate cash',
        tr: 'Bursa fabrika arsasını sat-geri kirala (Sale & Leaseback) ile nakde çevir',
        az: 'Bursa fabrik torpağını sat-və-icarələ (Sale & Leaseback) ilə nağda çevir',
      },
      description: {
        en: 'Bypass the frozen credit market and lower bank [[leverage|Leverage]] by unlocking real-estate equity—locking in high recurring lease overhead.',
        tr: 'Donan kredi piyasasını aş ve taşınmaz değerini çözerek [[leverage|Kaldıracı]] düşür—ancak uzun vadeli yüksek kira gideri üstlen.',
        az: 'Donmuş kredit bazarını aşaraq daşınmaz əmlakı nağda çevir—lakin uzunmüddətli yüksək icarə xərci götür.',
      },
      effects: { liquidity: 22, profitability: -12, marketTrust: 6, risk: -6 },
      feedback: {
        en: 'Your vault swells with fresh capital without borrowing at 55% rates, though permanent monthly rent permanently raises your break-even floor.',
        tr: '%55 faizle borçlanmadan kasanıza yüklü nakit girer; ancak kalıcı aylık kira faturası başabaş noktanızı kalıcı biçimde yükseltir.',
        az: 'Yüksək faizli borc almadan kassaya böyük vəsait girir, lakin daimi icarə xərci gəlirliliyi sıxır.',
      },
      balanceSheetNote: {
        en: 'Sale-and-leaseback monetizes illiquid fixed assets to strengthen solvency while converting ownership into operating lease expenses.',
        tr: 'Sat-geri kirala duran varlığı likit nakde çevirir ancak sahipliği sürekli faaliyet kira giderine dönüştürür.',
        az: 'Sat-və-icarələ əsas vəsaiti likvidliyə çevirir, lakin daimi əməliyyat icarə xərci yaradır.',
      },
      termsUsed: ['leverage', 'solvency'],
      addFlags: ['conservative_y2'],
    },
  ],
  'y2-q5-conservative-idle-capacity': [
    {
      id: 'y2-q5a-d',
      label: 'D',
      title: {
        en: 'Accept ultra-low-margin domestic fast-fashion orders just to keep looms humming',
        tr: 'Tezgâhlar durmasın diye sıfıra yakın marjlı iç piyasa fason siparişi al',
        az: 'Dəzgahlar boş qalmasın deyə çox aşağı marjalı daxili sifarişlər götür',
      },
      description: {
        en: 'Lift [[capacity-utilization|Capacity Utilization]] and cover partial [[fixed-cost-absorption|Fixed Cost Absorption]]—while accepting 90-day domestic check risk.',
        tr: '[[capacity-utilization|Kapasite Kullanımını]] ve [[fixed-cost-absorption|Sabit Gider Emilimini]] artır—ancak 90 günlük riskli iç piyasa çeklerini kabul et.',
        az: '[[capacity-utilization|Güc İstifadəsini]] və [[fixed-cost-absorption|Sabit Xərc Örtüyünü]] artır—amma riskli uzun çekləri qəbul et.',
      },
      effects: { liquidity: -8, profitability: 6, marketTrust: -6, risk: 14 },
      feedback: {
        en: 'Looms run again and factory morale holds, yet thin TL margins and shaky domestic receivables add unwelcome balance-sheet risk.',
        tr: 'Tezgâhlar yeniden çalışır ancak zayıf TL marjları ve tahsilatı riskli yerel çekler bilançoya ek yük bindirir.',
        az: 'Dəzgahlar yenidən işləyir, lakin zəif marja və riskli yerli ödənişlər balansa təzyiq yaradır.',
      },
      balanceSheetNote: {
        en: 'Volume-chasing below full cost absorbs fixed overhead temporarily while degrading working-capital quality.',
        tr: 'Tam maliyetin altında hacim kovalamak sabit gideri kısmen emer ama alacak kalitesini bozar.',
        az: 'Aşağı marjalı həcm sabit xərci qismən örtsə də, debitor keyfiyyətini pisləşdirir.',
      },
      termsUsed: ['capacity-utilization', 'fixed-cost-absorption'],
    },
  ],
  'y2-q5-us-expansion-customs': [
    {
      id: 'y2-q5b-d',
      label: 'D',
      title: {
        en: 'Route shipments through a third-country transshipment broker to dodge US tariffs',
        tr: 'ABD tarifesinden kaçınmak için sevkiyatı üçüncü ülke aracı limanından geçir',
        az: 'ABŞ tariflərindən yayınmaq üçün yükləri üçüncü ölkə vasitəçisi ilə göndər',
      },
      description: {
        en: 'Slash immediate [[tariff-classification|Tariff Classification]] duties and protect gross margin—risking severe US customs seizure and reputational fallout.',
        tr: '[[tariff-classification|Gümrük Tarife]] vergisini hızla düşürüp marjı koru—ancak ağır ABD gümrük el koyma ve yaptırım riskini göze al.',
        az: '[[tariff-classification|Gömrük Tarifi]] xərcini azalt—lakin ağır ABŞ gömrük müsadirəsi və sanksiya riskini gözə al.',
      },
      effects: { liquidity: 8, profitability: 16, marketTrust: -18, risk: 24 },
      feedback: {
        en: 'Initial landed costs plummet, yet Selin warns US Customs traceability audits could blacklist Anatolia Apparel overnight.',
        tr: 'İlk sevkiyat maliyetleri hızla düşer ancak Selin, ABD Gümrüğü menşe denetiminin şirketi bir gecede kara listeye alabileceğini söyler.',
        az: 'İlk xərclər düşsə də, ABŞ gömrük yoxlaması şirkəti qara siyahıya sala bilər.',
      },
      balanceSheetNote: {
        en: 'Regulatory arbitrage boosts short-term unit margin while creating existential legal and customs-seizure risk.',
        tr: 'Mevzuat arbitrajı kısa vadeli marjı artırır ama varoluşsal yasal ve gümrük el koyma riski doğurur.',
        az: 'Qanunvericilik arbitrajı qısamüddətli marja gətirsə də, ciddi hüquqi risk doğurur.',
      },
      termsUsed: ['tariff-classification'],
      addFlags: ['cfo_gray_subcontract'],
    },
  ],
  'y2-q5-jv-governance-clash': [
    {
      id: 'y2-q5c-d',
      label: 'D',
      title: {
        en: 'Stall board meetings & quietly source cotton from rival suppliers on the side',
        tr: 'Yönetim kurulu toplantılarını oyala ve gizlice rakip tedarikçiden pamuk al',
        az: 'İdarə heyətini ləngit və gizlicə rəqib təchizatçılardan pambıq al',
      },
      description: {
        en: 'Bypass the partner’s [[transfer-pricing|Transfer Pricing]] pressure without cash buyout—breaking [[corporate-governance|Corporate Governance]] norms and inviting JV litigation.',
        tr: 'Nakit çıkış yapmadan ortağın [[transfer-pricing|Transfer Fiyatlaması]] baskısını aş—ancak [[corporate-governance|Kurumsal Yönetimi]] çiğneyip ortaklık davası riski al.',
        az: 'Nağd xərcləmədən ortağın [[transfer-pricing|Transfer Qiyməti]] təzyiqindən yayın—lakin [[corporate-governance|Korporativ İdarəetməni]] poz.',
      },
      effects: { liquidity: 10, profitability: 8, marketTrust: -16, risk: 18 },
      feedback: {
        en: 'You preserve cash and squeeze raw costs for a quarter, yet the cotton partner discovers side invoices and threatens a shareholder lawsuit.',
        tr: 'Bir çeyrek nakit ve maliyet avantajı kazanırsınız ancak pamuk ortağı yan faturaları fark edip ortaklık davası tehdidi savurur.',
        az: 'Bir rüb xərcləri azaldırsınız, lakin ortaq kənar alışları öyrənib məhkəmə ilə hədələyir.',
      },
      balanceSheetNote: {
        en: 'Breaching JV fiduciary covenants saves short-term cash while destabilizing ownership governance.',
        tr: 'Ortaklık sözleşmesini delmek kısa vadeli nakit korur ama yönetim istikrarını parçalar.',
        az: 'Birgə müəssisə şərtlərini pozmaq qısamüddətli nağd qoruyur, amma idarəetməni dağıdır.',
      },
      termsUsed: ['transfer-pricing', 'corporate-governance'],
      addFlags: ['cfo_aggressive_window'],
    },
  ],
  'y2-q6-cbam-shock': [
    {
      id: 'y2-q6-d',
      label: 'D',
      title: {
        en: 'Buy cheap unverified carbon offsets to delay real factory decarbonization',
        tr: 'Gerçek yatırım yerine ucuz ve denetimsiz karbon sertifikasıyla zaman kazan',
        az: 'Real sərmayə əvəzinə ucuz karbon sertifikatları alıb vaxt qazan',
      },
      description: {
        en: 'Avoid steep [[green-capex|Green CapEx]] cash outflows while claiming temporary [[cbam|CBAM]] relief—risking EU greenwashing penalties.',
        tr: 'Yüksek [[green-capex|Yeşil Yatırım]] nakit çıkışından kaçın—ancak AB’nin yeşil aklama ve [[cbam|CBAM]] yaptırımı riskini göze al.',
        az: 'Böyük [[green-capex|Yaşıl Sərmayədən]] yayın—lakin AB-nin cərimə və [[cbam|CBAM]] sanksiyası riskini al.',
      },
      effects: { liquidity: 10, profitability: 6, marketTrust: -12, risk: 16 },
      feedback: {
        en: 'Cash stays intact this quarter, yet European buyers scrutinize your Scope 3 paperwork and question your long-term ESG credibility.',
        tr: 'Kasanız bu çeyrek korunur ancak Avrupalı alıcılar Kapsam 3 belgelerinizi sorgular ve ESG itibarınız yara alır.',
        az: 'Bu rüb nağd qorunur, amma Avropa alıcıları sənədlərinizi şübhə altına alır.',
      },
      balanceSheetNote: {
        en: 'Low-quality offsets postpone CapEx temporarily while exposing exporters to retroactive border tariff assessments.',
        tr: 'Düşük kaliteli karbon kredileri yatırımı erteler ama geriye dönük sınır vergisi cezası riski taşır.',
        az: 'Zəif karbon sertifikatları sərmayəni təxirə salsa da, gələcək cərimə riski yaradır.',
      },
      termsUsed: ['green-capex', 'cbam'],
    },
  ],
  'y2-q7-competitor-ma': [
    {
      id: 'y2-q7-d',
      label: 'D',
      title: {
        en: 'Lease the insolvent rival’s looms with an option to buy in 18 months',
        tr: 'İflas eden rakibin tezgâhlarını 18 ay satın alma opsiyonuyla kirala',
        az: 'Müflis rəqibin dəzgahlarını 18 aylıq alış opsionu ilə icarəyə götür',
      },
      description: {
        en: 'Capture partial [[vertical-integration|Vertical Integration]] and [[synergy|Synergy]] from the [[distressed-asset|Distressed Asset]] without taking on acquisition debt—accepting higher operating rent.',
        tr: 'Satın alma borcu yüklenmeden [[distressed-asset|Sıkıntılı Varlıktan]] kısmi [[synergy|Sinerji]] çıkar—ancak yüksek kira ve entegrasyon maliyeti öde.',
        az: 'Alış borcu götürmədən [[distressed-asset|Çətinlikdəki Aktivdən]] qismən [[synergy|Sinerji]] qazan—amma yüksək icarə ödə.',
      },
      effects: { liquidity: -8, profitability: 12, marketTrust: 6, risk: 6 },
      feedback: {
        en: 'A structured real-options play: you capture the rival’s urgent German orders without leveraging the balance sheet, though monthly lease fees nibble at margins.',
        tr: 'Akıllıca bir reel opsiyon hamlesi: bilançoyu borçlandırmadan acil Alman siparişlerini alırsınız; ancak aylık makine kirası marjı bir miktar kırpar.',
        az: 'Ağıllı real opsion addımı: borclanmadan sifarişləri götürürsünüz, lakin icarə xərci marjanı azaldır.',
      },
      balanceSheetNote: {
        en: 'Lease-with-option structures preserve balance-sheet flexibility while testing operational synergy before committing capital.',
        tr: 'Opsiyonlu kiralama, büyük sermaye bağlamadan önce sinerjiyi test ederek bilanço esnekliğini korur.',
        az: 'Opsionlu icarə böyük kapital bağlamadan əvvəl sinerjini yoxlamağa imkan verir.',
      },
      termsUsed: ['distressed-asset', 'synergy', 'vertical-integration'],
    },
  ],
  'y2-q8-tax-audit': [
    {
      id: 'y2-q8-d',
      label: 'D',
      title: {
        en: 'Offset disputed tax bills by reclassifying routine repairs as capital assets',
        tr: 'Bakım giderlerini duran varlık gibi aktifleştirip kâğıt üstünde vergiyi ertele',
        az: 'Cari təmir xərclərini əsas vəsait kimi göstərib vergini müvəqqəti azalt',
      },
      description: {
        en: 'Use aggressive accounting to protect near-term cash during the [[tax-audit|Tax Audit]]—creating a sharp future [[deferred-tax-asset|Deferred Tax]] reversal risk.',
        tr: '[[tax-audit|Vergi İncelemesi]] sırasında agresif muhasebeyle nakdi koru—ancak gelecekte sert ceza ve denetim riskini göze al.',
        az: '[[tax-audit|Vergi Yoxlaması]] zamanı aqressiv mühasibatla nağdı qoru—lakin gələcək cərimə riskini artır.',
      },
      effects: { liquidity: 10, profitability: 10, marketTrust: -16, risk: 22 },
      feedback: {
        en: 'Reported EBITDA jumps artificially, yet external auditors issue a qualified footnote that spooks credit committees.',
        tr: 'Raporlanan FAVÖK yapay olarak yükselir ancak bağımsız denetçinin şerh notu banka kredi komitelerini tedirgin eder.',
        az: 'Hesabat mənfəəti süni artır, lakin müstəqil auditor qeydi bankları narahat edir.',
      },
      balanceSheetNote: {
        en: 'Aggressive capitalization inflates short-term earnings while degrading audit quality and raising penalty exposure.',
        tr: 'Agresif aktifleştirme kısa vadeli kârı şişirir ama denetim kalitesini bozar ve ceza riskini büyütür.',
        az: 'Aqressiv kapitallaşdırma qısa mənfəəti şişirdir, amma audit etibarını pozur.',
      },
      termsUsed: ['tax-audit', 'deferred-tax-asset'],
      addFlags: ['cfo_aggressive_window'],
    },
  ],
  'y3-q9-monetary-pivot': [
    {
      id: 'y3-q9-d',
      label: 'D',
      title: {
        en: 'Shift 30% of sewing assembly to an Egypt free-zone partner to escape strong TRY',
        tr: 'Güçlü TL maliyetinden kaçmak için dikimin %30’unu Mısır serbest bölgesine kaydır',
        az: 'Güclü valyuta xərcindən qaçmaq üçün tikişin 30%-ni Misir zonasına köçür',
      },
      description: {
        en: 'Neutralize [[reer|Real Effective Exchange Rate]] labor appreciation structurally—accepting upfront relocation cash costs and local workforce backlash.',
        tr: '[[reer|Reel Efektif Döviz Kuru]] kaynaklı işçilik artışını yapısal olarak dengele—ancak kurulum nakit çıkışı ve yerel tepkiyi göze al.',
        az: '[[reer|Real Effektiv Məzənnə]] təzyiqini xarici istehsalla neytrallaşdır—amma köçürmə xərcini və yerli narazılığı gözə al.',
      },
      effects: { liquidity: -14, profitability: 16, marketTrust: -10, risk: 6 },
      feedback: {
        en: 'Export unit margins rebound impressively against Asian rivals, though Bursa union leaders protest offshoring domestic shifts.',
        tr: 'Asyalı rakiplere karşı ihracat birim marjı güçlü biçimde toparlanır; ancak Bursa’daki çalışanlar üretimin taşınmasına tepki gösterir.',
        az: 'İxrac marjası güclü bərpa olunur, lakin yerli işçilər istehsalın köçürülməsinə etiraz edirlər.',
      },
      balanceSheetNote: {
        en: 'Nearshoring production hedges real wage appreciation while introducing cross-border supply-chain and stakeholder friction.',
        tr: 'Üretimi dışarı kaydırmak reel ücret artışına karşı koruma sağlar ama lojistik ve paydaş gerginliği doğurur.',
        az: 'İstehsalın köçürülməsi əmək xərclərini azaldır, lakin logistika və sosial gərginlik yaradır.',
      },
      termsUsed: ['reer'],
    },
  ],
  'y3-q10-ai-jit-shift': [
    {
      id: 'y3-q10-d',
      label: 'D',
      title: {
        en: 'Keep bulk production running and hide slow-moving deadstock at full book value',
        tr: 'Seri üretime devam et ve satılmayan ölü stoğu tam maliyetle bilançoda gizle',
        az: 'Kütləvi istehsalı saxla və satılmayan ehtiyatı tam dəyərlə balansda gizlət',
      },
      description: {
        en: 'Avoid booking a painful [[deadstock-write-off|Deadstock Write-Off]] today—letting [[inventory-turnover|Inventory Turnover]] rot until auditors force a massive hit.',
        tr: 'Acı verici [[deadstock-write-off|Ölü Stok Zararını]] bugün yazmaktan kaçın—ancak [[inventory-turnover|Stok Devir Hızının]] çökmesini ve denetim şokunu göze al.',
        az: 'Bu gün [[deadstock-write-off|Ölü Ehtiyat Silinməsindən]] qaç—lakin [[inventory-turnover|Ehtiyat Dövriyyəsinin]] çökməsini gözə al.',
      },
      effects: { liquidity: -10, profitability: 10, marketTrust: -16, risk: 22 },
      feedback: {
        en: 'Paper profits look smooth for ninety days, yet unsold winter boxes pile to the ceiling and choke working capital.',
        tr: 'Kâğıt üzerindeki kâr 90 gün parlak görünür ancak satılmayan koliler tavana kadar yığılır ve nakit döngüsünü boğar.',
        az: 'Kağız mənfəəti müvəqqəti yaxşı görünür, amma satılmayan mallar anbarı doldurub nağdı boğur.',
      },
      balanceSheetNote: {
        en: 'Delaying inventory impairment overstates current assets and hides deteriorating cash conversion.',
        tr: 'Stok değer düşüklüğünü ertelemek dönen varlıkları şişirir ve bozulan nakit akışını maskeler.',
        az: 'Ehtiyat dəyər itkisini gizlətmək cari aktivləri süni artırır və nağd problemini ört-basdır edir.',
      },
      termsUsed: ['deadstock-write-off', 'inventory-turnover'],
      addFlags: ['cfo_aggressive_window'],
    },
  ],
  'y3-q11-pe-valuation': [
    {
      id: 'y3-q11-d',
      label: 'D',
      title: {
        en: 'Issue a 20% convertible mezzanine bond to keep voting control while raising cash',
        tr: 'Oy kontrolünü koruyarak hisseye dönüştürülebilir tahvil (Mezzanine) ihraç et',
        az: 'Səs nəzarətini qoruyub səhmə çevrilən istiqrazla (Mezzanine) kapital cəlb et',
      },
      description: {
        en: 'Bridge valuation gaps without conceding an immediate 40% [[minority-stake|Minority Stake]]—carrying steep coupon costs if [[ev-ebitda-multiple|EV/EBITDA]] stalls.',
        tr: '%40 [[minority-stake|Azınlık Payı]] devretmeden nakit bul—ancak [[ev-ebitda-multiple|EV/EBITDA]] büyümezse yüksek kupon ve seyrelme riskini üstlen.',
        az: '40% [[minority-stake|Azlıq Payı]] vermədən vəsait cəlb et—lakin [[ev-ebitda-multiple|EV/EBITDA]] artmasa yüksək faiz yükünü qəbul et.',
      },
      effects: { liquidity: 18, profitability: -6, marketTrust: 6, risk: 12 },
      feedback: {
        en: 'Hakan Bey keeps board majority while securing expansion capital, though mezzanine lenders attach strict EBITDA covenants.',
        tr: 'Hakan Bey yönetim çoğunluğunu korurken büyüme nakdi sağlar; ancak mezzanine fonları sıkı FAVÖK taahhütleri (covenant) bağlar.',
        az: 'İdarə heyətində nəzarət qalır və vəsait gəlir, lakin kreditorlar sərt şərtlər qoyurlar.',
      },
      balanceSheetNote: {
        en: 'Convertible mezzanine debt delays dilution at the cost of hybrid interest burden and strict financial covenants.',
        tr: 'Dönüştürülebilir ara finansman seyrelmeyi erteler ancak karma faiz yükü ve sıkı finansal taahhütler getirir.',
        az: 'Çevrilən kredit pay itkisini təxirə salır, lakin faiz yükü və sərt şərtlər yaradır.',
      },
      termsUsed: ['minority-stake', 'ev-ebitda-multiple'],
    },
  ],
  'y3-q12-final-assembly': [
    {
      id: 'y3-q12-d',
      label: 'D',
      title: {
        en: 'Launch an aggressive share buyback & special bonus payout to dazzle headlines',
        tr: 'Manşetleri parlatmak için kredi destekli hisse geri alımı ve özel prim dağıt',
        az: 'Başlıqları bəzəmək üçün kreditlə səhm geri alışı və xüsusi bonus payla',
      },
      description: {
        en: 'Maximize short-term [[dividend-payout-ratio|Payout]] applause at the General Assembly—draining cash and weakening your [[sustainable-growth-rate|Sustainable Growth Rate]].',
        tr: 'Genel Kurul’da anlık [[dividend-payout-ratio|Temettü]] alkışı topla—ancak nakdi eritip [[sustainable-growth-rate|Sürdürülebilir Büyüme Oranını]] zayıflat.',
        az: 'Ümumi yığıncaqda qısa alqış qazan—amma nağdı azaldıb [[sustainable-growth-rate|Davamlı Artım Sürətini]] zəiflət.',
      },
      effects: { liquidity: -20, profitability: 6, marketTrust: 14, risk: 18 },
      feedback: {
        en: 'Short-term shareholders cheer the windfall payout, yet bond analysts downgrade your liquidity outlook heading into Year 4.',
        tr: 'Kısa vadeli hissedarlar dağıtımı alkışlar ancak tahvil analistleri 4. Yıl öncesi likidite görünümünüzü aşağı çeker.',
        az: 'Qısamüddətli səhmdarlar sevinir, lakin analitiklər gələn il üçün likvidlik proqnozunu endirir.',
      },
      balanceSheetNote: {
        en: 'Over-distributing cash lifts immediate market optics while eroding the equity buffer needed for future shocks.',
        tr: 'Aşırı nakit dağıtımı anlık piyasa algısını parlatır ama gelecek şoklara karşı özkaynak kalkanını inceltir.',
        az: 'Həddən artıq nağd paylama qısamüddətli imici yaxşılaşdırır, lakin gələcək şok buferini zəiflədir.',
      },
      termsUsed: ['dividend-payout-ratio', 'sustainable-growth-rate'],
    },
  ],
};
