import type { GlossaryTerm } from '../types/simulator';

export const SME_GLOSSARY_TERMS: Record<string, GlossaryTerm> = {
  'replacement-cost': {
    id: 'replacement-cost',
    termEn: 'Replacement Cost',
    termTr: 'Yerine Koyma Maliyeti',
    termAz: 'Əvəzetmə Dəyəri',
    category: 'Financial Analysis',
    definitionEn:
      'The current market cost required to repurchase or restock an identical unit of inventory today—rather than what you originally paid for it months ago.',
    definitionTr:
      'Satılan bir malı aylarca önce aldığınız tarihi maliyet yerine bugünkü güncel piyasa fiyatıyla yeniden rafa koymak için gereken maliyettir.',
    definitionAz:
      'Satılmış malın əvvəlki alış qiyməti deyil, bu gün eyni məhsulu bazardan yenidən alıb anbara qoymaq üçün tələb olunan cari xərcdir.',
    businessMeaning: {
      en: 'In high inflation, pricing off historical cost makes your register look profitable while silently liquidating your working capital every time you restock.',
      tr: 'Yüksek enflasyonda tarihi maliyetten fiyatlamak kasayı kârlı gösterirken her mal yenilemede işletme sermayenizi sessizce eritir.',
      az: 'Yüksək inflyasiyada köhnə maya dəyəri ilə satış etmək kassanı mənfəətli göstərsə də, hər mal yeniləməsində işçi kapitalınızı əridir.',
    },
  },
  'markup-pricing': {
    id: 'markup-pricing',
    termEn: 'Markup Pricing',
    termTr: 'Maliyet Artı (Markup) Fiyatlama',
    termAz: 'Əlavə Marja Qiymətləndirməsi',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'A pricing strategy in which a fixed percentage margin is added directly onto unit cost (ideally replacement cost) to determine the selling price.',
    definitionTr:
      'Satış fiyatını belirlemek için birim maliyetin (enflasyonist ortamda yerine koyma maliyetinin) üzerine belirli bir kâr yüzdesi ekleme yöntemidir.',
    definitionAz:
      'Satış qiymətini müəyyən etmək üçün vahid maya dəyərinin (inflyasiyada əvəzetmə dəyərinin) üzərinə sabit mənfəət faizi əlavə etmə üsuludur.',
    businessMeaning: {
      en: 'Simple to operate for SMEs, provided the cost base is updated promptly whenever supplier invoices jump.',
      tr: 'KOBİ’ler için uygulaması pratiktir; ancak tedarikçi faturaları arttıkça baz maliyetin hızla güncellenmesini gerektirir.',
      az: 'KOB-lar üçün tətbiqi asandır, lakin təchizatçı qiymətləri artdıqca baza xərcinin dərhal yenilənməsini tələb edir.',
    },
  },
  receivables: {
    id: 'receivables',
    termEn: 'Accounts Receivable',
    termTr: 'Ticari Alacaklar',
    termAz: 'Debitor Borcları',
    category: 'Corporate Finance',
    definitionEn:
      'Money owed to a business by customers for goods already delivered—such as blocked POS credit card settlements or post-dated wholesale checks.',
    definitionTr:
      'Teslim edilen mal ve hizmetler karşılığında müşterilerden henüz tahsil edilmemiş tutarlardır (ör. blokeli POS satışları veya vadeli çekler).',
    definitionAz:
      'Təhvil verilmiş mal və xidmətlərə görə müştərilərdən hələ daxil olmamış ödənişlərdir (məs. bloklanmış POS və ya müddətli çeklər).',
    businessMeaning: {
      en: 'A sale is not real liquidity until receivables convert into spendable cash—especially when inflation erodes the real value of delayed payouts.',
      tr: 'Alacaklar nakde dönmeden gerçek likidite oluşmaz; yüksek enflasyonda geciken her tahsilatın reel alım gücü hızla erir.',
      az: 'Debitor borcları nağd pula çevrilmədən real likvidlik yaranmır; inflyasiya gecikən ödənişlərin real dəyərini sürətlə azaldır.',
    },
  },
  'discount-rate': {
    id: 'discount-rate',
    termEn: 'Discount Rate',
    termTr: 'İskonto Oranı',
    termAz: 'Diskont Dərəcəsi',
    category: 'Corporate Finance',
    definitionEn:
      'The percentage fee or implied interest rate deducted to convert future cash inflows (such as 35-day POS receivables) into immediate cash today.',
    definitionTr:
      'Gelecekteki nakit girişlerini (ör. 35 gün vadeli POS alacaklarını) bugünkü anlık nakde çevirmek için kesilen oran veya faiz maliyetidir.',
    definitionAz:
      'Gələcək pul axınlarını (məs. 35 günlük POS ödənişlərini) bu gün nağd pula çevirmək üçün tutulan faiz və ya endirim dərəcəsidir.',
    businessMeaning: {
      en: 'Compare the bank’s 3.8% instant POS fee against your monthly inflation and restocking return: sometimes paying the fee saves far more than waiting 35 days.',
      tr: 'Bankanın %3,8 ertesi gün POS kesintisini aylık enflasyon ve stok devir kârıyla karşılaştırın; kimi zaman komisyon ödemek 35 gün beklemekten daha kârlıdır.',
      az: 'Bankın 3.8%-lik POS komissiyasını aylıq inflyasiya və mal dövriyyəsi gəliri ilə müqayisə edin: bəzən komissiya ödəmək 35 gün gözləməkdən daha sərfəlidir.',
    },
  },
  'operating-leverage': {
    id: 'operating-leverage',
    termEn: 'Operating Leverage',
    termTr: 'Faaliyet Kaldıracı',
    termAz: 'Əməliyyat Kaldıracı',
    category: 'Financial Analysis',
    definitionEn:
      'The proportion of fixed costs (like high-street storefront rent and permanent staff) relative to variable costs in a firm’s operating structure.',
    definitionTr:
      'Bir işletmenin gider yapısında sabit maliyetlerin (ör. ana cadde kirası ve sabit personel) değişken maliyetlere oranıdır.',
    definitionAz:
      'Müəssisənin xərc strukturunda sabit xərclərin (məs. əsas küçə icarəsi və daimi heyət) dəyişən xərclərə nisbətidir.',
    businessMeaning: {
      en: 'High operating leverage magnifies profits in booming months, but a 90% rent hike can push an SME straight into losses during a single slow quarter.',
      tr: 'Yüksek faaliyet kaldıracı canlı aylarda kârı katlar; ancak %90 kira artışı durgun tek bir çeyrekte KOBİ’yi doğrudan zarara itebilir.',
      az: 'Yüksək əməliyyat kaldıracı satış artanda mənfəəti böyüdür, lakin 90%-lik icarə artımı zəif bir rübdə biznesi zərərə sala bilər.',
    },
  },
  'sunk-cost': {
    id: 'sunk-cost',
    termEn: 'Sunk Cost',
    termTr: 'Batık Maliyet',
    termAz: 'Batmış Xərc',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'A past expenditure (such as storefront renovation or signage already paid for) that cannot be recovered and should not bias future rational decisions.',
    definitionTr:
      'Geçmişte yapılmış ve geri döndürülemeyecek (ör. eski dükkân dekorasyonu) harcamadır; gelecekteki rasyonel kararları etkilememelidir.',
    definitionAz:
      'Keçmişdə çəkilmiş və geri qaytarılması mümkün olmayan xərcdir (məs. köhnə mağaza təmiri); gələcək rasional qərarlara təsir etməməlidir.',
    businessMeaning: {
      en: 'Signing an unsustainable 90% rent hike just because you spent money renovating the shop two years ago is the classic Sunk Cost Fallacy.',
      tr: 'İki yıl önce dekorasyona harcanan para boşa gitmesin diye sürdürülemez %90 kira zammını imzalamak klasik Batık Maliyet Yanılgısıdır.',
      az: 'İki il əvvəl təmirə xərclənən pula heyfsilənib ağır 90%-lik icarə artımını qəbul etmək klassik Batmış Xərc Yanılgısıdır.',
    },
  },
  subsidy: {
    id: 'subsidy',
    termEn: 'SME Grant & Subsidy',
    termTr: 'Sübvansiyon ve KOBİ Hibesi (KOSGEB)',
    termAz: 'Subsidiya və KOB Qrantı',
    category: 'Corporate Finance',
    definitionEn:
      'Targeted public financial support—such as KOSGEB machinery or digitalization grants—that lowers a firm’s net investment cost without diluting equity.',
    definitionTr:
      'KOSGEB makine veya dijitalleşme hibesi gibi işletmenin hisse sulandırmadan net yatırım maliyetini düşüren kamu destekleridir.',
    definitionAz:
      'Pay bölünməsi olmadan müəssisənin avadanlıq və rəqəmsallaşma investisiya xərclərini azaldan ünvanlı dövlət qrantı və dəstəyidir.',
    businessMeaning: {
      en: 'Co-financed grants raise return on invested capital dramatically, provided the SME has enough cash to bridge the reimbursement window.',
      tr: 'Eş finansmanlı hibeler yatırılan sermaye getirisini ciddi biçimde artırır; ancak hibe geri ödemesi gelene kadar nakit köprüsü gerekir.',
      az: 'Birgə maliyyələşdirilən qrantlar kapital gəlirliliyini artırır, lakin geri ödəniş müddəti üçün nağd bufer tələb olunur.',
    },
  },
  'burn-rate': {
    id: 'burn-rate',
    termEn: 'Burn Rate',
    termTr: 'Nakit Yakım Hızı (Burn Rate)',
    termAz: 'Nağd Pul Sərfiyyat Sürəti',
    category: 'Corporate Finance',
    definitionEn:
      'The pace at which a growing business consumes its cash reserves each month before a new branch or product line reaches cash-flow break-even.',
    definitionTr:
      'Büyüyen bir işletmenin yeni şubesi veya yatırımı başabaş noktasına ulaşana kadar her ay nakit rezervlerinden tükettiği tutardır.',
    definitionAz:
      'Yeni filial və ya layihə özünü doğrultana qədər müəssisənin hər ay nağd ehtiyatlarından xərclədiyi pul sürətidir.',
    businessMeaning: {
      en: 'Opening a second branch doubles payroll and utility burn immediately while revenue ramps slowly—monitoring runway prevents sudden shutter-down.',
      tr: 'İkinci şube ciroyu yavaş artırırken maaş ve fatura yakımını anında ikiye katlar; nakit ömrünü izlemek ani iflası önler.',
      az: 'İkinci filial gəliri tədricən gətirir, amma maaş və kommunal xərcləri dərhal ikiqat artırır; nağd ömrünü izləmək bağlanmanın qarşısını alır.',
    },
  },
  'volume-discount': {
    id: 'volume-discount',
    termEn: 'Volume Discount',
    termTr: 'Hacim İskontosu',
    termAz: 'Həcm Endirimi',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'A per-unit price reduction offered to B2B buyers (such as hotel chains) in exchange for large, predictable bulk order commitments.',
    definitionTr:
      'Otel zinciri gibi kurumsal alıcılara yüksek ve düzenli toplu sipariş taahhüdü karşılığında sunulan birim fiyat indirimidir.',
    definitionAz:
      'Otel şəbəkəsi kimi B2B alıcılara böyük və sabit topdan sifariş öhdəliyi müqabilində təklif edilən vahid qiymət endirimidir.',
    businessMeaning: {
      en: 'Works well only if the lower unit margin is offset by higher fixed-cost absorption and reliable, insured payment terms.',
      tr: 'Düşük birim marjı yüksek sabit gider yayılımı ve sigortalı tahsilat güvencesiyle dengelendiğinde çok kârlı bir ölçekleme aracıdır.',
      az: 'Aşağı vahid marjı sabit xərclərin daha geniş həcmə bölünməsi və etibarlı ödəniş şərtləri ilə tarazlandıqda sərfəli olur.',
    },
  },
  'human-capital': {
    id: 'human-capital',
    termEn: 'Human Capital',
    termTr: 'Beşeri Sermaye (Ustalık Birikimi)',
    termAz: 'İnsan Kapitalı',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'The accumulated tacit skills, craftsmanship, and institutional know-how embodied in a firm’s employees—especially master technicians in specialty production.',
    definitionTr:
      'Çalışanların ve özellikle kilit ustaların taşıdığı teknik beceri, deneyim ve kurumsal bilgi birikimidir.',
    definitionAz:
      'İşçilərin, xüsusilə də aparıcı ustaların sahib olduğu ixtisas bacarıqları, təcrübə və istehsalat biliklərinin toplusudur.',
    businessMeaning: {
      en: 'Losing trained artisans to competitors destroys product consistency and raises defect rates far beyond the wages saved.',
      tr: 'Yetişmiş ustaları rakiplere kaptırmak kalite tutarlılığını bozar ve tasarruf edilen maaştan çok daha büyük fire maliyeti doğurur.',
      az: 'Təcrübəli ustaları rəqiblərə itirmək məhsul keyfiyyətini aşağı salır və qənaət edilən əməkhaqqından qat-qat böyük zərər yaradır.',
    },
  },
  'efficiency-wage': {
    id: 'efficiency-wage',
    termEn: 'Efficiency Wage',
    termTr: 'Verimlilik Ücreti',
    termAz: 'Səmərəlilik Əməkhaqqı',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'Paying slightly above the bare market wage (or adding transparent performance bonuses) to boost worker productivity, reduce turnover, and protect quality.',
    definitionTr:
      'İşçi devrini azaltmak, verimliliği artırmak ve kaliteyi korumak amacıyla piyasa tabanının üzerinde ücret veya şeffaf performans primi ödeme stratejisidir.',
    definitionAz:
      'Kadr axınını azaltmaq, məhsuldarlığı yüksəltmək və keyfiyyəti qorumaq üçün bazar minimumundan yuxarı əməkhaqqı və ya bonus verməkdir.',
    businessMeaning: {
      en: 'Often lowers total Unit Labor Cost by slashing retraining waste, equipment downtime, and customer refunds.',
      tr: 'Yeniden eğitim kayıplarını, arızaları ve müşteri iadelerini azaltarak çoğu zaman toplam birim işgücü maliyetini düşürür.',
      az: 'Yenidən təlim xərclərini, qüsurları və müştəri itkilərini azaldaraq əksər hallarda ümumi vahid əmək xərcini aşağı salır.',
    },
  },
  'systemic-risk': {
    id: 'systemic-risk',
    termEn: 'Systemic Risk',
    termTr: 'Sistemik Risk',
    termAz: 'Sistem Riski',
    category: 'Risk & Credit',
    definitionEn:
      'The danger that the collapse of a single major node (such as a regional wholesaler) triggers a domino effect of defaults across an entire commercial network.',
    definitionTr:
      'Bölgesel büyük bir toptancının iflası gibi tek bir halkanın kopmasıyla tüm ticaret zincirinde domino etkisiyle temerrütler doğması riskidir.',
    definitionAz:
      'Böyük bir topdansatış şirkətinin müflis olması kimi bir halqanın qırılması ilə bütün ticarət şəbəkəsində zəncirvari defoltların yaranması riskidir.',
    businessMeaning: {
      en: 'In Türkiye’s post-dated check (Çek Zinciri) ecosystem, even a healthy SME can fail if two large buyers default simultaneously.',
      tr: 'Türkiye’nin vadeli çek zincirinde, kendi bilançosu sağlam bir KOBİ bile iki büyük alıcının aynı anda karşılıksız çıkmasıyla sarsılabilir.',
      az: 'Müddətli çek zəncirində sağlam bir KOB belə iki iri alıcının eyni vaxtda ödənişi dayandırması ilə likvidlik böhranına düşə bilər.',
    },
  },
  'liquidity-contagion': {
    id: 'liquidity-contagion',
    termEn: 'Liquidity Contagion',
    termTr: 'Likidite Bulaşıcılığı',
    termAz: 'Likvidlik Sirayəti',
    category: 'Risk & Credit',
    definitionEn:
      'The rapid spread of cash shortages from one distressed firm to healthy suppliers and buyers through unpaid trade credits and bounced checks.',
    definitionTr:
      'Ödenmeyen ticari krediler ve karşılıksız çekler yoluyla nakit sıkışıklığının bir işletmeden sağlam tedarikçi ve alıcılara hızla bulaşmasıdır.',
    definitionAz:
      'Ödənilməyən ticarət kreditləri və qarşılıqsız çeklər vasitəsilə nağd sıxıntısının bir müəssisədən sağlam tərəfdaşlara sürətlə yayılmasıdır.',
    businessMeaning: {
      en: 'Containing contagion requires diversified receivables, credit insurance, and proactive cash buffers before panic freezes bazaar trade.',
      tr: 'Bulaşıcılığı sınırlamak için alacak çeşitlendirmesi, alacak sigortası ve çarşıda panik başlamadan nakit tamponu şarttır.',
      az: 'Sirayəti məhdudlaşdırmaq üçün debitorların şaxələndirilməsi, kredit sığortası və vaxtında nağd bufer vacibdir.',
    },
  },
  'bad-debt-provision': {
    id: 'bad-debt-provision',
    termEn: 'Bad Debt Provision',
    termTr: 'Şüpheli Alacak Karşılığı',
    termAz: 'Ümidsiz Borc Ehtiyatı',
    category: 'Financial Analysis',
    definitionEn:
      'An accounting reserve set aside against receivables that are unlikely to be collected in full, recognizing expected credit losses prudently.',
    definitionTr:
      'Tam tahsil edilme olasılığı düşen ticari alacaklar için bilançoda ihtiyatlı biçimde ayrılan zarar karşılığıdır.',
    definitionAz:
      'Tam yığılma ehtimalı aşağı olan debitor borcları üçün balansda ehtiyatlı şəkildə ayrılan zərər ehtiyatıdır.',
    businessMeaning: {
      en: 'Prevents SME owners from overstating real profit and over-spending cash on invoices that may never clear.',
      tr: 'KOBİ sahiplerinin tahsil edilemeyecek faturalar üzerinden kârını şişirip nakdi yanlış harcamasını önler.',
      az: 'Sahibkarların ödənilməyəcək fakturalar üzərindən mənfəəti şişirtməsinin və nağd pulu səhv xərcləməsinin qarşısını alır.',
    },
  },
  'micro-export-etgb': {
    id: 'micro-export-etgb',
    termEn: 'Micro-Export (ETGB)',
    termTr: 'Mikro İhracat (ETGB)',
    termAz: 'Mikro-İxrac (ETGB)',
    category: 'FX & Treasury',
    definitionEn:
      'Simplified electronic commerce export customs declaration (Elektronik Ticaret Gümrük Beyannamesi) enabling SMEs to ship smaller parcels abroad without full customs brokerage costs and with VAT exemption.',
    definitionTr:
      'KOBİ’lerin yüksek gümrük müşavirliği maliyeti olmadan ve KDV istisnasıyla yurt dışına hızlı kargo ihracatı yapmasını sağlayan Elektronik Ticaret Gümrük Beyannamesi rejimidir.',
    definitionAz:
      'KOB-ların sadələşdirilmiş elektron gömrük bəyannaməsi və ƏDV güzəşti ilə xaricə kiçik partiyalarla e-ixrac etməsinə imkan verən rejimdir.',
    businessMeaning: {
      en: 'Lets local artisans earn hard EUR/USD revenue directly from European and Gulf consumers, creating a natural hedge against domestic inflation.',
      tr: 'Yerel üreticilerin Avrupa ve Körfez’den doğrudan EUR/USD kazanmasını sağlayarak iç enflasyona karşı doğal bir koruma (hedge) sunar.',
      az: 'Yerli istehsalçılara Avropa və Körfəz bazarlarından birbaşa EUR/USD gəliri qazandıraraq daxili inflyasiyaya qarşı təbii hedcinq yaradır.',
    },
  },
  'fx-revenue-diversification': {
    id: 'fx-revenue-diversification',
    termEn: 'FX Revenue Diversification',
    termTr: 'Döviz Geliri Çeşitlendirmesi',
    termAz: 'Valyuta Gəliri Diversifikasiyası',
    category: 'FX & Treasury',
    definitionEn:
      'Generating a share of total sales in hard foreign currencies (EUR/USD) to balance domestic currency volatility and imported input costs.',
    definitionTr:
      'Yerel para oynaklığını ve ithal girdi maliyetlerini dengelemek amacıyla toplam satışların bir kısmını EUR/USD gibi sert dövizlerle elde etmektir.',
    definitionAz:
      'Yerli valyuta dəyişkənliyini və idxal xərclərini tarazlaşdırmaq üçün satışların bir hissəsini EUR/USD kimi sabit valyutalarda formalaşdırmaqdır.',
    businessMeaning: {
      en: 'Even 20% hard-currency export revenue cushions an SME’s margins dramatically when domestic purchasing power weakens.',
      tr: 'Toplam cironun yalnızca %20’sinin döviz bazlı olması bile iç talep zayıfladığında KOBİ marjlarını güçlü biçimde korur.',
      az: 'Ümumi dövriyyənin cəmi 20%-nin xarici valyutada olması belə daxili tələb zəiflədikdə marjaları güclü qoruyur.',
    },
  },
  'unit-economics': {
    id: 'unit-economics',
    termEn: 'Unit Economics',
    termTr: 'Birim Ekonomisi',
    termAz: 'Vahid İqtisadiyyatı',
    category: 'Financial Analysis',
    definitionEn:
      'The direct revenue and variable cost (ingredients, packaging, shipping, platform fees) associated with selling a single unit or order.',
    definitionTr:
      'Tek bir ürün veya siparişin doğrudan geliri ile hammadde, ambalaj, kargo ve platform komisyonu gibi değişken giderlerinin analizidir.',
    definitionAz:
      'Tək bir məhsul və ya sifarişin birbaşa gəliri ilə xammal, qablaşdırma, çatdırılma və komissiya xərclərinin təhlilidir.',
    businessMeaning: {
      en: 'Scaling a business with negative unit economics (e.g., 25% delivery app fee + high shipping) only accelerates cash burn.',
      tr: 'Birim ekonomisi eksi olan (ör. %25 kurye uygulaması komisyonu altında kalan) bir işi büyütmek yalnızca nakit yakımını hızlandırır.',
      az: 'Vahid iqtisadiyyatı mənfi olan satış kanalını böyütmək sadəcə nağd pul itkisini sürətləndirir.',
    },
  },
  'debt-consolidation': {
    id: 'debt-consolidation',
    termEn: 'Debt Consolidation',
    termTr: 'Borç Konsolidasyonu (Yapılandırma)',
    termAz: 'Borc Konsolidasiyası',
    category: 'Corporate Finance',
    definitionEn:
      'Combining multiple scattered, high-interest short-term loans and overdrafts into a single longer-maturity loan at a lower blended interest rate.',
    definitionTr:
      'Dağınık ve yüksek faizli kısa vadeli ticari krediler ile kredili mevduat borçlarını daha düşük faizli tek bir uzun vadeli kredide birleştirmektir.',
    definitionAz:
      'Müxtəlif yüksək faizli qısamüddətli borcları daha aşağı faizli və uzun müddətli vahid kreditdə birləşdirməkdir.',
    businessMeaning: {
      en: 'Reduces monthly debt-service pressure and simplifies cash-flow planning as policy interest rates enter a cutting cycle.',
      tr: 'Faiz indirim döngüsünde aylık taksit yükünü hafifletir ve KOBİ’nin nakit akışı yönetimini sadeleştirir.',
      az: 'Faiz endirimi mərhələsində aylıq borc yükünü yüngülləşdirir və pul axını planlamasını asanlaşdırır.',
    },
  },
  wacc: {
    id: 'wacc',
    termEn: 'Weighted Average Cost of Capital (WACC)',
    termTr: 'Ağırlıklı Ortalama Sermaye Maliyeti (WACC)',
    termAz: 'Kapitalın Orta Çəkili Dəyəri (WACC)',
    category: 'Corporate Finance',
    definitionEn:
      'The blended after-tax cost a firm pays across all its financing sources (bank debt and owner/investor equity), serving as the hurdle rate for new investments.',
    definitionTr:
      'Bir işletmenin kullandığı tüm borç ve öz sermaye kaynaklarının vergi sonrası ağırlıklı ortalama maliyetidir; yeni yatırımlar için eşik getiri oranıdır.',
    definitionAz:
      'Müəssisənin bütün borc və öz kapital mənbələrinin vergidən sonrakı orta çəkili dəyəridir; yeni sərmayələr üçün minimal gəlirlilik həddidir.',
    businessMeaning: {
      en: 'Only invest in new branches or machinery if expected return comfortably beats your WACC—otherwise expansion destroys owner value.',
      tr: 'Yeni şube veya makine yatırımı yalnızca beklenen getiri WACC’ı rahatça aşıyorsa değer yaratır; aksi halde sermaye erir.',
      az: 'Yeni filial və ya avadanlıq yalnız gözlənilən gəlirlilik WACC-ı üstələdikdə dəyər yaradır; əks halda kapital itirilir.',
    },
  },
  'franchising-model': {
    id: 'franchising-model',
    termEn: 'Franchising Model',
    termTr: 'Franchise (İsim Hakkı) Modeli',
    termAz: 'Françayzinq Modeli',
    category: 'Corporate Finance',
    definitionEn:
      'An asset-light expansion strategy where independent franchisees pay upfront fees, royalties, and central supply purchases to operate under your brand and standards.',
    definitionTr:
      'Bağımsız yatırımcıların giriş bedeli, ciro payı ve merkezi tedarik sözleşmesi karşılığında markanız ve standartlarınızla şube açtığı düşük sermayeli büyüme modelidir.',
    definitionAz:
      'Müstəqil investorların giriş haqqı, royalti və mərkəzləşdirilmiş təchizat müqabilində brendiniz altında filial açdığı az-kapitallı genişlənmə modelidir.',
    businessMeaning: {
      en: 'Scales brand footprint and upfront cash rapidly using other people’s capital, but demands strict quality audits to protect reputation.',
      tr: 'Başkalarının sermayesiyle hızlı büyüme ve peşin nakit sağlar; ancak marka itibarını korumak için sıkı kalite denetimi şarttır.',
      az: 'Başqalarının kapitalı ilə sürətli böyümə və nağd axın yaradır, lakin brend nüfuzunu qorumaq üçün ciddi keyfiyyət nəzarəti tələb edir.',
    },
  },
  'brand-equity': {
    id: 'brand-equity',
    termEn: 'Brand Equity',
    termTr: 'Marka Değeri (Brand Equity)',
    termAz: 'Brend Dəyəri',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'The commercial premium customers willingly pay—and loyalty they show—simply because they trust a recognizable brand’s quality over generic alternatives.',
    definitionTr:
      'Müşterilerin kalitesine güvendikleri tanınmış bir markaya sıradan rakiplerine kıyasla ödemeye razı olduğu fiyat primi ve sadakat değeridir.',
    definitionAz:
      'Müştərilərin keyfiyyətinə etibar etdikləri tanınmış brendə adi rəqiblərlə müqayisədə ödəməyə hazır olduqları əlavə dəyər və sadiqlikdir.',
    businessMeaning: {
      en: 'Strong brand equity lowers price elasticity—letting your business pass through inflation costs without losing its customer base.',
      tr: 'Güçlü marka değeri fiyat esnekliğini düşürür; enflasyon maliyetlerini müşteri kaybetmeden fiyatlara yansıtabilmenizi sağlar.',
      az: 'Güclü brend dəyəri qiymət elastikliyini azaldır və inflyasiya xərclərini müştəri itirmədən qiymətə əlavə etməyə imkan verir.',
    },
  },
  'principal-agent-problem': {
    id: 'principal-agent-problem',
    termEn: 'Principal-Agent Problem',
    termTr: 'Asil-Vekil Problemi',
    termAz: 'Prinsipal-Agent Problemi',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'The incentive conflict arising when an agent (such as a franchisee or branch manager) cuts corners to maximize short-term personal profit at the expense of the principal’s brand.',
    definitionTr:
      'Vekilin (ör. franchise işletmecisi veya şube müdürü) kendi kısa vadeli kârını artırmak için asilin (marka sahibi) uzun vadeli itibarından ödün vermesi çatışmasıdır.',
    definitionAz:
      'Agentin (məs. françayzi və ya filial rəhbəri) öz qısamüddətli qazancı naminə prinsipalın (brend sahibinin) uzunmüddətli nüfuzuna zərər vurmasıdır.',
    businessMeaning: {
      en: 'Solved in franchising through centralized raw-material supply contracts, mystery-shopper audits, and aligned royalty structures.',
      tr: 'Franchise modelinde merkezi hammadde tedarik zorunluluğu, gizli müşteri denetimi ve uyumlu prim yapılarıyla çözülür.',
      az: 'Françayzinqdə mərkəzləşdirilmiş xammal təchizatı, keyfiyyət yoxlamaları və uyğunlaşdırılmış motivasiya ilə həll olunur.',
    },
  },
  valuation: {
    id: 'valuation',
    termEn: 'Business Valuation',
    termTr: 'Şirket Değerlemesi',
    termAz: 'Biznesin Qiymətləndirilməsi',
    category: 'Financial Analysis',
    definitionEn:
      'The analytical process of determining the fair economic worth of an enterprise—typically via EV/EBITDA multiples or Discounted Cash Flow (DCF)—before an equity investment or sale.',
    definitionTr:
      'Hisse satışı veya yatırım öncesi bir işletmenin adil ekonomik değerinin genellikle FD/FAVÖK çarpanları veya İndirgenmiş Nakit Akışı (İNA) ile hesaplanmasıdır.',
    definitionAz:
      'İnvestisiya cəlbi və ya satışdan əvvəl müəssisənin ədalətli iqtisadi dəyərinin EV/EBITDA və ya DCF metodları ilə hesablanmasıdır.',
    businessMeaning: {
      en: 'Clean financial statements, recurring B2B/export cash flows, and low debt command far higher multiples from angel and PE funds.',
      tr: 'Şeffaf mali tablolar, düzenli B2B/ihracat nakit akışları ve düşük borçluluk yatırımcılardan çok daha yüksek değerleme çarpanı alır.',
      az: 'Şəffaf hesabatlar, sabit B2B/ixrac pul axınları və aşağı borc investorlardan qat-qat yüksək qiymətləndirmə əmsalı qazandırır.',
    },
  },
  'sustainable-competitive-advantage': {
    id: 'sustainable-competitive-advantage',
    termEn: 'Sustainable Competitive Advantage',
    termTr: 'Sürdürülebilir Rekabet Avantajı (Ekonomik Hendek)',
    termAz: 'Davamlı Rəqabət Üstünlüyü',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'Structural strengths—such as proprietary craft quality, brand loyalty, scale logistics, or export channels—that competitors cannot easily copy over time.',
    definitionTr:
      'Rakiplerin kolayca taklit edemediği özgün üretim kalitesi, marka sadakati, ölçekli lojistik veya ihracat ağı gibi kalıcı üstünlüklerdir.',
    definitionAz:
      'Rəqiblərin asanlıqla təkrarlaya bilmədiyi xüsusi keyfiyyət, brend sadiqliyi, logistika və ya ixrac şəbəkəsi kimi uzunmüddətli üstünlüklərdir.',
    businessMeaning: {
      en: 'Protects SME margins long after inflation cools and new entrants crowd the market.',
      tr: 'Enflasyon soğuyup pazara yeni rakipler girdiğinde bile işletmenin kâr marjlarını uzun yıllar korur.',
      az: 'İnflyasiya səngiyib bazara yeni rəqiblər daxil olduqda belə müəssisənin mənfəət marjasını qoruyur.',
    },
  },
  'brand-legacy': {
    id: 'brand-legacy',
    termEn: 'Brand Legacy',
    termTr: 'Marka Mirası ve Kurumsallaşma',
    termAz: 'Brend İrsi və İnstitusional Davamlılıq',
    category: 'Corporate Finance',
    definitionEn:
      'Transitioning a founder-dependent family shop into a self-sustaining, well-governed commercial institution built to endure across generations.',
    definitionTr:
      'Kurucuya bağımlı bir aile işletmesini, nesiller boyu yaşayabilecek kurumsal yönetişime ve güçlü nakit kültürüne sahip kalıcı bir markaya dönüştürmektir.',
    definitionAz:
      'Təsisçidən asılı kiçik müəssisəni nəsillər boyu yaşayacaq güclü idarəetməli və sabit brendə çevirməkdir.',
    businessMeaning: {
      en: 'Combines employee profit-sharing, conservative liquidity buffers, and disciplined governance so the firm thrives beyond one owner.',
      tr: 'Çalışan kâr paylaşımı, ihtiyatlı nakit tamponları ve kurumsal disiplinle işletmenin tek kişiye bağlı olmadan yaşamasını sağlar.',
      az: 'İşçilərlə mənfəət bölgüsü, ehtiyatlı likvidlik buferi və şəffaf idarəetmə ilə biznesin uzunömürlülüyünü təmin edir.',
    },
  },
  'working-capital-gap': {
    id: 'working-capital-gap',
    termEn: 'Working Capital Gap',
    termTr: 'İşletme Sermayesi Açığı',
    termAz: 'İşçi Kapitalı Boşluğu',
    category: 'Corporate Finance',
    definitionEn:
      'The timing shortfall between when an SME must pay suppliers and payroll versus when cash actually arrives from customer receivables.',
    definitionTr:
      'KOBİ’nin tedarikçi ve maaş ödemelerini yapmak zorunda olduğu tarih ile müşteri tahsilatlarının kasaya girdiği tarih arasındaki nakit zamanlama açığıdır.',
    definitionAz:
      'Təchizatçı və əməkhaqqı ödənişlərinin vaxtı ilə müştəri ödənişlərinin kassaya daxil olması arasındakı zaman boşluğudur.',
    businessMeaning: {
      en: 'A single bounced wholesale check on Thursday can turn a profitable SME into a Friday payroll crisis.',
      tr: 'Perşembe günü karşılıksız çıkan tek bir toptancı çeki, kârlı bir işletmeyi Cuma günü maaş krizine sokabilir.',
      az: 'Cümə axşamı qarşılıqsız çıxan bir çek belə mənfəətli biznesi cümə günü əməkhaqqı böhranına sala bilər.',
    },
  },
  'receivables-collection': {
    id: 'receivables-collection',
    termEn: 'Receivables Collection',
    termTr: 'Alacak Tahsilat Yönetimi',
    termAz: 'Debitor Borclarının Yığılması',
    category: 'Corporate Finance',
    definitionEn:
      'The operational discipline of tracking invoice due dates, enforcing credit limits, and swiftly recovering overdue customer balances.',
    definitionTr:
      'Fatura vadelerini izleme, müşteri kredi limitlerini denetleme ve geciken alacakları hızla tahsil etme disiplinidir.',
    definitionAz:
      'Faktura müddətlərinin izlənməsi, kredit limitlərinə nəzarət və gecikmiş ödənişlərin vaxtında yığılması intizamıdır.',
    businessMeaning: {
      en: 'Cutting Days Sales Outstanding (DSO) by 15 days frees more interest-free cash than most commercial bank loans.',
      tr: 'Ortalama tahsilat süresini 15 gün kısaltmak, çoğu ticari banka kredisinden daha fazla faizsiz nakit yaratır.',
      az: 'Orta yığım müddətini 15 gün qısaltmaq əksər kommersiya kreditlərindən daha çox faizsiz nağd vəsait azad edir.',
    },
  },
  'tax-compliance': {
    id: 'tax-compliance',
    termEn: 'Tax Compliance (e-Fatura)',
    termTr: 'Vergi Uyumu ve e-Fatura Disiplini',
    termAz: 'Vergi Uyğunluğu (e-Faktura)',
    category: 'Financial Analysis',
    definitionEn:
      'Accurate, timely filing of digital e-invoices, VAT returns, SGK payroll declarations, and inflation-adjusted ledgers in line with revenue-authority rules.',
    definitionTr:
      'e-Fatura, KDV beyannamesi, SGK bildirgeleri ve enflasyon düzeltmesi kayıtlarının vergi mevzuatına tam ve zamanında uygun tutulmasıdır.',
    definitionAz:
      'Elektron fakturaların, ƏDV bəyannamələrinin, sosial sığorta və uçot qeydlərinin qanunvericiliyə tam uyğun aparılmasıdır.',
    businessMeaning: {
      en: 'Prevents devastating retroactive tax fines and keeps the firm eligible for KOSGEB grants and Prime SME bank credit lines.',
      tr: 'Ağır geriye dönük vergi cezalarını önler; işletmenin KOSGEB hibeleri ve seçkin banka limitlerine erişimini açık tutar.',
      az: 'Ağır cərimələrin qarşısını alır və müəssisənin dövlət qrantları ilə sərfəli bank kreditlərinə çıxışını qoruyur.',
    },
  },
  'contingent-liability': {
    id: 'contingent-liability',
    termEn: 'Contingent Liability',
    termTr: 'Koşullu Yükümlülük',
    termAz: 'Şərti Öhdəlik',
    category: 'Risk & Credit',
    definitionEn:
      'A potential future financial obligation—such as a disputed tax penalty, labor lawsuit, or endorsed third-party check—that crystallizes if a specific event occurs.',
    definitionTr:
      'İhtilaflı vergi cezası, iş davası veya ciro edilmiş üçüncü kişi çeki gibi belirli bir olay gerçekleştiğinde nakit çıkışına dönüşebilecek potansiyel borçtur.',
    definitionAz:
      'Mübahisəli vergi cəriməsi, əmək iddiası və ya zəmanət verilmiş çek kimi müəyyən hadisə baş verdikdə ödənişə çevrilə bilən potensial öhdəlikdir.',
    businessMeaning: {
      en: 'Smart owners track off-balance-sheet contingent liabilities closely so a surprise audit bill never wipes out cash reserves.',
      tr: 'Bilanço dışı koşullu yükümlülükleri yakından izlemek, sürpriz bir inceleme cezasının kasayı bir anda boşaltmasını engeller.',
      az: 'Balansdankənar şərti öhdəlikləri izləmək gözlənilməz audit cəriməsinin kassanı bir anda boşaltmasının qarşısını alır.',
    },
  },
  'demand-shock': {
    id: 'demand-shock',
    termEn: 'Demand Shock',
    termTr: 'Talep Şoku',
    termAz: 'Tələb Şoku',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'A sudden, sharp surge or drop in customer orders—such as a viral social media feature tripling weekend storefront foot traffic overnight.',
    definitionTr:
      'Viral bir sosyal medya paylaşımının hafta sonu kuyruklarını bir gecede üçe katlaması gibi müşteri talebindeki ani ve sert sıçrama veya düşüştür.',
    definitionAz:
      'Viral sosial media paylaşımının həftəsonu növbələrini bir gecədə üçqat artırması kimi müştəri tələbindəki qəfil kəskin sıçrayışdır.',
    businessMeaning: {
      en: 'Positive demand shocks are golden opportunities only if quality and fulfillment scale cleanly without alienating regulars.',
      tr: 'Pozitif talep şokları, ancak ürün kalitesini bozmadan ve müdavimleri küstürmeden yönetilebildiğinde kalıcı büyümeye dönüşür.',
      az: 'Müsbət tələb şokları yalnız keyfiyyəti pozmadan və daimi müştəriləri incitmədən idarə edildikdə qalıcı artıma çevrilir.',
    },
  },
  'capacity-constraint': {
    id: 'capacity-constraint',
    termEn: 'Capacity Constraint',
    termTr: 'Kapasite Kısıtı',
    termAz: 'İstehsal Gücü Məhdudiyyəti',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'A physical limit on how much output a workshop, oven, or storefront staff can produce in a given period regardless of demand.',
    definitionTr:
      'Talep ne kadar yüksek olursa olsun atölye, fırın veya personelin belirli bir sürede üretebileceği azami çıktı sınırıdır.',
    definitionAz:
      'Tələb nə qədər yüksək olsa da, emalatxananın, avadanlığın və ya heyətin müəyyən dövrdə istehsal edə biləcəyi maksimum həddir.',
    businessMeaning: {
      en: 'When hitting a capacity constraint, prioritizing high-margin items or pre-orders captures peak value without burning out staff.',
      tr: 'Kapasite sınırına dayanıldığında yüksek marjlı ürünlere veya ön siparişe öncelik vermek, ekibi yıpratmadan kârı maksimize eder.',
      az: 'Güc həddinə çatdıqda yüksək marjalı məhsullara və ya ön sifarişə üstünlük vermək heyəti yormadan mənfəəti maksimallaşdırır.',
    },
  },
  'brand-goodwill': {
    id: 'brand-goodwill',
    termEn: 'Brand Goodwill',
    termTr: 'Marka Şerefiyesi ve İtibarı',
    termAz: 'Brend Nüfuzu (Qudvil)',
    category: 'Financial Analysis',
    definitionEn:
      'The intangible reputational asset built through consistent quality, word-of-mouth referrals, and customer affection that drives repeat sales.',
    definitionTr:
      'Tutarlı kalite, kulaktan kulağa tavsiye ve müşteri memnuniyetiyle biriken, tekrarlı satış yaratan maddi olmayan itibar varlığıdır.',
    definitionAz:
      'Davamlı keyfiyyət, müştəri məmnuniyyəti və tövsiyələr hesabına formalaşan və təkrar satış gətirən qeyri-maddi nüfuz aktividir.',
    businessMeaning: {
      en: 'Viral fame fades in weeks unless converted into lasting goodwill through reliable service and repeat-customer loyalty.',
      tr: 'Viral şöhret haftalar içinde söner; kalıcı şerefiyeye dönüşmesi için tutarlı hizmet ve müdavim memnuniyeti gerekir.',
      az: 'Viral məşhurluq həftələr içində sönür; onun davamlı brend nüfuzuna çevrilməsi üçün sabit xidmət keyfiyyəti vacibdir.',
    },
  },
  'variable-cost': {
    id: 'variable-cost',
    termEn: 'Variable Cost',
    termTr: 'Değişken Maliyet',
    termAz: 'Dəyişən Xərc',
    category: 'Financial Analysis',
    definitionEn:
      'Operating costs—such as raw beans, packaging, delivery commissions, and production electricity—that rise and fall directly with sales volume.',
    definitionTr:
      'Hammadde, ambalaj, paketleme enerjisi ve teslimat komisyonu gibi üretim ve satış hacmiyle doğru orantılı değişen maliyetlerdir.',
    definitionAz:
      'Xammal, qablaşdırma, istehsal enerjisi və çatdırılma komissiyası kimi satış həcmi ilə birbaşa artıb-azalan xərclərdir.',
    businessMeaning: {
      en: 'Whenever variable energy or raw input costs jump 30%, contribution margin per unit compresses immediately unless offset by efficiency or repricing.',
      tr: 'Değişken enerji veya hammadde maliyetleri %30 sıçradığında verimlilik ya da fiyat güncellemesi yapılmazsa birim katkı marjı anında daralır.',
      az: 'Enerji və ya xammal xərcləri 30% artdıqda səmərəlilik və ya qiymət yeniləməsi edilməsə, vahid marja dərhal sıxılır.',
    },
  },
  'margin-compression': {
    id: 'margin-compression',
    termEn: 'Margin Compression',
    termTr: 'Kâr Marjı Daralması',
    termAz: 'Marja Sıxılması',
    category: 'Financial Analysis',
    definitionEn:
      'The narrowing gap between selling prices and input costs when electricity, rent, or material expenses climb faster than prices can be raised.',
    definitionTr:
      'Elektrik, kira veya hammadde maliyetlerinin satış fiyatlarından daha hızlı artması nedeniyle kâr marjının sıkışıp daralmasıdır.',
    definitionAz:
      'Elektrik, icarə və xammal xərclərinin satış qiymətlərindən daha sürətli artması nəticəsində mənfəət marjasının daralmasıdır.',
    businessMeaning: {
      en: 'The silent killer of high-volume SMEs: sales revenue can grow 50% nominally while real operating profit shrinks toward zero.',
      tr: 'Yüksek cirolu KOBİ’lerin sessiz tehlikesidir: nominal ciro %50 büyürken reel faaliyet kârı sıfıra doğru eriyebilir.',
      az: 'Yüksək dövriyyəli KOB-ların gizli təhlükəsidir: nominal satış 50% artsa da, real əməliyyat mənfəəti sıfıra enə bilər.',
    },
  },
  'energy-efficiency': {
    id: 'energy-efficiency',
    termEn: 'Energy Efficiency Investment',
    termTr: 'Enerji Verimliliği Yatırımı',
    termAz: 'Enerji Səmərəliliyi İnvestisiyası',
    category: 'Corporate Finance',
    definitionEn:
      'Upgrading cold-storage insulation, inverter compressors, or roasting burners to permanently lower kilowatt consumption per unit produced.',
    definitionTr:
      'Üretilen birim başına elektrik tüketimini kalıcı olarak azaltmak için soğuk hava yalıtımı veya verimli ekipman yatırımı yapmaktır.',
    definitionAz:
      'Məhsul vahidinə düşən elektrik sərfiyyatını daimi azaltmaq üçün soyuducu izolyasiyası və səmərəli avadanlığa sərmayə qoymaqdır.',
    businessMeaning: {
      en: 'Typically pays back within 9–14 months during tariff spikes, turning a volatile recurring utility bill into a durable margin advantage.',
      tr: 'Tarife artışlarında genellikle 9–14 ayda kendini amorti ederek oynak fatura yükünü kalıcı bir marj avantajına çevirir.',
      az: 'Tarif artımları dövründə adətən 9–14 aya özünü doğruldur və dəyişkən enerji xərcini daimi marja üstünlüyünə çevirir.',
    },
  },
  'opportunity-cost': {
    id: 'opportunity-cost',
    termEn: 'Opportunity Cost',
    termTr: 'Fırsat Maliyeti',
    termAz: 'Alternativ Xərc',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'The value of the next best alternative foregone when choosing how to deploy scarce cash—such as locking cash in 6 months of packaging versus earning high deposit yield or keeping liquidity.',
    definitionTr:
      'Kıt nakdin bir alana bağlanmasıyla (ör. 6 aylık stok alımı) vazgeçilen en iyi alternatif kullanımın (ör. nakit tamponu veya mevduat getirisi) değeridir.',
    definitionAz:
      'Məhdud nağd vəsaiti bir istiqamətə (məs. 6 aylıq ehtiyat alışına) yönəltdikdə imtina edilən ən yaxşı alternativin dəyəridir.',
    businessMeaning: {
      en: 'A 14% supplier cash discount is a bargain only if it exceeds both your storage cost and the liquidity risk of draining the register.',
      tr: '%14 peşin tedarikçi iskontosu, ancak stok taşıma maliyetini ve kasayı boşaltma riskini fazlasıyla aşıyorsa gerçek bir fırsattır.',
      az: '14%-lik nağd təchizatçı endirimi yalnız saxlama xərcini və kassanın boşalma riskini üstələdikdə həqiqi fürsət sayılır.',
    },
  },
  'trade-discount': {
    id: 'trade-discount',
    termEn: 'Cash Trade Discount',
    termTr: 'Peşin Ticari İskonto',
    termAz: 'Nağd Ticarət Endirimi',
    category: 'Corporate Finance',
    definitionEn:
      'A price reduction granted by a wholesaler in exchange for immediate cash settlement instead of deferred check or invoice terms.',
    definitionTr:
      'Toptancının vadeli çek veya açık hesap yerine anında peşin ödeme karşılığında uyguladığı doğrudan fiyat indirimidir.',
    definitionAz:
      'Topdansatıcının müddətli çek əvəzinə dərhal nağd ödəniş müqabilində verdiyi birbaşa qiymət endirimidir.',
    businessMeaning: {
      en: 'Liquid SMEs earn outsized returns during tight-credit cycles by buying distressed suppliers’ stock at deep cash discounts.',
      tr: 'Kredi sıkışıklığında nakdi güçlü KOBİ’ler peşin iskonto fırsatlarıyla rakiplerinden çok daha düşük birim maliyet yakalar.',
      az: 'Kredit sıxıntısı dövründə nağd ehtiyatı güclü olan KOB-lar nağd endirimlərlə rəqiblərdən xeyli ucuz xammal alır.',
    },
  },
  'inventory-holding-cost': {
    id: 'inventory-holding-cost',
    termEn: 'Inventory Holding Cost',
    termTr: 'Stok Taşıma Maliyeti',
    termAz: 'Ehtiyat Saxlama Xərci',
    category: 'Corporate Finance',
    definitionEn:
      'The combined expense of storing excess inventory—including warehouse space, spoilage/shelf-life loss, insurance, and tied-up capital.',
    definitionTr:
      'Fazla stoğu elde tutmanın depo kirası, bozulma/raf ömrü kaybı, sigorta ve bağlı sermaye maliyetinden oluşan toplam yüküdür.',
    definitionAz:
      'Artıq ehtiyatı saxlamağın anbar xərci, xarab olma/yararlılıq itkisi, sığorta və dondurulmuş kapital xərcindən ibarət cəmidir.',
    businessMeaning: {
      en: 'For artisanal food and coffee, over-buying bulk stock to beat inflation can backfire if freshness degrades before sale.',
      tr: 'Gıda ve kahve gibi ürünlerde enflasyondan kaçmak için aşırı stok yapmak, tazelik kaybı nedeniyle ters tepebilir.',
      az: 'Ərzaq və qəhvə sektorunda inflyasiyadan qorunmaq üçün həddən artıq ehtiyat yığmaq məhsul təzəliyi itdikdə zərər gətirə bilər.',
    },
  },
  'regulatory-compliance': {
    id: 'regulatory-compliance',
    termEn: 'Regulatory Compliance',
    termTr: 'Mevzuat ve Zabıta Uyumu',
    termAz: 'Tənzimləmə Uyğunluğu',
    category: 'Risk & Credit',
    definitionEn:
      'Adhering to municipal hygiene, food-safety labeling, fire-code, and licensing rules governing commercial workshops and retail storefronts.',
    definitionTr:
      'Ticari atölye ve mağazaların tabi olduğu belediye hijyen, gıda etiketleme, yangın ve ruhsat yönetmeliklerine tam uyum sağlamaktır.',
    definitionAz:
      'İstehsalat və ticarət obyektlərinin sanitar-gigiyena, qablaşdırma, təhlükəsizlik və lisenziya qaydalarına tam əməl etməsidir.',
    businessMeaning: {
      en: 'Treating hygiene and licensing upgrades proactively prevents sudden municipal sealing orders and builds B2B hotel/supermarket eligibility.',
      tr: 'Hijyen ve ruhsat standartlarını proaktif karşılamak ani mühürleme riskini önler ve kurumsal otel/market tedarikinin kapısını açar.',
      az: 'Gigiyena və lisenziya tələblərini vaxtında yerinə yetirmək qəfil bağlanma riskini önləyir və iri B2B müqavilələrə yol açır.',
    },
  },
  'fixed-cost': {
    id: 'fixed-cost',
    termEn: 'Fixed Cost',
    termTr: 'Sabit Maliyet',
    termAz: 'Sabit Xərc',
    category: 'Financial Analysis',
    definitionEn:
      'Recurring obligations (such as lease rent, licensing upgrades, and base salaries) that must be paid regardless of how many units are sold.',
    definitionTr:
      'Satış hacminden bağımsız olarak her ay ödenmesi gereken kira, ruhsat yenileme ve temel maaş gibi değişmez giderlerdir.',
    definitionAz:
      'Satış həcmindən asılı olmayaraq hər ay ödənilməli olan icarə, lisenziya və əsas maaş kimi dəyişməz xərclərdir.',
    businessMeaning: {
      en: 'Every new fixed cost raises your monthly break-even sales threshold—making lean fixed-cost discipline vital during economic turbulence.',
      tr: 'Eklenen her sabit gider aylık başabaş satış eşiğini yükseltir; dalgalı dönemlerde yalın sabit gider disiplini hayati önem taşır.',
      az: 'Hər əlavə sabit xərc aylıq zərərsizlik həddini qaldırır; qeyri-sabit dövrlərdə sabit xərclərə nəzarət həlledicidir.',
    },
  },
  'payment-friction': {
    id: 'payment-friction',
    termEn: 'Payment Friction',
    termTr: 'Ödeme Sürtünmesi',
    termAz: 'Ödəniş Sürtünməsi',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'Any delay, outage, or extra step at checkout (such as downed POS terminals or manual IBAN typing) that causes shoppers to abandon their purchase.',
    definitionTr:
      'POS arızası veya manuel IBAN girişi gibi kasa anında süreci yavaşlatıp müşterinin alışverişten vazgeçmesine yol açan engellerdir.',
    definitionAz:
      'POS nasazlığı və ya əl ilə IBAN yığılması kimi kassa prosesini ləngidib müştərinin alışdan imtina etməsinə səbəb olan maneələrdir.',
    businessMeaning: {
      en: 'Keeping backup QR/FAST transfer signs and secondary mobile POS terminals slashes abandoned baskets during weekend peaks.',
      tr: 'Yedek mobil POS ve hazır karekod/FAST panoları bulundurmak, hafta sonu yoğunluğunda satış kaybını en aza indirir.',
      az: 'Ehtiyat mobil POS və hazır QR ödəniş lövhələri saxlamaq həftəsonu sıxlığında satış itkisini minimuma endirir.',
    },
  },
  'operational-resilience': {
    id: 'operational-resilience',
    termEn: 'Operational Resilience',
    termTr: 'Operasyonel Dayanıklılık',
    termAz: 'Əməliyyat Dayanıqlığı',
    category: 'Risk & Credit',
    definitionEn:
      'A business’s ability to keep serving customers and processing payments smoothly during infrastructure outages, logistics delays, or supplier shocks.',
    definitionTr:
      'Altyapı kesintileri, lojistik gecikmeler veya tedarikçi şokları sırasında işletmenin satış ve hizmet akışını kesintisiz sürdürebilme gücüdür.',
    definitionAz:
      'İnfrastruktur kəsintiləri, logistika gecikmələri və ya təchizat şokları zamanı biznesin fasiləsiz fəaliyyət göstərmə qabiliyyətidir.',
    businessMeaning: {
      en: 'Simple redundancies (backup payment bank, dual raw-bean suppliers) cost little yet save full weekends of peak revenue.',
      tr: 'Yedek banka POS’u ve çift tedarikçi gibi düşük maliyetli önlemler, en yoğun hafta sonu cirosunu kurtarır.',
      az: 'Ehtiyat bank POS-u və ikiqat təchizatçı kimi sadə tədbirlər ən gəlirli günlərin dövriyyəsini xilas edir.',
    },
  },
  'conversion-rate': {
    id: 'conversion-rate',
    termEn: 'Conversion Rate',
    termTr: 'Satış Dönüşüm Oranı',
    termAz: 'Satış Konversiya Nisbəti',
    category: 'Financial Analysis',
    definitionEn:
      'The percentage of store visitors or online browsers who complete a paid purchase rather than walking out empty-handed.',
    definitionTr:
      'Mağazaya giren veya çevrimiçi vitrine bakan ziyaretçilerin fiilen ödeme yaparak müşteriye dönüşme oranıdır.',
    definitionAz:
      'Mağazaya daxil olan və ya onlayn baxan ziyarətçilərin real ödəniş edərək alıcıya çevrilmə faizidir.',
    businessMeaning: {
      en: 'Long queues or payment outages crush conversion rates even when storefront marketing brings record foot traffic.',
      tr: 'Pazarlama rekor ziyaretçi getirse bile uzun kasa kuyruğu veya POS kesintisi satış dönüşüm oranını hızla düşürür.',
      az: 'Marketinq rekord müştəri gətirsə belə, uzun növbə və ya POS kəsintisi konversiya nisbətini kəskin aşağı salır.',
    },
  },
  'customs-clearance': {
    id: 'customs-clearance',
    termEn: 'Customs Clearance',
    termTr: 'Gümrükleme Süreci',
    termAz: 'Gömrük Rəsmiləşdirilməsi',
    category: 'FX & Treasury',
    definitionEn:
      'Official border inspection and document approval (HS codes, origin certificates, phytosanitary paperwork) required before export cargo crosses international borders.',
    definitionTr:
      'İhracat yükünün uluslararası sınırdan geçebilmesi için GTİP kodu, menşe şahadetnamesi ve gıda uygunluk belgelerinin gümrükten onaylanması sürecidir.',
    definitionAz:
      'İxrac yükünün sərhəddən keçməsi üçün XİF MN kodu, mənşə sertifikatı və qida uyğunluq sənədlərinin gömrükdə təsdiqlənməsi prosesidir.',
    businessMeaning: {
      en: 'A single paperwork mismatch at Kapıkule locks up inventory, triggers demurrage fees, and delays hard-currency settlement.',
      tr: 'Kapıkule’deki tek bir evrak uyumsuzluğu stoğu kilitler, bekleme ücreti doğurur ve döviz tahsilatını geciktirir.',
      az: 'Sərhəddəki bir sənəd uyğunsuzluğu malı saxlayır, əlavə saxlanma haqqı yaradır və valyuta daxilolmasını gecikdirir.',
    },
  },
  'working-capital-lockup': {
    id: 'working-capital-lockup',
    termEn: 'Working Capital Lock-up',
    termTr: 'İşletme Sermayesi Kilitlenmesi',
    termAz: 'İşçi Kapitalının Bloklanması',
    category: 'Corporate Finance',
    definitionEn:
      'Cash trapped inside stalled transit inventory, delayed customs shipments, or frozen VAT/receivables—unavailable to pay ongoing workshop bills.',
    definitionTr:
      'Gümrükte bekleyen sevkiyat, yavaş dönen stok veya blokeli alacaklar içinde hapsolarak günlük giderlerde kullanılamayan işletme nakdidir.',
    definitionAz:
      'Gömrükdə ləngiyən yük, gec satılan ehtiyat və ya bloklanmış ödənişlərdə qalaraq cari xərclərə yönəldilə bilməyən dövriyyə vəsaitidir.',
    businessMeaning: {
      en: 'Cross-border scaling increases working capital lock-up; exporters must size cash buffers for transit and customs delays.',
      tr: 'Sınır ötesi büyüme işletme sermayesi kilitlenmesini artırır; ihracatçılar gümrük ve transit gecikmelerine karşı nakit payı ayırmalıdır.',
      az: 'Xaricə genişlənmə dövriyyə vəsaitinin bloklanmasını artırır; ixracatçılar gömrük və daşıma gecikmələri üçün nağd bufer saxlamalıdır.',
    },
  },
};
