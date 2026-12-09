import type {
  DynamicPoolEvent,
  QuarterDefinition,
  QuarterlyStance,
  Scenario,
} from '../types/simulator';

const AMSTERDAM_QUARTERS: QuarterDefinition[] = [
  {
    quarterNumber: 1,
    year: 1,
    quarterOfYear: 1,
    label: '1636 • Q3',
    theme: {
      en: 'Spice Cargo vs. Rare Tulip Bulbs',
      tr: 'Baharat Kargosu mu, Nadir Lale Soğanı mı?',
      az: 'Ədviyyat Yükü, yoxsa Nadir Lələ Soğanı?',
    },
    macroBaseline: {
      tulipPrice: 2800,
      spiceIndex: 108,
      marginDebtPct: 12,
      canalShips: 2,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'ams-q1-spice-vs-tulip',
        speakerId: 'hendrick',
        chartData: {
          type: 'line',
          title: {
            en: 'Semper Augustus Tulip Bulb Price (Dutch Guilders ƒ)',
            tr: 'Semper Augustus Lale Soğanı Fiyatı (Hollanda Guldeni ƒ)',
            az: 'Semper Augustus Lələ Soğanı Qiyməti (Hollandiya Quldeni ƒ)',
          },
          unit: 'ƒ',
          points: [
            { label: '1634', value: 1200 },
            { label: '1635', value: 1850 },
            { label: '1636 • Q2', value: 2800 },
            { label: '1636 • Q3', value: 4200, highlight: true },
          ],
        },
        title: {
          en: 'Spice Cargo vs. Semper Augustus Mania',
          tr: 'Baharat Kargosu ve Semper Augustus Çılgınlığı',
          az: 'Ədviyyat Yükü və Semper Augustus Ajiotajı',
        },
        situation: {
          en: 'Autumn rain patters on the gables along Herengracht canal as your VOC brig unloads sacks of Java pepper and nutmeg. At the tavern next door, Broker Hendrick waves a wax-sealed bid slip: “{player}, a single striped Semper Augustus bulb just traded for the price of a canal townhouse! Classic [[supply-and-demand|Supply & Demand]] is driving a [[speculative-bubble|Speculative Bubble]]—do we stay loyal to spice [[diversification|Diversification]], buy tulip futures on margin, or lend guilders at steep tavern [[interest-rate|Interest Rates]]?”',
          tr: 'Herengracht kanalı boyunca sonbahar yağmuru çiselerken geminiz Cava karabiberi ve muskat çuvallarını boşaltıyor. Yan meyhanede Simsar Hendrick mühürlü bir teklif kâğıdı sallıyor: “{player}, tek bir desenli Semper Augustus lale soğanı bugün kanal evi fiyatına satıldı! [[supply-and-demand|Arz ve Talep]] şoku bir [[speculative-bubble|Spekülatif Balon]] yaratıyor—baharatta [[diversification|Çeşitlendirme]] mi yapacağız, kredili lale mi alacağız, yoksa yüksek [[interest-rate|Faiz Oranıyla]] tüccarlara borç mu vereceğiz?”',
          az: 'Herenqraxt kanalı boyu payız yağışı yağarkən gəminiz istiot və muskat yüklərini boşaldır. Broker Hendrik kağız sənədi yelləyir: “{player}, tək bir Semper Augustus lələ soğanı bu gün kanal evi qiymətinə satıldı! [[supply-and-demand|Təklif və Tələb]] [[speculative-bubble|Spekulyativ Köpük]] yaradır—ədviyyatda [[diversification|Diversifikasiya]] seçək, marja ilə lələ alaq, yoxsa yüksək [[interest-rate|Faiz Dərəcəsi]] ilə kredit verək?”',
        },
        marketSignal: {
          en: 'SEMPER AUGUSTUS ƒ4,200 · PEPPER MARGINS +14% · TAVERN CREDIT BOOMING',
          tr: 'SEMPER AUGUSTUS ƒ4.200 · KARABİBER MARJI +%14 · MEYHANE KREDİSİ PATLIYOR',
          az: 'SEMPER AUGUSTUS ƒ4.200 · İSTİOT MARJASI +14% · KREDİT BAZARI QIZIR',
        },
        keyTerms: ['supply-and-demand', 'speculative-bubble', 'diversification', 'interest-rate'],
        choices: [
          {
            id: 'ams-q1-a',
            label: 'A',
            title: {
              en: 'Invest 80% in VOC spice cargoes and keep only a tiny tulip stake',
              tr: 'Sermayenin %80’ini baharat ticaretine ayır, lalede küçük pay tut',
              az: 'Kapitalın 80%-ni ədviyyat ticarətinə yatır, lələdə kiçik pay saxla',
            },
            description: {
              en: 'Follow disciplined [[diversification|Diversification]]: back tangible pepper and nutmeg demand while capping exposure to the [[speculative-bubble|Speculative Bubble]].',
              tr: 'Disiplinli [[diversification|Çeşitlendirme]] uygula: somut baharat talebine odaklan ve [[speculative-bubble|Spekülatif Balon]] riskini sınırlı tut.',
              az: 'İntizamlı [[diversification|Diversifikasiya]] tətbiq et: real ədviyyat tələbinə söykən və [[speculative-bubble|Spekulyativ Köpük]] riskini məhdudlaşdır.',
            },
            effects: { liquidity: 5, profitability: 10, marketTrust: 12, risk: -10 },
            macroEffects: { spiceIndex: 8, marginDebtPct: -4 },
            feedback: {
              en: 'Captain Van Der Berg nods approvingly—your warehouse fills with durable spices while fellow traders chase tavern rumors.',
              tr: 'Kaptan Van Der Berg başıyla onaylıyor—diğer tüccarlar dedikodu kovalarken deponuz kalıcı baharat stoğuyla doluyor.',
              az: 'Kapitan Van Der Berq razılıqla başını yelləyir—başqaları şayiə dalınca qaçarkən anbarınız real ədviyyatla dolur.',
            },
            balanceSheetNote: {
              en: 'Diversifying across real trade goods builds resilient cash flow and protects equity from single-asset crashes.',
              tr: 'Reel ticaret mallarına çeşitlendirme dayanıklı nakit akışı üretir ve tek varlık çöküşüne karşı kalkan oluşturur.',
              az: 'Real ticarət mallarına şaxələndirmə sabit nağd axını yaradır və tək aktiv çöküşündən qoruyur.',
            },
            termsUsed: ['diversification', 'supply-and-demand'],
            addFlags: ['spice_diversified'],
          },
          {
            id: 'ams-q1-b',
            label: 'B',
            title: {
              en: 'Buy rare tulip futures on margin to ride the boom',
              tr: 'Yükselişi yakalamak için kredili (marjinli) nadir lale kontratı al',
              az: 'Yüksəlişi tutmaq üçün marja ilə nadir lələ fyuçersləri al',
            },
            description: {
              en: 'Put down 15% cash on rare Semper Augustus paper contracts via [[margin-leverage|Margin Leverage]], targeting explosive paper gains.',
              tr: '[[margin-leverage|Kaldıraçlı İşlem]] ile yalnızca %15 peşinat yatırarak Semper Augustus kontratı al ve hızlı yükselişten dev kâr hedefle.',
              az: '[[margin-leverage|Marja Kaldıracı]] ilə yalnız 15% ilkin ödəniş edərək böyük kağız qazancı hədəflə.',
            },
            effects: { liquidity: -10, profitability: 22, marketTrust: -5, risk: 25 },
            macroEffects: { tulipPrice: 1200, marginDebtPct: 30 },
            feedback: {
              en: 'Within weeks your tulip paper doubles on tavern boards—everybody calls you a genius, though your vault cash is dangerously tied up.',
              tr: 'Haftalar içinde lale senetleriniz tahtada ikiye katlanıyor—herkes sizi dâhi ilan ediyor ama kasanızdaki nakit tehlikeli biçimde bağlandı.',
              az: 'Bir neçə həftəyə lələ sənədləriniz ikiqat bahalaşır—hamı sizi dahi sayır, lakin nağd ehtiyatınız azalıb.',
            },
            balanceSheetNote: {
              en: 'High leverage amplifies paper returns on the way up, but creates severe downside fragility if prices reverse.',
              tr: 'Yüksek kaldıraç yükselişte kâğıt kazancını büyütür; ancak fiyat tersine döndüğünde sert kırılganlık doğurur.',
              az: 'Yüksək kaldıraç yüksəlişdə qazancı artırır, lakin qiymət dönəndə ciddi zərər riski yaradır.',
            },
            termsUsed: ['speculative-bubble', 'margin-leverage'],
            addFlags: ['tulip_margin'],
          },
          {
            id: 'ams-q1-c',
            label: 'C',
            title: {
              en: 'Lend guilders to fellow merchants at 18% collateralized interest',
              tr: 'Diğer tüccarlara baharat teminatlı %18 faizle borç ver',
              az: 'Digər tacirlərə ədviyyat girovu ilə 18% faizlə kredit ver',
            },
            description: {
              en: 'Act as a private Amsterdam banker earning a rich [[interest-rate|Interest Rate]] backed by physical warehouse receipts instead of tulip paper.',
              tr: 'Lale kâğıdı yerine fiziksel depo makbuzu teminatıyla yüksek [[interest-rate|Faiz Oranı]] kazanan özel bir Amsterdam bankeri gibi hareket et.',
              az: 'Lələ kağızı əvəzinə fiziki anbar girovu ilə yüksək [[interest-rate|Faiz Dərəcəsi]] qazanan bankir kimi davran.',
            },
            effects: { liquidity: -5, profitability: 14, marketTrust: 10, risk: 5 },
            macroEffects: { marginDebtPct: 4 },
            feedback: {
              en: 'Credit-hungry merchants happily pledge real cloves and silk as collateral, delivering steady interest guilders straight to your ledger.',
              tr: 'Krediye aç tüccarlar karanfil ve ipek stoklarını teminat verir; defterinize düzenli faiz geliri akmaya başlar.',
              az: 'Kredit axtaran tacirlər real ədviyyat və ipəyi girov qoyur; dəftərinizə sabit faiz gəliri axır.',
            },
            balanceSheetNote: {
              en: 'Senior collateralized lending captures high market yields while staying insulated from direct equity price swings.',
              tr: 'Teminatlı kredi vermek yüksek piyasa faizinden kazanç sağlarken doğrudan fiyat dalgalanmasına karşı koruma sunar.',
              az: 'Girovlu kreditləşmə yüksək faiz gəliri gətirərkən birbaşa qiymət dalğalanmasından qoruyur.',
            },
            termsUsed: ['interest-rate'],
            addFlags: ['merchant_lender'],
          },
        ],
      },
    ],
  },
  {
    quarterNumber: 2,
    year: 1,
    quarterOfYear: 2,
    label: '1636 • Q4',
    theme: {
      en: 'The Winter Tavern Futures Frenzy',
      tr: 'Kış Meyhanelerinde Vadeli İşlem Çılgınlığı',
      az: 'Qış Meyxanalarında Fyuçers Ajiotajı',
    },
    macroBaseline: {
      tulipPrice: 5200,
      spiceIndex: 112,
      marginDebtPct: 28,
      canalShips: 2,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'ams-q2-tavern-futures',
        speakerId: 'vanderberg',
        title: {
          en: 'Frozen Canals & Paper Futures Frenzy',
          tr: 'Donmuş Kanallar ve Kâğıt Vadeli İşlem (Futures) Humması',
          az: 'Donmuş Kanallar və Kağız Fyuçers Qızdırması',
        },
        situation: {
          en: 'December ice locks Amsterdam’s canals. Because actual bulbs lie frozen underground until spring, weavers and blacksmiths crowd warm taverns trading paper [[futures-contract|Futures Contracts]] ten times a day! Captain Van Der Berg warns you quietly: “{player}, when chimneysweeps borrow money to buy flower promises, the top is near. Should we lock in [[take-profit|Take Profit]] cash now, double down with [[margin-leverage|Margin Leverage]], or buy maritime [[risk-hedging|Risk Hedging]] for our spring fleet?”',
          tr: 'Aralık buzları Amsterdam kanallarını kilitledi. Gerçek soğanlar bahara kadar toprağın altında donmuş halde beklerken, dokumacılar ve demirciler sıcak meyhanelerde günde on kez [[futures-contract|Vadeli İşlem Sözleşmesi]] el değiştiriyor! Kaptan Van Der Berg kulağınıza eğiliyor: “{player}, baca temizleyicileri bile borçla çiçek kâğıdı alıyorsa zirve yakındır. Şimdi [[take-profit|Kâr Realizasyonu]] yapıp nakde mi dönelim, [[margin-leverage|Kaldıraçla]] pozisyon mu büyütelim, yoksa bahar filomuz için [[risk-hedging|Riskten Korunma]] sigortası mı alalım?”',
          az: 'Dekabr şaxtası kanalları dondurub. Real soğanlar yaza qədər torpaq altında qaldığından, sənətkarlar gündə on dəfə kağız [[futures-contract|Fyuçers Müqavilələri]] alıb satırlar! Kapitan Van Der Berq xəbərdar edir: “{player}, hər kəs borcla gül kağızı alırsa, zirvə yaxındır. İndi [[take-profit|Mənfəəti Reallaşdırıb]] nağda keçək, [[margin-leverage|Marja Kaldıracı]] ilə riski artıraq, yoxsa yaz donanması üçün [[risk-hedging|Riskdən Qorunma]] sığortası alaq?”',
        },
        marketSignal: {
          en: 'SEMPER AUGUSTUS ƒ5,200 · PAPER PROMISES 10X BULB SUPPLY · ICE LOCKS PORT',
          tr: 'SEMPER AUGUSTUS ƒ5.200 · KÂĞIT KONTRAT ARZIN 10 KATI · LİMAN BUZ TUTTU',
          az: 'SEMPER AUGUSTUS ƒ5.200 · KAĞIZ MÜQAVİLƏLƏR 10 QAT ARTIQ · LİMAN DONUB',
        },
        keyTerms: ['futures-contract', 'take-profit', 'margin-leverage', 'risk-hedging'],
        choices: [
          {
            id: 'ams-q2-a',
            label: 'A',
            title: {
              en: 'Sell all tulip paper early and lock cash into the Bank of Amsterdam',
              tr: 'Tüm lale kâğıtlarını erken sat ve nakdi Amsterdam Bankası’na kilitle',
              az: 'Bütün lələ kağızlarını erkən sat və nağd pulu Amsterdam Bankına qoy',
            },
            description: {
              en: 'Execute disciplined [[take-profit|Take Profit]]: convert frothy [[futures-contract|Futures Contracts]] into hard silver guilders before spring delivery arrives.',
              tr: 'Disiplinli [[take-profit|Kâr Realizasyonu]] yap: bahar teslimatı gelmeden köpüklü [[futures-contract|Vadeli İşlem Sözleşmelerini]] gerçek gümüş guldene çevir.',
              az: 'İntizamlı [[take-profit|Mənfəət Reallaşdırması]] et: bahar çatmadan [[futures-contract|Fyuçers Müqavilələrini]] real gümüş pula çevir.',
            },
            effects: { liquidity: 22, profitability: 8, marketTrust: 8, risk: -18 },
            macroEffects: { marginDebtPct: -18 },
            feedback: {
              en: 'Tavern speculators laugh as prices tick up another 10% the next week—yet your Amsterdam Bank vault now gleams with cold, hard silver.',
              tr: 'Ertesi hafta fiyatlar %10 daha çıkınca meyhane spekülatörleri güler—ama sizin Amsterdam Bankası kasanız artık gerçek gümüşle parlıyor.',
              az: 'Növbəti həftə qiymətlər bir az da qalxanda spekulyantlar gülür—lakin sizin bank seyfiniz artıq real gümüşlə doludur.',
            },
            balanceSheetNote: {
              en: 'Exiting slightly early during euphoria sacrifices the last 10% of upside to eliminate 100% of crash insolvency risk.',
              tr: 'Coşkuda erken çıkmak son %10’luk yükselişten feragat eder ama iflas riskini tamamen sıfırlar.',
              az: 'Coşğu zamanı erkən çıxmaq son 10% artımdan imtina etmək hesabına tam müflislik riskini sıfırlayır.',
            },
            termsUsed: ['take-profit', 'futures-contract'],
            addFlags: ['locked_profit'],
          },
          {
            id: 'ams-q2-b',
            label: 'B',
            title: {
              en: 'Double down on tulip futures using borrowed tavern margin',
              tr: 'Meyhane kredisiyle kaldıraçlı lale kontratlarını ikiye katla',
              az: 'Borc marja ilə lələ fyuçers mövqeyini ikiqat artır',
            },
            description: {
              en: 'Ignore Captain Van Der Berg and stack [[margin-leverage|Margin Leverage]] on top of [[futures-contract|Futures Contracts]] hoping for ƒ7,000 by spring.',
              tr: 'Kaptan Van Der Berg’i dinleme; baharda ƒ7.000 beklentisiyle [[futures-contract|Vadeli İşlem Sözleşmelerinde]] [[margin-leverage|Kaldıraç]] büyüt.',
              az: 'Kapitanı dinləmə; yazda ƒ7.000 ümidi ilə [[futures-contract|Fyuçers Müqavilələrində]] [[margin-leverage|Marja Kaldıracı]] artır.',
            },
            effects: { liquidity: -14, profitability: 18, marketTrust: -8, risk: 28 },
            macroEffects: { tulipPrice: 1100, marginDebtPct: 34 },
            feedback: {
              en: 'Your paper fortune looks enormous on Broker Hendrick’s chalkboard, yet even a small price dip would wipe out your entire net worth.',
              tr: 'Simsar Hendrick’in tebeşir tahtasında kâğıt servetiniz devasa görünüyor; ancak ufak bir geri çekilme tüm özkaynağınızı silebilir.',
              az: 'Brokerin lövhəsində kağız sərvətiniz nəhəng görünür, lakin ən kiçik eniş bütün kapitalınızı silə bilər.',
            },
            balanceSheetNote: {
              en: 'Pyramiding leverage late in a bubble leaves zero liquidity buffer when counterparties freeze.',
              tr: 'Balonun geç aşamasında kaldıraç eklemek, karşı taraflar donduğunda hiç likidite tamponu bırakmaz.',
              az: 'Köpüyün son mərhələsində kaldıraç artırmaq böhran anında bütün likvidlik buferini yox edir.',
            },
            termsUsed: ['margin-leverage', 'futures-contract'],
            addFlags: ['doubled_leverage'],
          },
          {
            id: 'ams-q2-c',
            label: 'C',
            title: {
              en: 'Insure your spice warehouses & trim half of your speculative exposure',
              tr: 'Baharat depolarını sigortala ve spekülatif pozisyonun yarısını kapat',
              az: 'Ədviyyat anbarlarını sığortala və spekulyativ mövqenin yarısını bağla',
            },
            description: {
              en: 'Pay a marine insurance syndicate for [[risk-hedging|Risk Hedging]] while taking partial [[take-profit|Take Profit]] to stay balanced.',
              tr: 'Deniz sigorta sendikasına [[risk-hedging|Riskten Korunma]] primi öde ve dengede kalmak için kısmi [[take-profit|Kâr Realizasyonu]] yap.',
              az: 'Dəniz sığorta sindikatına [[risk-hedging|Riskdən Qorunma]] ödə və balanslı qalmaq üçün qismən [[take-profit|Mənfəət Reallaşdır]].',
            },
            effects: { liquidity: 8, profitability: 6, marketTrust: 14, risk: -12 },
            macroEffects: { spiceIndex: 6, marginDebtPct: -8 },
            feedback: {
              en: 'Amsterdam’s guild underwriters praise your prudence—your spice inventory is insured against gales and your ledger carries minimal margin debt.',
              tr: 'Amsterdam sigortacıları temkinli duruşunuzu övüyor—baharat stoğunuz fırtınaya karşı güvende, borç yükünüz düşük.',
              az: 'Amsterdam sığortaçıları ehtiyatlılığınızı alqışlayır—anbarınız qorunur, borc yükünüz aşağıdır.',
            },
            balanceSheetNote: {
              en: 'Combining partial profit-taking with operational insurance stabilizes returns across both boom and bust.',
              tr: 'Kısmi kâr realizasyonunu operasyonel sigortayla birleştirmek hem yükselişte hem düşüşte getiriyi dengeler.',
              az: 'Qismən mənfəət götürməyi sığorta ilə birləşdirmək hər iki dövrdə balansı qoruyur.',
            },
            termsUsed: ['risk-hedging', 'take-profit'],
            addFlags: ['insured_warehouse'],
          },
        ],
      },
    ],
  },
  {
    quarterNumber: 3,
    year: 1,
    quarterOfYear: 3,
    label: '1637 • Q1',
    theme: {
      en: 'The Haarlem Auction Crash (February 1637)',
      tr: 'Haarlem Müzayede Çöküşü (Şubat 1637)',
      az: 'Haarlem Hərracının Çöküşü (Fevral 1637)',
    },
    macroBaseline: {
      tulipPrice: 480,
      spiceIndex: 114,
      marginDebtPct: 35,
      canalShips: 2,
    },
    triggerDynamicEvent: true,
    includeBoardAllocation: true,
    coreEvents: [
      {
        id: 'ams-q3-haarlem-crash',
        speakerId: 'hendrick',
        chartData: {
          type: 'line',
          title: {
            en: 'Feb 1637 Haarlem Tulip Collapse (Guilders ƒ)',
            tr: 'Şubat 1637 Haarlem Lale Çöküşü (Gulden ƒ)',
            az: 'Fevral 1637 Haarlem Lələ Çöküşü (Qulden ƒ)',
          },
          unit: 'ƒ',
          points: [
            { label: 'Nov 36', value: 4200 },
            { label: 'Jan 37', value: 5500 },
            { label: 'Feb 5', value: 1800, highlight: true },
            { label: 'Mar 37', value: 480, highlight: true },
          ],
        },
        flagConsequences: [
          {
            id: 'cons-doubled-tulip-wipeout',
            requiredFlag: 'doubled_leverage',
            title: {
              en: 'Margin Leverage Wipeout in Haarlem',
              tr: 'Haarlem Çöküşünde Kaldıraçlı Pozisyon Darbesi',
              az: 'Haarlem Çöküşündə Marja Kaldıracı Zərbəsi',
            },
            description: {
              en: 'Because you doubled your leveraged tulip bets in winter, the 90% crash triggers urgent margin demands at your door!',
              tr: 'Kışın kaldıraçlı lale pozisyonunuzu ikiye katladığınız için %90’lık çöküş kapınıza acil teminat talepleri getiriyor!',
              az: 'Qışda marja mövqeyini ikiqat artırdığınız üçün 90% çöküş qapınıza təcili ödəniş tələbləri gətirir!',
            },
            effects: { liquidity: -15, profitability: -15, marketTrust: -5, risk: 15 },
          },
        ],
        title: {
          en: 'No Buyers in Haarlem: Prices Collapse 90% Overnight',
          tr: 'Haarlem’de Alıcı Yok: Fiyatlar Bir Gecede %90 Çöktü',
          az: 'Haarlemdə Alıcı Yoxdur: Qiymətlər Bir Gecədə 90% Çökdü',
        },
        situation: {
          en: 'February 1637: Broker Hendrick bursts through your counting-house door pale as chalk: “{player}, it’s over! Not a single buyer bid at the Haarlem bulb auction—a full [[market-crash|Market Crash]] has struck and tulip prices plunged 90% in forty-eight hours! Panic triggered a total [[liquidity-freeze|Liquidity Freeze]] and debtors are defaulting across town. How do we survive the [[counterparty-risk|Counterparty Risk]] wave?”',
          tr: 'Şubat 1637: Simsar Hendrick kireç gibi bir yüzle büronuza dalıyor: “{player}, her şey bitti! Haarlem lale müzayedesinde tek bir alıcı bile fiyat vermedi—tam bir [[market-crash|Piyasa Çöküşü]] yaşanıyor ve fiyatlar 48 saatte %90 eridi! Şehirde [[liquidity-freeze|Likidite Donması]] başladı, borçlular ödeme yapmıyor. Bu [[counterparty-risk|Karşı Taraf Riski]] dalgasından nasıl sağ çıkacağız?”',
          az: 'Fevral 1637: Broker Hendrik rəngi qaçmış halda içəri girir: “{player}, hər şey bitdi! Haarlem hərracında heç bir alıcı təklif vermədi—tam [[market-crash|Bazar Çöküşü]] baş verdi, qiymətlər 48 saata 90% düşdü! Şəhərdə [[liquidity-freeze|Likvidlik Donması]] yaranıb. Bu [[counterparty-risk|Qarşı Tərəf Riski]] dalğasından necə çıxaq?”',
        },
        marketSignal: {
          en: 'TULIP PRICES -90% · ZERO BIDS AT HAARLEM · CREDIT MARKETS FROZEN',
          tr: 'LALE FİYATLARI -%90 · HAARLEM’DE SIFIR TEKLİF · KREDİ PİYASASI DONDU',
          az: 'LƏLƏ QİYMƏTLƏRİ -90% · HAARLEMDƏ SIFIR TƏKLİF · KREDİT DONDU',
        },
        keyTerms: ['market-crash', 'liquidity-freeze', 'counterparty-risk'],
        choices: [
          {
            id: 'ams-q3-a',
            label: 'A',
            title: {
              en: 'Preserve cash & buy discounted real spice shipments from distressed traders',
              tr: 'Nakdi koru ve sıkışan tüccarlardan iskontolu gerçek baharat al',
              az: 'Nağd pulu qoru və çətinlikdəki tacirlərdən ucuz real ədviyyat al',
            },
            description: {
              en: 'Exploit the [[liquidity-freeze|Liquidity Freeze]] smartly: avoid toxic flower paper and acquire undervalued physical cargoes at distress discounts.',
              tr: '[[liquidity-freeze|Likidite Donmasını]] akıllıca değerlendir: batık çiçek senetlerinden uzak dur, iskontolu gerçek baharat kargosu topla.',
              az: '[[liquidity-freeze|Likvidlik Donmasından]] ağıllı istifadə et: batmış gül kağızlarından uzaq dur, ucuz real ədviyyat yükü al.',
            },
            effects: { liquidity: -8, profitability: 20, marketTrust: 12, risk: -12 },
            macroEffects: { spiceIndex: 14, canalShips: 1 },
            feedback: {
              en: 'Cash truly is king in a panic—you buy prime pepper lots at 30% off from forced sellers, turning a mania crash into real commercial wealth.',
              tr: 'Panikte nakit gerçekten kraldır—zorunlu satıcılardan %30 iskontolu birinci sınıf karabiber alarak balonu kalıcı servete çeviriyorsunuz.',
              az: 'Panikada nağd pul kraldır—məcburi satıcılardan 30% ucuz ədviyyat alaraq böhranı real sərvətə çevirirsiniz.',
            },
            balanceSheetNote: {
              en: 'Maintaining liquidity into a crash lets solvent merchants acquire productive real assets at fire-sale valuations.',
              tr: 'Çöküşe likit girmek, ödeme gücü yüksek tüccarların kelepir fiyattan verimli reel varlık toplamasını sağlar.',
              az: 'Böhrana likvid girmək sağlam tacirlərə ucuz qiymətə real aktivlər almaq imkanı verir.',
            },
            termsUsed: ['liquidity-freeze', 'market-crash'],
            addFlags: ['bought_distressed_spice'],
          },
          {
            id: 'ams-q3-b',
            label: 'B',
            title: {
              en: 'Negotiate quick 20-cents-on-the-guilder settlements with debtors',
              tr: 'Borçlularla hızlı ve gerçekçi nakit uzlaşmaları yap',
              az: 'Borclularla sürətli və real nağd razılaşmalar bağla',
            },
            description: {
              en: 'Accept partial cash recovery now to eliminate [[counterparty-risk|Counterparty Risk]] before courts clog for years.',
              tr: 'Mahkemeler yıllarca tıkanmadan önce kısmi nakit tahsilatla [[counterparty-risk|Karşı Taraf Riskini]] hemen kapat.',
              az: 'Məhkəmələr illərlə uzanmadan qismən nağd ödənişlə [[counterparty-risk|Qarşı Tərəf Riskini]] dərhal bağla.',
            },
            effects: { liquidity: 14, profitability: -6, marketTrust: 10, risk: -14 },
            macroEffects: { marginDebtPct: -12 },
            feedback: {
              en: 'You take a clean haircut today, recover immediate guilders, and win deep respect across the Amsterdam Exchange for fair crisis dealing.',
              tr: 'Bugün temiz bir iskonto kabul edip hemen nakit tahsil ediyorsunuz; Amsterdam Borsası’nda adil kriz yönetiminiz takdir topluyor.',
              az: 'Bu gün kiçik endirimlə dərhal nağd pul alırsınız və Amsterdam Birjasında böhran idarəetməniz hörmət qazanır.',
            },
            balanceSheetNote: {
              en: 'Early voluntary haircuts beat drawn-out insolvencies by restoring cash velocity immediately.',
              tr: 'Erken gönüllü yapılandırma, uzun iflas davalarına göre nakit döngüsünü çok daha hızlı onarır.',
              az: 'Erkən könüllü razılaşma uzun məhkəmələrdən fərqli olaraq nağd dövriyyəni dərhal bərpa edir.',
            },
            termsUsed: ['counterparty-risk', 'liquidity-freeze'],
          },
          {
            id: 'ams-q3-c',
            label: 'C',
            title: {
              en: 'Hold tulip bulbs hoping prices rebound before summer',
              tr: 'Yazdan önce fiyatlar toparlanır umuduyla lale soğanlarını elde tut',
              az: 'Yaydan əvvəl qiymətlər qalxar ümidi ilə lələ soğanlarını saxla',
            },
            description: {
              en: 'Refuse to sell into the [[market-crash|Market Crash]] and wait for speculative buyers to return.',
              tr: '[[market-crash|Piyasa Çöküşünde]] satışı reddet ve spekülatif alıcıların geri dönmesini bekle.',
              az: '[[market-crash|Bazar Çöküşündə]] satmaqdan imtina et və alıcıların qayıtmasını gözlə.',
            },
            effects: { liquidity: -12, profitability: -14, marketTrust: -8, risk: 14 },
            feedback: {
              en: 'Summer arrives, bulbs bloom into ordinary garden flowers, and bids never return—locking in dead capital.',
              tr: 'Yaz gelir, soğanlar sıradan bahçe çiçeğine dönüşür ve eski fiyatlar bir daha asla geri dönmez.',
              az: 'Yay gəlir, soğanlar adi bağ çiçəklərinə çevrilir və köhnə qiymətlər bir daha qayıtmır.',
            },
            balanceSheetNote: {
              en: 'Refusing to cut losses after a bubble bursts traps working capital in permanently impaired assets.',
              tr: 'Balon patladıktan sonra zararı kesmemek işletme sermayesini değerini yitirmiş varlıklara hapseder.',
              az: 'Köpük partladıqdan sonra zərəri kəsməmək kapitalı dəyərsiz aktivdə dondurur.',
            },
            termsUsed: ['market-crash'],
          },
        ],
      },
    ],
  },
  {
    quarterNumber: 4,
    year: 1,
    quarterOfYear: 4,
    label: '1637 • Q2',
    theme: {
      en: 'The States of Holland Settlement & Golden Age Legacy',
      tr: 'Hollanda Meclisi Kararı ve Altın Çağ Mirası',
      az: 'Hollandiya Məclisinin Qərarı və Qızıl Dövr Mirası',
    },
    macroBaseline: {
      tulipPrice: 220,
      spiceIndex: 122,
      marginDebtPct: 8,
      canalShips: 3,
    },
    triggerDynamicEvent: false,
    includeBoardAllocation: false,
    coreEvents: [
      {
        id: 'ams-q4-holland-settlement',
        speakerId: 'vanderberg',
        title: {
          en: 'The States of Holland Settlement & Your 1-Year Ledger',
          tr: 'Hollanda Meclisi Uzlaşması ve 1 Yıllık Bilanço Kapanışı',
          az: 'Hollandiya Məclisi Razılaşması və 1 İllik Balans',
        },
        situation: {
          en: 'Spring sun warms Amsterdam’s canals. To save the Republic from mass litigation, the States of Holland rule on [[contract-enforcement|Contract Enforcement]], allowing ruined tulip futures to cancel for a 3.5% settlement fee. Captain Van Der Berg opens your bound ledger: “{player}, real Dutch commerce sails on! How shall we close out our year and secure lasting [[solvency|Solvency]]?”',
          tr: 'Bahar güneşi Amsterdam kanallarını ısıtıyor. Hollanda Meclisi kitlesel iflasları önlemek için [[contract-enforcement|Sözleşme İcrası]] kararı aldı ve batık lale kontratlarının %3,5 uzlaşma ücretiyle kapatılmasına izin verdi. Kaptan Van Der Berg defterinizi açıyor: “{player}, gerçek Hollanda ticareti yoluna devam ediyor! Yılı nasıl kapatıp kalıcı [[solvency|Ödeme Gücü]] inşa edelim?”',
          az: 'Bahar günəşi kanalları isidir. Hollandiya Məclisi kütləvi müflisliyin qarşısını almaq üçün [[contract-enforcement|Müqavilə İcrası]] qərarı verdi və batmış fyuçerslərin 3.5% ödənişlə bağlanmasına icazə verdi. Kapitan Van Der Berq soruşur: “{player}, real ticarət davam edir! İli necə bağlayıb davamlı [[solvency|Ödəmə Qabiliyyəti]] quraq?”',
        },
        marketSignal: {
          en: 'STATES OF HOLLAND 3.5% SETTLEMENT RULE · VOC SPICE FLEET EXPANDING',
          tr: 'HOLLANDA MECLİSİ %3,5 UZLAŞMA KURALI · VOC BAHARAT FİLOSU BÜYÜYOR',
          az: 'HOLLANDİYA MƏCLİSİ 3.5% RAZILAŞMA · VOC FİLOSU GENİŞLƏNİR',
        },
        keyTerms: ['contract-enforcement', 'solvency', 'diversification'],
        choices: [
          {
            id: 'ams-q4-a',
            label: 'A',
            title: {
              en: 'Accept the 3.5% settlement rule & reinvest profits into a new spice ship',
              tr: '%3,5 uzlaşmasını kabul et ve kârı yeni bir baharat gemisine yatır',
              az: '3.5% razılaşmasını qəbul et və mənfəəti yeni ədviyyat gəmisinə yatır',
            },
            description: {
              en: 'Close all residual flower disputes under official [[contract-enforcement|Contract Enforcement]] and grow productive maritime trade.',
              tr: 'Resmi [[contract-enforcement|Sözleşme İcrası]] çerçevesinde tüm eski lale ihtilaflarını kapatıp üretken deniz ticaretini büyüt.',
              az: 'Rəsmi [[contract-enforcement|Müqavilə İcrası]] çərçivəsində köhnə mübahisələri bağla və dəniz ticarətini böyüt.',
            },
            effects: { liquidity: 5, profitability: 15, marketTrust: 15, risk: -12 },
            macroEffects: { canalShips: 1, spiceIndex: 8 },
            feedback: {
              en: 'Your new three-masted merchantman sets sail for the East Indies as Amsterdam hails your calm stewardship through history’s first great bubble.',
              tr: 'Üç direkli yeni ticaret geminiz Doğu Hint Adaları’na yelken açarken Amsterdam, tarihin ilk büyük balonundaki sakin liderliğinizi konuşuyor.',
              az: 'Üçdorlu yeni ticarət gəminiz Şərqə yola düşür və Amsterdam tarixin ilk böyük köpüyündəki sakit idarəçiliyinizi alqışlayır.',
            },
            balanceSheetNote: {
              en: 'Closing legal overhang swiftly and redeploying equity into productive trade maximizes long-term compounding.',
              tr: 'Hukuki belirsizliği hızla kapatıp sermayeyi üretken ticarete yönlendirmek uzun vadeli büyümeyi maksimize eder.',
              az: 'Hüquqi qeyri-müəyyənliyi bağlayıb kapitalı real ticarətə yönəltmək uzunmüddətli artımı təmin edir.',
            },
            termsUsed: ['contract-enforcement', 'solvency'],
            addFlags: ['golden_age_fleet'],
          },
          {
            id: 'ams-q4-b',
            label: 'B',
            title: {
              en: 'Keep a conservative Bank of Amsterdam silver reserve & publish audited books',
              tr: 'Amsterdam Bankası’nda güçlü gümüş rezervi tut ve şeffaf bilanço yayımla',
              az: 'Amsterdam Bankında güclü gümüş ehtiyatı saxla və şəffaf balans açıqla',
            },
            description: {
              en: 'Prioritize rock-solid [[solvency|Solvency]] and institutional reputation over rapid fleet expansion.',
              tr: 'Hızlı filo büyümesi yerine sarsılmaz [[solvency|Ödeme Gücü]] ve kurumsal itibarı önceliklendir.',
              az: 'Sürətli genişlənmə əvəzinə sarsılmaz [[solvency|Ödəmə Qabiliyyəti]] və etibarı önə çək.',
            },
            effects: { liquidity: 18, profitability: 4, marketTrust: 16, risk: -16 },
            feedback: {
              en: 'Your spotless merchant ledger earns top credit standing at the Wisselbank—future investors line up at your door.',
              tr: 'Tertemiz ticaret defteriniz Wisselbank nezdinde en yüksek kredi itibarını kazanıyor—yatırımcılar kapınızda sıraya giriyor.',
              az: 'Təmiz ticarət dəftəriniz Wisselbankda ən yüksək etimad qazanır—investorlar qapınızda növbəyə düzülür.',
            },
            balanceSheetNote: {
              en: 'Unimpeachable solvency and transparency lower your cost of capital for decades.',
              tr: 'Tartışmasız ödeme gücü ve şeffaflık yıllar boyu sermaye maliyetinizi düşürür.',
              az: 'Şəffaflıq və güclü ödəmə qabiliyyəti uzun illər boyu kapital xərcini azaldır.',
            },
            termsUsed: ['solvency'],
          },
        ],
      },
    ],
  },
];

const AMSTERDAM_EVENT_POOL: DynamicPoolEvent[] = [
  {
    id: 'ams-pool-margin-panic',
    speakerId: 'hendrick',
    categoryBadge: {
      en: 'MARGIN WARNING',
      tr: 'MARJİN UYARISI',
      az: 'MARJA XƏBƏRDARLIĞI',
    },
    triggerCondition: { type: 'metric', metric: 'risk', operator: '>', value: 55 },
    priority: 100,
    title: {
      en: 'Tavern Broker Demands Extra Silver Collateral',
      tr: 'Meyhane Simsarı Ek Gümüş Teminatı İstiyor',
      az: 'Broker Əlavə Gümüş Girovu Tələb Edir',
    },
    description: {
      en: 'With Speculation Risk above 55, Broker Hendrick warns that nervous tulip sellers want an immediate silver deposit on open [[futures-contract|Futures Contracts]].',
      tr: 'Spekülasyon Riski 55’i aşarken Simsar Hendrick, tedirgin satıcıların açık [[futures-contract|Vadeli İşlem Sözleşmeleri]] için ek gümüş teminatı istediğini bildiriyor.',
      az: 'Spekulyasiya Riski 55-i keçdiyi üçün Broker Hendrik açıq [[futures-contract|Fyuçers Müqavilələri]] üzrə əlavə gümüş girovu istənildiyini deyir.',
    },
    marketSignal: {
      en: 'SPECULATION RISK > 55 · COLLATERAL CALL ON OPEN CONTRACTS',
      tr: 'SPEKÜLASYON RİSKİ > 55 · AÇIK KONTRATLARDA TEMİNAT ÇAĞRISI',
      az: 'SPEKULYASİYA RİSKİ > 55 · ƏLAVƏ GİROV TƏLƏBİ',
    },
    terms: ['futures-contract', 'margin-leverage'],
    choices: [
      {
        id: 'ams-pool-mp-a',
        label: 'A',
        title: {
          en: 'Post silver collateral and trim risky positions',
          tr: 'Gümüş teminatı yatır ve riskli pozisyonları azalt',
          az: 'Gümüş girovunu qoy və riskli mövqeləri azalt',
        },
        description: {
          en: 'Protect Exchange Standing and reduce [[margin-leverage|Margin Leverage]] before volatility spikes.',
          tr: 'Borsa itibarını koru ve oynaklık artmadan [[margin-leverage|Kaldıraçlı]] riski azalt.',
          az: 'Birja nüfuzunu qoru və [[margin-leverage|Marja Kaldıracını]] aşağı sal.',
        },
        effects: { liquidity: -8, profitability: -2, marketTrust: 10, risk: -14 },
        feedback: {
          en: 'Creditors calm down immediately and your exposure becomes manageable again.',
          tr: 'Alacaklılar hemen sakinleşir ve riskiniz yeniden yönetilebilir seviyeye iner.',
          az: 'Kreditorlar dərhal sakitləşir və riskiniz yenidən idarəolunan səviyyəyə düşür.',
        },
        balanceSheetNote: {
          en: 'De-leveraging proactively preserves creditworthiness during volatile markets.',
          tr: 'Oynak piyasalarda erken kaldıraç azaltımı kredi itibarını korur.',
          az: 'Dəyişkən bazarda erkən borc azaltmaq etimadı qoruyur.',
        },
        termsUsed: ['margin-leverage'],
      },
      {
        id: 'ams-pool-mp-b',
        label: 'B',
        title: {
          en: 'Refuse extra collateral and bluff the tavern circle',
          tr: 'Ek teminatı reddet ve meyhane çevresine blöf yap',
          az: 'Əlavə girovu rədd et və riskli blöf et',
        },
        description: {
          en: 'Hold onto cash today, risking gossip about your solvency on the Beurs.',
          tr: 'Bugün nakdi elinde tut ama borsada ödeme gücün hakkında dedikodu çıkmasını göze al.',
          az: 'Bu gün nağd pulu saxla, amma birjada etimad itkisini gözə al.',
        },
        effects: { liquidity: 4, profitability: 0, marketTrust: -12, risk: 10 },
        feedback: {
          en: 'Cash stays in your pocket, but whispers quickly spread across Amsterdam’s exchange floor.',
          tr: 'Nakit cebinizde kalır ancak Amsterdam Borsası’nda hakkınızda endişeli fısıltılar yayılır.',
          az: 'Nağd pul cibinizdə qalsa da, Amsterdam Birjasında narahat şayiələr yayılır.',
        },
        balanceSheetNote: {
          en: 'Reputational damage in a relationship-driven exchange raises future borrowing costs.',
          tr: 'Güvene dayalı bir borsada itibar kaybı gelecekteki borçlanma maliyetini yükseltir.',
          az: 'Etimada əsaslanan birjada nüfuz itkisi gələcək kredit xərclərini artırır.',
        },
        termsUsed: ['futures-contract'],
      },
    ],
  },
  {
    id: 'ams-pool-voc-auction',
    speakerId: 'vanderberg',
    categoryBadge: {
      en: 'TRADE OPPORTUNITY',
      tr: 'TİCARET FIRSATI',
      az: 'TİCARƏT FÜRSƏTİ',
    },
    triggerCondition: { type: 'default' },
    priority: 65,
    title: {
      en: 'VOC Cinnamon & Clove Auction at the Dam Square',
      tr: 'Dam Meydanı’nda VOC Tarçın ve Karanfil Müzayedesi',
      az: 'Dam Meydanında VOC Darçın və Mixək Hərracı',
    },
    description: {
      en: 'Captain Van Der Berg spots a fresh shipment of Ceylon cinnamon selling below fair value because everyone’s cash is locked in tulip mania. Strong European [[supply-and-demand|Supply & Demand]] promises steady profit.',
      tr: 'Kaptan Van Der Berg herkesin nakdi lale çılgınlığında bağlı olduğu için değerinin altında satılan Seylan tarçını yakalıyor. Güçlü Avrupa [[supply-and-demand|Arz ve Talebi]] sağlam kâr vadediyor.',
      az: 'Kapitan Van Der Berq hər kəsin pulu lələdə bağlı olduğu üçün ucuz satılan darçın yükü tapır. Güclü Avropa [[supply-and-demand|Təklif və Tələbi]] sabit qazanc vəd edir.',
    },
    marketSignal: {
      en: 'SPICE LOT -18% BELOW FAIR VALUE · REAL DEMAND STRONG',
      tr: 'BAHARAT PARTİSİ %18 İSKONTOLU · REEL TALEP GÜÇLÜ',
      az: 'ƏDVİYYAT PARTİYASI 18% UCUZ · REAL TƏLƏB GÜCLÜ',
    },
    terms: ['supply-and-demand', 'diversification'],
    choices: [
      {
        id: 'ams-pool-voc-a',
        label: 'A',
        title: {
          en: 'Buy the discounted cinnamon lot for spring European resale',
          tr: 'Baharda Avrupa’ya satmak üzere iskontolu tarçın partisini al',
          az: 'Yazda Avropaya satmaq üçün ucuz darçın partiyasını al',
        },
        description: {
          en: 'Deepen real trade [[diversification|Diversification]] using modest cash.',
          tr: 'Makul nakit harcayarak reel ticaret [[diversification|Çeşitlendirmesini]] güçlendir.',
          az: 'Münasib nağd pulla real ticarət [[diversification|Diversifikasiyasını]] gücləndir.',
        },
        effects: { liquidity: -8, profitability: 14, marketTrust: 6, risk: -6 },
        feedback: {
          en: 'Hamburg merchants quickly pre-order the cinnamon at a handsome margin.',
          tr: 'Hamburglu tüccarlar tarçını yüksek kâr marjıyla hemen ön sipariş ediyor.',
          az: 'Hamburq tacirləri darçını yüksək marja ilə dərhal sifariş edirlər.',
        },
        balanceSheetNote: {
          en: 'Buying undervalued real commodities while rivals chase bubbles creates durable alpha.',
          tr: 'Rakipler balon kovalarken iskontolu reel emtia almak kalıcı getiri yaratır.',
          az: 'Rəqiblər köpük arxasınca qaçarkən ucuz real əmtəə almaq sabit qazanc gətirir.',
        },
        termsUsed: ['diversification', 'supply-and-demand'],
      },
      {
        id: 'ams-pool-voc-b',
        label: 'B',
        title: {
          en: 'Skip the auction and keep extra guilders liquid',
          tr: 'Müzayedeyi pas geç ve nakit gulden rezervini yüksek tut',
          az: 'Hərracı burax və əlavə nağd ehtiyat saxla',
        },
        description: {
          en: 'Hold maximum vault liquidity in case the flower market snaps early.',
          tr: 'Çiçek piyasası erken kırılırsa diye kasa likiditesini zirvede tut.',
          az: 'Gül bazarı tez qırılsa deyə kassa likvidliyini yüksək saxla.',
        },
        effects: { liquidity: 8, profitability: 0, marketTrust: 2, risk: -4 },
        feedback: {
          en: 'Your vault stays comfortably flush with silver guilders.',
          tr: 'Kasanız bol gümüş guldenle güvende kalır.',
          az: 'Kassanız bol gümüş pulla təhlükəsiz qalır.',
        },
        balanceSheetNote: {
          en: 'Cash optionality carries zero downside risk during frothy cycles.',
          tr: 'Köpüklü dönemlerde nakit opsiyonu sıfır düşüş riski taşır.',
          az: 'Köpüklü dövrlərdə nağd ehtiyat sıfır zərər riski daşıyır.',
        },
        termsUsed: ['supply-and-demand'],
      },
    ],
  },
  {
    id: 'ams-pool-canal-freeze',
    speakerId: 'vanderberg',
    categoryBadge: {
      en: 'WEATHER & LOGISTICS',
      tr: 'LOJİSTİK ŞOKU',
      az: 'LOQİSTİKA ŞOKU',
    },
    triggerCondition: { type: 'default' },
    priority: 60,
    title: {
      en: 'North Sea Gale Delays Spice Ship Arrival',
      tr: 'Kuzey Denizi Fırtınası Baharat Gemisini Geciktirdi',
      az: 'Şimal Dənizi Fırtınası Gəmini Gecikdirdi',
    },
    description: {
      en: 'A winter squall forces your spice vessel to shelter at Texel island for three weeks, testing your cash cushion and [[risk-hedging|Risk Hedging]] discipline.',
      tr: 'Kış fırtınası baharat geminizi üç hafta Texel adasına sığınmaya zorluyor; nakit tamponunuz ve [[risk-hedging|Riskten Korunma]] disiplininiz sınanıyor.',
      az: 'Qış fırtınası gəminizi üç həftə Teksel adasında saxlamağa məcbur edir; nağd buferiniz və [[risk-hedging|Riskdən Qorunma]] sınanır.',
    },
    marketSignal: {
      en: 'TEXEL PORT DELAY · 3-WEEK CARGO HOLDUP',
      tr: 'TEXEL LİMAN GECİKMESİ · 3 HAFTALIK KARGO BEKLEMESİ',
      az: 'TEKSEL LİMAN GECİKMƏSİ · 3 HƏFTƏLİK YÜK GECİKMƏSİ',
    },
    terms: ['risk-hedging'],
    choices: [
      {
        id: 'ams-pool-cf-a',
        label: 'A',
        title: {
          en: 'Pay barge sleds to haul urgent sacks overland for loyal buyers',
          tr: 'Sadık müşteriler için acil çuvalları kızaklarla karadan taşıt',
          az: 'Sadiq müştərilər üçün təcili yükləri quru yolla gətirt',
        },
        description: {
          en: 'Spend a little cash to honor delivery promises and elevate merchant reputation.',
          tr: 'Teslimat sözünü tutmak ve tüccar itibarını güçlendirmek için ek nakliye öde.',
          az: 'Çatdırılma sözünü tutmaq və nüfuzu artırmaq üçün əlavə daşıma xərci ödə.',
        },
        effects: { liquidity: -5, profitability: 2, marketTrust: 12, risk: -4 },
        feedback: {
          en: 'Your buyers marvel at punctual winter delivery and promise repeat spring orders.',
          tr: 'Müşterileriniz kış ortasında zamanında teslimata hayran kalıyor ve bahar siparişlerini şimdiden bağlıyor.',
          az: 'Müştərilər qışda vaxtında çatdırılmanı alqışlayır və yaz sifarişlərini təsdiqləyir.',
        },
        balanceSheetNote: {
          en: 'Reliable fulfillment builds sticky customer trust that pays off across cycles.',
          tr: 'Güvenilir teslimat her dönemde kazandıran kalıcı müşteri sadakati oluşturur.',
          az: 'Etibarlı çatdırılma hər dövrdə qazandıran müştəri sədaqəti yaradır.',
        },
        termsUsed: ['risk-hedging'],
      },
      {
        id: 'ams-pool-cf-b',
        label: 'B',
        title: {
          en: 'Wait calmly at anchor until the gale clears',
          tr: 'Fırtına dinene kadar demirde sakin biçimde bekle',
          az: 'Fırtına sakitləşənə qədər lövbərdə gözlə',
        },
        description: {
          en: 'Avoid overland hauling expenses and accept a modest delivery delay.',
          tr: 'Ek kara nakliye masrafından kaçın ve makul bir teslimat gecikmesini kabul et.',
          az: 'Əlavə daşıma xərcindən yayın və kiçik gecikməni qəbul et.',
        },
        effects: { liquidity: 4, profitability: -2, marketTrust: -4, risk: 2 },
        feedback: {
          en: 'The vessel arrives intact three weeks later—no cargo lost, though two impatient grocers grumble.',
          tr: 'Gemi üç hafta sonra hasarsız yanaşır—kargo kaybı yok, ancak iki sabırsız alıcı söylenir.',
          az: 'Gəmi üç həftə sonra salamat çatır—yük itkisi yoxdur, amma iki alıcı narazı qalır.',
        },
        balanceSheetNote: {
          en: 'Preserves short-term cash with minor commercial friction.',
          tr: 'Küçük ticari sürtünme karşılığında kısa vadeli nakdi korur.',
          az: 'Kiçik narazılıq hesabına qısamüddətli nağd pulu qoruyur.',
        },
        termsUsed: ['risk-hedging'],
      },
    ],
  },
];

const AMSTERDAM_STANCES: QuarterlyStance[] = [
  {
    id: 'ams-stance-vault',
    code: 'LEDGER-A',
    title: {
      en: 'Bank of Amsterdam Silver Cushion',
      tr: 'Amsterdam Bankası Gümüş Tamponu',
      az: 'Amsterdam Bankı Gümüş Buferi',
    },
    description: {
      en: 'Keep extra liquid guilders deposited at the Wisselbank to shield against sudden panics.',
      tr: 'Ani paniklere karşı Wisselbank’ta ek likit gümüş gulden tamponu tut.',
      az: 'Qəfil panikalardan qorunmaq üçün Wisselbankda əlavə gümüş ehtiyatı saxla.',
    },
    effects: { liquidity: 8, profitability: -2, marketTrust: 4, risk: -6 },
    modifier: {
      id: 'mod-ams-vault',
      label: {
        en: 'Silver Buffer (+4 Liquidity next Q)',
        tr: 'Gümüş Tampon (Sonraki Q +4 Nakit)',
        az: 'Gümüş Bufer (Növbəti Q +4 Nağd)',
      },
      description: {
        en: 'Adds +4 Guilders & Liquidity on next quarter’s main decision.',
        tr: 'Gelecek çeyrek ana kararında +4 Gulden & Nakit desteği sağlar.',
        az: 'Növbəti rüb əsas qərarda +4 Qulden & Nağd dəstəyi verir.',
      },
      nextQuarterBonus: { liquidity: 4 },
    },
  },
  {
    id: 'ams-stance-spices',
    code: 'LEDGER-B',
    title: {
      en: 'VOC Spice Fleet Expansion',
      tr: 'VOC Baharat Ticareti Büyümesi',
      az: 'VOC Ədviyyat Ticarəti Artımı',
    },
    description: {
      en: 'Focus warehouse capital on steady pepper, nutmeg, and clove turnover.',
      tr: 'Depo sermayesini düzenli karabiber, muskat ve karanfil ticaretine yoğunlaştır.',
      az: 'Anbar kapitalını sabit istiot, muskat və mixək dövriyyəsinə yönəlt.',
    },
    effects: { liquidity: -3, profitability: 8, marketTrust: 4, risk: -3 },
    modifier: {
      id: 'mod-ams-spice',
      label: {
        en: 'Real Trade Margin (+4 Profit next Q)',
        tr: 'Reel Ticaret Marjı (Sonraki Q +4 Kâr)',
        az: 'Real Ticarət Marjası (Növbəti Q +4 Mənfəət)',
      },
      description: {
        en: 'Adds +4 Merchant Profit on next quarter’s main decision.',
        tr: 'Gelecek çeyrek ana kararında +4 Ticaret Kârı bonusu sağlar.',
        az: 'Növbəti rüb əsas qərarda +4 Ticarət Mənfəəti verir.',
      },
      nextQuarterBonus: { profitability: 4 },
    },
  },
  {
    id: 'ams-stance-guild',
    code: 'LEDGER-C',
    title: {
      en: 'Beurs Reputation & Audit Clarity',
      tr: 'Borsa İtibarı ve Şeffaf Defter',
      az: 'Birja Nüfuzu və Şəffaf Mühasibat',
    },
    description: {
      en: 'Settle bills promptly at the Amsterdam Exchange to win preferred trading terms.',
      tr: 'Öncelikli ticaret koşulları kazanmak için Amsterdam Borsası’nda senetleri gününde öde.',
      az: 'Üstün ticarət şərtləri üçün Amsterdam Birjasında hesabları vaxtında bağla.',
    },
    effects: { liquidity: 0, profitability: 2, marketTrust: 8, risk: -5 },
    modifier: {
      id: 'mod-ams-guild',
      label: {
        en: 'Trusted Name (+4 Standing next Q)',
        tr: 'Güvenilir İsim (Sonraki Q +4 İtibar)',
        az: 'Etibarlı Ad (Növbəti Q +4 Nüfuz)',
      },
      description: {
        en: 'Adds +4 Exchange Standing on next quarter’s main decision.',
        tr: 'Gelecek çeyrek ana kararında +4 Borsa İtibarı sağlar.',
        az: 'Növbəti rüb əsas qərarda +4 Birja Nüfuzu verir.',
      },
      nextQuarterBonus: { marketTrust: 4 },
    },
  },
];

export const SCENARIO_0_AMSTERDAM: Scenario = {
  id: 'amsterdam-1637',
  code: 'CASE-00 // STARTER · DUTCH GOLDEN AGE',
  title: {
    en: '1637 Amsterdam Merchant: Spice Trade & Tulip Mania',
    tr: '1637 Amsterdam Tüccarı: Baharat Ticareti ve Lale Çılgınlığı',
    az: '1637 Amsterdam Taciri: Ədviyyat Ticarəti və Lələ Ajiotajı',
  },
  subtitle: {
    en: 'A brisk 4-quarter starter case in Golden Age Amsterdam—learn Supply & Demand, Speculative Bubbles, Futures Contracts, Diversification, and Liquidity.',
    tr: 'Altın Çağ Amsterdam’ında 4 çeyreklik başlangıç vakası—Arz & Talep, Spekülatif Balon, Vadeli İşlem, Çeşitlendirme ve Likiditeyi deneyimleyin.',
    az: 'Qızıl Dövr Amsterdamında 4 rüblük başlanğıc keysi—Təklif və Tələb, Spekulyativ Köpük, Fyuçers, Diversifikasiya və Likvidliyi öyrənin.',
  },
  role: {
    en: 'Amsterdam Merchant · Dutch Golden Age (1636–1637)',
    tr: 'Amsterdam Tüccarı · Hollanda Altın Çağı (1636–1637)',
    az: 'Amsterdam Taciri · Hollandiya Qızıl Dövrü (1636–1637)',
  },
  playerTitlePrefix: {
    en: 'Koopman',
    tr: 'Tüccar',
    az: 'Tacir',
  },
  companyContext: {
    en: 'A young trading house on Herengracht canal balancing steady VOC spice ships against Europe’s wildest flower bubble.',
    tr: 'Herengracht kanalında düzenli VOC baharat gemileriyle Avrupa’nın en çılgın çiçek balonu arasında denge kuran genç ticaret evi.',
    az: 'Herenqraxt kanalında sabit VOC ədviyyat gəmiləri ilə Avropanın ən çılğın gül köpüyü arasında yol tapan gənc ticarət evi.',
  },
  briefing: {
    story: {
      en: 'Autumn 1636 finds Amsterdam at the glittering center of world commerce. Your young merchant house owns two spice vessels trading pepper and nutmeg from the East Indies—yet every tavern along the canals is gripped by Tulip Mania, where paper promises for rare flower bulbs change hands for the price of entire mansions.',
      tr: '1636 sonbaharında Amsterdam dünya ticaretinin parlayan merkezidir. Genç ticaret eviniz Doğu Hint Adaları’ndan karabiber ve muskat getiren iki gemiye sahip; ancak kanal boyundaki her meyhanede nadir lale soğanlarının kâğıt senetleri konak fiyatına el değiştiriyor.',
      az: '1636-cı ilin payızında Amsterdam dünya ticarətinin mərkəzidir. Gənc ticarət eviniz Şərqdən istiot və muskat gətirən iki gəmiyə sahibdir, lakin kanallar boyu hər yerdə nadir lələ soğanları malikanə qiymətinə satılır.',
    },
    startingSituation: [
      {
        en: 'Vault & Fleet: Healthy starting silver guilders (55) and two active spice ships, with low initial speculation risk (30).',
        tr: 'Kasa & Filo: Sağlam başlangıç gümüş rezervi (55), iki aktif baharat gemisi ve düşük başlangıç spekülasyon riski (30).',
        az: 'Kassa & Donanma: Güclü gümüş ehtiyatı (55), iki aktiv ədviyyat gəmisi və aşağı başlanğıc spekulyasiya riski (30).',
      },
      {
        en: 'Core Dilemma: Balance steady real-economy spice margins against tempting leveraged tulip futures contracts.',
        tr: 'Temel İkilem: İstikrarlı reel baharat kârlılığı ile cazip kaldıraçlı lale vadeli işlemleri arasında doğru dengeyi kurmak.',
        az: 'Əsas Seçim: Sabit ədviyyat qazancı ilə cazibədar marjalı lələ fyuçersləri arasında tarazlıq qurmaq.',
      },
      {
        en: '1-Year Objective (4 Quarters): Grow your merchant house and survive the looming February 1637 market crash solvent.',
        tr: '1 Yıllık Hedef (4 Çeyrek): Ticaret evinizi büyütmek ve yaklaşan Şubat 1637 çöküşünden ödeme gücünüzü koruyarak çıkmak.',
        az: '1 İllik Hədəf (4 Rüb): Ticarət evinizi böyütmək və 1637-ci ilin fevral çöküşündən ödəmə qabiliyyəti ilə çıxmaq.',
      },
    ],
  },
  difficulty: 'Foundational',
  difficultyTr: 'Başlangıç',
  difficultyAz: 'Başlanğıc',
  difficultyLevel: 1,
  estimatedMinutes: 12,
  themeId: 'dutch-golden-age',
  totalHorizonQuarters: 4,
  archetypeProfile: 'dutch-merchant',
  scoreLabel: {
    en: 'Golden Age Score',
    tr: 'Altın Çağ Skoru',
    az: 'Qızıl Dövr Balı',
  },
  metricLabels: {
    liquidity: {
      en: 'Guilders & Cash',
      tr: 'Gulden & Nakit',
      az: 'Qulden & Nağd',
      shortEn: 'CASH',
      shortTr: 'NAK',
      shortAz: 'NAĞD',
    },
    profitability: {
      en: 'Merchant Profit',
      tr: 'Ticaret Kârı',
      az: 'Ticarət Mənfəəti',
      shortEn: 'PROF',
      shortTr: 'KÂR',
      shortAz: 'MƏNF',
    },
    marketTrust: {
      en: 'Exchange Standing',
      tr: 'Borsa İtibarı',
      az: 'Birja Nüfuzu',
      shortEn: 'BEURS',
      shortTr: 'İTİB',
      shortAz: 'NÜFUZ',
    },
    risk: {
      en: 'Speculation Risk',
      tr: 'Spekülasyon Riski',
      az: 'Spekulyasiya Riski',
      shortEn: 'RISK',
      shortTr: 'RİSK',
      shortAz: 'RİSK',
    },
  },
  macroIndicators: [
    {
      key: 'tulipPrice',
      label: { en: 'Semper Augustus', tr: 'Semper Augustus', az: 'Semper Augustus' },
      shortLabel: { en: 'TULIP', tr: 'LALE', az: 'LƏLƏ' },
      prefix: 'ƒ',
      decimals: 0,
      colorRule: 'amber',
      min: 100,
      max: 8000,
    },
    {
      key: 'spiceIndex',
      label: { en: 'VOC Spice Index', tr: 'VOC Baharat Endeksi', az: 'VOC Ədviyyat İndeksi' },
      shortLabel: { en: 'SPICE', tr: 'BAHARAT', az: 'ƏDVİY' },
      decimals: 0,
      colorRule: 'neutral',
      min: 60,
      max: 180,
    },
    {
      key: 'marginDebtPct',
      label: { en: 'Margin Debt', tr: 'Kaldıraç Borcu', az: 'Marja Borcu' },
      shortLabel: { en: 'MARGIN', tr: 'MARJİN', az: 'MARJA' },
      suffix: { en: '%', tr: '%', az: '%' },
      decimals: 0,
      colorRule: 'highBad',
      warnAbove: 40,
      goodBelow: 15,
      min: 0,
      max: 95,
    },
    {
      key: 'canalShips',
      label: { en: 'Merchant Ships', tr: 'Ticaret Gemisi', az: 'Ticarət Gəmisi' },
      shortLabel: { en: 'FLEET', tr: 'FİLO', az: 'FİLO' },
      decimals: 0,
      colorRule: 'neutral',
      min: 1,
      max: 6,
    },
  ],
  keyConcepts: [
    'Supply & Demand',
    'Speculative Bubble',
    'Futures Contract',
    'Diversification',
    'Liquidity Freeze',
  ],
  initialMetrics: {
    liquidity: 55,
    profitability: 50,
    marketTrust: 55,
    risk: 30,
  },
  initialMacro: {
    tulipPrice: 2800,
    spiceIndex: 108,
    marginDebtPct: 12,
    canalShips: 2,
  },
  characters: {
    vanderberg: {
      id: 'vanderberg',
      name: 'Captain Van Der Berg',
      initials: 'VB',
      role: {
        en: 'VOC East Indies Spice Captain',
        tr: 'VOC Doğu Hint Baharat Kaptanı',
        az: 'VOC Ədviyyat Gəmisinin Kapitanı',
      },
      accent: 'sky',
    },
    hendrick: {
      id: 'hendrick',
      name: 'Broker Hendrick',
      initials: 'BH',
      role: {
        en: 'Amsterdam Beurs Exchange Trader',
        tr: 'Amsterdam Borsası Simsar & Tüccarı',
        az: 'Amsterdam Birjasının Brokeri',
      },
      accent: 'amber',
    },
  },
  quarters: AMSTERDAM_QUARTERS,
  eventPool: AMSTERDAM_EVENT_POOL,
  quarterlyStances: AMSTERDAM_STANCES,
  flagDirectory: {
    spice_diversified: {
      label: { en: 'Spice Diversification', tr: 'Baharat Çeşitlendirmesi', az: 'Ədviyyat Diversifikasiyası' },
      tone: 'positive',
    },
    tulip_margin: {
      label: { en: 'Margin Tulip Buyer', tr: 'Kredili Lale Alıcısı', az: 'Marjalı Lələ Alıcısı' },
      tone: 'warning',
    },
    merchant_lender: {
      label: { en: 'Collateralized Lender', tr: 'Teminatlı Kredi Veren', az: 'Girovlu Kreditor' },
      tone: 'positive',
    },
    locked_profit: {
      label: { en: 'Early Profit Exit', tr: 'Erken Kâr Realizasyonu', az: 'Erkən Mənfəət Çıxışı' },
      tone: 'positive',
    },
    doubled_leverage: {
      label: { en: 'Peak Margin Leverage', tr: 'Zirvede Kaldıraç Riski', az: 'Zirvədə Marja Riski' },
      tone: 'warning',
    },
    insured_warehouse: {
      label: { en: 'Insured Warehouses', tr: 'Sigortalı Depolar', az: 'Sığortalı Anbarlar' },
      tone: 'positive',
    },
    bought_distressed_spice: {
      label: { en: 'Bought Crash Bargains', tr: 'Çöküşte Kelepir Alım', az: 'Çöküşdə Ucuz Alış' },
      tone: 'positive',
    },
    golden_age_fleet: {
      label: { en: 'Expanded VOC Fleet', tr: 'Büyüyen VOC Filosu', az: 'Genişlənən VOC Donanması' },
      tone: 'positive',
    },
  },
  failStates: {
    liquidity: {
      metric: 'liquidity',
      code: 'ERR_AMSTERDAM_INSOLVENCY',
      headline: {
        en: 'Counting-House Insolvency — Vault Empty on Herengracht',
        tr: 'Ticaret Evi İflası — Herengracht Kasası Boşaldı',
        az: 'Ticarət Evi Müflisliyi — Kassa Boşaldı',
      },
      economicReason: {
        en: 'Your silver guilders ran dry before spring deliveries settled, forcing the Amsterdam Chamber of Insolvent Estates to auction your ships.',
        tr: 'Bahar teslimatları gelmeden gümüş guldenleriniz tükendi; Amsterdam İflas Dairesi gemilerinize el koydu.',
        az: 'Yaz çatdırılmaları gəlmədən gümüş pulunuz tükəndi və gəmiləriniz hərraca çıxarıldı.',
      },
      remediationTip: {
        en: 'Keep liquid guilders at the Bank of Amsterdam and take profits early before speculative bubbles pop.',
        tr: 'Amsterdam Bankası’nda likit gulden tamponu tutun ve spekülatif balonlar patlamadan önce kâr realizasyonu yapın.',
        az: 'Amsterdam Bankında likvid ehtiyat saxlayın və köpük partlamadan əvvəl mənfəəti reallaşdırın.',
      },
    },
    profitability: {
      metric: 'profitability',
      code: 'ERR_MERCHANT_RUIN',
      headline: {
        en: 'Merchant Capital Erased — Trading House Shuttered',
        tr: 'Ticaret Sermayesi Eridi — İşletme Kapandı',
        az: 'Ticarət Kapitalı Silindi — Ev Bağlandı',
      },
      economicReason: {
        en: 'Sustained losses on worthless tulip paper and neglected trade margins wiped out your merchant equity.',
        tr: 'Değersiz lale senetlerindeki zararlar ve ihmal edilen ticaret marjları özkaynağınızı tüketti.',
        az: 'Dəyərsiz lələ kağızlarındakı itkilər bütün ticarət kapitalınızı sildi.',
      },
      remediationTip: {
        en: 'Anchor your business in real supply-and-demand cargoes like spices rather than chasing tulip hype.',
        tr: 'İşletmenizi lale coşkusuna değil baharat gibi gerçek arz-talep mallarına dayandırın.',
        az: 'Biznesinizi lələ ajiotajına deyil, real təklif və tələbə əsaslanan ədviyyat ticarətinə söykəyin.',
      },
    },
    marketTrust: {
      metric: 'marketTrust',
      code: 'ERR_BEURS_EXCLUSION',
      headline: {
        en: 'Barred from the Amsterdam Exchange — Credit Revoked',
        tr: 'Amsterdam Borsası’ndan İhraç — İtibar Çöktü',
        az: 'Amsterdam Birjasından Kənarlaşdırma',
      },
      economicReason: {
        en: 'Refusing collateral calls and defaulting on merchant partners destroyed your standing on the Beurs.',
        tr: 'Teminat çağrılarını reddetmek ve ticari sözleri tutmamak borsadaki itibarınızı yerle bir etti.',
        az: 'Girov tələblərini rədd etmək birjadakı nüfuzunuzu tamamilə məhv etdi.',
      },
      remediationTip: {
        en: 'Honor contracts transparently and settle disputes swiftly to protect your exchange reputation.',
        tr: 'Sözleşmelere sadık kalın ve uyuşmazlıkları hızlı uzlaşmalarla çözerek itibarınızı koruyun.',
        az: 'Müqavilələrə sadiq qalın və mübahisələri sürətlə həll edərək nüfuzunuzu qoruyun.',
      },
    },
    risk: {
      metric: 'risk',
      code: 'ERR_TULIP_MANIA_COLLAPSE',
      headline: {
        en: 'Margin Wipeout — Crushed by the 1637 Tulip Crash',
        tr: 'Kaldıraç Çöküşü — 1637 Lale Balonu Altında Kaldınız',
        az: 'Marja Çöküşü — 1637 Lələ Böhranında Müflislik',
      },
      economicReason: {
        en: 'Pyramiding leveraged paper promises pushed Speculation Risk to 100. When Haarlem bids vanished overnight, margin creditors seized every guilder you owned.',
        tr: 'Kaldıraçlı kâğıt senet yığmak Spekülasyon Riskini 100’e taşıdı. Haarlem’de alıcılar bir gecede çekilince alacaklılar tüm varlığınıza el koydu.',
        az: 'Marjalı kağız müqavilələri toplamaq Spekulyasiya Riskini 100-ə çatdırdı və Haarlem çöküşü hər şeyinizi apardı.',
      },
      remediationTip: {
        en: 'Avoid stacking margin leverage late in a bubble—diversify into real goods and lock in gains early.',
        tr: 'Balonun geç aşamasında kaldıraç eklemekten kaçının; reel mallara çeşitlendirin ve erken kâr alın.',
        az: 'Köpüyün son mərhələsində kaldıraç yığmayın; real mallara diversifikasiya edin.',
      },
    },
  },
  interviewTakeaways: [
    {
      topic: {
        en: 'Diversification vs. Speculative Mania',
        tr: 'Çeşitlendirme ve Spekülatif Balon Disiplini',
        az: 'Diversifikasiya və Spekulyativ Köpük İntizamı',
      },
      talkingPoint: {
        en: 'Pairing durable real-economy spice trade with capped bubble exposure lets a merchant survive when paper asset prices collapse 90%.',
        tr: 'Kalıcı reel baharat ticaretini sınırlı balon pozisyonuyla dengelemek, varlık fiyatları %90 çöktüğünde ayakta kalmayı sağlar.',
        az: 'Sabit real ədviyyat ticarətini məhdud risklə balanslaşdırmaq qiymətlər 90% çökəndə sağ qalmağı təmin edir.',
      },
    },
    {
      topic: {
        en: 'Cash Optionality in a Liquidity Freeze',
        tr: 'Likidite Donmasında Nakit Opsiyonu',
        az: 'Likvidlik Donmasında Nağd Pul Gücü',
      },
      talkingPoint: {
        en: 'Taking profit early and holding silver at the Wisselbank turned the February 1637 crash from a ruinous event into an opportunity to buy real cargoes at steep discounts.',
        tr: 'Erken kâr realizasyonu yapıp nakit tutmak, Şubat 1637 çöküşünü felaketten kelepir reel mal alma fırsatına dönüştürdü.',
        az: 'Erkən mənfəət götürmək 1637 çöküşünü fəlakətdən ucuz real yük alma fürsətinə çevirdi.',
      },
    },
  ],
};
