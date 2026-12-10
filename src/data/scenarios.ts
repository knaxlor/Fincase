import type {
  DynamicPoolEvent,
  QuarterDefinition,
  QuarterlyStance,
  Scenario,
} from '../types/simulator';
import { SCENARIO_0_AMSTERDAM } from './scenario0Amsterdam';
import { SCENARIO_2_CENTRAL_BANK_MPC } from './scenario2Mpc';
import { SCENARIO_3_MEDIEVAL_DUCHY } from './scenario3Medieval';
import { SCENARIO_4_TURKISH_SME } from './scenario4Sme';
import { SCENARIO_5_GREAT_DEPRESSION } from './scenario5Depression';
import { applyAzOverlay } from './azOverlay';
import { AZ_SCENARIO_1 } from './azScenario1';
import { AZ_SCENARIO_2 } from './azScenario2';
import { applyNarrativeEnrichment } from './narrativeEnrichment';
import { applyBalanceAndFourChoices } from './balanceTransform';

// ============================================================================
// SCENARIO 1: YEAR 1 QUARTERS (Q1 – Q4)
// Cleanly separated so Year 2 (Q5 – Q8) and Year 3 (Q9 – Q12) blocks can be
// appended directly below without modifying any UI code.
// ============================================================================
const SCENARIO_1_YEAR_1_QUARTERS: QuarterDefinition[] = [
  {
    quarterNumber: 1,
    year: 1,
    quarterOfYear: 1,
    label: 'Y1 • Q1',
    theme: {
      en: 'Currency Volatility & Cross-Rate Squeeze',
      tr: 'Kur Oynaklığı ve Çapraz Kur Kıskacı',
    },
    macroBaseline: {
      usdTry: 38.3,
      policyRate: 42.5,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'y1-q1-fx-shock',
        title: {
          en: 'Currency Volatility & Cross-Rate Squeeze',
          tr: 'Kur Oynaklığı ve Çapraz Kur Kıskacı',
        },
        situation: {
          en: 'Overnight macro turbulence triggers a sudden 12% surge in USD/TRY while EUR/USD drops simultaneously. Your USD raw cotton bills spike immediately, creating acute [[fx-exposure|FX Exposure]], while your EUR export receivables remain locked 60 days out. Your treasury team asks how to respond before next week’s cotton shipment settles.',
          tr: 'Gecelik makroekonomik dalgalanma USD/TRY kurunda ani bir %12 sıçramaya yol açarken aynı anda EUR/USD paritesi geriliyor. USD cinsinden ham pamuk faturalarınız anında yükselerek ciddi bir [[fx-exposure|Kur Riski]] doğuruyor; buna karşın EUR ihracat alacaklarınızın tahsilatına hâlâ 60 gün var. Hazine ekibiniz, gelecek haftaki pamuk sevkiyatı öncesi nasıl pozisyon alacağınızı soruyor.',
        },
        marketSignal: {
          en: 'USD/TRY +12.0% (38.30) · EUR/USD -3.2% · 60D EUR Receivables Open',
          tr: 'USD/TRY +%12,0 (38,30) · EUR/USD -%3,2 · 60 Gün Vadeli EUR Alacaklar Açık',
        },
        keyTerms: ['fx-exposure', 'forward-contract', 'spot-market'],
        choices: [
          {
            id: 'q1-a',
            label: 'A',
            title: {
              en: 'Lock in USD costs with a bank Forward Contract',
              tr: 'Banka ile Vadeli İşlem Sözleşmesi (Forward) yaparak USD maliyetini sabitle',
            },
            description: {
              en: 'Execute a 90-day [[forward-contract|Forward Contract]] to hedge upcoming cotton imports via [[fx-hedging|FX Hedging]], paying the bank’s forward points and fee.',
              tr: 'Gelecek pamuk ithalatını güvence altına almak için bankanın vadeli kur farkı ve komisyonunu ödeyerek 90 günlük [[forward-contract|Vadeli İşlem Sözleşmesi]] ([[fx-hedging|FX Hedging]]) yap.',
            },
            effects: {
              liquidity: -5,
              profitability: -5,
              marketTrust: 10,
              risk: -15,
            },
            macroEffects: {
              debtToEquity: -0.02,
            },
            feedback: {
              en: 'Reduces uncertainty and protects margins against further lira depreciation, though banking fees and forward spreads reduce immediate cash.',
              tr: 'Belirsizliği azaltır ve TL’nin olası ek değer kaybına karşı kâr marjlarını korur; ancak banka komisyonları ve vadeli kur maliyeti kısa vadede nakdi hafifçe azaltır.',
            },
            balanceSheetNote: {
              en: 'Off-balance-sheet derivative hedge lowers earnings volatility; banks view disciplined treasury risk governance favorably.',
              tr: 'Bilanço dışı türev koruma, kârlılık oynaklığını düşürür; bankalar ve kredi derecelendirme ekipleri disiplinli hazine yönetimini olumlu karşılar.',
            },
            termsUsed: ['forward-contract', 'fx-hedging'],
            addFlags: ['hedged_fx'],
          },
          {
            id: 'q1-b',
            label: 'B',
            title: {
              en: 'Buy raw cotton immediately on the Spot Market',
              tr: 'Nakit rezervlerle Spot Piyasadan hemen hammadde satın al',
            },
            description: {
              en: 'Deploy cash reserves on the [[spot-market|Spot Market]] to pre-purchase raw cotton inventory right now before USD/TRY rises further.',
              tr: 'USD/TRY daha fazla yükselmeden nakit rezervleri kullanarak [[spot-market|Spot Piyasada]] ham pamuk stoğunu peşin olarak hemen satın al.',
            },
            effects: {
              liquidity: -25,
              profitability: 5,
              marketTrust: 0,
              risk: -5,
            },
            macroEffects: {
              orderBacklogMonths: 0.2,
            },
            feedback: {
              en: 'Eliminates FX risk on this inventory batch and locks in decent unit costs, but drains working capital dangerously early in the fiscal year.',
              tr: 'Bu parti stok üzerindeki kur riskini ortadan kaldırır ve birim maliyet avantajı sağlar; ancak mali yılın çok başında işletme sermayesini tehlikeli biçimde eritir.',
            },
            balanceSheetNote: {
              en: 'Cash converts directly into Inventory on Current Assets—preserving total assets, but slashing the Quick (Acid-Test) Ratio.',
              tr: 'Dönen Varlıklar içinde Nakit doğrudan Stok kalemine dönüşür; toplam varlık değişmez ancak Likidite (Asit-Test) Oranı sert biçimde düşer.',
            },
            termsUsed: ['spot-market', 'working-capital'],
            addFlags: ['cash_depleted'],
          },
          {
            id: 'q1-c',
            label: 'C',
            title: {
              en: 'Leave exposure unhedged and wait for stabilization',
              tr: 'Açık pozisyonda kal ve kurların dengelenmesini bekle',
            },
            description: {
              en: 'Avoid hedging fees and leave your [[fx-exposure|FX Exposure]] open, betting that the currency spike is a temporary overshoot.',
              tr: 'Korunma maliyetine katlanmadan [[fx-exposure|Kur Riskini]] açık bırak ve kur sıçramasının geçici bir aşırı tepki olduğuna oyna.',
            },
            effects: {
              liquidity: 0,
              profitability: -15,
              marketTrust: -10,
              risk: 25,
            },
            macroEffects: {
              debtToEquity: 0.08,
            },
            feedback: {
              en: 'Speculating on currency recovery exposes the balance sheet to severe margin erosion as USD/TRY stays elevated and EUR/USD stays weak.',
              tr: 'Kurların geri döneceğine dair spekülasyon yapmak, USD/TRY yüksek ve EUR/USD zayıf kaldıkça bilançoyu ağır bir kâr marjı erimesine maruz bırakır.',
            },
            balanceSheetNote: {
              en: 'Unhedged FX losses hit COGS and Net Income directly, signaling weak treasury controls to lenders and the board.',
              tr: 'Korunmasız kur farkı zararları doğrudan Satışların Maliyetine (SMM) ve Net Kâra yansır; kreditörlere zayıf risk yönetimi sinyali verir.',
            },
            termsUsed: ['fx-exposure'],
            addFlags: ['unhedged_gamble'],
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
      en: 'Working Capital Squeeze & Mid-Year Wage Hike',
      tr: 'İşletme Sermayesi Sıkışması ve Ara Zam Şoku',
    },
    macroBaseline: {
      usdTry: 39.8,
      policyRate: 45.0,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'y1-q2-wage-hike',
        title: {
          en: 'Working Capital Squeeze & Mid-Year Wage Hike',
          tr: 'İşletme Sermayesi Sıkışması ve Ara Zam Şoku',
        },
        situation: {
          en: 'Persistent domestic inflation triggers an unexpected 30% mid-year minimum wage hike. Your factory payroll and social security contributions are due in 10 days, creating an acute [[working-capital|Working Capital]] gap and threatening a [[liquidity-crunch|Liquidity Crunch]] while EUR export invoices remain uncollected.',
          tr: 'Yüksek seyreden yurt içi enflasyon nedeniyle yıl ortasında beklenmedik %30 asgari ücret artışı açıklanıyor. Fabrika maaşları ve SGK ödemelerine yalnızca 10 gün kaldı; EUR ihracat faturaları henüz tahsil edilmediği için ciddi bir [[working-capital|İşletme Sermayesi]] açığı ve [[liquidity-crunch|Likidite Sıkışıklığı]] kapıda.',
        },
        marketSignal: {
          en: 'Wage Bill +30% · Payroll Due T-10 Days · TRY Loan APR ~48%',
          tr: 'Ücret Maliyeti +%30 · Maaş Ödemesi 10 Gün · TRY Kredi Faizi ~%48',
        },
        keyTerms: ['working-capital', 'short-term-debt', 'factoring'],
        choices: [
          {
            id: 'q2-a',
            label: 'A',
            title: {
              en: 'Factor 60-day EUR export invoices at a 4% discount',
              tr: '60 gün vadeli EUR ihracat faturalarına %4 iskonto ile Faktoring uygula',
            },
            description: {
              en: 'Use export [[factoring|Factoring]] to monetize your European receivables immediately without taking on new TRY bank debt.',
              tr: 'Yeni TRY banka borcu almadan Avrupa alacaklarını anında nakde çevirmek için ihracat [[factoring|Faktoringi]] kullan.',
            },
            effects: {
              liquidity: 20,
              profitability: -10,
              marketTrust: -5,
              risk: -5,
            },
            macroEffects: {
              debtToEquity: -0.04,
            },
            feedback: {
              en: 'Immediately injects hard-currency liquidity to cover payroll and reduces receivable default risk, though the 4% discount trims net margin and hints at cash tightness.',
              tr: 'Maaşları karşılamak için anında döviz bazlı likidite sağlar ve alacak tahsilat riskini azaltır; ancak %4’lük iskonto net marjı törpüler ve piyasaya hafif bir nakit sıkışıklığı sinyali verebilir.',
            },
            balanceSheetNote: {
              en: 'Accelerates the Cash Conversion Cycle (CCC) by converting Accounts Receivable into Cash without inflating debt-to-equity.',
              tr: 'Ticari Alacakları nakde çevirerek Nakit Dönüşüm Süresini (CCC) kısaltır ve borç/özsermaye oranını şişirmez.',
            },
            termsUsed: ['factoring', 'working-capital'],
            addFlags: ['used_factoring'],
          },
          {
            id: 'q2-b',
            label: 'B',
            title: {
              en: 'Take a high-interest short-term TRY commercial loan',
              tr: 'Yüksek faizli kısa vadeli TRY ticari kredi kullan',
            },
            description: {
              en: 'Draw down floating-rate [[short-term-debt|Short-Term Debt]] from your relationship bank to bridge the payroll shortfall while keeping invoices intact.',
              tr: 'Faturalara dokunmadan maaş açığını kapatmak için çalıştığınız bankadan değişken faizli [[short-term-debt|Kısa Vadeli Borç]] (ticari kredi) çek.',
            },
            effects: {
              liquidity: 25,
              profitability: -15,
              marketTrust: 5,
              risk: 15,
            },
            macroEffects: {
              debtToEquity: 0.32,
            },
            feedback: {
              en: 'Solves the cash crunch cleanly and preserves supplier/client perception, but steep floating TRY interest charges weigh heavily on net income and expose you to future rate hikes.',
              tr: 'Nakit sıkışıklığını hızlıca çözer ve piyasa/tedarikçi nezdinde itibarı korur; ancak yüksek değişken TRY kredi faizleri net kârı baskılar ve gelecekteki faiz artışlarına açık hâle getirir.',
            },
            balanceSheetNote: {
              en: 'Boosts Cash immediately but increases Short-Term Liabilities and floating interest sensitivity—warning: rate hikes will reprice this debt sharply.',
              tr: 'Nakit kalemini anında güçlendirir fakat Kısa Vadeli Yükümlülükleri ve değişken faiz hassasiyetini artırır; olası bir faiz artışında yeniden fiyatlama yükü doğar.',
            },
            termsUsed: ['short-term-debt'],
            addFlags: ['took_try_loan'],
          },
          {
            id: 'q2-c',
            label: 'C',
            title: {
              en: 'Delay supplier payments by 30 days',
              tr: 'Tedarikçi ödemelerini 30 gün ertele',
            },
            description: {
              en: 'Stretch accounts payable across domestic dye and packaging suppliers to preserve cash for factory payroll without borrowing.',
              tr: 'Kredi kullanmadan maaş nakdini korumak amacıyla yurt içi boya ve ambalaj tedarikçilerine olan ticari borçların vadesini 30 gün uzat.',
            },
            effects: {
              liquidity: 10,
              profitability: 0,
              marketTrust: -20,
              risk: 10,
            },
            macroEffects: {
              debtToEquity: 0.05,
            },
            feedback: {
              en: 'Preserves cash with zero explicit interest cost, but unilateral payment delays damage supplier trust and risk raw-material quality cuts next quarter.',
              tr: 'Görünürde faiz maliyeti olmadan nakit tutmanızı sağlar; ancak tek taraflı ödeme gecikmeleri tedarikçi güvenini zedeler ve gelecek çeyrekte kalite düşüşü riski doğurur.',
            },
            balanceSheetNote: {
              en: 'Stretching Days Payable Outstanding (DPO) artificially supports cash, but erodes trade credit standing across your supply chain.',
              tr: 'Ticari Borç Ödeme Süresini (DPO) zorlamak nakdi geçici olarak destekler ancak tedarik zincirindeki ticari kredi itibarını aşındırır.',
            },
            termsUsed: ['working-capital'],
            addFlags: ['delayed_suppliers'],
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
      en: 'European Recession & Client Negotiation',
      tr: 'Avrupa Resesyonu ve Müşteri Müzakeresi',
    },
    macroBaseline: {
      usdTry: 41.2,
      policyRate: 45.0,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'y1-q3-client-negotiation',
        title: {
          en: 'European Recession & Flagship Client Pushback',
          tr: 'Avrupa Resesyonu ve Ana Müşteri Fiyat Baskısı',
        },
        situation: {
          en: 'Your flagship German retail client—representing 35% of annual revenue—demands an immediate 5% price cut citing European recession fears, threatening to shift orders to Vietnam. With high [[price-elasticity|Price Elasticity]] in fast fashion, losing this volume could shatter your [[economies-of-scale|Economies of Scale]].',
          tr: 'Yıllık cironuzun %35’ini oluşturan en büyük Alman perakende müşteriniz, Avrupa’daki resesyon endişelerini gerekçe göstererek %5 fiyat indirimi talep ediyor ve aksi halde siparişleri Vietnam’a kaydırmakla tehdit ediyor. Hazır giyimde [[price-elasticity|Fiyat Esnekliği]] yüksek olduğundan bu hacmi kaybetmek [[economies-of-scale|Ölçek Ekonominizi]] bozabilir.',
        },
        marketSignal: {
          en: 'Key Account: 35% Revenue · Vietnam Quote: -6% · EU Retail PMI 46.8',
          tr: 'Ana Müşteri: %35 Ciro · Vietnam Teklifi: -%6 · AB Perakende PMI 46,8',
        },
        keyTerms: ['price-elasticity', 'contribution-margin', 'economies-of-scale'],
        flagConsequences: [
          {
            id: 'q3-consequence-delayed-suppliers',
            requiredFlag: 'delayed_suppliers',
            title: {
              en: 'Pathway Fallout: Defective Dye Batch Penalty',
              tr: 'Geçmiş Karar Etkisi: Kusurlu Parti ve Tedarikçi Cezası',
            },
            description: {
              en: 'Because you delayed supplier payments in Q2, your primary dye vendor downgraded you to lower-grade stock—causing a defective export batch that triggers a quality penalty right before your German client negotiations.',
              tr: 'Q2’de tedarikçi ödemelerini ertelediğiniz için ana boya tedarikçiniz daha düşük kaliteli hammadde sevk etti; oluşan kusurlu ihracat partisi Alman müşteriyle müzakere öncesinde kalite cezasına yol açtı.',
            },
            effects: {
              liquidity: 0,
              profitability: 0,
              marketTrust: -10,
              risk: 0,
            },
            macroEffects: {
              orderBacklogMonths: -0.4,
            },
          },
        ],
        choices: [
          {
            id: 'q3-a',
            label: 'A',
            title: {
              en: 'Lock 12-month German retail contract at -5% margin',
              tr: '12 aylık hacim garantisi karşılığında %5 indirimle sözleşmeyi kilitle',
            },
            description: {
              en: 'Grant the 5% concession in exchange for a binding 12-month volume commitment so your factory preserves [[economies-of-scale|Economies of Scale]].',
              tr: 'Fabrikanın [[economies-of-scale|Ölçek Ekonomisini]] ve düzenli sipariş akışını korumak adına bağlayıcı 12 aylık hacim garantisi karşılığında %5 indirimi kabul et.',
            },
            effects: {
              liquidity: 5,
              profitability: -10,
              marketTrust: 15,
              risk: -10,
            },
            macroEffects: {
              orderBacklogMonths: 1.4,
            },
            feedback: {
              en: 'Locks in factory utilization through Year 2 and deepens institutional trust with Europe’s anchor buyer, maintaining positive contribution margin despite lower pricing.',
              tr: '2. Yıl boyunca fabrika kapasite kullanımını güvenceye alır ve Avrupa’daki ana alıcıyla kurumsal güveni pekiştirir; fiyat düşse de pozitif katkı payı sürdürülür.',
            },
            balanceSheetNote: {
              en: 'Compresses Gross Margin %, yet stabilizes 12-month revenue visibility and lowers fixed-cost absorption risk.',
              tr: 'Brüt Kâr Marjını daraltır; ancak 12 aylık ciro görünürlüğünü sabitler ve atıl kapasite kaynaklı sabit gider riskini azaltır.',
            },
            termsUsed: ['economies-of-scale', 'contribution-margin'],
            addFlags: ['german_volume_locked'],
          },
          {
            id: 'q3-b',
            label: 'B',
            title: {
              en: 'Hold firm on pricing to defend unit margins',
              tr: 'İndirimi reddet ve birim marjı korumak için fiyatta ısrar et',
            },
            description: {
              en: 'Refuse any price cut to defend unit [[contribution-margin|Contribution Margin]], betting the client will not risk longer Asia shipping lead times.',
              tr: 'Müşterinin Asya tedarik gecikmelerini göze alamayacağını varsayarak birim [[contribution-margin|Katkı Payını]] korumak için indirimi tamamen reddet.',
            },
            effects: {
              liquidity: -15,
              profitability: 5,
              marketTrust: -10,
              risk: 20,
            },
            macroEffects: {
              orderBacklogMonths: -1.6,
            },
            feedback: {
              en: 'Protects headline unit margins on remaining smaller orders, but the German retailer shifts its flagship seasonal collection to Vietnam—creating idle factory lines.',
              tr: 'Kalan küçük siparişlerde birim marjı korur ancak Alman perakendeci ana sezon koleksiyonunu Vietnam’a kaydırır; fabrikada atıl kapasite oluşur.',
            },
            balanceSheetNote: {
              en: 'High Price Elasticity punishes rigid pricing; shrinking backlog weakens operating cash flow heading into Year 2.',
              tr: 'Yüksek Fiyat Esnekliği katı fiyatlamayı cezalandırır; daralan sipariş defteri 2. Yıl öncesi faaliyet nakit akışını zayıflatır.',
            },
            termsUsed: ['price-elasticity', 'contribution-margin'],
            addFlags: ['lost_german_client'],
          },
          {
            id: 'q3-c',
            label: 'C',
            title: {
              en: 'Offer 3% off ONLY if payment terms shorten to 15 days',
              tr: 'Ödeme vadesini 15 güne çekmeleri şartıyla %3 indirim öner',
            },
            description: {
              en: 'Trade a smaller 3% discount for 15-day settlement—structuring a win-win that defends [[contribution-margin|Contribution Margin]] while accelerating cash.',
              tr: 'Daha sınırlı %3 indirim karşılığında 15 gün içinde ödeme şartı getir; hem [[contribution-margin|Katkı Payını]] koruyan hem de nakit döngüsünü hızlandıran anlaşma kur.',
            },
            effects: {
              liquidity: 20,
              profitability: -5,
              marketTrust: 10,
              risk: -10,
            },
            macroEffects: {
              orderBacklogMonths: 0.6,
              debtToEquity: -0.05,
            },
            feedback: {
              en: 'Classic CFO trade-off: giving up 3% in price to cut Days Sales Outstanding from 60 to 15 days frees massive working capital and cuts financing costs.',
              tr: 'Klasik bir CFO hamlesi: Fiyattan %3 fedakârlık ederek Alacak Tahsil Süresini (DSO) 60 günden 15 güne indirmek güçlü işletme sermayesi serbest bırakır.',
            },
            balanceSheetNote: {
              en: 'Dramatically reduces Accounts Receivable and FX settlement window, easily outperforming the 3% nominal discount.',
              tr: 'Ticari Alacaklar bakiyesini ve kur riski penceresini sert biçimde küçültür; yaratılan finansman tasarrufu %3’lük iskontoyu fazlasıyla telafi eder.',
            },
            termsUsed: ['contribution-margin', 'working-capital'],
            addFlags: ['fast_cash_cycle'],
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
      en: 'Central Bank 500 bps Hike & Year-1 Audit',
      tr: 'Merkez Bankası 500 bp Artışı ve 1. Yıl Denetimi',
    },
    macroBaseline: {
      usdTry: 42.8,
      policyRate: 50.0,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'y1-q4-rate-hike-audit',
        title: {
          en: 'Central Bank 500 bps Hike & Year-1 Board Audit',
          tr: '500 Baz Puanlık Faiz Artışı ve Yıl Sonu Denetimi',
        },
        situation: {
          en: 'To anchor inflation, the Central Bank executes aggressive [[monetary-tightening|Monetary Tightening]] with a surprise 500 bps policy rate hike to 50%. Commercial credit lines freeze across banks, pushing [[cost-of-capital|Cost of Capital]] to multi-year highs as auditors review your [[solvency|Solvency]] and [[leverage|Leverage]] for Year 2 planning.',
          tr: 'Enflasyonu dizginlemek için Merkez Bankası sürpriz 500 baz puanlık artışla politika faizini %50’ye çıkararak sert bir [[monetary-tightening|Parasal Sıkılaştırma]] adımı atıyor. Bankalarda ticari kredi limitleri donup [[cost-of-capital|Sermaye Maliyeti]] zirveye tırmanırken denetçiler 2. Yıl öncesi [[solvency|Ödeme Gücünüzü]] ve [[leverage|Finansal Kaldıracınızı]] inceliyor.',
        },
        marketSignal: {
          en: 'Policy Rate +500 bps (50.0%) · Credit Lines Frozen · Year-1 Audit',
          tr: 'Politika Faizi +500 bp (%50,0) · Kredi Limitleri Dondu · 1. Yıl Denetimi',
        },
        keyTerms: ['monetary-tightening', 'cost-of-capital', 'leverage', 'solvency'],
        flagConsequences: [
          {
            id: 'q4-consequence-try-loan',
            requiredFlag: 'took_try_loan',
            title: {
              en: 'Pathway Fallout: Floating TRY Loan Repricing Shock',
              tr: 'Geçmiş Karar Etkisi: Değişken Faizli TRY Kredi Yeniden Fiyatlaması',
            },
            description: {
              en: 'Because you drew a floating-rate TRY commercial loan in Q2, the 500 bps rate hike immediately reprices your quarterly debt service—draining cash flow and crushing net profitability.',
              tr: 'Q2’de değişken faizli TRY ticari kredi kullandığınız için 500 baz puanlık faiz artışı kredi taksitlerinizi anında yukarı fiyatladı; nakit akışı ve net kârlılık sert darbe aldı.',
            },
            effects: {
              liquidity: -15,
              profitability: -10,
              marketTrust: 0,
              risk: 0,
            },
            macroEffects: {
              debtToEquity: 0.12,
            },
          },
        ],
        choices: [
          {
            id: 'q4-a',
            label: 'A',
            title: {
              en: 'Freeze CapEx & aggressively deleverage for Year 2',
              tr: 'Yatırımları (CapEx) dondur ve 2. Yıl için agresif borç azaltımına geç',
            },
            description: {
              en: 'Halt non-essential [[capex|CapEx]], prioritize [[free-cash-flow|Free Cash Flow]], and pay down [[leverage|Leverage]] until policy rates normalize.',
              tr: 'Zorunlu olmayan [[capex|Yatırım Harcamalarını]] durdur, [[free-cash-flow|Serbest Nakit Akışını]] önceliklendir ve faizler normalleşene kadar [[leverage|Finansal Kaldıracı]] düşür.',
            },
            effects: {
              liquidity: 10,
              profitability: -5,
              marketTrust: 15,
              risk: -20,
            },
            macroEffects: {
              debtToEquity: -0.22,
              orderBacklogMonths: -0.2,
            },
            feedback: {
              en: 'Fortifies the balance sheet through the credit freeze and wins full endorsement from auditors and banks, positioning you safely as a conservative Year 2 operator.',
              tr: 'Kredi daralmasına karşı bilançoyu zırh gibi güçlendirir, denetçi ve bankaların tam desteğini alır ve şirketi 2. Yıla sağlam bir muhafazakâr pozisyonla taşır.',
            },
            balanceSheetNote: {
              en: 'Deleveraging cuts Debt/EBITDA and preserves cash buffers while distressed competitors struggle with refinancing.',
              tr: 'Borç azaltımı Borç/FAVÖK oranını iyileştirir ve rakipler borç yenilemede zorlanırken nakit tamponunu korur.',
            },
            termsUsed: ['capex', 'free-cash-flow', 'leverage'],
            addFlags: ['conservative_y2'],
          },
          {
            id: 'q4-b',
            label: 'B',
            title: {
              en: 'Pivot aggressively to North American USD buyers',
              tr: 'Kuzey Amerikalı USD alıcılarına agresif ihracat açılımı yap',
            },
            description: {
              en: 'Deploy remaining liquidity to fund US showroom, compliance, and sales expansion—building natural USD revenue to offset cotton import [[fx-exposure|FX Exposure]].',
              tr: 'Pamuk ithalatındaki [[fx-exposure|Kur Riskini]] doğal yoldan dengeleyecek USD gelir oluşturmak için kalan nakitle ABD pazarına agresif satış açılımı yap.',
            },
            effects: {
              liquidity: -20,
              profitability: 15,
              marketTrust: 5,
              risk: 20,
            },
            macroEffects: {
              debtToEquity: 0.18,
              orderBacklogMonths: 1.5,
            },
            feedback: {
              en: 'High-beta expansion: landing North American accounts expands EBITDA potential and creates a natural USD hedge, but upfront market-entry outlays test your cash runway.',
              tr: 'Yüksek riskli açılım: Kuzey Amerika müşterileri FAVÖK potansiyelini büyütür ve doğal USD koruması sağlar; ancak peşin pazar giriş maliyetleri nakit ömrünüzü zorlar.',
            },
            balanceSheetNote: {
              en: 'Raises upfront cash burn at peak WACC in exchange for geographic diversification and higher multi-year growth upside.',
              tr: 'Sermaye maliyetinin zirvede olduğu bir dönemde nakit çıkışını artırır; karşılığında coğrafi çeşitlendirme ve uzun vadeli büyüme potansiyeli sunar.',
            },
            termsUsed: ['fx-exposure', 'ebitda'],
            addFlags: ['us_expansion_y2'],
          },
          {
            id: 'q4-c',
            label: 'C',
            title: {
              en: 'Negotiate supplier equity / joint-venture restructuring',
              tr: 'Tedarikçilerle sermaye ortaklığı / ortak girişim (JV) yapılandırması kur',
            },
            description: {
              en: 'Convert key domestic yarn suppliers into strategic JV partners—trading a minority profit share for guaranteed raw-material credit and lower [[leverage|Leverage]].',
              tr: 'Kritik yurt içi iplik tedarikçilerini stratejik ortak girişim (JV) ortağı yap; azınlık kâr payı karşılığında garantili hammadde kredisi ve daha düşük [[leverage|Finansal Kaldıraç]] sağla.',
            },
            effects: {
              liquidity: 15,
              profitability: -5,
              marketTrust: 10,
              risk: -10,
            },
            macroEffects: {
              debtToEquity: -0.15,
              orderBacklogMonths: 0.4,
            },
            feedback: {
              en: 'Creative balance-sheet engineering: vertically aligning suppliers eases working capital strain without bank debt, though sharing governance adds complexity for Year 2.',
              tr: 'Yaratıcı bilanço mühendisliği: Tedarikçileri dikey olarak hizalamak banka kredisi olmadan işletme sermayesini rahatlatır; ancak 2. Yıl için yönetişim karmaşıklığı ekler.',
            },
            balanceSheetNote: {
              en: 'Substitutes expensive bank debt with strategic equity/trade alignment—improving Solvency and lowering interest burden.',
              tr: 'Pahalı banka borcunu stratejik sermaye ve ticari ortaklıkla ikame ederek Ödeme Gücünü (Solvency) iyileştirir ve faiz yükünü azaltır.',
            },
            termsUsed: ['leverage', 'solvency'],
            addFlags: ['jv_restructure_y2'],
          },
        ],
      },
    ],
  },
];

// ============================================================================
// YEAR 2 (Q5 – Q8): RESTRUCTURING, EXPANSION & MARKET FRICTION
// ============================================================================
const SCENARIO_1_YEAR_2_QUARTERS: QuarterDefinition[] = [
  {
    quarterNumber: 5,
    year: 2,
    quarterOfYear: 1,
    label: 'Y2 • Q5',
    theme: {
      en: 'Strategic Pivot Execution (Year 2 Opening)',
      tr: 'Stratejik Dönüşüm Uygulaması (2. Yıl Açılışı)',
    },
    macroBaseline: {
      usdTry: 44.1,
      policyRate: 50.0,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'y2-q5-conservative-idle-capacity',
        requiredFlag: 'conservative_y2',
        title: {
          en: 'Idle Capacity Dilemma',
          tr: 'Atıl Kapasite İkilemi',
        },
        situation: {
          en: 'Your conservative Year-1 CapEx freeze preserved cash, but factory [[capacity-utilization|Capacity Utilization]] has fallen to 62%. Weak [[fixed-cost-absorption|Fixed Cost Absorption]] is driving overhead per garment sharply upward, prompting your operations director to propose [[subcontracting|Subcontracting]] or restructuring.',
          tr: '1. Yılda yatırımları dondurmanız nakdi korudu ancak fabrikanın [[capacity-utilization|Kapasite Kullanım Oranı]] %62’ye geriledi. Zayıf [[fixed-cost-absorption|Sabit Maliyet Emilimi]] ürün başına genel gideri hızla yukarı çekerken operasyon direktörünüz [[subcontracting|Fason Üretim]] veya yeniden yapılanma öneriyor.',
        },
        marketSignal: {
          en: 'PATHWAY [conservative_y2]: Utilization 62% · Unit Overhead +19%',
          tr: 'ROTA [conservative_y2]: Kapasite Kullanımı %62 · Birim Sabit Gider +%19',
        },
        keyTerms: ['capacity-utilization', 'fixed-cost-absorption', 'subcontracting'],
        choices: [
          {
            id: 'q5-cons-a',
            label: 'A',
            title: {
              en: 'Lease idle production lines to local competitors',
              tr: 'Atıl üretim hatlarını yerel rakiplere fason olarak kirala',
            },
            description: {
              en: 'Generate immediate [[subcontracting|Subcontracting]] revenue to restore [[fixed-cost-absorption|Fixed Cost Absorption]] without laying off trained workers.',
              tr: 'Eğitimli işgücünü kaybetmeden [[fixed-cost-absorption|Sabit Maliyet Emilimini]] toparlamak için [[subcontracting|Fason Üretim]] geliri yarat.',
            },
            effects: {
              liquidity: 10,
              profitability: 10,
              marketTrust: -5,
              risk: 5,
            },
            macroEffects: {
              orderBacklogMonths: 0.4,
            },
            feedback: {
              en: 'Immediately improves utilization and cash generation, though hosting rival orders inside your plant carries minor brand-positioning and quality-control friction.',
              tr: 'Kapasite kullanımını ve nakit akışını hızla iyileştirir; ancak tesiste rakip siparişlerini üretmek hafif marka konumlama ve kalite kontrol riski taşır.',
            },
            balanceSheetNote: {
              en: 'Converts idle fixed depreciation into positive operating cash inflow, lowering break-even utilization.',
              tr: 'Atıl sabit amortismanı pozitif faaliyet nakit girişine çevirerek başabaş kapasite eşiğini düşürür.',
            },
            termsUsed: ['subcontracting', 'fixed-cost-absorption'],
          },
          {
            id: 'q5-cons-b',
            label: 'B',
            title: {
              en: 'Downsize workforce with statutory severance payouts',
              tr: 'Kıdem tazminatlarını ödeyerek işgücünü küçült',
            },
            description: {
              en: 'Right-size payroll to match 62% [[capacity-utilization|Capacity Utilization]], absorbing a one-time severance cash outflow to lift structural margins.',
              tr: 'Maaş giderini %62’lik [[capacity-utilization|Kapasite Kullanım Oranına]] uyarlamak için tek seferlik kıdem tazminatı çıkışıyla kadroyu daralt.',
            },
            effects: {
              liquidity: -15,
              profitability: 15,
              marketTrust: -10,
              risk: 10,
            },
            macroEffects: {
              orderBacklogMonths: -0.3,
            },
            feedback: {
              en: 'Permanently trims fixed wage overhead and boosts unit margins, but heavy upfront severance drains cash and weakens local employer reputation.',
              tr: 'Sabit ücret yükünü kalıcı olarak azaltıp birim marjı büyütür; ancak peşin kıdem tazminatı çıkışı nakdi daraltır ve kurumsal itibarı zedeler.',
            },
            balanceSheetNote: {
              en: 'Trades immediate cash outflow (severance liability settlement) for structurally lower SG&A and factory payroll.',
              tr: 'Kıdem tazminatı ödemesiyle peşin nakit çıkışı karşılığında kalıcı olarak daha düşük faaliyet gideri sağlar.',
            },
            termsUsed: ['capacity-utilization'],
          },
          {
            id: 'q5-cons-c',
            label: 'C',
            title: {
              en: 'Maintain full capacity & staff for agile spot orders',
              tr: 'Hızlı spot siparişler için tam kapasite ve kadroyu koru',
            },
            description: {
              en: 'Keep lines ready for short-notice European re-orders, accepting temporary under-absorbed overhead to preserve workforce readiness.',
              tr: 'Avrupa’dan gelebilecek acil yenileme siparişlerine hazır olmak için geçici atıl maliyet yükünü göze alarak kadroyu koru.',
            },
            effects: {
              liquidity: -5,
              profitability: -10,
              marketTrust: 5,
              risk: 0,
            },
            feedback: {
              en: 'Preserves skilled craftspeople and signals operational stability to European buyers, but carrying under-utilized overhead weighs on Q5 earnings.',
              tr: 'Nitelikli çalışanları korur ve Avrupalı alıcılara istikrar sinyali verir; ancak atıl sabit gider yükü Q5 kârlılığını baskılar.',
            },
            balanceSheetNote: {
              en: 'Unabsorbed fixed factory overhead reduces Gross Margin until order backlog recovers.',
              tr: 'Emilemeyen sabit fabrika giderleri, sipariş defteri toparlanana dek Brüt Kâr Marjını aşağı çeker.',
            },
            termsUsed: ['fixed-cost-absorption'],
          },
        ],
      },
      {
        id: 'y2-q5-us-expansion-customs',
        requiredFlag: 'us_expansion_y2',
        title: {
          en: 'US Customs & Compliance Hurdle',
          tr: 'ABD Gümrük ve Uyumluluk Engeli',
        },
        situation: {
          en: 'Your North American expansion is landing initial orders, but US customs enforces strict cotton-origin [[tariff-classification|Tariff Classification]] audits and 90-day ocean freight stretches your [[cash-conversion-cycle|Cash Conversion Cycle]]. You must structure trade finance—such as a bank [[letter-of-credit|Letter of Credit]]—before shipping.',
          tr: 'Kuzey Amerika açılımınız ilk siparişleri getiriyor ancak ABD gümrüğü sıkı pamuk menşei ve [[tariff-classification|Gümrük Tarife Sınıflandırması]] denetimi uyguluyor; 90 günlük deniz taşımacılığı ise [[cash-conversion-cycle|Nakit Dönüşüm Sürenizi]] uzatıyor. Sevkiyat öncesi [[letter-of-credit|Akreditif]] dahil dış ticaret finansmanını kurmalısınız.',
        },
        marketSignal: {
          en: 'PATHWAY [us_expansion_y2]: Ocean Transit 90D · US Customs Traceability Audit',
          tr: 'ROTA [us_expansion_y2]: Deniz Yolu 90 Gün · ABD Gümrük Menşe Denetimi',
        },
        keyTerms: ['cash-conversion-cycle', 'letter-of-credit', 'tariff-classification'],
        choices: [
          {
            id: 'q5-us-a',
            label: 'A',
            title: {
              en: 'Finance inventory in transit via bank Letter of Credit',
              tr: 'Yoldaki stoğu banka Akreditifi (L/C) ile finanse et',
            },
            description: {
              en: 'Use an irrevocable [[letter-of-credit|Letter of Credit]] and customs broker verification to de-risk your extended [[cash-conversion-cycle|Cash Conversion Cycle]].',
              tr: 'Uzayan [[cash-conversion-cycle|Nakit Dönüşüm Süresindeki]] tahsilat riskini gidermek için gayrikabili rücu [[letter-of-credit|Akreditif]] ve gümrük denetimi kullan.',
            },
            effects: {
              liquidity: -10,
              profitability: -5,
              marketTrust: 15,
              risk: -10,
            },
            macroEffects: {
              orderBacklogMonths: 0.6,
            },
            feedback: {
              en: 'Institutional-grade export finance: bank L/C fees trim immediate cash slightly, but eliminate US buyer default risk and establish rock-solid credibility.',
              tr: 'Kurumsal düzeyde dış ticaret finansmanı: Akreditif komisyonları kısa vadede nakdi hafifçe azaltsa da ABD alıcı tahsilat riskini sıfırlar ve yüksek güven inşa eder.',
            },
            balanceSheetNote: {
              en: 'Secures long-transit foreign receivables with Tier-1 bank guarantees, cutting export credit risk.',
              tr: 'Uzun transit süreli döviz alacaklarını birinci sınıf banka garantisiyle güvenceye alır ve ihracat kredi riskini düşürür.',
            },
            termsUsed: ['letter-of-credit', 'cash-conversion-cycle'],
          },
          {
            id: 'q5-us-b',
            label: 'B',
            title: {
              en: 'Demand 40% upfront cash deposit from new US buyers',
              tr: 'Yeni ABD alıcılarından %40 peşin depozito talep et',
            },
            description: {
              en: 'Protect liquidity by requiring 40% advance payment before cutting fabric, shifting transit working capital onto American buyers.',
              tr: 'Kumaş kesimi öncesi %40 peşin ödeme şartı koyarak transit dönemindeki işletme sermayesi yükünü Amerikalı alıcılara devret.',
            },
            effects: {
              liquidity: 15,
              profitability: 0,
              marketTrust: -15,
              risk: -5,
            },
            macroEffects: {
              orderBacklogMonths: -0.5,
            },
            feedback: {
              en: 'Provides immediate cash protection on confirmed deals, but rigid advance-payment terms alienate major US department-store buyers.',
              tr: 'Onaylanan siparişlerde anında nakit koruması sağlar; ancak katı peşin ödeme şartı büyük ABD mağaza zincirlerini soğutur.',
            },
            balanceSheetNote: {
              en: 'Customer Advances (Unearned Revenue) improve short-term cash while constraining top-line US penetration.',
              tr: 'Alınan Sipariş Avansları kısa vadeli nakdi güçlendirir ancak ABD pazarındaki ciro büyümesini sınırlar.',
            },
            termsUsed: ['cash-conversion-cycle'],
          },
          {
            id: 'q5-us-c',
            label: 'C',
            title: {
              en: 'Ship initial collections via expensive air freight',
              tr: 'İlk koleksiyonları pahalı hava kargo ile hızlı sevk et',
            },
            description: {
              en: 'Bypass 90-day ocean congestion and clear [[tariff-classification|Tariff Classification]] fast via express air cargo to impress US retail merchandisers.',
              tr: '90 günlük deniz yolunu atlayıp ABD perakende ekiplerini etkilemek ve [[tariff-classification|Gümrük Tarife]] sürecini hızlandırmak için hava kargo kullan.',
            },
            effects: {
              liquidity: -20,
              profitability: -10,
              marketTrust: 10,
              risk: 0,
            },
            macroEffects: {
              orderBacklogMonths: 0.4,
            },
            feedback: {
              en: 'Wins early shelf-space applause from American merchandisers, though steep air-freight rates heavily eat into both cash and gross margin.',
              tr: 'Amerikalı satın alma ekiplerinden hızlı teslimat övgüsü alır; ancak yüksek hava kargo maliyetleri hem nakdi hem brüt marjı ciddi biçimde aşındırır.',
            },
            balanceSheetNote: {
              en: 'Elevated Logistics Expense compresses Gross Margin and accelerates cash burn during market entry.',
              tr: 'Yükselen lojistik giderleri Brüt Kâr Marjını daraltır ve pazara giriş aşamasında nakit çıkışını hızlandırır.',
            },
            termsUsed: ['tariff-classification'],
          },
        ],
      },
      {
        id: 'y2-q5-jv-governance-clash',
        requiredFlag: 'jv_restructure_y2',
        title: {
          en: 'Joint-Venture Governance Clash',
          tr: 'Ortak Girişim (JV) Kurumsal Yönetim Çatışması',
        },
        situation: {
          en: 'Following your Q4 restructuring, your domestic cotton supplier now holds a 20% stake—creating [[equity-dilution|Equity Dilution]]—and demands board veto rights over export and yarn pricing. Without clear [[corporate-governance|Corporate Governance]] and arm’s-length [[transfer-pricing|Transfer Pricing]], banks warn of insider-control risk.',
          tr: 'Q4 yapılandırması sonrası yurt içi iplik tedarikçiniz %20 ortaklık payına ulaştı ([[equity-dilution|Hisse Sulandırılması]]) ve fiyatlama kararlarında yönetim kurulu veto hakkı talep ediyor. Net [[corporate-governance|Kurumsal Yönetim]] ve piyasa uyumlu [[transfer-pricing|Transfer Fiyatlaması]] kurulmazsa bankalar içeriden kontrol riski konusunda uyarıyor.',
        },
        marketSignal: {
          en: 'PATHWAY [jv_restructure_y2]: 20% Supplier Equity · Board Veto Dispute',
          tr: 'ROTA [jv_restructure_y2]: %20 Tedarikçi Payı · Yönetim Kurulu Veto Krizi',
        },
        keyTerms: ['equity-dilution', 'corporate-governance', 'transfer-pricing'],
        choices: [
          {
            id: 'q5-jv-a',
            label: 'A',
            title: {
              en: 'Grant veto rights for below-market raw material lock-in',
              tr: 'Piyasa altı hammadde fiyat sabitlemesi karşılığında veto hakkı ver',
            },
            description: {
              en: 'Trade pricing veto power for discounted yarn supply—boosting margins while raising [[transfer-pricing|Transfer Pricing]] and governance exposure.',
              tr: 'İskontolu iplik tedariki karşılığında fiyatlama vetosu ver; kârlılığı artır ancak [[transfer-pricing|Transfer Fiyatlaması]] ve yönetişim riskini göze al.',
            },
            effects: {
              liquidity: 5,
              profitability: 15,
              marketTrust: -10,
              risk: 10,
            },
            feedback: {
              en: 'Locks in ultra-competitive yarn input costs that lift operating profit, but giving a supplier board veto spooks institutional lenders and raises tax-audit red flags.',
              tr: 'Rekabetçi iplik maliyetiyle faaliyet kârını sıçratır; ancak tedarikçiye veto hakkı vermek kurumsal bankaları tedirgin eder ve vergi denetimi riskini artırır.',
            },
            balanceSheetNote: {
              en: 'Lower COGS expands EBITDA, while related-party governance concentration increases compliance risk.',
              tr: 'Düşen Satışların Maliyeti FAVÖK’ü büyütür; buna karşılık ilişkili taraf yoğunlaşması uyum riskini yükseltir.',
            },
            termsUsed: ['transfer-pricing', 'corporate-governance'],
          },
          {
            id: 'q5-jv-b',
            label: 'B',
            title: {
              en: 'Buy back partial control using a convertible note',
              tr: 'Hisseye dönüştürülebilir tahvil/senet ile kısmi kontrolü geri al',
            },
            description: {
              en: 'Reverse part of the [[equity-dilution|Equity Dilution]] by repurchasing voting shares via a structured convertible instrument.',
              tr: '[[equity-dilution|Hisse Sulandırılmasının]] bir kısmını geri çevirmek için yapılandırılmış dönüştürülebilir borçlanma aracıyla oy hakkını geri satın al.',
            },
            effects: {
              liquidity: -15,
              profitability: 0,
              marketTrust: 10,
              risk: 15,
            },
            macroEffects: {
              debtToEquity: 0.16,
            },
            feedback: {
              en: 'Restores clear board leadership and reassures external investors, but adding convertible debt drains cash and increases balance-sheet leverage.',
              tr: 'Net yönetim kontrolünü geri kazandırır ve dış yatırımcıları rahatlatır; ancak dönüştürülebilir borçlanma nakdi azaltır ve kaldıracı artırır.',
            },
            balanceSheetNote: {
              en: 'Substitutes minority equity with hybrid debt—improving governance clarity while raising Debt-to-Equity.',
              tr: 'Azınlık özsermayesini hibrit borçla ikame ederek yönetişim netliği sağlar ancak Borç/Özsermaye oranını yükseltir.',
            },
            termsUsed: ['equity-dilution'],
          },
          {
            id: 'q5-jv-c',
            label: 'C',
            title: {
              en: 'Establish an independent arm’s-length pricing committee',
              tr: 'Bağımsız ve piyasa emsalli bir fiyatlama komitesi kur',
            },
            description: {
              en: 'Institute formal [[corporate-governance|Corporate Governance]] rules indexing yarn prices to transparent market benchmarks under strict [[transfer-pricing|Transfer Pricing]] oversight.',
              tr: 'İplik fiyatlarını şeffaf piyasa endekslerine bağlayan [[transfer-pricing|Transfer Fiyatlaması]] kurallarıyla güçlü bir [[corporate-governance|Kurumsal Yönetim]] komitesi oluştur.',
            },
            effects: {
              liquidity: 0,
              profitability: 5,
              marketTrust: 10,
              risk: -5,
            },
            feedback: {
              en: 'A model governance solution: benchmark-indexed pricing ends board friction, protects tax compliance, and preserves supplier alignment with zero cash drain.',
              tr: 'Örnek bir kurumsal yönetim çözümü: Endekse dayalı fiyatlama kurul gerilimini bitirir, vergi uyumunu korur ve nakit harcamadan ortaklığı sağlıklı zemine oturtur.',
            },
            balanceSheetNote: {
              en: 'Clean arm’s-length related-party governance reduces legal contingencies and supports future valuation multiples.',
              tr: 'Emsallere uygun ilişkili taraf yönetişimi hukuki riskleri düşürür ve gelecekteki şirket değerleme çarpanlarını destekler.',
            },
            termsUsed: ['corporate-governance', 'transfer-pricing'],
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
      en: 'European Carbon Border Tax (CBAM) Shock',
      tr: 'Avrupa Sınırda Karbon Vergisi (SKDM / CBAM) Şoku',
    },
    macroBaseline: {
      usdTry: 45.4,
      policyRate: 47.5,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'y2-q6-cbam-shock',
        title: {
          en: 'European Carbon Border Tax (CBAM) Enforcement',
          tr: 'Avrupa Sınırda Karbon Düzenlemesi (CBAM) Yürürlükte',
        },
        situation: {
          en: 'EU customs regulators tighten [[cbam|Carbon Border Adjustment (CBAM)]] enforcement across textile imports, requiring verified [[scope-3-emissions|Scope 3 Emissions]] tracking. Uncertified garments face a 9% border tariff unless you commit to [[green-capex|Green CapEx]] upgrades immediately.',
          tr: 'AB gümrük otoriteleri tekstil ithalatında [[cbam|Sınırda Karbon Düzenlemesi (CBAM)]] uygulamasını sıkılaştırarak doğrulanmış [[scope-3-emissions|Kapsam 3 Emisyon]] raporlamasını zorunlu kılıyor. Hemen [[green-capex|Yeşil Yatırım]] sertifikasyonuna geçmeyen sevkiyatlara %9 sınır vergisi uygulanacak.',
        },
        marketSignal: {
          en: 'EU POLICY: CBAM Tariff 9% on Uncertified Apparel · Scope 3 Mandatory',
          tr: 'AB MEVZUATI: Sertifikasız Ürüne %9 SKDM Vergisi · Kapsam 3 Zorunlu',
        },
        keyTerms: ['cbam', 'scope-3-emissions', 'green-capex'],
        flagConsequences: [
          {
            id: 'q6-consequence-german-locked',
            requiredFlag: 'german_volume_locked',
            tone: 'positive',
            title: {
              en: 'Pathway Advantage: German Anchor Client Co-Funds Carbon Audit',
              tr: 'Geçmiş Karar Avantajı: Alman Ana Müşteri Karbon Denetimine Destek Verdi',
            },
            description: {
              en: 'Because you locked the 12-month German retail contract in Y1 Q3, your anchor buyer co-funds technical Scope 3 audit preparation to keep you on their Tier-1 EU vendor list.',
              tr: 'Y1 Q3’te 12 aylık Alman perakende sözleşmesini kilitlediğiniz için ana alıcınız, sizi birinci sınıf tedarikçi listesinde tutmak adına Kapsam 3 denetim hazırlığına ortak finansman sağladı.',
            },
            effects: {
              liquidity: 5,
              profitability: 0,
              marketTrust: 5,
              risk: 0,
            },
          },
          {
            id: 'q6-consequence-lost-german',
            requiredFlag: 'lost_german_client',
            tone: 'warning',
            title: {
              en: 'Pathway Fallout: Smaller EU Footprint Weakens Green Bargaining Power',
              tr: 'Geçmiş Karar Etkisi: Daralan AB Payı Yeşil Destek İmkanını Azalttı',
            },
            description: {
              en: 'Having lost your flagship German client in Y1 Q3, you must shoulder EU CBAM compliance verification entirely solo without buyer co-funding.',
              tr: 'Y1 Q3’te en büyük Alman müşterinizi kaybettiğiniz için AB SKDM uyum ve doğrulama süreçlerini alıcı desteği olmadan tek başınıza üstlenmek zorundasınız.',
            },
            effects: {
              liquidity: 0,
              profitability: -5,
              marketTrust: 0,
              risk: 5,
            },
          },
        ],
        choices: [
          {
            id: 'q6-a',
            label: 'A',
            title: {
              en: 'Invest in rooftop solar & water-recycling certification',
              tr: 'Çatı GES ve su geri kazanım sertifikasyonuna yatırım yap',
            },
            description: {
              en: 'Deploy [[green-capex|Green CapEx]] to achieve full [[cbam|CBAM]] and [[scope-3-emissions|Scope 3 Emissions]] certification, cutting utility bills and unlocking green grants.',
              tr: 'Tam [[cbam|SKDM/CBAM]] ve [[scope-3-emissions|Kapsam 3]] sertifikasyonu kazanmak, enerji faturasını düşürmek ve yeşil teşvikleri açmak için [[green-capex|Yeşil Yatırım]] yap.',
            },
            effects: {
              liquidity: -20,
              profitability: 5,
              marketTrust: 20,
              risk: -15,
            },
            macroEffects: {
              orderBacklogMonths: 0.8,
            },
            feedback: {
              en: 'Heavy upfront cash investment, but full green certification exempts you from the 9% EU border tax, slashes power costs, and makes you eligible for non-dilutive export subsidies.',
              tr: 'Başlangıçta yüksek nakit çıkışı gerektirir; ancak tam yeşil sertifikasyon %9 AB sınır vergisinden muafiyet sağlar, enerji maliyetini düşürür ve yeşil ihracat hibelerinin kapısını açar.',
            },
            balanceSheetNote: {
              en: 'Converts cash into high-ROI green PP&E while structurally de-risking European market access.',
              tr: 'Nakdi yüksek getirili yeşil maddi duran varlıklara dönüştürür ve Avrupa pazarına erişimi yapısal olarak güvenceye alır.',
            },
            termsUsed: ['green-capex', 'cbam', 'scope-3-emissions'],
            addFlags: ['green_certified'],
          },
          {
            id: 'q6-b',
            label: 'B',
            title: {
              en: 'Absorb the 9% EU border tariff temporarily',
              tr: '%9’luk AB sınır vergisini geçici olarak üstlen',
            },
            description: {
              en: 'Avoid large CapEx outflows right now and pay the 9% [[cbam|CBAM]] levy out of operating margin while evaluating cheaper compliance options.',
              tr: 'Büyük yatırım çıkışından kaçın ve daha ucuz uyum yolları ararken %9 [[cbam|SKDM]] vergisini faaliyet kâr marjından karşıla.',
            },
            effects: {
              liquidity: -10,
              profitability: -15,
              marketTrust: -5,
              risk: 10,
            },
            feedback: {
              en: 'Buys short-term time without construction risk, but absorbing a 9% tariff directly erodes export unit economics and signals strategic hesitation.',
              tr: 'Kısa vadede zaman kazandırır ancak %9’luk vergiyi doğrudan üstlenmek ihracat kârlılığını ciddi şekilde törpüler ve stratejik gecikme sinyali verir.',
            },
            balanceSheetNote: {
              en: 'Direct border-tax leakage depresses Operating Margin and Free Cash Flow quarter after quarter.',
              tr: 'Doğrudan sınır vergisi maliyeti çeyrekler boyu Faaliyet Kâr Marjını ve Serbest Nakit Akışını baskılar.',
            },
            termsUsed: ['cbam'],
          },
          {
            id: 'q6-c',
            label: 'C',
            title: {
              en: 'Divert non-compliant inventory to domestic & MENA markets',
              tr: 'Sertifikasız ürünleri yurt içi ve MENA pazarlarına yönlendir',
            },
            description: {
              en: 'Redirect shipments away from strict EU border rules toward regional Middle East and domestic wholesalers for faster cash turnover.',
              tr: 'Sıkı AB sınır kurallarından kaçınarak sevkiyatları daha hızlı nakit dönüşü sağlayan yurt içi ve MENA toptancılarına kaydır.',
            },
            effects: {
              liquidity: 10,
              profitability: -5,
              marketTrust: -5,
              risk: 5,
            },
            macroEffects: {
              orderBacklogMonths: -0.3,
            },
            feedback: {
              en: 'Protects near-term liquidity without green CapEx, though shifting down-market trims EUR pricing power and weakens European brand positioning.',
              tr: 'Yeşil yatırım yapmadan kısa vadeli likiditeyi korur; ancak daha düşük segment pazarlara kaymak EUR fiyatlama gücünü ve Avrupa konumunu zayıflatır.',
            },
            balanceSheetNote: {
              en: 'Preserves working capital in Q6 while increasing exposure to softer-currency regional receivables.',
              tr: 'Q6’da işletme sermayesini korur ancak daha zayıf para birimlerine dayalı bölgesel alacak payını artırır.',
            },
            termsUsed: ['cbam'],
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
      en: 'Competitor Insolvency & M&A Opportunity',
      tr: 'Rakip İflası ve Şirket Satın Alma (M&A) Fırsatı',
    },
    macroBaseline: {
      usdTry: 46.8,
      policyRate: 45.0,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'y2-q7-competitor-ma',
        title: {
          en: 'Bursa Rival Insolvency & Distressed Auction',
          tr: 'Bursa’daki Rakip Dokuma Tesisinin İflası ve İhale Fırsatı',
        },
        situation: {
          en: 'Two years of tight credit finally push a rival Bursa-based weaving mill into insolvency. Their modern European looms and skilled staff hit the auction block as a [[distressed-asset|Distressed Asset]]—offering rare [[vertical-integration|Vertical Integration]] and procurement [[synergy|Synergy]].',
          tr: 'İki yıldır süren sıkı para politikası Bursa’daki rakip bir dokuma tesisini iflasa sürüklüyor. Modern Avrupa dokuma tezgâhları ve uzman ekibi [[distressed-asset|Zor Durumdaki Varlık]] olarak icradan satışa çıkıyor; bu durum nadir bir [[vertical-integration|Dikey Entegrasyon]] ve satın alma [[synergy|Sinerjisi]] fırsatı sunuyor.',
        },
        marketSignal: {
          en: 'M&A ALERT: Distressed Mill @ 0.55x Replacement Value · Bank Auction',
          tr: 'M&A FIRSATI: İcradan Tesis @ 0,55x İkame Değeri · Banka İhalesi',
        },
        keyTerms: ['distressed-asset', 'vertical-integration', 'synergy'],
        choices: [
          {
            id: 'q7-a',
            label: 'A',
            title: {
              en: 'Acquire rival’s machinery & contracts using leveraged debt',
              tr: 'Kaldıraçlı borçlanmayla rakibin makine parkını ve kontratlarını satın al',
            },
            description: {
              en: 'Buy the [[distressed-asset|Distressed Asset]] to capture upstream [[vertical-integration|Vertical Integration]] and cost [[synergy|Synergy]], significantly expanding scale.',
              tr: 'Ölçeği büyütmek, [[vertical-integration|Dikey Entegrasyon]] ve maliyet [[synergy|Sinerjisi]] yakalamak için [[distressed-asset|İskontolu Varlığı]] kaldıraçlı finansmanla satın al.',
            },
            effects: {
              liquidity: -25,
              profitability: 20,
              marketTrust: 10,
              risk: 25,
            },
            macroEffects: {
              debtToEquity: 0.35,
              orderBacklogMonths: 1.3,
            },
            feedback: {
              en: 'Transformative counter-cyclical consolidation: capturing upstream weaving margins and client contracts lifts EBITDA sharply, though leveraged acquisition debt tests liquidity and risk limits.',
              tr: 'Dönüştürücü bir döngü karşıtı satın alma: Dokuma marjını içeri almak ve müşteri portföyünü eklemek FAVÖK’ü sıçratır; ancak kaldıraçlı borç likidite ve risk sınırlarını zorlar.',
            },
            balanceSheetNote: {
              en: 'Expands Fixed Assets and long-term earnings power while sharply raising Debt-to-Equity and integration risk.',
              tr: 'Maddi Duran Varlıkları ve uzun vadeli kâr gücünü büyütürken Borç/Özsermaye oranını ve entegrasyon riskini belirgin biçimde artırır.',
            },
            termsUsed: ['distressed-asset', 'vertical-integration', 'synergy'],
            addFlags: ['acquired_rival'],
          },
          {
            id: 'q7-b',
            label: 'B',
            title: {
              en: 'Poach their top sales engineers without taking on debt',
              tr: 'Borç üstlenmeden en iyi satış mühendislerini ve uzmanlarını transfer et',
            },
            description: {
              en: 'Avoid distressed asset liabilities and hire the rival’s key commercial and technical talent to win displaced European accounts organically.',
              tr: 'İflas eden tesisin borç ve entegrasyon yüküne girmeden kritik ticari ve teknik ekibini bünyeye katarak açıkta kalan Avrupa siparişlerini organik olarak kazan.',
            },
            effects: {
              liquidity: -5,
              profitability: 10,
              marketTrust: -5,
              risk: 5,
            },
            macroEffects: {
              orderBacklogMonths: 0.6,
            },
            feedback: {
              en: 'Capital-light market-share capture: wins displaced orders at a tiny fraction of M&A cost, though aggressive poaching creates minor local industry friction.',
              tr: 'Sermaye dostu pazar payı kazanımı: Satın alma maliyetinin çok küçük bir kısmıyla yeni siparişler getirir; ancak agresif transfer yerel sektörde hafif tepki çekebilir.',
            },
            balanceSheetNote: {
              en: 'High return on incremental operating spend with zero balance-sheet leverage added.',
              tr: 'Bilançoya hiç finansal kaldıraç eklemeden artan faaliyet gideri üzerinden yüksek getiri üretir.',
            },
            termsUsed: ['synergy'],
          },
          {
            id: 'q7-c',
            label: 'C',
            title: {
              en: 'Pass on the auction to protect balance sheet resilience',
              tr: 'Bilanço dayanıklılığını korumak için ihaleden çekil',
            },
            description: {
              en: 'Stay disciplined while rates remain above 40%—keeping liquidity high and risk low ahead of Year 2 closing.',
              tr: 'Faizler hâlâ %40’ın üzerindeyken disiplini bozma; 2. Yıl kapanışı öncesinde nakdi yüksek ve riski düşük tut.',
            },
            effects: {
              liquidity: 10,
              profitability: 0,
              marketTrust: 5,
              risk: -10,
            },
            macroEffects: {
              debtToEquity: -0.06,
            },
            feedback: {
              en: 'Exemplary capital restraint: banks applaud your refusal to over-lever during peak interest rates, leaving you plenty of dry powder for Year 3.',
              tr: 'Örnek bir sermaye disiplini: Bankalar yüksek faiz ortamında aşırı borçlanmamanızı takdir eder ve 3. Yıla güçlü nakit rezerviyle girersiniz.',
            },
            balanceSheetNote: {
              en: 'Preserves Cash and Solvency ratios, avoiding execution and goodwill impairment risks.',
              tr: 'Nakit ve Ödeme Gücü rasyolarını korur; birleşme uygulama ve şerefiye değer düşüklüğü riskinden kaçınır.',
            },
            termsUsed: ['distressed-asset'],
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
      en: 'Year-2 Tax Audit & Transfer Pricing Review',
      tr: '2. Yıl Vergi İncelemesi ve Transfer Fiyatlaması Denetimi',
    },
    macroBaseline: {
      usdTry: 47.9,
      policyRate: 42.5,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'y2-q8-tax-audit',
        title: {
          en: 'Year-2 Tax Audit & Export VAT Rebate Freeze',
          tr: '2. Yıl Vergi İncelemesi ve İhracat KDV İadesi Blokesi',
        },
        situation: {
          en: 'Revenue inspectors launch a comprehensive [[tax-audit|Tax Audit]] reviewing your FX hedging gains, inflation-adjusted [[deferred-tax-asset|Deferred Tax Asset]] balances, and export invoices—temporarily holding back six months of export [[vat-rebate|VAT Rebate]] receivables.',
          tr: 'Vergi müfettişleri döviz hedging gelirlerinizi, enflasyon düzeltmeli [[deferred-tax-asset|Ertelenmiş Vergi Varlığı]] bakiyelerinizi ve ihracat faturalarınızı kapsayan bir [[tax-audit|Vergi İncelemesi]] başlatıyor; altı aylık [[vat-rebate|İhracat KDV İadesi]] alacağınız geçici olarak bekletiliyor.',
        },
        marketSignal: {
          en: 'AUDIT: 6 Months Export VAT Rebates Held · FX & Inventory Valuation Review',
          tr: 'DENETİM: 6 Aylık İhracat KDV İadesi Bloke · Kur ve Stok İncelemesi',
        },
        keyTerms: ['tax-audit', 'deferred-tax-asset', 'vat-rebate'],
        flagConsequences: [
          {
            id: 'q8-consequence-hedged-fx',
            requiredFlag: 'hedged_fx',
            tone: 'positive',
            title: {
              en: 'Pathway Advantage: Clean Bank Forward Audit Trail',
              tr: 'Geçmiş Karar Avantajı: Temiz Banka Forward Denetim Kayıtları',
            },
            description: {
              en: 'Because you executed documented bank Forward Contracts in Y1 Q1, your FX hedging documentation passes tax inspection cleanly—reducing penalty risk and boosting institutional credibility.',
              tr: 'Y1 Q1’de belgeli banka Forward sözleşmeleri yaptığınız için kur farkı kayıtlarınız incelemeden sorunsuz geçti; ceza riski düştü ve kurumsal güven arttı.',
            },
            effects: {
              liquidity: 0,
              profitability: 0,
              marketTrust: 5,
              risk: -5,
            },
          },
          {
            id: 'q8-consequence-unhedged-gamble',
            requiredFlag: 'unhedged_gamble',
            tone: 'warning',
            title: {
              en: 'Pathway Fallout: Irregular Spot FX Losses Trigger Deep Audit',
              tr: 'Geçmiş Karar Etkisi: Düzensiz Kur Zararları İncelemeyi Derinleştirdi',
            },
            description: {
              en: 'Because you left FX exposure unhedged in Y1 Q1, large erratic currency write-offs trigger an extended secondary audit and extra advisory fees.',
              tr: 'Y1 Q1’de kur riskini açık bıraktığınız için oluşan yüksek ve düzensiz kur farkı zararları ek inceleme ve mali müşavirlik gideri doğurdu.',
            },
            effects: {
              liquidity: -5,
              profitability: 0,
              marketTrust: 0,
              risk: 10,
            },
          },
        ],
        choices: [
          {
            id: 'q8-a',
            label: 'A',
            title: {
              en: 'Settle disputed items immediately to unlock VAT Rebate cash',
              tr: 'Bloke KDV İadesi nakdini hızla çözmek için ihtilaflı kalemlerde uzlaş',
            },
            description: {
              en: 'Pay a minor settlement assessment now to close the [[tax-audit|Tax Audit]] cleanly and release six months of frozen [[vat-rebate|VAT Rebate]] liquidity.',
              tr: '[[tax-audit|Vergi İncelemesini]] temizce kapatıp altı aylık bloke [[vat-rebate|İhracat KDV İadesini]] hemen nakde çevirmek için uzlaşma yoluna git.',
            },
            effects: {
              liquidity: 15,
              profitability: -10,
              marketTrust: 10,
              risk: -15,
            },
            feedback: {
              en: 'Pragmatic CFO resolution: taking a modest one-time accounting hit immediately unlocks substantial VAT cash and removes audit overhang before Year 3 valuation talks.',
              tr: 'Pragmatik CFO hamlesi: Tek seferlik küçük bir muhasebe maliyetini kabul etmek yüklü KDV nakdini anında açar ve 3. Yıl değerleme görüşmeleri öncesi denetim gölgesini siler.',
            },
            balanceSheetNote: {
              en: 'Converts stuck Tax Receivables into immediate Cash while clearing contingent tax liabilities.',
              tr: 'Bekleyen Vergi Alacaklarını anında Nakde çevirir ve bilançodaki şarta bağlı vergi risklerini temizler.',
            },
            termsUsed: ['vat-rebate', 'tax-audit'],
          },
          {
            id: 'q8-b',
            label: 'B',
            title: {
              en: 'Contest the assessment in tax court for 18 months',
              tr: 'Tarhiyata itiraz ederek 18 aylık vergi davası sürecine gir',
            },
            description: {
              en: 'Defend your [[deferred-tax-asset|Deferred Tax Asset]] treatment in court—avoiding an immediate write-down while keeping VAT refunds tied up during litigation.',
              tr: '[[deferred-tax-asset|Ertelenmiş Vergi Varlığı]] hesaplamalarını mahkemede savun; anlık gider yazmaktan kaçın ancak dava süresince KDV nakdinin beklemesini göze al.',
            },
            effects: {
              liquidity: -10,
              profitability: 5,
              marketTrust: -5,
              risk: 15,
            },
            feedback: {
              en: 'Protects book profit on paper, but tying up cash in an 18-month tax dispute drains liquidity and creates an open red flag for future investors.',
              tr: 'Kâğıt üzerindeki kârı korur ancak 18 aylık vergi davası nakdi bağlar ve gelecek yatırımcılar için açık bir risk başlığı bırakır.',
            },
            balanceSheetNote: {
              en: 'Prolongs working capital lockup and requires footnote disclosure of contingent litigation exposure.',
              tr: 'İşletme sermayesi kilitlenmesini uzatır ve mali tablo dipnotlarında açık dava riski bildirimini zorunlu kılar.',
            },
            termsUsed: ['deferred-tax-asset', 'tax-audit'],
          },
          {
            id: 'q8-c',
            label: 'C',
            title: {
              en: 'Restructure export invoicing via a free-trade zone subsidiary',
              tr: 'İhracat faturalamasını serbest bölge iştiraki üzerinden yeniden yapılandır',
            },
            description: {
              en: 'Shift future export billing into a tax-advantaged free-trade zone entity—boosting net profit sharply while inviting closer regulatory scrutiny.',
              tr: 'Gelecek ihracat faturalarını vergi avantajlı serbest bölge iştirakine taşı; net kârı hızla artır ancak artan düzenleyici denetim riskini üstlen.',
            },
            effects: {
              liquidity: 5,
              profitability: 15,
              marketTrust: -10,
              risk: 20,
            },
            feedback: {
              en: 'Delivers meaningful tax savings and margin uplift, but aggressive entity structuring raises transfer-pricing scrutiny among international auditors.',
              tr: 'Belirgin vergi tasarrufu ve kâr marjı artışı sağlar; ancak agresif iştirak kurgusu uluslararası denetçiler nezdinde transfer fiyatlaması hassasiyetini artırır.',
            },
            balanceSheetNote: {
              en: 'Lowers effective corporate tax rate at the expense of higher cross-border compliance complexity.',
              tr: 'Efektif kurumlar vergisi oranını düşürür ancak sınır ötesi mevzuat ve denetim karmaşıklığını yükseltir.',
            },
            termsUsed: ['tax-audit'],
          },
        ],
      },
    ],
  },
];

// ============================================================================
// YEAR 3 (Q9 – Q12): GLOBAL SHIFTS, VALUATION & ENDGAME
// ============================================================================
const SCENARIO_1_YEAR_3_QUARTERS: QuarterDefinition[] = [
  {
    quarterNumber: 9,
    year: 3,
    quarterOfYear: 1,
    label: 'Y3 • Q9',
    theme: {
      en: 'Monetary Policy Pivot & Carry Trade Unwind',
      tr: 'Para Politikasında Dönüş ve Reel Kur Baskısı',
    },
    macroBaseline: {
      usdTry: 48.6,
      policyRate: 36.0,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'y3-q9-monetary-pivot',
        title: {
          en: 'Monetary Policy Pivot & Real Exchange Rate Squeeze',
          tr: 'Parasal Gevşeme Başlangıcı ve Reel Efektif Kur Sıkışması',
        },
        situation: {
          en: 'Inflation begins cooling and the Central Bank starts [[monetary-easing|Monetary Easing]], cutting rates to 36%. However, strong carry-trade inflows cause [[reer|Real Effective Exchange Rate]] appreciation—pushing TRY wages higher in EUR terms just as a [[refinancing|Refinancing]] window opens.',
          tr: 'Enflasyon soğumaya başlarken Merkez Bankası [[monetary-easing|Parasal Gevşeme]] adımıyla faizi %36’ya indiriyor. Ancak yoğun sermaye girişi [[reer|Reel Efektif Döviz Kurunu]] değerli tuttuğu için TRY ücret maliyetleri EUR bazında pahalılaşırken önemli bir [[refinancing|Yeniden Finansman]] penceresi açılıyor.',
        },
        marketSignal: {
          en: 'MACRO PIVOT: Policy Rate Cut to 36.0% · REER +11% · Refi Window Open',
          tr: 'MAKRO DÖNÜŞ: Politika Faizi %36,0’ya İndi · REK +%11 · Refinansman Açık',
        },
        keyTerms: ['reer', 'monetary-easing', 'refinancing'],
        choices: [
          {
            id: 'q9-a',
            label: 'A',
            title: {
              en: 'Refinance short-term TRY debt into longer fixed loans',
              tr: 'Kısa vadeli pahalı TRY borçları uzun vadeli sabit faizli kredilerle yenile',
            },
            description: {
              en: 'Use the [[monetary-easing|Monetary Easing]] cycle for disciplined [[refinancing|Refinancing]]—extending maturities and slashing quarterly interest service.',
              tr: '[[monetary-easing|Parasal Gevşeme]] döngüsünde disiplinli [[refinancing|Yeniden Finansman]] yaparak borç vadelerini uzat ve faiz yükünü düşür.',
            },
            effects: {
              liquidity: 15,
              profitability: 10,
              marketTrust: 10,
              risk: -15,
            },
            macroEffects: {
              debtToEquity: -0.1,
            },
            feedback: {
              en: 'Textbook treasury timing: locking in lower fixed rates and longer maturities strengthens cash flow, lifts net income, and eliminates near-term rollover walls.',
              tr: 'Ders kitabı niteliğinde hazine zamanlaması: Daha düşük sabit faiz ve uzun vade kilitlemek nakit akışını ve net kârı güçlendirir, vade yenileme riskini ortadan kaldırır.',
            },
            balanceSheetNote: {
              en: 'Shifts Short-Term Debt into Long-Term Liabilities, sharply improving the Current Ratio and Interest Coverage.',
              tr: 'Kısa Vadeli Borçları Uzun Vadeli Yükümlülüklere taşıyarak Cari Oranı ve Faiz Karşılama gücünü belirgin şekilde iyileştirir.',
            },
            termsUsed: ['refinancing', 'monetary-easing'],
          },
          {
            id: 'q9-b',
            label: 'B',
            title: {
              en: 'Shift borrowing into low-interest EUR loans',
              tr: 'Borçlanmayı düşük faizli EUR kredilere kaydır',
            },
            description: {
              en: 'Capture dramatically lower European interest rates backed by EUR export revenues—boosting profit while re-introducing currency-mismatch sensitivity if carry trades unwind.',
              tr: 'EUR ihracat gelirlerine dayanarak çok daha düşük Avrupa faizlerinden yararlan; kârlılığı hızla yükselt ancak ani kur sıçraması riskini göze al.',
            },
            effects: {
              liquidity: 10,
              profitability: 15,
              marketTrust: 0,
              risk: 15,
            },
            macroEffects: {
              debtToEquity: 0.04,
            },
            feedback: {
              en: 'Slashes interest expense dramatically and boosts immediate net income, though hard-currency debt becomes dangerous if a sudden carry-trade unwind weakens the lira.',
              tr: 'Faiz giderini sert biçimde azaltır ve net kârı yükseltir; ancak ani bir sermaye çıkışı ve kur sıçraması yaşanırsa döviz borcu bilanço riskini büyütür.',
            },
            balanceSheetNote: {
              en: 'Lowers nominal interest cost while increasing balance-sheet FX liability exposure.',
              tr: 'Nominal faiz maliyetini düşürürken bilançodaki döviz yükümlülüğü hassasiyetini artırır.',
            },
            termsUsed: ['reer', 'refinancing'],
          },
          {
            id: 'q9-c',
            label: 'C',
            title: {
              en: 'Accelerate automation CapEx to offset strong-currency labor costs',
              tr: 'Değerli kurdaki ücret baskısını aşmak için otomasyon yatırımını hızlandır',
            },
            description: {
              en: 'Counteract [[reer|Real Effective Exchange Rate]] labor-cost inflation by investing in automated laser cutting and sewing robotics.',
              tr: '[[reer|Reel Efektif Döviz Kuru]] kaynaklı yüksek işçilik maliyetini lazer kesim ve otomatik dikiş robotlarıyla kalıcı olarak dengele.',
            },
            effects: {
              liquidity: -20,
              profitability: 15,
              marketTrust: 10,
              risk: 0,
            },
            macroEffects: {
              orderBacklogMonths: 0.5,
            },
            feedback: {
              en: 'Addresses the root competitiveness challenge of real appreciation: upfront CapEx dips cash, but higher output per worker protects long-run export margins.',
              tr: 'Reel kur değerlenmesinin yarattığı temel rekabet sorununu kökten çözer: Peşin yatırım nakdi azaltsa da çalışan başına verimlilik uzun vadeli ihracat marjını korur.',
            },
            balanceSheetNote: {
              en: 'Trades near-term cash for permanent labor productivity gains and stronger export gross margins.',
              tr: 'Kısa vadeli nakit karşılığında kalıcı işgücü verimliliği ve daha güçlü ihracat brüt marjı kazandırır.',
            },
            termsUsed: ['reer'],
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
      en: 'Supply Chain Automation & AI Demand Forecasting',
      tr: 'Tedarik Zinciri Otomasyonu ve Yapay Zekâ Talep Tahmini',
    },
    macroBaseline: {
      usdTry: 49.4,
      policyRate: 32.0,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'y3-q10-ai-jit-shift',
        title: {
          en: 'Micro-Batch Fast Fashion & Deadstock Risk',
          tr: '2 Haftalık Mikro-Parti Dönüşümü ve Atıl Stok Riski',
        },
        situation: {
          en: 'Global fashion chains abruptly pivot from bulk seasonal contracts to 2-week micro-batches. Traditional spreadsheet forecasting is slowing [[inventory-turnover|Inventory Turnover]] and creating a costly [[deadstock-write-off|Deadstock Write-Off]] threat unless you adopt [[just-in-time|Just-In-Time (JIT)]] modularity.',
          tr: 'Küresel moda zincirleri büyük sezonluk siparişlerden ani bir dönüşle 2 haftalık mikro-partilere geçiyor. Geleneksel tahminleme yöntemleri [[inventory-turnover|Stok Devir Hızınızı]] yavaşlatıyor ve [[just-in-time|Tam Zamanında Üretim (JIT)]] altyapısına geçmezseniz ağır bir [[deadstock-write-off|Atıl Stok Değer Düşüklüğü]] kapıda.',
        },
        marketSignal: {
          en: 'INDUSTRY SHIFT: Lead Times Cut to 14 Days · Warehouse Stock +28%',
          tr: 'SEKTÖR DÖNÜŞÜMÜ: Teslim Süresi 14 Güne İndi · Depo Stoğu +%28',
        },
        keyTerms: ['inventory-turnover', 'deadstock-write-off', 'just-in-time'],
        choices: [
          {
            id: 'q10-a',
            label: 'A',
            title: {
              en: 'Implement ERP/AI demand forecasting & modular JIT lines',
              tr: 'ERP/Yapay Zekâ talep tahmini ve modüler JIT üretim hatlarını kur',
            },
            description: {
              en: 'Invest in AI-driven ERP scheduling and [[just-in-time|Just-In-Time (JIT)]] cells to double [[inventory-turnover|Inventory Turnover]] and win premium near-shore orders.',
              tr: '[[inventory-turnover|Stok Devir Hızını]] katlamak ve hızlı Avrupa siparişlerini kazanmak için yapay zekâ destekli ERP ve [[just-in-time|JIT]] üretim hücrelerine yatırım yap.',
            },
            effects: {
              liquidity: -15,
              profitability: 15,
              marketTrust: 15,
              risk: -10,
            },
            macroEffects: {
              orderBacklogMonths: 0.9,
            },
            feedback: {
              en: 'Positions Anatolia Apparel as a tech-enabled near-shore leader: faster replenishment commands higher margins, slashes deadstock risk, and excites strategic investors.',
              tr: 'Şirketi teknoloji destekli yakın tedarik liderine dönüştürür: Hızlı yenileme daha yüksek marj getirir, atıl stok riskini bitirir ve stratejik yatırımcıları heyecanlandırır.',
            },
            balanceSheetNote: {
              en: 'Permanently reduces Days Inventory Outstanding (DIO), unlocking recurring Free Cash Flow.',
              tr: 'Stokta Kalma Süresini (DIO) kalıcı olarak kısaltarak düzenli Serbest Nakit Akışı yaratır.',
            },
            termsUsed: ['just-in-time', 'inventory-turnover'],
          },
          {
            id: 'q10-b',
            label: 'B',
            title: {
              en: 'Liquidate excess seasonal inventory at a 35% discount',
              tr: 'Fazla sezonluk stoğu %35 iskontoyla hızla tasfiye et',
            },
            description: {
              en: 'Take a controlled [[deadstock-write-off|Deadstock Write-Off]] right now to clear warehouse shelves and convert slow stock into immediate cash.',
              tr: 'Depoyu boşaltıp yavaş dönen stoğu anında nakde çevirmek için kontrollü bir [[deadstock-write-off|Atıl Stok Değer Düşüklüğü]] ile %35 iskontolu tasfiye yap.',
            },
            effects: {
              liquidity: 20,
              profitability: -15,
              marketTrust: -5,
              risk: -5,
            },
            feedback: {
              en: 'Injects substantial cash quickly and clears storage clutter, though deep markdowns dent quarterly earnings without fixing the underlying forecasting gap.',
              tr: 'Hızlı ve güçlü nakit girişi sağlar, depo yükünü temizler; ancak derin iskonto çeyreklik kârı düşürür ve temel tahminleme sorununu kalıcı çözmez.',
            },
            balanceSheetNote: {
              en: 'Monetizes Current Assets rapidly at the cost of a one-time Gross Margin write-down.',
              tr: 'Tek seferlik Brüt Kâr Marjı düşüşü pahasına Dönen Varlıkları hızla nakde çevirir.',
            },
            termsUsed: ['deadstock-write-off', 'inventory-turnover'],
          },
          {
            id: 'q10-c',
            label: 'C',
            title: {
              en: 'Enforce strict minimum order quantities (MOQs) on clients',
              tr: 'Müşterilere katı asgari sipariş miktarı (MOQ) şartı getir',
            },
            description: {
              en: 'Refuse small micro-batches to protect traditional bulk production runs, risking client defection to more flexible near-shore competitors.',
              tr: 'Geleneksel toplu üretim hatlarını korumak için küçük mikro-partileri reddet; daha esnek rakiplere müşteri kaptırma riskini al.',
            },
            effects: {
              liquidity: -5,
              profitability: 5,
              marketTrust: -10,
              risk: 10,
            },
            macroEffects: {
              orderBacklogMonths: -0.7,
            },
            feedback: {
              en: 'Defends factory run efficiency briefly, but resisting the structural shift toward agile retail shrinks your high-value European order pipeline.',
              tr: 'Kısa süreliğine seri üretim verimliliğini korur; ancak çevik perakende dönüşümüne direnmek yüksek değerli Avrupa sipariş hattını daraltır.',
            },
            balanceSheetNote: {
              en: 'Preserves per-batch unit cost while eroding forward order backlog and strategic relevance.',
              tr: 'Parti başı birim maliyeti korurken ileriye dönük sipariş defterini ve stratejik rekabet gücünü aşındırır.',
            },
            termsUsed: ['inventory-turnover'],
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
      en: 'Pre-Exit / Strategic Valuation Offer',
      tr: 'Stratejik Değerleme ve Yatırım Teklifi',
    },
    macroBaseline: {
      usdTry: 50.2,
      policyRate: 29.5,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'y3-q11-pe-valuation',
        title: {
          en: 'European Private Equity 40% Strategic Stake Offer',
          tr: 'Avrupalı Özel Sermaye Fonundan %40 Stratejik Ortaklık Teklifi',
        },
        situation: {
          en: 'Recognizing your 3-year crisis resilience, a leading European private equity fund submits a term sheet for a 40% [[minority-stake|Minority Stake]] priced at an institutional [[ev-ebitda-multiple|EV/EBITDA Multiple]]. Opening the data room for [[due-diligence|Due Diligence]] could transform your global trajectory—or you can pursue an independent IPO or recapitalization.',
          tr: '3 yıllık kriz dayanıklılığınızdan etkilenen önde gelen bir Avrupalı özel sermaye fonu, kurumsal bir [[ev-ebitda-multiple|FD/FAVÖK Çarpanı]] üzerinden %40 [[minority-stake|Azınlık Hissesi]] için teklif mektubu sunuyor. [[due-diligence|Finansal ve Hukuki İnceleme]] odasını açıp küresel ölçeğe geçebilir ya da halka arz/yeniden yapılandırma seçebilirsiniz.',
        },
        marketSignal: {
          en: 'TERM SHEET: 40% Equity Offer @ Institutional EV/EBITDA · PE Data Room Ready',
          tr: 'TEKLİF: Kurumsal FD/FAVÖK ile %40 Hisse · Özel Sermaye İncelemesi Hazır',
        },
        keyTerms: ['ev-ebitda-multiple', 'due-diligence', 'minority-stake'],
        flagConsequences: [
          {
            id: 'q11-consequence-green-premium',
            requiredFlag: 'green_certified',
            tone: 'positive',
            title: {
              en: 'Pathway Advantage: ESG Valuation Multiple Premium',
              tr: 'Geçmiş Karar Avantajı: Yeşil Sertifikasyon Değerleme Primi',
            },
            description: {
              en: 'Your verified CBAM green certification from Y2 Q6 triggers a +1.2x ESG valuation multiple premium in the European PE fund’s term sheet.',
              tr: 'Y2 Q6’da aldığınız doğrulanmış SKDM yeşil sertifikasyonu, Avrupalı fonun teklifinde +1,2x ESG değerleme çarpanı primi yarattı.',
            },
            effects: {
              liquidity: 0,
              profitability: 5,
              marketTrust: 10,
              risk: 0,
            },
          },
          {
            id: 'q11-consequence-acquired-scale',
            requiredFlag: 'acquired_rival',
            tone: 'positive',
            title: {
              en: 'Pathway Advantage: Vertical Scale Boosts Strategic Valuation',
              tr: 'Geçmiş Karar Avantajı: Dikey Ölçek Stratejik Değerlemeyi Yükseltti',
            },
            description: {
              en: 'Integrating the Bursa weaving mill in Y2 Q7 expanded your combined EBITDA base, drawing stronger institutional investor interest during pre-deal screening.',
              tr: 'Y2 Q7’de Bursa dokuma tesisini bünyeye katmanız birleşik FAVÖK tabanını büyüttü ve ön incelemede kurumsal yatırımcı ilgisini belirgin biçimde artırdı.',
            },
            effects: {
              liquidity: 0,
              profitability: 5,
              marketTrust: 0,
              risk: 0,
            },
          },
        ],
        choices: [
          {
            id: 'q11-a',
            label: 'A',
            title: {
              en: 'Open Due Diligence & accept the 40% PE equity injection',
              tr: 'Due Diligence sürecini aç ve %40 özel sermaye yatırımını kabul et',
            },
            description: {
              en: 'Complete [[due-diligence|Due Diligence]] and bring in European institutional growth equity via a [[minority-stake|Minority Stake]] to fortify cash and scale globally.',
              tr: '[[due-diligence|Finansal İncelemeyi]] tamamla ve nakit yapısını güçlendirip küresel büyümek için %40 [[minority-stake|Azınlık Hissesiyle]] kurumsal sermayeyi bünyeye kat.',
            },
            effects: {
              liquidity: 30,
              profitability: 5,
              marketTrust: 20,
              risk: -15,
            },
            macroEffects: {
              debtToEquity: -0.28,
              orderBacklogMonths: 1.0,
            },
            feedback: {
              en: 'Landmark institutional validation: fresh non-debt growth equity supercharges liquidity, slashes leverage, and connects your factories to Tier-1 European retail boards.',
              tr: 'Tarihi bir kurumsal onay: Borçsuz büyüme sermayesi likiditeyi zirveye taşır, kaldıracı sert biçimde düşürür ve tesislerinizi Avrupa’nın en büyük perakende gruplarına bağlar.',
            },
            balanceSheetNote: {
              en: 'Primary equity injection expands Paid-In Capital and Cash, dramatically lowering Debt-to-Equity.',
              tr: 'Sermaye artırımı Ödenmiş Sermaye ve Nakit kalemlerini büyütür, Borç/Özsermaye oranını dramatik biçimde iyileştirir.',
            },
            termsUsed: ['due-diligence', 'minority-stake', 'ev-ebitda-multiple'],
            addFlags: ['pe_backed'],
          },
          {
            id: 'q11-b',
            label: 'B',
            title: {
              en: 'Reject the PE offer and prepare for a local IPO',
              tr: 'Özel sermaye teklifini reddet ve Borsa İstanbul halka arzına (IPO) hazırlan',
            },
            description: {
              en: 'Retain full founding control and launch audit, underwriting, and public-listing preparations to capture domestic equity-market [[ev-ebitda-multiple|EV/EBITDA Multiple]] demand.',
              tr: 'Kurucu kontrolünü tamamen koru; yurt içi sermaye piyasalarındaki [[ev-ebitda-multiple|FD/FAVÖK]] talebinden yararlanmak için halka arz hazırlıklarını başlat.',
            },
            effects: {
              liquidity: -10,
              profitability: 5,
              marketTrust: 15,
              risk: 10,
            },
            feedback: {
              en: 'Ambitious public-market path: elevates domestic brand prestige and preserves founding autonomy, though upfront IPO underwriting fees and market-timing risk add pressure.',
              tr: 'İddialı bir sermaye piyasası rotası: Marka prestijini ve kurucu özerkliğini yükseltir; ancak peşin halka arz giderleri ve piyasa zamanlaması riski ek yük getirir.',
            },
            balanceSheetNote: {
              en: 'Incurs upfront advisory/underwriting expenses today in pursuit of future public-equity liquidity.',
              tr: 'Gelecekteki halka arz likiditesi hedefiyle bugün peşin danışmanlık ve aracılık giderleri oluşturur.',
            },
            termsUsed: ['ev-ebitda-multiple', 'due-diligence'],
            addFlags: ['ipo_track'],
          },
          {
            id: 'q11-c',
            label: 'C',
            title: {
              en: 'Counter with a debt-financed dividend recapitalization',
              tr: 'Borç finansmanlı temettü yeniden yapılandırması (dividend recap) uygula',
            },
            description: {
              en: 'Borrow against improved EBITDA to pay a large special cash dividend to existing founders instead of selling any [[minority-stake|Minority Stake]].',
              tr: '[[minority-stake|Azınlık Hissesi]] satmak yerine güçlenen FAVÖK’e dayanarak kredi çek ve mevcut ortaklara yüksek özel temettü dağıt.',
            },
            effects: {
              liquidity: -20,
              profitability: 0,
              marketTrust: -10,
              risk: 25,
            },
            macroEffects: {
              debtToEquity: 0.35,
            },
            feedback: {
              en: 'Extracts immediate founder wealth without dilution, but re-leveraging the company strips cash buffers and alarms lenders right before the 3-year review.',
              tr: 'Hisse sulandırmadan kuruculara anında nakit çıkarır; ancak şirketi yeniden ağır borç altına sokmak nakit tamponunu eritir ve kreditörleri tedirgin eder.',
            },
            balanceSheetNote: {
              en: 'Reduces Retained Earnings and Cash while increasing financial leverage—raising insolvency vulnerability.',
              tr: 'Dağıtılmamış Kârları ve Nakdi azaltırken finansal kaldıracı yükseltir; kırılganlığı artırır.',
            },
            termsUsed: ['ev-ebitda-multiple', 'minority-stake'],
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
      en: 'Final Board & Annual General Assembly — Endgame',
      tr: '3. Yıl Genel Kurulu ve Nihai Sermaye Politikası — Final',
    },
    macroBaseline: {
      usdTry: 51.0,
      policyRate: 28.0,
    },
    triggerDynamicEvent: false,
    includeBoardAllocation: false,
    coreEvents: [
      {
        id: 'y3-q12-final-assembly',
        title: {
          en: 'Final Board & Annual General Assembly — 3-Year Mandate',
          tr: '3. Yıl Olağan Genel Kurulu — Nihai Sermaye Tahsis Doktrini',
        },
        situation: {
          en: 'Your 12-quarter CFO mandate reaches its finale. Shareholders, banks, and institutional analysts gather at the Annual General Assembly to vote on your multi-year capital doctrine balancing [[roic|Return on Invested Capital (ROIC)]], your [[dividend-payout-ratio|Dividend Payout Ratio]], and the firm’s [[sustainable-growth-rate|Sustainable Growth Rate]].',
          tr: '12 çeyreklik CFO göreviniz finale ulaşıyor. Hissedarlar, bankalar ve kurumsal analistler; [[roic|Yatırılan Sermaye Getirisi (ROIC)]], [[dividend-payout-ratio|Temettü Dağıtım Oranı]] ve [[sustainable-growth-rate|Sürdürülebilir Büyüme Oranı]] dengesini belirleyecek nihai sermaye tahsis doktrininizi oylamak üzere Genel Kurulda toplanıyor.',
        },
        marketSignal: {
          en: 'FINAL ASSEMBLY: Y3 Q12 Closing · Institutional Capital Allocation Vote',
          tr: 'FİNAL GENEL KURULU: Y3 Q12 Kapanışı · Kurumsal Sermaye Politikası Oylaması',
        },
        keyTerms: ['roic', 'dividend-payout-ratio', 'sustainable-growth-rate'],
        choices: [
          {
            id: 'q12-a',
            label: 'A',
            title: {
              en: 'Distribute a balanced dividend while keeping a 6-month cash buffer',
              tr: '6 aylık likidite tamponunu koruyarak dengeli bir nakit temettü dağıt',
            },
            description: {
              en: 'Set a disciplined 30% [[dividend-payout-ratio|Dividend Payout Ratio]] while retaining 70% of earnings to anchor your [[sustainable-growth-rate|Sustainable Growth Rate]] and crisis buffer.',
              tr: '[[sustainable-growth-rate|Sürdürülebilir Büyüme Oranını]] ve kriz tamponunu koruyacak şekilde %30 [[dividend-payout-ratio|Temettü Dağıtım Oranı]] belirle, kârın %70’ini bünyede tut.',
            },
            effects: {
              liquidity: -10,
              profitability: 5,
              marketTrust: 20,
              risk: -10,
            },
            feedback: {
              en: 'Gold-standard institutional capital allocation: rewards shareholders with reliable cash returns while safeguarding solvency and self-funded growth.',
              tr: 'Altın standartta kurumsal sermaye tahsisi: Hissedarları düzenli nakit getiriyle ödüllendirirken ödeme gücünü ve öz kaynakla büyümeyi eksiksiz korur.',
            },
            balanceSheetNote: {
              en: 'Signals mature Free Cash Flow generation and disciplined capital stewardship across full macro cycles.',
              tr: 'Tüm makro döngüler boyunca olgun Serbest Nakit Akışı üretimini ve disiplinli sermaye yönetimini kanıtlar.',
            },
            termsUsed: ['dividend-payout-ratio', 'sustainable-growth-rate'],
          },
          {
            id: 'q12-b',
            label: 'B',
            title: {
              en: 'Reinvest 100% of retained earnings into high-ROIC vertical expansion',
              tr: 'Dağıtılmamış kârların %100’ünü yüksek ROIC’li dikey büyümeye yatır',
            },
            description: {
              en: 'Compound shareholder equity by channeling every euro of retained earnings into high-[[roic|Return on Invested Capital (ROIC)]] automation and European distribution.',
              tr: 'Her kuruş dağıtılmamış kârı yüksek [[roic|Yatırılan Sermaye Getirili (ROIC)]] otomasyon ve Avrupa dağıtım ağına yönlendirerek özsermayeyi bileşik büyüt.',
            },
            effects: {
              liquidity: -15,
              profitability: 20,
              marketTrust: 10,
              risk: 10,
            },
            macroEffects: {
              orderBacklogMonths: 0.8,
            },
            feedback: {
              en: 'Maximizes compounding economic profit and Sustainable Growth Rate when ROIC comfortably beats WACC, though zero cash dividends require high execution discipline.',
              tr: 'ROIC oranı sermaye maliyetini aştığı sürece bileşik ekonomik kârı ve sürdürülebilir büyümeyi maksimize eder; ancak sıfır temettü yüksek uygulama disiplini gerektirir.',
            },
            balanceSheetNote: {
              en: '100% retention maximizes SGR (ROE × 1.0) while concentrating capital in operating assets.',
              tr: '%100 kâr alıkoyma oranı Sürdürülebilir Büyüme Oranını maksimize ederken sermayeyi üretken faaliyet varlıklarında yoğunlaştırır.',
            },
            termsUsed: ['roic', 'sustainable-growth-rate'],
          },
          {
            id: 'q12-c',
            label: 'C',
            title: {
              en: 'Execute a conservative balance-sheet fortress plan',
              tr: 'Muhafazakâr “Bilanço Kalesi” rezerv ve borçsuzluk planını onayla',
            },
            description: {
              en: 'Retain earnings in hard-currency liquid reserves and eliminate residual debt—prioritizing unbreakable solvency over headline growth.',
              tr: 'Kârı sert döviz likit rezervlerde tut ve kalan tüm borcu sıfırla; agresif büyüme yerine sarsılmaz ödeme gücünü önceliklendir.',
            },
            effects: {
              liquidity: 15,
              profitability: -5,
              marketTrust: 10,
              risk: -20,
            },
            macroEffects: {
              debtToEquity: -0.18,
            },
            feedback: {
              en: 'Delivers an unassailable net-cash balance sheet ready for any future emerging-market storm, though holding excess idle cash slightly dilutes headline ROIC.',
              tr: 'Gelecekteki her türlü piyasa fırtınasına dayanıklı net-nakit bir bilanço yaratır; ancak yüksek atıl nakit tutmak manşet ROIC oranını hafifçe seyreltir.',
            },
            balanceSheetNote: {
              en: 'Net Cash position minimizes financial risk to near-zero while preserving strategic optionality.',
              tr: 'Net Nakit pozisyonu finansal riski sıfıra yaklaştırırken gelecek fırsatlar için stratejik opsiyonellik sağlar.',
            },
            termsUsed: ['roic', 'sustainable-growth-rate'],
          },
        ],
      },
    ],
  },
];

// ============================================================================
// DYNAMIC CONDITIONAL EVENT POOL (6 Reusable / Metric-Triggered Cards)
// ============================================================================
const SCENARIO_1_EVENT_POOL: DynamicPoolEvent[] = [
  {
    id: 'pool-liquidity-crunch',
    categoryBadge: {
      en: 'LIQUIDITY CRUNCH',
      tr: 'LİKİDİTE SIKIŞIKLIĞI',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'liquidity',
      operator: '<',
      value: 35,
    },
    priority: 100,
    title: {
      en: 'Bank Threatens Revolving Credit Freeze',
      tr: 'Banka Rotatif Kredi Limitini Dondurma Uyarısı Verdi',
    },
    description: {
      en: 'With cash reserves running dangerously thin, your lead bank invokes a liquidity [[covenant|Covenant]] review and threatens to freeze your [[revolving-credit|Revolving Credit]] line unless you pledge additional factory [[collateral|Collateral]] within 72 hours.',
      tr: 'Nakit rezervlerinizin kritik eşiğe inmesiyle birlikte ana bankanız bir [[covenant|Kredi Taahhüdü]] incelemesi başlatıyor ve 72 saat içinde ek fabrika [[collateral|Teminatı]] göstermezseniz [[revolving-credit|Rotatif Kredi]] limitinizi donduracağını bildiriyor.',
    },
    marketSignal: {
      en: 'ALERT: Cash Cushion Critical · Bank Covenant Review Active',
      tr: 'UYARI: Nakit Tamponu Kritik · Banka Covenant İncelemesi Başladı',
    },
    terms: ['revolving-credit', 'collateral', 'covenant'],
    choices: [
      {
        id: 'pool-liq-a',
        label: 'A',
        title: {
          en: 'Pledge factory real estate as collateral to keep line open',
          tr: 'Limitin açık kalması için fabrika gayrimenkulünü teminat (ipotek) göster',
        },
        description: {
          en: 'Encumber your primary plant as [[collateral|Collateral]] to restore full access to the [[revolving-credit|Revolving Credit]] facility immediately.',
          tr: '[[revolving-credit|Rotatif Kredi]] hattına erişimi korumak için ana üretim tesisini [[collateral|Teminat]] olarak ipotek ettir.',
        },
        effects: {
          liquidity: 15,
          profitability: -5,
          marketTrust: 5,
          risk: 10,
        },
        macroEffects: {
          debtToEquity: 0.1,
        },
        feedback: {
          en: 'Averts an immediate cash freeze and keeps operations funded, but encumbering core real estate limits future borrowing flexibility and raises asset seizure risk in a downturn.',
          tr: 'Acil nakit donmasını önler ve operasyonların sürmesini sağlar; ancak ana gayrimenkulün ipoteklenmesi gelecekteki finansman esnekliğini kısıtlar.',
        },
        balanceSheetNote: {
          en: 'Preserves short-term liquidity access while shifting unencumbered fixed assets into pledged collateral.',
          tr: 'Kısa vadeli likidite erişimini korurken serbest maddi duran varlıkları rehinli teminat statüsüne geçirir.',
        },
        termsUsed: ['collateral', 'revolving-credit'],
        addFlags: ['collateral_pledged'],
      },
      {
        id: 'pool-liq-b',
        label: 'B',
        title: {
          en: 'Liquidate slow-moving finished inventory at a 15% clearance discount',
          tr: 'Yavaş dönen mamul stokları %15 iskontoyla hızlıca nakde çevir',
        },
        description: {
          en: 'Clear warehouse stock to domestic wholesalers for immediate cash, satisfying the bank’s [[covenant|Covenant]] without pledging property.',
          tr: 'Gayrimenkul ipoteği vermeden bankanın [[covenant|Covenant]] şartını karşılamak için depo stoklarını yerel toptancılara peşin iskontoyla sat.',
        },
        effects: {
          liquidity: 15,
          profitability: -10,
          marketTrust: 0,
          risk: -10,
        },
        macroEffects: {
          debtToEquity: -0.05,
        },
        feedback: {
          en: 'Generates clean, debt-free cash and shrinks inventory carrying risk, though heavy clearance discounting dents quarterly gross margin.',
          tr: 'Borçsuz ve temiz nakit girişi sağlar, stok taşıma riskini azaltır; ancak yüksek iskonto çeyreklik brüt kâr marjını aşağı çeker.',
        },
        balanceSheetNote: {
          en: 'Converts illiquid Inventory directly into Cash, improving the Quick Ratio without increasing leverage.',
          tr: 'Likit olmayan Stokları doğrudan Nakde çevirerek kaldıracı artırmadan Asit-Test (Likidite) Oranını iyileştirir.',
        },
        termsUsed: ['covenant'],
      },
    ],
  },
  {
    id: 'pool-high-risk-watch',
    categoryBadge: {
      en: 'HIGH RISK EXPOSURE',
      tr: 'YÜKSEK RİSK MARUZİYETİ',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'risk',
      operator: '>',
      value: 65,
    },
    priority: 95,
    title: {
      en: 'Credit Rating Negative Watch & Supplier Deposit Demands',
      tr: 'Kredi Notu Negatif İzleme ve Tedarikçi Depozito Talebi',
    },
    description: {
      en: 'Citing elevated [[default-risk|Default Risk]], a local rating agency places your [[credit-rating|Credit Rating]] on Negative Watch. Alarmed raw-material vendors immediately cut [[trade-credit|Trade Credit]] terms and demand 40% cash deposits on new orders.',
      tr: 'Artan [[default-risk|Temerrüt Riskini]] gerekçe gösteren derecelendirme kuruluşu [[credit-rating|Kredi Notunuzu]] Negatif İzlemeye aldı. Tedirgin olan hammadde tedarikçileri [[trade-credit|Ticari Kredi]] vadelerini kısarak yeni siparişlerde %40 peşin depozito talep ediyor.',
    },
    marketSignal: {
      en: 'ALERT: Rating Watch Negative · Trade Credit Tightening (-40% Terms)',
      tr: 'UYARI: Kredi Notu Negatif İzlemede · Ticari Kredi Koşulları Sertleşti',
    },
    terms: ['credit-rating', 'default-risk', 'trade-credit'],
    choices: [
      {
        id: 'pool-risk-a',
        label: 'A',
        title: {
          en: 'Publish transparent deleveraging plan & escrow supplier payments',
          tr: 'Şeffaf borç azaltım planı açıkla ve tedarikçi ödemelerini teminat hesabına bağla',
        },
        description: {
          en: 'Share audited cash projections with rating analysts and ring-fence a small cash escrow to restore [[trade-credit|Trade Credit]] confidence.',
          tr: 'Denetlenmiş nakit projeksiyonlarını analistlerle paylaş ve [[trade-credit|Ticari Kredi]] güvenini geri kazanmak için sınırlı bir nakit teminat hesabı oluştur.',
        },
        effects: {
          liquidity: -10,
          profitability: 0,
          marketTrust: 15,
          risk: -15,
        },
        macroEffects: {
          debtToEquity: -0.08,
        },
        feedback: {
          en: 'Proactive transparency calms rating analysts and restores normal supplier terms—lowering perceived default risk at a modest upfront cash cost.',
          tr: 'Proaktif şeffaflık analistleri sakinleştirir ve tedarikçi vadelerini normale döndürür; sınırlı nakit karşılığında algılanan temerrüt riskini düşürür.',
        },
        balanceSheetNote: {
          en: 'Restricted escrow cash temporarily lowers free cash, but prevents a far costlier collapse in trade payable financing.',
          tr: 'Bloke teminat hesabı serbest nakdi geçici olarak azaltır ancak ticari borç finansmanının tamamen çökmesini önler.',
        },
        termsUsed: ['credit-rating', 'trade-credit'],
      },
      {
        id: 'pool-risk-b',
        label: 'B',
        title: {
          en: 'Dispute the rating watch and pay suppliers upfront from cash',
          tr: 'Not uyarısına itiraz et ve tedarikçilere peşin depozito ödeyerek devam et',
        },
        description: {
          en: 'Refuse formal restructuring commitments and absorb the 40% upfront deposit requirements out of existing liquidity.',
          tr: 'Resmi borç azaltım taahhüdü vermeden %40 peşin depozito şartını mevcut nakit akışından karşıla.',
        },
        effects: {
          liquidity: -15,
          profitability: -5,
          marketTrust: -5,
          risk: 10,
        },
        feedback: {
          en: 'Maintains short-term management autonomy, but paying upfront deposits while risk stays elevated accelerates liquidity drain.',
          tr: 'Kısa vadede yönetim özerkliğini korur ancak yüksek risk sürerken peşin depozito ödemek nakit erimesini hızlandırır.',
        },
        balanceSheetNote: {
          en: 'Shrinking Days Payable Outstanding (DPO) increases working capital funding requirements right when external credit is tightest.',
          tr: 'Borç ödeme süresinin (DPO) kısalması, dış finansmanın en sıkı olduğu dönemde işletme sermayesi ihtiyacını artırır.',
        },
        termsUsed: ['default-risk', 'trade-credit'],
      },
    ],
  },
  {
    id: 'pool-energy-margin-squeeze',
    categoryBadge: {
      en: 'MARGIN SQUEEZE',
      tr: 'MARJ SIKIŞMASI',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'profitability',
      operator: '<',
      value: 35,
    },
    priority: 90,
    title: {
      en: 'Industrial Energy Tariff Surge (+25%)',
      tr: 'Sanayi Enerji Tarifelerine %25 Zam Şoku',
    },
    description: {
      en: 'Grid regulators announce an abrupt 25% industrial electricity and natural gas hike. Your factory’s [[fixed-overhead|Fixed Overhead]] jumps immediately, squeezing [[operating-margin|Operating Margin]] and pushing your [[break-even-point|Break-Even Point]] dangerously close to full capacity.',
      tr: 'Enerji düzenleyici kurulu sanayi elektrik ve doğalgaz tarifelerine ani %25 zam açıklıyor. Fabrikanızın [[fixed-overhead|Sabit Genel Giderleri]] hızla yükselirken [[operating-margin|Faaliyet Kâr Marjı]] daralıyor ve [[break-even-point|Başabaş Noktanız]] tam kapasite sınırına yaklaşıyor.',
    },
    marketSignal: {
      en: 'ALERT: Industrial Power +25% · Factory Break-Even Rising',
      tr: 'UYARI: Sanayi Elektriği +%25 · Başabaş Noktası Yükseliyor',
    },
    terms: ['fixed-overhead', 'operating-margin', 'break-even-point'],
    choices: [
      {
        id: 'pool-margin-a',
        label: 'A',
        title: {
          en: 'Consolidate to off-peak night shifts & automate dyeing boilers',
          tr: 'Gece tarifesi vardiyasına geç ve boya kazanlarında verimlilik optimizasyonu yap',
        },
        description: {
          en: 'Re-engineer shift schedules to capture off-peak tariffs and cut [[fixed-overhead|Fixed Overhead]], lowering your [[break-even-point|Break-Even Point]].',
          tr: 'Düşük gece tarifelerinden yararlanmak için vardiya planını yeniden kurgula; [[fixed-overhead|Sabit Genel Giderleri]] ve [[break-even-point|Başabaş Noktasını]] düşür.',
        },
        effects: {
          liquidity: -5,
          profitability: 15,
          marketTrust: 5,
          risk: -5,
        },
        feedback: {
          en: 'Smart operational discipline: off-peak power scheduling and boiler tuning directly restore operating margin with minimal capital outlay.',
          tr: 'Akıllı operasyonel disiplin: Gece tarifesi planlaması ve kazan optimizasyonu düşük maliyetle faaliyet kâr marjını doğrudan toparlar.',
        },
        balanceSheetNote: {
          en: 'Lowers unit conversion costs and improves EBITDA margin sustainably across future quarters.',
          tr: 'Birim dönüşüm maliyetlerini düşürür ve gelecek çeyreklerde FAVÖK marjını kalıcı biçimde destekler.',
        },
        termsUsed: ['fixed-overhead', 'operating-margin', 'break-even-point'],
      },
      {
        id: 'pool-margin-b',
        label: 'B',
        title: {
          en: 'Add an emergency 4% energy surcharge to client invoices',
          tr: 'Müşteri faturalarına acil %4 enerji ek ücreti yansıt',
        },
        description: {
          en: 'Attempt immediate cost pass-through to defend [[operating-margin|Operating Margin]] without disrupting factory shift schedules.',
          tr: 'Fabrika vardiya düzenini bozmadan [[operating-margin|Faaliyet Kâr Marjını]] savunmak için maliyeti doğrudan müşteriye yansıt.',
        },
        effects: {
          liquidity: 5,
          profitability: 10,
          marketTrust: -15,
          risk: 10,
        },
        macroEffects: {
          orderBacklogMonths: -0.5,
        },
        feedback: {
          en: 'Recovers cash and margin quickly on active shipments, but unilateral mid-season surcharges frustrate European retail buyers.',
          tr: 'Mevcut sevkiyatlarda nakdi ve marjı hızla toparlar; ancak sezon ortasında tek taraflı ek ücret yansıtmak Avrupalı alıcıları kızdırır.',
        },
        balanceSheetNote: {
          en: 'Protects short-term gross margin at the expense of customer retention and future order book strength.',
          tr: 'Kısa vadeli brüt marjı korurken müşteri sadakati ve gelecek sipariş defteri gücünden ödün verir.',
        },
        termsUsed: ['operating-margin'],
      },
    ],
  },
  {
    id: 'pool-esg-windfall',
    categoryBadge: {
      en: 'WINDFALL OPPORTUNITY',
      tr: 'STRATEJİK FIRSAT',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'marketTrust',
      operator: '>',
      value: 65,
    },
    priority: 85,
    title: {
      en: 'European ESG Fund Offers Low-Cost Green Financing',
      tr: 'Avrupa ESG Fonundan Düşük Maliyetli Yeşil Finansman Teklifi',
    },
    description: {
      en: 'Impressed by your governance track record, a European development fund offers 5-year [[esg-financing|ESG Financing]] at EURIBOR + 1.5%—far below your domestic [[cost-of-debt|Cost of Debt]]—if you commit to solar roof and low-water dyeing [[capex|CapEx]].',
      tr: 'Kurumsal yönetim performansınızdan etkilenen bir Avrupa kalkınma fonu, çatı GES ve düşük su tüketimli boya makineleri [[capex|Yatırımı]] taahhüdü karşılığında yurt içi [[cost-of-debt|Borçlanma Maliyetinizin]] çok altında (EURIBOR + %1,5) 5 yıl vadeli [[esg-financing|ESG Finansmanı]] öneriyor.',
    },
    marketSignal: {
      en: 'OPPORTUNITY: EUR Green Facility @ EURIBOR+1.5% · EU CBAM Compliant',
      tr: 'FIRSAT: EUR Yeşil Kredi @ EURIBOR+%1,5 · AB SKDM Uyumlu',
    },
    terms: ['esg-financing', 'cost-of-debt', 'capex'],
    choices: [
      {
        id: 'pool-esg-a',
        label: 'A',
        title: {
          en: 'Accept the ESG facility & execute the green machinery upgrade',
          tr: 'ESG finansmanını kabul et ve yeşil makine modernizasyonunu başlat',
        },
        description: {
          en: 'Tap concessional [[esg-financing|ESG Financing]] to fund high-ROI solar and dyeing [[capex|CapEx]], cutting energy costs and winning premium EU buyers.',
          tr: 'Enerji maliyetlerini düşürmek ve seçkin AB alıcılarını kazanmak için avantajlı [[esg-financing|ESG Finansmanıyla]] yeşil [[capex|Yatırımını]] hayata geçir.',
        },
        effects: {
          liquidity: -5,
          profitability: 15,
          marketTrust: 15,
          risk: -10,
        },
        macroEffects: {
          debtToEquity: 0.06,
          orderBacklogMonths: 0.8,
        },
        feedback: {
          en: 'A textbook value-creating move: ultra-cheap EUR green debt lowers your blended cost of capital, cuts utility bills, and positions you ahead of EU carbon border rules.',
          tr: 'Ders kitabı niteliğinde değer yaratan bir hamle: Ucuz EUR yeşil kredi ortalama sermaye maliyetinizi düşürür, enerji faturasını kısar ve AB yeşil mutabakatında öne geçirir.',
        },
        balanceSheetNote: {
          en: 'Long-term concessional debt funds productive green assets, lifting ROIC well above Cost of Debt.',
          tr: 'Uzun vadeli imtiyazlı borç üretken yeşil varlıkları finanse eder; yatırılan sermaye getirisini (ROIC) borç maliyetinin belirgin üzerine taşır.',
        },
        termsUsed: ['esg-financing', 'cost-of-debt', 'capex'],
        addFlags: ['esg_certified'],
      },
      {
        id: 'pool-esg-b',
        label: 'B',
        title: {
          en: 'Decline for now to avoid any new CapEx or FX debt commitment',
          tr: 'Yeni CapEx ve döviz borcu yükü almamak için şimdilik reddet',
        },
        description: {
          en: 'Keep the balance sheet completely unencumbered and avoid project execution risk during macro volatility.',
          tr: 'Makro oynaklık sürerken proje uygulama riskinden kaçın ve bilançoyu tamamen sade tut.',
        },
        effects: {
          liquidity: 5,
          profitability: 0,
          marketTrust: -5,
          risk: -5,
        },
        feedback: {
          en: 'Preserves near-term cash simplicity and avoids construction risk, though you pass up rare below-market financing that competitors would envy.',
          tr: 'Kısa vadede nakit sadeliğini korur ve uygulama riskini sıfırlar; ancak rakiplerin imreneceği piyasa altı finansman fırsatını kaçırırsınız.',
        },
        balanceSheetNote: {
          en: 'Zero incremental debt or CapEx outlay, preserving immediate Free Cash Flow at the cost of missed efficiency gains.',
          tr: 'Ek borç veya yatırım çıkışı yaratmaz; ancak uzun vadeli enerji verimliliği kazancından vazgeçilmiş olur.',
        },
        termsUsed: ['capex', 'cost-of-debt'],
      },
    ],
  },
  {
    id: 'pool-cotton-supply-shock',
    categoryBadge: {
      en: 'MACRO COMMODITY SHOCK',
      tr: 'MAKRO EMTİA ŞOKU',
    },
    triggerCondition: {
      type: 'default',
    },
    priority: 50,
    title: {
      en: 'Asian Cotton Supply Disruption Spikes Futures +18%',
      tr: 'Asya Pamuk Arz Şoku Vadeli Fiyatları %18 Sıçrattı',
    },
    description: {
      en: 'Severe monsoon flooding across major Asian cotton belts triggers a global [[supply-chain-shock|Supply Chain Shock]], sending ICE cotton [[commodity-futures|Commodity Futures]] up 18% in two weeks. Your purchasing head asks how to respond on next season’s fabric contracts.',
      tr: 'Asya’nın başlıca pamuk üretim havzalarındaki şiddetli sel felaketi küresel bir [[supply-chain-shock|Tedarik Zinciri Şoku]] tetikliyor; iki haftada pamuk [[commodity-futures|Emtia Vadeli İşlem]] fiyatları %18 yükseliyor. Satın alma müdürünüz gelecek sezon kumaş kontratları için kararınızı bekliyor.',
    },
    marketSignal: {
      en: 'MACRO: ICE Cotton Futures +18.0% · Port Congestion Rising',
      tr: 'MAKRO: Pamuk Vadeli +%18,0 · Küresel Tedarik Gecikmeleri Artıyor',
    },
    terms: ['commodity-futures', 'supply-chain-shock', 'pass-through-pricing'],
    choices: [
      {
        id: 'pool-cotton-a',
        label: 'A',
        title: {
          en: 'Negotiate shared pass-through pricing & recycled cotton blends',
          tr: 'Müşterilerle paylaşımlı maliyet yansıtma ve geri dönüştürülmüş pamuk karışımına geç',
        },
        description: {
          en: 'Split the input cost increase 50/50 via [[pass-through-pricing|Pass-Through Pricing]] while introducing a 20% recycled yarn blend to curb raw cotton dependency.',
          tr: '[[pass-through-pricing|Maliyet Yansıtma Fiyatlamasıyla]] artışı %50-%50 paylaşırken ham pamuk bağımlılığını azaltmak için %20 geri dönüştürülmüş iplik karışımı öner.',
        },
        effects: {
          liquidity: 5,
          profitability: 5,
          marketTrust: 10,
          risk: -10,
        },
        feedback: {
          en: 'Collaborative problem-solving wins buyer respect: recycled blends lower input cost and improve sustainability credentials while protecting margins.',
          tr: 'İşbirlikçi çözüm yaklaşımı alıcıların saygısını kazanır: Geri dönüştürülmüş karışım maliyeti düşürüp sürdürülebilirlik puanını artırırken marjı korur.',
        },
        balanceSheetNote: {
          en: 'Mitigates COGS inflation without tying up working capital in speculative commodity stockpiling.',
          tr: 'Spekülatif hammadde stoklamasına nakit bağlamadan Satışların Maliyeti (SMM) enflasyonunu dengeler.',
        },
        termsUsed: ['pass-through-pricing', 'supply-chain-shock'],
      },
      {
        id: 'pool-cotton-b',
        label: 'B',
        title: {
          en: 'Hedge 6 months of cotton via Commodity Futures',
          tr: 'Emtia Vadeli İşlem Sözleşmeleriyle 6 aylık pamuk fiyatını sabitle',
        },
        description: {
          en: 'Post margin deposits to buy [[commodity-futures|Commodity Futures]] right now, insulating against a further spike above +25%.',
          tr: 'Fiyatların %25’in üzerine çıkma ihtimaline karşı teminat yatırarak 6 aylık [[commodity-futures|Emtia Vadeli İşlem]] pozisyonu al.',
        },
        effects: {
          liquidity: -10,
          profitability: 0,
          marketTrust: 5,
          risk: -10,
        },
        feedback: {
          en: 'Caps upside raw-material risk and gives predictable budgeting, though posting futures margin ties up cash at elevated post-spike prices.',
          tr: 'Hammadde maliyet riskine tavan koyar ve bütçe öngörülebilirliği sağlar; ancak yükseliş sonrası teminat yatırmak nakdi bir miktar bağlar.',
        },
        balanceSheetNote: {
          en: 'Exchange margin collateral reduces free liquidity temporarily while reducing gross-margin tail risk.',
          tr: 'Borsa teminatı serbest likiditeyi geçici olarak azaltır fakat brüt marjdaki kuyruk riskini sınırlar.',
        },
        termsUsed: ['commodity-futures'],
      },
    ],
  },
  {
    id: 'pool-inflation-accounting',
    categoryBadge: {
      en: 'FISCAL & ACCOUNTING',
      tr: 'VERGİ VE MUHASEBE',
    },
    triggerCondition: {
      type: 'default',
    },
    priority: 45,
    title: {
      en: 'Inflation Accounting & Real vs. Nominal Profit Audit',
      tr: 'Enflasyon Muhasebesi ve Reel Kâr Düzeltmesi',
    },
    description: {
      en: 'New [[inflation-accounting|Inflation Accounting]] rules take effect, exposing the wide gap between [[nominal-vs-real|Nominal vs. Real]] earnings. Without careful structuring of depreciation and export deductions, you risk paying cash corporate tax on illusory paper inventory gains.',
      tr: 'Yeni [[inflation-accounting|Enflasyon Muhasebesi]] düzenlemesi yürürlüğe girerek [[nominal-vs-real|Nominal ve Reel]] kâr arasındaki büyük farkı ortaya çıkarıyor. Amortisman ve ihracat indirimlerini doğru yapılandırmazsanız fiktif stok kârları üzerinden nakit kurumlar vergisi ödeme riski doğuyor.',
    },
    marketSignal: {
      en: 'REGULATORY: Inflation Adjustment Active · Cash Tax Shield Critical',
      tr: 'MEVZUAT: Enflasyon Düzeltmesi Devrede · Vergi Kalkanı Kritik',
    },
    terms: ['inflation-accounting', 'nominal-vs-real', 'tax-shield'],
    choices: [
      {
        id: 'pool-tax-a',
        label: 'A',
        title: {
          en: 'Hire Big-4 tax advisors to optimize legal Tax Shields & export credits',
          tr: 'Yasal Vergi Kalkanı ve ihracat teşvikleri için bağımsız vergi danışmanlığı al',
        },
        description: {
          en: 'Pay a modest advisory fee to properly restate fixed assets under [[inflation-accounting|Inflation Accounting]] and maximize lawful [[tax-shield|Tax Shield]] deductions.',
          tr: 'Makul bir danışmanlık bedeliyle duran varlıkları [[inflation-accounting|Enflasyon Muhasebesine]] uygun yeniden değerle ve yasal [[tax-shield|Vergi Kalkanını]] optimize et.',
        },
        effects: {
          liquidity: 10,
          profitability: 5,
          marketTrust: 10,
          risk: -10,
        },
        feedback: {
          en: 'Preserves real cash flow by eliminating phantom tax liabilities while giving banks clean, inflation-adjusted financial statements they trust.',
          tr: 'Fiktif vergi yükünü ortadan kaldırarak reel nakit akışını korur ve bankalara güven veren, enflasyondan arındırılmış şeffaf mali tablolar sunar.',
        },
        balanceSheetNote: {
          en: 'Higher restated depreciation builds a recurring non-cash Tax Shield that directly boosts Free Cash Flow.',
          tr: 'Yeniden değerlenen amortisman tutarları, nakit çıkışı gerektirmeyen bir Vergi Kalkanı oluşturarak Serbest Nakit Akışını doğrudan artırır.',
        },
        termsUsed: ['inflation-accounting', 'tax-shield', 'nominal-vs-real'],
      },
      {
        id: 'pool-tax-b',
        label: 'B',
        title: {
          en: 'Handle internally with minimal adjustments to maximize headline nominal profit',
          tr: 'Nominal kârı yüksek göstermek için asgari düzeltmeyle şirket içinde çöz',
        },
        description: {
          en: 'Save advisory fees and report higher nominal accounting earnings, accepting a larger cash tax outflow.',
          tr: 'Danışmanlık giderinden kaçın ve yüksek nominal muhasebe kârı raporla; buna karşılık daha yüksek nakit vergi çıkışını kabul et.',
        },
        effects: {
          liquidity: -15,
          profitability: -5,
          marketTrust: -5,
          risk: 10,
        },
        feedback: {
          en: 'Paper profits look flashy briefly, but paying real cash taxes on inflationary gains erodes actual liquidity and invites skepticism from seasoned lenders.',
          tr: 'Kâğıt üzerindeki kâr geçici olarak parlak görünse de enflasyonist kâr üzerinden gerçek nakit vergisi ödemek likiditeyi aşındırır.',
        },
        balanceSheetNote: {
          en: 'Confusing nominal accounting profit with real Free Cash Flow destroys cash value in high-inflation regimes.',
          tr: 'Yüksek enflasyon rejimlerinde nominal muhasebe kârını reel Serbest Nakit Akışı ile karıştırmak şirket değerini aşındırır.',
        },
        termsUsed: ['nominal-vs-real', 'inflation-accounting'],
      },
    ],
  },

  // ===== 6 ADDITIONAL DYNAMIC EVENT POOL CARDS (YEAR 2 & YEAR 3 DEPTH) =====
  {
    id: 'pool-fx-margin-call',
    categoryBadge: {
      en: 'DERIVATIVE MARGIN CALL',
      tr: 'TÜREV TEMİNAT ÇAĞRISI',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'liquidity',
      operator: '<',
      value: 40,
    },
    priority: 96,
    title: {
      en: 'FX Hedging Counterparty Friction & Margin Call',
      tr: 'Kur Koruması Karşı Taraf Gerilimi ve Teminat Çağrısı',
    },
    description: {
      en: 'Heightened FX volatility prompts your treasury bank to issue an intraday [[margin-call|Margin Call]], demanding higher cash [[derivative-collateral|Derivative Collateral]] on open currency contracts to mitigate [[counterparty-risk|Counterparty Risk]].',
      tr: 'Artan kur oynaklığı üzerine hazine bankanız [[counterparty-risk|Karşı Taraf Riskini]] sınırlamak gerekçesiyle gün içi [[margin-call|Teminat Tamamlama Çağrısı]] yaparak açık türev kontratlarınız için ek nakit [[derivative-collateral|Türev İşlem Teminatı]] talep ediyor.',
    },
    marketSignal: {
      en: 'TREASURY ALERT: FX Volatility Spike · Bank Margin Call Due T+1',
      tr: 'HAZİNE UYARISI: Kur Oynaklığı Arttı · T+1 Teminat Çağrısı',
    },
    terms: ['margin-call', 'derivative-collateral', 'counterparty-risk'],
    choices: [
      {
        id: 'pool-mcall-a',
        label: 'A',
        title: {
          en: 'Post EUR export receivables as non-cash collateral & diversify banks',
          tr: 'Nakit yerine EUR ihracat alacaklarını teminat göster ve bankaları çeşitlendir',
        },
        description: {
          en: 'Negotiate replacing cash [[derivative-collateral|Derivative Collateral]] with pledged European invoices while onboarding a second bank to cut [[counterparty-risk|Counterparty Risk]].',
          tr: 'Nakit [[derivative-collateral|Türev Teminatı]] yerine onaylı Avrupa faturalarını teminat göster ve [[counterparty-risk|Karşı Taraf Riskini]] düşürmek için ikinci banka limiti aç.',
        },
        effects: {
          liquidity: 5,
          profitability: -5,
          marketTrust: 10,
          risk: -10,
        },
        feedback: {
          en: 'Savvy treasury negotiation: posting receivable collateral keeps operating cash intact and reduces single-bank dependency.',
          tr: 'Ustaca bir hazine müzakeresi: Alacak teminatı operasyonel nakdi korur ve tek banka bağımlılığını azaltır.',
        },
        balanceSheetNote: {
          en: 'Preserves Cash balances while maintaining full economic FX hedge effectiveness.',
          tr: 'Nakit bakiyelerini korurken kur korumasının iktisadi etkinliğini eksiksiz sürdürür.',
        },
        termsUsed: ['derivative-collateral', 'counterparty-risk'],
      },
      {
        id: 'pool-mcall-b',
        label: 'B',
        title: {
          en: 'Unwind derivative hedges early to free blocked cash',
          tr: 'Bloke nakdi çözmek için türev koruma sözleşmelerini erken kapat',
        },
        description: {
          en: 'Close out open forwards immediately to avoid meeting the [[margin-call|Margin Call]], leaving upcoming currency flows exposed.',
          tr: '[[margin-call|Teminat Çağrısını]] karşılamamak için açık forward sözleşmelerini hemen kapat; yaklaşan döviz akışlarını korumasız bırak.',
        },
        effects: {
          liquidity: 15,
          profitability: -5,
          marketTrust: -10,
          risk: 15,
        },
        feedback: {
          en: 'Relieves immediate cash pressure, but breaking hedges during volatility exposes the balance sheet to sharp unhedged swings.',
          tr: 'Anlık nakit baskısını rahatlatır ancak oynak piyasada korumayı bozmak bilançoyu sert kur dalgalanmalarına açık bırakır.',
        },
        balanceSheetNote: {
          en: 'Boosts Cash today at the cost of higher mark-to-market earnings volatility.',
          tr: 'Bugün nakdi artırır fakat ileriye dönük kârlılık oynaklığını belirgin biçimde yükseltir.',
        },
        termsUsed: ['margin-call'],
      },
    ],
  },
  {
    id: 'pool-labor-union-strike',
    categoryBadge: {
      en: 'LABOR RELATIONS',
      tr: 'İŞGÜCÜ VE SENDİKA',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'profitability',
      operator: '>',
      value: 65,
    },
    priority: 88,
    title: {
      en: 'Labor Union Strike Threat Amid Record Export Profits',
      tr: 'Rekor İhracat Kârı Sonrası Sendika Grev Uyarısı',
    },
    description: {
      en: 'Seeing your strong export margins, the factory union demands an immediate mid-year wage bonus, threatening a work stoppage. You must balance [[unit-labor-cost|Unit Labor Cost]] discipline against [[labor-productivity|Labor Productivity]] and structured [[profit-sharing|Profit Sharing]].',
      tr: 'Güçlü ihracat kârlarınızı gören fabrika sendikası yıl ortasında ek ücret artışı talep ederek iş bırakma uyarısı yapıyor. [[unit-labor-cost|Birim İşgücü Maliyeti]] disiplinini [[labor-productivity|İşgücü Verimliliği]] ve [[profit-sharing|Kâr Paylaşımı]] ile dengelemelisiniz.',
    },
    marketSignal: {
      en: 'PLANT ALERT: Union Strike Notice (7 Days) · Record Export Margins',
      tr: 'TESİS UYARISI: 7 Günlük Grev Bildirimi · Yüksek İhracat Kârlılığı',
    },
    terms: ['labor-productivity', 'profit-sharing', 'unit-labor-cost'],
    choices: [
      {
        id: 'pool-labor-a',
        label: 'A',
        title: {
          en: 'Offer a productivity-linked variable Profit Sharing bonus',
          tr: 'Verimlilik hedeflerine bağlı değişken Kâr Paylaşımı primi öner',
        },
        description: {
          en: 'Avoid permanent base-wage inflation by tying quarterly bonuses to [[labor-productivity|Labor Productivity]] and quality KPIs via [[profit-sharing|Profit Sharing]].',
          tr: 'Kalıcı taban ücret artışı yerine çeyreklik primleri [[labor-productivity|İşgücü Verimliliği]] hedeflerine bağlayan [[profit-sharing|Kâr Paylaşımı]] modeli kur.',
        },
        effects: {
          liquidity: -5,
          profitability: -5,
          marketTrust: 15,
          risk: -10,
        },
        feedback: {
          en: 'Averts the strike constructively: variable profit sharing flexes automatically in downturns while motivating teams to cut defect rates and lift output per hour.',
          tr: 'Grevi yapıcı biçimde önler: Değişken kâr paylaşımı durgunluklarda otomatik esnerken ekipleri hata oranını düşürmeye ve verimliliğe teşvik eder.',
        },
        balanceSheetNote: {
          en: 'Converts fixed wage demands into variable compensation aligned with operating cash generation.',
          tr: 'Sabit ücret talebini faaliyet nakit akışıyla uyumlu değişken prim yapısına dönüştürür.',
        },
        termsUsed: ['profit-sharing', 'labor-productivity'],
      },
      {
        id: 'pool-labor-b',
        label: 'B',
        title: {
          en: 'Hold firm against mid-year adjustments to defend Unit Labor Cost',
          tr: 'Birim İşgücü Maliyetini korumak için yıl ortası zammını reddet',
        },
        description: {
          en: 'Refuse unscheduled wage concessions to protect [[unit-labor-cost|Unit Labor Cost]], risking a brief production slowdown.',
          tr: '[[unit-labor-cost|Birim İşgücü Maliyetini]] savunmak için plan dışı ücret artışını reddet ve kısa süreli üretim yavaşlamasını göze al.',
        },
        effects: {
          liquidity: -5,
          profitability: 5,
          marketTrust: -15,
          risk: 15,
        },
        macroEffects: {
          orderBacklogMonths: -0.4,
        },
        feedback: {
          en: 'Keeps base payroll flat, but a 5-day slowdown delays European shipments and damages workforce morale and ESG labor scores.',
          tr: 'Taban maaş yükünü sabit tutar ancak 5 günlük iş yavaşlatma Avrupa sevkiyatlarını geciktirir ve ESG işgücü puanını zedeler.',
        },
        balanceSheetNote: {
          en: 'Short-term wage savings are offset by delayed shipment revenues and higher operational disruption risk.',
          tr: 'Kısa vadeli ücret tasarrufu, geciken sevkiyat gelirleri ve artan operasyonel aksama riskiyle gölgelenir.',
        },
        termsUsed: ['unit-labor-cost'],
      },
    ],
  },
  {
    id: 'pool-port-logistics',
    categoryBadge: {
      en: 'GLOBAL LOGISTICS SHOCK',
      tr: 'KÜRESEL LOJİSTİK ŞOKU',
    },
    triggerCondition: {
      type: 'default',
    },
    priority: 52,
    title: {
      en: 'Red Sea Shipping Rerouting & Port Logistics Congestion',
      tr: 'Kızıldeniz Rota Değişikliği ve Liman Lojistik Darboğazı',
    },
    description: {
      en: 'Geopolitical maritime rerouting creates a severe [[supply-chain-bottleneck|Supply Chain Bottleneck]], adding 21 days to European and US delivery schedules. Under delivered [[incoterms|Incoterms (FOB vs. CIF)]], delayed arrival pushes back [[revenue-recognition|Revenue Recognition]] and export cash collection.',
      tr: 'Jeopolitik deniz yolu değişiklikleri ağır bir [[supply-chain-bottleneck|Tedarik Zinciri Darboğazı]] yaratarak Avrupa ve ABD teslimatlarına 21 gün ekliyor. Mevcut [[incoterms|Uluslararası Teslim Şekilleri (FOB / CIF)]] nedeniyle geciken varışlar [[revenue-recognition|Hasılat Muhasebeleştirilmesini]] ve tahsilatı öteliyor.',
    },
    marketSignal: {
      en: 'MACRO LOGISTICS: Sea Transit +21 Days · Container Freight +45%',
      tr: 'MAKRO LOJİSTİK: Deniz Taşımacılığı +21 Gün · Konteyner Navlunu +%45',
    },
    terms: ['revenue-recognition', 'incoterms', 'supply-chain-bottleneck'],
    choices: [
      {
        id: 'pool-port-a',
        label: 'A',
        title: {
          en: 'Renegotiate contracts toward FOB & shift urgent EU loads to road freight',
          tr: 'Sözleşmeleri FOB teslimine yaklaştır ve acil AB yüklerini karayoluna kaydır',
        },
        description: {
          en: 'Amend [[incoterms|Incoterms (FOB vs. CIF)]] so [[revenue-recognition|Revenue Recognition]] triggers at the Turkish port while using intermodal trucks for urgent EU retail drops.',
          tr: '[[revenue-recognition|Gelir Tanımanın]] Türk limanında gerçekleşmesi için [[incoterms|FOB Teslim]] şartını müzakere et ve acil AB sevkiyatlarını karayoluna aktar.',
        },
        effects: {
          liquidity: 10,
          profitability: -5,
          marketTrust: 10,
          risk: -10,
        },
        feedback: {
          en: 'Smart near-shore advantage: shifting European deliveries to overland intermodal trucks bypasses maritime bottlenecks and keeps retail shelves stocked on time.',
          tr: 'Akıllı yakın tedarik avantajı: Avrupa sevkiyatlarını karayolu/intermodal hatta kaydırmak deniz darboğazını aşar ve mağaza raflarını zamanında besler.',
        },
        balanceSheetNote: {
          en: 'Accelerates Revenue Recognition and reduces goods-in-transit inventory exposure.',
          tr: 'Hasılat Muhasebeleştirilmesini hızlandırır ve yoldaki stok riskini azaltır.',
        },
        termsUsed: ['incoterms', 'revenue-recognition'],
      },
      {
        id: 'pool-port-b',
        label: 'B',
        title: {
          en: 'Keep existing CIF sea routes and absorb the 21-day delay',
          tr: 'Mevcut CIF deniz rotasını koru ve 21 günlük gecikmeyi kabullen',
        },
        description: {
          en: 'Avoid higher overland trucking costs and let shipments wait out the [[supply-chain-bottleneck|Supply Chain Bottleneck]] on ocean vessels.',
          tr: 'Daha yüksek karayolu maliyetinden kaçın ve sevkiyatların deniz yolundaki [[supply-chain-bottleneck|Tedarik Zinciri Darboğazını]] aşmasını bekle.',
        },
        effects: {
          liquidity: -15,
          profitability: 0,
          marketTrust: -10,
          risk: 10,
        },
        feedback: {
          en: 'Saves freight expense on paper, but a 3-week revenue and cash delay squeezes quarter-end working capital and frustrates buyers.',
          tr: 'Kâğıt üzerinde navlun tasarrufu sağlar ancak 3 haftalık gelir ve tahsilat gecikmesi çeyrek sonu işletme sermayesini sıkıştırır.',
        },
        balanceSheetNote: {
          en: 'Extends Days Inventory/Receivables Outstanding right across the quarter-end reporting cutoff.',
          tr: 'Çeyrek sonu bilanço kapanışında stok ve alacak tahsil sürelerini uzatarak nakit akışını zayıflatır.',
        },
        termsUsed: ['supply-chain-bottleneck', 'revenue-recognition'],
      },
    ],
  },
  {
    id: 'pool-cyber-erp-outage',
    categoryBadge: {
      en: 'CYBER & OPERATIONAL RISK',
      tr: 'SİBER VE OPERASYONEL RİSK',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'risk',
      operator: '>',
      value: 60,
    },
    priority: 92,
    title: {
      en: 'Ransomware Attack Freezes ERP & Invoicing Systems',
      tr: 'Fidye Yazılımı Saldırısı ERP ve Faturalama Sistemlerini Dondurdu',
    },
    description: {
      en: 'A ransomware intrusion triggers acute [[operational-risk|Operational Risk]], locking ERP invoicing and customs dispatch records for 72 hours during peak quarter-end closing. Your CIO asks whether to activate a full [[business-continuity|Business Continuity]] rebuild and harden [[internal-controls|Internal Controls]].',
      tr: 'Bir fidye yazılımı saldırısı ciddi bir [[operational-risk|Operasyonel Risk]] doğurarak çeyrek kapanışında ERP faturalama ve gümrük kayıtlarını 72 saatliğine kilitliyor. IT direktörünüz kapsamlı bir [[business-continuity|İş Sürekliliği]] kurtarma süreci ve güçlendirilmiş [[internal-controls|İç Kontrol Sistemleri]] için onay bekliyor.',
    },
    marketSignal: {
      en: 'CRITICAL IT ALERT: ERP Locked 72h · Quarter-End Closing Disrupted',
      tr: 'KRİTİK BT UYARISI: ERP 72 Saat Kilitli · Çeyrek Kapanışı Aksadı',
    },
    terms: ['operational-risk', 'business-continuity', 'internal-controls'],
    choices: [
      {
        id: 'pool-cyber-a',
        label: 'A',
        title: {
          en: 'Refuse ransom; fund full cloud recovery & hardened Internal Controls',
          tr: 'Fidyeyi reddet; temiz bulut kurtarma ve güçlendirilmiş İç Kontrol yatırımı yap',
        },
        description: {
          en: 'Rebuild from offline backups, disclose transparently to banks, and upgrade [[business-continuity|Business Continuity]] and [[internal-controls|Internal Controls]] permanently.',
          tr: 'Çevrimdışı yedeklerden temiz kurulum yap, bankaları şeffaf biçimde bilgilendir ve [[business-continuity|İş Sürekliliği]] ile [[internal-controls|İç Kontrolleri]] kalıcı olarak güçlendir.',
        },
        effects: {
          liquidity: -10,
          profitability: -5,
          marketTrust: 10,
          risk: -15,
        },
        feedback: {
          en: 'Exemplary crisis governance: refusing ransom and upgrading internal controls earns auditor and bank respect while sharply reducing future operational vulnerability.',
          tr: 'Örnek bir kriz yönetimi: Fidyeyi reddedip iç kontrolleri yenilemek denetçi ve bankaların saygısını kazanır, gelecekteki operasyonel kırılganlığı sert biçimde azaltır.',
        },
        balanceSheetNote: {
          en: 'One-time cybersecurity remediation expense prevents catastrophic legal exposure and strengthens IPO/PE audit readiness.',
          tr: 'Tek seferlik siber güvenlik iyileştirme gideri, büyük hukuki riskleri önler ve halka arz/özel sermaye denetim hazırlığını güçlendirir.',
        },
        termsUsed: ['business-continuity', 'internal-controls'],
      },
      {
        id: 'pool-cyber-b',
        label: 'B',
        title: {
          en: 'Patch servers quickly & keep incident quiet to avoid closing delays',
          tr: 'Kapanışı geciktirmemek için hızlı yama yap ve olayı sessizce kapat',
        },
        description: {
          en: 'Minimize immediate IT expenditure and resume manual invoicing without a comprehensive forensic overhaul of [[internal-controls|Internal Controls]].',
          tr: 'Acil BT harcamasını düşük tut ve kapsamlı [[internal-controls|İç Kontrol]] yenilemesi yapmadan manuel faturalamayla devam et.',
        },
        effects: {
          liquidity: 0,
          profitability: 0,
          marketTrust: -15,
          risk: 15,
        },
        feedback: {
          en: 'Avoids immediate cash outlay, but leaving unpatched vulnerabilities and hiding operational incidents creates severe compliance and repeat-attack risk.',
          tr: 'Anlık nakit çıkışını erteler ancak güvenlik açıklarını kökten kapatmamak ve olayı gizlemek ağır mevzuat ve tekrar saldırı riski yaratır.',
        },
        balanceSheetNote: {
          en: 'Unresolved operational risk raises audit qualification danger during future financing reviews.',
          tr: 'Çözülmemiş operasyonel risk, gelecekteki finansman incelemelerinde denetim şartı riskini artırır.',
        },
        termsUsed: ['operational-risk', 'internal-controls'],
      },
    ],
  },
  {
    id: 'pool-export-incentive-grant',
    categoryBadge: {
      en: 'GREEN EXPORT GRANT',
      tr: 'YEŞİL İHRACAT HİBESİ',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'marketTrust',
      operator: '>',
      value: 60,
    },
    requiredFlag: 'green_certified',
    priority: 98,
    title: {
      en: 'Ministry of Trade Awards Non-Dilutive Green Export Grant',
      tr: 'Ticaret Bakanlığından Geri Ödemesiz Yeşil İhracat Teşvik Hibesi',
    },
    description: {
      en: 'Because of your verified green certification and high institutional standing, you qualify for a Ministry of Trade [[export-subsidy|Export Subsidy]]—reimbursing 30% of certification and solar costs as [[non-dilutive-capital|Non-Dilutive Capital]] and boosting project [[net-present-value|Net Present Value]].',
      tr: 'Doğrulanmış yeşil sertifikasyonunuz ve yüksek kurumsal itibarınız sayesinde Ticaret Bakanlığı’nın sertifikasyon ve güneş enerjisi maliyetlerinin %30’unu karşılayan [[export-subsidy|İhracat Teşvik Hibesine]] hak kazandınız; bu [[non-dilutive-capital|Hisse Sulandırmayan Sermaye]] projenin [[net-present-value|Net Bugünkü Değerini (NPV)]] sıçratıyor.',
    },
    marketSignal: {
      en: 'WINDFALL GRANT: 30% Green Cost Reimbursement · Zero Debt / Zero Dilution',
      tr: 'HİBE FIRSATI: %30 Yeşil Yatırım Geri Ödemesi · Sıfır Borç / Sıfır Sulandırma',
    },
    terms: ['export-subsidy', 'non-dilutive-capital', 'net-present-value'],
    choices: [
      {
        id: 'pool-grant-a',
        label: 'A',
        title: {
          en: 'Claim the grant & channel cash into debt reduction and liquidity reserve',
          tr: 'Hibeyi tahsil et; nakdi borç azaltımı ve likidite rezervine yönlendir',
        },
        description: {
          en: 'Capture the full [[export-subsidy|Export Subsidy]] as [[non-dilutive-capital|Non-Dilutive Capital]] to immediately fortify cash reserves and lower balance-sheet risk.',
          tr: '[[export-subsidy|İhracat Teşvik Hibesini]] doğrudan [[non-dilutive-capital|Hisse Sulandırmayan Sermaye]] olarak bilançoya al; nakit rezervlerini güçlendir ve riski düşür.',
        },
        effects: {
          liquidity: 20,
          profitability: 10,
          marketTrust: 10,
          risk: -10,
        },
        macroEffects: {
          debtToEquity: -0.08,
        },
        feedback: {
          en: 'Peak CFO payoff from proactive green investment: free non-dilutive grant cash directly lifts liquidity, net profit, and investor confidence.',
          tr: 'Proaktif yeşil yatırımın en yüksek getirisi: Geri ödemesiz hibe nakdi doğrudan likiditeyi, net kârı ve yatırımcı güvenini sıçratır.',
        },
        balanceSheetNote: {
          en: 'Non-dilutive subsidy directly improves project Net Present Value (NPV) and strengthens Free Cash Flow.',
          tr: 'Hisse sulandırmayan hibe doğrudan projenin Net Bugünkü Değerini (NPV) ve Serbest Nakit Akışını güçlendirir.',
        },
        termsUsed: ['export-subsidy', 'non-dilutive-capital', 'net-present-value'],
      },
      {
        id: 'pool-grant-b',
        label: 'B',
        title: {
          en: 'Reinvest grant proceeds into a second solar & R&D phase',
          tr: 'Hibe gelirini ikinci faz GES ve sürdürülebilir kumaş Ar-Ge’sine yatır',
        },
        description: {
          en: 'Multiply the positive [[net-present-value|Net Present Value]] by deploying the subsidy into high-margin organic technical fabrics.',
          tr: 'Pozitif [[net-present-value|Net Bugünkü Değeri]] büyütmek için hibe kaynağını yüksek marjlı organik teknik kumaş Ar-Ge’sine aktar.',
        },
        effects: {
          liquidity: 5,
          profitability: 20,
          marketTrust: 10,
          risk: -5,
        },
        macroEffects: {
          orderBacklogMonths: 0.6,
        },
        feedback: {
          en: 'Compounds your sustainability moat: re-deploying grant funds into R&D expands future operating margins and differentiates you from low-cost Asian rivals.',
          tr: 'Sürdürülebilirlik avantajınızı büyütür: Hibe kaynağını Ar-Ge’ye yönlendirmek gelecek faaliyet marjlarını genişletir ve Asyalı rakiplerden ayrıştırır.',
        },
        balanceSheetNote: {
          en: 'Funds high-ROIC intangible and green asset growth using zero-cost public capital.',
          tr: 'Sıfır maliyetli kamu teşvikiyle yüksek ROIC’li yeşil ve yenilikçi varlık büyümesini finanse eder.',
        },
        termsUsed: ['net-present-value', 'export-subsidy'],
      },
    ],
  },
  {
    id: 'pool-sovereign-credit-upgrade',
    categoryBadge: {
      en: 'SOVEREIGN MACRO TAILWIND',
      tr: 'ÜLKE RİSKİ İYİLEŞMESİ',
    },
    triggerCondition: {
      type: 'default',
    },
    priority: 48,
    title: {
      en: 'Sovereign Credit Upgrade Cuts Country CDS by 150 bps',
      tr: 'Ülke Kredi Notu Artışı CDS Primini 150 Baz Puan Düşürdü',
    },
    description: {
      en: 'International rating agencies upgrade sovereign debt on improving reserves, compressing Turkey’s 5-year [[cds-spread|CDS Spread]] by 150 bps. Lower [[sovereign-risk|Sovereign Risk]] slashes cross-border [[yield-spread|Yield Spread]] quotes for top-tier exporters.',
      tr: 'Uluslararası derecelendirme kuruluşlarının ülke kredi notunu artırmasıyla 5 yıllık [[cds-spread|CDS Primi]] 150 baz puan geriliyor. Düşen [[sovereign-risk|Ülke Riski]], birinci sınıf ihracatçılar için yurt dışı borçlanma [[yield-spread|Getiri Farklarını (Spread)]] hızla daraltıyor.',
    },
    marketSignal: {
      en: 'MACRO TAILWIND: Sovereign Upgrade · 5Y CDS -150 bps · Foreign Spreads Tightening',
      tr: 'MAKRO RÜZGÂR: Ülke Not Artışı · 5Y CDS -150 bp · Dış Borçlanma Marjı Daraldı',
    },
    terms: ['cds-spread', 'sovereign-risk', 'yield-spread'],
    choices: [
      {
        id: 'pool-cds-a',
        label: 'A',
        title: {
          en: 'Lock in a 3-year low-spread syndicated export credit line',
          tr: 'Daralan spread ile 3 yıl vadeli düşük maliyetli ihracat kredi limiti kilitle',
        },
        description: {
          en: 'Capitalize on the tighter [[yield-spread|Yield Spread]] and lower [[cds-spread|CDS Spread]] to secure standby multi-year international liquidity.',
          tr: 'Daralan [[yield-spread|Faiz Marjı]] ve düşen [[cds-spread|CDS Primini]] değerlendirerek 3 yıl vadeli uluslararası hazır kredi hattı kilitle.',
        },
        effects: {
          liquidity: 15,
          profitability: 10,
          marketTrust: 10,
          risk: -10,
        },
        macroEffects: {
          debtToEquity: -0.05,
        },
        feedback: {
          en: 'Proactive capital-markets execution: locking in compressed spreads during a sovereign tailwind reduces WACC and ensures long-term liquidity security.',
          tr: 'Proaktif sermaye piyasası hamlesi: Ülke risk priminin gerilediği dönemde daralan marjları kilitlemek sermaye maliyetini düşürür ve uzun vadeli likidite güvencesi sağlar.',
        },
        balanceSheetNote: {
          en: 'Replaces higher-cost domestic funding with tighter-spread international facilities, boosting Interest Coverage.',
          tr: 'Yüksek maliyetli yerel fonlamayı daha dar marjlı uluslararası limitlerle ikame ederek Faiz Karşılama Oranını iyileştirir.',
        },
        termsUsed: ['cds-spread', 'yield-spread'],
      },
      {
        id: 'pool-cds-b',
        label: 'B',
        title: {
          en: 'Keep current debt profile & focus purely on organic cash generation',
          tr: 'Mevcut borç yapısını koru ve tamamen organik nakit üretimine odaklan',
        },
        description: {
          en: 'Enjoy the lower [[sovereign-risk|Sovereign Risk]] environment and improving buyer confidence without signing new cross-border loan agreements.',
          tr: 'Yeni dış kredi sözleşmesi imzalamadan düşen [[sovereign-risk|Ülke Riski]] ortamının ve artan alıcı güveninin keyfini çıkar.',
        },
        effects: {
          liquidity: 5,
          profitability: 5,
          marketTrust: 5,
          risk: -5,
        },
        feedback: {
          en: 'Steady, zero-friction approach: benefits moderately from improved macro sentiment without adding administrative complexity.',
          tr: 'Sade ve zahmetsiz yaklaşım: Ek finansal karmaşıklık yaratmadan iyileşen makro iklimden ölçülü fayda sağlar.',
        },
        balanceSheetNote: {
          en: 'Maintains a clean, conservative debt footprint while benefiting passively from lower country risk.',
          tr: 'Daha düşük ülke riskinin pasif avantajından yararlanırken sade ve muhafazakâr borç profilini korur.',
        },
        termsUsed: ['sovereign-risk'],
      },
    ],
  },
];

// ============================================================================
// END-OF-QUARTER BOARD ALLOCATION STANCES
// ============================================================================
const SCENARIO_1_QUARTERLY_STANCES: QuarterlyStance[] = [
  {
    id: 'stance-debt-paydown',
    code: 'STANCE-01 // DELEVERAGE',
    title: {
      en: 'Aggressive Debt Paydown',
      tr: 'Agresif Borç Azaltımı',
    },
    description: {
      en: 'Sweep excess cash toward principal repayment to strengthen credit standing and lower interest exposure.',
      tr: 'Kredi itibarını güçlendirmek ve faiz yükünü azaltmak için fazla nakdi anapara ödemesine yönlendir.',
    },
    effects: {
      liquidity: -5,
      profitability: 0,
      marketTrust: 5,
      risk: -10,
    },
    macroEffects: {
      debtToEquity: -0.1,
    },
    modifier: {
      id: 'mod-debt-paydown',
      label: {
        en: 'Deleveraging Shield (-5 Risk next Q)',
        tr: 'Borç Azaltım Kalkanı (Sonraki Çeyrek -5 Risk)',
      },
      description: {
        en: 'Lower debt service cushions Risk Exposure by -5 on your next core decision.',
        tr: 'Azalan borç yükü bir sonraki ana kararınızda Risk Seviyesini -5 puan hafifletir.',
      },
      nextQuarterBonus: {
        risk: -5,
      },
    },
  },
  {
    id: 'stance-wc-buffer',
    code: 'STANCE-02 // TREASURY',
    title: {
      en: 'Working Capital Buffer',
      tr: 'İşletme Sermayesi Tamponu',
    },
    description: {
      en: 'Tighten receivables collection and hold liquid T-bills/EUR cash reserves against sudden macro shocks.',
      tr: 'Ani makro şoklara karşı tahsilat disiplinini sıkılaştır ve likit EUR/nakit tamponu oluştur.',
    },
    effects: {
      liquidity: 10,
      profitability: -5,
      marketTrust: 0,
      risk: -5,
    },
    macroEffects: {
      debtToEquity: -0.03,
    },
    modifier: {
      id: 'mod-wc-buffer',
      label: {
        en: 'Liquidity Cushion (+5 Liquidity next Q)',
        tr: 'Likidite Tamponu (Sonraki Çeyrek +5 Nakit)',
      },
      description: {
        en: 'Liquid reserves add a +5 Liquidity cushion to your next core quarter event.',
        tr: 'Hazır nakit tamponu bir sonraki ana çeyrek kararınıza +5 Nakit Akışı desteği sağlar.',
      },
      nextQuarterBonus: {
        liquidity: 5,
      },
    },
  },
  {
    id: 'stance-rd-export',
    code: 'STANCE-03 // GROWTH',
    title: {
      en: 'R&D & Export Expansion',
      tr: 'Ar-Ge ve İhracat Genişlemesi',
    },
    description: {
      en: 'Invest in technical fabrics, EU/US trade fairs, and sample lines to grow higher-margin export orders.',
      tr: 'Daha yüksek marjlı ihracat siparişleri kazanmak için teknik kumaş Ar-Ge’sine ve fuarlara yatırım yap.',
    },
    effects: {
      liquidity: -10,
      profitability: 10,
      marketTrust: 5,
      risk: 5,
    },
    macroEffects: {
      orderBacklogMonths: 0.5,
    },
    modifier: {
      id: 'mod-rd-export',
      label: {
        en: 'Export Momentum (+5 Profitability next Q)',
        tr: 'İhracat İvmesi (Sonraki Çeyrek +5 Kârlılık)',
      },
      description: {
        en: 'New high-value export lines add +5 Profitability to your next core quarter event.',
        tr: 'Katma değerli yeni koleksiyonlar bir sonraki ana çeyrekte +5 Kârlılık katkısı sağlar.',
      },
      nextQuarterBonus: {
        profitability: 5,
      },
    },
  },
  {
    id: 'stance-cost-defense',
    code: 'STANCE-04 // EFFICIENCY',
    title: {
      en: 'Cost Cutting & Margin Defense',
      tr: 'Maliyet Kısma ve Marj Savunması',
    },
    description: {
      en: 'Trim SG&A overhead, renegotiate logistics contracts, and optimize fabric cutting waste across lines.',
      tr: 'Genel yönetim giderlerini kıs, lojistik kontratlarını yenile ve üretim hatlarında kumaş firesini azalt.',
    },
    effects: {
      liquidity: 5,
      profitability: 10,
      marketTrust: -5,
      risk: 0,
    },
    macroEffects: {
      orderBacklogMonths: -0.1,
    },
    modifier: {
      id: 'mod-cost-defense',
      label: {
        en: 'Lean Ops (+5 Profitability next Q)',
        tr: 'Yalın Operasyon (Sonraki Çeyrek +5 Kârlılık)',
      },
      description: {
        en: 'Streamlined overhead adds +5 Profitability to your next core quarter event.',
        tr: 'Yalınlaştırılan gider yapısı bir sonraki ana çeyrek kararınıza +5 Kârlılık desteği sağlar.',
      },
      nextQuarterBonus: {
        profitability: 5,
      },
    },
  },
];

// ============================================================================
// SCENARIOS CATALOG
// ============================================================================
const RAW_SCENARIOS: Scenario[] = [
  {
    id: 'fx-shock-textile-exporter',
    code: 'CASE-01 // 3-YEAR MACRO & TREASURY ENGINE',
    title: {
      en: 'The FX Shock & Textile Exporter Crisis',
      tr: 'Kur Şoku ve Tekstil İhracatçısı Krizi',
    },
    subtitle: {
      en: 'Steer an exporting manufacturer across multi-year currency shocks, branching pathways, dynamic market crises, and quarterly board allocations.',
      tr: 'Çok yıllı kur şokları, dallanan stratejik yollar, dinamik piyasa krizleri ve çeyreklik yönetim kurulu kararları boyunca ihracatçı bir sanayi şirketini yönetin.',
    },
    role: {
      en: 'CFO · Mid-Sized Turkish Textile Exporter',
      tr: 'CFO · Orta Ölçekli Türk Tekstil İhracatçısı',
    },
    companyContext: {
      en: 'Anatolia Apparel A.Ş. imports raw cotton priced in USD, exports finished garments to Europe in EUR (60-day terms), and pays factory wages and overhead in TRY.',
      tr: 'Anatolia Apparel A.Ş., ham pamuğu USD ile ithal ediyor, bitmiş hazır giyim ürünlerini Avrupa’ya 60 gün vadeli EUR ile ihraç ediyor ve fabrika maaşları ile genel giderlerini TRY ile ödüyor.',
    },
    difficulty: 'Intermediate',
    difficultyTr: 'Orta Düzey',
    difficultyLevel: 3,
    playerTitlePrefix: {
      en: 'CFO',
      tr: 'CFO',
      az: 'CFO',
    },
    estimatedMinutes: 40,
    themeId: 'corporate-cfo',
    totalHorizonQuarters: 12,
    archetypeProfile: 'cfo',
    scoreLabel: {
      en: '3-Year CFO Score',
      tr: '3 Yıllık CFO Skoru',
    },
    metricLabels: {
      liquidity: {
        en: 'Liquidity',
        tr: 'Nakit Akışı',
        shortEn: 'LIQ',
        shortTr: 'NAK',
      },
      profitability: {
        en: 'Profitability',
        tr: 'Kârlılık',
        shortEn: 'PROF',
        shortTr: 'KÂR',
      },
      marketTrust: {
        en: 'Market Trust',
        tr: 'Piyasa Güveni',
        shortEn: 'TRUST',
        shortTr: 'GÜV',
      },
      risk: {
        en: 'Risk Exposure',
        tr: 'Risk Seviyesi',
        shortEn: 'RISK',
        shortTr: 'RİSK',
        collapseHintEn: '100 = Collapse',
        collapseHintTr: '100 = Çöküş',
      },
    },
    macroIndicators: [
      {
        key: 'usdTry',
        label: { en: 'USD/TRY Rate', tr: 'USD/TRY Kuru' },
        shortLabel: { en: 'USD/TRY', tr: 'USD/TRY' },
        prefix: '₺',
        decimals: 2,
        colorRule: 'amber',
        min: 1,
      },
      {
        key: 'policyRate',
        label: { en: 'Policy Rate', tr: 'Politika Faizi' },
        shortLabel: { en: 'RATE', tr: 'FAİZ' },
        suffix: { en: '%', tr: '%' },
        decimals: 1,
        colorRule: 'neutral',
        min: 0,
      },
      {
        key: 'debtToEquity',
        label: { en: 'Debt-to-Equity', tr: 'Borç / Özsermaye' },
        shortLabel: { en: 'D/E', tr: 'B/Ö' },
        suffix: { en: 'x', tr: 'x' },
        decimals: 2,
        colorRule: 'highBad',
        warnAbove: 1.15,
        goodBelow: 0.75,
        min: 0.05,
      },
      {
        key: 'orderBacklogMonths',
        label: { en: 'Order Backlog', tr: 'Sipariş Defteri' },
        shortLabel: { en: 'BACKLOG', tr: 'SİPARİŞ' },
        suffix: { en: 'm', tr: ' Ay' },
        decimals: 1,
        colorRule: 'neutral',
        min: 0.2,
      },
    ],
    keyConcepts: [
      'fx-exposure',
      'forward-contract',
      'working-capital',
      'factoring',
      'price-elasticity',
      'monetary-tightening',
      'cbam',
      'distressed-asset',
      'ev-ebitda-multiple',
      'roic',
    ],
    initialMetrics: {
      liquidity: 50,
      profitability: 50,
      marketTrust: 50,
      risk: 40,
    },
    initialMacro: {
      usdTry: 34.2,
      policyRate: 42.5,
      debtToEquity: 0.85,
      orderBacklogMonths: 4.2,
    },
    quarters: [
      ...SCENARIO_1_YEAR_1_QUARTERS,
      ...SCENARIO_1_YEAR_2_QUARTERS,
      ...SCENARIO_1_YEAR_3_QUARTERS,
    ],
    eventPool: SCENARIO_1_EVENT_POOL,
    quarterlyStances: SCENARIO_1_QUARTERLY_STANCES,
    flagDirectory: {
      hedged_fx: {
        label: { en: 'FX Hedged', tr: 'Kur Korunmalı' },
        tone: 'positive',
      },
      cash_depleted: {
        label: { en: 'Spot Cash Depleted', tr: 'Spot Nakit Azaldı' },
        tone: 'warning',
      },
      unhedged_gamble: {
        label: { en: 'Unhedged FX Gamble', tr: 'Açık Kur Pozisyonu' },
        tone: 'warning',
      },
      used_factoring: {
        label: { en: 'Export Factoring', tr: 'İhracat Faktoringi' },
        tone: 'neutral',
      },
      took_try_loan: {
        label: { en: 'Floating TRY Loan', tr: 'Değişken TRY Kredi' },
        tone: 'warning',
      },
      delayed_suppliers: {
        label: { en: 'Delayed Suppliers', tr: 'Geciken Tedarikçi' },
        tone: 'warning',
      },
      german_volume_locked: {
        label: { en: 'German Volume Locked', tr: 'Alman Hacim Kilitli' },
        tone: 'positive',
      },
      lost_german_client: {
        label: { en: 'Lost German Client', tr: 'Alman Müşteri Kaybı' },
        tone: 'warning',
      },
      fast_cash_cycle: {
        label: { en: '15D Fast Cash Cycle', tr: '15 Gün Hızlı Tahsilat' },
        tone: 'positive',
      },
      conservative_y2: {
        label: { en: 'Conservative Y2 Path', tr: 'Muhafazakâr Y2 Rotası' },
        tone: 'positive',
      },
      us_expansion_y2: {
        label: { en: 'North America Pivot', tr: 'Kuzey Amerika Açılımı' },
        tone: 'neutral',
      },
      jv_restructure_y2: {
        label: { en: 'Supplier JV Restructure', tr: 'Tedarikçi JV Yapısı' },
        tone: 'positive',
      },
      collateral_pledged: {
        label: { en: 'Plant Collateralized', tr: 'Tesis İpotekli' },
        tone: 'warning',
      },
      esg_certified: {
        label: { en: 'ESG Green Upgrade', tr: 'ESG Yeşil Dönüşüm' },
        tone: 'positive',
      },
      green_certified: {
        label: { en: 'CBAM Green Certified', tr: 'SKDM Yeşil Sertifikalı' },
        tone: 'positive',
      },
      acquired_rival: {
        label: { en: 'Acquired Bursa Rival', tr: 'Bursa Rakibi Satın Alındı' },
        tone: 'neutral',
      },
      pe_backed: {
        label: { en: 'European PE Backed', tr: 'Avrupa Özel Sermaye Destekli' },
        tone: 'positive',
      },
      ipo_track: {
        label: { en: 'IPO Preparation Track', tr: 'Halka Arz (IPO) Rotası' },
        tone: 'neutral',
      },
    },
    failStates: {
      liquidity: {
        metric: 'liquidity',
        code: 'ERR_LIQUIDITY_DEPLETION',
        headline: {
          en: 'Liquidity Collapse — Technical Default',
          tr: 'Likidite Çöküşü — Teknik Temerrüt',
        },
        economicReason: {
          en: 'Your cash reserves dropped to zero before export receivables cleared. Even with profitable orders on the books, inability to meet immediate payroll, tax, and supplier obligations forced an emergency operational halt and bank restructuring.',
          tr: 'İhracat alacaklarınız tahsil edilmeden nakit rezervleriniz sıfırlandı. Defterlerinizde kârlı siparişler olsa bile acil maaş, vergi ve tedarikçi ödemelerini karşılayamamanız, faaliyetlerin durmasına ve bankalarla acil yapılandırma sürecine yol açtı.',
        },
        remediationTip: {
          en: 'In emerging-market macro shocks, protect your Cash Conversion Cycle early: use Working Capital Buffer stances or 15-day settlement trade-offs before liquidity drops below 35.',
          tr: 'Gelişmekte olan piyasa şoklarında Nakit Dönüşüm Süresini erken koruyun: Likidite 35’in altına inmeden İşletme Sermayesi Tamponu duruşu veya 15 gün vade anlaşmalarını kullanın.',
        },
      },
      profitability: {
        metric: 'profitability',
        code: 'ERR_MARGIN_INSOLVENCY',
        headline: {
          en: 'Structural Margin Collapse — Board Removal',
          tr: 'Yapısal Kârlılık Çöküşü — Görevden Alınma',
        },
        economicReason: {
          en: 'Unhedged FX losses, floating interest repricing, and steep price concessions wiped out your operating margins. With sustained negative net income eroding shareholder equity, the Board voted to replace the CFO.',
          tr: 'Korunmasız kur zararları, değişken faiz yeniden fiyatlaması ve ağır fiyat tavizleri faaliyet kâr marjınızı tamamen eritti. Sürekli zarar yazılması özsermayeyi tükettiği için Yönetim Kurulu görev değişimine gitti.',
        },
        remediationTip: {
          en: 'Balance short-term liquidity fixes with unit economics: hedge currency mismatches and pair defensive quarters with Cost Cutting or Export Expansion stances.',
          tr: 'Kısa vadeli likidite çözümlerini birim ekonomisiyle dengeleyin: Kur uyumsuzluğunu hedge edin ve savunma çeyreklerini Maliyet Kısma veya İhracat Genişlemesi duruşlarıyla destekleyin.',
        },
      },
      marketTrust: {
        metric: 'marketTrust',
        code: 'ERR_CREDIBILITY_FREEZE',
        headline: {
          en: 'Market Trust Evaporated — Credit & Supply Freeze',
          tr: 'Piyasa Güveni Çöktü — Kredi ve Tedarik Ambargosu',
        },
        economicReason: {
          en: 'Supplier payment delays, defective shipment penalties, and adversarial buyer policies destroyed institutional credibility. Banks revoked credit lines and vendors switched to cash-in-advance terms.',
          tr: 'Tedarikçi ödemelerinin aksatılması, kusurlu sevkiyat cezaları ve sert müşteri politikaları kurumsal itibarınızı sıfırladı. Bankalar kredi limitlerini iptal etti, tedarikçiler ise yalnızca peşin çalışmaya geçti.',
        },
        remediationTip: {
          en: 'Market trust is an invisible credit line: avoid delaying suppliers when possible, and keep Market Trust above 65 to unlock preferential ESG financing.',
          tr: 'Piyasa güveni görünmez bir kredi limitidir: Mümkün oldukça tedarikçi ödemelerini geciktirmeyin ve avantajlı ESG finansmanı için Piyasa Güvenini 65’in üzerinde tutun.',
        },
      },
      risk: {
        metric: 'risk',
        code: 'ERR_SYSTEMIC_RISK_BREACH',
        headline: {
          en: 'Risk Threshold Breached (100/100) — Solvency Failure',
          tr: 'Risk Sınırı Aşıldı (100/100) — Ödeme Gücü Krizi',
        },
        economicReason: {
          en: 'Compounding unhedged FX exposure, floating short-term leverage, and aggressive expansion during a 500 bps rate-hike cycle pushed balance-sheet risk to breaking point. Debt covenants were breached, triggering lender intervention.',
          tr: 'Korunmasız kur riski, değişken faizli kısa vadeli borçlanma ve 500 baz puanlık faiz artışı ortasındaki agresif büyüme hamleleri bilanço riskini kırılma noktasına taşıdı. Kredi sözleşmesi taahhütleri ihlal edildi ve bankalar müdahale etti.',
        },
        remediationTip: {
          en: 'Risk compounds non-linearly across quarters. Use FX hedging and Aggressive Debt Paydown stances to keep Risk Exposure below the 65 negative-watch threshold.',
          tr: 'Risk çeyrekler boyunca katlanarak büyür. Risk Seviyesini 65 negatif izleme eşiğinin altında tutmak için FX hedging ve Agresif Borç Azaltımı duruşlarını kullanın.',
        },
      },
    },
    interviewTakeaways: [
      {
        topic: {
          en: 'Second-Order Consequences & Multi-Year Path Dependency',
          tr: 'İkinci Derece Etkiler ve Çok Yıllı Yol Bağımlılığı',
        },
        talkingPoint: {
          en: 'In finance case interviews, emphasize how Year-1 treasury calls echo through Years 2 and 3: delaying suppliers hurts Q3 buyer trust, floating TRY loans magnify Q4 rate hikes, and Q4 strategic pivots determine Year-2 operational bottlenecks.',
          tr: 'Finans vaka mülakatlarında 1. Yıl hazine kararlarının 2. ve 3. Yıla nasıl yansıdığını vurgulayın: tedarikçi gecikmesi Q3 güvenini vurur, değişken TRY kredisi Q4 faiz şokunu katlar ve Q4 stratejik tercihi 2. Yıl darboğazını belirler.',
        },
      },
      {
        topic: {
          en: 'Managing Covenants, Rating Watches & Macro Cycle Pivots',
          tr: 'Kredi Taahhütleri (Covenants), Kredi Notu ve Makro Döngü Dönüşleri',
        },
        talkingPoint: {
          en: 'Show awareness of full-cycle treasury strategy: defend liquidity during +500 bps tightening to avoid margin calls and covenant freezes, then refinance maturities aggressively once monetary easing and sovereign CDS compression arrive in Year 3.',
          tr: 'Tam döngü hazine bilincini gösterin: +500 bp sıkılaştırmada teminat çağrısı ve covenant donmasını önlemek için likiditeyi savunun; 3. Yılda parasal gevşeme ve CDS düşüşü başladığında borç vadelerini hızla yeniden finanse edin.',
        },
      },
      {
        topic: {
          en: 'Linking Operational Excellence to Valuation Multiples (EV/EBITDA & ROIC)',
          tr: 'Operasyonel Mükemmelliği Değerleme Çarpanlarına (FD/FAVÖK ve ROIC) Bağlamak',
        },
        talkingPoint: {
          en: 'Explain that institutional exit multiples are not just about revenue size—clean corporate governance, JIT inventory turnover, and ROIC > WACC expand the EV/EBITDA multiple shareholders realize at the 3-year mark.',
          tr: 'Kurumsal değerleme çarpanlarının yalnızca ciro büyüklüğüne bağlı olmadığını anlatın: temiz kurumsal yönetim, JIT stok devir hızı ve ROIC > WACC dengesi 3. Yıl sonunda elde edilen FD/FAVÖK çarpanını büyütür.',
        },
      },
    ],
    flagInterviewTakeaways: {
      green_certified: {
        topic: {
          en: 'CBAM Decarbonization as a Financial Moat (Green Certified)',
          tr: 'Finansal Rekabet Avantajı Olarak SKDM Yeşil Sertifikasyonu',
        },
        talkingPoint: {
          en: 'Frame your Q6 rooftop solar & water-recycling Green CapEx as an ROI-positive strategic moat: it avoided the 9% EU border tariff, unlocked eligibility for 30% non-dilutive export grants, and earned an ESG valuation multiple premium from European PE investors.',
          tr: 'Q6’daki çatı GES ve su geri kazanım yatırımını yüksek getirili bir rekabet kalkanı olarak anlatın: %9 AB sınır vergisinden kaçındınız, %30 geri ödemesiz yeşil hibe kapısını açtınız ve Avrupalı özel sermaye fonundan ESG değerleme primi kazandınız.',
        },
      },
      acquired_rival: {
        topic: {
          en: 'Counter-Cyclical Distressed M&A & Vertical Integration (Acquired Rival)',
          tr: 'Döngü Karşıtı İskontolu Satın Alma ve Dikey Entegrasyon',
        },
        talkingPoint: {
          en: 'Explain how acquiring the distressed Bursa weaving mill at ~0.55x replacement cost captured upstream weaving margins and expanded combined EBITDA—while candidly addressing how you managed post-deal Debt-to-Equity and integration risk.',
          tr: 'Bursa’daki zor durumdaki dokuma tesisini ~0,55x ikame değeriyle satın almanın tedarikçi marjını içeri alıp birleşik FAVÖK’ü nasıl büyüttüğünü anlatın; aynı zamanda satın alma sonrası Borç/Özsermaye ve entegrasyon riskini nasıl yönettiğinizi şeffafça açıklayın.',
        },
      },
      pe_backed: {
        topic: {
          en: 'Institutional Growth Equity & De-Risked Scaling (PE Backed)',
          tr: 'Kurumsal Büyüme Sermayesi ve Düşük Riskli Ölçeklenme (PE Desteği)',
        },
        talkingPoint: {
          en: 'Highlight why accepting a 40% European PE minority stake beat debt-funded expansion: primary equity injected non-debt liquidity, slashed Debt-to-Equity, validated your 3-year governance through due diligence, and opened Tier-1 EU retail boards.',
          tr: '%40 Avrupalı özel sermaye ortaklığını borçla büyümeye neden tercih ettiğinizi açıklayın: borçsuz sermaye girişi likiditeyi güçlendirdi, kaldıracı düşürdü, due diligence ile kurumsal yapınızı doğruladı ve Avrupa’nın dev perakende ağlarını açtı.',
        },
      },
      ipo_track: {
        topic: {
          en: 'Founder Autonomy & Public Market Valuation (IPO Track)',
          tr: 'Kurucu Özerkliği ve Halka Arz (IPO) Değerleme Stratejisi',
        },
        talkingPoint: {
          en: 'Articulate the trade-off behind rejecting PE for an IPO path: retaining majority strategic control and tapping public equity multiples requires absorbing upfront underwriting costs, stronger internal controls, and market-timing risk.',
          tr: 'Özel sermayeyi reddedip halka arza yönelmenin ödünleşmesini anlatın: çoğunluk kontrolünü koruyup halka açık piyasa çarpanlarını hedeflemek; peşin aracılık maliyetleri, sıkı iç kontroller ve piyasa zamanlaması disiplini gerektirir.',
        },
      },
      us_expansion_y2: {
        topic: {
          en: 'Natural FX Hedging Through Geographic Diversification (North America Pivot)',
          tr: 'Coğrafi Çeşitlendirme ile Doğal Kur Koruması (Kuzey Amerika Açılımı)',
        },
        talkingPoint: {
          en: 'Explain how pivoting to North American USD buyers created an operational natural hedge against USD raw cotton imports—while requiring Letters of Credit and strict customs tariff compliance to manage a 90-day Cash Conversion Cycle.',
          tr: 'Kuzey Amerikalı USD alıcılarına açılmanın USD pamuk ithalatına karşı nasıl doğal bir kur koruması sağladığını; ancak 90 günlük Nakit Dönüşüm Süresini yönetmek için Akreditif ve tarife uyumunun şart olduğunu vurgulayın.',
        },
      },
      conservative_y2: {
        topic: {
          en: 'Managing Operating Leverage & Capacity Utilization (Conservative Y2 Path)',
          tr: 'Faaliyet Kaldıracı ve Kapasite Kullanımı Yönetimi (Muhafazakâr Y2)',
        },
        talkingPoint: {
          en: 'Discuss how freezing CapEx protected solvency during 50% policy rates, yet introduced an idle-capacity (62% utilization) fixed-cost absorption trade-off that had to be solved via subcontracting or right-sizing in Q5.',
          tr: '%50 politika faizi döneminde yatırımları dondurmanın ödeme gücünü nasıl koruduğunu; ancak Q5’te ortaya çıkan %62 kapasite kullanımı ve sabit gider emilimi sorununu fason veya yeniden yapılanmayla nasıl çözdüğünüzü aktarın.',
        },
      },
      jv_restructure_y2: {
        topic: {
          en: 'Vertical Alignment vs. Governance Complexity (Supplier JV)',
          tr: 'Dikey Hizalanma ve Kurumsal Yönetim Dengesi (Tedarikçi JV)',
        },
        talkingPoint: {
          en: 'Explain how converting key suppliers into equity JV partners substituted expensive bank debt for trade alignment, while underscoring why arm’s-length transfer pricing and independent governance committees are essential to avoid board deadlock.',
          tr: 'Kritik tedarikçileri sermaye ortağına dönüştürmenin pahalı banka borcunu nasıl ikame ettiğini; ancak yönetim kurulu kilitlenmesini önlemek için piyasa emsalli transfer fiyatlaması ve bağımsız komitelerin neden şart olduğunu anlatın.',
        },
      },
      hedged_fx: {
        topic: {
          en: 'Disciplined Treasury Hedging & Audit Readiness (FX Hedged)',
          tr: 'Disiplinli Hazine Koruması ve Denetim Hazırlığı (Kur Korunmalı)',
        },
        talkingPoint: {
          en: 'Emphasize that using bank Forward Contracts from Q1 wasn’t about predicting FX rates—it stabilized gross margins and produced clean, documented derivative records that accelerated Year-2 tax audit clearance.',
          tr: 'Q1’den itibaren banka Forward sözleşmeleri kullanmanın kur tahmini yapmak değil brüt kâr marjını sabitlemek olduğunu ve belgeli türev kayıtlarının 2. Yıl vergi incelemesini nasıl kolaylaştırdığını belirtin.',
        },
      },
      fast_cash_cycle: {
        topic: {
          en: 'Price vs. Working Capital Trade-Offs (15-Day Fast Cash Cycle)',
          tr: 'Fiyat ve İşletme Sermayesi Ödünleşmesi (15 Gün Hızlı Tahsilat)',
        },
        talkingPoint: {
          en: 'Quantify why trading a 3% price concession to shorten receivables from 60 to 15 days was value-accretive: in a 45–50% TRY rate environment, freeing 45 days of working capital saves far more in financing cost than 3% nominal revenue.',
          tr: '%3 fiyat indirimi karşılığında tahsilat vadesini 60 günden 15 güne indirmenin neden değer yarattığını sayısallaştırın: %45–50 faiz ortamında 45 günlük işletme sermayesi serbest bırakmak %3 iskontodan çok daha fazla finansman tasarrufu sağlar.',
        },
      },
    },
  },
  SCENARIO_2_CENTRAL_BANK_MPC,
];

export const SCENARIOS: Scenario[] = [
  SCENARIO_0_AMSTERDAM,
  SCENARIO_4_TURKISH_SME,
  applyNarrativeEnrichment(applyAzOverlay(RAW_SCENARIOS[0], AZ_SCENARIO_1)),
  SCENARIO_3_MEDIEVAL_DUCHY,
  applyNarrativeEnrichment(applyAzOverlay(RAW_SCENARIOS[1], AZ_SCENARIO_2)),
  SCENARIO_5_GREAT_DEPRESSION,
]
  .map(applyBalanceAndFourChoices)
  .sort((a, b) => a.difficultyLevel - b.difficultyLevel);

export interface UpcomingScenarioTeaser {
  id: string;
  code: string;
  title: { en: string; tr: string };
  role: { en: string; tr: string };
  difficulty: string;
  difficultyTr: string;
  estimatedMinutes: number;
  tags: string[];
}

export const UPCOMING_SCENARIOS: UpcomingScenarioTeaser[] = [
  {
    id: 'upcoming-saas-runway',
    code: 'CASE-03 // VENTURE & VALUATION',
    title: {
      en: 'Series B Crunch & SaaS Burn Rate Reset',
      tr: 'Seri B Daralması ve SaaS Nakit Yakım Yönetimi',
    },
    role: {
      en: 'VP of Finance · B2B FinTech Scale-Up',
      tr: 'Finans Direktörü · B2B FinTech Ölçeklenme Aşaması',
    },
    difficulty: 'Advanced',
    difficultyTr: 'İleri Düzey',
    estimatedMinutes: 30,
    tags: ['Burn Multiple', 'CAC Payback', 'Down-Round', 'ARR'],
  },
  {
    id: 'upcoming-bank-alm',
    code: 'CASE-04 // BANKING & RATES',
    title: {
      en: 'Duration Mismatch & Deposit Flight',
      tr: 'Vade Uyumsuzluğu ve Mevduat Çıkışı',
    },
    role: {
      en: 'Head of Treasury · Regional Commercial Bank',
      tr: 'Hazine Başkanı · Bölgesel Ticari Banka',
    },
    difficulty: 'Advanced',
    difficultyTr: 'İleri Düzey',
    estimatedMinutes: 35,
    tags: ['Duration Gap', 'HTM Bonds', 'Liquidity Coverage', 'NIM'],
  },
];
