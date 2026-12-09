import type { GlossaryTerm } from '../types/simulator';

export const MPC_GLOSSARY_TERMS: Record<string, GlossaryTerm> = {
  // ===== YEAR 1 (Q1 – Q4) =====
  'real-interest-rate': {
    id: 'real-interest-rate',
    termEn: 'Real Interest Rate',
    termTr: 'Reel Faiz Oranı',
    category: 'Macroeconomics',
    definitionEn:
      'The nominal interest rate adjusted for expected or realized inflation (approximated by the Fisher Equation: Real Rate ≈ Nominal Rate − Expected Inflation).',
    definitionTr:
      'Nominal faiz oranının beklenen veya gerçekleşen enflasyondan arındırılmış halidir (Fisher Denklemi: Reel Faiz ≈ Nominal Faiz − Beklenen Enflasyon).',
    businessMeaning: {
      en: 'When inflation is 48% and policy rates sit at 35%, the deeply negative real rate encourages borrowing and FX hoarding—making disinflation impossible until real rates turn positive.',
      tr: 'Enflasyon %48 iken politika faizinin %35’te kalması derin negatif reel faiz yaratarak borçlanmayı ve döviz talebini körükler; reel faiz pozitife dönmeden dezenflasyon sağlanamaz.',
    },
  },
  'taylor-rule': {
    id: 'taylor-rule',
    termEn: 'Taylor Rule',
    termTr: 'Taylor Kuralı',
    category: 'Macroeconomics',
    definitionEn:
      'A monetary policy guideline prescribing how much a central bank should raise or lower nominal policy rates in response to deviations of inflation from target and GDP from potential.',
    definitionTr:
      'Enflasyonun hedeften sapmasına ve üretim açığına (çıktı açığı) bağlı olarak merkez bankasının politika faizini ne ölçüde değiştirmesi gerektiğini gösteren kural tabanlı para politikası rehberidir.',
    businessMeaning: {
      en: 'Under the Taylor Principle, nominal rates must rise more than one-for-one with inflation so that real interest rates tighten enough to cool aggregate demand.',
      tr: 'Taylor İlkesine göre enflasyon 1 puan arttığında politika faizi 1 puandan fazla artırılmalıdır ki reel faiz yükselsin ve aşırı talep soğusun.',
    },
  },
  'monetary-transmission': {
    id: 'monetary-transmission',
    termEn: 'Monetary Transmission',
    termTr: 'Parasal Aktarım Mekanizması',
    category: 'Macroeconomics',
    definitionEn:
      'The channels—interest rates, bank credit, asset prices, exchange rates, and expectations—through which central bank policy rate changes affect real economic activity and inflation.',
    definitionTr:
      'Merkez bankasının politika faizi kararlarının banka kredi/mevduat faizleri, döviz kuru, varlık fiyatları ve beklentiler üzerinden reel ekonomiye ve enflasyona yansıma kanallarıdır.',
    businessMeaning: {
      en: 'If excess banking liquidity keeps deposit rates far below the central bank’s policy rate, monetary transmission is broken and rate hikes fail to cool spending.',
      tr: 'Bankacılık sistemindeki aşırı likidite nedeniyle mevduat faizleri politika faizinin altında kalıyorsa parasal aktarım kopmuş demektir ve faiz artışları talebi yavaşlatamaz.',
    },
  },
  sterilization: {
    id: 'sterilization',
    termEn: 'Sterilization',
    termTr: 'Sterilizasyon (Likidite Çekme)',
    category: 'Macroeconomics',
    definitionEn:
      'Central bank operations—such as issuing liquidity bills, reverse repos, or raising reserve requirements—used to mop up excess domestic currency created by FX reserve purchases.',
    definitionTr:
      'Merkez bankasının döviz alımları sonucu piyasaya çıkan fazla yerli para likiditesini depo ihaleleri, likidite senetleri veya zorunlu karşılıklarla geri çekmesi işlemidir.',
    businessMeaning: {
      en: 'Without sterilization, rebuilding FX reserves floods banks with cheap local currency, undermining the very rate hikes meant to fight inflation.',
      tr: 'Sterilizasyon yapılmadan döviz rezervi biriktirmek piyasayı ucuz TL likiditesine boğar ve enflasyonla mücadele için yapılan faiz artışlarını etkisizleştirir.',
    },
  },
  'reserve-requirement-ratio': {
    id: 'reserve-requirement-ratio',
    termEn: 'Reserve Requirement Ratio (RRR)',
    termTr: 'Zorunlu Karşılık Oranı (ZKO)',
    category: 'Macroeconomics',
    definitionEn:
      'The mandatory percentage of customer deposits commercial banks must hold in reserve at the central bank rather than lending out.',
    definitionTr:
      'Ticari bankaların topladıkları mevduatların kredi olarak veremeyip merkez bankasında bloke etmek zorunda oldukları yasal yüzde oranıdır.',
    businessMeaning: {
      en: 'Hiking RRRs instantly pulls excess liquidity out of commercial banks and lifts deposit rates, though it acts as an implicit tax on banking intermediation.',
      tr: 'Zorunlu karşılıkları artırmak bankacılık sistemindeki fazla likiditeyi anında çeker ve mevduat faizlerini yukarı taşır; ancak bankacılık kârlılığı üzerinde maliyet yaratır.',
    },
  },
  'open-market-operations': {
    id: 'open-market-operations',
    termEn: 'Open Market Operations',
    termTr: 'Açık Piyasa İşlemleri (APİ)',
    category: 'Macroeconomics',
    definitionEn:
      'Central bank buying or selling of government securities, liquidity bills, or repo contracts in the open market to steer short-term interbank interest rates and money supply.',
    definitionTr:
      'Merkez bankasının kısa vadeli piyasa faizlerini ve para arzını yönlendirmek amacıyla devlet tahvili, likidite senedi veya repo/ters repo işlemleri gerçekleştirmesidir.',
    businessMeaning: {
      en: 'Issuing central bank liquidity bills drains surplus TRY smoothly via market pricing, strengthening monetary transmission with less regulatory distortion.',
      tr: 'Merkez bankası likidite senetleri ihraç etmek, piyasa fiyatlaması üzerinden fazla TL’yi düzenli biçimde çekerek aktarımı güçlendirir.',
    },
  },
  'fiscal-dominance': {
    id: 'fiscal-dominance',
    termEn: 'Fiscal Dominance',
    termTr: 'Mali Baskınlık (Fiscal Dominance)',
    category: 'Macroeconomics',
    definitionEn:
      'A regime in which large government budget deficits and public debt force the central bank to keep interest rates artificially low or monetize debt, overriding its inflation mandate.',
    definitionTr:
      'Yüksek kamu bütçe açıkları ve borçlanma ihtiyacının merkez bankasını faizleri yapay olarak düşük tutmaya veya bütçeyi finanse etmeye zorladığı ve para politikasını etkisizleştirdiği rejimdir.',
    businessMeaning: {
      en: 'When pre-election fiscal spending clashes with tight monetary policy, the MPC must keep rates higher for longer to offset fiscal stimulus and defend credibility.',
      tr: 'Seçim öncesi kamu harcamaları sıkı para politikasıyla çeliştiğinde, PPK’nın güvenilirliği korumak için faizleri daha uzun süre yüksek tutması gerekir.',
    },
  },
  'crowding-out': {
    id: 'crowding-out',
    termEn: 'Crowding Out',
    termTr: 'Dışlama Etkisi (Crowding Out)',
    category: 'Macroeconomics',
    definitionEn:
      'A macroeconomic effect where heavy government borrowing drives up market interest rates and absorbs bank credit, squeezing out private-sector investment.',
    definitionTr:
      'Yüksek kamu borçlanmasının piyasa faizlerini yükselterek ve banka kredi kaynaklarını emerek özel sektör yatırımlarını dışlaması etkisidir.',
    businessMeaning: {
      en: 'Large Treasury issuance during tight monetary policy forces private manufacturers to compete with sovereign yields for scarce domestic savings.',
      tr: 'Sıkı para politikası döneminde artan Hazine borçlanması, özel sektör şirketlerinin kıt yerel tasarruflar için devlet tahvilleriyle rekabet etmesine yol açar.',
    },
  },
  'aggregate-demand': {
    id: 'aggregate-demand',
    termEn: 'Aggregate Demand',
    termTr: 'Toplam Talep',
    category: 'Macroeconomics',
    definitionEn:
      'The total demand for final goods and services in an economy at a given price level (C + I + G + NX: Consumption + Investment + Government Spending + Net Exports).',
    definitionTr:
      'Bir ekonomide belirli bir fiyat düzeyinde nihai mal ve hizmetlere yönelik toplam taleptir (Tüketim + Yatırım + Kamu Harcamaları + Net İhracat).',
    businessMeaning: {
      en: 'Overheated domestic consumption fueled by credit cards and fiscal transfers keeps inflation elevated until tighter financial conditions rebalance aggregate demand.',
      tr: 'Kredi kartları ve kamu transferleriyle ısınan yurt içi tüketim, finansal koşullar sıkılaşıp toplam talep dengelenene kadar enflasyonu yüksek tutar.',
    },
  },
  'forward-guidance': {
    id: 'forward-guidance',
    termEn: 'Forward Guidance',
    termTr: 'Sözlü Yönlendirme (Forward Guidance)',
    category: 'Macroeconomics',
    definitionEn:
      'Explicit communication by a central bank about the likely future path of policy interest rates and conditions required before easing or tightening.',
    definitionTr:
      'Merkez bankasının gelecekteki politika faizi patikasına ve gevşeme/sıkılaştırma koşullarına ilişkin piyasalara sunduğu açık ve şeffaf iletişimdir.',
    businessMeaning: {
      en: 'Credible hawkish forward guidance shifts bond yields and wage-setting behavior immediately—doing half the work of an actual rate hike.',
      tr: 'İnandırıcı bir şahin sözlü yönlendirme, tahvil faizlerini ve fiyatlama davranışlarını anında etkileyerek fiili bir faiz artışının işinin yarısını tek başına yapar.',
    },
  },
  'inflation-expectations': {
    id: 'inflation-expectations',
    termEn: 'Inflation Expectations',
    termTr: 'Enflasyon Beklentileri',
    category: 'Macroeconomics',
    definitionEn:
      'The rate of future price increases anticipated by households, businesses, labor unions, and financial markets—heavily influencing wage contracts and pricing behavior.',
    definitionTr:
      'Hanehalklarının, şirketlerin, sendikaların ve piyasaların gelecek döneme ilişkin öngördüğü fiyat artışı oranıdır; ücret ve fiyat belirleme davranışlarını doğrudan yönlendirir.',
    businessMeaning: {
      en: 'If households still expect 42% inflation, they pull forward purchases and demand 42% raises—turning expectations into self-fulfilling inflation.',
      tr: 'Hanehalkı hâlâ %42 enflasyon bekliyorsa tüketimi öne çeker ve %42 zam ister; böylece beklentiler kendi kendini gerçekleştiren enflasyona dönüşür.',
    },
  },
  anchoring: {
    id: 'anchoring',
    termEn: 'Anchoring',
    termTr: 'Beklentilerin Çıpalanması (Anchoring)',
    category: 'Macroeconomics',
    definitionEn:
      'The state in which long-term inflation expectations remain firmly aligned with the central bank’s official target despite temporary price shocks.',
    definitionTr:
      'Geçici fiyat şoklarına rağmen uzun vadeli enflasyon beklentilerinin merkez bankasının resmi hedefine sıkıca bağlı kalması durumudur.',
    businessMeaning: {
      en: 'Well-anchored expectations let a central bank look through temporary oil or food spikes without triggering a wage-price spiral.',
      tr: 'Beklentiler güçlü biçimde çıpalandığında merkez bankası geçici petrol veya gıda şoklarına aşırı sert tepki vermeden fiyat istikrarını koruyabilir.',
    },
  },
  'output-gap': {
    id: 'output-gap',
    termEn: 'Output Gap',
    termTr: 'Çıktı Açığı (Üretim Açığı)',
    category: 'Macroeconomics',
    definitionEn:
      'The percentage difference between an economy’s actual GDP and its non-inflationary potential GDP (positive when overheating, negative during recession).',
    definitionTr:
      'Ekonominin gerçekleşen GSYH’si ile enflasyon yaratmayan potansiyel GSYH’si arasındaki yüzde farktır (aşırı ısınmada pozitif, daralmada negatif).',
    businessMeaning: {
      en: 'To pull entrenched inflation down, monetary policy typically guides the output gap mildly negative without letting it spiral into a deep hard landing.',
      tr: 'Yerleşik enflasyonu düşürmek için para politikası genellikle çıktı açığını derin bir çöküşe sürüklemeden ölçülü negatif bölgede tutmayı hedefler.',
    },
  },

  // ===== YEAR 2 (Q5 – Q8) =====
  'carry-trade': {
    id: 'carry-trade',
    termEn: 'Carry Trade',
    termTr: 'Carry Trade (Faiz Arbitrajı Akımları)',
    category: 'FX & Treasury',
    definitionEn:
      'An international investment strategy borrowing in low-yielding currencies (USD, JPY, EUR) to invest in high-yielding emerging-market bonds or deposits.',
    definitionTr:
      'Düşük faizli para birimlerinden (USD, JPY, EUR) borçlanıp yüksek faizli gelişmekte olan ülke tahvil veya mevduatlarına yatırım yapılması stratejisidir.',
    businessMeaning: {
      en: 'Massive carry-trade inflows let a central bank rebuild net FX reserves rapidly, but sudden reversals ("hot money exits") can destabilize exchange rates overnight.',
      tr: 'Yoğun carry trade girişleri merkez bankasının net rezerv biriktirmesini kolaylaştırır; ancak ani sermaye çıkışları döviz kurlarında sert sarsıntı yaratabilir.',
    },
  },
  'current-account-deficit': {
    id: 'current-account-deficit',
    termEn: 'Current Account Deficit',
    termTr: 'Cari İşlemler Açığı (Cari Açık)',
    category: 'Macroeconomics',
    definitionEn:
      'A condition where a country’s total imports of goods, services, and net income outflows exceed its exports and inflows—requiring external capital financing.',
    definitionTr:
      'Bir ülkenin mal ve hizmet ithalatı ile dışarıya net gelir transferlerinin ihracat ve döviz gelirlerini aşması durumudur; dış finansman gerektirir.',
    businessMeaning: {
      en: 'Rapid real currency appreciation makes imports cheaper and exports pricier, widening the current account deficit and increasing external vulnerability.',
      tr: 'Hızlı reel kur değerlenmesi ithalatı ucuzlatıp ihracatı pahalılaştırarak cari açığı büyütür ve dış kırılganlığı artırır.',
    },
  },
  'fx-reserve-accumulation': {
    id: 'fx-reserve-accumulation',
    termEn: 'FX Reserve Accumulation',
    termTr: 'Döviz Rezervi Biriktirme',
    category: 'FX & Treasury',
    definitionEn:
      'Central bank purchases of foreign currency during periods of strong capital inflows to build external shock buffers and cover short-term foreign debt.',
    definitionTr:
      'Sermaye girişlerinin güçlü olduğu dönemlerde dış şok tamponu oluşturmak ve kısa vadeli dış borç karşılama gücünü artırmak için merkez bankasının piyasadan döviz almasıdır.',
    businessMeaning: {
      en: 'Buying USD during carry inflows strengthens balance-of-payments insurance, provided the injected domestic currency is sterilized.',
      tr: 'Sermaye girişi döneminde döviz almak ödemeler dengesi sigortasını güçlendirir; ancak piyasaya verilen yerli paranın sterilize edilmesi gerekir.',
    },
  },
  'phillips-curve': {
    id: 'phillips-curve',
    termEn: 'Phillips Curve',
    termTr: 'Phillips Eğrisi',
    category: 'Macroeconomics',
    definitionEn:
      'An economic relationship illustrating the short-run trade-off between lowering inflation and experiencing higher unemployment.',
    definitionTr:
      'Kısa vadede enflasyon oranı ile işsizlik oranı arasındaki ters yönlü ödünleşmeyi (trade-off) gösteren temel makroekonomik ilişkidir.',
    businessMeaning: {
      en: 'When credibility is high, the sacrifice ratio shrinks—meaning disinflation requires less unemployment than when expectations remain unanchored.',
      tr: 'Merkez bankası güvenilirliği yüksek olduğunda fedakârlık oranı küçülür; yani enflasyonu düşürmek için daha az işsizlik artışı yeterli olur.',
    },
  },
  'npl': {
    id: 'npl',
    termEn: 'Non-Performing Loans (NPL)',
    termTr: 'Takipteki Krediler (NPL)',
    category: 'Risk & Credit',
    definitionEn:
      'Bank loans on which borrowers are more than 90 days past due on scheduled interest or principal repayments.',
    definitionTr:
      'Borçluların anapara veya faiz ödemelerini 90 günden fazla geciktirdiği sorunlu banka kredileridir.',
    businessMeaning: {
      en: 'Spiking SME NPLs during prolonged high rates force banks to raise loan-loss provisions and cut new lending, deepening economic contraction.',
      tr: 'Uzun süren yüksek faiz döneminde KOBİ takipteki kredilerinin sıçraması bankaları karşılık ayırmaya ve yeni kredi vermeyi kesmeye iter.',
    },
  },
  'credit-crunch': {
    id: 'credit-crunch',
    termEn: 'Credit Crunch',
    termTr: 'Kredi Daralması (Credit Crunch)',
    category: 'Macroeconomics',
    definitionEn:
      'A sudden, severe reduction in the availability of commercial loans regardless of interest rates, as banks hoard liquidity and tighten underwriting standards.',
    definitionTr:
      'Faiz oranından bağımsız olarak bankaların likidite tutma eğilimi ve risk iştahı düşüşü nedeniyle kredi arzını aniden ve sert biçimde kısmasıdır.',
    businessMeaning: {
      en: 'A full credit crunch can tip a controlled disinflationary slowdown into an abrupt hard landing and mass SME insolvencies.',
      tr: 'Şiddetli bir kredi daralması, kontrollü dezenflasyon yavaşlamasını ani bir sert inişe ve yaygın şirket iflaslarına dönüştürebilir.',
    },
  },
  'dual-exchange-rate': {
    id: 'dual-exchange-rate',
    termEn: 'Dual Exchange Rate',
    termTr: 'Çift Kur (Paralel Piyasa Kuru)',
    category: 'FX & Treasury',
    definitionEn:
      'A distortion where an official managed exchange rate diverges significantly from the free/parallel street or bazaar market rate due to FX controls.',
    definitionTr:
      'Döviz kısıtlamaları ve müdahaleler nedeniyle resmi kur ile serbest/kapalıçarşı piyasa kuru arasında belirgin makas oluşması durumudur.',
    businessMeaning: {
      en: 'Widening dual exchange rates encourage under-invoicing of exports, drain official reserves, and erode central bank credibility rapidly.',
      tr: 'Çift kur makasının açılması ihracat gelirlerinin resmi sisteme girişini azaltır, rezervleri eritir ve merkez bankası güvenini hızla yıpratır.',
    },
  },
  'net-international-reserves': {
    id: 'net-international-reserves',
    termEn: 'Net International Reserves',
    termTr: 'Net Uluslararası Rezervler',
    category: 'FX & Treasury',
    definitionEn:
      'A central bank’s gross foreign exchange and gold holdings minus short-term FX liabilities (including commercial bank FX deposits and bilateral swap borrowings).',
    definitionTr:
      'Merkez bankasının brüt döviz ve altın varlıklarından, bankaların zorunlu karşılıkları ve swap borçları dahil kısa vadeli döviz yükümlülüklerinin düşülmesiyle kalan net rezervdir.',
    businessMeaning: {
      en: 'Global investors look past headline gross reserves straight at net reserves excluding swaps to gauge true crisis-defense firepower.',
      tr: 'Küresel yatırımcılar manşet brüt rezervden ziyade swap hariç net rezervlere bakarak ülkenin gerçek kriz savunma gücünü ölçer.',
    },
  },
  'balance-of-payments': {
    id: 'balance-of-payments',
    termEn: 'Balance of Payments',
    termTr: 'Ödemeler Dengesi',
    category: 'Macroeconomics',
    definitionEn:
      'The comprehensive accounting statement recording all economic transactions—trade (current account) and investment flows (capital/financial account)—between a country and the rest of the world.',
    definitionTr:
      'Bir ülkenin belirli bir dönemde dış dünya ile gerçekleştirdiği tüm ticari (cari hesap) ve finansal sermaye hareketlerini kaydeden makroekonomik hesap tablosudur.',
    businessMeaning: {
      en: 'When foreign inflows stop financing a current account deficit, the gap must be closed via FX reserve drawdown or sharp currency depreciation.',
      tr: 'Yabancı sermaye girişleri cari açığı finanse etmeyi bıraktığında açık ya rezerv erimesiyle ya da sert kur düzeltmesiyle kapanmak zorundadır.',
    },
  },
  'cost-push-inflation': {
    id: 'cost-push-inflation',
    termEn: 'Cost-Push Inflation',
    termTr: 'Maliyet Enflasyonu',
    category: 'Macroeconomics',
    definitionEn:
      'Inflation driven by rising production input costs—such as oil spikes, electricity hikes, or currency depreciation—rather than excess consumer demand.',
    definitionTr:
      'Aşırı tüketim talebinden ziyade petrol, enerji, hammadde veya döviz kuru kaynaklı üretim maliyetlerindeki artışların fiyatlara yansımasıyla oluşan enflasyondur.',
    businessMeaning: {
      en: 'Cost-push shocks create the classic MPC dilemma: hiking rates cools inflation expectations but compounds the growth slowdown caused by higher energy bills.',
      tr: 'Maliyet şokları PPK için en zor ikilemi yaratır: faiz artırmak beklentileri korur ancak artan enerji maliyetlerinin yarattığı büyüme kaybını derinleştirir.',
    },
  },
  'second-round-effects': {
    id: 'second-round-effects',
    termEn: 'Second-Round Effects',
    termTr: 'İkinci Tur Etkiler',
    category: 'Macroeconomics',
    definitionEn:
      'Indirect, persistent inflation triggered when an initial energy or food shock leads workers to demand higher wages and firms to raise prices across unrelated sectors.',
    definitionTr:
      'Başlangıçtaki bir enerji veya gıda fiyat şokunun ücret artışlarına ve tüm sektörlerde genel fiyat zamlarına yayılmasıyla oluşan kalıcı enflasyon dalgasıdır.',
    businessMeaning: {
      en: 'Central banks can look through one-off first-round oil jumps, but must tighten decisively the moment second-round effects spill into core prices.',
      tr: 'Merkez bankaları tek seferlik ilk tur petrol artışlarını tolere edebilir; ancak etki çekirdek fiyatlara ve ücretlere yayıldığı anda sıkılaşmak zorundadır.',
    },
  },
  'core-vs-headline-inflation': {
    id: 'core-vs-headline-inflation',
    termEn: 'Core vs. Headline Inflation',
    termTr: 'Çekirdek ve Manşet Enflasyon',
    category: 'Macroeconomics',
    definitionEn:
      'Headline CPI tracks the full consumer basket, while Core CPI strips out volatile food and energy prices to measure underlying domestic inflation trend.',
    definitionTr:
      'Manşet TÜFE tüm tüketici sepetini ölçerken, Çekirdek TÜFE oynak gıda ve enerji kalemlerini dışarıda bırakarak enflasyonun ana eğilimini gösterir.',
    businessMeaning: {
      en: 'Focusing policy on core inflation prevents overreacting to weather-driven food swings while catching persistent demand-driven price pressure.',
      tr: 'Politikada çekirdek enflasyonu izlemek, mevsimsel gıda dalgalanmalarına aşırı tepki vermeyi önlerken kalıcı talep baskısını yakalamayı sağlar.',
    },
  },
  'duration-risk': {
    id: 'duration-risk',
    termEn: 'Duration Risk',
    termTr: 'Vade (Durasyon) Riski',
    category: 'Risk & Credit',
    definitionEn:
      'The sensitivity of fixed-rate bond prices to changes in interest rates—longer-maturity bonds suffer larger mark-to-market losses when yields rise.',
    definitionTr:
      'Sabit faizli tahvil fiyatlarının faiz değişimlerine olan duyarlılığıdır; faizler yükseldiğinde uzun vadeli tahvillerde yüksek piyasa değerleme zararı oluşur.',
    businessMeaning: {
      en: 'Rapid rate hikes expose banks loaded with low-coupon long-term government bonds, requiring targeted liquidity backstops to avoid bank runs.',
      tr: 'Hızlı faiz artışları düşük kuponlu uzun vadeli devlet tahvili taşıyan bankalarda değerleme zararı yaratır ve hedefli likidite desteği gerektirebilir.',
    },
  },
  'lender-of-last-resort': {
    id: 'lender-of-last-resort',
    termEn: 'Lender of Last Resort',
    termTr: 'Son Başvuru Merci (Lender of Last Resort)',
    category: 'Macroeconomics',
    definitionEn:
      'The central bank’s crisis role of providing emergency collateralized liquidity to solvent-but-illiquid banks to prevent systemic financial contagion.',
    definitionTr:
      'Sistemik finansal krizi önlemek amacıyla ödeme gücü olan ancak geçici likidite sıkışıklığına düşen bankalara merkez bankasının teminat karşılığı acil likidite sağlaması görevidir.',
    businessMeaning: {
      en: 'Following Bagehot’s dictum—lend freely against good collateral at a penalty rate—stabilizes banks without abandoning your inflation fight.',
      tr: 'Bagehot ilkesine uygun biçimde sağlam teminat karşılığı yüksek faizle likidite sağlamak, enflasyonla mücadeleyi bozmadan bankacılık sistemini istikrara kavuşturur.',
    },
  },
  'moral-hazard': {
    id: 'moral-hazard',
    termEn: 'Moral Hazard',
    termTr: 'Ahlaki Tehlike (Moral Hazard)',
    category: 'Risk & Credit',
    definitionEn:
      'The incentive for banks or institutions to take excessive risk when they expect the central bank or government to absorb their losses through unconditional bailouts.',
    definitionTr:
      'Banka veya kurumların zararlarının merkez bankası ya da devlet tarafından koşulsuz üstlenileceğini bilmeleri nedeniyle aşırı risk alma eğilimine girmesidir.',
    businessMeaning: {
      en: 'Direct unconditional bank bailouts erode market discipline and policy credibility; collateralized repo windows solve liquidity stress with far less moral hazard.',
      tr: 'Koşulsuz banka kurtarmaları piyasa disiplinini ve güvenilirliği yıpratır; teminatlı repo pencereleri çok daha düşük ahlaki tehlikeyle likidite stresini çözer.',
    },
  },
  'reserve-adequacy': {
    id: 'reserve-adequacy',
    termEn: 'Reserve Adequacy (ARA)',
    termTr: 'Rezerv Yeterliliği (IMF ARA Metriği)',
    category: 'Macroeconomics',
    definitionEn:
      'IMF benchmarks measuring whether a country’s FX reserves adequately cover short-term external debt, imports, broad money (M2), and portfolio liabilities.',
    definitionTr:
      'Bir ülkenin döviz rezervlerinin kısa vadeli dış borçları, ithalatı, geniş para arzını ve portföy çıkış riskini karşılama düzeyini ölçen IMF yeterlilik ölçütüdür.',
    businessMeaning: {
      en: 'Reaching 100%+ on the IMF ARA metric is a major catalyst for sovereign credit rating upgrades and lower country CDS spreads.',
      tr: 'IMF ARA metriğinde %100 ve üzerine çıkmak ülke kredi notu artışları ve CDS primlerinin düşüşü için temel katalizördür.',
    },
  },
  'central-bank-independence': {
    id: 'central-bank-independence',
    termEn: 'Central Bank Independence',
    termTr: 'Merkez Bankası Bağımsızlığı',
    category: 'Macroeconomics',
    definitionEn:
      'Institutional autonomy allowing monetary policymakers to set interest rates and liquidity instruments free from short-term political or electoral pressure.',
    definitionTr:
      'Para politikası kurullarının faiz ve likidite araçlarını kısa vadeli siyasi veya seçim baskısından bağımsız olarak fiyat istikrarı hedefiyle yönetebilme özerkliğidir.',
    businessMeaning: {
      en: 'Empirical macro research shows independent central banks achieve lower inflation at lower unemployment cost because markets believe their commitments.',
      tr: 'Ampirik iktisat literatürü, bağımsız merkez bankalarının sözleri piyasa tarafından inandırıcı bulunduğu için daha düşük işsizlik bedeliyle fiyat istikrarına ulaştığını gösterir.',
    },
  },
  'sovereign-spread': {
    id: 'sovereign-spread',
    termEn: 'Sovereign Spread',
    termTr: 'Ülke Tahvil Risk Primi (Sovereign Spread)',
    category: 'FX & Treasury',
    definitionEn:
      'The extra yield investors demand on a country’s foreign-currency sovereign bonds over risk-free US Treasuries.',
    definitionTr:
      'Yatırımcıların bir ülkenin döviz cinsi devlet tahvilleri için risksiz ABD Hazine tahvillerinin üzerinde talep ettiği ek getiri farkıdır.',
    businessMeaning: {
      en: 'Credible rules-based policy compresses sovereign spreads, lowering external borrowing costs across the entire economy.',
      tr: 'İnandırıcı ve kural tabanlı para politikası ülke risk primini daraltarak tüm ekonominin dış borçlanma maliyetini aşağı çeker.',
    },
  },

  // ===== YEAR 3 (Q9 – Q12) =====
  'price-stickiness': {
    id: 'price-stickiness',
    termEn: 'Price Stickiness',
    termTr: 'Fiyat Katılığı (Yapışkan Fiyatlar)',
    category: 'Macroeconomics',
    definitionEn:
      'The tendency of certain prices—especially services like rent, education, and healthcare—to adjust slowly downward even after aggregate demand cools.',
    definitionTr:
      'Başta kira, eğitim ve sağlık gibi hizmet sektörlerinde olmak üzere fiyatların talep soğuduktan sonra bile aşağı yönlü çok yavaş uyum sağlaması durumudur.',
    businessMeaning: {
      en: 'Services price stickiness is why the "last mile" of disinflation from 20% to single digits is the hardest test of MPC patience.',
      tr: 'Hizmet fiyatlarındaki katılık, enflasyonu %20’den tek haneye indirmenin ("son mil") PPK sabrı açısından en zor aşama olmasının temel nedenidir.',
    },
  },
  'backward-indexation': {
    id: 'backward-indexation',
    termEn: 'Backward Indexation',
    termTr: 'Geçmişe Dönük Endeksleme',
    category: 'Macroeconomics',
    definitionEn:
      'The practice of setting current-year rents, tuition, and wage contracts based on last year’s realized inflation rather than forward inflation targets.',
    definitionTr:
      'Kira, okul ücretleri ve maaş kontratlarının geleceğe dönük enflasyon hedefleri yerine bir önceki yılın gerçekleşen enflasyonuna göre artırılması alışkanlığıdır.',
    businessMeaning: {
      en: 'Backward indexation embeds mechanical inflation inertia into services, forcing the MPC to keep real rates positive until forward-looking pricing returns.',
      tr: 'Geçmişe dönük endeksleme hizmet fiyatlarına mekanik atalet yükler; ileriye dönük fiyatlama yerleşene kadar reel faizin pozitif tutulmasını gerektirir.',
    },
  },
  'services-disinflation': {
    id: 'services-disinflation',
    termEn: 'Services Disinflation',
    termTr: 'Hizmet Enflasyonunda Yavaşlama',
    category: 'Macroeconomics',
    definitionEn:
      'A sustained deceleration in non-tradable service-sector inflation—the decisive confirmation that domestic wage-price momentum has cooled.',
    definitionTr:
      'Dış ticarete konu olmayan hizmet sektöründeki fiyat artış hızının kalıcı biçimde yavaşlamasıdır; yurt içi fiyatlama ataletinin kırıldığının en net kanıtıdır.',
    businessMeaning: {
      en: 'Cutting policy rates before services disinflation is confirmed risks reigniting headline inflation and forcing painful stop-go rate hikes later.',
      tr: 'Hizmet enflasyonunda belirgin yavaşlama görülmeden faiz indirmek, manşet enflasyonu yeniden alevlendirip ileride daha sert faiz artışlarına mecbur bırakabilir.',
    },
  },
  'interest-rate-differential': {
    id: 'interest-rate-differential',
    termEn: 'Interest Rate Differential',
    termTr: 'Faiz Farkı (Interest Rate Differential)',
    category: 'FX & Treasury',
    definitionEn:
      'The spread between a domestic central bank’s policy rate and major reserve-currency benchmarks like the US Federal Reserve or ECB rate.',
    definitionTr:
      'Yurt içi merkez bankası politika faizi ile Fed veya ECB gibi küresel rezerv para merkez bankalarının faiz oranları arasındaki farktır.',
    businessMeaning: {
      en: 'When the Fed and ECB cut rates, emerging-market central banks gain room to ease gradually without triggering capital outflows—provided the differential stays attractive.',
      tr: 'Fed ve ECB faiz indirdiğinde gelişmekte olan ülke merkez bankaları, faiz farkını cazip tutmak şartıyla sermaye çıkışı tetiklemeden kademeli indirim alanı kazanır.',
    },
  },
  'global-liquidity-cycle': {
    id: 'global-liquidity-cycle',
    termEn: 'Global Liquidity Cycle',
    termTr: 'Küresel Likidite Döngüsü',
    category: 'Macroeconomics',
    definitionEn:
      'The ebb and flow of international credit and risk appetite driven primarily by US Federal Reserve policy, US Dollar strength, and global financial conditions.',
    definitionTr:
      'Başta ABD Merkez Bankası (Fed) politikaları, doların küresel değeri ve risk iştahı tarafından yönlendirilen uluslararası sermaye bolluğu ve daralması döngüsüdür.',
    businessMeaning: {
      en: 'Synchronizing domestic disinflation with an easing global liquidity cycle acts as a powerful tailwind for FX reserves and sovereign spreads.',
      tr: 'Yurt içi dezenflasyonun küresel likidite gevşemesiyle örtüşmesi döviz rezervleri ve ülke risk primi için güçlü bir rüzgâr sağlar.',
    },
  },
  'capital-flight': {
    id: 'capital-flight',
    termEn: 'Capital Flight',
    termTr: 'Sermaye Kaçışı (Sermaye Çıkışı)',
    category: 'Macroeconomics',
    definitionEn:
      'A rapid outflow of domestic and foreign financial assets out of a country triggered by eroding policy credibility, negative real yields, or macro instability.',
    definitionTr:
      'Para politikası güvenilirliğinin zedelenmesi, negatif reel getiri veya makro istikrarsızlık nedeniyle yerli ve yabancı finansal varlıkların hızla yurt dışına çıkmasıdır.',
    businessMeaning: {
      en: 'Cutting rates too aggressively ahead of global benchmarks destroys the interest rate differential and can spark rapid capital flight.',
      tr: 'Küresel göstergelerden kopuk biçimde aşırı hızlı faiz indirmek faiz farkını eriterek ani sermaye çıkışını tetikleyebilir.',
    },
  },
  'neutral-rate': {
    id: 'neutral-rate',
    termEn: 'Neutral Rate (r*)',
    termTr: 'Doğal / Nötr Faiz Oranı (r*)',
    category: 'Macroeconomics',
    definitionEn:
      'The theoretical real short-term interest rate that neither stimulates nor restricts economic growth when the economy is at full employment and target inflation.',
    definitionTr:
      'Ekonomi tam istihdam ve hedef enflasyondayken büyümeyi ne aşırı uyaran ne de daraltan teorik reel kısa vadeli faiz oranıdır.',
    businessMeaning: {
      en: 'Policy rates above r* are restrictive (disinflationary), while rates below r* are stimulative; defending r* prevents premature overheating.',
      tr: 'r* üzerindeki reel faiz sıkılaştırıcı, altındaki faiz ise genişleticidir; nötr faiz disiplinini korumak erken ısınmayı önler.',
    },
  },
  'total-factor-productivity': {
    id: 'total-factor-productivity',
    termEn: 'Total Factor Productivity',
    termTr: 'Toplam Faktör Verimliliği (TFP)',
    category: 'Macroeconomics',
    definitionEn:
      'The portion of economic output growth driven by innovation, technology, institutional quality, and efficiency rather than simply adding more labor or capital.',
    definitionTr:
      'Ekonomik büyümenin yalnızca daha fazla sermaye veya emek eklemekten değil; teknoloji, inovasyon ve kurumsal verimlilik artışından kaynaklanan bölümüdür.',
    businessMeaning: {
      en: 'Monetary policy stabilizes prices in the short run, but sustainable non-inflationary growth requires higher Total Factor Productivity via supply-side reforms.',
      tr: 'Para politikası kısa vadede fiyat istikrarını sağlar; ancak enflasyon yaratmayan kalıcı refah artışı Toplam Faktör Verimliliğini yükselten arz yönlü reformlara bağlıdır.',
    },
  },
  'supply-side-reform': {
    id: 'supply-side-reform',
    termEn: 'Supply-Side Reform',
    termTr: 'Arz Yönlü Yapısal Reformlar',
    category: 'Macroeconomics',
    definitionEn:
      'Structural policies—such as energy transition, competition law, education, tax simplification, and logistics modernization—that expand an economy’s productive capacity.',
    definitionTr:
      'Ekonominin üretim kapasitesini ve verimliliğini kalıcı olarak artıran enerji, rekabet, eğitim, vergi ve lojistik odaklı yapısal reformlardır.',
    businessMeaning: {
      en: 'Central banks cannot solve structural bottlenecks with interest rates alone; calling openly for fiscal and supply-side reforms clarifies the boundaries of monetary policy.',
      tr: 'Merkez bankaları yapısal darboğazları tek başına faizle çözemez; yapısal reform çağrısı para politikasının sınırlarını netleştirir.',
    },
  },
  'price-stability-mandate': {
    id: 'price-stability-mandate',
    termEn: 'Price Stability Mandate',
    termTr: 'Fiyat İstikrarı Temel Görevi',
    category: 'Macroeconomics',
    definitionEn:
      'A statutory single-focus legal charter establishing low, stable, predictable inflation as the central bank’s overriding primary objective.',
    definitionTr:
      'Merkez bankasının nihai ve öncelikli yasal hedefini düşük, istikrarlı ve öngörülebilir enflasyon (fiyat istikrarı) olarak tanımlayan tek odaklı yetki çerçevesidir.',
    businessMeaning: {
      en: 'Clear single mandates avoid conflicting policy signals in high-inflation emerging markets where anchoring expectations is paramount.',
      tr: 'Yüksek enflasyon geçmişi olan gelişmekte olan ekonomilerde tek odaklı fiyat istikrarı görevi çelişkili sinyalleri önler ve güvenilirliği pekiştirir.',
    },
  },
  'inflation-targeting-regime': {
    id: 'inflation-targeting-regime',
    termEn: 'Inflation Targeting Regime',
    termTr: 'Enflasyon Hedeflemesi Rejimi',
    category: 'Macroeconomics',
    definitionEn:
      'A monetary framework anchored by an explicit numerical inflation target, transparent forecasting, policy-rate accountability, and floating exchange rates.',
    definitionTr:
      'Açık sayısal enflasyon hedefi, şeffaf tahmin raporları, politika faizi hesap verebilirliği ve dalgalı kur esasına dayanan modern para politikası çerçevesidir.',
    businessMeaning: {
      en: 'Institutionalizing transparent inflation targeting lowers long-term risk premiums and supports durable real investment.',
      tr: 'Şeffaf enflasyon hedeflemesinin kurumsallaşması uzun vadeli risk primini düşürür ve kalıcı reel yatırımları destekler.',
    },
  },
  'macroeconomic-equilibrium': {
    id: 'macroeconomic-equilibrium',
    termEn: 'Macroeconomic Equilibrium',
    termTr: 'Makroekonomik Denge',
    category: 'Macroeconomics',
    definitionEn:
      'A balanced economic state where aggregate demand matches potential supply, inflation sits near target, external accounts are sustainable, and employment is stable.',
    definitionTr:
      'Toplam talebin potansiyel üretimle uyumlu olduğu, enflasyonun hedefe yakınsadığı, dış dengenin sürdürülebilir ve istihdamın istikrarlı olduğu denge durumudur.',
    businessMeaning: {
      en: 'Achieving equilibrium across prices, growth, and external reserves is the ultimate legacy of a successful 3-year MPC tenure.',
      tr: 'Fiyatlar, büyüme ve dış rezervler arasında kalıcı denge kurmak başarılı bir 3 yıllık PPK döneminin nihai mirasıdır.',
    },
  },

  // ===== SCENARIO 2 DYNAMIC EVENT POOL TERMS (8 CARDS) =====
  'speculative-attack': {
    id: 'speculative-attack',
    termEn: 'Speculative Attack',
    termTr: 'Spekülatif Kur Saldırısı',
    category: 'FX & Treasury',
    definitionEn:
      'A coordinated wave of aggressive currency short-selling by domestic and offshore traders betting that a central bank lacks the reserves to defend its exchange rate.',
    definitionTr:
      'Merkez bankasının kuru savunacak yeterli rezerve sahip olmadığı beklentisiyle yurt içi ve dışı yatırımcıların yerel para birimine karşı yoğun açığa satış yapmasıdır.',
    businessMeaning: {
      en: 'Low net reserves (<30) invite speculative attacks; decisive orthodox rate defense restores stability far better than burning the last dollars in the vault.',
      tr: 'Düşük net rezervler (<30) spekülatif saldırıları davet eder; kasadaki son dolarları yakmak yerine kararlı faiz savunması istikrarı çok daha kalıcı sağlar.',
    },
  },
  'offshore-swap-market': {
    id: 'offshore-swap-market',
    termEn: 'Offshore Swap Market',
    termTr: 'Yurt Dışı (Offshore) Swap Piyasası',
    category: 'FX & Treasury',
    definitionEn:
      'International interbank FX swap venues (such as London) where foreign investors borrow or lend domestic currency to hedge bonds or take directional FX positions.',
    definitionTr:
      'Yabancı yatırımcıların tahvil pozisyonlarını hedge etmek veya kur pozisyonu almak amacıyla yerel para birimini ödünç alıp verdikleri Londra gibi uluslararası swap piyasalarıdır.',
    businessMeaning: {
      en: 'Cutting off offshore swap liquidity squeezes short-sellers briefly, but freezes foreign bond inflows and harms long-term market investability.',
      tr: 'Offshore swap likiditesini kesmek kısa vadede açığa satıcıları sıkıştırır; ancak yabancı tahvil girişlerini dondurup piyasa yatırım yapılabilirliğini zedeler.',
    },
  },
  'currency-defense': {
    id: 'currency-defense',
    termEn: 'Currency Defense',
    termTr: 'Kur Savunması',
    category: 'FX & Treasury',
    definitionEn:
      'Central bank actions—direct FX sales, emergency policy rate hikes, or liquidity tightening—deployed to halt disorderly exchange rate depreciation.',
    definitionTr:
      'Düzensiz ve aşırı kur değer kaybını durdurmak için merkez bankasının doğrudan döviz satışı, acil faiz artışı veya likidite sıkılaştırması araçlarını devreye almasıdır.',
    businessMeaning: {
      en: 'Interest-rate defense addresses the root yield incentive, whereas pure reserve-burning FX intervention fails if real interest rates stay negative.',
      tr: 'Faiz odaklı savunma temel getiri teşvikini düzeltirken, negatif reel faiz altında yalnızca rezerv yakarak kur savunması yapmak sürdürülebilir değildir.',
    },
  },
  stagflation: {
    id: 'stagflation',
    termEn: 'Stagflation',
    termTr: 'Stagflasyon (Durgunluk İçinde Enflasyon)',
    category: 'Macroeconomics',
    definitionEn:
      'A painful macroeconomic condition combining stagnant economic growth and rising unemployment with persistently high inflation.',
    definitionTr:
      'Ekonomik durgunluk ve artan işsizlik ile yüksek enflasyonun aynı anda yaşandığı en zorlu makroekonomik tablodur.',
    businessMeaning: {
      en: 'Stagflation traps policymakers between a rock and a hard place: easing fuels inflation, while tightening worsens unemployment.',
      tr: 'Stagflasyon politika yapıcıları zorlu bir kıskaca alır: gevşeme enflasyonu körükler, sıkılaşma ise işsizliği ağırlaştırır.',
    },
  },
  'misery-index': {
    id: 'misery-index',
    termEn: 'Misery Index',
    termTr: 'Sefalet Endeksi (Misery Index)',
    category: 'Macroeconomics',
    definitionEn:
      'An economic indicator calculated simply as the sum of the headline inflation rate and the unemployment rate, gauging everyday economic distress.',
    definitionTr:
      'Manşet enflasyon oranı ile işsizlik oranının toplamından oluşan ve toplumun günlük ekonomik refah baskısını ölçen göstergedir.',
    businessMeaning: {
      en: 'When both inflation and unemployment climb simultaneously, the rising Misery Index fuels intense public and political backlash against tight policy.',
      tr: 'Hem enflasyon hem işsizlik aynı anda yükseldiğinde artan Sefalet Endeksi sıkı para politikasına yönelik toplumsal ve siyasi baskıyı büyütür.',
    },
  },
  'social-cohesion': {
    id: 'social-cohesion',
    termEn: 'Social Cohesion',
    termTr: 'Toplumsal Uyum ve İstikrar',
    category: 'Macroeconomics',
    definitionEn:
      'The degree of public trust and institutional consensus supporting multi-year economic stabilization programs during painful adjustment phases.',
    definitionTr:
      'Zorlu ekonomik istikrar programları sırasında toplumun kurumlara duyduğu güven ve programın sürdürülebilirliğini destekleyen toplumsal mutabakat düzeyidir.',
    businessMeaning: {
      en: 'Clear communication explaining why temporary pain restores real purchasing power helps preserve public consent for disinflation.',
      tr: 'Geçici sıkılaşmanın kalıcı alım gücünü nasıl geri kazandıracağını şeffaf biçimde anlatmak dezenflasyon programına toplumsal desteği korur.',
    },
  },
  dollarization: {
    id: 'dollarization',
    termEn: 'Dollarization',
    termTr: 'Dolarizasyon (Para İkamesi)',
    category: 'Macroeconomics',
    definitionEn:
      'The widespread shift by households and firms away from domestic currency toward foreign hard currencies (USD/EUR) or gold as a store of value and pricing unit.',
    definitionTr:
      'Hanehalkı ve şirketlerin değer saklama ve fiyatlama aracı olarak yerli para yerine döviz (USD/EUR) veya altına yönelmesidir.',
    businessMeaning: {
      en: 'High dollarization shrinks the domestic monetary base, making central bank policy rates less effective until positive real yields restore trust in local currency.',
      tr: 'Yüksek dolarizasyon yerli para tabanını daraltır; pozitif reel getiriyle yerli paraya güven tesis edilmeden para politikasının gücü zayıflar.',
    },
  },
  'velocity-of-money': {
    id: 'velocity-of-money',
    termEn: 'Velocity of Money',
    termTr: 'Paranın Dolaşım Hızı',
    category: 'Macroeconomics',
    definitionEn:
      'The frequency at which one unit of domestic currency is spent to purchase goods and services within a given period (GDP / Money Supply).',
    definitionTr:
      'Bir birim yerli paranın belirli bir dönemde mal ve hizmet alımında kaç kez el değiştirdiğini gösteren hızdır (GSYH / Para Arzı).',
    businessMeaning: {
      en: 'When inflation spirals, nobody wants to hold cash—velocity accelerates rapidly, multiplying price pressures even without new money printing.',
      tr: 'Enflasyon sarmalında kimse nakit tutmak istemez; paranın dolaşım hızı sıçrar ve yeni para basılmasa bile fiyat artışlarını katlar.',
    },
  },
  'currency-substitution': {
    id: 'currency-substitution',
    termEn: 'Currency Substitution',
    termTr: 'Para İkamesi (Currency Substitution)',
    category: 'Macroeconomics',
    definitionEn:
      'The replacement of domestic money by foreign currency in everyday transactions, retail pricing, and commercial contracts.',
    definitionTr:
      'Günlük ticari işlemlerde, perakende fiyatlamalarda ve sözleşmelerde yerli para biriminin yerini yabancı paranın almasıdır.',
    businessMeaning: {
      en: 'Once retailers begin repricing weekly in USD/EUR, halting currency substitution requires decisive positive real interest rates rather than administrative bans alone.',
      tr: 'Perakendeciler haftalık döviz fiyatlamasına geçtiğinde para ikamesini durdurmak için idari yasaklardan ziyade kararlı pozitif reel faiz şarttır.',
    },
  },
  'concessional-financing': {
    id: 'concessional-financing',
    termEn: 'Concessional Financing',
    termTr: 'İmtiyazlı (Düşük Faizli) Uluslararası Finansman',
    category: 'Corporate Finance',
    definitionEn:
      'Long-maturity loans extended by multilateral institutions (World Bank, EBRD, IMF) at below-market interest rates to support stabilization and green/infrastructure investment.',
    definitionTr:
      'Dünya Bankası, EBRD veya IMF gibi çok taraflı kuruluşların istikrar ve kalkınma yatırımlarını desteklemek için piyasa altı faiz ve uzun vadeyle sunduğu kredilerdir.',
    businessMeaning: {
      en: 'High policy credibility unlocks billions in cheap multilateral inflows, strengthening FX reserves and lowering sovereign borrowing costs.',
      tr: 'Yüksek politika güvenilirliği milyarlarca dolarlık uygun maliyetli çok taraflı finansmanı açarak döviz rezervlerini güçlendirir.',
    },
  },
  'structural-adjustment': {
    id: 'structural-adjustment',
    termEn: 'Structural Adjustment',
    termTr: 'Yapısal Uyum Programı',
    category: 'Macroeconomics',
    definitionEn:
      'Coordinated fiscal discipline, monetary orthodoxy, and market-efficiency reforms designed to restore durable macroeconomic balance and external creditworthiness.',
    definitionTr:
      'Kalıcı makroekonomik denge ve dış kredi itibarını tesis etmek üzere mali disiplin, ortodoks para politikası ve yapısal reformların eşgüdümlü uygulanmasıdır.',
    businessMeaning: {
      en: 'Multilateral technical endorsements act as a credibility stamp for global bond funds, accelerating long-term capital inflows.',
      tr: 'Uluslararası kuruluşların teknik onayı küresel tahvil fonları için güvenilirlik mührü işlevi görerek uzun vadeli sermaye girişini hızlandırır.',
    },
  },
  'capital-account': {
    id: 'capital-account',
    termEn: 'Capital Account',
    termTr: 'Sermaye ve Finans Hesabı',
    category: 'Macroeconomics',
    definitionEn:
      'The component of the Balance of Payments tracking cross-border foreign direct investment (FDI), portfolio equity/bond flows, and international borrowing.',
    definitionTr:
      'Ödemeler dengesinin doğrudan yabancı yatırımlar (FDI), portföy (hisse/tahvil) akımları ve dış borçlanma hareketlerini izleyen bölümüdür.',
    businessMeaning: {
      en: 'Long-term FDI and multilateral flows strengthen the capital account far more sustainably than short-term speculative hot money.',
      tr: 'Uzun vadeli doğrudan yatırımlar ve çok taraflı krediler sermaye hesabını kısa vadeli sıcak paraya kıyasla çok daha sağlıklı güçlendirir.',
    },
  },
  'terms-of-trade': {
    id: 'terms-of-trade',
    termEn: 'Terms of Trade',
    termTr: 'Dış Ticaret Haddi',
    category: 'Macroeconomics',
    definitionEn:
      'The ratio of a country’s export price index to its import price index—measuring how many imports a unit of exports can buy.',
    definitionTr:
      'Bir ülkenin ihracat fiyat endeksinin ithalat fiyat endeksine oranıdır; bir birim ihracatla ne kadar ithalat yapılabildiğini ölçer.',
    businessMeaning: {
      en: 'An export boom in high-value industrial sectors improves terms of trade, narrowing the trade deficit and boosting organic FX reserves.',
      tr: 'Yüksek katma değerli sanayi sektörlerindeki ihracat patlaması dış ticaret haddini iyileştirir, dış açığı daraltır ve organik döviz rezervi yaratır.',
    },
  },
  'trade-balance': {
    id: 'trade-balance',
    termEn: 'Trade Balance',
    termTr: 'Dış Ticaret Dengesi',
    category: 'Macroeconomics',
    definitionEn:
      'The difference between the monetary value of a nation’s merchandise exports and imports over a given period.',
    definitionTr:
      'Bir ülkenin belirli bir dönemdeki mal ihracatı ile mal ithalatı arasındaki parasal farktır.',
    businessMeaning: {
      en: 'An improving trade balance supplies non-debt hard currency to the economy, giving the MPC valuable room to rebuild reserves.',
      tr: 'İyileşen dış ticaret dengesi ekonomiye borç yaratmayan döviz girişi sağlar ve PPK’ya rezerv biriktirme alanı açar.',
    },
  },
  'export-led-growth': {
    id: 'export-led-growth',
    termEn: 'Export-Led Growth',
    termTr: 'İhracata Dayalı Büyüme',
    category: 'Macroeconomics',
    definitionEn:
      'An economic development strategy prioritizing globally competitive manufacturing and external demand rather than debt-fueled domestic consumption.',
    definitionTr:
      'Borç destekli iç tüketim yerine küresel rekabet gücüne sahip sanayi üretimi ve dış talebi büyümenin motoru yapan kalkınma stratejisidir.',
    businessMeaning: {
      en: 'External demand booms allow GDP to grow even while tight monetary policy cools domestic consumption—improving the inflation-growth trade-off.',
      tr: 'Dış talep canlanması, sıkı para politikası iç tüketimi soğuturken bile GSYH’nin büyümesine olanak tanır ve enflasyon-büyüme dengesini iyileştirir.',
    },
  },
  'supply-shock': {
    id: 'supply-shock',
    termEn: 'Supply Shock',
    termTr: 'Arz Şoku',
    category: 'Macroeconomics',
    definitionEn:
      'An unexpected event—such as a severe drought, energy disruption, or logistics outage—that suddenly reduces output and raises prices.',
    definitionTr:
      'Şiddetli kuraklık, enerji kesintisi veya lojistik aksaması gibi mal arzını aniden daraltıp fiyatları sıçratan dışsal şoktur.',
    businessMeaning: {
      en: 'Interest rates cannot make rain fall on drought-hit crops, so central banks focus on preventing agricultural shocks from unanchoring core expectations.',
      tr: 'Faiz artışları kurak tarlalara yağmur yağdıramaz; bu nedenle merkez bankaları tarımsal arz şoklarının çekirdek beklentileri bozmasını önlemeye odaklanır.',
    },
  },
  'engels-law': {
    id: 'engels-law',
    termEn: "Engel's Law",
    termTr: 'Engel Yasası',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'The economic observation that as household income falls (or in lower-income economies), a larger share of total spending goes toward basic food necessities.',
    definitionTr:
      'Hanehalkı geliri düştükçe (veya gelişmekte olan ekonomilerde) toplam harcama içinde temel gıda payının arttığını ortaya koyan iktisadi yasadır.',
    businessMeaning: {
      en: 'Because food makes up ~25%+ of emerging-market CPI baskets, a 14% drought food shock hits perceived household inflation and social mood disproportionately.',
      tr: 'Gelişmekte olan ülkelerde gıda TÜFE sepetinin %25’inden fazlasını oluşturduğundan %14’lük kuraklık şoku hissedilen enflasyonu orantısız biçimde sıçratır.',
    },
  },
  'headline-volatility': {
    id: 'headline-volatility',
    termEn: 'Headline Volatility',
    termTr: 'Manşet Enflasyon Oynaklığı',
    category: 'Macroeconomics',
    definitionEn:
      'Short-term month-to-month swings in headline CPI caused by weather-sensitive unprocessed food, seasonal clothing, or global energy prices.',
    definitionTr:
      'Hava koşullarına duyarlı işlenmemiş gıda veya küresel enerji fiyatlarından kaynaklanan kısa vadeli aylık manşet TÜFE dalgalanmalarıdır.',
    businessMeaning: {
      en: 'Clear central bank communication separates transient headline volatility from underlying core inflation so markets don’t misread one noisy print.',
      tr: 'Şeffaf merkez bankası iletişimi, geçici manşet oynaklığını ana çekirdek eğilimden ayırarak tek bir dalgalı verinin piyasayı yanıltmasını önler.',
    },
  },
  'primary-dealer': {
    id: 'primary-dealer',
    termEn: 'Primary Dealer',
    termTr: 'Piyasa Yapıcı Banka (Primary Dealer)',
    category: 'FX & Treasury',
    definitionEn:
      'Designated commercial and investment banks authorized to bid directly in government bond auctions and maintain secondary-market bond liquidity.',
    definitionTr:
      'Devlet iç borçlanma senedi (DİBS) ihalelerine doğrudan katılma ve ikincil piyasada likidite sağlama yetkisine sahip piyasa yapıcı bankalardır.',
    businessMeaning: {
      en: 'When primary dealers demand a 400 bps premium at a Treasury auction, it signals acute credibility stress and fiscal-monetary friction.',
      tr: 'Piyasa yapıcı bankaların Hazine ihalesinde 400 baz puan ek faiz istemesi ağır güvenilirlik stresine ve mali-parasal gerilime işaret eder.',
    },
  },
  'yield-curve-inversion': {
    id: 'yield-curve-inversion',
    termEn: 'Yield Curve Inversion',
    termTr: 'Getiri Eğrisi Tersine Dönmesi (İnversiyon)',
    category: 'FX & Treasury',
    definitionEn:
      'A bond market structure where short-term interest rates exceed long-term bond yields—typically reflecting tight current monetary policy and expectations of future disinflation or slowdown.',
    definitionTr:
      'Kısa vadeli faiz oranlarının uzun vadeli tahvil getirilerinin üzerine çıkmasıdır; genellikle sıkı para politikasını ve gelecekte dezenflasyon/yavaşlama beklentisini yansıtır.',
    businessMeaning: {
      en: 'An inverted yield curve can signal credible disinflation ahead, whereas surging long-end yields warn that markets fear chronic inflation or fiscal default.',
      tr: 'Tersine dönen getiri eğrisi bazen inandırıcı dezenflasyona işaret ederken, uzun vadeli faizlerin fırlaması piyasaların kalıcı enflasyon veya borç riski fiyatladığını gösterir.',
    },
  },
  'sovereign-default-risk': {
    id: 'sovereign-default-risk',
    termEn: 'Sovereign Default Risk',
    termTr: 'Devlet Borcu Temerrüt Riski',
    category: 'Risk & Credit',
    definitionEn:
      'The perceived probability that a national government will be unable to roll over or honor its domestic or foreign debt obligations on schedule.',
    definitionTr:
      'Bir devletin iç veya dış borç yükümlülüklerini vadesinde yenileyememe veya ödeyememe olasılığıdır.',
    businessMeaning: {
      en: 'Under-subscribed Treasury auctions warn of rising sovereign stress; restoring fiscal-monetary orthodoxy is far safer than monetizing deficits via money printing.',
      tr: 'Yetersiz talep gelen Hazine ihaleleri artan devlet borcu stresine işaret eder; açıkları para basarak finanse etmek yerine ortodoks uyuma dönmek çok daha güvenlidir.',
    },
  },
  'money-multiplier': {
    id: 'money-multiplier',
    termEn: 'Money Multiplier',
    termTr: 'Para Çarpanı',
    category: 'Macroeconomics',
    definitionEn:
      'The ratio of broad money supply created by commercial banking credit relative to the central bank’s base money (monetary base).',
    definitionTr:
      'Ticari bankacılık sisteminin kredi mekanizmasıyla yarattığı geniş para arzının merkez bankası parasal tabanına oranıdır.',
    businessMeaning: {
      en: 'Instant FinTech payment rails reduce cash hoarding and shift deposit velocity, altering the money multiplier and how reserve requirements transmit.',
      tr: 'Anlık FinTech ödeme ağları nakit tutma eğilimini azaltıp dolaşım hızını değiştirerek para çarpanını ve zorunlu karşılıkların etkisini dönüştürür.',
    },
  },
  'm1-vs-m2': {
    id: 'm1-vs-m2',
    termEn: 'M1 vs. M2 Money Supply',
    termTr: 'M1 ve M2 Para Arzı Tanımları',
    category: 'Macroeconomics',
    definitionEn:
      'M1 covers the most liquid money (cash + demand deposits), while M2 adds time/savings deposits and money market instruments.',
    definitionTr:
      'M1 en likit para tanımını (dolaşımdaki nakit + vadesiz mevduat), M2 ise buna ek olarak vadeli mevduatları kapsayan geniş para arzını ifade eder.',
    businessMeaning: {
      en: 'Rapid growth in M1 demand deposits relative to M2 time deposits signals heightened spending urgency and weak savings incentives.',
      tr: 'Vadesiz M1’in vadeli M2’ye kıyasla hızla büyümesi yüksek harcama aciliyetine ve yetersiz tasarruf getirisine işaret eder.',
    },
  },
  cbdc: {
    id: 'cbdc',
    termEn: 'CBDC',
    termTr: 'Merkez Bankası Dijital Parası (CBDC)',
    category: 'Macroeconomics',
    definitionEn:
      'Central Bank Digital Currency: a digital legal-tender liability issued directly by the central bank, modernizing payment settlement and monetary policy visibility.',
    definitionTr:
      'Doğrudan merkez bankası tarafından ihraç edilen, ödeme sistemlerini hızlandıran ve parasal görünürlüğü artıran dijital yasal para birimidir.',
    businessMeaning: {
      en: 'Launching a well-designed CBDC sandbox modernizes payment rails and preserves monetary sovereignty without disintermediating commercial banks.',
      tr: 'İyi tasarlanmış bir CBDC pilot programı, ticari bankacılığı dışlamadan ödeme altyapısını modernize eder ve parasal egemenliği güçlendirir.',
    },
  },
};
