import type {
  DynamicPoolEvent,
  QuarterDefinition,
  QuarterlyStance,
  Scenario,
} from '../types/simulator';

// ============================================================================
// SCENARIO 2: CENTRAL BANK MPC — YEAR 1 (Q1 – Q4)
// Gauge Mapping:
//   liquidity     -> FX Reserves (Döviz Rezervleri)
//   profitability -> Price Stability (Fiyat İstikrarı)
//   marketTrust   -> Policy Credibility (Merkez Bankası Güvenilirliği)
//   risk          -> Recession Risk (Resesyon & İşsizlik Riski) [100 = Collapse]
// ============================================================================
const MPC_YEAR_1_QUARTERS: QuarterDefinition[] = [
  {
    quarterNumber: 1,
    year: 1,
    quarterOfYear: 1,
    label: 'Y1 • Q1',
    theme: {
      en: 'Inaugural MPC Rate Decision & Orthodox Pivot',
      tr: 'İlk PPK Faiz Kararı ve Ortodoks Dönüş',
    },
    macroBaseline: {
      headlineInflation: 48.0,
      policyRate: 35.0,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'mpc-y1-q1-inaugural-rate',
        title: {
          en: 'Inaugural MPC Rate Decision Under 48% Inflation',
          tr: '%48 Enflasyon Altında İlk PPK Faiz Kararı',
        },
        situation: {
          en: 'You take your voting seat on the Monetary Policy Committee as headline inflation surges to 48% YoY while the benchmark rate sits at 35%—leaving the [[real-interest-rate|Real Interest Rate]] deeply negative. Global bond desks invoke the [[taylor-rule|Taylor Rule]] and demand decisive tightening to repair [[monetary-transmission|Monetary Transmission]].',
          tr: 'Manşet enflasyon yıllık %48’e tırmanmış ve politika faizi %35’te kalarak [[real-interest-rate|Reel Faiz Oranını]] derin negatife itmişken Para Politikası Kurulu’ndaki oy koltuğunuza oturuyorsunuz. Küresel tahvil masaları [[taylor-rule|Taylor Kuralına]] atıf yaparak [[monetary-transmission|Parasal Aktarım Mekanizmasını]] onaracak kararlı bir sıkılaşma bekliyor.',
        },
        marketSignal: {
          en: 'CPI 48.0% YoY · Policy Rate 35.0% · Ex-Post Real Rate -13.0%',
          tr: 'TÜFE Yıllık %48,0 · Politika Faizi %35,0 · Reel Faiz -%13,0',
        },
        keyTerms: ['real-interest-rate', 'taylor-rule', 'monetary-transmission'],
        choices: [
          {
            id: 'mpc-q1-a',
            label: 'A',
            title: {
              en: 'Deliver an aggressive 650 bps rate hike (to 41.5%)',
              tr: '650 baz puanlık agresif faiz artışı yap (%41,5’e çıkar)',
            },
            description: {
              en: 'Follow the [[taylor-rule|Taylor Rule]] aggressively to narrow the negative [[real-interest-rate|Real Interest Rate]] and signal an unmistakable orthodox regime shift.',
              tr: 'Negatif [[real-interest-rate|Reel Faiz Oranını]] hızla kapatmak ve net bir ortodoks rejim değişikliği sinyali vermek için [[taylor-rule|Taylor Kuralı]] doğrultusunda sert sıkılaş.',
            },
            effects: {
              liquidity: 10,
              profitability: 15,
              marketTrust: 20,
              risk: 15,
            },
            macroEffects: {
              policyRate: 6.5,
              headlineInflation: -2.0,
              unemployment: 0.4,
            },
            feedback: {
              en: 'A decisive orthodox shock: foreign bond buyers welcome the hawkish pivot and net reserves stabilize, though sharper funding costs immediately cool credit demand.',
              tr: 'Kararlı bir ortodoks hamle: yabancı tahvil yatırımcıları şahin dönüşü alkışlar ve rezervler dengelenir; ancak artan fonlama maliyeti kredi talebini hızla yavaşlatır.',
            },
            balanceSheetNote: {
              en: 'Front-loaded tightening restores policy credibility and reduces the long-run sacrifice ratio of disinflation.',
              tr: 'Önden yüklemeli sıkılaştırma politika güvenilirliğini hızla onarır ve uzun vadede dezenflasyonun büyüme bedelini azaltır.',
            },
            termsUsed: ['taylor-rule', 'real-interest-rate'],
            addFlags: ['orthodox_hawk'],
          },
          {
            id: 'mpc-q1-b',
            label: 'B',
            title: {
              en: 'Opt for a cautious 250 bps hike to protect growth',
              tr: 'Büyümeyi korumak için temkinli 250 baz puan artış seç',
            },
            description: {
              en: 'Nudge rates to 37.5% gradually to cushion industrial employment, risking disappointment over a still-negative [[real-interest-rate|Real Interest Rate]].',
              tr: 'Sanayi istihdamını korumak için faizi kademeli olarak %37,5’e çek; ancak hâlâ negatif kalan [[real-interest-rate|Reel Faiz]] nedeniyle piyasa hayal kırıklığını göze al.',
            },
            effects: {
              liquidity: -5,
              profitability: 5,
              marketTrust: -10,
              risk: 5,
            },
            macroEffects: {
              policyRate: 2.5,
              headlineInflation: 0.5,
              unemployment: 0.1,
            },
            feedback: {
              en: 'Avoids immediate recession panic, but falling behind the curve leaves real interest rates deeply negative—triggering mild FX outflows and skepticism.',
              tr: 'Anlık resesyon paniğinden kaçınır ancak eğrinin gerisinde kalmak reel faizleri negatifte bırakır; hafif döviz çıkışı ve şüphecilik doğurur.',
            },
            balanceSheetNote: {
              en: 'Gradualism under 48% inflation weakens Monetary Transmission and delays expectation anchoring.',
              tr: '%48 enflasyon altında aşırı kademecilik Parasal Aktarım Mekanizmasını zayıflatır ve beklenti çıpalamasını geciktirir.',
            },
            termsUsed: ['real-interest-rate', 'monetary-transmission'],
            addFlags: ['gradualist_dove'],
          },
          {
            id: 'mpc-q1-c',
            label: 'C',
            title: {
              en: 'Hold rates steady & rely on macroprudential credit caps',
              tr: 'Faizi sabit tut ve makro-ihtiyati kredi kısıtlarına dayan',
            },
            description: {
              en: 'Leave the policy rate at 35% and impose administrative commercial loan ceilings—bypassing orthodox [[monetary-transmission|Monetary Transmission]].',
              tr: 'Politika faizini %35’te bırak ve ortodoks [[monetary-transmission|Parasal Aktarım]] yerine ticari kredilere idari büyüme tavanı getir.',
            },
            effects: {
              liquidity: -15,
              profitability: -10,
              marketTrust: -20,
              risk: -5,
            },
            macroEffects: {
              headlineInflation: 3.0,
              unemployment: -0.2,
              currentAccount: -0.4,
            },
            feedback: {
              en: 'Keeps near-term jobs intact, but investors dump local assets immediately—draining FX reserves and pushing inflation expectations even higher.',
              tr: 'Kısa vadede istihdamı korur ancak yatırımcılar yerli varlıklardan hızla çıkar; döviz rezervleri erir ve enflasyon beklentileri daha da bozulur.',
            },
            balanceSheetNote: {
              en: 'Administrative caps distort bank pricing without removing excess monetary liquidity.',
              tr: 'İdari kredi tavanları piyasadaki fazla parasal likiditeyi çekmeden banka fiyatlamasını bozar.',
            },
            termsUsed: ['monetary-transmission'],
            addFlags: ['unorthodox_caps'],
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
      en: 'Excess TRY Liquidity & Sterilization Operations',
      tr: 'Fazla TL Likiditesi ve Sterilizasyon Operasyonları',
    },
    macroBaseline: {
      headlineInflation: 46.5,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'mpc-y1-q2-sterilization',
        title: {
          en: 'Excess Domestic Liquidity & Broken Deposit Transmission',
          tr: 'Bankacılık Sisteminde Fazla Likidite ve Sterilizasyon İhtiyacı',
        },
        situation: {
          en: 'Despite your Q1 stance, a flood of excess domestic liquidity in the interbank market keeps commercial deposit rates 600 bps below your policy rate. Without decisive [[sterilization|Sterilization]] via the [[reserve-requirement-ratio|Reserve Requirement Ratio (RRR)]] or [[open-market-operations|Open Market Operations]], households continue fleeing into FX.',
          tr: 'Q1 kararınıza rağmen bankalararası piyasadaki aşırı yerli para fazlası ticari mevduat faizlerini politika faizinin 600 baz puan altında tutuyor. [[reserve-requirement-ratio|Zorunlu Karşılık Oranı]] veya [[open-market-operations|Açık Piyasa İşlemleri]] üzerinden kararlı [[sterilization|Sterilizasyon]] yapılmazsa hanehalkı dövize yönelmeye devam edecek.',
        },
        marketSignal: {
          en: 'Interbank Surplus: High · Deposit Rate -600 bps vs Policy Rate',
          tr: 'Piyasa Likidite Fazlası: Yüksek · Mevduat Faizi Politika Faizinin 600 bp Altında',
        },
        keyTerms: ['sterilization', 'reserve-requirement-ratio', 'open-market-operations'],
        choices: [
          {
            id: 'mpc-q2-a',
            label: 'A',
            title: {
              en: 'Hike mandatory Reserve Requirement Ratios on commercial banks',
              tr: 'Ticari bankalarda Zorunlu Karşılık Oranlarını (ZKO) yükselt',
            },
            description: {
              en: 'Raise the [[reserve-requirement-ratio|Reserve Requirement Ratio (RRR)]] sharply to lock up surplus liquidity and force deposit rates upward.',
              tr: 'Fazla likiditeyi anında bloke edip mevduat faizlerini yukarı itmek için [[reserve-requirement-ratio|Zorunlu Karşılık Oranını]] sert biçimde artır.',
            },
            effects: {
              liquidity: 5,
              profitability: 10,
              marketTrust: 10,
              risk: 10,
            },
            macroEffects: {
              headlineInflation: -1.5,
              unemployment: 0.2,
            },
            feedback: {
              en: 'Mops up surplus bank cash immediately and pulls deposit rates up toward the policy rate, though tighter bank margins slow private credit creation.',
              tr: 'Bankalardaki nakit fazlasını hızla çeker ve mevduat faizlerini politika faizine yaklaştırır; ancak daralan banka marjları özel sektör kredilerini yavaşlatır.',
            },
            balanceSheetNote: {
              en: 'Increases central bank reserve balances held by commercial banks, shrinking the effective money multiplier.',
              tr: 'Ticari bankaların merkez bankasındaki bloke karşılıklarını artırarak efektif para çarpanını küçültür.',
            },
            termsUsed: ['reserve-requirement-ratio', 'sterilization'],
          },
          {
            id: 'mpc-q2-b',
            label: 'B',
            title: {
              en: 'Issue Central Bank liquidity bills via Open Market Operations',
              tr: 'Açık Piyasa İşlemleriyle Merkez Bankası likidite senetleri ihraç et',
            },
            description: {
              en: 'Deploy market-friendly [[open-market-operations|Open Market Operations]] and [[sterilization|Sterilization]] bills to absorb surplus TRY cleanly at market yields.',
              tr: 'Piyasa dostu [[open-market-operations|Açık Piyasa İşlemleri]] ve [[sterilization|Sterilizasyon]] senetleriyle fazla TL’yi piyasa faizinden düzenli biçimde çek.',
            },
            effects: {
              liquidity: 0,
              profitability: 10,
              marketTrust: 15,
              risk: 5,
            },
            macroEffects: {
              headlineInflation: -1.8,
              unemployment: 0.1,
            },
            feedback: {
              en: 'Text-book market sterilization: restores interbank rate alignment cleanly without heavy-handed bank taxation, winning strong applause from fixed-income desks.',
              tr: 'Ders kitabı niteliğinde piyasa sterilizasyonu: bankalara ağır düzenleyici yük bindirmeden faiz uyumunu sağlar ve tahvil piyasasından yüksek not alır.',
            },
            balanceSheetNote: {
              en: 'Central bank liquidity bills drain base money cleanly with minimal distortion to commercial credit allocation.',
              tr: 'Merkez bankası likidite senetleri, kredi dağılımını bozmadan parasal tabandaki fazlalığı temiz biçimde çeker.',
            },
            termsUsed: ['open-market-operations', 'sterilization'],
          },
          {
            id: 'mpc-q2-c',
            label: 'C',
            title: {
              en: 'Leave banking liquidity untouched to protect bank earnings',
              tr: 'Banka kârlılığını korumak için piyasa likiditesine dokunma',
            },
            description: {
              en: 'Allow surplus cash to remain in commercial accounts, hoping deposit competition lifts rates organically over time.',
              tr: 'Mevduat rekabetinin faizleri zamanla kendiliğinden yükselteceğini umarak likidite fazlasına müdahale etme.',
            },
            effects: {
              liquidity: -10,
              profitability: -10,
              marketTrust: -15,
              risk: -5,
            },
            macroEffects: {
              headlineInflation: 2.0,
              currentAccount: -0.3,
            },
            feedback: {
              en: 'Cheap deposit rates persist, accelerating domestic FX demand and undermining the credibility of your entire tightening cycle.',
              tr: 'Düşük mevduat faizleri sürdükçe yurt içi döviz talebi hızlanır ve tüm sıkılaştırma döngüsünün inandırıcılığı aşınır.',
            },
            balanceSheetNote: {
              en: 'Unsterilized liquidity keeps short-term market rates anchored at the floor of the interest rate corridor.',
              tr: 'Sterilize edilmeyen likidite kısa vadeli piyasa faizlerini koridorun alt bandında sıkıştırır.',
            },
            termsUsed: ['sterilization'],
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
      en: 'Fiscal Dominance & Pre-Election Spending',
      tr: 'Mali Baskınlık ve Seçim Öncesi Kamu Harcamaları',
    },
    macroBaseline: {
      headlineInflation: 44.5,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'mpc-y1-q3-fiscal-dominance',
        title: {
          en: 'Fiscal Dominance Shock & Pre-Election Stimulus Clash',
          tr: 'Mali Baskınlık Şoku ve Seçim Öncesi Harcama Paketi',
        },
        situation: {
          en: 'The Treasury unveils an unbudgeted fiscal stimulus package and public-sector wage hikes, fueling [[aggregate-demand|Aggregate Demand]] and raising fears of [[fiscal-dominance|Fiscal Dominance]] and private-sector [[crowding-out|Crowding Out]]. Bond traders watch closely for your [[forward-guidance|Forward Guidance]].',
          tr: 'Hazine bütçe dışı bir mali teşvik paketi ve kamu ücret artışları açıklayarak [[aggregate-demand|Toplam Talebi]] körüklüyor; piyasalarda [[fiscal-dominance|Mali Baskınlık]] ve özel sektör [[crowding-out|Dışlama Etkisi]] endişesi tırmanıyor. Tahvil yatırımcıları [[forward-guidance|Sözlü Yönlendirmenizi]] bekliyor.',
        },
        marketSignal: {
          en: 'FISCAL SHOCK: Budget Deficit +1.8% GDP · Consumption Surging',
          tr: 'MALİ ŞOK: Bütçe Açığı +1,8% GSYH · İç Tüketim Hızlanıyor',
        },
        keyTerms: ['fiscal-dominance', 'crowding-out', 'aggregate-demand', 'forward-guidance'],
        choices: [
          {
            id: 'mpc-q3-a',
            label: 'A',
            title: {
              en: 'Issue hawkish Forward Guidance: rates higher for longer',
              tr: 'Şahin Sözlü Yönlendirme yap: faizler daha uzun süre yüksek kalacak',
            },
            description: {
              en: 'Counter [[fiscal-dominance|Fiscal Dominance]] directly with unmistakable [[forward-guidance|Forward Guidance]] that monetary tightness will offset every lira of fiscal stimulus.',
              tr: '[[fiscal-dominance|Mali Baskınlığa]] doğrudan yanıt vererek her türlü mali genişlemenin sıkı para politikasıyla dengeleneceğini [[forward-guidance|Sözlü Yönlendirmeyle]] ilan et.',
            },
            effects: {
              liquidity: 5,
              profitability: 10,
              marketTrust: 15,
              risk: 10,
            },
            macroEffects: {
              policyRate: 2.5,
              headlineInflation: -2.0,
              unemployment: 0.3,
            },
            feedback: {
              en: 'Demonstrates genuine central bank backbone: bond yields stabilize and inflation expectations stay contained, even as tighter financial conditions cool private investment.',
              tr: 'Gerçek merkez bankası duruşu sergiler: tahvil faizleri dengelenir ve enflasyon beklentileri korunur; ancak sıkı finansal koşullar özel yatırımları yavaşlatır.',
            },
            balanceSheetNote: {
              en: 'Credible hawkish guidance reinforces institutional independence against fiscal expansion.',
              tr: 'İnandırıcı şahin yönlendirme, mali genişleme karşısında kurumsal bağımsızlığı tesciller.',
            },
            termsUsed: ['forward-guidance', 'fiscal-dominance'],
            addFlags: ['fought_fiscal_dominance'],
          },
          {
            id: 'mpc-q3-b',
            label: 'B',
            title: {
              en: 'Coordinate quietly with the Treasury to cap bond yields',
              tr: 'Tahvil faizlerini sınırlamak için Hazineyle sessiz koordinasyona gir',
            },
            description: {
              en: 'Require commercial banks to hold long-term government bonds at below-market yields to soften Treasury borrowing costs and avoid [[crowding-out|Crowding Out]].',
              tr: 'Hazine borçlanma maliyetini bastırmak ve [[crowding-out|Dışlama Etkisini]] sınırlamak için bankalara düşük faizli uzun vadeli devlet tahvili tutma yükümlülüğü getir.',
            },
            effects: {
              liquidity: -10,
              profitability: -15,
              marketTrust: -20,
              risk: -5,
            },
            macroEffects: {
              headlineInflation: 3.5,
              currentAccount: -0.5,
            },
            feedback: {
              en: 'Eases near-term Treasury borrowing costs, but surrendering to fiscal dominance destroys credibility and plants hidden duration-risk bombs inside commercial banks.',
              tr: 'Kısa vadede Hazine borçlanmasını ucuzlatır; ancak mali baskınlığa boyun eğmek güvenilirliği yerle bir eder ve bankaların bilançosuna gizli durasyon riski yükler.',
            },
            balanceSheetNote: {
              en: 'Financial repression forces duration losses onto commercial banks—creating systemic vulnerability when rates rise.',
              tr: 'Finansal baskılama ticari bankalara vade zararı yükler ve ileride faiz artışlarında sistemik kırılganlık doğurur.',
            },
            termsUsed: ['fiscal-dominance', 'crowding-out'],
            addFlags: ['yield_suppression'],
          },
          {
            id: 'mpc-q3-c',
            label: 'C',
            title: {
              en: 'Tighten consumer credit card installments & retail limits',
              tr: 'Tüketici kredi kartı taksitlerini ve bireysel limitleri sıkılaştır',
            },
            description: {
              en: 'Target overheated household [[aggregate-demand|Aggregate Demand]] directly via selective consumer credit tightening without altering headline rates.',
              tr: 'Manşet politika faizini değiştirmeden aşırı ısınan hanehalkı [[aggregate-demand|Toplam Talebini]] seçici tüketici kredisi sıkılaştırmasıyla soğut.',
            },
            effects: {
              liquidity: 5,
              profitability: 10,
              marketTrust: 5,
              risk: 10,
            },
            macroEffects: {
              headlineInflation: -1.2,
              unemployment: 0.2,
              currentAccount: 0.3,
            },
            feedback: {
              en: 'Directly cools imported consumer-goods demand and narrows the trade deficit, though households feel an immediate pinch in retail purchasing power.',
              tr: 'İthal tüketim malları talebini hızla soğutur ve dış ticaret açığını daraltır; ancak hanehalkı alım gücünde ani bir sıkışma hissedilir.',
            },
            balanceSheetNote: {
              en: 'Curbs household credit velocity and import demand while partially offsetting fiscal expansion.',
              tr: 'Hanehalkı kredi hızını ve ithalat talebini kısarak mali genişlemeyi kısmen dengeler.',
            },
            termsUsed: ['aggregate-demand'],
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
      en: 'Year-1 Inflation Report & Expectations Anchor',
      tr: '1. Yıl Enflasyon Raporu ve Beklenti Çıpalama',
    },
    macroBaseline: {
      headlineInflation: 42.0,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'mpc-y1-q4-inflation-report',
        title: {
          en: 'Year-1 Inflation Report & Sticky 42% Expectations',
          tr: '1. Yıl Enflasyon Raporu ve %42’ye Yapışan Beklentiler',
        },
        situation: {
          en: 'As Year 1 closes, household and corporate [[inflation-expectations|Inflation Expectations]] remain stubbornly stuck at 42%—far above your official 25% forecast. To achieve credible [[anchoring|Anchoring]] without triggering a severe negative [[output-gap|Output Gap]], you must choose your Year-2 strategic framework.',
          tr: '1. Yıl kapanırken hanehalkı ve reel sektör [[inflation-expectations|Enflasyon Beklentileri]] resmi %25 hedefinizin çok üzerinde, %42’de katılaşmış durumda. Ağır bir negatif [[output-gap|Çıktı Açığı]] yaratmadan gerçek [[anchoring|Beklenti Çıpalaması]] sağlamak için 2. Yıl stratejinizi belirlemelisiniz.',
        },
        marketSignal: {
          en: 'Expectations Survey: 42.0% vs 25.0% Target · Year-2 Framework Vote',
          tr: 'Beklenti Anketi: %42,0 (Hedef %25,0) · 2. Yıl Çerçeve Oylaması',
        },
        keyTerms: ['inflation-expectations', 'anchoring', 'output-gap'],
        choices: [
          {
            id: 'mpc-q4-a',
            label: 'A',
            title: {
              en: 'Publish a transparent, realistic inflation target revision',
              tr: 'Güveni yeniden kurmak için şeffaf ve gerçekçi hedef revizyonu yayınla',
            },
            description: {
              en: 'Revise the interim path honestly to rebuild [[anchoring|Anchoring]] credibility with global investors and guide [[inflation-expectations|Inflation Expectations]] steadily down.',
              tr: 'Küresel yatırımcılarla [[anchoring|Çıpalama]] güvenini tazelemek ve [[inflation-expectations|Enflasyon Beklentilerini]] gerçekçi biçimde aşağı çekmek için ara hedefi şeffafça revize et.',
            },
            effects: {
              liquidity: 10,
              profitability: 5,
              marketTrust: 20,
              risk: 5,
            },
            macroEffects: {
              headlineInflation: -2.5,
              currentAccount: -0.2,
            },
            feedback: {
              en: 'Markets reward intellectual honesty over wishful forecasts: institutional trust surges and foreign bond funds begin eyeing Year-2 carry inflows.',
              tr: 'Piyasalar gerçekçi şeffaflığı iyimser hayallere tercih eder: kurumsal güven sıçrar ve yabancı tahvil fonları 2. Yıl için ülkeyi radarına alır.',
            },
            balanceSheetNote: {
              en: 'Realistic interim targets narrow forecast error bands and unlock international portfolio inflows.',
              tr: 'Gerçekçi ara hedefler tahmin sapmasını azaltır ve uluslararası portföy girişlerini hızlandırır.',
            },
            termsUsed: ['anchoring', 'inflation-expectations'],
            addFlags: ['transparent_anchor_y2'],
          },
          {
            id: 'mpc-q4-b',
            label: 'B',
            title: {
              en: 'Defend the ambitious 25% target with emergency tightening',
              tr: '%25 hedefini koru ve acil ek sıkılaştırma taahhüt et',
            },
            description: {
              en: 'Pledge whatever rate hikes are needed to crush inflation to 25% rapidly—accepting a sharp negative [[output-gap|Output Gap]] across Year 2.',
              tr: 'Enflasyonu hızla %25’e indirmek için gereken her türlü faiz artışını taahhüt et; 2. Yılda sert bir negatif [[output-gap|Çıktı Açığını]] göze al.',
            },
            effects: {
              liquidity: 5,
              profitability: 15,
              marketTrust: 5,
              risk: 20,
            },
            macroEffects: {
              policyRate: 4.0,
              headlineInflation: -4.0,
              unemployment: 0.9,
            },
            feedback: {
              en: 'Delivers fast disinflation momentum, but extreme monetary austerity pushes industrial PMI toward contraction heading into Year 2.',
              tr: 'Hızlı dezenflasyon ivmesi sağlar ancak sert parasal sıkılık 2. Yıla girerken sanayi PMI endeksini daralma bölgesine iter.',
            },
            balanceSheetNote: {
              en: 'Steepens the short-run Phillips Curve trade-off: faster CPI drop paired with rising SME credit stress.',
              tr: 'Kısa vadeli Phillips Eğrisi ödünleşmesini keskinleştirir: hızlı TÜFE düşüşüne karşılık artan KOBİ kredi stresi.',
            },
            termsUsed: ['output-gap'],
            addFlags: ['hard_landing_y2'],
          },
          {
            id: 'mpc-q4-c',
            label: 'C',
            title: {
              en: 'Shift focus to export competitiveness via managed FX stability',
              tr: 'Reel kur istikrarı üzerinden ihracat rekabetçiliğini önceliklendir',
            },
            description: {
              en: 'Use FX market management to keep exporters competitive and preserve employment, accepting slower disinflation and higher FX intervention needs.',
              tr: 'İhracatçıyı ve istihdamı korumak için döviz piyasasında aktif kur yönetimine yönel; daha yavaş dezenflasyonu göze al.',
            },
            effects: {
              liquidity: 15,
              profitability: -10,
              marketTrust: -10,
              risk: -10,
            },
            macroEffects: {
              headlineInflation: 1.5,
              unemployment: -0.3,
              currentAccount: 0.6,
            },
            feedback: {
              en: 'Supports export orders and cushions jobs temporarily, but managing the exchange rate directly creates dual-rate pressures heading into Year 2.',
              tr: 'İhracat siparişlerini ve istihdamı geçici olarak destekler; ancak kura doğrudan müdahale 2. Yılda paralel piyasa makası riski doğurur.',
            },
            balanceSheetNote: {
              en: 'Attempting to target both domestic rates and the exchange rate violates the Mundell-Fleming Trilemma.',
              tr: 'Hem iç faizi hem döviz kurunu aynı anda yönetmeye çalışmak Mundell-Fleming İmkânsız Üçlüsü ile çelişir.',
            },
            termsUsed: ['inflation-expectations'],
            addFlags: ['fx_managed_y2'],
          },
        ],
      },
    ],
  },
];

// ============================================================================
// SCENARIO 2: CENTRAL BANK MPC — YEAR 2 (Q5 – Q8)
// ============================================================================
const MPC_YEAR_2_QUARTERS: QuarterDefinition[] = [
  {
    quarterNumber: 5,
    year: 2,
    quarterOfYear: 1,
    label: 'Y2 • Q5',
    theme: {
      en: 'Capital Flows, Credit Stress & FX Regime Test (Branching)',
      tr: 'Sermaye Akımları, Kredi Stresi ve Kur Rejimi Testi',
    },
    macroBaseline: {},
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'mpc-y2-q5-carry-inflows',
        requiredFlag: 'transparent_anchor_y2',
        title: {
          en: 'Carry Trade Surge & Rapid Real Appreciation',
          tr: 'Carry Trade Akınları ve Hızlı Reel Değerlenme',
        },
        situation: {
          en: 'Your transparent Q4 anchor triggered a massive wave of foreign [[carry-trade|Carry Trade]] portfolio inflows into local bonds. The currency appreciates rapidly—cooling import prices while widening the [[current-account-deficit|Current Account Deficit]] and opening a prime window for [[fx-reserve-accumulation|FX Reserve Accumulation]].',
          tr: 'Q4’teki şeffaf çıpalamanız yerli tahvillere yoğun yabancı [[carry-trade|Carry Trade]] girişi tetikledi. Yerli para hızla değerlenerek ithal enflasyonu düşürürken [[current-account-deficit|Cari Açığı]] genişletiyor ve [[fx-reserve-accumulation|Döviz Rezervi Biriktirme]] için eşsiz bir pencere açıyor.',
        },
        marketSignal: {
          en: 'PATHWAY [transparent_anchor_y2]: Foreign Bond Inflows +$8.5B · REER Surging',
          tr: 'ROTA [transparent_anchor_y2]: Yabancı Tahvil Girişi +8,5 Milyar $ · REK Yükseliyor',
        },
        keyTerms: ['carry-trade', 'current-account-deficit', 'fx-reserve-accumulation'],
        choices: [
          {
            id: 'mpc-q5-trans-a',
            label: 'A',
            title: {
              en: 'Buy excess USD from the market to rebuild net FX Reserves',
              tr: 'Net Döviz Rezervlerini güçlendirmek için piyasadan fazla USD al',
            },
            description: {
              en: 'Execute disciplined [[fx-reserve-accumulation|FX Reserve Accumulation]] while curbing excessive real appreciation and keeping the [[current-account-deficit|Current Account Deficit]] manageable.',
              tr: 'Aşırı reel değerlenmeyi frenleyip [[current-account-deficit|Cari Açığı]] kontrol altında tutarken disiplinli [[fx-reserve-accumulation|Döviz Rezervi Biriktirme]] uygula.',
            },
            effects: {
              liquidity: 25,
              profitability: -5,
              marketTrust: 10,
              risk: 0,
            },
            macroEffects: {
              currentAccount: 0.4,
              headlineInflation: 0.5,
            },
            feedback: {
              en: 'Masterful external balance management: vaults refill rapidly against future global shocks with only minimal drag on immediate disinflation.',
              tr: 'Ustaca dış denge yönetimi: gelecekteki küresel şoklara karşı kasa hızla dolarken dezenflasyon üzerindeki maliyet oldukça sınırlı kalır.',
            },
            balanceSheetNote: {
              en: 'Builds non-borrowed Net International Reserves while preventing excessive real overvaluation.',
              tr: 'Borçsuz Net Uluslararası Rezervleri büyütür ve aşırı reel kur değerlenmesini önler.',
            },
            termsUsed: ['fx-reserve-accumulation', 'current-account-deficit'],
          },
          {
            id: 'mpc-q5-trans-b',
            label: 'B',
            title: {
              en: 'Allow full currency appreciation to crush import inflation',
              tr: 'İthal enflasyonu ezmek için tam kur değerlenmesine izin ver',
            },
            description: {
              en: 'Stay completely hands-off in the FX market so rapid appreciation pulls headline inflation down steeply, even if exporters suffer.',
              tr: 'İhracatçılar zorlansa bile manşet enflasyonu sertçe aşağı çekmek için döviz piyasasına hiç müdahale etme.',
            },
            effects: {
              liquidity: 0,
              profitability: 20,
              marketTrust: 5,
              risk: 15,
            },
            macroEffects: {
              headlineInflation: -5.0,
              unemployment: 0.6,
              currentAccount: -1.1,
            },
            feedback: {
              en: 'Headline CPI plunges dramatically as imported energy and goods get cheaper, but manufacturing layoffs rise and the current account deficit widens sharply.',
              tr: 'İthal enerji ve mallar ucuzladıkça manşet TÜFE sert biçimde düşer; ancak sanayi istihdamı daralır ve cari açık hızla büyür.',
            },
            balanceSheetNote: {
              en: 'Exchange-rate-led disinflation delivers rapid CPI wins while deepening external trade imbalances.',
              tr: 'Kur kanallı dezenflasyon hızlı TÜFE başarısı getirir ancak dış ticaret dengesizliğini büyütür.',
            },
            termsUsed: ['carry-trade', 'current-account-deficit'],
          },
          {
            id: 'mpc-q5-trans-c',
            label: 'C',
            title: {
              en: 'Impose a temporary holding-period tax on hot money inflows',
              tr: 'Sıcak para girişlerine geçici bekleme süresi vergisi getir',
            },
            description: {
              en: 'Introduce capital-flow friction on short-term [[carry-trade|Carry Trade]] funds to discourage speculative volatility.',
              tr: 'Spekülatif oynaklığı sınırlamak amacıyla kısa vadeli [[carry-trade|Carry Trade]] fonlarına sermaye girişi vergisi koy.',
            },
            effects: {
              liquidity: -5,
              profitability: 5,
              marketTrust: -15,
              risk: 0,
            },
            macroEffects: {
              currentAccount: 0.2,
            },
            feedback: {
              en: 'Slows speculative inflows immediately, but sudden capital-control rhetoric rattles long-term institutional bond investors.',
              tr: 'Spekülatif girişleri hızla yavaşlatır ancak ani sermaye kontrolü sinyali uzun vadeli kurumsal tahvil yatırımcılarını ürkütür.',
            },
            balanceSheetNote: {
              en: 'Capital inflow taxes deter short-term volatility at the cost of higher sovereign risk premiums.',
              tr: 'Sermaye girişi vergileri kısa vadeli oynaklığı azaltır fakat ülke risk primini yukarı iter.',
            },
            termsUsed: ['carry-trade'],
          },
        ],
      },
      {
        id: 'mpc-y2-q5-hard-landing-sme',
        requiredFlag: 'hard_landing_y2',
        title: {
          en: 'Industrial Contraction & SME Credit Crunch',
          tr: 'Sanayi Daralması ve KOBİ Kredi Daralması',
        },
        situation: {
          en: 'Your emergency Q4 tightening pushed manufacturing PMI deep into contraction. Moving sharply along the [[phillips-curve|Phillips Curve]], commercial [[npl|Non-Performing Loans (NPL)]] are climbing across SMEs and banks are entering a [[credit-crunch|Credit Crunch]].',
          tr: 'Q4’teki acil sıkılaştırmanız imalat PMI endeksini sert daralmaya itti. [[phillips-curve|Phillips Eğrisi]] boyunca işsizlik yükselirken KOBİ’lerde [[npl|Takipteki Krediler (NPL)]] tırmanıyor ve bankacılık sistemi [[credit-crunch|Kredi Daralmasına]] giriyor.',
        },
        marketSignal: {
          en: 'PATHWAY [hard_landing_y2]: Manufacturing PMI 44.2 · SME NPLs Spiking',
          tr: 'ROTA [hard_landing_y2]: İmalat PMI 44,2 · KOBİ Takipteki Kredileri Artıyor',
        },
        keyTerms: ['phillips-curve', 'npl', 'credit-crunch'],
        choices: [
          {
            id: 'mpc-q5-hard-a',
            label: 'A',
            title: {
              en: 'Hold policy rates firm to break inflation inertia despite SME pain',
              tr: 'KOBİ baskısına rağmen enflasyon ataletini kırmak için faizi sabit tut',
            },
            description: {
              en: 'Refuse premature easing and endure the harsh [[phillips-curve|Phillips Curve]] slowdown until core inflation breaks decisively.',
              tr: 'Erken gevşemeyi reddet ve çekirdek enflasyon kesin biçimde kırılana kadar [[phillips-curve|Phillips Eğrisindeki]] ağır yavaşlamaya dayan.',
            },
            effects: {
              liquidity: 5,
              profitability: 20,
              marketTrust: 15,
              risk: 20,
            },
            macroEffects: {
              headlineInflation: -5.5,
              unemployment: 1.1,
              currentAccount: 0.8,
            },
            feedback: {
              en: 'Volcker-style resolve shatters inflation inertia and earns immense market credibility, though unemployment and SME closures push Recession Risk dangerously high.',
              tr: 'Volcker tarzı kararlılık enflasyon ataletini kırar ve dev güvenilirlik kazandırır; ancak artan işsizlik ve KOBİ kapanışları Resesyon Riskini tehlikeli sınıra yaklaştırır.',
            },
            balanceSheetNote: {
              en: 'Rapidly cools Aggregate Demand and imports while elevating banking-sector NPL provisioning needs.',
              tr: 'Toplam Talebi ve ithalatı hızla soğutur; buna karşılık bankacılıkta sorunlu kredi karşılık ihtiyacını artırır.',
            },
            termsUsed: ['phillips-curve', 'npl'],
          },
          {
            id: 'mpc-q5-hard-b',
            label: 'B',
            title: {
              en: 'Open a targeted rediscount credit facility for exporters',
              tr: 'İhracatçılar için hedefli reeskont kredi penceresi aç',
            },
            description: {
              en: 'Ease the [[credit-crunch|Credit Crunch]] selectively for hard-currency exporters to protect jobs and FX inflows without cutting the headline policy rate.',
              tr: 'Politika faizini indirmeden istihdamı ve döviz girişini korumak için ihracatçılara yönelik seçici reeskont kredisiyle [[credit-crunch|Kredi Daralmasını]] hafiflet.',
            },
            effects: {
              liquidity: 10,
              profitability: -5,
              marketTrust: -5,
              risk: -10,
            },
            macroEffects: {
              unemployment: -0.4,
              currentAccount: 0.5,
              headlineInflation: 0.5,
            },
            feedback: {
              en: 'Throws a practical lifeline to exporting manufacturers and adds export FX reserves, though targeted subsidies slightly complicate pure single-rate orthodoxy.',
              tr: 'İhracatçı sanayiciye can simidi olur ve döviz rezervlerini destekler; ancak seçici kredi teşvikleri tek faiz sadeliğini hafifçe karmaşıklaştırır.',
            },
            balanceSheetNote: {
              en: 'Cushions real-sector employment while recycling export FX receipts back into central bank reserves.',
              tr: 'Reel sektör istihdamını desteklerken ihracat döviz tahsilatlarını merkez bankası rezervlerine yönlendirir.',
            },
            termsUsed: ['credit-crunch'],
          },
          {
            id: 'mpc-q5-hard-c',
            label: 'C',
            title: {
              en: 'Deliver an early 200 bps relief rate cut',
              tr: 'Erken 200 baz puanlık rahatlatıcı faiz indirimi yap',
            },
            description: {
              en: 'Pivot early to halt rising [[npl|Non-Performing Loans (NPL)]] and calm business lobbies, risking an abrupt credibility reversal.',
              tr: 'Artan [[npl|Takipteki Kredileri]] durdurmak ve iş dünyasını rahatlatmak için erken faiz indirimine geç; ancak ani güven kaybını göze al.',
            },
            effects: {
              liquidity: -15,
              profitability: -15,
              marketTrust: -20,
              risk: -15,
            },
            macroEffects: {
              policyRate: -2.0,
              headlineInflation: 3.5,
              unemployment: -0.6,
            },
            feedback: {
              en: 'Relieves SME financing pressure immediately, but cutting before inflation breaks sparks FX outflows and reignites price expectations.',
              tr: 'KOBİ finansman baskısını anında azaltır ancak enflasyon kırılmadan indirime gitmek döviz çıkışını ve fiyat beklentilerini yeniden alevlendirir.',
            },
            balanceSheetNote: {
              en: 'Stop-go monetary policy erodes credibility sharply, forcing costlier rate hikes later.',
              tr: 'Dur-kalk para politikası güvenilirliği sert biçimde aşındırır ve ileride daha yüksek faiz bedeli doğurur.',
            },
            termsUsed: ['npl', 'credit-crunch'],
          },
        ],
      },
      {
        id: 'mpc-y2-q5-fx-managed-spreads',
        requiredFlag: 'fx_managed_y2',
        title: {
          en: 'Parallel FX Market Spreads & Reserve Drain',
          tr: 'Paralel Kur Makası ve Net Rezerv Erimesi',
        },
        situation: {
          en: 'Months of managed FX defense have opened a 7% [[dual-exchange-rate|Dual Exchange Rate]] gap between official bank quotes and the street bazaar, draining [[net-international-reserves|Net International Reserves]] and straining the [[balance-of-payments|Balance of Payments]].',
          tr: 'Aylardır süren kontrollü kur yönetimi resmi banka kuru ile serbest piyasa arasında %7’lik [[dual-exchange-rate|Çift Kur]] makası açtı; [[net-international-reserves|Net Uluslararası Rezervler]] hızla erirken [[balance-of-payments|Ödemeler Dengesi]] baskı altına giriyor.',
        },
        marketSignal: {
          en: 'PATHWAY [fx_managed_y2]: Parallel FX Gap 7.0% · Net Reserves Falling',
          tr: 'ROTA [fx_managed_y2]: Paralel Kur Makası %7,0 · Net Rezervler Düşüyor',
        },
        keyTerms: ['dual-exchange-rate', 'net-international-reserves', 'balance-of-payments'],
        choices: [
          {
            id: 'mpc-q5-fx-a',
            label: 'A',
            title: {
              en: 'Abandon FX defense and let the currency float freely',
              tr: 'Kur savunmasını bırak ve serbest dalgalı kura geç',
            },
            description: {
              en: 'Close the [[dual-exchange-rate|Dual Exchange Rate]] distortion overnight, halt reserve bleeding, and let market clearing restore [[balance-of-payments|Balance of Payments]] equilibrium.',
              tr: '[[dual-exchange-rate|Çift Kur]] bozulmasını tek seferde bitir, rezerv kanamasını durdur ve [[balance-of-payments|Ödemeler Dengesini]] piyasa fiyatlamasına bırak.',
            },
            effects: {
              liquidity: 15,
              profitability: -15,
              marketTrust: 15,
              risk: 5,
            },
            macroEffects: {
              headlineInflation: 4.0,
              currentAccount: 0.9,
            },
            feedback: {
              en: 'Painful one-off inflation pass-through as the currency adjusts, but ending artificial FX defense stops reserve hemorrhage and immediately restores market transparency.',
              tr: 'Kur uyumu tek seferlik sert enflasyon geçişkenliği yaratır; ancak yapay kur savunmasını bitirmek rezerv kanamasını durdurur ve piyasa şeffaflığını geri getirir.',
            },
            balanceSheetNote: {
              en: 'Eliminating dual exchange rates restores official export FX repatriation and protects remaining net reserves.',
              tr: 'Çift kurun ortadan kalkması resmi ihracat döviz girişini yeniden canlandırır ve net rezervleri korur.',
            },
            termsUsed: ['dual-exchange-rate', 'balance-of-payments'],
          },
          {
            id: 'mpc-q5-fx-b',
            label: 'B',
            title: {
              en: 'Negotiate a bilateral central bank FX swap line',
              tr: 'İkili merkez bankası döviz swap hattı müzakere et',
            },
            description: {
              en: 'Bolster gross headline vaults via a bilateral swap agreement while keeping managed FX stability intact—knowing analysts scrutinize [[net-international-reserves|Net International Reserves]].',
              tr: 'Yönetimli kur istikrarını sürdürürken ikili swap anlaşmasıyla brüt kasayı destekle; ancak analistlerin swap hariç [[net-international-reserves|Net Rezervlere]] baktığını unutma.',
            },
            effects: {
              liquidity: 20,
              profitability: 0,
              marketTrust: -10,
              risk: 0,
            },
            feedback: {
              en: 'Buys immediate balance-of-payments breathing room, though rating agencies discount borrowed swap reserves when assessing true net adequacy.',
              tr: 'Ödemeler dengesine acil nefes aldırır ancak derecelendirme kuruluşları borçlanılan swap rezervlerini gerçek net yeterlilikten düşer.',
            },
            balanceSheetNote: {
              en: 'Boosts gross FX liquidity while simultaneously creating an offsetting off-balance-sheet FX swap liability.',
              tr: 'Brüt döviz likiditesini artırırken aynı anda bilanço dışı döviz swap yükümlülüğü oluşturur.',
            },
            termsUsed: ['net-international-reserves'],
          },
          {
            id: 'mpc-q5-fx-c',
            label: 'C',
            title: {
              en: 'Tighten mandatory FX surrender rules for exporters',
              tr: 'İhracatçılara yönelik zorunlu döviz bozdurma kuralını sıkılaştır',
            },
            description: {
              en: 'Compel exporters to sell a higher share of hard-currency earnings directly to the Central Bank to force FX inflows.',
              tr: 'Döviz girişini zorlamak için ihracatçıların döviz gelirlerinin daha büyük bölümünü doğrudan Merkez Bankasına satmasını zorunlu kıl.',
            },
            effects: {
              liquidity: 10,
              profitability: -5,
              marketTrust: -15,
              risk: 10,
            },
            macroEffects: {
              unemployment: 0.3,
              currentAccount: -0.3,
            },
            feedback: {
              en: 'Captures short-term dollars for central bank vaults, but heavy-handed controls incentivize export under-invoicing and alienate private industry.',
              tr: 'Kısa vadede kasaya döviz getirir ancak sert zorunluluklar ihracatçıyı zorlar, kayıt dışılığı teşvik eder ve piyasa güvenini zedeler.',
            },
            balanceSheetNote: {
              en: 'Administrative FX surrender requirements act as an implicit tax on export competitiveness.',
              tr: 'Zorunlu döviz satış kuralları ihracat rekabetçiliği üzerinde örtük bir vergi etkisi yaratır.',
            },
            termsUsed: ['dual-exchange-rate'],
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
      en: 'Global Commodity & Energy Supply Shock',
      tr: 'Küresel Emtia ve Enerji Arz Şoku',
    },
    macroBaseline: {},
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'mpc-y2-q6-oil-shock',
        title: {
          en: 'Brent Crude +28% Surge & Cost-Push Inflation Wave',
          tr: 'Brent Petrolde %28 Sıçrama ve Maliyet Enflasyonu Dalgası',
        },
        situation: {
          en: 'Geopolitical conflict sends global Brent crude oil up 28% in three weeks, sparking classic [[cost-push-inflation|Cost-Push Inflation]]. The MPC must distinguish [[core-vs-headline-inflation|Core vs. Headline Inflation]] carefully to stop [[second-round-effects|Second-Round Effects]] from infecting wages and services.',
          tr: 'Jeopolitik gerilim üç haftada küresel Brent petrol fiyatını %28 sıçratarak klasik bir [[cost-push-inflation|Maliyet Enflasyonu]] dalgası başlattı. PPK’nın [[second-round-effects|İkinci Tur Etkilerin]] ücret ve hizmetlere yayılmasını önlemek için [[core-vs-headline-inflation|Çekirdek ve Manşet Enflasyon]] ayrımını dikkatle yönetmesi gerekiyor.',
        },
        marketSignal: {
          en: 'ENERGY SHOCK: Brent Oil +28% · Energy Import Bill Rising',
          tr: 'ENERJİ ŞOKU: Brent Petrol +%28 · Enerji İthalat Faturası Kabarıyor',
        },
        keyTerms: ['cost-push-inflation', 'second-round-effects', 'core-vs-headline-inflation'],
        flagConsequences: [
          {
            id: 'mpc-q6-consequence-hawk',
            requiredFlag: 'orthodox_hawk',
            tone: 'positive',
            title: {
              en: 'Pathway Advantage: Anchored Expectations Contain Oil Pass-Through',
              tr: 'Geçmiş Karar Avantajı: Çıpalı Beklentiler Petrol Geçişkenliğini Sınırladı',
            },
            description: {
              en: 'Your orthodox Year-1 pivot anchored market expectations, preventing panicked repricing across non-energy sectors.',
              tr: '1. Yıldaki ortodoks sıkılaşmanız piyasa beklentilerini çıpaladığı için enerji dışı sektörlerde panik fiyatlaması önlendi.',
            },
            effects: {
              liquidity: 0,
              profitability: 0,
              marketTrust: 5,
              risk: 0,
            },
          },
          {
            id: 'mpc-q6-consequence-unorthodox',
            requiredFlag: 'unorthodox_caps',
            tone: 'warning',
            title: {
              en: 'Pathway Fallout: Unanchored Expectations Amplify Energy Shock',
              tr: 'Geçmiş Karar Etkisi: Çıpasız Beklentiler Enerji Şokunu Büyüttü',
            },
            description: {
              en: 'Because Year-1 policy relied on credit caps rather than orthodox rates, retailers immediately pass the oil spike into broad core prices.',
              tr: '1. Yılda ortodoks faiz yerine kredi kısıtlarına dayanıldığı için perakendeciler petrol şokunu anında tüm çekirdek fiyatlara yansıttı.',
            },
            effects: {
              liquidity: 0,
              profitability: -5,
              marketTrust: -5,
              risk: 0,
            },
            macroEffects: {
              headlineInflation: 2.0,
            },
          },
        ],
        choices: [
          {
            id: 'mpc-q6-a',
            label: 'A',
            title: {
              en: 'Look through first-round oil shock; tighten only if Core Inflation rises',
              tr: 'İlk tur petrol etkisini izle; yalnızca Çekirdek Enflasyon artarsa sıkılaş',
            },
            description: {
              en: 'Communicate disciplined [[core-vs-headline-inflation|Core vs. Headline Inflation]] targeting—avoiding knee-jerk recessionary hikes while standing ready against [[second-round-effects|Second-Round Effects]].',
              tr: 'Gereksiz resesyon yaratmadan disiplinli [[core-vs-headline-inflation|Çekirdek Enflasyon]] odağını koru ve [[second-round-effects|İkinci Tur Etkilere]] karşı tetikte kal.',
            },
            effects: {
              liquidity: 0,
              profitability: 5,
              marketTrust: 15,
              risk: 5,
            },
            macroEffects: {
              headlineInflation: 1.0,
              currentAccount: -0.4,
            },
            feedback: {
              en: 'Sophisticated central banking: markets appreciate data-dependent nuance that avoids over-tightening on a supply shock while guarding core inflation.',
              tr: 'Olgun bir merkez bankacılığı yaklaşımı: piyasalar arz şokunda aşırı tepki vermeden çekirdek enflasyonu gözeten veriye dayalı duruşu takdir eder.',
            },
            balanceSheetNote: {
              en: 'Standard textbook response to an exogenous energy shock when expectations are sufficiently anchored.',
              tr: 'Beklentiler yeterince çıpalıyken dışsal enerji şokuna karşı standart ders kitabı yanıtıdır.',
            },
            termsUsed: ['core-vs-headline-inflation', 'second-round-effects'],
          },
          {
            id: 'mpc-q6-b',
            label: 'B',
            title: {
              en: 'Hike rates immediately to crush Second-Round Effects',
              tr: 'İkinci Tur Etkileri önlemek için derhal faiz artır',
            },
            description: {
              en: 'Pre-empt wage and transport price spirals with an immediate hawkish hike against [[cost-push-inflation|Cost-Push Inflation]].',
              tr: '[[cost-push-inflation|Maliyet Enflasyonunun]] ücret ve ulaştırma sarmalına dönüşmesini önlemek için derhal şahin faiz artışı yap.',
            },
            effects: {
              liquidity: 10,
              profitability: 15,
              marketTrust: 10,
              risk: 15,
            },
            macroEffects: {
              policyRate: 3.0,
              headlineInflation: -2.0,
              unemployment: 0.5,
            },
            feedback: {
              en: 'Crushes inflation spillover decisively and draws fresh FX inflows, though tightening into an oil shock visibly squeezes household spending and growth.',
              tr: 'Enflasyon yayılımını kararlıca durdurur ve döviz girişi çeker; ancak petrol şokunun üzerine faiz artırmak tüketimi ve büyümeyi belirgin biçimde sıkıştırır.',
            },
            balanceSheetNote: {
              en: 'Prioritizes nominal price stability aggressively over short-run output stabilization.',
              tr: 'Kısa vadeli çıktı istikrarının önünde agresif biçimde nominal fiyat istikrarını önceliklendirir.',
            },
            termsUsed: ['second-round-effects', 'cost-push-inflation'],
          },
          {
            id: 'mpc-q6-c',
            label: 'C',
            title: {
              en: 'Urge the government to absorb fuel taxes fiscally',
              tr: 'Hükümetten akaryakıt vergilerini mali olarak üstlenmesini iste',
            },
            description: {
              en: 'Recommend a temporary sliding-scale fuel tax cut to shield headline CPI without raising policy rates.',
              tr: 'Politika faizini artırmadan manşet TÜFE’yi korumak için geçici eşel mobil akaryakıt vergisi indirimi öner.',
            },
            effects: {
              liquidity: -5,
              profitability: 5,
              marketTrust: -5,
              risk: -5,
            },
            macroEffects: {
              headlineInflation: -0.5,
              currentAccount: -0.5,
            },
            feedback: {
              en: 'Softens immediate pump prices and protects growth, though widening the fiscal deficit slightly worries bond investors.',
              tr: 'Pompa fiyatlarını ve büyümeyi kısa vadede rahatlatır; ancak büyüyen bütçe açığı tahvil yatırımcılarını hafifçe tedirgin eder.',
            },
            balanceSheetNote: {
              en: 'Shifts the energy shock from consumer CPI onto the sovereign fiscal balance.',
              tr: 'Enerji şokunun yükünü tüketici TÜFE’sinden kamu bütçe dengesine aktarır.',
            },
            termsUsed: ['cost-push-inflation'],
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
      en: 'Banking Sector Maturity Mismatch & Financial Stability',
      tr: 'Bankacılık Vade Uyumsuzluğu ve Finansal İstikrar',
    },
    macroBaseline: {},
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'mpc-y2-q7-banking-duration',
        title: {
          en: 'Commercial Bank Bond Losses & Maturity Mismatch',
          tr: 'Ticari Bankalarda Tahvil Değerleme Zararı ve Vade Uyumsuzluğu',
        },
        situation: {
          en: 'Higher interest rates expose acute [[duration-risk|Duration Risk]] inside commercial banks holding long-term fixed government bonds. Two mid-sized lenders face deposit stress, testing your role as [[lender-of-last-resort|Lender of Last Resort]] without creating [[moral-hazard|Moral Hazard]].',
          tr: 'Yüksek faizler uzun vadeli sabit getirili devlet tahvili taşıyan ticari bankalarda ciddi [[duration-risk|Vade (Durasyon) Riski]] ortaya çıkardı. İki orta ölçekli bankada mevduat stresi baş gösteriyor; [[moral-hazard|Ahlaki Tehlike]] yaratmadan [[lender-of-last-resort|Son Başvuru Merci]] rolünüzü yönetmelisiniz.',
        },
        marketSignal: {
          en: 'BANKING STRESS: Mark-to-Market Bond Losses Rising · Interbank Spreads +140 bps',
          tr: 'BANKACILIK STRESİ: Tahvil Değerleme Zararı Artıyor · Bankalararası Makas +140 bp',
        },
        keyTerms: ['duration-risk', 'lender-of-last-resort', 'moral-hazard'],
        flagConsequences: [
          {
            id: 'mpc-q7-consequence-yield-suppression',
            requiredFlag: 'yield_suppression',
            tone: 'warning',
            title: {
              en: 'Pathway Fallout: Forced Low-Yield Bond Portfolios Deepen Losses',
              tr: 'Geçmiş Karar Etkisi: Zorunlu Düşük Faizli Tahviller Zararı Büyüttü',
            },
            description: {
              en: 'Because you forced banks to hold capped-yield Treasury bonds in Y1 Q3, unrealized duration losses are far deeper—elevating systemic recession risk.',
              tr: 'Y1 Q3’te bankaları düşük faizli Hazine tahvili tutmaya zorladığınız için gerçekleşmemiş vade zararları çok daha derin; sistemik resesyon riski yükseldi.',
            },
            effects: {
              liquidity: 0,
              profitability: 0,
              marketTrust: 0,
              risk: 10,
            },
            macroEffects: {
              unemployment: 0.3,
            },
          },
        ],
        choices: [
          {
            id: 'mpc-q7-a',
            label: 'A',
            title: {
              en: 'Provide collateralized repo liquidity windows without cutting rates',
              tr: 'Faiz indirmeden teminatlı repo likidite penceresi aç',
            },
            description: {
              en: 'Act as a disciplined [[lender-of-last-resort|Lender of Last Resort]] (Bagehot rule)—offering collateralized funding against bonds while keeping monetary policy tight.',
              tr: 'Disiplinli bir [[lender-of-last-resort|Son Başvuru Merci]] olarak (Bagehot kuralı) sıkı para politikasını bozmadan tahvil teminatlı acil repo likiditesi sağla.',
            },
            effects: {
              liquidity: 0,
              profitability: 5,
              marketTrust: 15,
              risk: -10,
            },
            macroEffects: {
              unemployment: -0.2,
            },
            feedback: {
              en: 'Separates financial stability from monetary policy cleanly: calms bank liquidity fears immediately without abandoning your inflation target or rewarding recklessness.',
              tr: 'Finansal istikrarı para politikasından ustaca ayırır: enflasyon hedefinden sapmadan ve sorumsuzluğu ödüllendirmeden bankacılık stresini hızla yatıştırır.',
            },
            balanceSheetNote: {
              en: 'Temporary collateralized central bank repo loans resolve illiquidity while preserving strict inflation discipline.',
              tr: 'Geçici teminatlı repo kredileri sıkı enflasyon disiplinini korurken likidite sıkışıklığını çözer.',
            },
            termsUsed: ['lender-of-last-resort', 'duration-risk'],
            addFlags: ['repo_facility_active'],
          },
          {
            id: 'mpc-q7-b',
            label: 'B',
            title: {
              en: 'Relax regulatory bond-holding ratios gradually',
              tr: 'Düzenleyici tahvil tutma oranlarını kademeli olarak gevşet',
            },
            description: {
              en: 'Phase out legacy bond-holding rules so banks can rebalance [[duration-risk|Duration Risk]] organically over several quarters.',
              tr: 'Bankaların [[duration-risk|Vade Riskini]] birkaç çeyreğe yayarak organik biçimde dengelemesi için eski tahvil tutma kurallarını kademeli kaldır.',
            },
            effects: {
              liquidity: 0,
              profitability: 0,
              marketTrust: 5,
              risk: -5,
            },
            feedback: {
              en: 'A measured regulatory normalization that improves bank balance-sheet flexibility gradually without triggering sudden liquidity shocks.',
              tr: 'Ani şok yaratmadan bankaların bilanço esnekliğini kademeli olarak iyileştiren ölçülü bir normalleşme adımıdır.',
            },
            balanceSheetNote: {
              en: 'Reduces regulatory distortion slowly while keeping monetary stance unchanged.',
              tr: 'Para politikası duruşunu değiştirmeden düzenleyici bozulmaları kademeli olarak azaltır.',
            },
            termsUsed: ['duration-risk'],
          },
          {
            id: 'mpc-q7-c',
            label: 'C',
            title: {
              en: 'Bail out distressed mid-sized banks directly via asset purchases',
              tr: 'Zor durumdaki bankaları doğrudan varlık alımıyla kurtar',
            },
            description: {
              en: 'Absorb underwater bonds at face value onto the Central Bank’s balance sheet—halting distress fast at the cost of massive [[moral-hazard|Moral Hazard]] and money printing.',
              tr: 'Zarardaki tahvilleri nominal değerden Merkez Bankası bilançosuna devral; paniği hemen kes ancak ağır [[moral-hazard|Ahlaki Tehlike]] ve para basma maliyetini göze al.',
            },
            effects: {
              liquidity: -15,
              profitability: -15,
              marketTrust: -20,
              risk: -10,
            },
            macroEffects: {
              headlineInflation: 3.0,
            },
            feedback: {
              en: 'Stops bank failures instantly, but monetizing bank losses expands base money, fuels inflation, and severely damages central bank credibility.',
              tr: 'Banka iflaslarını anında durdurur ancak zararların parasallaştırılması para tabanını genişletir, enflasyonu körükler ve güvenilirliği ağır biçimde zedeler.',
            },
            balanceSheetNote: {
              en: 'Unsterilized asset bailouts monetize private risk and undermine future market discipline.',
              tr: 'Sterilize edilmemiş kurtarma alımları özel sektör riskini kamuya yükler ve piyasa disiplinini bozar.',
            },
            termsUsed: ['moral-hazard'],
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
      en: 'Sovereign Credit Rating Review & Reserve Adequacy',
      tr: 'Ülke Kredi Notu İncelemesi ve Rezerv Yeterliliği',
    },
    macroBaseline: {},
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'mpc-y2-q8-rating-review',
        title: {
          en: 'International Sovereign Credit Rating Review',
          tr: 'Uluslararası Kredi Derecelendirme Kuruluşları İncelemesi',
        },
        situation: {
          en: 'Global sovereign rating committees visit the Central Bank to inspect IMF [[reserve-adequacy|Reserve Adequacy (ARA)]] ratios and verify true [[central-bank-independence|Central Bank Independence]]. A favorable verdict will compress your [[sovereign-spread|Sovereign Spread]] across global capital markets.',
          tr: 'Uluslararası kredi derecelendirme heyetleri IMF [[reserve-adequacy|Rezerv Yeterliliği (ARA)]] rasyolarını ve gerçek [[central-bank-independence|Merkez Bankası Bağımsızlığını]] incelemek üzere Ankara’da. Olumlu bir karar küresel piyasalarda [[sovereign-spread|Ülke Tahvil Risk Priminizi]] hızla daraltacak.',
        },
        marketSignal: {
          en: 'RATING REVIEW: 5Y Sovereign Spread Watching Governance & Net Reserves',
          tr: 'NOT İNCELEMESİ: 5Y Ülke Risk Primi Yönetişim ve Net Rezervlere Odaklı',
        },
        keyTerms: ['reserve-adequacy', 'central-bank-independence', 'sovereign-spread'],
        flagConsequences: [
          {
            id: 'mpc-q8-consequence-independence',
            requiredFlag: 'fought_fiscal_dominance',
            tone: 'positive',
            title: {
              en: 'Pathway Advantage: Proven Institutional Independence Recognized',
              tr: 'Geçmiş Karar Avantajı: Kanıtlanmış Kurumsal Bağımsızlık Ödüllendirildi',
            },
            description: {
              en: 'Rating analysts cite your hawkish stand against pre-election fiscal dominance in Y1 Q3 as decisive proof of operational independence.',
              tr: 'Derecelendirme analistleri, Y1 Q3’te seçim öncesi mali baskınlığa karşı sergilediğiniz şahin duruşu operasyonel bağımsızlığın somut kanıtı olarak övdü.',
            },
            effects: {
              liquidity: 5,
              profitability: 0,
              marketTrust: 5,
              risk: 0,
            },
          },
        ],
        choices: [
          {
            id: 'mpc-q8-a',
            label: 'A',
            title: {
              en: 'Present strict rules-based policy & zero political interference',
              tr: 'Katı kural tabanlı para politikası ve tam bağımsızlık sunumu yap',
            },
            description: {
              en: 'Showcase transparent inflation models, strict [[central-bank-independence|Central Bank Independence]], and improving [[reserve-adequacy|Reserve Adequacy (ARA)]] to secure a sovereign upgrade.',
              tr: 'Kredi notu artışı kazanmak için şeffaf enflasyon modellerini, tam [[central-bank-independence|Merkez Bankası Bağımsızlığını]] ve güçlenen [[reserve-adequacy|Rezerv Yeterliliğini]] sun.',
            },
            effects: {
              liquidity: 15,
              profitability: 10,
              marketTrust: 20,
              risk: 5,
            },
            macroEffects: {
              headlineInflation: -2.0,
              currentAccount: 0.2,
            },
            feedback: {
              en: 'Secured a sovereign credit rating upgrade! Sovereign spreads tighten sharply and long-term institutional capital flows into local bonds.',
              tr: 'Ülke kredi notu artışı geldi! Ülke risk primi hızla daralır ve uzun vadeli kurumsal sermaye yerli tahvillere yönelir.',
            },
            balanceSheetNote: {
              en: 'Lower Sovereign Spread cuts external refinancing costs for both the Treasury and private exporters.',
              tr: 'Daralan Ülke Risk Primi hem Hazine hem özel sektör ihracatçıları için dış borçlanma maliyetini düşürür.',
            },
            termsUsed: ['central-bank-independence', 'sovereign-spread'],
            addFlags: ['rating_upgrade'],
          },
          {
            id: 'mpc-q8-b',
            label: 'B',
            title: {
              en: 'Emphasize rapid GDP growth & domestic bank resilience',
              tr: 'Hızlı GSYH büyümesini ve yerli bankacılık dayanıklılığını öne çıkar',
            },
            description: {
              en: 'Focus the delegation briefing on headline growth momentum rather than hard disinflation rules, keeping near-term growth sentiment upbeat.',
              tr: 'Heyet sunumunda sıkı dezenflasyon kuralları yerine büyüme ivmesini öne çıkararak kısa vadeli büyüme algısını destekle.',
            },
            effects: {
              liquidity: 0,
              profitability: -5,
              marketTrust: -5,
              risk: -5,
            },
            feedback: {
              en: 'Agencies keep the sovereign rating unchanged on "Stable" outlook—noting that growth looks solid but inflation credibility still needs stronger proof.',
              tr: 'Kuruluşlar notu "Durağan" görünümle sabit bırakır; büyümenin güçlü olduğunu ancak enflasyon güvenilirliğinin daha fazla kanıt gerektirdiğini belirtir.',
            },
            balanceSheetNote: {
              en: 'Missed upgrade opportunity keeps external borrowing spreads elevated entering Year 3.',
              tr: 'Kaçırılan not artışı 3. Yıla girerken dış borçlanma faiz marjlarını yüksek tutar.',
            },
            termsUsed: ['sovereign-spread'],
          },
          {
            id: 'mpc-q8-c',
            label: 'C',
            title: {
              en: 'Commit to an explicit net FX reserve floor target',
              tr: 'Açık ve bağlayıcı bir net döviz rezervi taban hedefi taahhüt et',
            },
            description: {
              en: 'Publish quarterly net [[reserve-adequacy|Reserve Adequacy (ARA)]] floors to lock in external buffers, even if strict accumulation slows domestic credit.',
              tr: 'Dış tamponları kalıcı kılmak için çeyreklik net [[reserve-adequacy|Rezerv Yeterliliği]] taban hedefleri ilan et.',
            },
            effects: {
              liquidity: 20,
              profitability: 5,
              marketTrust: 10,
              risk: 10,
            },
            macroEffects: {
              currentAccount: 0.4,
              unemployment: 0.2,
            },
            feedback: {
              en: 'External bondholders applaud the hard reserve floor and FX buffers surge, though strict reserve targets constrain domestic policy flexibility.',
              tr: 'Yabancı tahvil yatırımcıları net rezerv tabanını memnuniyetle karşılar ve rezervler hızla güçlenir; ancak katı hedef iç politika esnekliğini daraltır.',
            },
            balanceSheetNote: {
              en: 'Explicit reserve floors anchor external solvency metrics and deter speculative FX positioning.',
              tr: 'Açık rezerv tabanları dış ödeme gücü göstergelerini çıpalar ve spekülatif kur ataklarını caydırır.',
            },
            termsUsed: ['reserve-adequacy'],
          },
        ],
      },
    ],
  },
];

// ============================================================================
// SCENARIO 2: CENTRAL BANK MPC — YEAR 3 (Q9 – Q12)
// ============================================================================
const MPC_YEAR_3_QUARTERS: QuarterDefinition[] = [
  {
    quarterNumber: 9,
    year: 3,
    quarterOfYear: 1,
    label: 'Y3 • Q9',
    theme: {
      en: 'Services Inflation & Rent Stickiness',
      tr: 'Hizmet Enflasyonu ve Kira Katılığı',
    },
    macroBaseline: {},
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'mpc-y3-q9-services-stickiness',
        title: {
          en: 'The Last Mile: Services Inflation Stuck at 34%',
          tr: 'Son Mil Sınavı: Hizmet Enflasyonu %34’te Yapışık',
        },
        situation: {
          en: 'Core goods inflation has dropped to 18%, yet rents, tuition, and healthcare remain stuck at 34% due to [[backward-indexation|Backward Indexation]] and deep [[price-stickiness|Price Stickiness]]. Markets debate whether to wait for clear [[services-disinflation|Services Disinflation]] before starting rate cuts.',
          tr: 'Temel mal enflasyonu %18’e geriledi ancak kira, eğitim ve sağlık fiyatları [[backward-indexation|Geçmişe Dönük Endeksleme]] ve [[price-stickiness|Fiyat Katılığı]] nedeniyle %34’te yapışık kaldı. Piyasalar faiz indirimine başlamadan önce net [[services-disinflation|Hizmet Enflasyonu Yavaşlaması]] beklenip beklenmeyeceğini tartışıyor.',
        },
        marketSignal: {
          en: 'Goods CPI 18.0% · Services CPI 34.0% · Rate-Cut Timing Debate',
          tr: 'Mal TÜFE %18,0 · Hizmet TÜFE %34,0 · Faiz İndirimi Zamanlama Tartışması',
        },
        keyTerms: ['price-stickiness', 'backward-indexation', 'services-disinflation'],
        choices: [
          {
            id: 'mpc-q9-a',
            label: 'A',
            title: {
              en: 'Delay the rate-cut cycle by two quarters until services break',
              tr: 'Hizmet enflasyonu kırılana kadar faiz indirimini iki çeyrek ertele',
            },
            description: {
              en: 'Hold restrictive real rates firmly to defeat [[backward-indexation|Backward Indexation]] and lock in durable [[services-disinflation|Services Disinflation]].',
              tr: '[[backward-indexation|Geçmişe Dönük Endekslemeyi]] yenmek ve kalıcı [[services-disinflation|Hizmet Enflasyonu Yavaşlaması]] sağlamak için sıkı reel faizleri iki çeyrek daha koru.',
            },
            effects: {
              liquidity: 10,
              profitability: 20,
              marketTrust: 15,
              risk: 15,
            },
            macroEffects: {
              headlineInflation: -5.0,
              unemployment: 0.5,
            },
            feedback: {
              en: 'Crushes backward-looking rent and service pricing definitively and cements institutional credibility, though prolonging high rates adds noticeable employment strain.',
              tr: 'Geçmişe dönük kira ve hizmet fiyatlamasını kesin olarak kırar ve kurumsal güvenilirliği perçinler; ancak yüksek faizin uzaması istihdam baskısını artırır.',
            },
            balanceSheetNote: {
              en: 'Defeating services stickiness secures single-digit headline inflation trajectory in Year 3.',
              tr: 'Hizmet katılığını kırmak 3. Yılda tek haneli manşet enflasyon patikasını güvenceye alır.',
            },
            termsUsed: ['backward-indexation', 'services-disinflation'],
          },
          {
            id: 'mpc-q9-b',
            label: 'B',
            title: {
              en: 'Begin a cautious 150 bps cut while keeping real rates positive',
              tr: 'Reel faizi pozitifte tutarak temkinli 150 baz puan indirime başla',
            },
            description: {
              en: 'Calibrate nominal rates gently downward as headline inflation falls—keeping the real policy stance restrictive while easing recession pressure.',
              tr: 'Manşet enflasyon gerilerken reel duruşu sıkı tutmaya devam ederek nominal faizi 150 bp ölçülü biçimde indir ve resesyon baskısını azalt.',
            },
            effects: {
              liquidity: 0,
              profitability: 5,
              marketTrust: 10,
              risk: -10,
            },
            macroEffects: {
              policyRate: -1.5,
              headlineInflation: -2.0,
              unemployment: -0.3,
            },
            feedback: {
              en: 'Deft soft-landing calibration: preserving positive real yields reassures bondholders while signaling relief to strained manufacturers.',
              tr: 'Ustaca bir yumuşak iniş kalibrasyonu: pozitif reel getirinin korunması tahvil yatırımcılarını rahatlatırken zorlanan sanayicilere nefes aldırır.',
            },
            balanceSheetNote: {
              en: 'Prevents passive over-tightening as falling inflation automatically lifts ex-post real rates.',
              tr: 'Enflasyon düştükçe reel faizin kendiliğinden aşırı sıkılaşmasını (pasif sıkılaşma) dengeler.',
            },
            termsUsed: ['price-stickiness', 'services-disinflation'],
          },
          {
            id: 'mpc-q9-c',
            label: 'C',
            title: {
              en: 'Accelerate cuts to revive construction and housing supply',
              tr: 'İnşaat ve konut arzını canlandırmak için indirimleri hızlandır',
            },
            description: {
              en: 'Deliver a steep rate cut hoping new housing construction solves rent [[price-stickiness|Price Stickiness]], risking a broad demand rebound.',
              tr: 'Yeni konut arzının kira [[price-stickiness|Fiyat Katılığını]] çözeceğini umarak sert faiz indir; ancak genel talep canlanması riskini göze al.',
            },
            effects: {
              liquidity: -15,
              profitability: -15,
              marketTrust: -15,
              risk: -15,
            },
            macroEffects: {
              policyRate: -5.0,
              headlineInflation: 3.5,
              unemployment: -0.6,
              currentAccount: -0.6,
            },
            feedback: {
              en: 'Boosts construction and jobs fast, but housing supply takes years while cheap credit spikes consumer demand immediately—stalling disinflation.',
              tr: 'İnşaatı ve istihdamı hızla canlandırır ancak konut arzı yıllar alırken ucuz kredi tüketim talebini hemen zıplatır ve dezenflasyonu durdurur.',
            },
            balanceSheetNote: {
              en: 'Premature easing re-opens the output gap and sparks domestic FX demand.',
              tr: 'Erken gevşeme çıktı açığını yeniden pozitif bölgeye taşır ve yurt içi döviz talebini tetikler.',
            },
            termsUsed: ['price-stickiness'],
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
      en: 'Global Fed/ECB Rate Pivot & Liquidity Cycle',
      tr: 'Küresel Fed/ECB Faiz Dönüşü ve Likidite Döngüsü',
    },
    macroBaseline: {},
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'mpc-y3-q10-global-pivot',
        title: {
          en: 'Global Fed & ECB Rate Cuts Open External Tailwind',
          tr: 'Fed ve ECB Faiz İndirimleri Küresel Rüzgârı Döndürdü',
        },
        situation: {
          en: 'The US Federal Reserve and ECB begin cutting rates, turning the [[global-liquidity-cycle|Global Liquidity Cycle]] supportive and weakening the US Dollar. You must manage your [[interest-rate-differential|Interest Rate Differential]] carefully to attract inflows without risking [[capital-flight|Capital Flight]].',
          tr: 'ABD Merkez Bankası (Fed) ve ECB faiz indirimlerine başlayarak [[global-liquidity-cycle|Küresel Likidite Döngüsünü]] destekleyici hale getirdi ve dolar geriledi. [[capital-flight|Sermaye Kaçışı]] riski doğurmadan girişleri çekmek için [[interest-rate-differential|Faiz Farkını]] özenle yönetmelisiniz.',
        },
        marketSignal: {
          en: 'GLOBAL PIVOT: Fed -50 bps · ECB -50 bps · EM Bond Flows Surging',
          tr: 'KÜRESEL DÖNÜŞ: Fed -50 bp · ECB -50 bp · Gelişen Piyasa Akımları Güçlü',
        },
        keyTerms: ['interest-rate-differential', 'global-liquidity-cycle', 'capital-flight'],
        flagConsequences: [
          {
            id: 'mpc-q10-consequence-upgrade',
            requiredFlag: 'rating_upgrade',
            tone: 'positive',
            title: {
              en: 'Pathway Advantage: Rating Upgrade Magnifies Global Bond Inflows',
              tr: 'Geçmiş Karar Avantajı: Not Artışı Küresel Fon Girişlerini Katladı',
            },
            description: {
              en: 'Thanks to your Y2 Q8 sovereign credit upgrade, global pension and sovereign funds overweight your bonds as the Fed pivots—pouring fresh hard currency into net reserves.',
              tr: 'Y2 Q8’de kazandığınız ülke kredi notu artışı sayesinde Fed indirimleriyle birlikte küresel emeklilik fonları tahvillerinize ağırlık verdi ve net rezervler güçlendi.',
            },
            effects: {
              liquidity: 10,
              profitability: 0,
              marketTrust: 5,
              risk: 0,
            },
          },
        ],
        choices: [
          {
            id: 'mpc-q10-a',
            label: 'A',
            title: {
              en: 'Synchronize gradual cuts keeping an attractive Interest Rate Differential',
              tr: 'Cazip Faiz Farkını koruyarak kademeli faiz indirimlerini senkronize et',
            },
            description: {
              en: 'Ease policy in lockstep with the [[global-liquidity-cycle|Global Liquidity Cycle]] while preserving a healthy [[interest-rate-differential|Interest Rate Differential]] that keeps FX inflows strong.',
              tr: 'Döviz girişlerini güçlü tutan sağlıklı [[interest-rate-differential|Faiz Farkını]] koruyarak [[global-liquidity-cycle|Küresel Likidite Döngüsüyle]] uyumlu kademeli indirime git.',
            },
            effects: {
              liquidity: 15,
              profitability: 10,
              marketTrust: 15,
              risk: -10,
            },
            macroEffects: {
              policyRate: -3.5,
              headlineInflation: -3.0,
              unemployment: -0.4,
            },
            feedback: {
              en: 'Goldilocks monetary execution: reserves expand, inflation keeps falling, and lower borrowing rates lift domestic employment cleanly.',
              tr: 'Mükemmel dengede para politikası: rezervler büyür, enflasyon düşmeye devam eder ve gerileyen faizler istihdamı sağlıklı biçimde destekler.',
            },
            balanceSheetNote: {
              en: 'Captures global risk-on liquidity while keeping real yields firmly above peer emerging markets.',
              tr: 'Reel getiriyi emsal gelişen piyasaların üzerinde tutarak küresel risk iştahı rüzgârından maksimum yararlanır.',
            },
            termsUsed: ['interest-rate-differential', 'global-liquidity-cycle'],
          },
          {
            id: 'mpc-q10-b',
            label: 'B',
            title: {
              en: 'Keep domestic rates elevated to lock in multi-year disinflation',
              tr: 'Çok yıllı dezenflasyonu kilitlemek için yurt içi faizleri yüksek tut',
            },
            description: {
              en: 'Widen the [[interest-rate-differential|Interest Rate Differential]] further to pull in record FX reserves and hammer inflation down toward single digits.',
              tr: 'Rekor döviz rezervi çekmek ve enflasyonu tek haneye zorlamak için [[interest-rate-differential|Faiz Farkını]] daha da aç.',
            },
            effects: {
              liquidity: 20,
              profitability: 15,
              marketTrust: 10,
              risk: 10,
            },
            macroEffects: {
              headlineInflation: -4.5,
              unemployment: 0.4,
            },
            feedback: {
              en: 'Locks in dramatic disinflation and massive reserve buffers, though keeping rates high while the world eases stretches domestic industry.',
              tr: 'Keskin dezenflasyon ve dev rezerv tamponu sağlar; ancak dünya gevşerken yüksek faizde kalmak yurt içi sanayiyi zorlar.',
            },
            balanceSheetNote: {
              en: 'Maximizes real yield spread and price-stability insurance at the margin of domestic output.',
              tr: 'Yurt içi üretim marjı pahasına reel getiri farkını ve fiyat istikrarı sigortasını maksimize eder.',
            },
            termsUsed: ['interest-rate-differential'],
          },
          {
            id: 'mpc-q10-c',
            label: 'C',
            title: {
              en: 'Cut aggressively to ignite domestic credit growth',
              tr: 'İç kredi büyümesini ateşlemek için agresif faiz indir',
            },
            description: {
              en: 'Slash rates faster than the Fed/ECB to boost GDP growth, risking narrowed spreads and renewed [[capital-flight|Capital Flight]].',
              tr: 'Büyümeyi sıçratmak için Fed/ECB’den daha hızlı faiz indir; ancak daralan getiri farkı ve [[capital-flight|Sermaye Kaçışı]] riskini al.',
            },
            effects: {
              liquidity: -10,
              profitability: -15,
              marketTrust: -10,
              risk: -15,
            },
            macroEffects: {
              policyRate: -6.5,
              headlineInflation: 2.5,
              unemployment: -0.7,
              currentAccount: -0.7,
            },
            feedback: {
              en: 'Sparks a quick credit and hiring bounce, but compressing the yield differential triggers foreign bond redemptions and fresh inflation pressure.',
              tr: 'Hızlı bir kredi ve istihdam sıçraması yaratır ancak faiz farkının daralması yabancı tahvil çıkışına ve yeniden enflasyon baskısına yol açar.',
            },
            balanceSheetNote: {
              en: 'Excessive easing relative to global benchmarks erodes external financing stability.',
              tr: 'Küresel göstergelere göre aşırı gevşeme dış finansman istikrarını aşındırır.',
            },
            termsUsed: ['capital-flight'],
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
      en: 'Structural Reform & Monetary Policy Limits',
      tr: 'Yapısal Reformlar ve Para Politikasının Sınırları',
    },
    macroBaseline: {},
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'mpc-y3-q11-structural-limits',
        title: {
          en: 'Exporter Lobby Clash & The Limits of Monetary Policy',
          tr: 'İhracatçı Baskısı ve Para Politikasının Sınırları',
        },
        situation: {
          en: 'Manufacturing chambers lobby Parliament intensely against tight real rates, insisting that [[supply-side-reform|Supply-Side Reform]] and [[total-factor-productivity|Total Factor Productivity]]—not interest rates—must drive lasting disinflation. You must decide whether to defend the [[neutral-rate|Neutral Rate (r*)]] or accommodate exporters.',
          tr: 'Sanayi ve ihracatçı birlikleri sıkı reel faizlere karşı yoğun lobi yaparak kalıcı dezenflasyonun faizle değil [[supply-side-reform|Arz Yönlü Yapısal Reformlar]] ve [[total-factor-productivity|Toplam Faktör Verimliliği]] ile sağlanacağını savunuyor. [[neutral-rate|Doğal Faiz Oranını (r*)]] savunmak ile ihracatçıya taviz vermek arasında karar vermelisiniz.',
        },
        marketSignal: {
          en: 'POLICY DEBATE: Real Rate vs Neutral r* · Exporter Chambers Demanding FX Relief',
          tr: 'POLİTİKA TARTIŞMASI: Reel Faiz vs Nötr r* · İhracatçılar Kur Desteği İstiyor',
        },
        keyTerms: ['neutral-rate', 'total-factor-productivity', 'supply-side-reform'],
        choices: [
          {
            id: 'mpc-q11-a',
            label: 'A',
            title: {
              en: 'Call publicly for structural reforms while defending Neutral Rate (r*)',
              tr: 'Nötr Faiz (r*) disiplinini savunurken yapısal reform çağrısı yap',
            },
            description: {
              en: 'State candidly that monetary policy will stay above [[neutral-rate|Neutral Rate (r*)]] until inflation hits target, urging Parliament to pass [[supply-side-reform|Supply-Side Reform]] that lifts [[total-factor-productivity|Total Factor Productivity]].',
              tr: 'Enflasyon hedefe inene kadar [[neutral-rate|Nötr Faiz (r*)]] disiplininin süreceğini açıkça bildir ve [[total-factor-productivity|Toplam Faktör Verimliliğini]] artıracak [[supply-side-reform|Yapısal Reformlar]] için çağrı yap.',
            },
            effects: {
              liquidity: 5,
              profitability: 15,
              marketTrust: 20,
              risk: 5,
            },
            macroEffects: {
              headlineInflation: -2.5,
              currentAccount: 0.3,
            },
            feedback: {
              en: 'Statesmanlike central banking: sets clear institutional boundaries between monetary policy and structural reform, earning top marks from economists and global markets.',
              tr: 'Devlet adamı niteliğinde merkez bankacılığı: para politikası ile yapısal reform sınırlarını net çizer ve küresel piyasalardan tam not alır.',
            },
            balanceSheetNote: {
              en: 'Defending r* prevents late-cycle inflation relapse while anchoring long-term sovereign yields.',
              tr: 'r* disiplinini korumak döngü sonu enflasyon nüksünü önler ve uzun vadeli devlet tahvili faizlerini çıpalar.',
            },
            termsUsed: ['neutral-rate', 'supply-side-reform', 'total-factor-productivity'],
          },
          {
            id: 'mpc-q11-b',
            label: 'B',
            title: {
              en: 'Launch a targeted green & tech investment credit window',
              tr: 'Yeşil dönüşüm ve yüksek teknoloji yatırımları için hedefli kredi penceresi aç',
            },
            description: {
              en: 'Keep headline policy disciplined while channeling targeted investment credit toward projects that raise [[total-factor-productivity|Total Factor Productivity]] and energy efficiency.',
              tr: 'Ana politika duruşunu korurken [[total-factor-productivity|Toplam Faktör Verimliliğini]] ve enerji verimliliğini artıran yatırımlara hedefli kredi desteği sun.',
            },
            effects: {
              liquidity: -5,
              profitability: 0,
              marketTrust: 0,
              risk: -10,
            },
            macroEffects: {
              unemployment: -0.3,
              currentAccount: 0.2,
            },
            feedback: {
              en: 'Eases industrial tension and funds productive capacity upgrades, though quasi-fiscal credit allocation slightly trims FX buffer accumulation.',
              tr: 'Sanayi gerilimini yumuşatır ve üretken kapasite dönüşümünü fonlar; ancak hedefli kredi tahsisi rezerv birikimini hafifçe sınırlar.',
            },
            balanceSheetNote: {
              en: 'Balances productivity investment support against strict balance-sheet neutrality.',
              tr: 'Verimlilik yatırımı desteği ile bilanço tarafsızlığı arasında dengeli bir ara yol sunar.',
            },
            termsUsed: ['total-factor-productivity'],
          },
          {
            id: 'mpc-q11-c',
            label: 'C',
            title: {
              en: 'Yield to exporter pressure and engineer a weaker currency',
              tr: 'İhracatçı baskısına boyun eğ ve kuru kontrollü olarak zayıflat',
            },
            description: {
              en: 'Cut rates and buy FX aggressively to depreciate the currency for manufacturing exporters, sacrificing hard-won inflation progress.',
              tr: 'İmalat ihracatçılarına nefes aldırmak için faiz indirip kuru zayıflat; zor kazanılan dezenflasyon ilerlemesinden taviz ver.',
            },
            effects: {
              liquidity: 10,
              profitability: -20,
              marketTrust: -20,
              risk: -10,
            },
            macroEffects: {
              policyRate: -4.0,
              headlineInflation: 5.5,
              unemployment: -0.4,
              currentAccount: 0.7,
            },
            feedback: {
              en: 'Exports and jobs get an immediate jolt, but deliberately weakening the currency destroys three years of credibility and sends inflation roaring back.',
              tr: 'İhracat ve istihdam anlık ivme kazanır ancak kuru bilinçli zayıflatmak üç yıllık güvenilirliği yıkar ve enflasyonu yeniden tırmandırır.',
            },
            balanceSheetNote: {
              en: 'Competitive devaluation triggers rapid import pass-through and reverses expectation anchoring.',
              tr: 'Rekabetçi devalüasyon hızlı ithalat geçişkenliğini tetikler ve beklenti çıpasını koparır.',
            },
            termsUsed: ['neutral-rate'],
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
      en: 'End of 3-Year Mandate — Monetary Legacy',
      tr: '3 Yıllık Görev Sonu — Para Politikası Mirası',
    },
    macroBaseline: {},
    triggerDynamicEvent: false,
    includeBoardAllocation: false,
    coreEvents: [
      {
        id: 'mpc-y3-q12-monetary-legacy',
        title: {
          en: 'Final Parliamentary Address & Monetary Regime Legacy',
          tr: 'Meclis Final Sunumu ve Kalıcı Para Politikası Doktrini',
        },
        situation: {
          en: 'Your 12-quarter MPC term concludes. Addressing Parliament and global markets, you must codify the Central Bank’s long-term charter—choosing between a strict [[price-stability-mandate|Price Stability Mandate]] under an [[inflation-targeting-regime|Inflation Targeting Regime]] or broader flexibility to sustain [[macroeconomic-equilibrium|Macroeconomic Equilibrium]].',
          tr: '12 çeyreklik PPK görev süreniz sona eriyor. Meclis ve küresel piyasalar önünde Merkez Bankasının kalıcı anayasasını belirleyeceksiniz: [[inflation-targeting-regime|Enflasyon Hedeflemesi Rejimi]] altında katı bir [[price-stability-mandate|Fiyat İstikrarı Temel Görevi]] mi, yoksa [[macroeconomic-equilibrium|Makroekonomik Denge]] için daha geniş esneklik mi?',
        },
        marketSignal: {
          en: 'FINAL MANDATE: Y3 Q12 Legacy Vote · Institutional Framework Charter',
          tr: 'FİNAL DOKTRİNİ: Y3 Q12 Kapanışı · Kurumsal Para Politikası Çerçevesi',
        },
        keyTerms: ['price-stability-mandate', 'inflation-targeting-regime', 'macroeconomic-equilibrium'],
        choices: [
          {
            id: 'mpc-q12-a',
            label: 'A',
            title: {
              en: 'Institutionalize a strict single-mandate Inflation Targeting framework',
              tr: 'Katı ve tek odaklı Enflasyon Hedeflemesi çerçevesini kurumsallaştır',
            },
            description: {
              en: 'Enshrine an unambiguous [[price-stability-mandate|Price Stability Mandate]] and transparent [[inflation-targeting-regime|Inflation Targeting Regime]] to cement multi-decade credibility.',
              tr: 'On yıllarca sürecek güvenilirlik için tartışmasız bir [[price-stability-mandate|Fiyat İstikrarı Görevini]] ve şeffaf [[inflation-targeting-regime|Enflasyon Hedeflemesi Rejimini]] yasalaştır.',
            },
            effects: {
              liquidity: 10,
              profitability: 15,
              marketTrust: 20,
              risk: 5,
            },
            macroEffects: {
              headlineInflation: -2.0,
            },
            feedback: {
              en: 'Leaves an enduring institutional legacy: global investors lock in single-digit long-term inflation expectations and treat the Central Bank as a peer of top OECD authorities.',
              tr: 'Kalıcı bir kurumsal miras bırakır: küresel yatırımcılar uzun vadeli tek haneli enflasyon beklentisini fiyatlar ve Merkez Bankasını önde gelen OECD kurumları düzeyinde görür.',
            },
            balanceSheetNote: {
              en: 'Strict single-mandate credibility permanently lowers the economy’s neutral risk premium.',
              tr: 'Tek odaklı fiyat istikrarı güvenilirliği ekonominin yapısal risk primini kalıcı olarak düşürür.',
            },
            termsUsed: ['price-stability-mandate', 'inflation-targeting-regime'],
            addFlags: ['strict_inflation_targeting'],
          },
          {
            id: 'mpc-q12-b',
            label: 'B',
            title: {
              en: 'Propose a dual mandate balancing inflation and full employment',
              tr: 'Enflasyon ve tam istihdamı dengeleyen ikili görev (dual mandate) öner',
            },
            description: {
              en: 'Adopt a Federal Reserve–style dual charter aiming for [[macroeconomic-equilibrium|Macroeconomic Equilibrium]] between low inflation and maximum sustainable employment.',
              tr: 'Düşük enflasyon ile azami sürdürülebilir istihdam arasında [[macroeconomic-equilibrium|Makroekonomik Denge]] kuran Fed benzeri ikili görev çerçevesi öner.',
            },
            effects: {
              liquidity: 0,
              profitability: -5,
              marketTrust: 5,
              risk: -10,
            },
            macroEffects: {
              unemployment: -0.3,
            },
            feedback: {
              en: 'Resonates warmly with labor unions and domestic lawmakers while preserving institutional respect, though bond hawks stay alert for any softening of inflation resolve.',
              tr: 'Sendikalar ve mecliste güçlü karşılık bulur ve kurumsal saygınlığı korur; ancak tahvil şahinleri enflasyon kararlılığında olası yumuşamayı yakından izler.',
            },
            balanceSheetNote: {
              en: 'Institutionalizes balanced output-inflation stabilization once credibility is already established.',
              tr: 'Güvenilirlik tesis edildikten sonra büyüme ve enflasyon arasında dengeli istikrarı kurumsallaştırır.',
            },
            termsUsed: ['macroeconomic-equilibrium'],
            addFlags: ['dual_mandate_charter'],
          },
          {
            id: 'mpc-q12-c',
            label: 'C',
            title: {
              en: 'Declare victory early and normalize all liquidity tools immediately',
              tr: 'Erken zafer ilan et ve tüm likidite araçlarını derhal normalleştir',
            },
            description: {
              en: 'Dismantle sterilization facilities and cut rates sharply to celebrate the end of your term—risking a classic late-cycle relapse.',
              tr: 'Görev sonunu kutlamak için sterilizasyon araçlarını hızla kaldır ve faizleri düşür; ancak klasik bir dönem sonu enflasyon nüksü riskini göze al.',
            },
            effects: {
              liquidity: -10,
              profitability: -10,
              marketTrust: -10,
              risk: -10,
            },
            macroEffects: {
              policyRate: -3.0,
              headlineInflation: 2.5,
              unemployment: -0.3,
            },
            feedback: {
              en: 'Produces a brief market euphoria in retail credit, but premature victory declarations remind investors of past stop-go episodes.',
              tr: 'Bireysel kredilerde kısa bir coşku yaratır ancak erken zafer ilanı yatırımcılara geçmişteki dur-kalk dönemlerini hatırlatır.',
            },
            balanceSheetNote: {
              en: 'Removing liquidity discipline abruptly undermines hard-won disinflation gains.',
              tr: 'Likidite disiplinini aniden gevşetmek zor kazanılan dezenflasyon başarılarını riske atar.',
            },
            termsUsed: ['macroeconomic-equilibrium'],
          },
        ],
      },
    ],
  },
];

// ============================================================================
// SCENARIO 2: DYNAMIC CONDITIONAL EVENT POOL (8 MACRO EVENTS)
// ============================================================================
const MPC_EVENT_POOL: DynamicPoolEvent[] = [
  {
    id: 'mpc-pool-speculative-attack',
    categoryBadge: {
      en: 'SPECULATIVE FX ATTACK',
      tr: 'SPEKÜLATİF KUR SALDIRISI',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'liquidity',
      operator: '<',
      value: 30,
    },
    priority: 100,
    title: {
      en: 'Offshore Swap Speculative Attack on Local Currency',
      tr: 'Offshore Swap Piyasasında Yerel Paraya Spekülatif Saldırı',
    },
    description: {
      en: 'Seeing net FX reserves drop critically low, hedge funds launch a coordinated [[speculative-attack|Speculative Attack]] via the London [[offshore-swap-market|Offshore Swap Market]], shorting the currency aggressively and testing your [[currency-defense|Currency Defense]].',
      tr: 'Net döviz rezervlerinin kritik eşiğin altına indiğini gören hedge fonlar, Londra [[offshore-swap-market|Offshore Swap Piyasası]] üzerinden yerel paraya karşı koordineli bir [[speculative-attack|Spekülatif Kur Saldırısı]] başlatarak [[currency-defense|Kur Savunmanızı]] test ediyor.',
    },
    marketSignal: {
      en: 'FX CRISIS: Currency -5.5% Intraday · Offshore Short Volume Surging',
      tr: 'KUR KRİZİ: Gün İçi -%5,5 Değer Kaybı · Offshore Açığa Satış Patladı',
    },
    terms: ['speculative-attack', 'offshore-swap-market', 'currency-defense'],
    choices: [
      {
        id: 'mpc-attack-a',
        label: 'A',
        title: {
          en: 'Deploy an emergency 400 bps rate hike to break short-sellers',
          tr: 'Açığa satıcıları kırmak için acil 400 baz puan faiz artışı yap',
        },
        description: {
          en: 'Mount an orthodox interest-rate [[currency-defense|Currency Defense]] that makes shorting expensive without burning your remaining FX reserves.',
          tr: 'Kalan döviz rezervlerini yakmadan açığa satışı pahalılaştıran ortodoks faiz temelli [[currency-defense|Kur Savunması]] uygula.',
        },
        effects: {
          liquidity: 15,
          profitability: 10,
          marketTrust: 15,
          risk: 10,
        },
        macroEffects: {
          policyRate: 4.0,
          headlineInflation: -1.0,
        },
        feedback: {
          en: 'Textbook crisis defense: soaring carry cost forces offshore short-sellers to cover immediately, rebuilding reserves and proving institutional resolve.',
          tr: 'Ders kitabı niteliğinde kriz savunması: yükselen taşıma maliyeti offshore açığa satıcıları pozisyon kapatmaya zorlar, rezervleri ve güveni hızla toparlar.',
        },
        balanceSheetNote: {
          en: 'Interest-rate defense protects scarce Net International Reserves while squeezing speculative shorts.',
          tr: 'Faiz savunması kıt Net Uluslararası Rezervleri korurken spekülatif açık pozisyonları tasfiye eder.',
        },
        termsUsed: ['currency-defense', 'speculative-attack'],
      },
      {
        id: 'mpc-attack-b',
        label: 'B',
        title: {
          en: 'Restrict offshore swap liquidity & sell spot FX reserves directly',
          tr: 'Offshore swap likiditesini kıs ve doğrudan spot döviz satışı yap',
        },
        description: {
          en: 'Freeze domestic bank lending to the [[offshore-swap-market|Offshore Swap Market]] while selling reserves to cap intraday volatility.',
          tr: 'Gün içi oynaklığı bastırmak için rezerv satarken yerel bankaların [[offshore-swap-market|Offshore Swap Piyasasına]] likidite vermesini kısıtla.',
        },
        effects: {
          liquidity: -15,
          profitability: -5,
          marketTrust: -15,
          risk: 5,
        },
        feedback: {
          en: 'Halts short-sellers for 48 hours, but choking offshore swap liquidity traps foreign bond investors and drains precious net reserves.',
          tr: 'Açığa satıcıları 48 saatliğine durdurur ancak offshore likiditeyi boğmak yabancı tahvil yatırımcılarını kilitler ve değerli rezervleri eritir.',
        },
        balanceSheetNote: {
          en: 'Damages global investability index standing while depleting central bank FX buffers.',
          tr: 'Merkez bankası döviz tamponlarını azaltırken küresel yatırım yapılabilirlik statüsünü zedeler.',
        },
        termsUsed: ['offshore-swap-market'],
      },
    ],
  },
  {
    id: 'mpc-pool-stagflation-protests',
    categoryBadge: {
      en: 'STAGFLATION BACKLASH',
      tr: 'STAGFLASYON TEPKİSİ',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'risk',
      operator: '>',
      value: 70,
    },
    priority: 98,
    title: {
      en: 'Stagflation Street Protests & Rising Misery Index',
      tr: 'Stagflasyon Protestoları ve Yükselen Sefalet Endeksi',
    },
    description: {
      en: 'Rising unemployment combined with stubborn food prices spikes the [[misery-index|Misery Index]], fueling [[stagflation|Stagflation]] street protests and straining [[social-cohesion|Social Cohesion]] as politicians demand immediate rate cuts.',
      tr: 'Artan işsizlik ile yüksek gıda fiyatlarının birleşmesi [[misery-index|Sefalet Endeksini]] sıçratarak [[stagflation|Stagflasyon]] protestolarını tetikliyor; [[social-cohesion|Toplumsal Uyum]] zorlanırken siyasetçiler acil faiz indirimi talep ediyor.',
    },
    marketSignal: {
      en: 'SOCIAL ALERT: Misery Index Peaking · Political Pressure Intense',
      tr: 'TOPLUMSAL UYARI: Sefalet Endeksi Zirvede · Siyasi Baskı Yoğun',
    },
    terms: ['stagflation', 'misery-index', 'social-cohesion'],
    choices: [
      {
        id: 'mpc-protest-a',
        label: 'A',
        title: {
          en: 'Hold policy firm & publish plain-language purchasing-power roadmap',
          tr: 'Politikayı koru ve halka açık alım gücü yol haritası yayınla',
        },
        description: {
          en: 'Communicate transparently with unions and households on why breaking [[stagflation|Stagflation]] permanently is the only path to real wage recovery—preserving [[social-cohesion|Social Cohesion]] through honesty.',
          tr: 'Sendikalar ve hanehalkıyla şeffaf iletişim kurarak [[stagflation|Stagflasyonu]] kalıcı yenmenin reel ücretleri korumanın tek yolu olduğunu anlat.',
        },
        effects: {
          liquidity: 5,
          profitability: 10,
          marketTrust: 15,
          risk: -5,
        },
        feedback: {
          en: 'Clear, empathetic central bank communication calms public anxiety slightly while proving to markets that you will not cave to populist pressure.',
          tr: 'Anlaşılır ve empatik iletişim toplumsal kaygıyı hafifletirken piyasalara popülist baskıya boyun eğmeyeceğinizi kanıtlar.',
        },
        balanceSheetNote: {
          en: 'Reinforces institutional credibility and lowers long-term inflation risk premiums.',
          tr: 'Kurumsal güvenilirliği pekiştirir ve uzun vadeli enflasyon risk primini düşürür.',
        },
        termsUsed: ['stagflation', 'social-cohesion'],
      },
      {
        id: 'mpc-protest-b',
        label: 'B',
        title: {
          en: 'Deliver an unscheduled 250 bps political relief cut',
          tr: 'Siyasi baskıyı yatıştırmak için plan dışı 250 baz puan faiz indir',
        },
        description: {
          en: 'Ease policy immediately to cool unemployment fears and lower the short-term jobless component of the [[misery-index|Misery Index]].',
          tr: 'İşsizlik kaygısını ve [[misery-index|Sefalet Endeksindeki]] kısa vadeli istihdam baskısını hafifletmek için derhal faiz indir.',
        },
        effects: {
          liquidity: -10,
          profitability: -15,
          marketTrust: -20,
          risk: -15,
        },
        macroEffects: {
          policyRate: -2.5,
          headlineInflation: 3.0,
          unemployment: -0.4,
        },
        feedback: {
          en: 'Eases immediate recession panic and street pressure, but capitulating to political protests shatters credibility and reignites inflation.',
          tr: 'Anlık resesyon paniğini ve sokak baskısını azaltır ancak siyasi tepkiye teslim olmak güvenilirliği parçalar ve enflasyonu yeniden tırmandırır.',
        },
        balanceSheetNote: {
          en: 'Short-term unemployment relief comes at the cost of a severe credibility shock.',
          tr: 'Kısa vadeli işsizlik rahatlaması ağır bir güvenilirlik şoku pahasına elde edilir.',
        },
        termsUsed: ['misery-index'],
      },
    ],
  },
  {
    id: 'mpc-pool-hyperinflation-dollarization',
    categoryBadge: {
      en: 'DOLLARIZATION SPIRAL',
      tr: 'DOLARİZASYON SARMALI',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'profitability',
      operator: '<',
      value: 25,
    },
    priority: 96,
    title: {
      en: 'Hyperinflationary Warning & Weekly USD Repricing',
      tr: 'Hiperenflasyon Uyarısı ve Haftalık Döviz Fiyatlaması',
    },
    description: {
      en: 'With price stability critically eroded, retailers begin repricing electronics and wholesale goods weekly in USD—accelerating [[dollarization|Dollarization]], [[currency-substitution|Currency Substitution]], and the [[velocity-of-money|Velocity of Money]].',
      tr: 'Fiyat istikrarı kritik eşiğe inince perakendeciler ürünleri haftalık olarak USD bazında yeniden fiyatlamaya başladı; [[dollarization|Dolarizasyon]], [[currency-substitution|Para İkamesi]] ve [[velocity-of-money|Paranın Dolaşım Hızı]] hızla tırmanıyor.',
    },
    marketSignal: {
      en: 'CRITICAL CPI ALERT: Weekly FX Pricing Spreading · FX Deposit Share > 60%',
      tr: 'KRİTİK TÜFE UYARISI: Haftalık Döviz Fiyatlaması Yayılıyor · DTH Payı > %60',
    },
    terms: ['dollarization', 'velocity-of-money', 'currency-substitution'],
    choices: [
      {
        id: 'mpc-doll-a',
        label: 'A',
        title: {
          en: 'Launch high-yield inflation-linked local deposits & tighten decisively',
          tr: 'Yüksek reel getirili yerli mevduat teşviki ve kararlı sıkılaştırma başlat',
        },
        description: {
          en: 'Restore positive real local-currency returns immediately to reverse [[dollarization|Dollarization]] and slow the [[velocity-of-money|Velocity of Money]].',
          tr: '[[dollarization|Dolarizasyonu]] tersine çevirmek ve [[velocity-of-money|Paranın Dolaşım Hızını]] yavaşlatmak için yerli parada anında pozitif reel getiri sağla.',
        },
        effects: {
          liquidity: 10,
          profitability: 15,
          marketTrust: 15,
          risk: 10,
        },
        macroEffects: {
          policyRate: 3.5,
          headlineInflation: -3.5,
        },
        feedback: {
          en: 'Halts currency substitution at the root: once savers earn genuinely positive real local yields, deposit dedollarization begins almost immediately.',
          tr: 'Para ikamesini kökünden durdurur: tasarruf sahipleri gerçek pozitif reel TL getirisi gördüğünde ters dolarizasyon hızla başlar.',
        },
        balanceSheetNote: {
          en: 'Incentive-compatible real rates rebuild domestic money demand far more durably than bans.',
          tr: 'Teşvik uyumlu reel faizler, yasaklardan çok daha kalıcı biçimde yerli para talebini yeniden inşa eder.',
        },
        termsUsed: ['dollarization', 'velocity-of-money'],
      },
      {
        id: 'mpc-doll-b',
        label: 'B',
        title: {
          en: 'Ban FX-indexed retail contracts administratively without raising rates',
          tr: 'Faiz artırmadan dövize endeksli perakende sözleşmelerini idari olarak yasakla',
        },
        description: {
          en: 'Impose fines on businesses engaging in [[currency-substitution|Currency Substitution]] while leaving nominal interest rates unchanged.',
          tr: 'Nominal faizlere dokunmadan [[currency-substitution|Para İkamesi]] yapan işletmelere idari para cezası getir.',
        },
        effects: {
          liquidity: -5,
          profitability: -10,
          marketTrust: -15,
          risk: 5,
        },
        feedback: {
          en: 'Drives FX pricing underground rather than fixing negative real yields—worsening market distrust and informal parallel pricing.',
          tr: 'Negatif reel faiz sorununu çözmeden döviz fiyatlamasını kayıt dışına iter; piyasa güvensizliğini derinleştirir.',
        },
        balanceSheetNote: {
          en: 'Price controls treat symptoms while leaving underlying monetary excess intact.',
          tr: 'Fiyat kontrolleri kök parasal genişlemeyi bırakıp yalnızca belirtileri bastırmaya çalışır.',
        },
        termsUsed: ['currency-substitution'],
      },
    ],
  },
  {
    id: 'mpc-pool-imf-consultation',
    categoryBadge: {
      en: 'MULTILATERAL ENDORSEMENT',
      tr: 'ULUSLARARASI DESTEK',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'marketTrust',
      operator: '>',
      value: 70,
    },
    priority: 90,
    title: {
      en: 'IMF & World Bank Praise Orthodox Turnaround — Concessional Credit Offered',
      tr: 'IMF ve Dünya Bankası Ortodoks Dönüşü Övdü — İmtiyazlı Finansman Teklifi',
    },
    description: {
      en: 'Impressed by your disciplined stabilization track record, multilateral lenders offer long-term [[concessional-financing|Concessional Financing]] for green infrastructure and reserve reinforcement—endorsing your [[structural-adjustment|Structural Adjustment]] and strengthening the [[capital-account|Capital Account]].',
      tr: 'Disiplinli istikrar performansınızdan etkilenen uluslararası kalkınma kuruluşları, [[structural-adjustment|Yapısal Uyum]] programınızı onaylayarak [[capital-account|Sermaye Hesabını]] ve rezervleri güçlendirecek uzun vadeli [[concessional-financing|İmtiyazlı Finansman]] sunuyor.',
    },
    marketSignal: {
      en: 'WINDFALL: World Bank / EBRD $6B Low-Cost Facility · Credibility Endorsed',
      tr: 'FIRSAT: Dünya Bankası / EBRD 6 Milyar $ Düşük Maliyetli Kredi · Güven Onayı',
    },
    terms: ['concessional-financing', 'structural-adjustment', 'capital-account'],
    choices: [
      {
        id: 'mpc-imf-a',
        label: 'A',
        title: {
          en: 'Accept World Bank / EBRD concessional project financing',
          tr: 'Dünya Bankası / EBRD imtiyazlı proje finansmanını kabul et',
        },
        description: {
          en: 'Tap below-market [[concessional-financing|Concessional Financing]] to fortify the [[capital-account|Capital Account]] and fund productive green/logistics investments.',
          tr: '[[capital-account|Sermaye Hesabını]] güçlendirmek ve üretken yeşil/lojistik projeleri fonlamak için düşük maliyetli [[concessional-financing|İmtiyazlı Finansmanı]] kabul et.',
        },
        effects: {
          liquidity: 20,
          profitability: 5,
          marketTrust: 15,
          risk: -10,
        },
        macroEffects: {
          unemployment: -0.3,
          currentAccount: 0.3,
        },
        feedback: {
          en: 'Major macro tailwind: long-term concessional dollars flood reserves, lower sovereign spreads, and support non-inflationary investment growth.',
          tr: 'Güçlü makro rüzgâr: uzun vadeli ucuz döviz girişi rezervleri doldurur, ülke risk primini düşürür ve enflasyon yaratmayan yatırımları destekler.',
        },
        balanceSheetNote: {
          en: 'Long-maturity multilateral inflows dramatically improve external debt maturity profile.',
          tr: 'Uzun vadeli çok taraflı sermaye girişleri dış borç vade yapısını belirgin biçimde iyileştirir.',
        },
        termsUsed: ['concessional-financing', 'capital-account'],
      },
      {
        id: 'mpc-imf-b',
        label: 'B',
        title: {
          en: 'Decline external facilities & publish independent Article IV endorsement',
          tr: 'Dış kredi almadan yalnızca bağımsız teknik onay raporunu yayınla',
        },
        description: {
          en: 'Leverage the favorable [[structural-adjustment|Structural Adjustment]] review to attract private global bond buyers while staying completely self-reliant.',
          tr: 'Tam bağımsız kalarak olumlu [[structural-adjustment|Yapısal Uyum]] değerlendirmesini özel küresel tahvil yatırımcılarını çekmek için kullan.',
        },
        effects: {
          liquidity: 10,
          profitability: 5,
          marketTrust: 10,
          risk: 0,
        },
        feedback: {
          en: 'Signals self-sufficient macroeconomic strength and draws healthy private portfolio inflows without adding official multilateral debt.',
          tr: 'Kendi kendine yeten makroekonomik güç sinyali verir ve resmi borç eklemeden sağlıklı özel portföy girişleri çeker.',
        },
        balanceSheetNote: {
          en: 'Independent credibility endorsement lowers market borrowing yields organically.',
          tr: 'Bağımsız teknik onay piyasa borçlanma faizlerini organik olarak aşağı çeker.',
        },
        termsUsed: ['structural-adjustment'],
      },
    ],
  },
  {
    id: 'mpc-pool-bond-auction-stress',
    categoryBadge: {
      en: 'SOVEREIGN BOND STRESS',
      tr: 'DEVLET TAHVİLİ STRESİ',
    },
    triggerCondition: {
      type: 'metric',
      metric: 'marketTrust',
      operator: '<',
      value: 35,
    },
    priority: 94,
    title: {
      en: 'Treasury Bond Auction Under-Subscribed — 400 bps Premium Demanded',
      tr: 'Hazine Tahvil İhalesinde Zayıf Talep — 400 bp Ek Faiz İstendi',
    },
    description: {
      en: 'Low credibility spooks [[primary-dealer|Primary Dealer]] banks, who demand a 400 bps yield premium to absorb new Treasury debt—triggering [[yield-curve-inversion|Yield Curve Inversion]] anxiety and rising [[sovereign-default-risk|Sovereign Default Risk]] chatter.',
      tr: 'Zayıf güvenilirlik [[primary-dealer|Piyasa Yapıcı Bankaları]] tedirgin etti; bankalar yeni Hazine borcunu almak için 400 baz puan ek faiz talep ederken [[yield-curve-inversion|Getiri Eğrisi]] bozulması ve [[sovereign-default-risk|Devlet Borcu Temerrüt Riski]] konuşuluyor.',
    },
    marketSignal: {
      en: 'BOND ALERT: Bid-to-Cover Ratio 0.72x · Auction Yields +400 bps',
      tr: 'TAHVİL UYARISI: Talep Karşılama 0,72x · İhale Faizi +400 bp',
    },
    terms: ['primary-dealer', 'yield-curve-inversion', 'sovereign-default-risk'],
    choices: [
      {
        id: 'mpc-bond-a',
        label: 'A',
        title: {
          en: 'Refuse debt monetization & announce joint fiscal-monetary discipline',
          tr: 'Borç parasallaştırmasını reddet ve ortak mali-parasal disiplin açıkla',
        },
        description: {
          en: 'Let auctions clear at market rates while committing alongside the Finance Ministry to spending restraint—calming [[sovereign-default-risk|Sovereign Default Risk]].',
          tr: 'İhalelerin piyasa faizinden oluşmasına izin ver ve Maliye ile ortak harcama disiplini açıklayarak [[sovereign-default-risk|Devlet Borcu Temerrüt Riskini]] yatıştır.',
        },
        effects: {
          liquidity: 5,
          profitability: 10,
          marketTrust: 20,
          risk: 5,
        },
        feedback: {
          en: 'Courageous institutional reset: reassuring primary dealers that deficits will never be printed away immediately revives demand at the next bond auction.',
          tr: 'Cesur bir kurumsal sıfırlama: açıkların asla para basılarak finanse edilmeyeceğinin garantisi bir sonraki ihalede tahvil talebini hızla canlandırır.',
        },
        balanceSheetNote: {
          en: 'Restores orderly sovereign yield discovery and halts credibility flight.',
          tr: 'Sağlıklı tahvil fiyatlamasını geri getirir ve güven kaybını durdurur.',
        },
        termsUsed: ['primary-dealer', 'sovereign-default-risk'],
      },
      {
        id: 'mpc-bond-b',
        label: 'B',
        title: {
          en: 'Buy unsold Treasury bonds directly via Central Bank balance sheet',
          tr: 'Satılmayan Hazine tahvillerini doğrudan Merkez Bankası bilançosuna al',
        },
        description: {
          en: 'Step in as buyer of last resort to clear the auction and prevent immediate [[yield-curve-inversion|Yield Curve Inversion]]—monetizing the deficit.',
          tr: 'İhaleyi tamamlamak ve [[yield-curve-inversion|Getiri Eğrisi]] şokunu bastırmak için doğrudan Merkez Bankası alımıyla devreye gir.',
        },
        effects: {
          liquidity: -15,
          profitability: -15,
          marketTrust: -20,
          risk: -5,
        },
        macroEffects: {
          headlineInflation: 4.0,
        },
        feedback: {
          en: 'Clears the immediate auction, but direct debt monetization is a classic emerging-market red line—triggering sharp currency and inflation fallout.',
          tr: 'Anlık ihaleyi kapatır ancak doğrudan borç parasallaştırması klasik bir kırmızı çizgidir; sert kur ve enflasyon dalgası doğurur.',
        },
        balanceSheetNote: {
          en: 'Expands monetary base directly to fund fiscal deficits—the textbook trigger of chronic inflation.',
          tr: 'Bütçe açığını kapatmak için parasal tabanı doğrudan genişletmek kronik enflasyonun ders kitabı tetikleyicisidir.',
        },
        termsUsed: ['yield-curve-inversion', 'sovereign-default-risk'],
      },
    ],
  },
  {
    id: 'mpc-pool-export-boom',
    categoryBadge: {
      en: 'EXTERNAL DEMAND BOOM',
      tr: 'DIŞ TALEP CANLANMASI',
    },
    triggerCondition: {
      type: 'default',
    },
    priority: 55,
    title: {
      en: 'Global Semiconductor & Industrial Export Boom',
      tr: 'Küresel Yarı İletken ve Sanayi İhracat Patlaması',
    },
    description: {
      en: 'An unexpected surge in European near-shore industrial orders improves your [[terms-of-trade|Terms of Trade]], narrows the [[trade-balance|Trade Balance]] deficit, and powers [[export-led-growth|Export-Led Growth]]—injecting organic hard currency into the economy.',
      tr: 'Avrupa’dan gelen beklenmedik yakın tedarik sanayi siparişleri [[terms-of-trade|Dış Ticaret Haddinizi]] iyileştiriyor, [[trade-balance|Dış Ticaret Açığını]] daraltıyor ve [[export-led-growth|İhracata Dayalı Büyümeyi]] ateşleyerek organik döviz girişi yaratıyor.',
    },
    marketSignal: {
      en: 'MACRO TAILWIND: Industrial Exports +16% YoY · Trade Deficit Narrowing',
      tr: 'MAKRO RÜZGÂR: Sanayi İhracatı +%16 · Dış Ticaret Açığı Daralıyor',
    },
    terms: ['terms-of-trade', 'trade-balance', 'export-led-growth'],
    choices: [
      {
        id: 'mpc-boom-a',
        label: 'A',
        title: {
          en: 'Absorb export FX inflows into net reserves & sterilize domestic cash',
          tr: 'İhracat döviz girişlerini net rezervlere al ve TL karşılığını sterilize et',
        },
        description: {
          en: 'Convert the [[trade-balance|Trade Balance]] windfall into permanent external reserve strength without letting extra cash overheat domestic prices.',
          tr: '[[trade-balance|Dış Ticaret Dengesi]] iyileşmesini, yurt içi fiyatları ısıtmadan kalıcı net döviz rezervine dönüştür.',
        },
        effects: {
          liquidity: 15,
          profitability: 5,
          marketTrust: 10,
          risk: -10,
        },
        macroEffects: {
          currentAccount: 0.9,
          unemployment: -0.4,
        },
        feedback: {
          en: 'Optimal counter-cyclical reserve management: builds crisis buffers during good export quarters while keeping inflation firmly on track.',
          tr: 'İdeal döngü karşıtı rezerv yönetimi: güçlü ihracat çeyreklerinde kriz tamponu biriktirirken enflasyon patikasını bozmaz.',
        },
        balanceSheetNote: {
          en: 'Turns organic export FX surpluses into durable non-borrowed international reserves.',
          tr: 'Organik ihracat döviz fazlasını borçsuz kalıcı uluslararası rezervlere çevirir.',
        },
        termsUsed: ['trade-balance', 'export-led-growth'],
      },
      {
        id: 'mpc-boom-b',
        label: 'B',
        title: {
          en: 'Let the currency strengthen freely to accelerate disinflation',
          tr: 'Dezenflasyonu hızlandırmak için kurun serbestçe değerlenmesine izin ver',
        },
        description: {
          en: 'Allow stronger [[terms-of-trade|Terms of Trade]] to lift the currency naturally, delivering faster import-price disinflation.',
          tr: 'Güçlenen [[terms-of-trade|Dış Ticaret Haddinin]] kuru doğal biçimde değerlendirmesine izin vererek ithal enflasyonu hızla aşağı çek.',
        },
        effects: {
          liquidity: 5,
          profitability: 15,
          marketTrust: 5,
          risk: 0,
        },
        macroEffects: {
          headlineInflation: -2.0,
          currentAccount: 0.3,
        },
        feedback: {
          en: 'Delivers welcome disinflation momentum without extra rate hikes, though reserves grow more slowly than under active accumulation.',
          tr: 'Ek faiz artışı yapmadan dezenflasyonu hızlandırır; ancak aktif alıma kıyasla rezerv birikimi daha yavaş kalır.',
        },
        balanceSheetNote: {
          en: 'Uses market-driven terms-of-trade appreciation to reinforce price stability.',
          tr: 'Piyasa kaynaklı dış ticaret haddi iyileşmesini fiyat istikrarını desteklemek için kullanır.',
        },
        termsUsed: ['terms-of-trade'],
      },
    ],
  },
  {
    id: 'mpc-pool-agricultural-drought',
    categoryBadge: {
      en: 'AGRICULTURAL SUPPLY SHOCK',
      tr: 'TARIMSAL ARZ ŞOKU',
    },
    triggerCondition: {
      type: 'default',
    },
    priority: 50,
    title: {
      en: 'Severe Domestic Drought Spikes Unprocessed Food +14%',
      tr: 'Şiddetli Kuraklık İşlenmemiş Gıda Fiyatlarını %14 Sıçrattı',
    },
    description: {
      en: 'A severe regional drought triggers an acute agricultural [[supply-shock|Supply Shock]], pushing unprocessed food inflation up 14% in a single month. Under [[engels-law|Engel’s Law]], food dominates household budgets—amplifying [[headline-volatility|Headline Volatility]].',
      tr: 'Şiddetli bölgesel kuraklık ağır bir tarımsal [[supply-shock|Arz Şoku]] yaratarak işlenmemiş gıda fiyatlarını tek ayda %14 sıçrattı. [[engels-law|Engel Yasası]] gereği gıda hanehalkı bütçesinde büyük yer tuttuğundan [[headline-volatility|Manşet Enflasyon Oynaklığı]] hızla artıyor.',
    },
    marketSignal: {
      en: 'FOOD SHOCK: Unprocessed Food +14% MoM · Headline CPI Spiking',
      tr: 'GIDA ŞOKU: İşlenmemiş Gıda Aylık +%14 · Manşet TÜFE Sıçradı',
    },
    terms: ['supply-shock', 'engels-law', 'headline-volatility'],
    choices: [
      {
        id: 'mpc-drought-a',
        label: 'A',
        title: {
          en: 'Publish detailed Core CPI breakdown & hold rates steady against noise',
          tr: 'Detaylı Çekirdek TÜFE analizi yayınla ve geçici oynaklığa karşı faizi sabit tut',
        },
        description: {
          en: 'Explain clearly that monetary tightening cannot fix a weather [[supply-shock|Supply Shock]], guiding markets to focus past transient [[headline-volatility|Headline Volatility]].',
          tr: 'Faiz artışının tarımsal [[supply-shock|Arz Şokunu]] çözemeyeceğini açıkça anlat ve piyasayı geçici [[headline-volatility|Manşet Oynaklığının]] ötesine odakla.',
        },
        effects: {
          liquidity: 0,
          profitability: 5,
          marketTrust: 10,
          risk: 0,
        },
        macroEffects: {
          headlineInflation: 1.5,
        },
        feedback: {
          en: 'Disciplined communication keeps bond markets calm while avoiding unnecessary job losses over a weather-driven harvest drop.',
          tr: 'Disiplinli iletişim tahvil piyasalarını sakin tutar ve hava kaynaklı bir rekolte düşüşü yüzünden gereksiz istihdam kaybını önler.',
        },
        balanceSheetNote: {
          en: 'Demonstrates mature inflation-targeting communication under exogenous food volatility.',
          tr: 'Dışsal gıda oynaklığı altında olgun enflasyon hedeflemesi iletişimini sergiler.',
        },
        termsUsed: ['supply-shock', 'headline-volatility'],
      },
      {
        id: 'mpc-drought-b',
        label: 'B',
        title: {
          en: 'Deliver a symbolic 150 bps hawkish hike to guard household expectations',
          tr: 'Hanehalkı beklentilerini korumak için sembolik 150 bp şahin artış yap',
        },
        description: {
          en: 'Acknowledge [[engels-law|Engel’s Law]] impact on everyday perceptions and signal zero tolerance for food-driven wage demands.',
          tr: '[[engels-law|Engel Yasasının]] günlük algı üzerindeki etkisini dikkate al ve gıda kaynaklı ücret sarmalına sıfır tolerans sinyali ver.',
        },
        effects: {
          liquidity: 5,
          profitability: 10,
          marketTrust: 5,
          risk: 10,
        },
        macroEffects: {
          policyRate: 1.5,
          headlineInflation: 0.5,
          unemployment: 0.2,
        },
        feedback: {
          en: 'Reinforces inflation vigilance among wage-setters, though tightening into a food supply shock mildly pressures domestic retail demand.',
          tr: 'Ücret belirleyiciler nezdinde enflasyon hassasiyetini pekiştirir; ancak arz şokunda sıkılaşmak iç perakende talebini hafifçe baskılar.',
        },
        balanceSheetNote: {
          en: 'Trades slight output drag for stronger household expectation insurance.',
          tr: 'Hanehalkı beklentilerini sigortalamak adına sınırlı büyüme kaybını göze alır.',
        },
        termsUsed: ['engels-law'],
      },
    ],
  },
  {
    id: 'mpc-pool-fintech-cbdc',
    categoryBadge: {
      en: 'MONETARY INNOVATION',
      tr: 'PARASAL İNOVASYON',
    },
    triggerCondition: {
      type: 'default',
    },
    priority: 45,
    title: {
      en: 'FinTech Digital Payments Surge Alters Money Multiplier',
      tr: 'FinTech ve Dijital Ödeme Patlaması Para Çarpanını Değiştirdi',
    },
    description: {
      en: 'Explosive adoption of instant digital wallets shifts funds rapidly between [[m1-vs-m2|M1 vs. M2 Money Supply]] and lifts the effective [[money-multiplier|Money Multiplier]]. Your tech director proposes a regulated [[cbdc|CBDC]] wholesale settlement pilot.',
      tr: 'Anlık dijital cüzdanların hızla yaygınlaşması [[m1-vs-m2|M1 ve M2 Para Arzı]] arasındaki geçişleri hızlandırarak efektif [[money-multiplier|Para Çarpanını]] değiştiriyor. Teknoloji direktörünüz regüle bir [[cbdc|Merkez Bankası Dijital Parası (CBDC)]] toptan takas pilotu öneriyor.',
    },
    marketSignal: {
      en: 'FINTECH SHIFT: Instant Digital Volume +65% · M1 Velocity Rising',
      tr: 'FINTECH DÖNÜŞÜMÜ: Anlık Dijital Hacim +%65 · M1 Hızı Yükseliyor',
    },
    terms: ['money-multiplier', 'm1-vs-m2', 'cbdc'],
    choices: [
      {
        id: 'mpc-cbdc-a',
        label: 'A',
        title: {
          en: 'Launch a regulated wholesale CBDC sandbox & update reserve metrics',
          tr: 'Regüle toptan CBDC pilotu başlat ve rezerv ölçümlerini güncelle',
        },
        description: {
          en: 'Modernize payment oversight with a tier-capped [[cbdc|CBDC]] pilot and real-time [[m1-vs-m2|M1 vs. M2 Money Supply]] telemetry without disintermediating banks.',
          tr: 'Bankacılık sistemini dışlamadan kademeli bir [[cbdc|CBDC]] pilotu ve gerçek zamanlı [[m1-vs-m2|M1/M2 Para Arzı]] izleme altyapısı kur.',
        },
        effects: {
          liquidity: 5,
          profitability: 5,
          marketTrust: 15,
          risk: -5,
        },
        feedback: {
          en: 'Forward-looking monetary modernization: gives the MPC real-time liquidity telemetry and boosts institutional innovation credentials.',
          tr: 'İleri görüşlü parasal modernizasyon: PPK’ya anlık likidite görünürlüğü kazandırır ve kurumsal inovasyon itibarını yükseltir.',
        },
        balanceSheetNote: {
          en: 'Improves central bank visibility over payment velocity and broad money transmission.',
          tr: 'Ödeme hızı ve geniş para aktarımı üzerinde merkez bankası görünürlüğünü güçlendirir.',
        },
        termsUsed: ['cbdc', 'm1-vs-m2'],
      },
      {
        id: 'mpc-cbdc-b',
        label: 'B',
        title: {
          en: 'Extend reserve requirements to digital wallet balances & defer CBDC',
          tr: 'Dijital cüzdan bakiyelerine zorunlu karşılık getir ve CBDC’yi ertele',
        },
        description: {
          en: 'Neutralize the rising [[money-multiplier|Money Multiplier]] directly through payment-institution reserve rules while keeping focus strictly on core inflation.',
          tr: 'Ana odağı enflasyonda tutarken artan [[money-multiplier|Para Çarpanını]] ödeme kuruluşlarına zorunlu karşılık getirerek doğrudan dengele.',
        },
        effects: {
          liquidity: 5,
          profitability: 10,
          marketTrust: 5,
          risk: 5,
        },
        feedback: {
          en: 'Closes monetary leakage cleanly and keeps disinflation tight, though FinTech startups complain about higher compliance costs.',
          tr: 'Parasal sızıntıyı temiz biçimde kapatır ve dezenflasyon sıkılığını korur; ancak FinTech girişimleri uyum maliyetinden şikâyet eder.',
        },
        balanceSheetNote: {
          en: 'Brings non-bank digital liquidity inside the formal monetary-transmission perimeter.',
          tr: 'Banka dışı dijital likiditeyi resmi parasal aktarım çerçevesinin içine alır.',
        },
        termsUsed: ['money-multiplier'],
      },
    ],
  },
];

// ============================================================================
// SCENARIO 2: END-OF-QUARTER MPC STANCES
// ============================================================================
const MPC_QUARTERLY_STANCES: QuarterlyStance[] = [
  {
    id: 'mpc-stance-sterilization',
    code: 'MPC-01 // HAWKISH',
    title: {
      en: 'Hawkish Liquidity Sterilization',
      tr: 'Şahin Likidite Sterilizasyonu',
    },
    description: {
      en: 'Run daily reverse-repo drain auctions to keep overnight market rates firmly pinned at the upper corridor.',
      tr: 'Gecelik piyasa faizlerini üst bantta tutmak için günlük ters repo likidite çekme ihaleleri düzenle.',
    },
    effects: {
      liquidity: 0,
      profitability: 10,
      marketTrust: 5,
      risk: 5,
    },
    macroEffects: {
      headlineInflation: -1.0,
    },
    modifier: {
      id: 'mod-mpc-sterilize',
      label: {
        en: 'Tight Corridor (+5 Price Stability next Q)',
        tr: 'Sıkı Koridor (Sonraki Çeyrek +5 Fiyat İstikrarı)',
      },
      description: {
        en: 'Firm overnight liquidity control adds +5 Price Stability on your next core MPC decision.',
        tr: 'Sıkı gecelik likidite kontrolü bir sonraki ana PPK kararınızda +5 Fiyat İstikrarı katkısı sağlar.',
      },
      nextQuarterBonus: {
        profitability: 5,
      },
    },
  },
  {
    id: 'mpc-stance-reserve-rebuild',
    code: 'MPC-02 // RESERVES',
    title: {
      en: 'Net FX Reserve Rebuild',
      tr: 'Net Döviz Rezervi Biriktirme',
    },
    description: {
      en: 'Channel export inflows and gold purchases systematically into net international reserves to fortify external defense.',
      tr: 'Dış şok savunmasını güçlendirmek için ihracat akımlarını ve altın alımlarını düzenli biçimde net rezervlere yönlendir.',
    },
    effects: {
      liquidity: 10,
      profitability: -5,
      marketTrust: 5,
      risk: 0,
    },
    macroEffects: {
      currentAccount: 0.2,
    },
    modifier: {
      id: 'mod-mpc-reserves',
      label: {
        en: 'FX Buffer (+5 FX Reserves next Q)',
        tr: 'Döviz Tamponu (Sonraki Çeyrek +5 Rezerv)',
      },
      description: {
        en: 'Systematic reserve accumulation adds +5 FX Reserves to your next core MPC decision.',
        tr: 'Düzenli rezerv birikimi bir sonraki ana PPK kararınızda +5 Döviz Rezervi desteği sağlar.',
      },
      nextQuarterBonus: {
        liquidity: 5,
      },
    },
  },
  {
    id: 'mpc-stance-soft-landing',
    code: 'MPC-03 // GROWTH',
    title: {
      en: 'Targeted SME & Soft-Landing Buffer',
      tr: 'Seçici KOBİ ve Yumuşak İniş Tamponu',
    },
    description: {
      en: 'Fine-tune targeted SME and export rediscount quotas to cushion employment without cutting headline policy rates.',
      tr: 'Manşet faizi indirmeden istihdamı korumak için seçici KOBİ ve ihracat reeskont kotalarını ince ayarla.',
    },
    effects: {
      liquidity: -5,
      profitability: -5,
      marketTrust: 0,
      risk: -10,
    },
    macroEffects: {
      unemployment: -0.3,
    },
    modifier: {
      id: 'mod-mpc-soft-landing',
      label: {
        en: 'Soft-Landing Cushion (-5 Recession Risk next Q)',
        tr: 'Yumuşak İniş Tamponu (Sonraki Çeyrek -5 Resesyon Riski)',
      },
      description: {
        en: 'Targeted credit relief cushions Recession Risk by -5 on your next core MPC decision.',
        tr: 'Seçici kredi desteği bir sonraki ana PPK kararınızda Resesyon Riskini -5 puan hafifletir.',
      },
      nextQuarterBonus: {
        risk: -5,
      },
    },
  },
  {
    id: 'mpc-stance-guidance',
    code: 'MPC-04 // CREDIBILITY',
    title: {
      en: 'Transparent Forward Guidance Campaign',
      tr: 'Şeffaf Sözlü Yönlendirme İletişimi',
    },
    description: {
      en: 'Hold open investor briefings, publish inflation fan charts, and coordinate clear expectations messaging.',
      tr: 'Açık yatırımcı toplantıları düzenle, şeffaf enflasyon tahmin aralıkları yayınla ve beklentileri çıpala.',
    },
    effects: {
      liquidity: 0,
      profitability: 5,
      marketTrust: 10,
      risk: 0,
    },
    macroEffects: {
      headlineInflation: -0.5,
    },
    modifier: {
      id: 'mod-mpc-guidance',
      label: {
        en: 'Anchored Guidance (+5 Credibility next Q)',
        tr: 'Çıpalı İletişim (Sonraki Çeyrek +5 Güvenilirlik)',
      },
      description: {
        en: 'Transparent investor communication adds +5 Policy Credibility on your next core MPC decision.',
        tr: 'Şeffaf iletişim bir sonraki ana PPK kararınızda +5 Merkez Bankası Güvenilirliği katkısı sağlar.',
      },
      nextQuarterBonus: {
        marketTrust: 5,
      },
    },
  },
];

// ============================================================================
// EXPORT SCENARIO 2: CENTRAL BANK MPC
// ============================================================================
export const SCENARIO_2_CENTRAL_BANK_MPC: Scenario = {
  id: 'central-bank-mpc',
  code: 'CASE-02 // CENTRAL BANKING & MONETARY POLICY',
  title: {
    en: 'Central Bank MPC Member: The Stagflation Tightrope',
    tr: 'Merkez Bankası PPK Üyesi: Stagflasyon İpinde Denge',
  },
  subtitle: {
    en: 'Steer monetary policy across 12 quarters of 48% inflation, depleted FX reserves, fiscal dominance, oil shocks, and banking duration stress.',
    tr: '%48 enflasyon, zayıf net döviz rezervleri, mali baskınlık, petrol şokları ve bankacılık durasyon stresi altında 12 çeyrek boyunca para politikasını yönetin.',
  },
  role: {
    en: 'Voting MPC Member · Emerging Market Central Bank',
    tr: 'Oy Hakkına Sahip PPK Üyesi · Gelişmekte Olan Ülke Merkez Bankası',
  },
  companyContext: {
    en: 'You join the Monetary Policy Committee amid 48% YoY inflation, negative real interest rates, fragile net FX reserves, and slowing industrial output—tasked with restoring price stability without triggering a stagflationary collapse.',
    tr: 'Yıllık %48 enflasyon, derin negatif reel faiz, zayıf net döviz rezervleri ve yavaşlayan sanayi üretimi ortasında Para Politikası Kuruluna katılıyorsunuz; göreviniz stagflasyonist bir çöküşe yol açmadan fiyat istikrarını yeniden tesis etmek.',
  },
  difficulty: 'Advanced',
  difficultyTr: 'İleri Düzey',
  difficultyLevel: 4,
  playerTitlePrefix: {
    en: 'MPC Member',
    tr: 'PPK Üyesi',
    az: 'PPK Üzvü',
  },
  estimatedMinutes: 45,
  themeId: 'central-bank-mpc',
  totalHorizonQuarters: 12,
  archetypeProfile: 'mpc',
  scoreLabel: {
    en: '3-Year MPC Score',
    tr: '3 Yıllık PPK Skoru',
  },
  metricLabels: {
    liquidity: {
      en: 'FX Reserves',
      tr: 'Döviz Rezervleri',
      shortEn: 'FXR',
      shortTr: 'REZ',
    },
    profitability: {
      en: 'Price Stability',
      tr: 'Fiyat İstikrarı',
      shortEn: 'CPI',
      shortTr: 'FİY',
    },
    marketTrust: {
      en: 'Policy Credibility',
      tr: 'MB Güvenilirliği',
      shortEn: 'CRD',
      shortTr: 'GÜV',
    },
    risk: {
      en: 'Recession Risk',
      tr: 'Resesyon Riski',
      shortEn: 'REC',
      shortTr: 'RES',
      collapseHintEn: '100 = Hard Landing',
      collapseHintTr: '100 = Sert İniş',
    },
  },
  macroIndicators: [
    {
      key: 'headlineInflation',
      label: { en: 'Headline Inflation', tr: 'Manşet Enflasyon' },
      shortLabel: { en: 'CPI', tr: 'TÜFE' },
      suffix: { en: '%', tr: '%' },
      decimals: 1,
      colorRule: 'highBad',
      warnAbove: 30,
      goodBelow: 15,
      min: 2,
      max: 120,
    },
    {
      key: 'policyRate',
      label: { en: 'Policy Rate', tr: 'Politika Faizi' },
      shortLabel: { en: 'RATE', tr: 'FAİZ' },
      suffix: { en: '%', tr: '%' },
      decimals: 1,
      colorRule: 'amber',
      min: 5,
      max: 80,
    },
    {
      key: 'unemployment',
      label: { en: 'Unemployment', tr: 'İşsizlik Oranı' },
      shortLabel: { en: 'UNEMP', tr: 'İŞSİZ' },
      suffix: { en: '%', tr: '%' },
      decimals: 1,
      colorRule: 'highBad',
      warnAbove: 11.5,
      goodBelow: 9.0,
      min: 4,
      max: 25,
    },
    {
      key: 'currentAccount',
      label: { en: 'Current Account Balance', tr: 'Cari İşlemler Dengesi' },
      shortLabel: { en: 'CA/GDP', tr: 'CARİ' },
      suffix: { en: '% GDP', tr: '% GSYH' },
      decimals: 1,
      colorRule: 'signed',
      min: -12,
      max: 8,
    },
  ],
  keyConcepts: [
    'real-interest-rate',
    'taylor-rule',
    'sterilization',
    'fiscal-dominance',
    'carry-trade',
    'phillips-curve',
    'duration-risk',
    'central-bank-independence',
    'price-stickiness',
    'neutral-rate',
  ],
  initialMetrics: {
    liquidity: 40,
    profitability: 35,
    marketTrust: 45,
    risk: 45,
  },
  initialMacro: {
    headlineInflation: 48.0,
    policyRate: 35.0,
    unemployment: 9.4,
    currentAccount: -4.2,
  },
  quarters: [
    ...MPC_YEAR_1_QUARTERS,
    ...MPC_YEAR_2_QUARTERS,
    ...MPC_YEAR_3_QUARTERS,
  ],
  eventPool: MPC_EVENT_POOL,
  quarterlyStances: MPC_QUARTERLY_STANCES,
  flagDirectory: {
    orthodox_hawk: {
      label: { en: 'Orthodox Hawk Pivot', tr: 'Ortodoks Şahin Dönüş' },
      tone: 'positive',
    },
    gradualist_dove: {
      label: { en: 'Gradualist Dove', tr: 'Kademeli Güvercin' },
      tone: 'neutral',
    },
    unorthodox_caps: {
      label: { en: 'Unorthodox Credit Caps', tr: 'Alışılmadık Kredi Kısıtı' },
      tone: 'warning',
    },
    fought_fiscal_dominance: {
      label: { en: 'Defied Fiscal Dominance', tr: 'Mali Baskınlığa Direndi' },
      tone: 'positive',
    },
    yield_suppression: {
      label: { en: 'Yield Suppression', tr: 'Tahvil Faizi Baskılama' },
      tone: 'warning',
    },
    transparent_anchor_y2: {
      label: { en: 'Transparent Anchor Y2', tr: 'Şeffaf Çıpa Y2' },
      tone: 'positive',
    },
    hard_landing_y2: {
      label: { en: 'Hard Landing Austerity Y2', tr: 'Sert Sıkılaştırma Y2' },
      tone: 'warning',
    },
    fx_managed_y2: {
      label: { en: 'Managed FX Path Y2', tr: 'Yönetimli Kur Y2' },
      tone: 'warning',
    },
    repo_facility_active: {
      label: { en: 'Bagehot Repo Facility', tr: 'Bagehot Repo Penceresi' },
      tone: 'positive',
    },
    rating_upgrade: {
      label: { en: 'Sovereign Rating Upgrade', tr: 'Ülke Kredi Notu Artışı' },
      tone: 'positive',
    },
    strict_inflation_targeting: {
      label: { en: 'Strict Inflation Targeting', tr: 'Katı Enflasyon Hedeflemesi' },
      tone: 'positive',
    },
    dual_mandate_charter: {
      label: { en: 'Dual Mandate Charter', tr: 'İkili Görev Çerçevesi' },
      tone: 'neutral',
    },
  },
  failStates: {
    liquidity: {
      metric: 'liquidity',
      code: 'ERR_BOP_RESERVE_DEPLETION',
      headline: {
        en: 'Balance of Payments Crisis — Net FX Reserves Exhausted',
        tr: 'Ödemeler Dengesi Krizi — Net Döviz Rezervleri Tükendi',
      },
      economicReason: {
        en: 'Net FX reserves dropped to zero amid persistent currency defense and capital flight. Unable to cover essential energy imports and short-term external debt, the economy suffered a sudden-stop Balance of Payments crisis.',
        tr: 'Sürekli kur müdahalesi ve sermaye çıkışı nedeniyle net döviz rezervleri sıfırlandı. Kritik enerji ithalatı ve kısa vadeli dış borç çevrilemediği için ani duruş ve Ödemeler Dengesi krizi patlak verdi.',
      },
      remediationTip: {
        en: 'Never burn scarce FX reserves under negative real interest rates. Raise policy rates decisively to attract inflows, and use Net FX Reserve Rebuild stances during strong external quarters.',
        tr: 'Negatif reel faiz altında kıt döviz rezervlerini yakmayın. Sermaye çekmek için politika faizini kararlı biçimde artırın ve güçlü çeyreklerde Net Döviz Rezervi Biriktirme duruşunu seçin.',
      },
    },
    profitability: {
      metric: 'profitability',
      code: 'ERR_HYPERINFLATION_SPIRAL',
      headline: {
        en: 'Hyperinflationary Spiral — Price Stability Collapsed',
        tr: 'Hiperenflasyon Sarmalı — Fiyat İstikrarı Çöktü',
      },
      economicReason: {
        en: 'Unchecked inflation expectations, premature rate cuts, and fiscal monetization drove rapid currency substitution and spiraling price velocity. Local money ceased functioning as a store of value.',
        tr: 'Kontrolden çıkan enflasyon beklentileri, erken faiz indirimleri ve parasallaşma hızlı para ikamesi ve fiyat sarmalı yarattı; yerli para değer saklama işlevini yitirdi.',
      },
      remediationTip: {
        en: 'Follow the Taylor Principle early: turn real interest rates positive, sterilize excess liquidity, and resist cutting rates before services disinflation is firmly established.',
        tr: 'Taylor İlkesini erken uygulayın: reel faizi pozitife geçirin, fazla likiditeyi sterilize edin ve hizmet enflasyonu kırılmadan faiz indirimine direnin.',
      },
    },
    marketTrust: {
      metric: 'marketTrust',
      code: 'ERR_CREDIBILITY_COLLAPSE',
      headline: {
        en: 'Institutional Credibility Evaporated — Bond Market Freeze',
        tr: 'Merkez Bankası Güvenilirliği Çöktü — Tahvil Piyasası Dondu',
      },
      economicReason: {
        en: 'Yield suppression, political capitulation, and opaque policy reversals destroyed trust in the Central Bank. Primary dealers boycotted sovereign debt auctions and global investors exited en masse.',
        tr: 'Faiz baskılaması, siyasi baskıya boyun eğme ve tutarsız politika dönüşleri Merkez Bankasına güveni sıfırladı. Piyasa yapıcılar tahvil ihalelerinden çekildi ve yabancı sermaye ülkeyi terk etti.',
      },
      remediationTip: {
        en: 'Policy credibility is a central bank’s ultimate capital: communicate transparently, defend independence against fiscal dominance, and avoid debt monetization.',
        tr: 'Politika güvenilirliği merkez bankasının asıl sermayesidir: şeffaf iletişim kurun, mali baskınlığa karşı bağımsızlığı savunun ve borç parasallaştırmasından kaçının.',
      },
    },
    risk: {
      metric: 'risk',
      code: 'ERR_STAGFLATION_HARD_LANDING',
      headline: {
        en: 'Stagflation / Hard Landing Collapse (Recession Risk 100/100)',
        tr: 'Stagflasyon ve Sert İniş Çöküşü (Resesyon Riski 100/100)',
      },
      economicReason: {
        en: 'Relentless over-tightening without liquidity buffers or soft-landing calibration triggered a severe credit crunch, soaring unemployment, and cascading SME insolvencies—forcing an emergency overhaul of the MPC.',
        tr: 'Yumuşak iniş kalibrasyonu ve hedefli likidite tamponları olmadan süren aşırı sıkılaştırma ağır bir kredi daralması, sıçrayan işsizlik ve zincirleme şirket iflaslarına yol açtı.',
      },
      remediationTip: {
        en: 'Respect the short-run Phillips Curve: pair hawkish credibility with Bagehot repo windows for banks, Targeted SME Soft-Landing stances, and synchronized cuts once global central banks pivot.',
        tr: 'Kısa vadeli Phillips Eğrisini gözetin: şahin güvenilirliği bankalar için teminatlı repo pencereleri, Yumuşak İniş duruşları ve küresel faiz dönüşüyle uyumlu kademeli indirimlerle dengeleyin.',
      },
    },
  },
  interviewTakeaways: [
    {
      topic: {
        en: 'The Taylor Principle, Real Interest Rates & Monetary Transmission',
        tr: 'Taylor İlkesi, Reel Faizler ve Parasal Aktarım Mekanizması',
      },
      talkingPoint: {
        en: 'In macro/central banking interviews, emphasize that nominal rate hikes only cool inflation when they lift ex-ante real interest rates AND when excess banking liquidity is sterilized so deposit rates follow the policy rate.',
        tr: 'Makro ve merkez bankacılığı mülakatlarında, nominal faiz artışlarının ancak beklenen reel faizi pozitife taşıdığında ve fazla likidite sterilize edilerek mevduat faizlerine yansıdığında enflasyonu düşürdüğünü vurgulayın.',
      },
    },
    {
      topic: {
        en: 'Separating Monetary Policy from Financial Stability (Bagehot Rule)',
        tr: 'Para Politikasını Finansal İstikrardan Ayırmak (Bagehot Kuralı)',
      },
      talkingPoint: {
        en: 'Explain how a central bank resolves commercial bank bond duration stress via temporary collateralized repo windows (Lender of Last Resort) without abandoning tight policy rates or creating bailout moral hazard.',
        tr: 'Merkez bankasının ticari bankalardaki tahvil vade stresini, sıkı para politikasından vazgeçmeden veya ahlaki tehlike yaratmadan geçici teminatlı repo pencereleriyle (Son Başvuru Merci) nasıl çözdüğünü açıklayın.',
      },
    },
    {
      topic: {
        en: 'The Last Mile of Disinflation & Global Liquidity Synchronization',
        tr: 'Dezenflasyonun Son Mili ve Küresel Likidite Senkronizasyonu',
      },
      talkingPoint: {
        en: 'Articulate why backward-indexed services inflation is stickier than goods CPI—and how maintaining an attractive Interest Rate Differential while synchronizing easing with Fed/ECB pivots prevents capital flight.',
        tr: 'Geçmişe endeksli hizmet enflasyonunun mal enflasyonundan neden daha yapışkan olduğunu ve Fed/ECB gevşemesiyle uyumlu, cazip faiz farkını koruyan indirimlerin sermaye kaçışını nasıl önlediğini anlatın.',
      },
    },
  ],
  flagInterviewTakeaways: {
    orthodox_hawk: {
      topic: {
        en: 'Front-Loaded Credibility & Lowering the Sacrifice Ratio (Orthodox Hawk)',
        tr: 'Önden Yüklemeli Güvenilirlik ve Fedakârlık Oranını Düşürmek',
      },
      talkingPoint: {
        en: 'Explain why your aggressive Q1 650 bps hike actually lowered the 3-year recession cost: front-loaded orthodoxy re-anchored expectations early, containing second-round pass-through during Y2’s 28% oil shock.',
        tr: 'Q1’deki 650 baz puanlık agresif artışın 3 yıllık resesyon bedelini nasıl düşürdüğünü anlatın: önden yüklemeli ortodoksi beklentileri erken çıpaladı ve Y2’deki %28 petrol şokunda ikinci tur etkileri sınırladı.',
      },
    },
    fought_fiscal_dominance: {
      topic: {
        en: 'Defending Central Bank Independence Under Fiscal Dominance',
        tr: 'Mali Baskınlık Altında Merkez Bankası Bağımsızlığını Savunmak',
      },
      talkingPoint: {
        en: 'Highlight how countering pre-election fiscal stimulus with hawkish forward guidance established operational independence—directly supporting your Y2 Q8 sovereign credit rating upgrade.',
        tr: 'Seçim öncesi mali genişlemeye şahin sözlü yönlendirmeyle yanıt vermenin operasyonel bağımsızlığı nasıl kanıtladığını ve Y2 Q8’deki ülke kredi notu artışına nasıl zemin hazırladığını vurgulayın.',
      },
    },
    transparent_anchor_y2: {
      topic: {
        en: 'Managing Carry Trade Inflows & Sterilized Reserve Accumulation',
        tr: 'Carry Trade Girişlerini ve Sterilize Rezerv Birikimini Yönetmek',
      },
      talkingPoint: {
        en: 'Discuss how transparent interim inflation forecasts unlocked foreign portfolio inflows in Y2 Q5—requiring careful balance between rebuilding Net International Reserves and preventing excessive real overvaluation.',
        tr: 'Şeffaf ara hedeflerin Y2 Q5’te yabancı portföy girişlerini nasıl açtığını; Net Uluslararası Rezerv biriktirmek ile aşırı reel değerlenmeyi önlemek arasındaki dengeyi nasıl kurduğunuzu aktarın.',
      },
    },
    rating_upgrade: {
      topic: {
        en: 'Sovereign Rating Upgrades & Compressing Country Risk Premiums',
        tr: 'Ülke Kredi Notu Artışı ve Risk Priminin Daralması',
      },
      talkingPoint: {
        en: 'Show how achieving rules-based credibility and IMF Reserve Adequacy (ARA) improvements earned a sovereign upgrade—amplifying global bond inflows once the Fed and ECB pivoted in Year 3.',
        tr: 'Kural tabanlı güvenilirlik ve IMF Rezerv Yeterliliği iyileşmesinin ülke kredi notunu nasıl yükselttiğini ve 3. Yılda Fed/ECB gevşemesiyle küresel fon girişlerini nasıl katladığını anlatın.',
      },
    },
    repo_facility_active: {
      topic: {
        en: 'Containing Banking Duration Risk Without Quantitative Easing',
        tr: 'Parasal Gevşemeye Gitmeden Bankacılık Vade Riskini Yönetmek',
      },
      talkingPoint: {
        en: 'Frame your Y2 Q7 collateralized repo window around Bagehot’s classic principle: lending against sound bond collateral stabilized distressed banks while keeping policy rates restrictive against inflation.',
        tr: 'Y2 Q7’deki teminatlı repo penceresini Bagehot ilkesi üzerinden açıklayın: sağlam teminat karşılığı likidite desteği bankaları istikrara kavuştururken enflasyona karşı sıkı faiz duruşunu korudu.',
      },
    },
    strict_inflation_targeting: {
      topic: {
        en: 'Institutionalizing a Single-Mandate Inflation Targeting Charter',
        tr: 'Tek Odaklı Enflasyon Hedeflemesi Çerçevesini Kurumsallaştırmak',
      },
      talkingPoint: {
        en: 'Explain why emerging markets with high-inflation histories benefit from an unambiguous Price Stability Mandate: single-mandate accountability eliminates political ambiguity and permanently lowers long-term sovereign yields.',
        tr: 'Yüksek enflasyon geçmişine sahip gelişmekte olan ekonomilerde tek odaklı Fiyat İstikrarı görevinin siyasi belirsizliği nasıl ortadan kaldırdığını ve uzun vadeli tahvil faizlerini kalıcı olarak nasıl düşürdüğünü anlatın.',
      },
    },
    yield_suppression: {
      topic: {
        en: 'Lessons From Financial Repression & Hidden Banking Duration Risk',
        tr: 'Finansal Baskılama ve Gizli Bankacılık Durasyon Riskinden Dersler',
      },
      talkingPoint: {
        en: 'Be prepared to critique yield suppression candidly: forcing banks to hold capped-yield bonds eases Treasury funding briefly but builds latent mark-to-market duration losses that erupt once rates normalize.',
        tr: 'Faiz baskılamasını özeleştirel biçimde analiz edin: bankaları düşük faizli tahvil tutmaya zorlamak kısa vadede Hazineyi rahatlatsa da faizler normalleştiğinde ağır vade zararlarına yol açar.',
      },
    },
  },
};
