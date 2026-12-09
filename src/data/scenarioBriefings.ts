import type { BilingualText, Scenario } from '../types/simulator';

export interface ScenarioBriefing {
  story: BilingualText;
  startingSituation: BilingualText[];
}

const BRIEFINGS_BY_ID: Record<string, ScenarioBriefing> = {
  'fx-shock-textile-exporter': {
    story: {
      en: 'From the 18th floor of your Maslak headquarters, rain blurs the Bosphorus while your Bursa weaving mills run three shifts. Anatolia Apparel imports raw cotton in USD, sells apparel to European retailers in EUR on 60-day terms, and pays 420 workers in TRY—leaving your balance sheet squarely in the crossfire of currency volatility and 42% policy rates.',
      tr: 'Maslak’taki genel merkezinizin 18. katından yağmurlu Boğaz’ı izlerken Bursa’daki dokuma tesisleriniz üç vardiya çalışıyor. Anatolia Apparel ham pamuğu USD ile ithal ediyor, Avrupa perakendecilerine 60 gün vadeli EUR ile satıyor ve 420 çalışanın maaşını TRY ile ödüyor—bilançonuz doğrudan kur şoku ve yüksek faiz kıskacında.',
      az: 'Maslakdakı baş ofisinizdən yağışlı Boğaza baxarkən Bursa fabrikləriniz üç növbə işləyir. Şirkət xam pambığı USD ilə alır, Avropaya 60 gün müddətli EUR ilə satır və əməkhaqlarını TRY ilə ödəyir—balansınız birbaşa məzənnə və yüksək faiz təzyiqi altındadır.',
    },
    startingSituation: [
      {
        en: 'Balance Sheet: Balanced liquidity (50) and profitability (50), moderate leverage (1.45x Debt/Equity), and 40 initial risk exposure.',
        tr: 'Bilanço Durumu: Dengeli nakit akışı (50) ve kârlılık (50), 1,45x Borç/Özkaynak oranı ve 40 başlangıç risk seviyesi.',
        az: 'Balans Vəziyyəti: Tarazlı likvidlik (50) və mənfəət (50), 1.45x Borc/Kapital nisbəti və 40 başlanğıc riski.',
      },
      {
        en: 'Immediate Threat: USD/TRY just spiked 12% overnight while EUR receivables remain locked 60 days out.',
        tr: 'Acil Tehdit: USD/TRY gecelik %12 sıçrarken EUR ihracat alacaklarınız hâlâ 60 gün vadede kilitli.',
        az: 'Təcili Təhlükə: USD/TRY gecə ərzində 12% sıçrayıb, EUR debitor borcları isə 60 gün müddətdə qalıb.',
      },
      {
        en: '3-Year Objective (12 Quarters): Protect cash solvency, navigate EU carbon rules & rate hikes, and deliver institutional value.',
        tr: '3 Yıllık Hedef (12 Çeyrek): Ödeme gücünü korumak, AB karbon kuralları ile faiz şoklarını aşmak ve kurumsal değer yaratmak.',
        az: '3 İllik Hədəf (12 Rüb): Ödəmə qabiliyyətini qorumaq, faiz şoklarını və ixrac qaydalarını aşaraq dəyər yaratmaq.',
      },
    ],
  },
  'central-bank-mpc': {
    story: {
      en: 'Heavy oak doors close behind you inside the Monetary Policy Committee chamber. Outside, annual inflation has surged to 48%, households are fleeing into foreign currency, and net FX reserves sit dangerously low. Every rate hike you cast will echo across bond desks, factories, and millions of kitchen tables.',
      tr: 'Para Politikası Kurulu salonunun ağır meşe kapıları arkanızdan kapanıyor. Dışarıda yıllık enflasyon %48’e tırmanmış, hanehalkı dövize yönelmiş ve net rezervler kritik eşiğe gerilemiş durumda. Vereceğiniz her faiz kararı tahvil piyasalarından fabrikalara kadar tüm ekonomide yankılanacak.',
      az: 'Pul Siyasəti Komitəsi zalının qapıları arxanızca bağlanır. Xaricdə illik inflyasiya 48%-ə çatıb, əhali xarici valyutaya üz tutur və xalis valyuta ehtiyatları təhlükəli həddədir. Verəcəyiniz hər faiz qərarı bütün iqtisadiyyatı yönləndirəcək.',
    },
    startingSituation: [
      {
        en: 'Macro Backdrop: 48% YoY inflation vs. 35% policy rate (-13% real rate), weak FX reserves (40), and fragile credibility (45).',
        tr: 'Makro Tablo: %48 enflasyona karşı %35 politika faizi (-%13 reel faiz), zayıf döviz rezervi (40) ve kırılgan güven (45).',
        az: 'Makro Mənzərə: 48% inflyasiyaya qarşı 35% uçot dərəcəsi (-13% real faiz), zəif ehtiyat (40) və həssas etimad (45).',
      },
      {
        en: 'Policy Conflict: Breaking entrenched inflation inertia requires painful tightening without pushing unemployment into stagflation.',
        tr: 'Politika Çatışması: Yapışkan enflasyonu kırmak sert sıkılaşma gerektirir; ancak aşırı sıkılaşma stagflasyon ve işsizliği tetikler.',
        az: 'Siyasət Seçimi: İnflyasiya ətalətini qırmaq sərt tədbirlər tələb edir, lakin həddən artıq sıxılma işsizlik və staqflyasiya yaradır.',
      },
      {
        en: '3-Year Objective (12 Quarters): Rebuild reserves, anchor expectations, defend central bank independence, and guide a soft landing.',
        tr: '3 Yıllık Hedef (12 Çeyrek): Rezervleri onarmak, beklentileri çıpalamak, bağımsızlığı savunmak ve yumuşak inişi başarmak.',
        az: '3 İllik Hədəf (12 Rüb): Ehtiyatları bərpa etmək, gözləntiləri lövbərləmək və yumşaq enişə nail olmaq.',
      },
    ],
  },
  'medieval-duchy': {
    story: {
      en: 'Torches hiss against damp stone walls in the Duchy of Valenwood’s treasury vault. Two seasons of border skirmishes and a bitter harvest have drained the royal coffers to near-empty, predatory merchant guilds clamor for monopolies, and unpaid northern mercenaries rattle their spears at the gate.',
      tr: 'Valenwood Dükalığı’nın nemli taş hazine mahzeninde meşaleler cızırdıyor. İki mevsim süren sınır çatışmaları ve kötü hasat kraliyet kasasını boşalttı; açgözlü loncalar tekel fermanı istiyor, maaşını alamayan kuzey paralı askerleri ise kapıda kılıçlarını vuruyor.',
      az: 'Valenvud Hersoqluğunun daş xəzinəsində məşəllər yanır. Sərhəd savaşları və qıt məhsul kral kassasını boşaldıb; gildiyalar inhisar tələb edir, ödənişsiz muzdlular isə şimal qapısında ultimatum verir.',
    },
    startingSituation: [
      {
        en: 'Royal Ledger: Depleted gold coffers (35), 88% silver coin purity (45), tense guild/noble loyalty (40), and high revolt risk (50).',
        tr: 'Kraliyet Defteri: Zayıf altın hazinesi (35), %88 gümüş sikke ayarı (45), kırılgan lord/lonca sadakati (40) ve yüksek isyan riski (50).',
        az: 'Kral Dəftəri: Boşalan qızıl xəzinəsi (35), 88% sikkə əyarı (45), həssas sədaqət (40) və yüksək üsyan riski (50).',
      },
      {
        en: 'Economic Trap: Debasing silver coins or imposing bread price caps brings quick relief—but unleashes Gresham’s Law and black markets.',
        tr: 'İktisadi Tuzak: Sikke tağşişi veya ekmek narhı kısa vadede rahatlatır ama Gresham Yasasını ve karaborsayı tetikler.',
        az: 'İqtisadi Tələ: Sikkə tağşişi və ya çörəyə qiymət tavanı tez rahatlıq gətirsə də, Qreşam qanununu və qara bazarı doğurur.',
      },
      {
        en: '3-Year Objective (12 Quarters): Fund the realm’s defense, preserve sound coinage, avoid palace coups, and modernize the treasury.',
        tr: '3 Yıllık Hedef (12 Çeyrek): Sınırları finanse etmek, sağlam sikkeyi korumak, isyanı önlemek ve hazineyi kurumsallaştırmak.',
        az: '3 İllik Hədəf (12 Rüb): Müdafiəni maliyyələşdirmək, sağlam pulu qorumaq, üsyanı önləmək və xəzinəni modernləşdirmək.',
      },
    ],
  },
  'turkish-sme': {
    story: {
      en: 'The rich aroma of freshly roasted coffee fills your İzmir Kemeraltı workshop as morning delivery vans idle outside. Customer queues are longer than ever, yet your CPA warns that 54% commercial loan rates, surging supplier replacement costs, and steep bank POS fees are quietly eating your real capital.',
      tr: 'Taze kavrulmuş kahve kokusu İzmir Kemeraltı’ndaki atölyenizi sararken dağıtım araçları kapıda bekliyor. Müşteri kuyrukları hiç olmadığı kadar uzun; ancak mali müşaviriniz %54 kredi faizi, sıçrayan yerine koyma maliyetleri ve banka POS komisyonlarının gerçek sermayenizi gizlice erittiğini söylüyor.',
      az: 'Təzə qovrulmuş qəhvə ətri emalatxananızı bürüyüb və müştəri növbələri uzanır. Lakin baş mühasibiniz 54% kredit faizi, yüksələn təchizat xərcləri və bank POS komissiyalarının real kapitalınızı gizlicə əritdiyini xəbərdar edir.',
    },
    startingSituation: [
      {
        en: 'Shop Standing: Modest cash register (45), 45 net margin, strong neighborhood reputation (55), and 40 debt/tax burden risk.',
        tr: 'İşletme Durumu: Sınırlı kasa nakdi (45), 45 net marj, güçlü çarşı itibarı (55) ve 40 borç/vergi riski.',
        az: 'Biznes Vəziyyəti: Məhdud kassa (45), 45 xalis marja, güclü bazar etibarı (55) və 40 borc/vergi riski.',
      },
      {
        en: 'Hidden Danger: Selling below future replacement cost or letting Bazaar Reputation fall to "Strained" risks a sudden 25%/Q shutdown.',
        tr: 'Gizli Tehlike: Yerine koyma maliyetinin altında satış yapmak veya Çarşı İtibarını zedelemek çeyreklik %25 ani kapanma riski doğurur.',
        az: 'Gizli Təhlükə: Əvəzetmə dəyərindən ucuz satmaq və ya bazar etibarını itirmək rüblük 25% qəfil bağlanma riski yaradır.',
      },
      {
        en: '3-Year Objective (12 Quarters): Master inflation pricing, survive bounced-check chains, tap micro-exports, and scale into a regional brand.',
        tr: '3 Yıllık Hedef (12 Çeyrek): Enflasyon fiyatlamasını yönetmek, çek krizini aşmak, mikro ihracat açmak ve bölgesel marka olmak.',
        az: '3 İllik Hədəf (12 Rüb): İnflyasiya qiymətləndirməsini idarə etmək, çek böhranını aşmaq və regional brendə çevrilmək.',
      },
    ],
  },
  'depression-1929-usa': {
    story: {
      en: 'October 29, 1929: Ticker tape spills ankle-deep across Wall Street as 16 million shares dump in a single frantic session. From the Federal Reserve Bank of New York to the White House, policymakers argue whether to liquidate speculators under the Gold Standard or unleash unprecedented monetary and fiscal intervention.',
      tr: '29 Ekim 1929: Wall Street salonlarında borsa şeritleri bileklere kadar birikirken tek seansta 16 milyon hisse panikle el değiştiriyor. New York Fed’den Beyaz Saray’a kadar karar alıcılar Altın Standardı kemer sıkması ile genişletici müdahale arasında bölünmüş durumda.',
      az: '29 oktyabr 1929: Wall Street-də 16 milyon səhm bir seansda panika ilə satılır. Federal Ehtiyat Sistemi və Ağ Ev rəhbərliyi Qızıl Standart sərtliyi ilə dövlət müdaxiləsi arasında kəskin seçim qarşısındadır.',
    },
    startingSituation: [
      {
        en: 'Opening Shock: DJIA plunges 12.8%, call-money markets freeze, Banking Liquidity sits at 45, and Unrest Risk climbs to 45.',
        tr: 'Açılış Şoku: Dow Jones %12,8 çakıldı, gecelik kredi masaları dondu; Bankacılık Likiditesi 45, İşsizlik Riski 45 seviyesinde.',
        az: 'Açılış Şoku: Dow Jones 12.8% çöküb, kredit masaları donub; Bank Likvidliyi 45, İşsizlik Riski 45 səviyyəsindədir.',
      },
      {
        en: 'Core Dilemma: Defend the Gold Standard peg and balanced budgets—or break orthodoxy to halt banking panics and deflation.',
        tr: 'Temel İkilem: Altın Standardı ve denk bütçeyi savunmak mı, yoksa banka paniklerini ve deflasyonu durdurmak için ortodoksiyi kırmak mı?',
        az: 'Əsas Seçim: Qızıl Standartı və büdcə sərtliyini qorumaq, yoxsa bank panikasını və deflyasiyanı dayandırmaq üçün yeni kurs seçmək?',
      },
      {
        en: 'Campaign Horizon (1929 Q4 – 1932 Q3): Navigate Smoot-Hawley, bank runs, and New Deal foundations across 12 historical quarters.',
        tr: 'Kampanya Ufku (1929 Q4 – 1932 Q3): 12 tarihsel çeyrek boyunca Smoot-Hawley, banka hücumları ve New Deal temellerini yönetin.',
        az: 'Kampaniya (1929 Q4 – 1932 Q3): 12 tarixi rüb boyunca bank böhranlarını, tarif müharibəsini və Yeni Kurs addımlarını idarə edin.',
      },
    ],
  },
  'depression-1929-turkey': {
    story: {
      en: 'Autumn 1929 in Ankara: Just as the young Republic finally gains Lausanne tariff autonomy, global crop prices collapse and the very first Ottoman Public Debt installment falls due. Without a central bank yet, every silver lira and tobacco crate determines whether national sovereignty survives the world crisis.',
      tr: '1929 sonbaharında Ankara: Genç Cumhuriyet Lozan gümrük özerkliğini tam kazanmışken dünya tarım fiyatları çöküyor ve ilk Osmanlı Borcu taksiti kapıya dayanıyor. Henüz bir Merkez Bankası bile yokken her kuruş döviz ve her tütün balyası ekonomik bağımsızlığın kaderini belirliyor.',
      az: '1929-cu ilin payızı, Ankara: Gənc Cümhuriyyət gömrük muxtariyyətini yenicə qazandığı anda dünya aqrar qiymətləri çökür və Osmanlı borclarının ilk ödənişi çatır. Mərkəzi Bank hələ qurulmadığı üçün hər valyuta vahidi həyati önəm daşıyır.',
    },
    startingSituation: [
      {
        en: 'Young Republic Ledger: Tight Gold & FX Reserves (40), 45 output, high civic trust (55), and 45 external debt & rural poverty risk.',
        tr: 'Cumhuriyet Bilançosu: Sınırlı Altın & Döviz Rezervi (40), 45 üretim, yüksek ulusal güven (55) ve 45 dış borç/kırsal risk.',
        az: 'Cümhuriyyət Balansı: Məhdud Qızıl & Valyuta Ehtiyatı (40), 45 istehsal, yüksək milli etimad (55) və 45 borc/yoxsulluq riski.',
      },
      {
        en: 'Historic Milestones: Enact capital controls (TPKK), charter TCMB in 1930, renegotiate Ottoman debt, and shelter Anatolian farmers.',
        tr: 'Tarihi Dönemeçler: 1567 sayılı TPKK ile Lirayı savunmak, 1930’da TCMB’yi kurmak, Osmanlı borçlarını ertelemek ve çiftçiyi korumak.',
        az: 'Tarixi Addımlar: Kapital nəzarəti tətbiq etmək, 1930-da TCMB-ni qurmaq, borcları təxirə salmaq və kəndliləri qorumaq.',
      },
      {
        en: 'Campaign Horizon (1929 Q4 – 1932 Q3): Transition from fragile agrarian exporter toward Statism (Devletçilik) & domestic industry.',
        tr: 'Kampanya Ufku (1929 Q4 – 1932 Q3): Kırılgan tarım ihracatçılığından Devletçilik ve yerli sanayileşmeye geçişi yönetin.',
        az: 'Kampaniya (1929 Q4 – 1932 Q3): Həssas aqrar ixracatçıdan Dövlətçilik və yerli sənayeləşməyə keçidi idarə edin.',
      },
    ],
  },
  'depression-1929-germany': {
    story: {
      en: 'Berlin, late 1929: Wall Street banks abruptly recall short-term Dawes & Young loans that kept German factories running, while Versailles war reparations still drain Reichsbank gold. Street marches grow louder every week—one fiscal misstep could shatter Weimar democracy forever.',
      tr: '1929 sonu, Berlin: Wall Street bankaları Alman fabrikalarını ayakta tutan kısa vadeli kredileri aniden geri çağırıyor; üstelik Versay savaş tazminatları Reichsbank altınını tüketmeye devam ediyor. Sokaklarda radikal yürüyüşler büyürken tek bir hata Weimar demokrasisini yıkabilir.',
      az: '1929-cu ilin sonu, Berlin: Wall Street bankları alman sənayesini ayaqda saxlayan qısamüddətli kreditləri qəfil geri çəkir, Versal təzminatları isə Reyxsbank qızılını əridir. Küçələrdə ekstremist hərəkatlar güclənir—bir səhv Veymar demokratiyasını çökdürə bilər.',
    },
    startingSituation: [
      {
        en: 'Fragile Republic: Reichsbank Reserves at 40, Employment 45, Democratic Legitimacy 45, and Political Extremism Risk already at 50.',
        tr: 'Kırılgan Cumhuriyet: Reichsbank Rezervi 40, İstihdam 45, Demokratik Meşruiyet 45 ve Radikalizm Riski şimdiden 50.',
        az: 'Həssas Respublika: Reyxsbank Ehtiyatı 40, Məşğulluq 45, Demokratik Legitimlik 45 və Ekstremizm Riski artıq 50.',
      },
      {
        en: '25%/Quarter Regime Collapse Danger: If Extremism Risk exceeds 70 or Democratic Legitimacy falls below 30, a coup can strike between quarters!',
        tr: 'Çeyreklik %25 Rejim Çöküşü Tehlikesi: Radikalizm 70’i aşar veya Meşruiyet 30’un altına inerse çeyrekler arası darbe tetiklenebilir!',
        az: 'Rüblük 25% Rejim Çöküşü Təhlükəsi: Ekstremizm 70-i keçərsə və ya Legitimlik 30-dan düşərsə, dövlət çevrilişi baş verə bilər!',
      },
      {
        en: 'Campaign Horizon (1929 Q4 – 1932 Q3): Survive the Sudden Stop, Danatbank panic, and austerity deadlock to save the Republic.',
        tr: 'Kampanya Ufku (1929 Q4 – 1932 Q3): Ani sermaye duruşunu, Danatbank krizini ve kemer sıkma kilitlenmesini aşarak Cumhuriyeti kurtarın.',
        az: 'Kampaniya (1929 Q4 – 1932 Q3): Qəfil kapital dayanmasını və bank böhranını aşaraq Respublikanı qoruyun.',
      },
    ],
  },
  'depression-1929-ussr': {
    story: {
      en: 'Moscow, autumn 1929: Insulated from Wall Street’s stock ticker, Gosplan planners stare at an extraordinary paradox—Western machinery is dirt cheap and unemployed American engineers are eager for work, yet paying for blast furnaces requires squeezing grain exports from restive peasant villages.',
      tr: '1929 sonbaharı, Moskova: Wall Street borsasından yalıtılmış Gosplan masalarında çarpıcı bir paradoks var—Batı makineleri kelepir ve işsiz Amerikalı mühendisler göreve hazır; ancak yüksek fırınların döviz faturasını ödemek köylerden ağır tahıl ihracatı gerektiriyor.',
      az: '1929-cu ilin payızı, Moskva: Wall Street çöküşündən kənarda qalan Qosplan unikal paradoksla üzləşir—Qərb avadanlıqları çox ucuzdur, lakin polad zavodlarının valyuta hesabını ödəmək kəndlərdən ağır taxıl çıxarışını tələb edir.',
    },
    startingSituation: [
      {
        en: 'Gosplan Ledger: Heavy Industrial Output at 45, Foreign Machinery & Gold 45, Party Loyalty 50, and Famine & Revolt Risk at 45.',
        tr: 'Gosplan Defteri: Ağır Sanayi Çıktısı 45, Makine & Altın 45, Parti Sadakati 50 ve Kıtlık/İsyan Riski 45.',
        az: 'Qosplan Balansı: Ağır Sənaye 45, Avadanlıq & Qızıl 45, Partiya Sədaqəti 50 və Aclıq/Üsyan Riski 45.',
      },
      {
        en: '25%/Quarter Purge & Famine Collapse Danger: If Famine Risk exceeds 70 or Party Loyalty falls below 30, systemic breakdown can end your tenure!',
        tr: 'Çeyreklik %25 Kıtlık & Tasfiye Tehlikesi: Kıtlık Riski 70’i aşar veya Parti Sadakati 30’un altına inerse göreviniz aniden sonlanabilir!',
        az: 'Rüblük 25% Aclıq & Təmizləmə Təhlükəsi: Aclıq Riski 70-i keçərsə və ya Sədaqət 30-dan düşərsə, fəlakət baş verə bilər!',
      },
      {
        en: 'Campaign Horizon (1929 Q4 – 1932 Q3): Execute the First Five-Year Plan, manage Magnitogorsk bottlenecks, and avert rural catastrophe.',
        tr: 'Kampanya Ufku (1929 Q4 – 1932 Q3): Birinci Beş Yıllık Planı yürütün, Magnitogorsk darboğazlarını aşın ve kırsal felaketi önleyin.',
        az: 'Kampaniya (1929 Q4 – 1932 Q3): Birinci Beşillik Planı icra edin, darlıqları həll edin və kənd fəlakətinin qarşısını alın.',
      },
    ],
  },
};

export function getScenarioBriefing(scenario: Scenario): ScenarioBriefing {
  if (scenario.briefing) return scenario.briefing;
  const preset = BRIEFINGS_BY_ID[scenario.id];
  if (preset) return preset;
  return {
    story: scenario.subtitle,
    startingSituation: [scenario.companyContext],
  };
}
