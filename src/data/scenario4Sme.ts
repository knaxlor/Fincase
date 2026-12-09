import type {
  DynamicPoolEvent,
  QuarterlyStance,
  Scenario,
} from '../types/simulator';
import { SCENARIO_4_QUARTERS } from './scenario4Quarters';

const SCENARIO_4_EVENT_POOL: DynamicPoolEvent[] = [
  {
    id: 'sme-pool-bounced-check',
    speakerId: 'nazli',
    categoryBadge: {
      en: 'CASH REGISTER ALERT',
      tr: 'KASA & ÇEK ALARMI',
      az: 'KASSA VƏ ÇEK HƏYƏCANI',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'liquidity',
      operator: '<',
      value: 35,
    },
    priority: 105,
    title: {
      en: 'Bounced Customer Check Before Friday Payroll',
      tr: 'Cuma Maaşı Öncesi Karşılıksız Müşteri Çeki',
      az: 'Cümə Əməkhaqqı Öncəsi Qarşılıqsız Çek',
    },
    description: {
      en: 'Nazlı Hanım phones urgently on Thursday afternoon: “{player}, your wholesale buyer’s post-dated check just bounced at clearing! That opens an immediate [[working-capital-gap|Working Capital Gap]] before Friday payroll—unless you accelerate [[receivables-collection|Receivables Collection]], you’re staring at a [[liquidity-crunch|Liquidity Crunch]].”',
      tr: 'Nazlı Hanım Perşembe öğleden sonra acil arıyor: “{player}, toptan müşterinin vadeli çeki takastan karşılıksız döndü! Cuma maaşı öncesi ani bir [[working-capital-gap|İşletme Sermayesi Açığı]] doğdu—[[receivables-collection|Alacak Tahsilatını]] hızlandırmazsan [[liquidity-crunch|Likidite Sıkışıklığı]] kapıda.”',
      az: 'Nazlı Xanım cümə axşamı təcili zəng edir: “{player}, topdan alıcının müddətli çeki bankdan qarşılıqsız qayıtdı! Cümə əməkhaqqı öncəsi [[working-capital-gap|İşçi Kapitalı Boşluğu]] yarandı—[[receivables-collection|Debitor Yığımını]] sürətləndirməsən [[liquidity-crunch|Likvidlik Sıxışması]] baş verəcək.”',
    },
    marketSignal: {
      en: 'CASH REGISTER < 35 · WHOLESALE CHECK BOUNCED · FRIDAY PAYROLL DUE',
      tr: 'KASA < 35 · TOPTAN ÇEK KARŞILIKSIZ · CUMA MAAŞI YAKLAŞTI',
      az: 'KASSA < 35 · ÇEK QARŞILIQSIZ · CÜMƏ ƏMƏKHAQQI YAXINLAŞIR',
    },
    terms: ['working-capital-gap', 'liquidity-crunch', 'receivables-collection'],
    choices: [
      {
        id: 'sme-pool-chk-a',
        label: 'A',
        title: {
          en: 'Run a 48-hour weekend flash sale & tap KMH overdraft briefly',
          tr: '48 saatlik hafta sonu nakit kampanyası yap ve kısa süreli KMH kullan',
          az: '48 saatlıq nağd kampaniya başlat və qısa müddətli kredit xətti aç',
        },
        description: {
          en: 'Bridge the [[working-capital-gap|Working Capital Gap]] immediately so staff receive Friday wages on time, preserving workshop morale while paying modest overdraft interest.',
          tr: '[[working-capital-gap|İşletme Sermayesi Açığını]] anında kapatıp maaşları Cuma zamanında öde; ekip moralini koru, kısa süreli faiz öde.',
          az: '[[working-capital-gap|İşçi Kapitalı Boşluğunu]] dərhal bağlayıb maaşları vaxtında ödə; komanda ruhunu qoru, qısa faiz ödə.',
        },
        effects: { liquidity: 15, profitability: -5, marketTrust: 5, risk: 5 },
        feedback: {
          en: 'Payroll clears on Friday morning without a whisper of panic, and weekend flash-sale bags clear out slow-moving stock cleanly.',
          tr: 'Cuma sabahı maaşlar panik yaşanmadan yatar ve hafta sonu kampanyası yavaş dönen paketleri hızla nakde çevirir.',
          az: 'Cümə səhəri maaşlar problemsiz ödənilir və həftəsonu kampaniyası ehtiyatları sürətlə nağda çevirir.',
        },
        balanceSheetNote: {
          en: 'Prevents payroll default and operational breakdown while containing overdraft duration.',
          tr: 'Maaş gecikmesini ve operasyonel aksamayı önlerken kredi kullanım süresini kısa tutar.',
          az: 'Əməkhaqqı gecikməsinin qarşısını alır və kredit müddətini minimal saxlayır.',
        },
        termsUsed: ['working-capital-gap', 'liquidity-crunch'],
      },
      {
        id: 'sme-pool-chk-b',
        label: 'B',
        title: {
          en: 'Delay payroll by 10 days until you chase the delinquent buyer',
          tr: 'Borçlu alıcıdan tahsilat yapana kadar maaşları 10 gün ertele',
          az: 'Borclu alıcıdan pulu yığana qədər maaşları 10 gün gecikdir',
        },
        description: {
          en: 'Avoid bank overdraft costs and push hard on [[receivables-collection|Receivables Collection]], risking sharp artisan resentment.',
          tr: 'Banka faizinden kaçın ve [[receivables-collection|Alacak Tahsilatına]] yüklen; ancak atölye çalışanlarının güven kaybını göze al.',
          az: 'Bank faizindən yayın və [[receivables-collection|Debitor Yığımına]] fokuslan, amma işçilərin etibar itkisini gözə al.',
        },
        effects: { liquidity: 5, profitability: 0, marketTrust: -20, risk: 10 },
        feedback: {
          en: 'You avoid bank fees, yet delayed wages shake your workshop’s trust deeply and stir anxious gossip down the commercial street.',
          tr: 'Banka faizi ödemezsiniz ancak geciken maaşlar atölyedeki güveni derinden sarsar ve çarşıda endişeli dedikodular yayılır.',
          az: 'Bank faizindən qaçırsınız, lakin gecikən maaşlar emalatxanadakı etibarı ciddi sarsıdır və bazarda narahatlıq yaradır.',
        },
        balanceSheetNote: {
          en: 'Preserves nominal cash briefly at a severe cost to human capital and bazaar reputation.',
          tr: 'Kısa süreli nakit korurken beşeri sermaye ve çarşı itibarına ağır darbe vurur.',
          az: 'Qısamüddətli nağd qənaət naminə insan kapitalına və bazar nüfuzuna ağır zərbə vurur.',
        },
        termsUsed: ['receivables-collection', 'liquidity-crunch'],
      },
    ],
  },

  {
    id: 'sme-pool-tax-audit',
    speakerId: 'mehmet',
    categoryBadge: {
      en: 'TAX & SGK AUDIT',
      tr: 'VERGİ & SGK DENETİMİ',
      az: 'VERGİ VƏ SOSİAL AUDİT',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'risk',
      operator: '>',
      value: 65,
    },
    priority: 104,
    title: {
      en: 'Unexpected Tax & SGK e-Fatura Audit',
      tr: 'Sürpriz Vergi ve SGK e-Fatura İncelemesi',
      az: 'Gözlənilməz Vergi və e-Faktura Auditi',
    },
    description: {
      en: 'Inspectors notify your accountant to review e-Fatura stock ledgers and high-inflation inventory adjustments. Mehmet Bey opens his binder: “{player}, strict [[tax-compliance|Tax Compliance]] and proper [[inflation-accounting|Inflation Adjustment]] protect us—otherwise a surprise fine becomes an immediate [[contingent-liability|Contingent Liability]].”',
      tr: 'Vergi müfettişleri e-Fatura stok kayıtlarını ve enflasyon düzeltmesi değerlemelerini incelemeye aldı. Mehmet Bey klasörü açıyor: “{player}, tam [[tax-compliance|Vergi Uyumu]] ve doğru [[inflation-accounting|Enflasyon Düzeltmesi]] bizi korur—aksi halde ağır bir [[contingent-liability|Koşullu Yükümlülük]] doğar.”',
      az: 'Müfəttişlər elektron faktura və inflyasiya uçotu qeydlərini yoxlamağa başlayır. Mehmet Bəy qovluğu açır: “{player}, dəqiq [[tax-compliance|Vergi Uyğunluğu]] və [[inflation-accounting|İnflyasiya Düzəlişi]] bizi qoruyur—əks halda ağır [[contingent-liability|Şərti Öhdəlik]] yaranacaq.”',
    },
    marketSignal: {
      en: 'DEBT & TAX RISK > 65 · E-FATURA & SGK AUDIT NOTICE · INFLATION VALUATION CHECK',
      tr: 'BORÇ & VERGİ RİSKİ > 65 · E-FATURA & SGK İNCELEMESİ · STOK DEĞERLEME',
      az: 'BORC VƏ VERGİ RİSKİ > 65 · E-FAKTURA AUDİTİ · EHTİYAT QİYMƏTLƏNDİRMƏSİ',
    },
    terms: ['tax-compliance', 'inflation-accounting', 'contingent-liability'],
    choices: [
      {
        id: 'sme-pool-tax-a',
        label: 'A',
        title: {
          en: 'Cooperate transparently and settle minor discrepancies via tax peace',
          tr: 'Şeffaf işbirliği yap ve küçük farkları uzlaşma indirimiyle hemen kapat',
          az: 'Şəffaf əməkdaşlıq et və kiçik fərqləri güzəştlə dərhal bağla',
        },
        description: {
          en: 'Resolve the [[contingent-liability|Contingent Liability]] quickly using statutory settlement discounts, cementing spotless [[tax-compliance|Tax Compliance]].',
          tr: 'Yasal uzlaşma indiriminden yararlanarak [[contingent-liability|Koşullu Yükümlülüğü]] hızla kapat ve tam [[tax-compliance|Vergi Uyumunu]] güvenceye al.',
          az: 'Qanuni barışıq endirimi ilə [[contingent-liability|Şərti Öhdəliyi]] sürətlə bağla və [[tax-compliance|Vergi Uyğunluğunu]] qoru.',
        },
        effects: { liquidity: -15, profitability: -5, marketTrust: 10, risk: -20 },
        feedback: {
          en: 'The audit closes cleanly in two weeks with a steep statutory penalty reduction—Nazlı Hanım immediately raises your bank compliance rating.',
          tr: 'İnceleme iki haftada yüksek indirimle temiz kapanır; Nazlı Hanım banka uyum skorunuzu anında yükseltir.',
          az: 'Audit iki həftəyə böyük cərimə endirimi ilə təmiz bağlanır və bank reytinqiniz dərhal yüksəlir.',
        },
        balanceSheetNote: {
          en: 'Eliminates legal overhang and preserves eligibility for grants and low-spread commercial loans.',
          tr: 'Hukuki belirsizliği temizler ve hibe ile düşük faizli kredi erişimini korur.',
          az: 'Hüquqi qeyri-müəyyənliyi aradan qaldırır və qrant/kredit çıxışını qoruyur.',
        },
        termsUsed: ['tax-compliance', 'contingent-liability'],
      },
      {
        id: 'sme-pool-tax-b',
        label: 'B',
        title: {
          en: 'Contest every adjustment in tax court to defer cash outflow',
          tr: 'Nakit çıkışını ertelemek için tüm farkları vergi mahkemesine taşı',
          az: 'Nağd çıxışını gecikdirmək üçün bütün fərqləri məhkəməyə ver',
        },
        description: {
          en: 'Keep cash in your register today while leaving a heavy [[contingent-liability|Contingent Liability]] hanging over bank credit renewals.',
          tr: 'Bugün nakdi kasada tut ancak banka limit yenilemeleri üzerinde ağır bir [[contingent-liability|Koşullu Yükümlülük]] bırak.',
          az: 'Bu gün pulu kassada saxla, amma bank kredit limitləri üzərində ağır [[contingent-liability|Şərti Öhdəlik]] saxla.',
        },
        effects: { liquidity: 5, profitability: 0, marketTrust: -10, risk: 15 },
        feedback: {
          en: 'Cash stays untouched this quarter, yet legal fees mount and your bank puts a precautionary lien watch on credit lines.',
          tr: 'Bu çeyrek kasadan para çıkmaz ancak avukat masrafları büyür ve banka limitlere tedbir şerhi koyar.',
          az: 'Bu rüb kassadan çıxış olmur, lakin hüquqi xərclər artır və bank kredit xəttinə ehtiyat nəzarəti qoyur.',
        },
        balanceSheetNote: {
          en: 'Defers cash impact while elevating balance-sheet legal uncertainty and risk score.',
          tr: 'Nakit etkisini ertelerken bilanço üzerindeki hukuki belirsizliği ve risk puanını büyütür.',
          az: 'Nağd təsirini gecikdirir, lakin hüquqi qeyri-müəyyənliyi və risk balını artırır.',
        },
        termsUsed: ['contingent-liability', 'inflation-accounting'],
      },
    ],
  },

  {
    id: 'sme-pool-viral-surge',
    speakerId: 'ayse',
    categoryBadge: {
      en: 'VIRAL DEMAND SURGE',
      tr: 'VİRAL TALEP PATLAMASI',
      az: 'VİRAL TƏLƏB SIÇRAYIŞI',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'marketTrust',
      operator: '>',
      value: 65,
    },
    priority: 92,
    title: {
      en: 'Viral Food Blogger & Social Media Queue Surge',
      tr: 'Viral Gastronomi Paylaşımı ve Kuyruk Patlaması',
      az: 'Viral Qastronomiya Paylaşımı və Növbə Sıçrayışı',
    },
    description: {
      en: 'A beloved Turkish gastronomy creator posts a 60-second reel from your İzmir counter—by Saturday morning the queue wraps around the corner! Ayşe Hanım calls out over the grinder: “{player}, this [[demand-shock|Demand Shock]] hit our [[capacity-constraint|Capacity Constraint]]! How we handle it decides if we turn hype into lasting [[brand-goodwill|Brand Goodwill]].”',
      tr: 'Ünlü bir Türk gastronomi içerik üreticisi tezgâhınızdan 60 saniyelik bir video paylaştı—Cumartesi sabahı kuyruk sokağı döndü! Ayşe Hanım sesleniyor: “{player}, bu [[demand-shock|Talep Şoku]] [[capacity-constraint|Kapasite Kısıtımıza]] dayandı! Hype’ı kalıcı [[brand-goodwill|Marka Şerefiyesine]] çevirmek elimizde.”',
      az: 'Məşhur qastronomiya bloqeri dükanınızdan video paylaşıb—şənbə səhəri növbə küçəni bürüyüb! Ayşə Xanım səslənir: “{player}, bu [[demand-shock|Tələb Şoku]] [[capacity-constraint|İstehsal Gücü Məhdudiyyətimizə]] çatıb! Bunu davamlı [[brand-goodwill|Brend Nüfuzuna]] çevirməliyik.”',
    },
    marketSignal: {
      en: 'TRUST > 65 · 1.8M REEL VIEWS · WEEKEND FOOT TRAFFIC 3X',
      tr: 'İTİBAR > 65 · 1,8 MİLYON İZLENME · HAFTA SONU TRAFİĞİ 3 KAT',
      az: 'ETİBAR > 65 · 1.8M BAXIŞ · HƏFTƏSONU AXINI 3 QAT',
    },
    terms: ['demand-shock', 'capacity-constraint', 'brand-goodwill'],
    choices: [
      {
        id: 'sme-pool-vir-a',
        label: 'A',
        title: {
          en: 'Streamline to top-3 signature items & offer pre-order gift packs',
          tr: 'En çok satan 3 imza ürüne odaklan ve ön siparişli hediye paketi aç',
          az: 'Ən populyar 3 imza məhsula fokuslan və ön sifariş paketləri aç',
        },
        description: {
          en: 'Manage the [[capacity-constraint|Capacity Constraint]] smartly so quality stays 10/10, capturing high-margin cash and converting viral visitors into repeat [[brand-goodwill|Brand Goodwill]].',
          tr: '[[capacity-constraint|Kapasite Kısıtını]] akıllıca yönetip kaliteyi kusursuz tut; yüksek marjlı nakit ve kalıcı [[brand-goodwill|Marka Şerefiyesi]] kazan.',
          az: '[[capacity-constraint|Güc Məhdudiyyətini]] ağıllı idarə edib keyfiyyəti 10/10 saxla; yüksək mənfəət və [[brand-goodwill|Brend Nüfuzu]] qazan.',
        },
        effects: { liquidity: 15, profitability: 15, marketTrust: 10, risk: -5 },
        feedback: {
          en: 'Queues move briskly, every single cup tastes heavenly, and hundreds of newcomers join your loyalty list and online store!',
          tr: 'Kuyruk hızla akar, her fincan kusursuz çıkar ve yüzlerce yeni ziyaretçi kalıcı müdaviminize dönüşür!',
          az: 'Növbə sürətlə hərəkət edir, hər məhsul ideal keyfiyyətdə çıxır və yüzlərlə yeni müştəri daimi alıcınıza çevrilir!',
        },
        balanceSheetNote: {
          en: 'Menu simplification maximizes throughput per labor hour under peak demand constraints.',
          tr: 'Menü sadeleştirmesi yoğun talep altında saatlik işgücü çıktısını ve nakit akışını maksimize eder.',
          az: 'Menyunun sadələşdirilməsi pik tələbdə saatlıq məhsuldarlığı və nağd axınını maksimallaşdırır.',
        },
        termsUsed: ['demand-shock', 'capacity-constraint', 'brand-goodwill'],
      },
      {
        id: 'sme-pool-vir-b',
        label: 'B',
        title: {
          en: 'Surge-price the menu 40% overnight to cash in on the crowd',
          tr: 'Kalabalıktan azami kâr için menüye bir gecede %40 fırsat zammı yap',
          az: 'İzdihamdan maksimum qazanc üçün menyunu bir gecədə 40% bahalaşdır',
        },
        description: {
          en: 'Exploit short-run inelasticity during the [[demand-shock|Demand Shock]] for quick windfall cash—risking angry online reviews.',
          tr: '[[demand-shock|Talep Şoku]] sırasında anlık vurgun nakdi topla; ancak sosyal medyada tepki dalgasını göze al.',
          az: '[[demand-shock|Tələb Şoku]] zamanı sürətli gəlir topla, amma sosial şəbəkələrdə mənfi rəyləri gözə al.',
        },
        effects: { liquidity: 20, profitability: 10, marketTrust: -20, risk: 5 },
        feedback: {
          en: 'Your weekend register overflows, yet outraged comments accusing the shop of opportunism erase your viral goodwill within days.',
          tr: 'Hafta sonu kasa taşar ancak fırsatçılık tepkisiyle dolan yorumlar tüm viral itibarınızı günler içinde siler.',
          az: 'Həftəsonu kassa dolur, lakin fürsətçilik ittihamları bütün viral nüfuzunuzu günlər içində silir.',
        },
        balanceSheetNote: {
          en: 'Short-term price gouging sacrifices high-value lifetime customer goodwill.',
          tr: 'Kısa vadeli fırsatçı fiyatlama, uzun vadeli müşteri yaşam boyu değerini yok eder.',
          az: 'Qısamüddətli fürsətçi qiymət artımı uzunmüddətli müştəri dəyərini məhv edir.',
        },
        termsUsed: ['demand-shock', 'brand-goodwill'],
      },
    ],
  },

  {
    id: 'sme-pool-utility-spike',
    speakerId: 'mehmet',
    categoryBadge: {
      en: 'ENERGY TARIFF SHOCK',
      tr: 'ENERJİ TARİFE ŞOKU',
      az: 'ENERJİ TARİF ŞOKU',
    },
    triggerCondition: { type: 'default' },
    priority: 62,
    title: {
      en: 'Commercial Electricity & Cold-Chain Tariff Spike',
      tr: 'Ticarethane Elektrik ve Soğuk Zincir Tarife Zammı',
      az: 'Kommersiya Elektrik və Soyuq Zəncir Tarif Artımı',
    },
    description: {
      en: 'Commercial electricity tariffs jump 30% overnight, hitting roasters and cold-storage chillers hard. Mehmet Bey taps the utility bill: “{player}, rising [[variable-cost|Variable Cost]] causes rapid [[margin-compression|Margin Compression]] unless we invest in [[energy-efficiency|Energy Efficiency]] or adjust off-peak batch runs.”',
      tr: 'Ticarethane elektrik tarifelerine gece yarısı %30 zam geldi; kavurma makineleri ve soğuk hava depoları ağır etkilendi. Mehmet Bey faturayı gösteriyor: “{player}, yükselen [[variable-cost|Değişken Maliyet]] hızlı [[margin-compression|Marj Daralması]] yaratıyor—[[energy-efficiency|Enerji Verimliliği]] yatırımı mı yapalım?”',
      az: 'Kommersiya elektrik tarifləri 30% artıb. Mehmet Bəy fakturanı göstərir: “{player}, artan [[variable-cost|Dəyişən Xərc]] sürətli [[margin-compression|Marja Sıxılması]] yaradır—[[energy-efficiency|Enerji Səmərəliliyinə]] investisiya edəkmi?”',
    },
    marketSignal: {
      en: 'COMMERCIAL POWER +30% · COLD-STORAGE BILLS SURGING · MARGIN SQUEEZE',
      tr: 'TİCARETHANE ELEKTRİK +%30 · SOĞUK DEPO FATURASI ARTTI · MARJ BASKISI',
      az: 'KOMMERSİYA ELEKTRİK +30% · SOYUQ ANBAR XƏRCİ ARTDI · MARJA TƏZYİQİ',
    },
    terms: ['variable-cost', 'margin-compression', 'energy-efficiency'],
    choices: [
      {
        id: 'sme-pool-pwr-a',
        label: 'A',
        title: {
          en: 'Upgrade inverter chillers & shift roasting to night tariffs',
          tr: 'Verimli soğutuculara geç ve kavurmayı indirimli gece tarifesine al',
          az: 'Səmərəli soyuduculara keç və istehsalı güzəştli gecə tarifinə sal',
        },
        description: {
          en: 'Deploy targeted [[energy-efficiency|Energy Efficiency]] upgrades and night-rate batch scheduling to permanently defeat [[margin-compression|Margin Compression]].',
          tr: '[[margin-compression|Marj Daralmasını]] kalıcı yenmek için hedefli [[energy-efficiency|Enerji Verimliliği]] ve gece tarifesi planlaması uygula.',
          az: '[[margin-compression|Marja Sıxılmasını]] daimi aradan qaldırmaq üçün [[energy-efficiency|Enerji Səmərəliliyi]] və gecə tarifi tətbiq et.',
        },
        effects: { liquidity: -10, profitability: 15, marketTrust: 5, risk: -5 },
        macroEffects: { monthlyOverhead: -12 },
        feedback: {
          en: 'Your kilowatt bill drops 26% immediately, paying back the inverter retrofit inside one year while lowering carbon footprint.',
          tr: 'Kilovatsaat faturanız anında %26 düşer; verimlilik yatırımı bir yıl dolmadan kendini amorti eder.',
          az: 'Elektrik xərciniz dərhal 26% azalır və avadanlıq sərmayəsi bir il ərzində özünü doğruldur.',
        },
        balanceSheetNote: {
          en: 'High-IRR efficiency investment converts a recurring variable-cost shock into permanent margin advantage.',
          tr: 'Yüksek getirili verimlilik yatırımı, tekrarlayan maliyet şokunu kalıcı marj avantajına çevirir.',
          az: 'Yüksək gəlirli səmərəlilik investisiyası enerji şokunu daimi marja üstünlüyünə çevirir.',
        },
        termsUsed: ['energy-efficiency', 'variable-cost'],
      },
      {
        id: 'sme-pool-pwr-b',
        label: 'B',
        title: {
          en: 'Absorb the higher utility bill and keep daytime routines unchanged',
          tr: 'Ek elektrik faturasını sineye çek ve mevcut gündüz düzenini koru',
          az: 'Artan elektrik xərcini qəbul et və gündüz rejimini dəyişmə',
        },
        description: {
          en: 'Save upfront retrofit cash today while accepting heavier monthly [[variable-cost|Variable Cost]] drag.',
          tr: 'Bugün ekipman harcamasından kaçın ancak her ay büyüyen [[variable-cost|Değişken Maliyet]] baskısını üstlen.',
          az: 'Bu gün avadanlıq xərcindən yayın, amma hər ay artan [[variable-cost|Dəyişən Xərc]] yükünü qəbul et.',
        },
        effects: { liquidity: 0, profitability: -10, marketTrust: 0, risk: 5 },
        macroEffects: { monthlyOverhead: 18 },
        feedback: {
          en: 'Operations stay effortless, yet monthly overhead creeps higher and quietly compresses net profit every quarter.',
          tr: 'Günlük düzen bozulmaz ancak kabaran fatura her çeyrek net kârınızdan sessizce tırtıklar.',
          az: 'İş rejimi dəyişmir, lakin yüksək enerji fakturası hər rüb xalis mənfəətinizi azaldır.',
        },
        balanceSheetNote: {
          en: 'Unaddressed cost inflation erodes operating margin cumulatively over time.',
          tr: 'Karşılanmayan maliyet artışı faaliyet kâr marjını zaman içinde kümülatif olarak eritir.',
          az: 'Önü alınmayan xərc artımı əməliyyat marjasını getdikcə aşındırır.',
        },
        termsUsed: ['margin-compression', 'variable-cost'],
      },
    ],
  },

  {
    id: 'sme-pool-supplier-discount',
    speakerId: 'cevdet',
    categoryBadge: {
      en: 'BAZAAR CASH OPPORTUNITY',
      tr: 'ÇARŞIDA PEŞİN FIRSAT',
      az: 'BAZARDA NAĞD FÜRSƏT',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'liquidity',
      operator: '>',
      value: 60,
    },
    priority: 90,
    title: {
      en: 'Toptancı Cevdet’s 14% Cash-Discount Offer',
      tr: 'Toptancı Cevdet’ten %14 Peşin İskonto Teklifi',
      az: 'Topdansatıcı Cövdətdən 14% Nağd Endirim Təklifi',
    },
    description: {
      en: 'Toptancı Cevdet drops by with a hushed offer: “{player}, I need cash by Friday for an import customs release. Pay upfront for 6 months of bags and green beans today, and I’ll give you a 14% [[trade-discount|Trade Discount]]!” Weigh [[opportunity-cost|Opportunity Cost]] and [[inventory-holding-cost|Inventory Holding Cost]] carefully.',
      tr: 'Toptancı Cevdet alçak sesle cazip bir teklif getiriyor: “{player}, Cuma gümrük çekimi için acil nakit lazım. 6 aylık ambalaj ve çekirdeği bugün peşin al, sana %14 [[trade-discount|Peşin Ticari İskonto]] yapayım!” [[opportunity-cost|Fırsat Maliyetini]] ve [[inventory-holding-cost|Stok Taşıma Maliyetini]] iyi hesapla.',
      az: 'Topdansatıcı Cövdət xüsusi təkliflə gəlir: “{player}, cümə günü gömrük üçün təcili nağd lazımdır. 6 aylıq qablaşdırma və xammalı bu gün nağd al, sənə 14% [[trade-discount|Ticarət Endirimi]] edim!” [[opportunity-cost|Alternativ Xərci]] və [[inventory-holding-cost|Ehtiyat Saxlama Xərcini]] hesabla.',
    },
    marketSignal: {
      en: 'CASH REGISTER > 60 · 14% UPFRONT DISCOUNT · 6-MONTH BULK LOT',
      tr: 'KASA > 60 · %14 PEŞİN İSKONTO · 6 AYLIK TOPLU PARTİ',
      az: 'KASSA > 60 · 14% NAĞD ENDİRİM · 6 AYLIQ TOPDAN PARTİYA',
    },
    terms: ['opportunity-cost', 'trade-discount', 'inventory-holding-cost'],
    choices: [
      {
        id: 'sme-pool-disc-a',
        label: 'A',
        title: {
          en: 'Buy 3 months of non-perishable packaging at 14% discount',
          tr: 'Bozulmayan 3 aylık ambalaj partisini %14 peşin iskontoyla al',
          az: 'Xarab olmayan 3 aylıq qablaşdırmanı 14% nağd endirimlə al',
        },
        description: {
          en: 'Capture Cevdet’s [[trade-discount|Trade Discount]] selectively on shelf-stable packaging—minimizing spoilage [[inventory-holding-cost|Inventory Holding Cost]] while keeping healthy cash reserves.',
          tr: 'Raf ömrü uzun ambalajlarda [[trade-discount|Peşin İskontoyu]] yakala; tazelik kaybı [[inventory-holding-cost|Stok Maliyetinden]] kaçın ve nakit payını koru.',
          az: 'Uzunömürlü qablaşdırmada [[trade-discount|Ticarət Endirimini]] götür; təzəlik itkisi olmadan marjanı artır və nağd ehtiyatını qoru.',
        },
        effects: { liquidity: -15, profitability: 15, marketTrust: 10, risk: -5 },
        macroEffects: { inventoryDays: 10 },
        feedback: {
          en: 'A savvy merchant deal: Cevdet gets urgent cash, you lock in an immediate 14% packaging margin win, and bean freshness stays spotless.',
          tr: 'Ustaca bir esnaf hamlesi: Cevdet acil nakdine kavuşur, siz ambalajda %14 net kâr yazar ve çekirdek tazeliğini korursunuz.',
          az: 'Ustaca tacir addımı: Cövdət təcili nağd əldə edir, siz 14% qənaət qazanır və məhsul təzəliyini qoruyursunuz.',
        },
        balanceSheetNote: {
          en: 'Disciplined treasury deployment beats deposit opportunity cost without over-concentrating perishable inventory.',
          tr: 'Disiplinli nakit kullanımı, bozulabilir stok riski almadan fırsat maliyetinin üzerinde getiri sağlar.',
          az: 'İntizamlı nağd istifadəsi xarab olma riski almadan yüksək gəlir qazandırır.',
        },
        termsUsed: ['trade-discount', 'opportunity-cost', 'inventory-holding-cost'],
      },
      {
        id: 'sme-pool-disc-b',
        label: 'B',
        title: {
          en: 'Decline and keep cash liquid in overnight money-market funds',
          tr: 'Teklifi reddet ve nakdi günlük para piyasası fonunda likit tut',
          az: 'Təklifi rədd et və pulu yüksək gəlirli likvid hesabda saxla',
        },
        description: {
          en: 'Prioritize liquidity optionality and zero [[inventory-holding-cost|Inventory Holding Cost]] over supplier discounts.',
          tr: 'Tedarikçi iskontosu yerine anlık likidite esnekliğini ve sıfır [[inventory-holding-cost|Stok Taşıma Maliyetini]] seç.',
          az: 'Təchizatçı endirimi əvəzinə tam likvidlik rahatlığını və sıfır [[inventory-holding-cost|Saxlama Xərcini]] seç.',
        },
        effects: { liquidity: 5, profitability: 5, marketTrust: 0, risk: -5 },
        feedback: {
          en: 'Your cash earns smooth daily yield and your storeroom stays uncluttered—a calm, low-risk choice.',
          tr: 'Nakdiniz risksiz günlük getiri üretir ve deponuz ferah kalır; sakin ve düşük riskli bir tercih.',
          az: 'Nağd vəsaitiniz sabit gündəlik gəlir gətirir və anbarınız yüngül qalır—sakit və aşağı riskli seçim.',
        },
        balanceSheetNote: {
          en: 'Preserves full cash flexibility and earns positive real money-market carry.',
          tr: 'Tam nakit esnekliğini korur ve risksiz getiri elde eder.',
          az: 'Tam nağd çevikliyini qoruyur və risksiz gəlir yaradır.',
        },
        termsUsed: ['opportunity-cost', 'inventory-holding-cost'],
      },
    ],
  },

  {
    id: 'sme-pool-zabita-inspection',
    speakerId: 'ayse',
    categoryBadge: {
      en: 'MUNICIPAL COMPLIANCE',
      tr: 'ZABITA & RUHSAT DENETİMİ',
      az: 'BƏLƏDİYYƏ VƏ LİSENZİYA',
    },
    triggerCondition: { type: 'default' },
    priority: 58,
    title: {
      en: 'Municipal Zabıta & Hygiene Licensing Inspection',
      tr: 'Belediye Zabıta ve Yeni Hijyen Yönetmeliği Denetimi',
      az: 'Bələdiyyə Sanitar-Gigiyena və Lisenziya Yoxlaması',
    },
    description: {
      en: 'Municipal inspectors arrive citing new food-packaging traceability and ventilation rules. Ayşe Hanım hands you the checklist: “{player}, upgrading exhaust hoods and allergen labels adds a one-time [[fixed-cost|Fixed Cost]], yet skipping [[regulatory-compliance|Regulatory Compliance]] exposes us to sealing orders and [[operational-risk|Operational Risk]].”',
      tr: 'Belediye zabıtası yeni gıda etiketleme ve havalandırma yönetmeliğiyle denetime geldi. Ayşe Hanım listeyi uzatıyor: “{player}, davlumbaz ve alerjen etiketi tek seferlik [[fixed-cost|Sabit Maliyet]] yaratıyor ama [[regulatory-compliance|Mevzuat Uyumunu]] aksatmak mühürleme ve [[operational-risk|Operasyonel Risk]] doğurur.”',
      az: 'Bələdiyyə müfəttişləri yeni qida qablaşdırma və havalandırma tələbləri ilə yoxlamaya gəlib. Ayşə Xanım siyahını verir: “{player}, havalandırma və etiket yenilənməsi birdəfəlik [[fixed-cost|Sabit Xərc]] yaradır, amma [[regulatory-compliance|Tənzimləmə Uyğunluğunu]] pozmaq [[operational-risk|Əməliyyat Riski]] doğurur.”',
    },
    marketSignal: {
      en: 'NEW MUNICIPAL HYGIENE CODE · 15-DAY UPGRADE WINDOW · SEALING PENALTY RISK',
      tr: 'YENİ BELEDİYE HİJYEN KODU · 15 GÜN UYUM SÜRESİ · MÜHÜRLEME RİSKİ',
      az: 'YENİ GİGİYENA STANDARTI · 15 GÜN MÜDDƏT · BAĞLANMA RİSKİ',
    },
    terms: ['regulatory-compliance', 'fixed-cost', 'operational-risk'],
    choices: [
      {
        id: 'sme-pool-zab-a',
        label: 'A',
        title: {
          en: 'Complete full hygiene & allergen-label certification right away',
          tr: 'Havalandırma ve alerjen etiketleme sertifikasyonunu eksiksiz tamamla',
          az: 'Havalandırma və etiketləmə sertifikatlaşmasını dərhal tam yerinə yetir',
        },
        description: {
          en: 'Invest in full [[regulatory-compliance|Regulatory Compliance]]—eliminating [[operational-risk|Operational Risk]] and qualifying your workshop for national supermarkets.',
          tr: 'Tam [[regulatory-compliance|Mevzuat Uyumuna]] yatırım yap; [[operational-risk|Operasyonel Riski]] sıfırla ve ulusal market tedarik şartını yakala.',
          az: 'Tam [[regulatory-compliance|Tənzimləmə Uyğunluğuna]] sərmayə qoy; [[operational-risk|Əməliyyat Riskini]] sıfırla və iri market standartına çat.',
        },
        effects: { liquidity: -10, profitability: 0, marketTrust: 15, risk: -15 },
        feedback: {
          en: 'Inspectors stamp a clean grade-A food-safety certificate for your storefront window—delighting both cautious families and hotel buyers.',
          tr: 'Müfettişler vitrininize tam notlu gıda güvenliği belgesi asar; hem aileler hem kurumsal otel alıcıları güvenle alışveriş yapar.',
          az: 'Müfəttişlər vitrininizə əla dərəcəli qida təhlükəsizliyi sertifikatı təqdim edir; müştəri və tərəfdaş etibarı artır.',
        },
        balanceSheetNote: {
          en: 'Proactive compliance converts regulatory overhead into a competitive barrier against informal rivals.',
          tr: 'Proaktif mevzuat uyumu, kayıt dışı rakiplere karşı güçlü bir kalite bariyerine dönüşür.',
          az: 'Proaktiv uyğunluq tənzimləmə xərcini qeyri-rəsmi rəqiblərə qarşı keyfiyyət üstünlüyünə çevirir.',
        },
        termsUsed: ['regulatory-compliance', 'fixed-cost', 'operational-risk'],
      },
      {
        id: 'sme-pool-zab-b',
        label: 'B',
        title: {
          en: 'Apply a bare-minimum patch and request a 60-day extension',
          tr: 'Asgari geçici düzenleme yapıp 60 günlük ek süre talep et',
          az: 'Minimum müvəqqəti düzəliş edib 60 gün möhlət istə',
        },
        description: {
          en: 'Defer the [[fixed-cost|Fixed Cost]] to guard short-term cash while living under repeat inspection risk.',
          tr: 'Kısa vadeli nakdi korumak için [[fixed-cost|Sabit Maliyeti]] ertele ama tekrar denetim ve ceza riskini üstlen.',
          az: 'Qısamüddətli nağdı qorumaq üçün [[fixed-cost|Sabit Xərci]] təxirə sal, amma təkrar yoxlama riskini qəbul et.',
        },
        effects: { liquidity: 5, profitability: 0, marketTrust: -5, risk: 10 },
        feedback: {
          en: 'You buy two months of cash breathing room, though surprise follow-up visits keep your floor staff on edge.',
          tr: 'İki ay nakit nefes alırsınız ancak sürpriz takip denetimleri atölye ekibini sürekli diken üstünde tutar.',
          az: 'İki ay nağd rahatlıq qazanırsınız, lakin qəfil təkrar yoxlamalar heyəti gərgin saxlayır.',
        },
        balanceSheetNote: {
          en: 'Short-term cash deferral leaves unresolved compliance risk on the table.',
          tr: 'Kısa vadeli harcama ertelemesi çözülmemiş mevzuat riski bırakır.',
          az: 'Xərcin təxirə salınması həll olunmamış tənzimləmə riski saxlayır.',
        },
        termsUsed: ['regulatory-compliance', 'operational-risk'],
      },
    ],
  },

  {
    id: 'sme-pool-pos-outage',
    speakerId: 'nazli',
    categoryBadge: {
      en: 'CHECKOUT INFRASTRUCTURE',
      tr: 'ÖDEME ALTYAPISI KESİNTİSİ',
      az: 'ÖDƏNİŞ SİSTEMİ KƏSİNTİSİ',
    },
    triggerCondition: { type: 'default' },
    priority: 56,
    title: {
      en: 'POS Terminal Outage During Peak Weekend Rush',
      tr: 'Yoğun Hafta Sonunda POS Terminal Kesintisi',
      az: 'Pik Həftəsonunda POS Terminal Kəsintisi',
    },
    description: {
      en: 'Right at Saturday noon rush, your primary bank’s card switch goes down citywide! Shoppers fumble for cash as [[payment-friction|Payment Friction]] threatens your [[conversion-rate|Conversion Rate]]. Nazlı Hanım texts an apology—testing your shop’s [[operational-resilience|Operational Resilience]].',
      tr: 'Cumartesi öğle yoğunluğunun ortasında ana bankanızın POS ağı şehir genelinde çöktü! Müşteriler nakit ararken [[payment-friction|Ödeme Sürtünmesi]] [[conversion-rate|Satış Dönüşüm Oranını]] tehdit ediyor—[[operational-resilience|Operasyonel Dayanıklılığınız]] test ediliyor.',
      az: 'Şənbə günü pik saatda əsas bankın POS şəbəkəsi dayandı! Müştərilər nağd axtararkən [[payment-friction|Ödəniş Sürtünməsi]] [[conversion-rate|Konversiya Nisbətini]] təhdid edir—[[operational-resilience|Əməliyyat Dayanıqlığınız]] sınaqdan keçir.',
    },
    marketSignal: {
      en: 'CARD SWITCH DOWN · 35 SHOPPERS IN QUEUE · CHECKOUT FRICTION SPIKE',
      tr: 'POS AĞI ÇÖKTÜ · KUYRUKTA 35 MÜŞTERİ · KASA SÜRTÜNMESİ ARTTI',
      az: 'POS ŞƏBƏKƏSİ DAYANDI · NÖVBƏDƏ 35 MÜŞTƏRİ · KASSA LƏNGİMƏSİ',
    },
    terms: ['payment-friction', 'operational-resilience', 'conversion-rate'],
    choices: [
      {
        id: 'sme-pool-pos-a',
        label: 'A',
        title: {
          en: 'Activate backup QR/FAST transfer stands & install secondary bank POS',
          tr: 'Yedek karekod/FAST panolarını aç ve ikinci banka POS cihazı bağla',
          az: 'Ehtiyat QR/IBAN lövhələrini aç və ikinci bank POS terminalı qoş',
        },
        description: {
          en: 'Cut [[payment-friction|Payment Friction]] immediately and invest in dual-bank [[operational-resilience|Operational Resilience]] to protect peak [[conversion-rate|Conversion Rate]].',
          tr: '[[payment-friction|Ödeme Sürtünmesini]] anında düşür ve yoğun [[conversion-rate|Dönüşüm Oranını]] korumak için çift bankalı [[operational-resilience|Operasyonel Dayanıklılık]] kur.',
          az: '[[payment-friction|Ödəniş Sürtünməsini]] dərhal azalt və pik [[conversion-rate|Konversiyanı]] qorumaq üçün ikiqat banklı [[operational-resilience|Əməliyyat Dayanıqlığı]] qur.',
        },
        effects: { liquidity: 5, profitability: 5, marketTrust: 10, risk: -10 },
        feedback: {
          en: 'Shoppers scan your QR code in three seconds and laugh over complimentary espresso samples—zero lost baskets and rave neighborhood reviews!',
          tr: 'Müşteriler üç saniyede karekodla öder ve ikram kahvelerle gülümser—sıfır satış kaybı ve harika çarşı yorumları!',
          az: 'Müştərilər üç saniyəyə QR kodla ödəyir—sıfır satış itkisi və əla müştəri rəyləri!',
        },
        balanceSheetNote: {
          en: 'Low-cost payment redundancy safeguards peak revenue and strengthens customer experience.',
          tr: 'Düşük maliyetli ödeme yedeği en yoğun ciroyu güvenceye alır ve müşteri deneyimini güçlendirir.',
          az: 'Ucuz ödəniş ehtiyatı pik dövriyyəni qoruyur və müştəri təcrübəsini yaxşılaşdırır.',
        },
        termsUsed: ['payment-friction', 'operational-resilience', 'conversion-rate'],
      },
      {
        id: 'sme-pool-pos-b',
        label: 'B',
        title: {
          en: 'Put up a "Cash Only Today" sign and wait for the bank to fix it',
          tr: 'Kapıya "Bugün Yalnızca Nakit" yazısı as ve bankanın çözmesini bekle',
          az: 'Qapıya "Bu Gün Yalnız Nağd" yazısı as və bankın düzəltməsini gözlə',
        },
        description: {
          en: 'Avoid adding a second bank account while absorbing lost impulse shoppers during the outage.',
          tr: 'İkinci banka maliyeti çıkarmadan bekle ancak kesinti boyunca kaçan satışları kabullen.',
          az: 'İkinci bank xərci etmədən gözlə, amma kəsinti ərzində itirilən müştəriləri qəbul et.',
        },
        effects: { liquidity: -10, profitability: -5, marketTrust: -10, risk: 5 },
        feedback: {
          en: 'Half the Saturday queue shrugs and walks to the café next door, costing you your highest-margin afternoon of the month.',
          tr: 'Cumartesi kuyruğunun yarısı omuz silkip yan kafeye yürür; ayın en kârlı öğleden sonrası boşa gider.',
          az: 'Şənbə növbəsinin yarısı qonşu kafeyə gedir və ayın ən gəlirli günortası itirilir.',
        },
        balanceSheetNote: {
          en: 'Checkout friction directly depresses conversion rate and permanently forfeits perishable peak sales.',
          tr: 'Kasa sürtünmesi dönüşüm oranını doğrudan düşürür ve yoğun saat cirosunu kalıcı kaybettirir.',
          az: 'Kassa sürtünməsi konversiyanı aşağı salır və pik saat dövriyyəsini itirir.',
        },
        termsUsed: ['payment-friction', 'conversion-rate'],
      },
    ],
  },

  {
    id: 'sme-pool-export-customs',
    speakerId: 'mehmet',
    categoryBadge: {
      en: 'EXPORT BORDER DELAY',
      tr: 'İHRACAT GÜMRÜK GECİKMESİ',
      az: 'İXRAC GÖMRÜK LƏNGİMƏSİ',
    },
    triggerCondition: {
      type: 'flag',
      requiredFlag: 'micro_exporter',
    },
    priority: 96,
    title: {
      en: 'Kapıkule Export Customs Documentation Hold',
      tr: 'Kapıkule İhracat Gümrük Evrak Beklemesi',
      az: 'Sərhəddə İxrac Gömrük Sənəd Ləngiməsi',
    },
    description: {
      en: 'An HS-code mismatch halts your Berlin specialty shipment at Kapıkule border for ten days! Mehmet Bey reviews the [[incoterms|Incoterms]] contract: “{player}, delayed [[customs-clearance|Customs Clearance]] causes sudden [[working-capital-lockup|Working Capital Lock-up]] and demurrage fees—do we hire an express customs broker or wait in the standard queue?”',
      tr: 'GTİP kodu uyumsuzluğu Berlin’e giden özel kahve yükünüzü Kapıkule’de on günlüğüne bekletti! Mehmet Bey [[incoterms|Incoterms]] sözleşmesine bakıyor: “{player}, uzayan [[customs-clearance|Gümrükleme Süreci]] ani [[working-capital-lockup|İşletme Sermayesi Kilitlenmesi]] yaratıyor—ekspres müşavirle hemen çözelim mi?”',
      az: 'XİF MN kodu uyğunsuzluğu Berlinə gedən yüklərinizi sərhəddə on gün saxlayıb! Mehmet Bəy [[incoterms|Incoterms]] şərtlərinə baxır: “{player}, ləngiyən [[customs-clearance|Gömrük Rəsmiləşdirilməsi]] [[working-capital-lockup|İşçi Kapitalının Bloklanmasına]] səbəb olur—ekspres broker tutaqmı?”',
    },
    marketSignal: {
      en: 'MICRO-EXPORTER ACTIVE · KAPIKULE 10-DAY HOLD · EUR SETTLEMENT DELAYED',
      tr: 'MİKRO İHRACATÇI AKTİF · KAPIKULE 10 GÜN BEKLEME · EUR TAHSİLAT GECİKTİ',
      az: 'MİKRO-İXRACATÇI AKTİV · 10 GÜNLÜK LƏNGİMƏ · EUR ÖDƏNİŞİ GECİKİR',
    },
    terms: ['customs-clearance', 'incoterms', 'working-capital-lockup'],
    choices: [
      {
        id: 'sme-pool-exp-a',
        label: 'A',
        title: {
          en: 'Hire an express customs broker & standardize ETGB templates',
          tr: 'Ekspres gümrük müşaviriyle yükü çek ve ETGB şablonlarını standartlaştır',
          az: 'Ekspres gömrük brokeri ilə yükü çıxar və ETGB şablonlarını standartlaşdır',
        },
        description: {
          en: 'Pay express brokerage fees today to unlock [[customs-clearance|Customs Clearance]], stop [[working-capital-lockup|Working Capital Lock-up]], and protect European buyer trust.',
          tr: '[[customs-clearance|Gümrükleme Sürecini]] hemen açmak, [[working-capital-lockup|Sermaye Kilitlenmesini]] bitirmek ve Avrupalı alıcı güvenini korumak için ekspres destek al.',
          az: '[[customs-clearance|Gömrük Rəsmiləşdirilməsini]] sürətləndirmək, [[working-capital-lockup|Kapital Bloklanmasını]] açmaq və Avropa alıcı etibarını qorumaq üçün broker tut.',
        },
        effects: { liquidity: -5, profitability: 5, marketTrust: 15, risk: -10 },
        feedback: {
          en: 'Your pallet rolls into Berlin right on schedule, and automated ETGB templates ensure future cross-border shipments clear in hours.',
          tr: 'Paletiniz tam vaktinde Berlin’e ulaşır ve standart ETGB şablonları sonraki tüm ihracatları saatler içinde geçirir.',
          az: 'Yükünüz vaxtında Berlinə çatır və standart ETGB şablonları gələcək göndərişləri saatlar içində keçirir.',
        },
        balanceSheetNote: {
          en: 'Small compliance investment unlocks faster FX receivable conversion and recurring export credibility.',
          tr: 'Küçük bir operasyonel yatırım daha hızlı döviz tahsilatı ve kalıcı ihracat itibarı sağlar.',
          az: 'Kiçik əməliyyat xərci daha sürətli valyuta yığımı və davamlı ixrac nüfuzu qazandırır.',
        },
        termsUsed: ['customs-clearance', 'incoterms', 'working-capital-lockup'],
      },
      {
        id: 'sme-pool-exp-b',
        label: 'B',
        title: {
          en: 'Wait out standard border review to avoid extra brokerage fees',
          tr: 'Ek müşavirlik ücreti ödememek için standart gümrük sırasını bekle',
          az: 'Əlavə broker haqqı ödəməmək üçün standart gömrük növbəsini gözlə',
        },
        description: {
          en: 'Save brokerage cash today while absorbing 10 days of storage fees and delayed EUR payment.',
          tr: 'Müşavirlik masrafından kaçın ancak 10 günlük bekleme ve geciken EUR tahsilatını kabullen.',
          az: 'Broker xərcindən yayın, amma 10 günlük saxlanma və gecikən EUR ödənişini qəbul et.',
        },
        effects: { liquidity: -10, profitability: -5, marketTrust: -10, risk: 5 },
        feedback: {
          en: 'Demurrage charges end up costing more than a broker would have, and your Berlin café buyer switches part of next month’s order.',
          tr: 'Ardiye ücretleri müşavir masrafını aşar ve Berlin’deki kafe alıcısı gelecek ay siparişinin bir kısmını kısar.',
          az: 'Anbar gözləmə xərci broker haqqını aşır və Berlindəki alıcı gələn ay sifarişin bir hissəsini azaldır.',
        },
        balanceSheetNote: {
          en: 'False economy: avoiding modest brokerage fees worsens Working Capital Lock-up and customer churn.',
          tr: 'Yanlış tasarruf: küçük bir hizmet bedelinden kaçınmak sermaye kilitlenmesini ve müşteri kaybını büyütür.',
          az: 'Səhv qənaət: kiçik xidmət haqqından qaçmaq kapital bloklanmasını və müştəri itkisini artırır.',
        },
        termsUsed: ['working-capital-lockup', 'customs-clearance'],
      },
    ],
  },
];

const SCENARIO_4_STANCES: QuarterlyStance[] = [
  {
    id: 'sme-stance-cash-king',
    code: 'STANCE-A',
    title: {
      en: 'Cash Register Fortress',
      tr: 'Kasa ve Nakit Kalkanı',
      az: 'Kassa və Nağd Qalxanı',
    },
    description: {
      en: 'Trim slow-moving SKUs, favor FAST/cash sales, and keep extra working-capital cash on hand for sudden shocks.',
      tr: 'Yavaş dönen ürünleri azalt, nakit/FAST satışını teşvik et ve ani şoklara karşı kasada ekstra nakit tamponu tut.',
      az: 'Gec satılan çeşidləri azalt, nağd/IBAN satışlarını təşviq et və qəfil şoklara qarşı kassada ehtiyat saxla.',
    },
    effects: { liquidity: 7, profitability: -2, marketTrust: 0, risk: -3 },
    macroEffects: { inventoryDays: -4 },
    modifier: {
      id: 'mod-sme-cash',
      label: {
        en: 'Cash Register Buffer (+3 Cash next Q)',
        tr: 'Kasa Tamponu (Gelecek Q +3 Kasa)',
        az: 'Kassa Buferi (Növbəti Q +3 Kassa)',
      },
      description: {
        en: 'Tight daily cash discipline adds +3 Cash Register on next quarter’s primary decision.',
        tr: 'Sıkı günlük kasa disiplini gelecek çeyrek ana kararında +3 Kasa & Nakit Akışı bonusu sağlar.',
        az: 'Sərt gündəlik kassa intizamı növbəti rüb əsas qərarda +3 Kassa bonusu verir.',
      },
      nextQuarterBonus: { liquidity: 3 },
    },
  },
  {
    id: 'sme-stance-margin-guard',
    code: 'STANCE-B',
    title: {
      en: 'Replacement Margin Discipline',
      tr: 'Yerine Koyma Marjı Disiplini',
      az: 'Əvəzetmə Marjası İntizamı',
    },
    description: {
      en: 'Audit recipe portions and weekly supplier price lists with Mehmet Bey to keep real replacement margins sharp.',
      tr: 'Mehmet Bey ile haftalık tedarikçi listelerini ve gramajları denetleyip reel yerine koyma kârını keskin tut.',
      az: 'Mehmet Bəy ilə həftəlik xammal qiymətlərini yoxlayıb real əvəzetmə marjasını güclü saxla.',
    },
    effects: { liquidity: -2, profitability: 7, marketTrust: -1, risk: -2 },
    modifier: {
      id: 'mod-sme-margin',
      label: {
        en: 'Sharp Unit Economics (+3 Net Profit next Q)',
        tr: 'Keskin Birim Ekonomisi (Gelecek Q +3 Net Kâr)',
        az: 'Dəqiq Vahid İqtisadiyyatı (Növbəti Q +3 Mənfəət)',
      },
      description: {
        en: 'Weekly cost tracking adds +3 Net Profit & Replacement Margin on next quarter’s primary decision.',
        tr: 'Haftalık maliyet takibi gelecek çeyrek ana kararında +3 Net Kâr bonusu kazandırır.',
        az: 'Həftəlik xərc nəzarəti növbəti rüb əsas qərarda +3 Xalis Mənfəət bonusu verir.',
      },
      nextQuarterBonus: { profitability: 3 },
    },
  },
  {
    id: 'sme-stance-bazaar-trust',
    code: 'STANCE-C',
    title: {
      en: 'Bazaar Goodwill & Customer Loyalty',
      tr: 'Çarşı İtibarı ve Müşteri Sadakati',
      az: 'Bazar Nüfuzu və Müştəri Sadiqliyi',
    },
    description: {
      en: 'Host neighborhood tastings, pay Cevdet ahead of due dates, and lift Storefront Reputation well clear of Strained status.',
      tr: 'Mahalle tadım günleri düzenle, Cevdet’in ödemelerini gününden önce yap ve Çarşı İtibarını güçlü tut.',
      az: 'Müştəri dequstasiyaları keçir, təchizatçı ödənişlərini vaxtından əvvəl et və Bazar Nüfuzunu gücləndir.',
    },
    effects: { liquidity: -4, profitability: 0, marketTrust: 8, risk: -2 },
    modifier: {
      id: 'mod-sme-trust',
      label: {
        en: 'Neighborhood Goodwill (+3 Trust next Q)',
        tr: 'Çarşı Güveni (Gelecek Q +3 İtibar)',
        az: 'Bazar Etibarı (Növbəti Q +3 Etibar)',
      },
      description: {
        en: 'Loyal shoppers and suppliers grant +3 Customer & Supplier Trust on next quarter’s primary decision.',
        tr: 'Sadık müşteri ve tedarikçiler gelecek çeyrek ana kararında +3 İtibar bonusu kazandırır.',
        az: 'Sadiq müştəri və təchizatçılar növbəti rüb əsas qərarda +3 Etibar bonusu verir.',
      },
      nextQuarterBonus: { marketTrust: 3 },
    },
  },
  {
    id: 'sme-stance-tax-debt-clean',
    code: 'STANCE-D',
    title: {
      en: 'Tax & Debt De-Risking',
      tr: 'Vergi ve Borç Riski Azaltma',
      az: 'Vergi və Borc Riskini Azaltma',
    },
    description: {
      en: 'Pre-reconcile e-Fatura books, clear small overdrafts, and trim Debt & Tax Burden Risk proactively.',
      tr: 'e-Fatura defterlerini önceden denetle, küçük KMH bakiyelerini kapat ve Borç & Vergi Riskini proaktif indir.',
      az: 'Elektron fakturaları əvvəlcədən yoxla, kiçik borcları bağla və Borc & Vergi Riskini proaktiv azalt.',
    },
    effects: { liquidity: -4, profitability: 0, marketTrust: 2, risk: -7 },
    macroEffects: { loanAprPct: -1.5 },
    modifier: {
      id: 'mod-sme-derisk',
      label: {
        en: 'Clean Ledger (-3 Debt/Tax Risk next Q)',
        tr: 'Temiz Defter (Gelecek Q -3 Risk)',
        az: 'Təmiz Uçot (Növbəti Q -3 Risk)',
      },
      description: {
        en: 'Spotless compliance trims -3 Debt & Tax Burden Risk on next quarter’s primary decision.',
        tr: 'Kusursuz uyum gelecek çeyrek ana kararında -3 Borç & Vergi Riski indirimi sağlar.',
        az: 'Qüsursuz uyğunluq növbəti rüb əsas qərarda -3 Borc və Vergi Riski endirimi verir.',
      },
      nextQuarterBonus: { risk: -3 },
    },
  },
];

export const SCENARIO_4_TURKISH_SME: Scenario = {
  id: 'turkish-sme',
  code: 'CASE-04 // TURKISH SME & INFLATION ECONOMICS',
  title: {
    en: 'Anatolian SME & Merchant Owner: Navigating Inflation & Scaling Up in Türkiye',
    tr: 'Anadolu KOBİ ve Esnaf İşletmecisi: Enflasyonda Hayatta Kalma ve Büyüme',
    az: 'Anadolu KOB və Sahibkar İdarəçisi: İnflyasiyada Yaşamaq və Böyümək',
  },
  subtitle: {
    en: 'Run an artisanal İzmir roastery & specialty wholesaler across 12 inflationary quarters—battling replacement costs, POS blocks, rent hikes, and bounced-check contagion.',
    tr: '12 enflasyonist çeyrek boyunca İzmir’deki zanaat kavurma atölyenizi yönetin; yerine koyma maliyeti, POS blokeleri, kira şoku ve karşılıksız çek dalgasını aşın.',
    az: '12 inflyasiya rübü boyunca İzmirdəki sənət emalatxananızı idarə edin; əvəzetmə dəyəri, POS blokları, icarə şoku və çek böhranını aşın.',
  },
  role: {
    en: 'SME Founder & Owner · İzmir Artisanal Roastery',
    tr: 'KOBİ Kurucusu & İşletme Sahibi · İzmir Kavurma Atölyesi',
    az: 'KOB Qurucusu və Sahibkar · İzmir Emalatxanası',
  },
  companyContext: {
    en: 'Fast-growing Turkish specialty coffee & gourmet food distributor navigating high inflation, bank POS fees, KOSGEB grants, and regional expansion.',
    tr: 'Yüksek enflasyon, banka POS komisyonları, KOSGEB hibeleri ve bölgesel büyüme arasında denge kuran İzmirli özel kahve ve gurme gıda üreticisi.',
    az: 'Yüksək inflyasiya, bank POS komissiyaları, KOB qrantları və regional genişlənmə arasında tarazlıq quran xüsusi qida və qəhvə istehsalçısı.',
  },
  difficulty: 'Intermediate',
  difficultyTr: 'Orta–İleri',
  difficultyAz: 'Orta–Yüksək',
  difficultyLevel: 2,
  playerTitlePrefix: {
    en: 'Owner',
    tr: 'Patron',
    az: 'Usta',
  },
  estimatedMinutes: 40,
  themeId: 'turkish-sme',
  totalHorizonQuarters: 12,
  archetypeProfile: 'sme',
  enableSmeStatusPills: true,
  scoreLabel: {
    en: 'SME Resilience Score',
    tr: 'KOBİ Dayanıklılık Skoru',
    az: 'KOB Dayanıqlıq Balı',
  },
  metricLabels: {
    liquidity: {
      en: 'Cash Register',
      tr: 'Kasa & Nakit',
      az: 'Kassa & Nağd',
      shortEn: 'CASH',
      shortTr: 'KASA',
      shortAz: 'KASSA',
    },
    profitability: {
      en: 'Net Margin',
      tr: 'Net Kâr Marjı',
      az: 'Xalis Marja',
      shortEn: 'PROF',
      shortTr: 'KÂR',
      shortAz: 'MƏNF',
    },
    marketTrust: {
      en: 'Bazaar Trust',
      tr: 'Çarşı İtibarı',
      az: 'Bazar Etibarı',
      shortEn: 'TRUST',
      shortTr: 'İTİBAR',
      shortAz: 'ETİBAR',
    },
    risk: {
      en: 'Debt & Tax Risk',
      tr: 'Borç & Vergi Riski',
      az: 'Borc & Vergi Riski',
      shortEn: 'RISK',
      shortTr: 'RİSK',
      shortAz: 'RİSK',
    },
  },
  macroIndicators: [
    {
      key: 'monthlyOverhead',
      label: {
        en: 'Monthly Rent & Overhead',
        tr: 'Aylık Kira & Sabit Gider',
        az: 'Aylıq İcarə & Sabit Xərc',
      },
      shortLabel: { en: 'OVERHEAD', tr: 'GİDER', az: 'XƏRC' },
      prefix: '₺',
      suffix: { en: 'k', tr: 'B', az: 'M' },
      decimals: 0,
      colorRule: 'amber',
      min: 60,
      max: 600,
    },
    {
      key: 'posCommissionPct',
      label: {
        en: 'POS Commission Rate',
        tr: 'POS Komisyon Oranı',
        az: 'POS Komissiya Faizi',
      },
      shortLabel: { en: 'POS', tr: 'POS', az: 'POS' },
      suffix: { en: '%', tr: '%', az: '%' },
      decimals: 1,
      colorRule: 'highBad',
      warnAbove: 3.5,
      goodBelow: 2.5,
      min: 0.5,
      max: 8.0,
    },
    {
      key: 'inventoryDays',
      label: {
        en: 'Inventory Turnover',
        tr: 'Stok Devir Süresi',
        az: 'Ehtiyat Dövriyyəsi',
      },
      shortLabel: { en: 'STOCK', tr: 'STOK', az: 'EHT.' },
      suffix: { en: 'd', tr: 'g', az: 'g' },
      decimals: 0,
      colorRule: 'highBad',
      warnAbove: 55,
      goodBelow: 36,
      min: 12,
      max: 120,
    },
    {
      key: 'loanAprPct',
      label: {
        en: 'Commercial Loan APR',
        tr: 'Ticari Kredi Faizi',
        az: 'Kommersiya Krediti',
      },
      shortLabel: { en: 'APR', tr: 'FAİZ', az: 'FAİZ' },
      suffix: { en: '%', tr: '%', az: '%' },
      decimals: 1,
      colorRule: 'highBad',
      warnAbove: 50,
      goodBelow: 35,
      min: 15,
      max: 90,
    },
  ],
  keyConcepts: [
    'Replacement Cost',
    'POS Discount Rate',
    'Operating Leverage',
    'Çek Zinciri Risk',
    'Micro-Export (ETGB)',
    'Franchising',
  ],
  initialMetrics: {
    liquidity: 45,
    profitability: 45,
    marketTrust: 55,
    risk: 40,
  },
  initialMacro: {
    monthlyOverhead: 145,
    posCommissionPct: 3.1,
    inventoryDays: 42,
    loanAprPct: 54.0,
  },
  characters: {
    mehmet: {
      id: 'mehmet',
      name: 'Mali Müşavir Mehmet Bey',
      initials: 'MB',
      role: {
        en: 'Certified Public Accountant (SMMM)',
        tr: 'Serbest Muhasebeci Mali Müşavir',
        az: 'Baş Mühasib və Maliyyə Məsləhətçisi',
      },
      accent: 'teal',
    },
    ayse: {
      id: 'ayse',
      name: 'Usta Başısı Ayşe Hanım',
      initials: 'AH',
      role: {
        en: 'Head Roaster & Production Lead',
        tr: 'Baş Kavurma Ustası & Üretim Lideri',
        az: 'Baş Usta və İstehsalat Rəhbəri',
      },
      accent: 'amber',
    },
    cevdet: {
      id: 'cevdet',
      name: 'Toptancı Cevdet',
      initials: 'TC',
      role: {
        en: 'Wholesale Beans & Packaging Supplier',
        tr: 'Kemeraltı Hammadde & Ambalaj Toptancısı',
        az: 'Topdan Xammal və Qablaşdırma Təchizatçısı',
      },
      accent: 'crimson',
    },
    nazli: {
      id: 'nazli',
      name: 'Nazlı Hanım',
      initials: 'NH',
      role: {
        en: 'Commercial Bank Branch Manager',
        tr: 'Ticari Banka Şube Müdürü',
        az: 'Kommersiya Bankı Filial Müdiri',
      },
      accent: 'sky',
    },
  },
  quarters: SCENARIO_4_QUARTERS,
  eventPool: SCENARIO_4_EVENT_POOL,
  quarterlyStances: SCENARIO_4_STANCES,
  flagDirectory: {
    replacement_pricing: {
      label: {
        en: 'Replacement-Cost Pricing',
        tr: 'Yerine Koyma Fiyatlaması',
        az: 'Əvəzetmə Qiymətləndirməsi',
      },
      tone: 'positive',
    },
    bulk_inventory: {
      label: {
        en: 'Bulk Inventory Hedge',
        tr: 'Toplu Stok Koruması',
        az: 'Topdan Ehtiyat Hedcinqi',
      },
      tone: 'neutral',
    },
    cash_incentive: {
      label: {
        en: 'Cash / FAST Discount',
        tr: 'Nakit / FAST İndirimi',
        az: 'Nağd / IBAN Endirimi',
      },
      tone: 'positive',
    },
    hybrid_lease: {
      label: {
        en: 'Hybrid Turnover Lease',
        tr: 'Ciro Paylı Hibrit Kira',
        az: 'Dövriyyə Paylı Hibrid İcarə',
      },
      tone: 'positive',
    },
    b2b_pivot_y2: {
      label: {
        en: 'Back-Street B2B Hub',
        tr: 'B2B Atölye Dönüşümü',
        az: 'B2B Emalatxana Keçidi',
      },
      tone: 'positive',
    },
    flagship_retail_y2: {
      label: {
        en: 'Flagship Boulevard Store',
        tr: 'Bulvar Amiral Mağaza',
        az: 'Mərkəzi Flagman Mağaza',
      },
      tone: 'neutral',
    },
    kosgeb_modernized_y2: {
      label: {
        en: 'KOSGEB Modernized',
        tr: 'KOSGEB Modernizasyonu',
        az: 'KOB Qrantı Modernizasiyası',
      },
      tone: 'positive',
    },
    debt_free_y2: {
      label: {
        en: 'Zero Supplier Arrears',
        tr: 'Sıfır Tedarikçi Borcu',
        az: 'Sıfır Təchizatçı Borcu',
      },
      tone: 'positive',
    },
    second_branch_y2: {
      label: {
        en: 'Leveraged 2nd Branch',
        tr: 'Kredili 2. Şube',
        az: 'Kreditli 2-ci Filial',
      },
      tone: 'warning',
    },
    micro_exporter: {
      label: {
        en: 'ETGB Micro-Exporter',
        tr: 'ETGB Mikro İhracatçı',
        az: 'ETGB Mikro-İxracatçı',
      },
      tone: 'positive',
    },
    franchisor: {
      label: {
        en: 'Regional Franchisor',
        tr: 'Bölgesel Franchise Markası',
        az: 'Regional Françayzinq Brendi',
      },
      tone: 'positive',
    },
  },
  failStates: {
    liquidity: {
      metric: 'liquidity',
      code: 'CASH REGISTER EMPTY',
      headline: {
        en: 'Shutter-Down — Cash Register Exhausted',
        tr: 'Kepenk İndirme — Kasa ve Nakit Akışı Tükendi',
        az: 'Bağlanma — Kassa və Nağd Axını Tükəndi',
      },
      economicReason: {
        en: 'Cash Register & Liquidity hit zero, {player}. Blocked POS receivables, payroll, and raw-bean invoices collided on Friday morning—forcing you to pull down the steel shutters.',
        tr: '{player}, Kasa & Nakit Akışı sıfırlandı. Blokeli POS alacakları, Cuma maaşları ve çekirdek faturaları aynı gün çakışınca çelik kepenkleri indirmek zorunda kaldınız.',
        az: '{player}, Kassa və Nağd Axını sıfırlandı. Bloklanmış POS ödənişləri, əməkhaqqı və xammal fakturaları üst-üstə düşdü və dükanı bağlamaq məcburiyyətində qaldınız.',
      },
      remediationTip: {
        en: 'Corporate Finance Takeaway: Profitable SMEs fail from cash-timing gaps, not just low sales—always guard Cash Conversion Cycle and next-day liquidity buffers.',
        tr: 'Kurumsal Finans Çıktısı: Kârlı KOBİ’ler satış eksikliğinden değil nakit zamanlama açığından batar; Nakit Dönüşüm Döngüsünü ve kasa tamponunu daima koruyun.',
        az: 'Maliyyə Nəticəsi: Mənfəətli KOB-lar satış azlığından deyil, pul axını boşluğundan bağlanır—Nağd Çevrilmə Dövrünü daim qoruyun.',
      },
    },
    profitability: {
      metric: 'profitability',
      code: 'CAPITAL EROSION',
      headline: {
        en: 'Silent Liquidation — Replacement Margin Collapsed',
        tr: 'Sessiz Sermaye Erimesi — Yerine Koyma Marjı Çöktü',
        az: 'Səssiz Kapital Əriməsi — Əvəzetmə Marjası Çökdü',
      },
      economicReason: {
        en: 'Net Profit & Replacement Margin dropped to zero, {player}. Selling below inflation-adjusted restocking cost quietly hollowed out your inventory until the shelves stood bare.',
        tr: '{player}, Net Kâr & Yerine Koyma Marjı sıfırlandı. Enflasyonist yerine koyma maliyetinin altında satış yapmak stoğunuzu sessizce eritip rafları boşalttı.',
        az: '{player}, Xalis Mənfəət və Əvəzetmə Marjası sıfırlandı. İnflyasiyaya uyğunlaşdırılmamış qiymətlərlə satış anbarınızı səssizcə boşaltdı.',
      },
      remediationTip: {
        en: 'Microeconomics Takeaway: In high inflation, reprice off future replacement cost rather than historical invoice cost, or real equity evaporates.',
        tr: 'Mikro İktisat Çıktısı: Yüksek enflasyonda tarihi alış faturası yerine güncel yerine koyma maliyetinden fiyatlama yapılmazsa reel sermaye buharlaşır.',
        az: 'Mikroiqtisadiyyat Nəticəsi: Yüksək inflyasiyada köhnə alış qiyməti deyil, gələcək əvəzetmə dəyəri əsasında qiymət qoyulmalıdır.',
      },
    },
    marketTrust: {
      metric: 'marketTrust',
      code: 'BAZAAR TRUST BROKEN',
      headline: {
        en: 'Empty Storefront — Bazaar Reputation Lost',
        tr: 'Boş Dükkân — Müşteri ve Tedarikçi İtibarı Kayboldu',
        az: 'Boş Mağaza — Müştəri və Təchizatçı Etibarı İtdi',
      },
      economicReason: {
        en: 'Customer & Supplier Trust fell to zero, {player}. Loyal regulars walked away and wholesalers stopped delivering beans on credit, ending your İzmir workshop.',
        tr: '{player}, Müşteri & Tedarikçi İtibarı sıfırlandı. Müdavimler dükkândan uzaklaştı ve toptancılar hammadde sevkiyatını kesti.',
        az: '{player}, Müştəri və Təchizatçı Etibarı sıfırlandı. Daimi alıcılar uzaqlaşdı və topdansatıcılar mal tədarükünü dayandırdı.',
      },
      remediationTip: {
        en: 'Business Strategy Takeaway: In SME commerce, relationship capital and fair pricing transparency are as vital as cash in the drawer.',
        tr: 'İş Stratejisi Çıktısı: Esnaf ve KOBİ ticaretinde ilişki sermayesi ve şeffaf fiyatlama, kasadaki nakit kadar hayati bir varlıktır.',
        az: 'Biznes Strategiyası: KOB ticarətində tərəfdaşlıq etibarı və şəffaf münasibət kassadakı pul qədər dəyərlidir.',
      },
    },
    risk: {
      metric: 'risk',
      code: 'BANKRUPTCY / SHUTTER-DOWN',
      headline: {
        en: 'Bankruptcy & Shutter-Down — Debt & Tax Lien',
        tr: 'İflas ve Kepenk Kapatma — Borç & Vergi Haczi',
        az: 'Müflislik və Bağlanma — Borc və Vergi Həbsi',
      },
      economicReason: {
        en: 'Debt & Tax Burden Risk hit 100, {player}. Compounding 60% commercial loans, bounced checks, and unpaid SGK/tax assessments triggered bank foreclosure and forced closure.',
        tr: '{player}, Borç & Vergi Yükü Riski 100’e ulaştı. Biriken yüksek faizli krediler, karşılıksız çekler ve vergi/SGK hacizleri işletmenin kapanmasına yol açtı.',
        az: '{player}, Borc və Vergi Riski 100-ə çatdı. Yüksək faizli kreditlər, çeklər və vergi öhdəlikləri məcburi bağlanmaya səbəb oldu.',
      },
      remediationTip: {
        en: 'Risk Management Takeaway: Never stack high-APR short-term debt on top of elevated fixed rent without insured receivables or a refinancing plan.',
        tr: 'Risk Yönetimi Çıktısı: Yüksek sabit kira üzerine yüksek faizli kısa vadeli borç yığmak en küçük talep düşüşünde iflası tetikler.',
        az: 'Risk İdarəetməsi: Yüksək sabit icarə üzərinə yüksək faizli qısamüddətli borc yığmaq ən kiçik durğunluqda müflisliyə aparır.',
      },
    },
  },
  probabilisticShutdownFail: {
    metric: 'marketTrust',
    code: '25% SUDDEN BAZAAR BOYCOTT',
    headline: {
      en: 'Sudden Supplier Boycott & Forced Shutter-Down!',
      tr: 'Ani Tedarikçi Boykotu ve Zorunlu Kepenk Kapatma!',
      az: 'Qəfil Təchizatçı Boykotu və Məcburi Bağlanma!',
    },
    economicReason: {
      en: 'Because Storefront Reputation fell into "Strained" territory (< 35), the 25% sudden-closure risk triggered between quarters, {player}! Kemeraltı wholesalers refused deliveries overnight and neighborhood regulars boycotted the counter—forcing an abrupt shutter-down.',
      tr: '{player}, Çarşı İtibarınız "Gergin" (< 35) seviyesindeyken çeyrek geçişindeki %25 ani kapanma riski tetiklendi! Kemeraltı toptancıları bir gecede mal sevkiyatını kesti ve mahalle boykotu kepenk indirmenize yol açtı.',
      az: '{player}, Bazar Nüfuzunuz "Gərgin" (< 35) səviyyəsində olduğu üçün rüb keçidindəki 25%-lik qəfil bağlanma riski işə düşdü! Təchizatçılar gecəylə mal verilişini dayandırdı və dükan məcburən bağlandı.',
    },
    remediationTip: {
      en: 'Bazaar Reputation Lesson: Never end a quarter with Strained Storefront Reputation (< 35)—use the Bazaar Goodwill stance or transparent pricing to rebuild trust before quarter close.',
      tr: 'Çarşı İtibarı Dersi: Çeyreği asla "Gergin" (< 35) Çarşı İtibarıyla kapatmayın; çeyrek sonunda İtibar duruşunu kullanarak tedarikçi ve müşteri güvenini hızla onarın.',
      az: 'Bazar Nüfuzu Dərsi: Rübü heç vaxt "Gərgin" (< 35) nüfuzla bitirməyin; rüb sonunda etibarı bərpa edən addımlar atın.',
    },
  },
  interviewTakeaways: [
    {
      topic: {
        en: 'Replacement-Cost Pricing → Real vs. Nominal Accounting Under Inflation',
        tr: 'Yerine Koyma Fiyatlaması → Enflasyonda Reel vs. Nominal Muhasebe',
        az: 'Əvəzetmə Qiymətləndirməsi → İnflyasiyada Real və Nominal Uçot',
      },
      talkingPoint: {
        en: 'Explain in finance interviews why FIFO historical-cost margins overstate real earnings during high inflation—leading firms to pay tax on phantom profits while shrinking physical inventory.',
        tr: 'Mülakatlarda yüksek enflasyonda tarihi maliyet (FIFO) muhasebesinin neden fiktif kâr gösterip işletmeyi vergi öderken fiziki stok kaybına uğrattığını vurgulayın.',
        az: 'Müsahibələrdə yüksək inflyasiyada köhnə xərclərlə hesablanan mənfəətin niyə şişirdilmiş olduğunu və real anbar ehtiyatını əritdiyini izah edin.',
      },
    },
    {
      topic: {
        en: 'POS Commissions, Vadeli Çek & Lease Terms → Working Capital & Operating Leverage',
        tr: 'POS Komisyonu, Vadeli Çek & Kira → İşletme Sermayesi ve Faaliyet Kaldıracı',
        az: 'POS Komissiyası, Çeklər və İcarə → İşçi Kapitalı və Əməliyyat Kaldıracı',
      },
      talkingPoint: {
        en: 'Connect everyday SME tools (FAST cash discounts, revenue-share leases, receivables insurance) directly to formal corporate finance levers: compressing Cash Conversion Cycle, converting fixed costs to variable, and transferring counterparty risk.',
        tr: 'Günlük esnaf hamlelerini (FAST indirimi, ciro paylı kira, alacak sigortası) doğrudan kurumsal finans araçlarına bağlayın: Nakit Dönüşüm Döngüsü, sabit-değişken gider dönüşümü ve kredi riski transferi.',
        az: 'Gündəlik KOB alətlərini (nağd endirimi, dövriyyə icarəsi, debitor sığortası) korporativ maliyyə anlayışları ilə birləşdirin: Nağd Çevrilmə Dövrü və risk transferi.',
      },
    },
    {
      topic: {
        en: 'Franchising, ETGB Micro-Export & Efficiency Wages → Scaling Unit Economics',
        tr: 'Franchise, ETGB Mikro İhracat & Verimlilik Ücreti → Ölçeklenebilir Birim Ekonomisi',
        az: 'Françayzinq, ETGB Mikro-İxrac və Səmərəlilik Əməkhaqqı → Vahid İqtisadiyyatı',
      },
      talkingPoint: {
        en: 'Show how asset-light franchising resolves principal-agent quality risk via centralized supply, while ETGB micro-exports create a natural FX revenue hedge and performance bonuses lower unit labor cost.',
        tr: 'Merkezi tedarikli franchise modelinin asil-vekil riskini nasıl çözdüğünü, ETGB mikro ihracatın doğal kur koruması yarattığını ve performans primlerinin birim işgücü maliyetini nasıl düşürdüğünü anlatın.',
        az: 'Mərkəzi təchizatlı françayzinqin prinsipal-agent riskini necə həll etdiyini, ETGB-nin təbii valyuta hedcinqi yaratdığını və bonusların vahid əmək xərcini azaltdığını vurğulayın.',
      },
    },
  ],
  flagInterviewTakeaways: {
    replacement_pricing: {
      topic: {
        en: 'Pathway Insight: Replacement-Cost Pricing → Inflation-Proof Gross Margins',
        tr: 'Yol Çıktısı: Yerine Koyma Fiyatlaması → Enflasyona Dayanıklı Brüt Marj',
        az: 'Yol Çıxarışı: Əvəzetmə Qiymətləndirməsi → İnflyasiyaya Davamlı Marja',
      },
      talkingPoint: {
        en: 'Updating shelf prices immediately to replacement cost in Q1 protected your real working capital from day one—demonstrating disciplined inflationary margin management.',
        tr: 'Q1’de rafları hemen yerine koyma maliyetine güncellemek ilk günden reel işletme sermayenizi korudu; disiplinli enflasyon fiyatlamasına net bir örnektir.',
        az: 'Q1-də qiymətləri dərhal əvəzetmə dəyərinə uyğunlaşdırmaq ilk gündən real işçi kapitalınızı qorudu.',
      },
    },
    micro_exporter: {
      topic: {
        en: 'Pathway Insight: ETGB Micro-Exporter → Natural FX Revenue Hedge',
        tr: 'Yol Çıktısı: ETGB Mikro İhracatçı → Doğal Döviz Geliri Koruması',
        az: 'Yol Çıxarışı: ETGB Mikro-İxracatçı → Təbii Valyuta Hedcinqi',
      },
      talkingPoint: {
        en: 'Earning EUR/USD via VAT-exempt ETGB parcels hedged imported coffee-bean costs operationally—a prime consulting example of natural hedging without derivatives.',
        tr: 'KDV istisnalı ETGB kargolarıyla EUR/USD kazanmak ithal çekirdek maliyetini türev ürün kullanmadan operasyonel olarak korudu (doğal hedge).',
        az: 'ƏDV güzəştli ETGB göndərişləri ilə EUR/USD qazanmaq idxal xammal xərclərini törəmə alətlərsiz təbii hedcinq etdi.',
      },
    },
    franchisor: {
      topic: {
        en: 'Pathway Insight: Centralized-Supply Franchisor → High-ROIC Asset-Light Scaling',
        tr: 'Yol Çıktısı: Merkezi Tedarikli Franchise → Yüksek Getirili Hafif Büyüme',
        az: 'Yol Çıxarışı: Mərkəzi Təchizatlı Françayzinq → Yüksək Gəlirli Böyümə',
      },
      talkingPoint: {
        en: 'Scaling into Ankara and Bursa using franchisee capital while mandating central bean supply captured rapid ROIC without principal-agent quality erosion.',
        tr: 'Ankara ve Bursa’ya franchise sermayesiyle açılıp merkezi kavurma tedarikini şart koşmak, kalite erimesi olmadan yüksek sermaye getirisi üretti.',
        az: 'İnvestor kapitalı ilə yeni şəhərlərə çıxıb mərkəzi xammal təchizatını məcburi etmək keyfiyyəti itirmədən yüksək gəlirlilik qazandırdı.',
      },
    },
    kosgeb_modernized_y2: {
      topic: {
        en: 'Pathway Insight: KOSGEB Co-Financed CapEx → Non-Dilutive Productivity Boost',
        tr: 'Yol Çıktısı: KOSGEB Eş Finansmanlı Yatırım → Sulandırmasız Verimlilik Artışı',
        az: 'Yol Çıxarışı: KOB Qrantı İnvestisiyası → Pay İtkisiz Məhsuldarlıq Artımı',
      },
      talkingPoint: {
        en: 'Leveraging public SME grants plus depreciation tax shields lowered your net CapEx cost dramatically, lifting operating margins without taking high-APR debt.',
        tr: 'Kamu KOBİ hibesini amortisman vergi kalkanıyla birleştirmek, yüksek faizli borca girmeden net yatırım maliyetini düşürdü ve marjları büyüttü.',
        az: 'Dövlət qrantını amortizasiya vergi qalxanı ilə birləşdirmək yüksək faizli borc almadan sərmayə xərcini azaltdı.',
      },
    },
  },
};
