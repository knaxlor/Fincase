import type { QuarterDefinition } from '../types/simulator';

export const SCENARIO_4_QUARTERS: QuarterDefinition[] = [
  // ==========================================================================
  // YEAR 1 (Q1 – Q4): REPLACEMENT COST TRAP, POS COMMISSIONS & RENT SHOCK
  // ==========================================================================
  {
    quarterNumber: 1,
    year: 1,
    quarterOfYear: 1,
    label: 'Y1 • Q1',
    theme: {
      en: 'The Replacement Cost Illusion',
      tr: 'Yerine Koyma Maliyeti Yanılsaması',
      az: 'Əvəzetmə Dəyəri İllüziyası',
    },
    macroBaseline: {
      monthlyOverhead: 145,
      posCommissionPct: 3.1,
      inventoryDays: 42,
      loanAprPct: 54.0,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'sme-y1-q1-replacement-cost',
        speakerId: 'mehmet',
        title: {
          en: 'The Replacement Cost Illusion',
          tr: 'Yerine Koyma Maliyeti Yanılsaması',
          az: 'Əvəzetmə Dəyəri İllüziyası',
        },
        situation: {
          en: 'The aroma of freshly roasted İzmir specialty coffee fills your Alsancak shop while the cash register rings non-stop. Then Mali Müşavir Mehmet Bey sets down his tea glass gravely: “Don’t let the full drawer fool you, {player}. Green beans and kraft bags just jumped 22% at Toptancı Cevdet—your shelf [[markup-pricing|Markup Pricing]] shows [[nominal-vs-real|Nominal vs. Real Profit]], not [[replacement-cost|Replacement Cost]]. Every bag you sell today shrinks your stock!”',
          tr: 'Alsancak’taki kavurma atölyenizde taze kahve kokusu yükselirken kasa durmadan çalıyor. Mali Müşavir Mehmet Bey çayını bırakıp defteri önüne sürüyor: “Dolu kasaya aldanma {player}. Toptancı Cevdet’te çekirdek ve ambalaj %22 zamlandı—mevcut [[markup-pricing|Markup Fiyatlaman]] [[nominal-vs-real|Nominal Kâr]] gösteriyor ama [[replacement-cost|Yerine Koyma Maliyetini]] karşılamıyor. Bugün sattığın her paket stoğunu eritiyor!”',
          az: 'İzmirdəki qəhvə emalatxananızda kassa dayanmadan işləyir. Mühasib Mehmet Bəy çayını kənara qoyub ciddi xəbərdarlıq edir: “Dolu kassaya aldanma, {player}. Topdansatıcı Cövdətdə xammal 22% bahalaşıb—cari [[markup-pricing|Qiymətləndirmən]] [[nominal-vs-real|Nominal Mənfəət]] göstərir, amma [[replacement-cost|Əvəzetmə Dəyərini]] ödəmir. Bu gün satdığın hər paket ehtiyatını əridir!”',
        },
        marketSignal: {
          en: 'SUPPLIER LIST +22% · SHELF PRICE LAGGING · RESTOCK DEFICIT WARNING',
          tr: 'TEDARİKÇİ ZAMMI +%22 · RAF FİYATI GERİDE · STOK ERİME UYARISI',
          az: 'TƏCHİZATÇI ARTIMI +22% · RƏF QİYMƏTİ GERİDƏ · EHTİYAT ƏRİMƏSİ',
        },
        keyTerms: ['replacement-cost', 'nominal-vs-real', 'markup-pricing'],
        chartData: {
          type: 'bar',
          title: {
            en: 'Per-Kg Coffee Cost vs Shelf Price (₺)',
            tr: 'Kg Başına Maliyet vs Raf Fiyatı (₺)',
            az: '1 Kq Xərc və Rəf Qiyməti (₺)',
          },
          subtitle: {
            en: 'Restocking Margin Turns Negative Without Repricing',
            tr: 'Fiyat Güncellenmezse Yerine Koyma Marjı Eksiye Düşer',
            az: 'Qiymət Yenilənməsə Əvəzetmə Marjası Mənfiyə Düşür',
          },
          unit: '₺',
          points: [
            { label: { en: 'Old Cost', tr: 'Eski Mal.', az: 'Köhnə Xərc' }, value: 340 },
            { label: { en: 'Shelf Price', tr: 'Raf Fiyatı', az: 'Rəf Qiyməti' }, value: 410 },
            { label: { en: 'New Restock', tr: 'Yeni Mal.', az: 'Yeni Xərc' }, value: 415, highlight: true },
          ],
        },
        choices: [
          {
            id: 'sme-q1-a',
            label: 'A',
            title: {
              en: 'Reprice inventory immediately to future Replacement Cost',
              tr: 'Rafları hemen güncel Yerine Koyma Maliyetine göre zamla',
              az: 'Rəfləri dərhal yeni Əvəzetmə Dəyərinə uyğun bahalaşdır',
            },
            description: {
              en: 'Update menus and B2B price lists tonight using [[replacement-cost|Replacement Cost]] [[markup-pricing|Markup Pricing]] to defend real working capital, accepting pushback from regulars.',
              tr: 'Reel sermayeni korumak için menü ve toptan listelerini bu gece [[replacement-cost|Yerine Koyma Maliyetine]] göre güncelle; müdavim tepkisini göze al.',
              az: 'Real kapitalı qorumaq üçün qiymətləri bu gecə [[replacement-cost|Əvəzetmə Dəyərinə]] uyğun yenilə; daimi müştərilərin narazılığını gözə al.',
            },
            effects: { liquidity: 5, profitability: 20, marketTrust: -15, risk: -5 },
            macroEffects: { inventoryDays: 4 },
            feedback: {
              en: 'A few regulars grumble at the sudden sticker shock, yet your real gross margin stays intact and every sold bag cleanly funds its replacement.',
              tr: 'Birkaç müdavim ani etikete sızlanır ancak reel brüt marjınız korunur ve satılan her paket yenisini rahatça yerine koyar.',
              az: 'Bir neçə daimi müştəri qiymət artımından narazı qalsa da, real marjanız qorunur və hər satış yeni malın alışını tam ödəyir.',
            },
            balanceSheetNote: {
              en: 'Breaks the nominal-profit illusion immediately and shields equity from inflation erosion.',
              tr: 'Nominal kâr yanılsamasını anında kırar ve öz sermayeyi enflasyon aşınmasından korur.',
              az: 'Nominal mənfəət illüziyasını dərhal qırır və kapitalı inflyasiya aşınmasından qoruyur.',
            },
            termsUsed: ['replacement-cost', 'markup-pricing', 'nominal-vs-real'],
            addFlags: ['replacement_pricing'],
          },
          {
            id: 'sme-q1-b',
            label: 'B',
            title: {
              en: 'Phase price increases gradually over two months',
              tr: 'Müşteriyi ürkütmemek için zamları iki aya yayarak kademeli yap',
              az: 'Müştəriləri qorumaq üçün qiymət artımını iki aya böl',
            },
            description: {
              en: 'Absorb part of the supplier shock yourself while keeping shelves friendly—earning strong neighborhood goodwill at the cost of thinner real cash margins.',
              tr: 'Tedarikçi zammının bir kısmını geçici olarak sineye çek; çarşıda güçlü müşteri sadakati kazan ama reel kârdan feragat et.',
              az: 'Təchizatçı artımının bir hissəsini öz üzərinə götür; güclü müştəri sadiqliyi qazan, amma real marjadan itir.',
            },
            effects: { liquidity: -10, profitability: -5, marketTrust: 15, risk: 5 },
            macroEffects: { inventoryDays: -4 },
            feedback: {
              en: 'Customers appreciate your fairness and word-of-mouth surges, though Mehmet Bey notes you had to dip into cash reserves to restock the roaster.',
              tr: 'Müşteriler adil yaklaşımınızı takdir eder ve dükkân dolup taşar; ancak Mehmet Bey stoğu yenilerken kasadan ek nakit çıktığını hatırlatır.',
              az: 'Müştərilər ədalətli yanaşmanızı yüksək qiymətləndirir, lakin Mehmet Bəy anbarı yeniləyərkən kassadan əlavə nağd pul getdiyini qeyd edir.',
            },
            balanceSheetNote: {
              en: 'Builds strong customer goodwill, but lagging inflation pass-through compresses real working capital.',
              tr: 'Güçlü müşteri itibarı kazandırır ancak gecikmeli maliyet yansıtması reel işletme sermayesini sıkıştırır.',
              az: 'Güclü müştəri etibarı yaradır, lakin gecikmiş qiymət yeniləməsi dövriyyə vəsaitini sıxır.',
            },
            termsUsed: ['nominal-vs-real', 'replacement-cost'],
          },
          {
            id: 'sme-q1-c',
            label: 'C',
            title: {
              en: 'Deploy cash reserves to bulk-buy raw inventory upfront',
              tr: 'Bir sonraki zamdan önce kasadaki nakitle toplu hammadde stoğu çek',
              az: 'Növbəti bahalaşmadan əvvəl kassadakı pulla topdan xammal ehtiyatı al',
            },
            description: {
              en: 'Convert liquid cash into three months of green beans and packaging before Cevdet’s next price hike—locking in margins while draining your cash cushion.',
              tr: 'Cevdet’in bir sonraki zammı gelmeden kasadaki nakdi üç aylık çekirdek ve ambalaj stoğuna bağla; marjı koru ama nakit tamponunu daralt.',
              az: 'Cövdətin növbəti artımından əvvəl kassadakı pulu üç aylıq xammala bağla; marjanı qoru, amma nağd ehtiyatını daralt.',
            },
            effects: { liquidity: -25, profitability: 15, marketTrust: 5, risk: 10 },
            macroEffects: { inventoryDays: 24 },
            feedback: {
              en: 'Your back warehouse fills floor-to-ceiling with low-cost beans—protecting Q2 margins nicely, though your register now runs uncomfortably thin.',
              tr: 'Arka depo uygun maliyetli çuvallarla tavana kadar dolarak Q2 marjını korur; ancak günlük kasa tamponunuz tehlikeli biçimde incelir.',
              az: 'Anbarınız ucuz xammal kisələri ilə dolub Q2 marjasını qoruyur, lakin gündəlik kassa ehtiyatınız təhlükəli dərəcədə azalır.',
            },
            balanceSheetNote: {
              en: 'Classic inflationary inventory hedge: boosts gross profit, but sharply increases Cash Conversion Cycle and liquidity risk.',
              tr: 'Klasik enflasyonist stok koruması: brüt kârı artırır ama Nakit Dönüşüm Döngüsünü ve likidite riskini büyütür.',
              az: 'Klassik inflyasiya ehtiyat hedcinqi: mənfəəti qoruyur, amma Nağd Çevrilmə Dövrünü uzadıb likvidlik riskini artırır.',
            },
            termsUsed: ['replacement-cost', 'inventory-holding-cost'],
            addFlags: ['bulk_inventory'],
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
      en: 'Bank POS Commissions & Blocked Receivables',
      tr: 'Banka POS Komisyonları ve Blokeli Alacaklar',
      az: 'Bank POS Komissiyaları və Bloklanmış Ödənişlər',
    },
    macroBaseline: {
      posCommissionPct: 3.8,
      loanAprPct: 58.0,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'sme-y1-q2-pos-commissions',
        speakerId: 'nazli',
        title: {
          en: 'Bank POS Commissions & Blocked Receivables',
          tr: 'Banka POS Komisyonları ve Blokeli Alacaklar',
          az: 'Bank POS Komissiyaları və Bloklanmış Ödənişlər',
        },
        situation: {
          en: 'Banka Şube Müdürü Nazlı Hanım visits your shop with revised POS rate sheets: “{player}, over 80% of your shoppers swipe credit cards. Starting Monday, next-day payouts carry a 3.8% [[discount-rate|Discount Rate]]—otherwise your [[receivables|Receivables]] sit on a 35-day settlement block, stretching your [[cash-conversion-cycle|Cash Conversion Cycle]].”',
          tr: 'Banka Şube Müdürü Nazlı Hanım güncellenen POS tarife tablosuyla dükkâna uğruyor: “{player}, müşterilerinin %80’i kredi kartıyla ödüyor. Pazartesiden itibaren ertesi gün geçişte [[discount-rate|İskonto Oranı]] %3,8—ödemek istemezsen [[receivables|Alacakların]] 35 gün blokede bekleyip [[cash-conversion-cycle|Nakit Dönüşüm Döngünü]] uzatacak.”',
          az: 'Bank filial müdiri Nazlı Xanım yeni POS tarifləri ilə gəlir: “{player}, müştərilərin 80%-i kartla ödəyir. Bazar ertəsindən etibarən ertəsi gün ödənişdə [[discount-rate|Diskont Dərəcəsi]] 3.8% olacaq—əks halda [[receivables|Debitor Ödənişlərin]] 35 gün blokda qalıb [[cash-conversion-cycle|Nağd Çevrilmə Dövrünü]] uzadacaq.”',
        },
        marketSignal: {
          en: 'CARD SHARE 82% · NEXT-DAY POS FEE 3.8% · ZERO-FEE BLOCK: 35 DAYS',
          tr: 'KART PAYI %82 · ERTESİ GÜN POS %3,8 · SIFIR KOMİSYON BLOKE: 35 GÜN',
          az: 'KART PAYI 82% · ERTƏSİ GÜN POS 3.8% · KOMİSSİYASIZ BLOK: 35 GÜN',
        },
        keyTerms: ['receivables', 'discount-rate', 'cash-conversion-cycle'],
        chartData: {
          type: 'bar',
          title: {
            en: 'POS Payout Delay vs Effective Cost (%)',
            tr: 'POS Vade Seçenekleri & Etkin Maliyet (%)',
            az: 'POS Seçimləri və Effektiv Xərc (%)',
          },
          unit: '%',
          points: [
            { label: { en: '35D Block', tr: '35G Bloke', az: '35G Blok' }, value: 4.9, highlight: true },
            { label: { en: 'Next-Day', tr: 'Ertesi Gün', az: 'Ertəsi Gün' }, value: 3.8 },
            { label: { en: 'IBAN/Cash', tr: 'Nakit/IBAN', az: 'Nağd/IBAN' }, value: 2.5 },
          ],
        },
        choices: [
          {
            id: 'sme-q2-a',
            label: 'A',
            title: {
              en: 'Accept the 35-day POS settlement block to avoid bank fees',
              tr: 'Komisyon ödememek için 35 günlük POS blokesini kabul et',
              az: 'Komissiya ödəməmək üçün 35 günlük POS blokunu qəbul et',
            },
            description: {
              en: 'Keep full invoice value on paper by waiting 35 days for bank settlement—preserving nominal margin while severely squeezing weekly cash flow.',
              tr: 'Banka komisyonu ödemeden tam tutarı 35 gün sonra tahsil et; nominal marjı koru ama haftalık nakit akışını sıkıştır.',
              az: 'Bank komissiyası ödəmədən tam məbləği 35 gün sonra al; nominal marjanı qoru, amma həftəlik nağd axını sıx.',
            },
            effects: { liquidity: -20, profitability: 10, marketTrust: 0, risk: -5 },
            macroEffects: { posCommissionPct: 0.4, inventoryDays: 8 },
            feedback: {
              en: 'You dodge bank fees on paper, yet waiting over a month for daily register receipts forces painful juggling whenever supplier bills come due.',
              tr: 'Kâğıt üzerinde komisyondan kurtulursunuz ancak günlük satışların bir aydan uzun süre blokede kalması tedarikçi ödemelerinde kasanızı zorlar.',
              az: 'Kağız üzərində komissiyadan qaçırsınız, amma bir aydan çox gözləmək təchizatçı ödənişlərində kassanı sıxışdırır.',
            },
            balanceSheetNote: {
              en: 'Lengthens Accounts Receivable days sharply; in high inflation, 35 days of waiting often erodes more real purchasing power than the fee.',
              tr: 'Alacak tahsil süresini sertçe uzatır; yüksek enflasyonda 35 günlük bekleme çoğu zaman komisyondan daha fazla reel değer kaybettirir.',
              az: 'Debitor müddətini kəskin uzadır; yüksək inflyasiyada 35 gün gözləmək əksər hallarda komissiyadan baha başa gəlir.',
            },
            termsUsed: ['receivables', 'cash-conversion-cycle'],
          },
          {
            id: 'sme-q2-b',
            label: 'B',
            title: {
              en: 'Take next-day POS payouts and absorb the 3.8% commission',
              tr: 'Ertesi gün POS geçişini seç ve %3,8 komisyonu sineye çek',
              az: 'Ertəsi gün POS ödənişini seç və 3.8% komissiyanı qəbul et',
            },
            description: {
              en: 'Pay the bank’s 3.8% [[discount-rate|Discount Rate]] to turn card sales into spendable cash every morning, keeping checkout effortless for shoppers.',
              tr: 'Kart satışlarını her sabah nakde çevirmek için %3,8 [[discount-rate|İskonto Oranını]] öde; kasada müşteri deneyimini kusursuz tut.',
              az: 'Kart satışlarını hər səhər nağda çevirmək üçün 3.8% [[discount-rate|Diskont Dərəcəsini]] ödə; kassa xidmətini rahat saxla.',
            },
            effects: { liquidity: 15, profitability: -10, marketTrust: 5, risk: 0 },
            macroEffects: { posCommissionPct: 3.8 },
            feedback: {
              en: 'Fresh cash hits your account every dawn and checkout stays seamless—though 3.8% off top-line revenue quietly eats a hefty slice of net profit.',
              tr: 'Her sabah hesabınıza taze nakit geçer ve kasa akıcı kalır; ancak cirodan kesilen %3,8 net kârınızdan ciddi bir pay götürür.',
              az: 'Hər səhər hesabınıza nağd vəsait daxil olur və kassa rahat işləyir; lakin 3.8% komissiya xalis mənfəətdən böyük pay aparır.',
            },
            balanceSheetNote: {
              en: 'Immediate liquidity protection at a predictable financial-expense cost.',
              tr: 'Öngörülebilir finansman gideri karşılığında anlık likidite güvencesi sağlar.',
              az: 'Proqnozlaşdırılan maliyyə xərci müqabilində dərhal likvidlik təhlükəsizliyi yaradır.',
            },
            termsUsed: ['discount-rate', 'receivables'],
          },
          {
            id: 'sme-q2-c',
            label: 'C',
            title: {
              en: 'Offer a 5% cash / FAST IBAN discount for instant liquidity',
              tr: 'Anlık nakit için nakit / FAST IBAN ödemelerine %5 indirim sun',
              az: 'Dərhal likvidlik üçün nağd / IBAN ödənişlərə 5% endirim təklif et',
            },
            description: {
              en: 'Post a clean QR/IBAN counter sign rewarding instant transfers—splitting bank savings with loyal customers to compress your [[cash-conversion-cycle|Cash Conversion Cycle]].',
              tr: 'Tezgâha şık bir karekod/FAST tabelası koy; banka maliyetini müşterinle paylaşarak [[cash-conversion-cycle|Nakit Dönüşüm Döngünü]] hızlandır.',
              az: 'Kassaya səliqəli QR/IBAN lövhəsi qoy; bank qənaətini müştəri ilə bölüşərək [[cash-conversion-cycle|Nağd Çevrilmə Dövrünü]] sürətləndir.',
            },
            effects: { liquidity: 15, profitability: -5, marketTrust: 10, risk: -5 },
            macroEffects: { posCommissionPct: 2.4 },
            feedback: {
              en: 'Half your daily regulars switch gladly to instant FAST transfers or cash—filling your register immediately while delighting budget-conscious buyers.',
              tr: 'Günlük müdavimlerin yarısı memnuniyetle FAST veya nakde geçer; hem kasanız anında dolar hem müşteriler indirime sevinir.',
              az: 'Daimi müştərilərin yarısı məmnuniyyətlə nağd və ya ani köçürməyə keçir; həm kassanız dolur, həm müştərilər razı qalır.',
            },
            balanceSheetNote: {
              en: 'Smart payment-mix optimization: shares intermediary fees with buyers to boost both liquidity and loyalty.',
              tr: 'Akıllı ödeme karması optimizasyonu: aracı maliyetini müşteriyle paylaşarak hem likiditeyi hem sadakati güçlendirir.',
              az: 'Ağıllı ödəniş optimallaşdırması: vasitəçi xərcini müştəri ilə bölüşərək həm likvidliyi, həm sadiqliyi artırır.',
            },
            termsUsed: ['cash-conversion-cycle', 'discount-rate'],
            addFlags: ['cash_incentive'],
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
      en: 'Commercial Lease Renewal & Landlord Ultimatum',
      tr: 'Ticari Kira Yenilemesi ve Mülk Sahibi Ültimatomu',
      az: 'Kommersiya İcarəsi və Mülk Sahibinin Ultimatumu',
    },
    macroBaseline: {
      monthlyOverhead: 195,
      loanAprPct: 60.0,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'sme-y1-q3-lease-shock',
        speakerId: 'mehmet',
        title: {
          en: 'Commercial Lease Renewal & Landlord Ultimatum',
          tr: 'Ticari Kira Yenilemesi ve Mülk Sahibi Ültimatomu',
          az: 'Kommersiya İcarəsi və Mülk Sahibinin Ultimatumu',
        },
        situation: {
          en: 'Your five-year main-street lease expires right before peak autumn season, and the landlord slides a 90% rent hike across the counter—or eviction notice. Mehmet Bey warns quietly: “Don’t fall for the [[sunk-cost|Sunk Cost]] of our marble counter, {player}. Accepting a 90% jump in [[fixed-overhead|Fixed Overhead]] spikes your [[operating-leverage|Operating Leverage]] dangerously.”',
          tr: 'Ana caddedeki beş yıllık kira sözleşmeniz tam yoğun sezon öncesi doluyor ve mülk sahibi %90 zamlı yeni kontratı uzatıyor—ya da tahliye ihtarı. Mehmet Bey fısıldıyor: “{player}, dekorasyona harcadığımız [[sunk-cost|Batık Maliyete]] takılma. [[fixed-overhead|Sabit Giderlerde]] %90 sıçrama [[operating-leverage|Faaliyet Kaldıracını]] tehlikeli biçimde büyütür.”',
          az: 'Əsas küçədəki beşillik icarə müqaviləniz pik mövsüm ərəfəsində bitir və mülk sahibi 90% artım tələb edir. Mehmet Bəy pıçıldayır: “{player}, təmirə xərclənən [[sunk-cost|Batmış Xərcə]] ilişib qalma. [[fixed-overhead|Sabit Xərclərin]] 90% artması [[operating-leverage|Əməliyyat Kaldıracını]] təhlükəli həddə qaldırır.”',
        },
        marketSignal: {
          en: 'LANDLORD DEMAND: +90% RENT · PEAK SEASON IN 3 WEEKS · LEASE EXPIRING',
          tr: 'MÜLK SAHİBİ TALEBİ: +%90 KİRA · SEZONA 3 HAFTA · KONTRAT BİTİYOR',
          az: 'MÜLK SAHİBİ TƏLƏBİ: +90% İCARƏ · PİK MÖVSÜMƏ 3 HƏFTƏ · MÜQAVİLƏ BİTİR',
        },
        keyTerms: ['fixed-overhead', 'operating-leverage', 'sunk-cost'],
        chartData: {
          type: 'bar',
          title: {
            en: 'Monthly Storefront Overhead Options (₺k)',
            tr: 'Aylık Dükkân Sabit Gider Seçenekleri (Bin ₺)',
            az: 'Aylıq Sabit Xərc Seçimləri (Min ₺)',
          },
          unit: 'k',
          points: [
            { label: { en: 'Old Rent', tr: 'Eski Kira', az: 'Köhnə' }, value: 145 },
            { label: { en: 'New +90%', tr: 'Yeni +%90', az: 'Yeni +90%' }, value: 265, highlight: true },
            { label: { en: 'Back St.', tr: 'Atölye', az: 'Emalatxana' }, value: 115 },
          ],
        },
        choices: [
          {
            id: 'sme-q3-a',
            label: 'A',
            title: {
              en: 'Negotiate a hybrid lower base rent + revenue-share lease',
              tr: 'Daha düşük taban kira + ciro paylı hibrit kontrat müzakere et',
              az: 'Aşağı baza icarə + dövriyyə paylı hibrid müqavilə bağla',
            },
            description: {
              en: 'Convert dangerous [[fixed-overhead|Fixed Overhead]] into variable turnover rent—aligning incentives with your landlord and capping downside [[operating-leverage|Operating Leverage]].',
              tr: 'Ağır [[fixed-overhead|Sabit Gideri]] ciroya bağlı değişken kiraya çevir; mülk sahibiyle riski paylaş ve [[operating-leverage|Faaliyet Kaldıracını]] sınırla.',
              az: 'Ağır [[fixed-overhead|Sabit Xərci]] dövriyyəyə bağlı dəyişən icarəyə çevir; riski mülk sahibi ilə bölüş və [[operating-leverage|Əməliyyat Kaldıracını]] cilovla.',
            },
            effects: { liquidity: -5, profitability: -5, marketTrust: 10, risk: -5 },
            macroEffects: { monthlyOverhead: -25 },
            feedback: {
              en: 'Your landlord agrees to a modest base rent plus 4% of monthly register sales—preserving your prime corner location while protecting you in slow months.',
              tr: 'Mülk sahibi makul taban kira artı %4 ciro payına razı olur; hem köşe konumunuz korunur hem durgun aylarda nefes alırsınız.',
              az: 'Mülk sahibi mülayim baza icarə və 4% dövriyyə payına razılaşır; həm mərkəzi yeriniz qorunur, həm zəif aylarda risk azalır.',
            },
            balanceSheetNote: {
              en: 'Risk-sharing lease structure lowers break-even threshold and stabilizes operating cash flow.',
              tr: 'Risk paylaşımlı kira yapısı başabaş noktasını düşürür ve faaliyet nakit akışını dengeler.',
              az: 'Risk bölüşən icarə strukturu zərərsizlik həddini endirir və pul axınını sabitləşdirir.',
            },
            termsUsed: ['fixed-overhead', 'operating-leverage'],
            addFlags: ['hybrid_lease'],
          },
          {
            id: 'sme-q3-b',
            label: 'B',
            title: {
              en: 'Relocate to a larger back-street workshop for B2B & online',
              tr: 'Daha geniş, ucuz ara sokak atölyesine taşınıp B2B ve online’a odaklan',
              az: 'Daha geniş və ucuz emalatxanaya köçüb B2B və onlayna yönəl',
            },
            description: {
              en: 'Walk away from the [[sunk-cost|Sunk Cost]] of the old storefront, slash [[fixed-overhead|Fixed Overhead]], and triple roasting capacity for wholesale & e-commerce.',
              tr: 'Eski dekorasyonun [[sunk-cost|Batık Maliyetini]] geride bırak; [[fixed-overhead|Sabit Gideri]] sertçe düşür ve toptan/online için kapasiteyi üçe katla.',
              az: 'Köhnə təmirin [[sunk-cost|Batmış Xərcini]] geridə qoy; [[fixed-overhead|Sabit Xərci]] kəskin azaldıb topdan və onlayn üçün istehsalı üçqat artır.',
            },
            effects: { liquidity: -15, profitability: 15, marketTrust: -10, risk: 0 },
            macroEffects: { monthlyOverhead: -75 },
            feedback: {
              en: 'Moving costs pinch cash and casual foot-traffic shoppers miss the corner spot, yet slashing rent transforms unit profitability overnight.',
              tr: 'Taşınma masrafı kasayı hafif zorlar ve ayaküstü müşteriler azalır; ancak kiranın düşmesi birim kârlılığı bir gecede sıçratır.',
              az: 'Köçmə xərci kassanı bir qədər sıxsa da, icarənin kəskin enməsi vahid mənfəətliliyi dərhal yüksəldir.',
            },
            balanceSheetNote: {
              en: 'Rational refusal of sunk-cost bias cuts fixed costs permanently and unlocks scalable B2B production.',
              tr: 'Batık maliyet tuzağını aşarak sabit giderleri kalıcı düşürür ve ölçeklenebilir B2B üretiminin önünü açar.',
              az: 'Batmış xərc tələsindən çıxaraq sabit xərcləri daimi azaldır və miqyaslanan B2B istehsalına yol açır.',
            },
            termsUsed: ['sunk-cost', 'fixed-overhead'],
            addFlags: ['b2b_pivot_y2'],
          },
          {
            id: 'sme-q3-c',
            label: 'C',
            title: {
              en: 'Sign the high rent and launch an upscale flagship line',
              tr: 'Yüksek kirayı imzala ve gideri karşılayacak premium amiral ürün serisi çıkar',
              az: 'Yüksək icarəni imzala və xərci ödəmək üçün premium seriya burax',
            },
            description: {
              en: 'Keep the prestigious boulevard address and raise average basket size with luxury gift tins and single-origin tastings—betting big on high [[operating-leverage|Operating Leverage]].',
              tr: 'Prestijli bulvar adresini koru; lüks hediye kutuları ve özel kavrumlarla sepet ortalamasını yükseltip yüksek [[operating-leverage|Faaliyet Kaldıracına]] oyna.',
              az: 'Prestijli küçə ünvanını saxla; lüks hədiyyə dəstləri ilə orta çeki böyüdüb yüksək [[operating-leverage|Əməliyyat Kaldıracına]] risk et.',
            },
            effects: { liquidity: -10, profitability: 10, marketTrust: 5, risk: 15 },
            macroEffects: { monthlyOverhead: 65 },
            feedback: {
              en: 'Premium gift tins fly off the marble display and elevate brand prestige, yet every slow rainy weekday now feels heavy under the massive monthly lease.',
              tr: 'Premium kutular büyük ilgi görüp marka algısını uçurur; ancak yağmurlu durgun günlerde ağır aylık kira baskısı hissedilir.',
              az: 'Premium seriya böyük maraq görür və brend nüfuzunu artırır, lakin zəif satış günlərində ağır icarə yükü təzyiq yaradır.',
            },
            balanceSheetNote: {
              en: 'High-reward, high-overhead positioning—amplifies upside when foot traffic is booming, magnifies burn if demand dips.',
              tr: 'Yüksek getiri, yüksek sabit gider stratejisi—talep canlıyken kârı büyütür, yavaşlamada riski artırır.',
              az: 'Yüksək gəlir və yüksək sabit xərc strategiyası—tələb güclü olanda qazandırır, zəiflədikdə riski böyüdür.',
            },
            termsUsed: ['operating-leverage', 'brand-equity'],
            addFlags: ['flagship_retail_y2'],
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
      en: 'Year-1 Provisional Tax & KOSGEB Expansion Grant',
      tr: '1. Yıl Geçici Vergi ve KOSGEB Modernizasyon Hibesi',
      az: '1-ci İl Vergi Ödənişi və KOB İnkişaf Qrantı',
    },
    macroBaseline: {
      loanAprPct: 62.0,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'sme-y1-q4-tax-kosgeb',
        speakerId: 'nazli',
        title: {
          en: 'Year-1 Provisional Tax & KOSGEB Expansion Grant',
          tr: '1. Yıl Geçici Vergi ve KOSGEB Modernizasyon Hibesi',
          az: '1-ci İl Vergi Ödənişi və KOB İnkişaf Qrantı',
        },
        situation: {
          en: 'December ledger closings arrive alongside Q4 Provisional Tax (Geçici Vergi). Nazlı Hanım slides a glossy folder across your desk: “{player}, the new KOSGEB machinery & digitalization [[subsidy|Subsidy]] closes Friday—co-financing smart roaster [[capex|Capital Expenditure (CapEx)]] creates a neat [[tax-shield|Tax Shield]]. Or we can clear Cevdet’s post-dated checks—or finance Branch #2.”',
          tr: 'Aralık kapanışıyla birlikte Geçici Vergi takvimi kapıya dayanıyor. Nazlı Hanım masanıza parlak bir dosya uzatıyor: “{player}, KOSGEB makine ve dijitalleşme [[subsidy|Hibesi]] Cuma kapanıyor—eş finansmanlı [[capex|Yatırım (CapEx)]] güzel bir [[tax-shield|Vergi Kalkanı]] sağlar. İstersen tüm vadeli çekleri kapatabilir ya da 2. şubeyi kredilendirebiliriz.”',
          az: 'Dekabr bağlanışı ilə birlikdə rüblük vergi ödənişi yaxınlaşır. Nazlı Xanım masanıza qovluq qoyur: “{player}, KOB avadanlıq və rəqəmsallaşma [[subsidy|Qrantı]] cümə günü bitir—birgə [[capex|Kapital Qoyuluşu]] yaxşı [[tax-shield|Vergi Qalxanı]] yaradır. Ya da bütün çekləri bağlaya, yaxud 2-ci filialı maliyyələşdirə bilərik.”',
        },
        marketSignal: {
          en: 'Q4 TAX DUE · KOSGEB 60% GRANT WINDOW · COMMERCIAL LOAN APR 62%',
          tr: 'Q4 GEÇİCİ VERGİ · KOSGEB %60 HİBE PENCERESİ · TİCARİ KREDİ %62',
          az: 'Q4 VERGİ ÖDƏNİŞİ · 60% KOB QRANTI · KOMMERSİYA KREDİTİ 62%',
        },
        keyTerms: ['tax-shield', 'capex', 'subsidy'],
        choices: [
          {
            id: 'sme-q4-a',
            label: 'A',
            title: {
              en: 'Apply for KOSGEB grant with a co-financed machinery upgrade',
              tr: 'KOSGEB hibesine başvurup eş finansmanlı makine ve ERP yatırımı yap',
              az: 'KOB qrantına müraciət edib birgə maliyyələşmə ilə avadanlığı yenilə',
            },
            description: {
              en: 'Capture non-dilutive [[subsidy|Subsidy]] support on precision roasting & ERP [[capex|CapEx]]—capturing depreciation [[tax-shield|Tax Shield]] benefits and cutting waste.',
              tr: 'Hassas kavurma makinesi ve ERP [[capex|Yatırımında]] [[subsidy|KOSGEB Hibesi]] al; amortisman [[tax-shield|Vergi Kalkanı]] kazan ve fireyi düşür.',
              az: 'Dəqiq avadanlıq və ERP [[capex|Kapital Qoyuluşunda]] [[subsidy|Qrant]] qazan; [[tax-shield|Vergi Qalxanı]] əldə edib itkiləri azalt.',
            },
            effects: { liquidity: -15, profitability: 15, marketTrust: 10, risk: -5 },
            macroEffects: { inventoryDays: -6 },
            feedback: {
              en: 'Your grant is approved! Digital inventory tracking and faster batch roasting trim unit costs right as Year 2 begins.',
              tr: 'Hibeniz onaylanıyor! Dijital stok takibi ve yüksek verimli kavurma makinesi 2. Yıl başlarken birim maliyetleri düşürüyor.',
              az: 'Qrantınız təsdiqlənir! Rəqəmsal anbar uçotu və müasir avadanlıq 2-ci il başlayarkən vahid xərcləri aşağı salır.',
            },
            balanceSheetNote: {
              en: 'Subsidized CapEx boosts long-run ROIC and cuts provisional tax liability via accelerated depreciation.',
              tr: 'Hibe destekli yatırım uzun vadeli sermaye getirisini büyütür ve amortismanla geçici vergiyi azaltır.',
              az: 'Qrant dəstəkli sərmayə uzunmüddətli gəlirliliyi yüksəldir və amortizasiya ilə vergi yükünü azaldır.',
            },
            termsUsed: ['subsidy', 'capex', 'tax-shield'],
            addFlags: ['kosgeb_modernized_y2'],
          },
          {
            id: 'sme-q4-b',
            label: 'B',
            title: {
              en: 'Stay lean and clear all supplier post-dated checks (Vadeli Çek)',
              tr: 'Yalın kal ve tedarikçilere verilen tüm vadeli çekleri eksiksiz kapat',
              az: 'Yığcam qal və təchizatçılara verilmiş bütün müddətli çekləri bağla',
            },
            description: {
              en: 'Skip new CapEx and pay off Toptancı Cevdet’s post-dated checks ahead of schedule—building ironclad bazaar reputation and Prime SME bank standing.',
              tr: 'Yeni harcamadan kaçın ve Toptancı Cevdet’in vadeli çeklerini erken kapat; çarşıda sarsılmaz itibar ve seçkin banka kredibilitesi kur.',
              az: 'Yeni xərclərdən yayın və Topdansatıcı Cövdətin çeklərini vaxtından əvvəl ödə; bazarda möhkəm nüfuz və yüksək bank etibarı qazan.',
            },
            effects: { liquidity: -10, profitability: 0, marketTrust: 20, risk: -20 },
            feedback: {
              en: 'Cevdet shakes your hand warmly across the spice bazaar—word spreads fast that your checks never bounce, unlocking top credit terms across İzmir.',
              tr: 'Cevdet çarşıda elinizi gururla sıkar—çeklerinizin tek gün aksamadığı haberi hızla yayılır ve İzmir’in en iyi tedarik koşulları size açılır.',
              az: 'Cövdət bazarda əlinizi hörmətlə sıxır—çeklərinizin bir gün belə gecikmədiyi xəbəri yayılır və ən yaxşı təchizat şərtləri sizə açılır.',
            },
            balanceSheetNote: {
              en: 'Aggressive deleveraging slashes balance-sheet risk and earns top-tier supplier and bank trust.',
              tr: 'Kararlı borç azaltımı bilanço riskini sertçe indirir ve birinci sınıf tedarikçi/banka güveni kazandırır.',
              az: 'Qətiyyətli borc azaldılması balans riskini kəskin aşağı salır və yüksək təchizatçı/bank etimadı yaradır.',
            },
            termsUsed: ['trade-credit', 'tax-compliance'],
            addFlags: ['debt_free_y2'],
          },
          {
            id: 'sme-q4-c',
            label: 'C',
            title: {
              en: 'Open a second branch using a commercial installment loan',
              tr: 'Ticari taksitli kredi çekerek agresif biçimde ikinci şubeyi aç',
              az: 'Kommersiya krediti götürərək aqressiv şəkildə ikinci filial aç',
            },
            description: {
              en: 'Take Nazlı Hanım’s 62% APR SME loan to seize a busy Bostanlı storefront before rivals—betting on rapid top-line scaling despite steep debt service.',
              tr: 'Rakipler kapmadan Bostanlı’da işlek bir dükkân açmak için %62 faizli KOBİ kredisi çek; ağır taksit yüküne rağmen hızlı ciro büyümesine oyna.',
              az: 'Rəqiblərdən əvvəl işlək küçədə ikinci filial açmaq üçün 62%-lik KOB krediti götür; ağır borc yükünə baxmayaraq sürətli böyüməyə risk et.',
            },
            effects: { liquidity: -20, profitability: 10, marketTrust: 10, risk: 25 },
            macroEffects: { monthlyOverhead: 85 },
            feedback: {
              en: 'Bostanlı opening day draws packed lines and buzz across İzmir—yet duplicate rent, utility bills, and monthly loan installments now weigh heavily on Year 2.',
              tr: 'Bostanlı açılışında kapıda kuyruklar oluşur ve markanız konuşulur; ancak çift kira, fatura ve ağır kredi taksitleri 2. Yılda omuzlarınıza biner.',
              az: 'Yeni filialın açılışında böyük növbələr yaranır və brendiniz tanınır; lakin ikiqat icarə və yüksək kredit ödənişləri 2-ci ildə ağır yük yaradır.',
            },
            balanceSheetNote: {
              en: 'High-leverage expansion doubles operating footprint while sharply elevating monthly burn rate and interest exposure.',
              tr: 'Yüksek kaldıraçlı genişleme ciro potansiyelini büyütürken aylık nakit yakımını ve faiz yükünü sertçe artırır.',
              az: 'Yüksək borclu genişlənmə satış potensialını böyütsə də, aylıq xərc və faiz riskini kəskin artırır.',
            },
            termsUsed: ['capex', 'leverage', 'burn-rate'],
            addFlags: ['second_branch_y2'],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // YEAR 2 (Q5 – Q8): SCALING FRICTION, LABOR RETENTION & SUPPLY CHAIN
  // ==========================================================================
  {
    quarterNumber: 5,
    year: 2,
    quarterOfYear: 1,
    label: 'Y2 • Q5',
    theme: {
      en: 'Execution of Year-1 Growth Path',
      tr: '1. Yıl Büyüme Stratejisinin Sınavı',
      az: '1-ci İl Böyümə Yolunun Sınağı',
    },
    macroBaseline: {
      loanAprPct: 59.0,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'sme-y2-q5-branch-drain',
        requiredAnyFlags: ['second_branch_y2', 'flagship_retail_y2'],
        speakerId: 'ayse',
        title: {
          en: 'Multi-Branch Cash Drain & Overhead Pinch',
          tr: 'Çoklu Şube Nakit Yakımı ve Gider Baskısı',
          az: 'Çoxfiliallı Nağd Sərfiyyatı və Xərc Təzyiqi',
        },
        situation: {
          en: 'Usta Başısı Ayşe Hanım wipes espresso steam off her glasses as utility bills pile up: “{player}, foot traffic looks lively, but running duplicate prep kitchens and double shifts pushed our [[burn-rate|Burn Rate]] past comfort. Without [[economies-of-scale|Economies of Scale]] and tight [[break-even-point|Break-Even Analysis]], two stores could drain cash faster than one!”',
          tr: 'Usta Başısı Ayşe Hanım biriken faturaları gösteriyor: “{player}, dükkânlar kalabalık görünüyor ama iki ayrı hazırlık mutfağı ve çift vardiya [[burn-rate|Nakit Yakım Hızımızı]] tehlikeye soktu. [[economies-of-scale|Ölçek Ekonomisi]] ve sıkı [[break-even-point|Başabaş Analizi]] kurmazsak iki şube kasayı tek şubeden hızlı kurutur!”',
          az: 'Baş Usta Ayşə Xanım yığılan kommunal çekləri göstərir: “{player}, müştəri axını canlı görünür, amma iki ayrı mətbəx və ikiqat növbə [[burn-rate|Nağd Pul Sərfiyyatımızı]] artırıb. [[economies-of-scale|Miqyas İqtisadiyyatı]] və [[break-even-point|Zərərsizlik Təhlili]] qurmasaq, kassa sürətlə quruyacaq!”',
        },
        marketSignal: {
          en: 'DUPLICATE STAFFING +38% · MONTHLY BURN ELEVATED · DELIVERY APPS CALLING',
          tr: 'ÇİFT PERSONEL GİDERİ +%38 · NAKİT YAKIMI YÜKSEK · KURYE UYGULAMALARI TEKLİFİ',
          az: 'İKİQAT HEYƏT XƏRCİ +38% · NAĞD SƏRFİYYAT YÜKSƏK · ÇATDIRILMA TƏKLİFİ',
        },
        keyTerms: ['economies-of-scale', 'burn-rate', 'break-even-point'],
        chartData: {
          type: 'bar',
          title: {
            en: 'Branch Monthly Cash Burn vs Break-Even (₺k)',
            tr: 'Şube Aylık Gider vs Başabaş Eşiği (Bin ₺)',
            az: 'Filial Aylıq Xərc və Zərərsizlik Həddi (Min ₺)',
          },
          unit: 'k',
          points: [
            { label: { en: 'Current Rev', tr: 'Mevcut Ciro', az: 'Cari Gəlir' }, value: 490 },
            { label: { en: 'Break-Even', tr: 'Başabaş', az: 'Zərərsizlik' }, value: 540, highlight: true },
            { label: { en: 'Centralized', tr: 'Merkezi', az: 'Mərkəzi' }, value: 420 },
          ],
        },
        choices: [
          {
            id: 'sme-q5a-a',
            label: 'A',
            title: {
              en: 'Cross-train staff and centralize prep in one workshop',
              tr: 'Personeli çapraz eğit ve tüm üretimi tek merkezi mutfakta topla',
              az: 'Heyəti çarpaz öyrət və bütün istehsalı bir mərkəzi mətbəxdə topla',
            },
            description: {
              en: 'Unlock true [[economies-of-scale|Economies of Scale]] by eliminating duplicate roasters and lowering your [[break-even-point|Break-Even Analysis]] threshold across both locations.',
              tr: 'Çift mutfak ve gereksiz ekipman tekrarını bitirerek gerçek [[economies-of-scale|Ölçek Ekonomisi]] yarat ve [[break-even-point|Başabaş Eşiğini]] aşağı çek.',
              az: 'Təkrarlanan mətbəx xərclərini ləğv edərək real [[economies-of-scale|Miqyas İqtisadiyyatı]] yarat və [[break-even-point|Zərərsizlik Həddini]] endir.',
            },
            effects: { liquidity: 10, profitability: 15, marketTrust: -5, risk: -10 },
            macroEffects: { monthlyOverhead: -35 },
            feedback: {
              en: 'A couple of staff grumble about rotating shifts, yet centralizing prep slashes monthly overhead and pushes both branches solidly past break-even.',
              tr: 'Birkaç çalışan vardiya düzenine söylense de merkezi üretim aylık sabit giderleri sertçe keser ve iki şubeyi de kâra geçirir.',
              az: 'Bir neçə işçi yeni növbə qrafikindən narazı qalsa da, mərkəzləşmə sabit xərcləri kəskin azaldır və hər iki filialı mənfəətə çıxarır.',
            },
            balanceSheetNote: {
              en: 'Operational consolidation cuts fixed burn rate permanently and restores positive unit economics.',
              tr: 'Operasyonel konsolidasyon sabit nakit yakımını kalıcı azaltır ve birim ekonomisini pozitife çevirir.',
              az: 'Əməliyyat konsolidasiyası sabit xərc sürətini daimi azaldır və vahid iqtisadiyyatını gücləndirir.',
            },
            termsUsed: ['economies-of-scale', 'break-even-point', 'burn-rate'],
          },
          {
            id: 'sme-q5a-b',
            label: 'B',
            title: {
              en: 'Join quick-commerce delivery apps despite 25% commissions',
              tr: '%25 komisyona rağmen hızlı kurye uygulamalarına dahil ol',
              az: '25% komissiyaya baxmayaraq sürətli çatdırılma tətbiqlərinə qoşul',
            },
            description: {
              en: 'Boost immediate order volume and brand visibility on major apps—bringing quick cash into the drawer while compressing per-order net margins.',
              tr: 'Büyük uygulamalarda anlık sipariş hacmi ve görünürlük yakala; kasaya hızlı nakit sok ama sipariş başı marj daralmasını kabullen.',
              az: 'Böyük tətbiqlərdə ani sifariş həcmi və görünürlük qazan; kassaya sürətli nağd pul gətir, amma sifariş marjasının daralmasını qəbul et.',
            },
            effects: { liquidity: 15, profitability: -10, marketTrust: 10, risk: 5 },
            macroEffects: { posCommissionPct: 1.1 },
            feedback: {
              en: 'Moto-couriers line the sidewalk and cash inflows jump right away, though Mehmet Bey warns that platform fees swallow almost all margin on small orders.',
              tr: 'Kuryeler kapıda sıralanır ve kasa girişi hızla artar; ancak Mehmet Bey küçük siparişlerde platform komisyonunun kârı yuttuğunu belirtir.',
              az: 'Kuryerlər qapıda növbəyə düzülür və kassa axını artır, lakin Mehmet Bəy platforma komissiyasının mənfəəti yediyini xəbərdar edir.',
            },
            balanceSheetNote: {
              en: 'Short-term top-line cash boost traded against structurally weaker contribution margin.',
              tr: 'Kısa vadeli ciro ve nakit artışı karşılığında yapısal olarak zayıflayan katkı marjı.',
              az: 'Qısamüddətli dövriyyə və nağd artımı müqabilində zəifləyən töhfə marjası.',
            },
            termsUsed: ['unit-economics', 'margin-compression'],
          },
          {
            id: 'sme-q5a-c',
            label: 'C',
            title: {
              en: 'Inject bridging credit to ride out the branch ramp-up',
              tr: 'Şubenin oturma dönemini aşmak için köprü kredi / kişisel destek koy',
              az: 'Filialın oturuşma dövrünü keçmək üçün körpü krediti cəlb et',
            },
            description: {
              en: 'Keep both locations fully staffed without compromising service while financing the temporary [[burn-rate|Burn Rate]] via short-term credit.',
              tr: 'Hizmet kalitesinden ödün vermeden iki şubeyi tam kadro tut; geçici [[burn-rate|Nakit Yakımını]] köprü krediyle finanse et.',
              az: 'Xidmət keyfiyyətini azaltmadan hər iki filialı tam heyətlə saxla; müvəqqəti [[burn-rate|Xərc Sərfiyyatını]] körpü krediti ilə ört.',
            },
            effects: { liquidity: 20, profitability: 0, marketTrust: 5, risk: 15 },
            feedback: {
              en: 'Immediate cash pressure eases and service remains impeccable, yet higher short-term debt leaves less room for error if bazaar credit tightens.',
              tr: 'Anlık nakit baskısı diner ve hizmet kalitesi bozulmaz; ancak artan kısa vadeli borç çarşıda sıkışma olursa hata payını daraltır.',
              az: 'Dərhal nağd təzyiq azalır və xidmət səviyyəsi qorunur, lakin artan qısamüddətli borc gələcək şoklarda riski yüksəldir.',
            },
            balanceSheetNote: {
              en: 'Buys runway without fixing underlying fixed-cost structure—raising financial leverage.',
              tr: 'Sabit gider yapısını düzeltmeden zaman satın alır ve finansal kaldıracı yükseltir.',
              az: 'Sabit xərc strukturunu dəyişmədən vaxt qazandırır, lakin maliyyə borc yükünü artırır.',
            },
            termsUsed: ['burn-rate', 'leverage'],
          },
        ],
      },
      {
        id: 'sme-y2-q5-b2b-hotel-tender',
        speakerId: 'cevdet',
        title: {
          en: 'B2B Aegean Hotel & Supermarket Tender',
          tr: 'B2B Ege Otelleri ve Zincir Market İhalesi',
          az: 'B2B Egey Otelləri və Market Şəbəkəsi Tenderi',
        },
        situation: {
          en: 'Toptancı Cevdet leans over a sample roast with a big lead: “{player}, a 12-hotel Aegean resort chain wants your roasted beans exclusively for the summer season—a huge [[volume-discount|Volume Discount]] contract! One catch: they demand 60-day post-dated checks ([[trade-credit|Trade Credit]]), carrying real [[counterparty-risk|Counterparty Risk]].”',
          tr: 'Toptancı Cevdet kavrulmuş çekirdekleri koklarken büyük haberi veriyor: “{player}, 12 otellik Ege tatil zinciri yaz sezonu için tüm kahvesini senden almak istiyor—dev bir [[volume-discount|Hacim İskontosu]] ihalesi! Tek şartları 60 günlük vadeli çek ([[trade-credit|Ticari Kredi]]), yani ciddi [[counterparty-risk|Karşı Taraf Riski]] var.”',
          az: 'Topdansatıcı Cövdət böyük xəbər gətirir: “{player}, 12 otellik Egey şəbəkəsi yay mövsümü üçün qəhvəni səndən almaq istəyir—böyük [[volume-discount|Həcm Endirimi]] tenderidir! Tək şərt 60 günlük müddətli çekdir ([[trade-credit|Ticarət Krediti]]) və real [[counterparty-risk|Qarşı Tərəf Riski]] daşıyır.”',
        },
        marketSignal: {
          en: '12-HOTEL BULK CONTRACT · 60-DAY POST-DATED CHECKS · +65% VOLUME',
          tr: '12 OTELLİK TOPLU İHALE · 60 GÜN VADELİ ÇEK · +%65 HACİM',
          az: '12 OTELLİK TOPDAN MÜQAVİLƏ · 60 GÜNLÜK ÇEK · +65% HƏCM',
        },
        keyTerms: ['trade-credit', 'counterparty-risk', 'volume-discount'],
        chartData: {
          type: 'bar',
          title: {
            en: 'Contract Working Capital vs Annual Profit (₺k)',
            tr: 'İhale İşletme Sermayesi vs Yıllık Kâr (Bin ₺)',
            az: 'Müqavilə Dövriyyə Vəsaiti və İllik Mənfəət (Min ₺)',
          },
          unit: 'k',
          points: [
            { label: { en: '60D Float', tr: '60G Finans.', az: '60G Maliy.' }, value: 240, highlight: true },
            { label: { en: 'Net Profit', tr: 'Net Kâr', az: 'Xalis Mənf.' }, value: 310 },
            { label: { en: 'Ins. Cost', tr: 'Sigorta', az: 'Sığorta' }, value: 28 },
          ],
        },
        choices: [
          {
            id: 'sme-q5b-a',
            label: 'A',
            title: {
              en: 'Accept the bulk tender and buy receivables credit insurance',
              tr: 'Toplu ihaleyi kabul et ve 60 günlük alacakları kredi sigortasıyla koru',
              az: 'Topdan tenderi qəbul et və 60 günlük debitorları kredit sığortası ilə qoru',
            },
            description: {
              en: 'Scale workshop utilization on the hotel [[volume-discount|Volume Discount]] contract while neutralizing [[counterparty-risk|Counterparty Risk]] via state-backed SME receivables insurance.',
              tr: 'Otel zincirinin [[volume-discount|Hacim İskontosu]] sözleşmesiyle kapasiteyi doldur; [[counterparty-risk|Karşı Taraf Riskini]] Devlet Destekli Alacak Sigortasıyla sıfırla.',
              az: 'Otel şəbəkəsinin [[volume-discount|Həcm Endirimi]] müqaviləsi ilə istehsalı artır; [[counterparty-risk|Qarşı Tərəf Riskini]] debitor sığortası ilə sığortala.',
            },
            effects: { liquidity: -10, profitability: 20, marketTrust: 15, risk: -5 },
            macroEffects: { inventoryDays: -8 },
            feedback: {
              en: 'Financing the first 60 days dips cash briefly, yet insured hotel checks clear smoothly and put your brand across twelve coastal resorts.',
              tr: 'İlk 60 günün finansmanı kasayı hafif zorlasa da sigortalı otel çekleri sorunsuz ödenir ve markanız 12 tesiste tanınır.',
              az: 'İlk 60 günün maliyyələşməsi kassanı yüngül sıxsa da, sığortalı çeklər problemsiz ödənilir və brendiniz 12 oteldə tanınır.',
            },
            balanceSheetNote: {
              en: 'Classic B2B scaling win: pairs high fixed-cost absorption with institutional credit-risk transfer.',
              tr: 'Klasik B2B ölçekleme başarısı: yüksek kapasite kullanımını kurumsal kredi riski transferiyle birleştirir.',
              az: 'Klassik B2B böyümə uğuru: yüksək güc istifadəsini kredit riski sığortası ilə birləşdirir.',
            },
            termsUsed: ['trade-credit', 'counterparty-risk', 'volume-discount'],
          },
          {
            id: 'sme-q5b-b',
            label: 'B',
            title: {
              en: 'Counter with 50% upfront payment and 50% at 30 days',
              tr: '%50 peşin ve %50 30 gün vadeli karşı ödeme şartı öner',
              az: '50% avans və 50% 30 günlük ödəniş şərti ilə qarşı təklif ver',
            },
            description: {
              en: 'Negotiate shorter [[trade-credit|Trade Credit]] terms—accepting slightly smaller order volume in exchange for healthy upfront cash and lower [[counterparty-risk|Counterparty Risk]].',
              tr: 'Daha kısa [[trade-credit|Ticari Kredi]] vadesi pazarlığı yap; biraz daha küçük hacim karşılığında güçlü peşin nakit ve düşük risk sağla.',
              az: 'Daha qısa [[trade-credit|Ticarət Krediti]] müddəti üzrə danışıq apar; bir az kiçik həcm əvəzində güclü avans və aşağı risk qazan.',
            },
            effects: { liquidity: 10, profitability: 10, marketTrust: 5, risk: -10 },
            feedback: {
              en: 'Seven of the twelve hotels sign immediately on your 50/50 terms—filling your register upfront while keeping receivables tightly controlled.',
              tr: 'On iki otelden yedisi %50/%50 koşulunu hemen imzalar; kasanız peşin dolarken alacak riskiniz tam kontrol altında kalır.',
              az: 'On iki oteldən yeddisi 50/50 şərtini dərhal imzalayır; kassanız əvvəlcədən dolur və debitor riski nəzarətdə qalır.',
            },
            balanceSheetNote: {
              en: 'Negative working-capital discipline: customer deposits fund raw-material purchases directly.',
              tr: 'Negatif işletme sermayesi disiplini: müşteri avansları hammadde alımını doğrudan finanse eder.',
              az: 'Mənfi işçi kapitalı intizamı: müştəri avansları xammal alışını birbaşa maliyyələşdirir.',
            },
            termsUsed: ['trade-credit', 'receivables-collection'],
          },
          {
            id: 'sme-q5b-c',
            label: 'C',
            title: {
              en: 'Decline hotel checks and focus on direct-to-consumer e-commerce',
              tr: 'Vadeli çekleri reddet ve yüksek marjlı doğrudan e-ticarete odaklan',
              az: 'Müddətli çekləri rədd et və yüksək marjalı birbaşa e-ticarətə yönəl',
            },
            description: {
              en: 'Avoid B2B [[counterparty-risk|Counterparty Risk]] altogether and scale direct online subscriptions paid upfront at full retail margin.',
              tr: 'B2B [[counterparty-risk|Karşı Taraf Riskinden]] tamamen uzak dur; peşin ödemeli ve tam perakende marjlı çevrimiçi aboneliklere odaklan.',
              az: 'B2B [[counterparty-risk|Qarşı Tərəf Riskindən]] tam yayın; əvvəlcədən ödənilən yüksək marjalı onlayn abunəlikləri böyüt.',
            },
            effects: { liquidity: 5, profitability: 15, marketTrust: 0, risk: -5 },
            feedback: {
              en: 'Direct online subscriptions keep margins lush and zero checks sit in your safe—building a loyal digital audience across Türkiye.',
              tr: 'Doğrudan online abonelikler marjları yüksek tutar ve kasanızda tek bir riskli çek birikmez; Türkiye çapında dijital sadakat doğar.',
              az: 'Birbaşa onlayn abunəliklər marjanı yüksək saxlayır və seyfinizdə riskli çek yığılmır; ölkə boyu sadiq alıcı bazası formalaşır.',
            },
            balanceSheetNote: {
              en: 'High-margin direct sales keep Cash Conversion Cycle short and eliminate wholesale credit concentration.',
              tr: 'Yüksek marjlı doğrudan satışlar Nakit Dönüşüm Döngüsünü kısa tutar ve toptan alacak yoğunlaşmasını önler.',
              az: 'Yüksək marjalı birbaşa satışlar Nağd Çevrilmə Dövrünü qısa saxlayır və topdan kredit riskini aradan qaldırır.',
            },
            termsUsed: ['unit-economics', 'counterparty-risk'],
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
      en: 'Skilled Artisan Poaching & Labor Turnover',
      tr: 'Usta Transferi ve Nitelikli İşgücü Kaybı',
      az: 'Usta Ovçuluğu və Kadr Axını',
    },
    macroBaseline: {
      monthlyOverhead: 210,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'sme-y2-q6-artisan-poaching',
        speakerId: 'ayse',
        title: {
          en: 'Skilled Artisan Poaching & Labor Turnover',
          tr: 'Usta Transferi ve Nitelikli İşgücü Kaybı',
          az: 'Usta Ovçuluğu və Kadr Axını',
        },
        situation: {
          en: 'After closing shift, Usta Başısı Ayşe Hanım asks for a private word: “{player}, two rival roasteries just offered our lead technicians 35% higher cash-in-hand wages. Losing our core [[human-capital|Human Capital]] will ruin our signature flavor—we need an [[efficiency-wage|Efficiency Wage]] plan without blowing up [[unit-labor-cost|Unit Labor Cost]].”',
          tr: 'Vardiya bitiminde Usta Başısı Ayşe Hanım baş başa konuşmak istiyor: “{player}, iki rakip kavurma atölyesi en iyi teknisyenlerimize elden %35 yüksek maaş teklif etti. Çekirdek [[human-capital|Beşeri Sermayemizi]] kaybedersek imza tadımız bozulur—[[unit-labor-cost|Birim İşgücü Maliyetini]] patlatmadan [[efficiency-wage|Verimlilik Ücreti]] kurmalıyız.”',
          az: 'Növbə bitdikdən sonra Baş Usta Ayşə Xanım sizinlə danışmaq istəyir: “{player}, iki rəqib sex ən yaxşı ustalarımıza 35% yüksək nağd maaş təklif edib. Əsas [[human-capital|İnsan Kapitalımızı]] itirsək, dad keyfiyyəti pozulacaq—[[unit-labor-cost|Vahid Əmək Xərcini]] şişirtmədən [[efficiency-wage|Səmərəlilik Əməkhaqqı]] qurmalıyıq.”',
        },
        marketSignal: {
          en: 'RIVALS POACHING ARTISANS (+35% CASH) · QUALITY CONSISTENCY AT RISK',
          tr: 'RAKİPLERDEN USTA TEKLİFİ (+%35 ELDEN) · KALİTE TUTARLILIĞI RİSKTE',
          az: 'RƏQİBLƏRDƏN +35% TƏKLİF · KEYFİYYƏT SABİTLİYİ RİSKDƏ',
        },
        keyTerms: ['human-capital', 'efficiency-wage', 'unit-labor-cost'],
        choices: [
          {
            id: 'sme-q6-a',
            label: 'A',
            title: {
              en: 'Introduce transparent performance bonuses & profit sharing',
              tr: 'Şeffaf performans primi ve kâr paylaşımı sistemi başlat',
              az: 'Şəffaf performans bonusu və mənfəət bölgüsü sistemi qur',
            },
            description: {
              en: 'Deploy an [[efficiency-wage|Efficiency Wage]] program rewarding zero-defect batches and output milestones—retaining [[human-capital|Human Capital]] while keeping base payroll flexible.',
              tr: 'Sıfır fire ve üretim hedeflerine bağlı [[efficiency-wage|Verimlilik Ücreti]] başlat; sabit maaşı şişirmeden [[human-capital|Beşeri Sermayeyi]] elde tut.',
              az: 'Sıfır itki və istehsal hədəflərinə bağlı [[efficiency-wage|Səmərəlilik Əməkhaqqı]] tətbiq et; [[human-capital|İnsan Kapitalını]] qoruyub saxla.',
            },
            effects: { liquidity: -10, profitability: 5, marketTrust: 20, risk: -10 },
            feedback: {
              en: 'Your technicians turn down rival offers on the spot; batch waste drops 18% and Ayşe Hanım’s team operates like clockwork.',
              tr: 'Teknisyenler rakip teklifleri anında reddeder; üretim firesi %18 düşer ve Ayşe Hanım’ın ekibi saat gibi çalışır.',
              az: 'Ustalar rəqib təklifləri dərhal rədd edir; istehsal itkiləri 18% azalır və Ayşə Xanımın komandası saat kimi işləyir.',
            },
            balanceSheetNote: {
              en: 'Classic Efficiency Wage payoff: variable bonuses align incentives and actually lower net Unit Labor Cost.',
              tr: 'Klasik Verimlilik Ücreti kazancı: değişken primler teşvikleri hizalar ve net Birim İşgücü Maliyetini düşürür.',
              az: 'Klassik Səmərəlilik Əməkhaqqı qazancı: dəyişən bonuslar motivasiyanı artırır və vahid əmək xərcini aşağı salır.',
            },
            termsUsed: ['efficiency-wage', 'human-capital', 'unit-labor-cost'],
          },
          {
            id: 'sme-q6-b',
            label: 'B',
            title: {
              en: 'Invest in semi-automated packaging lines to cut labor reliance',
              tr: 'İşgücü bağımlılığını azaltmak için yarı otomatik paketleme hattı al',
              az: 'Əmək asılılığını azaltmaq üçün yarımavtomat qablaşdırma xətti al',
            },
            description: {
              en: 'Substitute capital for scarce artisan labor—paying upfront CapEx to compress long-run [[unit-labor-cost|Unit Labor Cost]].',
              tr: 'Kıt usta emeği yerine sermaye ikamesi yap; peşin yatırım ödeyerek uzun vadeli [[unit-labor-cost|Birim İşgücü Maliyetini]] kalıcı düşür.',
              az: 'Qıt əməyi avadanlıqla əvəz et; ilkin kapital qoyuluşu ilə uzunmüddətli [[unit-labor-cost|Vahid Əmək Xərcini]] daimi azalt.',
            },
            effects: { liquidity: -20, profitability: 15, marketTrust: -5, risk: 5 },
            feedback: {
              en: 'Automated weigh-and-seal machines double packing speed and shield margins from future wage hikes, though upfront cash outlay stings.',
              tr: 'Otomatik tartım ve paketleme makineleri hızı ikiye katlar ve gelecek zam baskılarını yumuşatır; ancak peşin nakit çıkışı kasayı zorlar.',
              az: 'Avtomatik qablaşdırma xətti sürəti ikiqat artırır və marjanı qoruyur, lakin ilkin nağd xərc kassanı sıxır.',
            },
            balanceSheetNote: {
              en: 'Capital-for-labor substitution improves scalability and operating margins at the cost of near-term liquidity.',
              tr: 'Sermaye-emek ikamesi kısa vadeli likidite pahasına ölçeklenebilirliği ve faaliyet marjını güçlendirir.',
              az: 'Kapital-əmək əvəzləməsi qısamüddətli likvidlik hesabına miqyaslanmanı və marjanı gücləndirir.',
            },
            termsUsed: ['unit-labor-cost', 'capex'],
          },
          {
            id: 'sme-q6-c',
            label: 'C',
            title: {
              en: 'Let poached staff go and train new apprentices in-house',
              tr: 'Gidenlerin yerine düşük maaşlı çıraklar alıp içeride yetiştir',
              az: 'Gedənlərin yerinə yeni şagirdlər götürüb daxildə öyrət',
            },
            description: {
              en: 'Protect immediate payroll cash by hiring junior apprentices—accepting slower output and higher defect rates during onboarding.',
              tr: 'Anlık maaş nakdini korumak için genç çıraklar işe al; eğitim sürecindeki yavaşlama ve fire artışını kabullen.',
              az: 'Cari əməkhaqqı qənaəti üçün yeni şagirdlər götür; öyrənmə dövründəki yavaşlama və qüsurları qəbul et.',
            },
            effects: { liquidity: 5, profitability: -10, marketTrust: -5, risk: 10 },
            feedback: {
              en: 'Payroll stays light this month, yet scorched coffee batches and late B2B deliveries frustrate loyal cafés until apprentices catch up.',
              tr: 'Bu ay maaş faturası hafif kalır ancak yanık kavrumlar ve geciken teslimatlar çıraklar alışana kadar kafe müşterilerini kızdırır.',
              az: 'Bu ay maaş xərci yüngül qalır, lakin yanmış partiyalar və gecikən çatdırılmalar müştəriləri narazı salır.',
            },
            balanceSheetNote: {
              en: 'Hidden turnover cost: lower nominal wages are outweighed by lost productivity and customer churn.',
              tr: 'Gizli işgücü devir maliyeti: düşük maaş tasarrufu, verimlilik ve müşteri kaybıyla fazlasıyla silinir.',
              az: 'Gizli kadr axını xərci: maaş qənaəti məhsuldarlıq və müştəri itkisi ilə artıqlamasıyla silinir.',
            },
            termsUsed: ['human-capital', 'unit-labor-cost'],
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
      en: 'Post-Dated Check (Çek Zinciri) Crisis in the Bazaar',
      tr: 'Çarşıda Karşılıksız Çek Zinciri Krizi',
      az: 'Bazarda Qarşılıqsız Çek Zənciri Böhranı',
    },
    macroBaseline: {
      loanAprPct: 57.0,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'sme-y2-q7-cek-zinciri',
        speakerId: 'cevdet',
        title: {
          en: 'Post-Dated Check (Çek Zinciri) Crisis in the Bazaar',
          tr: 'Çarşıda Karşılıksız Çek Zinciri Krizi',
          az: 'Bazarda Qarşılıqsız Çek Zənciri Böhranı',
        },
        situation: {
          en: 'Panic sweeps the İzmir wholesale market at dawn. Toptancı Cevdet bursts through your door pale-faced: “{player}, the region’s largest food distributor just filed concordat—bounced checks are dominoing down the street! This [[systemic-risk|Systemic Risk]] and [[liquidity-contagion|Liquidity Contagion]] means we must act before booking a massive [[bad-debt-provision|Bad Debt Provision]].”',
          tr: 'Şafakta İzmir toptancılar çarşısını panik sarıyor. Toptancı Cevdet bembeyaz yüzle içeri dalıyor: “{player}, bölgenin en büyük gıda dağıtıcısı konkordato ilan etti—karşılıksız çekler domino gibi devriliyor! Bu [[systemic-risk|Sistemik Risk]] ve [[liquidity-contagion|Likidite Bulaşıcılığı]] devasa [[bad-debt-provision|Şüpheli Alacak Karşılığı]] doğurmadan önlem almalıyız.”',
          az: 'Səhər tezdən bazarda panika başlayır. Topdansatıcı Cövdət rəngi qaçmış halda gəlir: “{player}, bölgənin ən böyük distribütoru müflis elan olunub—qarşılıqsız çeklər domino kimi zəncirlənir! Bu [[systemic-risk|Sistem Riski]] və [[liquidity-contagion|Likvidlik Sirayəti]] ağır [[bad-debt-provision|Ümidsiz Borc Ehtiyatı]] yaratmadan addım atmalıyıq.”',
        },
        marketSignal: {
          en: 'REGIONAL DISTRIBUTOR CONCORDAT · BOUNCED CHECKS SPIKING · BAZAAR FREEZE',
          tr: 'BÖLGESEL DAĞITICI KONKORDATO · KARŞILIKSIZ ÇEK PATLAMASI · ÇARŞI DONDU',
          az: 'REGİONAL DİSTRİBÜTOR MÜFLİS · QARŞILIQSIZ ÇEKLƏR ARTIR · BAZAR DONUB',
        },
        keyTerms: ['systemic-risk', 'liquidity-contagion', 'bad-debt-provision'],
        chartData: {
          type: 'line',
          title: {
            en: 'Regional Bounced Check Rate (%)',
            tr: 'Bölgesel Karşılıksız Çek Oranı (%)',
            az: 'Regional Qarşılıqsız Çek Faizi (%)',
          },
          unit: '%',
          thresholdValue: 5,
          thresholdLabel: { en: 'Stress 5%', tr: 'Stres %5', az: 'Stres 5%' },
          points: [
            { label: 'Q4', value: 1.8 },
            { label: 'Q5', value: 2.6 },
            { label: 'Q6', value: 4.1 },
            { label: 'Q7', value: 8.7, highlight: true },
          ],
        },
        choices: [
          {
            id: 'sme-q7-a',
            label: 'A',
            title: {
              en: 'Halt trade checks immediately—cash or credit card only',
              tr: 'Vadeli çek kabulünü anında durdur—yalnızca nakit veya kredi kartı',
              az: 'Müddətli çek qəbulunu dərhal dayandır—yalnız nağd və ya kart',
            },
            description: {
              en: 'Ring-fence your register from [[liquidity-contagion|Liquidity Contagion]] by ending open-account checks—preserving cash while irritating cash-strapped café buyers.',
              tr: 'Kasanı [[liquidity-contagion|Likidite Bulaşıcılığından]] yalıtmak için çek kabulünü kes; nakdi koru ama sıkışık kafe alıcılarının tepkisini göze al.',
              az: 'Kassanı [[liquidity-contagion|Likvidlik Sirayətindən]] qorumaq üçün çek qəbulunu dayandır; nağdı qoru, amma alıcı narazılığını gözə al.',
            },
            effects: { liquidity: 15, profitability: -10, marketTrust: -15, risk: -15 },
            feedback: {
              en: 'You dodge every single bounced check in the bazaar and protect solvency, though several long-time café owners feel abandoned in the crunch.',
              tr: 'Çarşıdaki tek bir karşılıksız çeke bile yakalanmadan kasanızı kurtarırsınız; ancak bazı eski kafe müşterileri zor günde yalnız kaldığını hisseder.',
              az: 'Bazarda heç bir qarşılıqsız çekə düşmədən kassanızı xilas edirsiniz, lakin bəzi köhnə alıcılar çətin gündə dəstəksiz qaldığını düşünür.',
            },
            balanceSheetNote: {
              en: 'Strict credit-risk firewall eliminates bad-debt losses at the cost of lower short-term wholesale volume and trust.',
              tr: 'Katı kredi duvarı şüpheli alacak zararını sıfırlar ancak kısa vadeli toptan hacmi ve itibarı hafifçe törpüler.',
              az: 'Sərt kredit qalxanı ümidsiz borc itkisini sıfırlayır, amma qısamüddətli topdan satışı və etibarı azaldır.',
            },
            termsUsed: ['systemic-risk', 'liquidity-contagion'],
          },
          {
            id: 'sme-q7-b',
            label: 'B',
            title: {
              en: 'Restructure loyal distressed retailers’ balances over 6 months',
              tr: 'Sadık ama sıkışık esnaf müşterilerin bakiyesini 6 aya yayarak yapılandır',
              az: 'Sadiq, lakin çətinlik çəkən pərakəndəçilərin borcunu 6 aya böl',
            },
            description: {
              en: 'Set aside a prudent [[bad-debt-provision|Bad Debt Provision]] and give trustworthy café partners breathing room—cementing legendary bazaar loyalty at higher liquidity risk.',
              tr: 'İhtiyatlı [[bad-debt-provision|Şüpheli Alacak Karşılığı]] ayırıp dürüst kafe ortaklarına 6 ay nefes ver; nakit riski pahasına efsanevi çarşı itibarı kazan.',
              az: 'Ehtiyatlı [[bad-debt-provision|Ümidsiz Borc Ehtiyatı]] ayırıb dürüst tərəfdaşlara 6 ay möhlət ver; nağd risk bahasına yüksək bazar nüfuzu qazan.',
            },
            effects: { liquidity: -15, profitability: -5, marketTrust: 25, risk: 10 },
            feedback: {
              en: 'News of your solidarity spreads through every street of Kemeraltı and Alsancak—your brand becomes the most trusted name in the region, though cash feels tight.',
              tr: 'Dayanışmanız Kemeraltı’ndan Alsancak’a her sokakta konuşulur; bölgenin en güvenilen markası olursunuz ama kasanız geçici olarak sıkışır.',
              az: 'Həmrəyliyiniz bütün bazarda danışılır və bölgənin ən etibarlı brendinə çevrilirsiniz, lakin kassa müvəqqəti sıxılır.',
            },
            balanceSheetNote: {
              en: 'Turns a systemic crisis into enduring relationship capital, provided your own cash reserves survive the 6-month bridge.',
              tr: 'Kendi nakit tamponunuz dayandığı sürece sistemik krizi kalıcı ticari ilişki sermayesine dönüştürür.',
              az: 'Öz nağd ehtiyatınız tab gətirdiyi halda sistem böhranını daimi tərəfdaşlıq kapitalına çevirir.',
            },
            termsUsed: ['bad-debt-provision', 'liquidity-contagion'],
          },
          {
            id: 'sme-q7-c',
            label: 'C',
            title: {
              en: 'Factor remaining commercial checks through Nazlı Hanım’s bank',
              tr: 'Elindeki ticari çekleri Nazlı Hanım’ın bankası üzerinden faktoring ile nakde çevir',
              az: 'Əlindəki kommersiya çeklərini Nazlı Xanımın bankında faktorinqlə nağdlaşdır',
            },
            description: {
              en: 'Pay a factoring fee to liquidate your highest-rated checks immediately—balancing bazaar relationships and [[systemic-risk|Systemic Risk]] defense.',
              tr: 'Sağlam çekleri faktoring maliyeti ödeyerek anında nakde çevir; hem çarşı ilişkilerini hem [[systemic-risk|Sistemik Risk]] savunmasını dengele.',
              az: 'Etibarlı çekləri faktorinq haqqı ödəyərək dərhal nağdlaşdır; həm münasibətləri, həm [[systemic-risk|Sistem Riski]] müdafiəsini tarazlaşdır.',
            },
            effects: { liquidity: 10, profitability: -10, marketTrust: 0, risk: -5 },
            feedback: {
              en: 'Bank factoring clips a chunk off margins, yet you keep wholesale doors open while transferring check-collection headaches cleanly to the bank.',
              tr: 'Banka faktoringi marjdan pay alsa da toptan satış kapılarını açık tutup tahsilat stresini bankaya devredersiniz.',
              az: 'Bank faktorinqi marjadan pay götürsə də, topdan satışları dayandırmadan yığım stressini banka ötürürsünüz.',
            },
            balanceSheetNote: {
              en: 'Pragmatic liquidity bridge converting illiquid post-dated checks into immediate bank cash.',
              tr: 'Likit olmayan vadeli çekleri anlık banka nakdine çeviren pragmatik bir likidite köprüsü.',
              az: 'Likvid olmayan çekləri dərhal bank nağdına çevirən praqmatik likvidlik körpüsü.',
            },
            termsUsed: ['factoring', 'systemic-risk'],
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
      en: 'E-Commerce & Micro-Export (ETGB) Opportunity',
      tr: 'E-Ticaret ve Mikro İhracat (ETGB) Fırsatı',
      az: 'E-Ticarət və Mikro-İxrac (ETGB) Fürsəti',
    },
    macroBaseline: {
      loanAprPct: 52.0,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'sme-y2-q8-micro-export',
        speakerId: 'mehmet',
        title: {
          en: 'E-Commerce & Micro-Export (ETGB) Opportunity',
          tr: 'E-Ticaret ve Mikro İhracat (ETGB) Fırsatı',
          az: 'E-Ticarət və Mikro-İxrac (ETGB) Fürsəti',
        },
        situation: {
          en: 'Mali Müşavir Mehmet Bey points to a fresh Ministry of Trade circular: “{player}, international marketplaces are subsidizing Turkish SME parcel shipping to Berlin and Dubai under [[micro-export-etgb|Micro-Export (ETGB)]]! Earning EUR and USD gives us [[fx-revenue-diversification|FX Revenue Diversification]]—if our cross-border [[unit-economics|Unit Economics]] hold up.”',
          tr: 'Mali Müşavir Mehmet Bey yeni Ticaret Bakanlığı genelgesini işaret ediyor: “{player}, küresel pazaryerleri [[micro-export-etgb|Mikro İhracat (ETGB)]] kapsamında Berlin ve Dubai kargolarını destekliyor! EUR/USD kazanmak harika bir [[fx-revenue-diversification|Döviz Geliri Çeşitlendirmesi]] sağlar—yeter ki [[unit-economics|Birim Ekonomisi]] tutsun.”',
          az: 'Mühasib Mehmet Bəy yeni ticarət proqramını göstərir: “{player}, qlobal platformalar [[micro-export-etgb|Mikro-İxrac (ETGB)]] çərçivəsində Berlin və Dubaya göndərişləri dəstəkləyir! EUR/USD qazanmaq əla [[fx-revenue-diversification|Valyuta Gəliri Diversifikasiyası]] yaradır—yetər ki [[unit-economics|Vahid İqtisadiyyatı]] uyğun gəlsin.”',
        },
        marketSignal: {
          en: 'ETGB VAT-EXEMPT PARCELS · EU/GULF DEMAND HIGH · FX REVENUE HEDGE',
          tr: 'ETGB KDV İSTİSNASI · AB/KÖRFEZ TALEBİ YÜKSEK · DÖVİZ GELİRİ KALKANI',
          az: 'ETGB ƏDV GÜZƏŞTİ · AB/KÖRFƏZ TƏLƏBİ YÜKSƏK · VALYUTA QALXANI',
        },
        keyTerms: ['micro-export-etgb', 'fx-revenue-diversification', 'unit-economics'],
        choices: [
          {
            id: 'sme-q8-a',
            label: 'A',
            title: {
              en: 'Launch an international e-export storefront for EUR/USD sales',
              tr: 'EUR/USD geliri için uluslararası ETGB e-ihracat mağazası aç',
              az: 'EUR/USD gəliri üçün beynəlxalq ETGB e-ixrac mağazası aç',
            },
            description: {
              en: 'Invest in English/Arabic packaging and [[micro-export-etgb|Micro-Export (ETGB)]] logistics—building direct [[fx-revenue-diversification|FX Revenue Diversification]] with crisp [[unit-economics|Unit Economics]].',
              tr: 'Çok dilli ambalaj ve [[micro-export-etgb|Mikro İhracat (ETGB)]] lojistiğine yatırım yap; doğrudan [[fx-revenue-diversification|Döviz Geliri]] ve güçlü [[unit-economics|Birim Ekonomisi]] kur.',
              az: 'Çoxdilli qablaşdırma və [[micro-export-etgb|Mikro-İxrac (ETGB)]] logistikasına sərmayə qoy; birbaşa [[fx-revenue-diversification|Valyuta Gəliri]] yarat.',
            },
            effects: { liquidity: -15, profitability: 20, marketTrust: 10, risk: -10 },
            macroEffects: { inventoryDays: -5 },
            feedback: {
              en: 'Your artisanal İzmir roasts become a hit with expats and specialty cafes in Germany and Dubai—hard EUR payouts naturally hedge your imported bean costs!',
              tr: 'İzmir kavrumlarınız Almanya ve Dubai’de hızla popülerleşir—kasaya giren EUR tahsilatlar ithal çekirdek maliyetinizi doğal olarak dengeler!',
              az: 'İzmir qəhvələriniz Almaniya və Dubayda sürətlə populyarlaşır—gələn EUR ödənişlər idxal xammal xərclərinizi təbii şəkildə balanslaşdırır!',
            },
            balanceSheetNote: {
              en: 'Hard-currency export revenue structurally lowers domestic macro risk and lifts gross margins.',
              tr: 'Sert döviz bazlı ihracat geliri yerel makro riski yapısal olarak düşürür ve brüt kâr marjını büyütür.',
              az: 'Sərt valyutalı ixrac gəliri daxili makro riski azaldır və ümumi mənfəət marjasını yüksəldir.',
            },
            termsUsed: ['micro-export-etgb', 'fx-revenue-diversification', 'unit-economics'],
            addFlags: ['micro_exporter'],
          },
          {
            id: 'sme-q8-b',
            label: 'B',
            title: {
              en: 'Test cross-border sales via regional distributors first',
              tr: 'Önce bölgesel distribütörler aracılığıyla düşük riskli test ihracatı yap',
              az: 'Əvvəlcə regional distribütorlar vasitəsilə aşağı riskli sınaq ixracı et',
            },
            description: {
              en: 'Share upside with an experienced export broker to keep upfront marketing spend low while learning international [[unit-economics|Unit Economics]].',
              tr: 'Peşin pazarlama maliyetini düşük tutup uluslararası [[unit-economics|Birim Ekonomisini]] öğrenmek için deneyimli bir ihracat aracısıyla başla.',
              az: 'İlkin marketinq xərcini aşağı saxlayaraq beynəlxalq [[unit-economics|Vahid İqtisadiyyatını]] öyrənmək üçün distribütorla başla.',
            },
            effects: { liquidity: -5, profitability: 10, marketTrust: 5, risk: -5 },
            feedback: {
              en: 'Initial export pallets clear smoothly at modest wholesale margins, proving foreign demand without straining your cash register.',
              tr: 'İlk ihracat paletleri sorunsuz alıcı bulur; kasayı yormadan dış talep doğrulanmış olur.',
              az: 'İlk ixrac partiyaları problemsiz satılır və kassanı yormadan xarici tələb təsdiqlənir.',
            },
            balanceSheetNote: {
              en: 'Staged market entry caps downside cash outlay while creating an option to scale exports later.',
              tr: 'Kademeli pazar girişi nakit riskini sınırlar ve ileride ihracatı büyütme opsiyonu yaratır.',
              az: 'Mərhələli bazara çıxış nağd riskini məhdudlaşdırır və gələcəkdə ixracı böyütmək imkanı verir.',
            },
            termsUsed: ['fx-revenue-diversification', 'unit-economics'],
          },
          {
            id: 'sme-q8-c',
            label: 'C',
            title: {
              en: 'Stay 100% focused on domestic market share',
              tr: '%100 iç pazara odaklanıp mevcut şehir içi payını büyüt',
              az: '100% daxili bazara fokuslanıb yerli bazar payını böyüt',
            },
            description: {
              en: 'Skip customs paperwork and invest spare cash strictly into dominating İzmir and Aegean retail shelves.',
              tr: 'Gümrük ve kargo zahmetinden kaçın; nakdi tamamen İzmir ve Ege perakende hâkimiyetine ayır.',
              az: 'Gömrük prosedurlarından yayın; bütün vəsaiti daxili pərakəndə üstünlüyünə yönəlt.',
            },
            effects: { liquidity: 10, profitability: 5, marketTrust: 5, risk: 5 },
            feedback: {
              en: 'Domestic cash stays strong and simple to manage, though your business remains 100% exposed to local inflation and lira swings.',
              tr: 'İç piyasa nakdi güçlü ve sade kalır; ancak işletmeniz %100 yerel enflasyon ve kur hareketlerine açık olmaya devam eder.',
              az: 'Daxili nağd axını güclü və sadə qalır, lakin biznesiniz 100% yerli inflyasiya və məzənnə riskinə açıq qalır.',
            },
            balanceSheetNote: {
              en: 'Preserves operational focus and near-term liquidity, leaving currency-mismatch exposure unhedged.',
              tr: 'Operasyonel odağı ve yakın vadeli likiditeyi korur ancak kur uyumsuzluğu riskini açık bırakır.',
              az: 'Əməliyyat fokusunu və likvidliyi qoruyur, lakin valyuta riskini açıq saxlayır.',
            },
            termsUsed: ['fx-revenue-diversification'],
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // YEAR 3 (Q9 – Q12): FRANCHISING, INSTITUTIONALIZATION & ENDGAME
  // ==========================================================================
  {
    quarterNumber: 9,
    year: 3,
    quarterOfYear: 1,
    label: 'Y3 • Q9',
    theme: {
      en: 'Interest Rate Cuts & Refinancing Window',
      tr: 'Faiz İndirimi ve Yeniden Finansman Penceresi',
      az: 'Faiz Endirimi və Yenidən Maliyyələşmə Pəncərəsi',
    },
    macroBaseline: {
      loanAprPct: 39.0,
      posCommissionPct: 2.6,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'sme-y3-q9-refinancing-window',
        speakerId: 'nazli',
        title: {
          en: 'Interest Rate Cuts & Refinancing Window',
          tr: 'Faiz İndirimi ve Yeniden Finansman Penceresi',
          az: 'Faiz Endirimi və Yenidən Maliyyələşmə Pəncərəsi',
        },
        situation: {
          en: 'With inflation finally cooling, commercial loan APRs drop from 62% toward 39%. Nazlı Hanım calls with an invitation: “{player}, rates just turned in your favor! We can execute a clean [[debt-consolidation|Debt Consolidation]] to slash your [[wacc|Weighted Average Cost of Capital (WACC)]], wipe debt to zero, or deploy [[leverage|Financial Leverage]] to buy your raw-material supplier.”',
          tr: 'Enflasyon nihayet soğurken ticari kredi faizleri %62’den %39’a geriliyor. Nazlı Hanım telefon açıyor: “{player}, faiz rüzgârı lehine döndü! Dağınık borçlarını tek kredide toplayıp [[debt-consolidation|Borç Konsolidasyonu]] ile [[wacc|Sermaye Maliyetini (WACC)]] düşürebilir, borcu sıfırlayabilir ya da [[leverage|Finansal Kaldıraçla]] tedarikçini satın alabilirsin.”',
          az: 'İnflyasiya səngiyərkən kommersiya kredit faizləri 62%-dən 39%-ə enir. Nazlı Xanım zəng edir: “{player}, faizlər xeyrinə dönüb! [[debt-consolidation|Borc Konsolidasiyası]] ilə [[wacc|Kapital Dəyərini (WACC)]] endirə, borcu sıfırlaya və ya [[leverage|Maliyyə Kaldıracı]] ilə təchizatçını ala bilərsən.”',
        },
        marketSignal: {
          en: 'COMMERCIAL LOAN APR: 62% → 39% · REFINANCING WINDOW OPEN',
          tr: 'TİCARİ KREDİ FAİZİ: %62 → %39 · YENİDEN FİNANSMAN PENCERESİ AÇIK',
          az: 'KOMMERSİYA KREDİTİ: 62% → 39% · YENİDƏN MALİYYƏLƏŞMƏ AÇIQDIR',
        },
        keyTerms: ['debt-consolidation', 'wacc', 'leverage'],
        chartData: {
          type: 'line',
          title: {
            en: 'Commercial SME Loan APR Trajectory (%)',
            tr: 'KOBİ Ticari Kredi Faiz Seyri (%)',
            az: 'KOB Kommersiya Krediti Faizi (%)',
          },
          unit: '%',
          points: [
            { label: 'Y1 Q4', value: 62 },
            { label: 'Y2 Q6', value: 58 },
            { label: 'Y2 Q8', value: 52 },
            { label: 'Y3 Q9', value: 39, highlight: true },
          ],
        },
        choices: [
          {
            id: 'sme-q9-a',
            label: 'A',
            title: {
              en: 'Consolidate short-term debts into a lower-rate term loan',
              tr: 'Kısa vadeli pahalı borçları düşük faizli uzun vadeli tek kredide birleştir',
              az: 'Yüksək faizli qısa borcları aşağı faizli uzunmüddətli vahid kreditdə birləşdir',
            },
            description: {
              en: 'Execute a textbook [[debt-consolidation|Debt Consolidation]]—extending maturities, freeing monthly cash flow, and lowering blended [[wacc|WACC]].',
              tr: 'Ders kitabı niteliğinde [[debt-consolidation|Borç Konsolidasyonu]] yap; vadeyi uzat, aylık nakdi rahatlat ve [[wacc|WACC]] oranını düşür.',
              az: 'Klassik [[debt-consolidation|Borc Konsolidasiyası]] apar; müddəti uzat, aylıq nağd axınını rahatlat və [[wacc|WACC]] dəyərini azalt.',
            },
            effects: { liquidity: 15, profitability: 10, marketTrust: 10, risk: -15 },
            macroEffects: { loanAprPct: -4 },
            feedback: {
              en: 'Monthly debt installments fall by a third immediately, earning you Prime SME status at Nazlı Hanım’s branch.',
              tr: 'Aylık taksit yükü anında üçte bir oranında hafifler ve Nazlı Hanım’ın şubesinde Seçkin KOBİ statüsü kazanırsınız.',
              az: 'Aylıq kredit ödənişləri dərhal üçdə bir azalır və Nazlı Xanımın bankında Prime KOB statusu qazanırsınız.',
            },
            balanceSheetNote: {
              en: 'Optimal capital-structure refinancing lowers interest expense and eliminates short-term rollover risk.',
              tr: 'Optimum sermaye yapısı refinansmanı faiz giderini düşürür ve kısa vadeli vade riskini siler.',
              az: 'Optimal yenidən maliyyələşmə faiz xərcini azaldır və qısamüddətli vaxt riskini aradan qaldırır.',
            },
            termsUsed: ['debt-consolidation', 'wacc'],
          },
          {
            id: 'sme-q9-b',
            label: 'B',
            title: {
              en: 'Prepay debt with excess cash and operate debt-free',
              tr: 'Kasadaki fazla nakitle tüm borçları kapatıp sıfır kaldıraçla çalış',
              az: 'Artıq nağd vəsaitlə bütün borcları ödəyib sıfır borcla işlə',
            },
            description: {
              en: 'Eliminate bank [[leverage|Financial Leverage]] entirely—accepting a temporary cash dip for total independence and rock-bottom solvency risk.',
              tr: 'Banka [[leverage|Finansal Kaldıracını]] tamamen sıfırla; geçici nakit çıkışı karşılığında tam bağımsızlık ve minimum risk kazan.',
              az: 'Bank [[leverage|Maliyyə Kaldıracını]] tam sıfırla; müvəqqəti nağd azalması müqabilində tam müstəqillik və minimum risk qazan.',
            },
            effects: { liquidity: -20, profitability: 5, marketTrust: 15, risk: -20 },
            feedback: {
              en: 'You frame the zero-balance bank discharge letter behind your desk—sleeping peacefully with zero interest outflow every month.',
              tr: 'Sıfır bakiye borcu yoktur yazısını masanızın arkasına asarsınız; her ay sıfır faiz gideriyle huzurla büyürsünüz.',
              az: 'Sıfır borc arayışını masanızın arxasına asırsınız; hər ay sıfır faiz xərci ilə rahat fəaliyyət göstərirsiniz.',
            },
            balanceSheetNote: {
              en: 'Ultra-conservative balance sheet maximizes resilience, though foregoing low-cost debt slightly raises equity WACC.',
              tr: 'Son derece ihtiyatlı bilanço dayanıklılığı zirveye taşır; ancak uygun borç kaldıracından vazgeçilir.',
              az: 'Çox ehtiyatlı balans dayanıqlığı maksimuma qaldırır, lakin ucuz borc üstünlüyündən imtina edilir.',
            },
            termsUsed: ['leverage', 'wacc'],
          },
          {
            id: 'sme-q9-c',
            label: 'C',
            title: {
              en: 'Borrow maximally to acquire a local raw-material supplier',
              tr: 'Azami kredi kullanarak yerel hammadde tedarikçisini satın al',
              az: 'Maksimal kredit götürərək yerli xammal təchizatçısını satın al',
            },
            description: {
              en: 'Use high [[leverage|Financial Leverage]] to vertically integrate roasting and packaging supply—unlocking big profit upside while doubling debt risk.',
              tr: 'Yüksek [[leverage|Finansal Kaldıraç]] kullanarak tedarik ve ambalajı dikey entegre et; yüksek kâr potansiyeline karşın borç riskini büyüt.',
              az: 'Yüksək [[leverage|Maliyyə Kaldıracı]] ilə təchizatı şaquli inteqrasiya et; böyük mənfəət əvəzində borc riskini artır.',
            },
            effects: { liquidity: -15, profitability: 20, marketTrust: 5, risk: 20 },
            feedback: {
              en: 'Owning your own packaging and roasting supply slashes unit costs dramatically, though heavy loan covenants keep Mehmet Bey watching every lira.',
              tr: 'Kendi tedarik ve ambalaj hattınıza sahip olmak birim maliyetleri sertçe indirir; ancak ağır kredi taksitleri Mehmet Bey’i tetikte tutar.',
              az: 'Öz təchizat xəttinizə sahib olmaq vahid xərcləri kəskin azaldır, lakin ağır kredit öhdəlikləri diqqət tələb edir.',
            },
            balanceSheetNote: {
              en: 'Leveraged vertical integration expands gross margin significantly while elevating Debt & Tax Risk.',
              tr: 'Kaldıraçlı dikey entegrasyon brüt marjı belirgin artırır ancak Borç & Vergi Riskini yükseltir.',
              az: 'Kreditli şaquli inteqrasiya ümumi marjanı artırır, lakin Borc və Vergi Riskini yüksəldir.',
            },
            termsUsed: ['leverage', 'vertical-integration'],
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
      en: 'Franchise Demand vs. Quality Control',
      tr: 'Franchise Talebi ve Kalite Kontrol Dengesi',
      az: 'Françayzinq Tələbi və Keyfiyyət Nəzarəti',
    },
    macroBaseline: {
      loanAprPct: 35.0,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'sme-y3-q10-franchise-demand',
        speakerId: 'ayse',
        title: {
          en: 'Franchise Demand vs. Quality Control',
          tr: 'Franchise Talebi ve Kalite Kontrol Dengesi',
          az: 'Françayzinq Tələbi və Keyfiyyət Nəzarəti',
        },
        situation: {
          en: 'Investors from Ankara and Bursa arrive with signed checks asking to license your roaring brand. Usta Başısı Ayşe Hanım crosses her arms thoughtfully: “{player}, a [[franchising-model|Franchising Model]] brings fast upfront cash, yet watch the [[principal-agent-problem|Principal-Agent Problem]]—one sloppy franchisee cutting corners can ruin three years of [[brand-equity|Brand Equity]]!”',
          tr: 'Ankara ve Bursa’dan yatırımcılar markanızın isim hakkını almak için teklif dosyalarıyla geliyor. Usta Başısı Ayşe Hanım düşünceli biçimde uyarıyor: “{player}, [[franchising-model|Franchise Modeli]] hızlı nakit getirir ama [[principal-agent-problem|Asil-Vekil Problemine]] dikkat—kaliteden çalan tek bir şube üç yıllık [[brand-equity|Marka Değerimizi]] zedeler!”',
          az: 'Ankara və Bursadan investorlar brendinizin françayzinqini almaq üçün gəlirlər. Baş Usta Ayşə Xanım xəbərdarlıq edir: “{player}, [[franchising-model|Françayzinq Modeli]] sürətli nağd gəlir gətirir, amma [[principal-agent-problem|Prinsipal-Agent Probleminə]] diqqət—keyfiyyətdən kəsən bir filial üçillik [[brand-equity|Brend Dəyərimizi]] dağıda bilər!”',
        },
        marketSignal: {
          en: 'ANKARA & BURSA FRANCHISE BIDS · BRAND EQUITY AT PEAK · QUALITY AUDIT CHOICE',
          tr: 'ANKARA & BURSA FRANCHISE TALEBİ · MARKA DEĞERİ ZİRVEDE · KALİTE SEÇİMİ',
          az: 'ANKARA VƏ BURSA FRANÇAYZİNQ TƏLƏBİ · BREND DƏYƏRİ ZİRVƏDƏ',
        },
        keyTerms: ['franchising-model', 'brand-equity', 'principal-agent-problem'],
        choices: [
          {
            id: 'sme-q10-a',
            label: 'A',
            title: {
              en: 'Launch a strict franchise model with centralized supply',
              tr: 'Merkezi hammadde zorunlu ve sıkı denetimli franchise modeli başlat',
              az: 'Mərkəzləşdirilmiş təchizatlı və sərt nəzarətli françayzinq başlat',
            },
            description: {
              en: 'Scale asset-light via [[franchising-model|Franchising Model]] fees while solving the [[principal-agent-problem|Principal-Agent Problem]] by mandating all beans and packaging ship directly from your İzmir hub.',
              tr: '[[franchising-model|Franchise]] giriş bedelleriyle sermaye hafif büyü; tüm çekirdek ve ambalajı İzmir merkezinizden zorunlu kılarak [[principal-agent-problem|Asil-Vekil Problemini]] çöz.',
              az: '[[franchising-model|Françayzinq]] haqları ilə yüngül kapitalla böyü; bütün xammalı mərkəzdən göndərməklə [[principal-agent-problem|Prinsipal-Agent Problemini]] həll et.',
            },
            effects: { liquidity: 25, profitability: 15, marketTrust: 10, risk: 5 },
            feedback: {
              en: 'Upfront franchise fees flood your cash register, and centralized roasting supply guarantees identical taste in Ankara, Bursa, and İzmir!',
              tr: 'Peşin franchise bedelleri kasayı doldurur; merkezi kavurma tedariki sayesinde Ankara ve Bursa’da aynı lezzet standardı korunur!',
              az: 'Françayzinq giriş haqları kassanı doldurur, mərkəzləşdirilmiş təchizat isə bütün şəhərlərdə eyni dad standartını qoruyur!',
            },
            balanceSheetNote: {
              en: 'Asset-light expansion generates high-ROIC recurring royalties and wholesale supply margins.',
              tr: 'Düşük sermayeli büyüme yüksek getirili sürekli royalty ve merkezi tedarik marjı üretir.',
              az: 'Az-kapitallı genişlənmə yüksək gəlirli daimi royalti və mərkəzi təchizat marjası yaradır.',
            },
            termsUsed: ['franchising-model', 'principal-agent-problem', 'brand-equity'],
            addFlags: ['franchisor'],
          },
          {
            id: 'sme-q10-b',
            label: 'B',
            title: {
              en: 'Open only company-owned branches to guard 100% quality',
              tr: 'Kaliteyi %100 korumak için yalnızca kendi öz şubelerini aç',
              az: 'Keyfiyyəti 100% qorumaq üçün yalnız öz filiallarını aç',
            },
            description: {
              en: 'Reject outside franchisees and fund your own Ankara flagship—preserving spotless [[brand-equity|Brand Equity]] at heavy upfront cash cost.',
              tr: 'Dış franchise vermeyip kendi Ankara şubeni finanse et; yüksek nakit maliyeti karşılığında kusursuz [[brand-equity|Marka Değerini]] koru.',
              az: 'Kənar françayzinqi rədd edib öz filialını maliyyələşdir; yüksək nağd xərc bahasına qüsursuz [[brand-equity|Brend Dəyərini]] qoru.',
            },
            effects: { liquidity: -20, profitability: 10, marketTrust: 15, risk: 5 },
            feedback: {
              en: 'Every espresso shot meets Ayşe Hanım’s exacting craft standards and customers rave, though opening on your own balance sheet drains cash.',
              tr: 'Her fincan Ayşe Hanım’ın kusursuz standardını tutturur ve hayranlık toplar; ancak öz kaynakla şube açmak kasayı belirgin azaltır.',
              az: 'Hər məhsul Ayşə Xanımın yüksək standartına uyğun olur və böyük rəğbət qazanır, lakin öz vəsaitlə açılış kassanı azaldır.',
            },
            balanceSheetNote: {
              en: 'Full vertical control eliminates principal-agent dilution but scales more slowly and capital-intensively.',
              tr: 'Tam kontrol asil-vekil riskini sıfırlar ancak daha sermaye yoğun ve yavaş büyür.',
              az: 'Tam nəzarət prinsipal-agent riskini aradan qaldırır, amma daha çox kapital tələb edir.',
            },
            termsUsed: ['brand-equity', 'principal-agent-problem'],
          },
          {
            id: 'sme-q10-c',
            label: 'C',
            title: {
              en: 'License your packaged brand exclusively to supermarket chains',
              tr: 'Paketli ürün markanı ulusal zincir market raflarına lisansla',
              az: 'Qablaşdırılmış brendini milli supermarket şəbəkələrinə lisenziyala',
            },
            description: {
              en: 'Skip retail store management altogether and collect clean wholesale royalties from gourmet supermarket aisles nationwide.',
              tr: 'Mağaza işletmeciliği riskine girmeden ulusal gurme market raflarından düzenli toptan gelir ve marka payı topla.',
              az: 'Mağaza idarəçiliyi riskinə girmədən ölkə üzrə gurme supermarket rəflərindən sabit gəlir topla.',
            },
            effects: { liquidity: 15, profitability: 10, marketTrust: 0, risk: -5 },
            feedback: {
              en: 'Your signature turquoise coffee tins line hundreds of gourmet shelves—bringing steady, low-risk wholesale cash without retail headaches.',
              tr: 'İmza turkuaz kahve kutularınız yüzlerce gurme rafta yerini alır; mağaza stresi olmadan düzenli toptan nakit akar.',
              az: 'Firuzəyi qəhvə qutularınız yüzlərlə gurme rəfdə yer alır; mağaza yükü olmadan sabit topdan nağd axını yaranır.',
            },
            balanceSheetNote: {
              en: 'Low-risk FMCG channel diversification lifts cash generation with minimal incremental overhead.',
              tr: 'Düşük riskli perakende kanal çeşitlendirmesi, minimum ek sabit giderle nakit üretimini artırır.',
              az: 'Aşağı riskli satış kanalı şaxələndirməsi minimal sabit xərclə nağd axınını gücləndirir.',
            },
            termsUsed: ['brand-equity', 'economies-of-scale'],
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
      en: 'Angel Investor / Regional Private Equity Buy-In',
      tr: 'Melek Yatırımcı ve Büyüme Fonu Ortaklık Teklifi',
      az: 'Mələk İnvestor və İnkişaf Fondu Təklifi',
    },
    macroBaseline: {
      loanAprPct: 32.0,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'sme-y3-q11-growth-fund',
        speakerId: 'mehmet',
        title: {
          en: 'Angel Investor / Regional Private Equity Buy-In',
          tr: 'Melek Yatırımcı ve Büyüme Fonu Ortaklık Teklifi',
          az: 'Mələk İnvestor və İnkişaf Fondu Təklifi',
        },
        situation: {
          en: 'An Istanbul SME growth fund submits a formal term sheet offering growth capital for a 25% minority stake. Mali Müşavir Mehmet Bey adjusts his spectacles proudly: “{player}, three years ago we worried about Monday’s rent—now funds compete on your [[valuation|Valuation]]! Weigh equity [[equity-dilution|Dilution]] against institutional [[corporate-governance|Corporate Governance]].”',
          tr: 'İstanbul’dan bir KOBİ büyüme fonu %25 azınlık hisse karşılığında resmi yatırım niyet mektubu sunuyor. Mali Müşavir Mehmet Bey gururla gözlüğünü düzeltiyor: “{player}, üç yıl önce Pazartesi kirasını düşünüyorduk—şimdi fonlar [[valuation|Şirket Değerlemen]] için yarışıyor! [[equity-dilution|Hisse Sulandırması]] ile kurumsal [[corporate-governance|Kurumsal Yönetişimi]] iyi tart.”',
          az: 'İstanbuldan bir KOB inkişaf fondu 25% pay müqabilində rəsmi investisiya təklifi göndərib. Mühasib Mehmet Bəy qürurla bildirir: “{player}, üç il əvvəl icarəni düşünürdük—indi fondlar [[valuation|Biznes Qiymətləndirmən]] üçün yarışır! [[equity-dilution|Pay Bölünməsini]] [[corporate-governance|Korporativ İdarəetmə]] ilə yaxşı ölç.”',
        },
        marketSignal: {
          en: 'SME GROWTH FUND TERM SHEET · 25% MINORITY STAKE · NATIONAL SCALE-UP',
          tr: 'KOBİ BÜYÜME FONU TEKLİFİ · %25 AZINLIK HİSSE · ULUSAL ÖLÇEKLENME',
          az: 'KOB İNKİŞAF FONDU TƏKLİFİ · 25% AZLIQ PAYI · MİLLİ MİQYASLANMA',
        },
        keyTerms: ['valuation', 'equity-dilution', 'corporate-governance'],
        choices: [
          {
            id: 'sme-q11-a',
            label: 'A',
            title: {
              en: 'Accept the 25% investment and formalize an independent board',
              tr: '%25 yatırımı kabul et ve bağımsız yönetim kuruluyla kurumsallaş',
              az: '25%-lik investisiyanı qəbul et və müstəqil idarə heyəti qur',
            },
            description: {
              en: 'Bring in smart institutional capital at an attractive [[valuation|Valuation]]—trading 25% [[equity-dilution|Dilution]] for massive cash firepower and [[corporate-governance|Corporate Governance]].',
              tr: 'Cazip [[valuation|Değerleme]] ile kurumsal sermaye al; %25 [[equity-dilution|Hisse Sulandırması]] karşılığında güçlü nakit ve [[corporate-governance|Kurumsal Yönetişim]] kazan.',
              az: 'Cəlbedici [[valuation|Qiymətləndirmə]] ilə institusional kapital cəlb et; 25% [[equity-dilution|Pay Bölünməsi]] müqabilində güclü nağd və [[corporate-governance|Korporativ İdarəetmə]] qazan.',
            },
            effects: { liquidity: 30, profitability: 10, marketTrust: 15, risk: -15 },
            feedback: {
              en: 'Equity cash transforms your balance sheet overnight, banks slash borrowing spreads, and national distribution doors swing wide open.',
              tr: 'Öz sermaye girişi bilançonuzu bir gecede güçlendirir; bankalar kredi faizini düşürür ve ulusal dağıtım kapıları sonuna kadar açılır.',
              az: 'Kapital inyeksiyası balansınızı bir gecədə möhkəmləndirir, bank faizləri enir və milli distribüsiya qapıları açılır.',
            },
            balanceSheetNote: {
              en: 'Non-debt equity injection fortifies solvency and institutionalizes financial governance.',
              tr: 'Borçsuz öz sermaye enjeksiyonu ödeme gücünü pekiştirir ve finansal yönetişimi kurumsallaştırır.',
              az: 'Borcsuz kapital girişi ödəmə qabiliyyətini gücləndirir və maliyyə idarəçiliyini rəsmiləşdirir.',
            },
            termsUsed: ['valuation', 'equity-dilution', 'corporate-governance'],
          },
          {
            id: 'sme-q11-b',
            label: 'B',
            title: {
              en: 'Negotiate revenue-based financing to avoid equity dilution',
              tr: 'Hisse vermemek için ciroya dayalı finansman anlaşması müzakere et',
              az: 'Pay verməmək üçün dövriyyəyə bağlı maliyyələşmə razılaşması bağla',
            },
            description: {
              en: 'Keep 100% founder ownership with zero [[equity-dilution|Dilution]], repaying growth funds smoothly as a small share of future monthly sales.',
              tr: 'Sıfır [[equity-dilution|Hisse Sulandırmasıyla]] %100 sahipliği koru; büyüme fonunu gelecekteki aylık cirodan küçük bir payla geri öde.',
              az: 'Sıfır [[equity-dilution|Pay Bölünməsi]] ilə 100% sahibliyi qoru; maliyyələşməni gələcək aylıq satışlardan kiçik payla ödə.',
            },
            effects: { liquidity: 15, profitability: 0, marketTrust: 10, risk: 5 },
            feedback: {
              en: 'You retain 100% ownership while securing growth capital whose repayments flex automatically with seasonal sales.',
              tr: '%100 mülkiyetinizi korurken geri ödemeleri mevsimsel satışlara göre esneyen akıllı bir büyüme finansmanı sağlarsınız.',
              az: '100% mülkiyyətinizi qoruyaraq ödənişləri mövsümi satışlara uyğunlaşan çevik böyümə kapitalı əldə edirsiniz.',
            },
            balanceSheetNote: {
              en: 'Preserves full founder equity upside while introducing moderate variable revenue-share obligations.',
              tr: 'Kurucu hisse değerini eksiksiz korurken ölçülü ve esnek ciro paylaşım yükümlülüğü getirir.',
              az: 'Təsisçi payını tam qoruyur, əvəzində mülayim və çevik dövriyyə öhdəliyi yaradır.',
            },
            termsUsed: ['equity-dilution', 'valuation'],
          },
          {
            id: 'sme-q11-c',
            label: 'C',
            title: {
              en: 'Remain 100% founder-owned and compound organically',
              tr: '%100 bağımsız aile/kurucu işletmesi olarak organik büyümeyi seç',
              az: '100% müstəqil qurucu biznesi kimi orqanik böyüməni seç',
            },
            description: {
              en: 'Politely decline external funds and grow strictly out of retained earnings—protecting founder autonomy and zero investor pressure.',
              tr: 'Dış fonları nazikçe reddet ve tamamen dağıtılmamış kârlarla büyü; kurucu özerkliğini ve sıfır yatırımcı baskısını koru.',
              az: 'Kənar fondları nəzakətlə rədd et və yalnız öz mənfəətinlə böyü; tam müstəqilliyi qoru.',
            },
            effects: { liquidity: 0, profitability: 5, marketTrust: 10, risk: -10 },
            feedback: {
              en: 'Your team cheers your fierce independence—your shop stays rooted in İzmir craftsmanship with zero external exit pressure.',
              tr: 'Ekibiniz bağımsız duruşunuzu alkışlar; markanız dış çıkış baskısı olmadan İzmir zanaat kültürüne kök salmaya devam eder.',
              az: 'Komandanız müstəqil qərarınızı alqışlayır; brendiniz kənar təzyiq olmadan keyfiyyət ənənəsini qoruyur.',
            },
            balanceSheetNote: {
              en: 'Self-funded organic compounding avoids dilution and leverage, prioritizing durable stability over blitzscaling.',
              tr: 'Öz kaynaklı organik büyüme hem sulandırmadan hem kaldıraçtan kaçınarak kalıcı istikrarı önceliklendirir.',
              az: 'Öz vəsaitlə orqanik böyümə həm pay itkisindən, həm borcdan qaçaraq davamlı sabitliyi seçir.',
            },
            termsUsed: ['corporate-governance', 'free-cash-flow'],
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
      en: 'The 3-Year Milestone — Local Shop to Regional Institution',
      tr: '3. Yıl Dönüm Noktası — Yerel Dükkândan Bölgesel Markaya',
      az: '3-cü İl Zirvəsi — Yerli Dükandan Regional İnstituta',
    },
    macroBaseline: {
      loanAprPct: 30.0,
      posCommissionPct: 2.2,
    },
    triggerDynamicEvent: false,
    includeBoardAllocation: false,
    coreEvents: [
      {
        id: 'sme-y3-q12-regional-institution',
        speakerId: 'ayse',
        title: {
          en: 'The 3-Year Milestone — From Local Shop to Regional Institution',
          tr: '3. Yıl Dönüm Noktası — Yerel Dükkândan Bölgesel Markaya',
          az: '3-cü İl Zirvəsi — Yerli Dükandan Regional İnstituta',
        },
        situation: {
          en: 'Three turbulent years of inflation, rent shocks, POS blocks, and bazaar check crises conclude as Mehmet Bey, Ayşe Hanım, Cevdet, and Nazlı Hanım gather in your bright İzmir roastery. Ayşe Hanım raises a copper cup of Turkish coffee: “You kept the shutters rising every morning, {player}. Now define our next decade’s [[brand-legacy|Brand Legacy]], [[free-cash-flow|Free Cash Flow]], and [[sustainable-competitive-advantage|Sustainable Competitive Advantage]].”',
          tr: 'Enflasyon, kira şoku, POS blokeleri ve çek krizleriyle geçen üç çalkantılı yılın sonunda Mehmet Bey, Ayşe Hanım, Cevdet ve Nazlı Hanım İzmir kavurma atölyenizde buluşuyor. Ayşe Hanım bakır fincanını kaldırıyor: “Her sabah kepenkleri gururla açtın {player}. Şimdi önümüzdeki on yılın [[brand-legacy|Marka Mirasını]], [[free-cash-flow|Serbest Nakit Akışını]] ve [[sustainable-competitive-advantage|Sürdürülebilir Rekabet Avantajını]] belirle.”',
          az: 'İnflyasiya, icarə şoku, POS blokları və çek böhranları ilə dolu üç çətin ilin sonunda bütün komanda İzmirdəki emalatxananızda toplaşıb. Ayşə Xanım mis fincanı qaldırır: “Hər səhər qapıları qürurla açdın, {player}. İndi növbəti onilliyin [[brand-legacy|Brend İrsini]], [[free-cash-flow|Sərbəst Pul Axınını]] və [[sustainable-competitive-advantage|Davamlı Rəqabət Üstünlüyünü]] müəyyən et.”',
        },
        marketSignal: {
          en: '3-YEAR BALANCE SHEET REVIEW · NEXT-DECADE CAPITAL ALLOCATION',
          tr: '3 YILLIK BİLANÇO KAPANIŞI · GELECEK ON YIL SERMAYE DOKTRİNİ',
          az: '3 İLLİK BALANS YEKUNU · NÖVBƏTİ ONİLLİYİN KAPİTAL DOKTRİNASI',
        },
        keyTerms: ['sustainable-competitive-advantage', 'free-cash-flow', 'brand-legacy'],
        choices: [
          {
            id: 'sme-q12-a',
            label: 'A',
            title: {
              en: 'Institutionalize employee profit-sharing & a 6-month crisis buffer',
              tr: 'Çalışan kâr paylaşımını kurumsallaştır ve 6 aylık kriz nakit rezervi kur',
              az: 'İşçilərlə mənfəət bölgüsünü rəsmiləşdir və 6 aylıq böhran buferi yarat',
            },
            description: {
              en: 'Anchor your [[brand-legacy|Brand Legacy]] in resilient [[free-cash-flow|Free Cash Flow]] reserves and loyal craftspeople who share in every future milestone.',
              tr: '[[brand-legacy|Marka Mirasını]] güçlü [[free-cash-flow|Serbest Nakit Akışı]] tamponu ve başarıya ortak olan sadık ustalar üzerine inşa et.',
              az: '[[brand-legacy|Brend İrsini]] möhkəm [[free-cash-flow|Sərbəst Pul Axını]] ehtiyatı və uğura şərik sadiq ustalar üzərində qur.',
            },
            effects: { liquidity: 10, profitability: 5, marketTrust: 20, risk: -15 },
            feedback: {
              en: 'Your İzmir workshop becomes a textbook Turkish SME benchmark—beloved by staff, revered in the bazaar, and unshakeable in future cycles.',
              tr: 'İzmir atölyeniz çalışanların sahiplendiği, çarşının saygı duyduğu ve gelecek krizlere karşı sarsılmaz örnek bir KOBİ kurumuna dönüşür.',
              az: 'Emalatxananız işçilərin sahibləndiyi, bazarın hörmət etdiyi və gələcək böhranlara qarşı sarsılmaz nümunəvi KOB institutuna çevrilir.',
            },
            balanceSheetNote: {
              en: 'Fortress liquidity + stakeholder alignment maximizes multi-decade survival and compounding.',
              tr: 'Kale tipi likidite ve paydaş uyumu uzun vadeli hayatta kalma ve bileşik büyümeyi maksimize eder.',
              az: 'Güclü likvidlik və maraqlı tərəf harmoniyası uzunmüddətli davamlılığı maksimuma çatdırır.',
            },
            termsUsed: ['brand-legacy', 'free-cash-flow'],
          },
          {
            id: 'sme-q12-b',
            label: 'B',
            title: {
              en: 'Reinvest 100% of earnings into nationwide logistics & automation',
              tr: 'Kârın %100’ünü ulusal lojistik ağına ve tam otomasyona yatır',
              az: 'Mənfəətin 100%-ni milli logistika və tam avtomatlaşdırmaya yatır',
            },
            description: {
              en: 'Compound every lira into an automated regional roasting factory and cold-chain fleet—forging an unbeatable [[sustainable-competitive-advantage|Sustainable Competitive Advantage]].',
              tr: 'Her lirayı tam otomatik kavurma tesisi ve dağıtım filosuna yönlendirerek rakiplerin erişemeyeceği [[sustainable-competitive-advantage|Sürdürülebilir Rekabet Avantajı]] kur.',
              az: 'Hər lirəni avtomatlaşdırılmış istehsal və logistikaya yönəldərək [[sustainable-competitive-advantage|Davamlı Rəqabət Üstünlüyü]] yarat.',
            },
            effects: { liquidity: -15, profitability: 20, marketTrust: 10, risk: 10 },
            feedback: {
              en: 'Automated roasting hubs ship from İzmir to all 81 provinces—transforming your neighborhood shop into a formidable national consumer powerhouse.',
              tr: 'Otomatik tesisler İzmir’den 81 ile sevkiyat yapar; mahalle atölyeniz güçlü bir ulusal tüketici markasına dönüşür.',
              az: 'Avtomatlaşdırılmış müəssisəniz ölkə boyu çatdırılma edir; yerli dükanınız güclü milli brendə çevrilir.',
            },
            balanceSheetNote: {
              en: 'High-reinvestment scale doctrine maximizes future earnings power with calculated execution risk.',
              tr: 'Yüksek yeniden yatırım ölçek doktrini, hesaplı uygulama riskiyle gelecekteki kâr gücünü maksimize eder.',
              az: 'Yüksək reinvestisiya doktrinası hesablı icra riski ilə gələcək mənfəət gücünü maksimuma çatdırır.',
            },
            termsUsed: ['sustainable-competitive-advantage', 'capex'],
          },
          {
            id: 'sme-q12-c',
            label: 'C',
            title: {
              en: 'Distribute a healthy dividend while keeping low-debt regional dominance',
              tr: 'Düşük borçlu bölgesel liderliği koruyup sağlıklı temettü dağıt',
              az: 'Aşağı borclu regional liderliyi qoruyub sağlam dividend bölüşdür',
            },
            description: {
              en: 'Reward yourself and stakeholders with disciplined [[free-cash-flow|Free Cash Flow]] dividends while defending your profitable Aegean stronghold.',
              tr: 'Kârlı Ege kaleni korurken disiplinli [[free-cash-flow|Serbest Nakit Akışı]] temettüleriyle emeğinin karşılığını dengeli biçimde al.',
              az: 'Mənfəətli regional mövqeyini qoruyaraq intizamlı [[free-cash-flow|Sərbəst Pul Axını]] dividendləri ilə zəhmətinin bəhrəsini götür.',
            },
            effects: { liquidity: -5, profitability: 10, marketTrust: 15, risk: -10 },
            feedback: {
              en: 'Balanced, debt-light, and cash-generative: your business thrives as a prestigious Aegean institution delivering reliable real wealth year after year.',
              tr: 'Dengeli, düşük borçlu ve güçlü nakit üreten yapınızla markanız her yıl reel refah sunan saygın bir Ege kurumuna dönüşür.',
              az: 'Tarazlı, az borclu və güclü nağd yaradan quruluşla biznesiniz hər il real rifah gətirən hörmətli regional brendə çevrilir.',
            },
            balanceSheetNote: {
              en: 'Capital-efficient cash-cow balance between real shareholder payouts and regional moat preservation.',
              tr: 'Reel ortak getirisi ile bölgesel rekabet hendeğini koruyan sermaye verimli denge modeli.',
              az: 'Real sahibkar gəliri ilə regional rəqabət üstünlüyünü qoruyan kapital-səmərəli model.',
            },
            termsUsed: ['free-cash-flow', 'brand-legacy'],
          },
        ],
      },
    ],
  },
];
