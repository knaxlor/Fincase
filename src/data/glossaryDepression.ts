import type { GlossaryTerm } from '../types/simulator';

export const DEPRESSION_GLOSSARY_TERMS: Record<string, GlossaryTerm> = {
  'liquidity-trap': {
    id: 'liquidity-trap',
    termEn: 'Liquidity Trap',
    termTr: 'Likidite Tuzağı',
    termAz: 'Likvidlik Tələsi',
    category: 'Macroeconomics',
    definitionEn:
      'A macroeconomic condition where interest rates are near zero yet banks and households hoard cash out of fear, rendering standard monetary policy ineffective.',
    definitionTr:
      'Faiz oranları sıfıra yaklaşsa bile banka ve hanehalklarının korkuyla nakit istiflediği ve standart para politikasının etkisiz kaldığı makro durumdur.',
    definitionAz:
      'Faiz dərəcələri sıfıra yaxın olsa da, bankların və əhalinin qorxudan nağd pul saxlaması nəticəsində standart pul siyasətinin təsirsiz qalmasıdır.',
    businessMeaning: {
      en: 'During the 1930s slump, Keynes argued that when private demand freezes inside a liquidity trap, direct fiscal stimulus must restart spending.',
      tr: '1930’lar buhranında Keynes, özel talep likidite tuzağında donduğunda harcamaları doğrudan mali teşvikin canlandırması gerektiğini savundu.',
      az: '1930-cu illər böhranında Keyns özəl tələb likvidlik tələsində donduqda birbaşa fiskal stimulun vacibliyini əsaslandırdı.',
    },
  },
  'bank-run': {
    id: 'bank-run',
    termEn: 'Bank Run',
    termTr: 'Banka Paniği (Mevduat Hücumu)',
    termAz: 'Bank Panikası (Əmanət Qaçışı)',
    category: 'Risk & Credit',
    definitionEn:
      'A sudden rush of depositors demanding to withdraw all their cash simultaneously because they fear a bank will become insolvent—turning even solvent banks illiquid.',
    definitionTr:
      'İflas korkusuyla mudilerin aynı anda tüm paralarını çekmek için şubelere hücum etmesi ve sağlam bankaları bile likidite çöküşüne sürüklemesidir.',
    definitionAz:
      'Müflislik qorxusu ilə əmanətçilərin eyni anda bütün pullarını çıxarmağa axışması və hətta sağlam bankların belə likvidlik böhranına düşməsidir.',
    businessMeaning: {
      en: 'Between 1930 and 1933, over 9,000 US banks failed in cascading runs, destroying a third of the nation’s money supply.',
      tr: '1930–1933 arasında ABD’de 9.000’den fazla banka mevduat hücumlarıyla battı ve ülkenin para arzının üçte biri yok oldu.',
      az: '1930–1933-cü illərdə ABŞ-da 9.000-dən çox bank əmanət panikası ilə bağlandı və pul təklifinin üçdə biri silindi.',
    },
  },
  'deposit-insurance': {
    id: 'deposit-insurance',
    termEn: 'Deposit Insurance (FDIC)',
    termTr: 'Mevduat Sigortası (TMSF / FDIC)',
    termAz: 'Əmanətlərin Sığortalanması',
    category: 'Risk & Credit',
    definitionEn:
      'A government-backed guarantee protecting retail bank depositors up to a statutory limit even if their commercial bank fails.',
    definitionTr:
      'Ticari bir banka iflas etse bile küçük tasarruf sahiplerinin mevduatını belirli bir limite kadar güvence altına alan kamu garantisidir.',
    definitionAz:
      'Kommersiya bankı müflis olduqda belə əhalinin əmanətlərini müəyyən həddə qədər qoruyan dövlət zəmanətidir.',
    businessMeaning: {
      en: 'Introduced by the 1933 Glass-Steagall Act (FDIC), deposit insurance eliminated the rational incentive to join panic queues overnight.',
      tr: '1933’te ABD’de FDIC ile kurulan mevduat sigortası, panik kuyruklarına girme güdüsünü bir gecede ortadan kaldırdı.',
      az: '1933-cü ildə FDIC ilə yaradılan əmanət sığortası bank önündəki panika növbələrini bir gecədə dayandırdı.',
    },
  },
  protectionism: {
    id: 'protectionism',
    termEn: 'Protectionism (Smoot-Hawley)',
    termTr: 'Korumacılık (Smoot-Hawley Tarifesi)',
    termAz: 'Protektsionizm (Smut-Houli Tarifi)',
    category: 'Macroeconomics',
    definitionEn:
      'Raising steep import tariffs and quotas to shield domestic producers—infamously exemplified by the 1930 US Smoot-Hawley Tariff Act covering 20,000 goods.',
    definitionTr:
      'Yerli üreticileri korumak için ithalata yüksek gümrük duvarları örme politikasıdır; 1930 ABD Smoot-Hawley Yasası küresel ticareti üçte iki daraltmıştır.',
    definitionAz:
      'Yerli istehsalçıları qorumaq üçün idxala yüksək rüsumlar qoymaqdır; 1930-cu il Smut-Houli qanunu dünya ticarətini kəskin çökdürdü.',
    businessMeaning: {
      en: 'Triggered global retaliatory tariff walls in 1930–32, collapsing world trade by 66% and worsening unemployment in exporting nations.',
      tr: '1930–32’de küresel misilleme duvarlarını tetikleyerek dünya ticaretini %66 çökertti ve ihracatçı ülkelerde işsizliği derinleştirdi.',
      az: '1930–32-də qlobal cavab rüsumlarını alovlandırdı, dünya ticarətini 66% azaltdı və böhranı dərinləşdirdi.',
    },
  },
  'gold-standard': {
    id: 'gold-standard',
    termEn: 'Gold Standard',
    termTr: 'Altın Standardı',
    termAz: 'Qızıl Standart',
    category: 'Macroeconomics',
    definitionEn:
      'An international monetary regime tying paper currencies to a fixed weight of gold, constraining central banks from expanding money supply during recessions.',
    definitionTr:
      'Kâğıt paraların sabit bir altın ağırlığına bağlandığı ve kriz dönemlerinde merkez bankalarının para arzını genişletmesini engelleyen parasal sistemdir.',
    definitionAz:
      'Kağız pulların sabit qızıl çəkisinə bağlandığı və böhranlarda mərkəzi bankların pul təklifini genişləndirməsini məhdudlaşdıran sistemdir.',
    businessMeaning: {
      en: 'Economic historians (Eichengreen, Bernanke) proved that nations leaving the Gold Standard earliest (UK 1931, US 1933) recovered years faster than those clinging to gold.',
      tr: 'İktisat tarihçileri Altın Standardından erken çıkan ülkelerin (İngiltere 1931, ABD 1933) altına bağlı kalanlardan yıllar önce toparlandığını göstermiştir.',
      az: 'İqtisad tarixçiləri Qızıl Standartdan tez çıxan ölkələrin (Böyük Britaniya 1931, ABŞ 1933) illər əvvəl bərpa olunduğunu sübut ediblər.',
    },
  },
  'deflationary-spiral': {
    id: 'deflationary-spiral',
    termEn: 'Deflationary Spiral (Debt-Deflation)',
    termTr: 'Deflasyon Sarmalı (Borç Deflasyonu)',
    termAz: 'Deflyasiya Spiralı (Borc Deflyasiyası)',
    category: 'Macroeconomics',
    definitionEn:
      'Irving Fisher’s vicious cycle where falling prices increase the real burden of fixed nominal debts, forcing fire-sales, layoffs, and even deeper price drops.',
    definitionTr:
      'Irving Fisher’ın tanımladığı, düşen fiyatların sabit borçların reel yükünü ağırlaştırarak zorunlu satış, işten çıkarma ve daha derin fiyat düşüşü yarattığı kısır döngüdür.',
    definitionAz:
      'Düşən qiymətlərin sabit borcların real yükünü ağırlaşdıraraq məcburi satışlara, ixtisarlara və daha dərin qiymət enişinə yol açmasıdır.',
    businessMeaning: {
      en: 'Explains why 25% deflation between 1929 and 1933 ruined solvent farmers and factories whose debts stayed fixed while crop prices collapsed.',
      tr: '1929–33 arasında %25 deflasyonun, borçları sabit kalırken ürün fiyatları çöken çiftçi ve fabrikaları nasıl batırdığını açıklar.',
      az: '1929–33 arasında 25%-lik deflyasiyanın sabit borclu fermer və fabrikləri necə müflis etdiyini izah edir.',
    },
  },
  'keynesian-stimulus': {
    id: 'keynesian-stimulus',
    termEn: 'Keynesian Fiscal Stimulus',
    termTr: 'Keynesyen Mali Teşvik',
    termAz: 'Keynsçi Fiskal Stimul',
    category: 'Macroeconomics',
    definitionEn:
      'Counter-cyclical deficit spending by government on public infrastructure, relief, and jobs to replace collapsed private investment during a severe depression.',
    definitionTr:
      'Derin buhranda çöken özel yatırım ve tüketimin yerini doldurmak için devletin altyapı ve istihdama yönelik döngü karşıtı bütçe harcaması yapmasıdır.',
    definitionAz:
      'Dərin böhranda çökmüş özəl tələbi əvəz etmək üçün dövlətin infrastruktur və iş yerlərinə yönəlik tsikl-əleyhinə büdcə xərcləridir.',
    businessMeaning: {
      en: 'Put millions back to work under New Deal public works (PWA/WPA/TVA), halting the downward spiral in aggregate demand.',
      tr: 'New Deal kapsamındaki kamu yatırımlarıyla milyonları yeniden istihdama katarak toplam talepteki serbest düşüşü durdurdu.',
      az: 'Yeni Kurs ictimai işləri ilə milyonlarla insanı işə qaytararaq məcmu tələbdəki enişi dayandırdı.',
    },
  },
  'fiscal-multiplier': {
    id: 'fiscal-multiplier',
    termEn: 'Fiscal Multiplier',
    termTr: 'Mali Çarpan (Harcama Çarpanı)',
    termAz: 'Fiskal Multiplikator',
    category: 'Macroeconomics',
    definitionEn:
      'The ratio of total GDP expansion generated by each additional dollar or lira of public spending as wages circulate repeatedly through local shops and factories.',
    definitionTr:
      'Her 1 birim kamu harcamasının maaşlar ve tüketim üzerinden ekonomide zincirleme dönerek yarattığı toplam GSYH artış oranıdır.',
    definitionAz:
      'Hər 1 vahid dövlət xərcinin əməkhaqqı və istehlak yolu ilə dövr edərək yaratdığı ümumi ÜDM artım əmsalıdır.',
    businessMeaning: {
      en: 'Highest during deep depressions with idle factories and zero-bound interest rates, where public spending crowds in rather than crowds out private activity.',
      tr: 'Atıl kapasitenin yüksek ve faizlerin dipte olduğu derin buhranlarda mali çarpan en yüksek değerine (1,5x+) ulaşır.',
      az: 'Boş istehsal güclərinin yüksək olduğu dərin böhranlarda fiskal multiplikator ən yüksək təsirə (1.5x+) malik olur.',
    },
  },
  'tariff-autonomy': {
    id: 'tariff-autonomy',
    termEn: 'Tariff Autonomy (1929 Lausanne Expiry)',
    termTr: 'Gümrük Özerkliği (1929 Lozan Sonrası)',
    termAz: 'Gömrük Müstəqilliyi',
    category: 'Macroeconomics',
    definitionEn:
      'A sovereign nation’s independent right to set its own customs tariff schedule—regained by the Republic of Türkiye in October 1929 after Lausanne treaty limits expired.',
    definitionTr:
      'Bir devletin kendi gümrük tarifelerini bağımsız belirleme yetkisidir; Türkiye Cumhuriyeti bu yetkiyi Lozan kısıtlarının bitimiyle Ekim 1929’da geri kazanmıştır.',
    definitionAz:
      'Dövlətin öz gömrük tariflərini müstəqil müəyyən etmək hüququdur; Türkiyə Cümhuriyyəti bunu 1929-cu ilin oktyabrında bərpa etmişdir.',
    businessMeaning: {
      en: 'Merchants rushed to stockpile foreign goods before October 1929, causing a brief trade-deficit shock before Ankara could shield fledgling domestic workshops.',
      tr: 'Tüccarların Ekim 1929 öncesi yoğun stok ithalatı yapması geçici bir dış ticaret açığı şoku yaratsa da yerli sanayiyi korumanın kapısını açtı.',
      az: 'Oktyabr 1929 öncəsi sürətli idxal axını qısamüddətli ticarət kəsiri yaratsa da, sonradan yerli sənayeni qorumağa imkan verdi.',
    },
  },
  'debt-moratorium': {
    id: 'debt-moratorium',
    termEn: 'Debt Moratorium',
    termTr: 'Borç Moratoryumu (Ödeme Ertelemesi)',
    termAz: 'Borc Moratoriumu',
    category: 'Risk & Credit',
    definitionEn:
      'A temporary negotiated suspension or deferral of sovereign external debt service during an acute macroeconomic or balance-of-payments emergency.',
    definitionTr:
      'Ağır ödemeler dengesi veya küresel kriz sırasında dış borç ödemelerinin alacaklılarla müzakere edilerek geçici olarak ertelenmesidir.',
    definitionAz:
      'Ağır tədiyyə balansı və ya qlobal böhran zamanı xarici borc ödənişlərinin kreditorlarla razılaşdırılaraq müvəqqəti dayandırılmasıdır.',
    businessMeaning: {
      en: 'Both Ankara (on Ottoman Public Debt in 1930–33) and Berlin (under the 1931 Hoover Moratorium) used negotiated moratoria to prevent FX reserve exhaustion.',
      tr: 'Hem Ankara (1930–33 Osmanlı Borçları) hem Berlin (1931 Hoover Moratoryumu) rezerv tükenmesini önlemek için müzakereli erteleme kullandı.',
      az: 'Həm Ankara (Osmanlı borcları), həm Berlin (Huver moratoriumu) valyuta ehtiyatlarının tükənməsini önləmək üçün danışıqlı möhlətdən yararlandı.',
    },
  },
  'sovereign-solvency': {
    id: 'sovereign-solvency',
    termEn: 'Sovereign Solvency',
    termTr: 'Devlet Ödeme Gücü (Mali Bağımsızlık)',
    termAz: 'Suveren Ödəmə Qabiliyyəti',
    category: 'Risk & Credit',
    definitionEn:
      'A state’s long-term capacity to meet external and domestic fiscal commitments without forfeiting customs control or institutional sovereignty.',
    definitionTr:
      'Bir devletin gümrük veya kurumsal egemenliğinden ödün vermeden iç ve dış mali yükümlülüklerini sürdürülebilir biçimde karşılayabilmesidir.',
    definitionAz:
      'Dövlətin gömrük və institusional suverenliyindən güzəştə getmədən daxili və xarici maliyyə öhdəliklərini qarşılamaq gücüdür.',
    businessMeaning: {
      en: 'Having witnessed the Ottoman Public Debt Administration (Düyun-u Umumiye), Republican policymakers treated sovereign solvency as a pillar of national independence.',
      tr: 'Düyun-u Umumiye deneyimini yaşayan Cumhuriyet kadroları, devlet ödeme gücünü ulusal bağımsızlığın temel şartı olarak gördü.',
      az: 'Tarixi borc asılılığından dərs çıxaran Cümhuriyyət rəhbərliyi maliyyə müstəqilliyini milli suverenliyin əsas dayağı saydı.',
    },
  },
  'capital-controls': {
    id: 'capital-controls',
    termEn: 'Capital Controls',
    termTr: 'Sermaye Kontrolleri (TPKK)',
    termAz: 'Kapital Nəzarəti',
    category: 'FX & Treasury',
    definitionEn:
      'Legal regulations restricting cross-border foreign-exchange outflows, gold exports, and speculative currency trading to defend domestic reserves.',
    definitionTr:
      'Döviz rezervlerini korumak amacıyla yurt dışına sermaye çıkışını, altın transferini ve spekülatif döviz işlemlerini sınırlayan yasal düzenlemelerdir.',
    definitionAz:
      'Valyuta ehtiyatlarını qorumaq üçün xaricə kapital axınını, qızıl çıxarışını və spekulyativ valyuta əməliyyatlarını məhdudlaşdıran qaydalardır.',
    businessMeaning: {
      en: 'Türkiye’s Law No. 1567 (Türk Parasının Kıymetini Koruma Kanunu, 1930) and Germany’s 1931 Reichsmark controls stopped speculative capital flight during the global panic.',
      tr: 'Türkiye’nin 1930 tarihli 1567 sayılı TPKK yasası ve Almanya’nın 1931 kontrolleri küresel panikte spekülatif sermaye kaçışını durdurdu.',
      az: 'Türkiyənin 1930-cu il valyuta qoruma qanunu və Almaniyanın 1931-ci il nəzarəti qlobal panikada kapital qaçışını dayandırdı.',
    },
  },
  'exchange-rate-peg': {
    id: 'exchange-rate-peg',
    termEn: 'Exchange Rate Peg',
    termTr: 'Sabit Kur Çıpası',
    termAz: 'Sabit Məzənnə Çıpası',
    category: 'FX & Treasury',
    definitionEn:
      'A currency regime fixing the domestic currency’s value against gold or a foreign anchor currency (such as GBP or FRF in the 1930s) to stabilize import prices.',
    definitionTr:
      'Ulusal paranın değerini altına veya istikrarlı bir yabancı paraya sabitleyerek kur oynaklığını ve ithal enflasyonu sınırlayan rejimdir.',
    definitionAz:
      'Milli valyutanın dəyərini qızıla və ya sabit xarici valyutaya bağlayaraq məzənnə dalğalanmasını məhdudlaşdıran rejimdir.',
    businessMeaning: {
      en: 'Anchors confidence and lowers import bills, but requires sufficient gold/FX reserves or capital controls to survive export slumps.',
      tr: 'Güveni çıpalar ancak ihracat çöktüğünde sabit kuru savunmak için güçlü döviz rezervi veya sermaye kontrolü gerekir.',
      az: 'Etimadı gücləndirir, lakin ixrac azaldıqda məzənnəni saxlamaq üçün güclü ehtiyat və ya kapital nəzarəti tələb olunur.',
    },
  },
  'central-bank-charter': {
    id: 'central-bank-charter',
    termEn: 'Central Bank Charter (TCMB 1930)',
    termTr: 'Merkez Bankası Kuruluş Yasası (TCMB 1930)',
    termAz: 'Mərkəzi Bank Nizamnaməsi (TCMB 1930)',
    category: 'Macroeconomics',
    definitionEn:
      'Founding a national bank of issue (Law No. 1715 establishing TCMB in June 1930) to take over banknote emission and monetary management from foreign concession banks.',
    definitionTr:
      'Para basma ve para politikası yetkisini yabancı imtiyazlı bankalardan (Osmanlı Bankası) alıp ulusal bir kuruma devreden 1715 sayılı TCMB kuruluş yasasıdır.',
    definitionAz:
      'Pul emissiyası və pul siyasəti səlahiyyətini xarici banklardan alıb milli quruma verən 1930-cu il Mərkəzi Bank qanunudur.',
    businessMeaning: {
      en: 'Enabled Ankara to manage domestic liquidity, discount rates, and clearing reserves independently for the first time.',
      tr: 'Ankara’nın ilk kez yerli likiditeyi, reeskont faizlerini ve döviz rezervlerini bağımsız biçimde yönetebilmesini sağladı.',
      az: 'Ankaraya ilk dəfə daxili likvidliyi, uçot dərəcələrini və valyuta ehtiyatlarını müstəqil idarə etmək imkanı verdi.',
    },
  },
  'monetary-sovereignty': {
    id: 'monetary-sovereignty',
    termEn: 'Monetary Sovereignty',
    termTr: 'Parasal Egemenlik',
    termAz: 'Pul Suverenliyi',
    category: 'Macroeconomics',
    definitionEn:
      'A state’s exclusive institutional control over its legal tender, money supply, interest rates, and lender-of-last-resort operations.',
    definitionTr:
      'Bir devletin kendi yasal parası, para arzı, faiz politikası ve son başvuru mercii işlevleri üzerindeki münhasır kurumsal kontrolüdür.',
    definitionAz:
      'Dövlətin öz milli valyutası, pul təklifi, faiz siyasəti və son instansiya kreditoru funksiyaları üzərində tam nəzarətidir.',
    businessMeaning: {
      en: 'Without monetary sovereignty, a young republic cannot cushion domestic banks or stabilize its currency during external shocks.',
      tr: 'Parasal egemenlik olmadan bir ülke dış krizlerde ne bankacılık sistemini ne de ulusal parasını savunabilir.',
      az: 'Pul suverenliyi olmadan ölkə xarici şoklar zamanı nə bank sistemini, nə də milli valyutasını qoruya bilər.',
    },
  },
  'agricultural-subsidies': {
    id: 'agricultural-subsidies',
    termEn: 'Agricultural Price Supports & Credit Relief',
    termTr: 'Tarımsal Destekleme Alımı ve Kredi Rahatlatması',
    termAz: 'Aqrar Qiymət Dəstəyi və Kredit Güzəşti',
    category: 'Macroeconomics',
    definitionEn:
      'State floor-price purchases (e.g., Ziraat Bank wheat buying in 1932) and farm debt restructuring to protect rural households when world crop prices collapse.',
    definitionTr:
      'Küresel tarım fiyatları çöktüğünde köylüyü korumak için devletin taban fiyattan ürün alımı (1932 Ziraat Bankası buğday alımı) ve çiftçi borç yapılandırması yapmasıdır.',
    definitionAz:
      'Dünya kənd təsərrüfatı qiymətləri çökdükdə fermerləri qorumaq üçün dövlətin minimal qiymətlə məhsul alışı və kredit dəstəyidir.',
    businessMeaning: {
      en: 'Prevents rural foreclosures, preserves domestic food production, and keeps rural purchasing power alive for nascent urban factories.',
      tr: 'Kırsalda toprak hacizlerini önler, gıda üretimini ayakta tutar ve yeni kurulan şehir fabrikalarına iç talep sağlar.',
      az: 'Kəndlərdə müflisləşmənin qarşısını alır, ərzaq istehsalını qoruyur və daxili tələbi canlı saxlayır.',
    },
  },
  'import-substitution': {
    id: 'import-substitution',
    termEn: 'Import Substitution Industrialization (Statism)',
    termTr: 'İthal İkameci Sanayileşme (Devletçilik)',
    termAz: 'İdxalı Əvəzləyən Sənayeləşmə (Dövlətçilik)',
    category: 'Macroeconomics',
    definitionEn:
      'A development strategy where the state builds domestic basic industries (textiles, sugar, glass, steel—such as Sümerbank) to replace costly imports when private capital is scarce.',
    definitionTr:
      'Özel sermayenin yetersiz olduğu kriz dönemlerinde devletin tekstil, şeker, cam ve demir gibi temel fabrikaları (Sümerbank) kurarak ithalat bağımlılığını azaltmasıdır.',
    definitionAz:
      'Özəl kapital çatışmadıqda dövlətin tekstil, şəkər, şüşə və polad zavodları quraraq idxal asılılığını azaltması strategiyasıdır.',
    businessMeaning: {
      en: 'Türkiye’s 1930s Statism (Devletçilik) and First Five-Year Industrial Plan achieved rapid industrial growth even while Western output stagnated.',
      tr: '1930’lar Türkiye’sinde Devletçilik ve Birinci Beş Yıllık Sanayi Planı, Batı durgunluktayken yüksek sanayi büyümesi sağladı.',
      az: '1930-cu illər Türkiyəsində Dövlətçilik siyasəti Qərb durğunluq içindəykən sürətli sənaye artımı təmin etdi.',
    },
  },
  'sudden-stop': {
    id: 'sudden-stop',
    termEn: 'Sudden Stop',
    termTr: 'Ani Sermaye Duruşu (Sudden Stop)',
    termAz: 'Qəfil Kapital Dayanması',
    category: 'Macroeconomics',
    definitionEn:
      'An abrupt halt and reversal of foreign capital inflows—such as Wall Street calling back short-term Dawes/Young loans from Weimar Germany in 1929–31.',
    definitionTr:
      'Yabancı sermaye girişlerinin aniden kesilip geri çekilmesidir; 1929–31’de Wall Street’in Almanya’daki kısa vadeli kredileri çağırması bunun en çarpıcı örneğidir.',
    definitionAz:
      'Xarici kapital axınlarının qəfil dayanması və geri çəkilməsidir; 1929–31-də ABŞ kreditlərinin Almaniyadan çıxarılması bunun klassik nümunəsidir.',
    businessMeaning: {
      en: 'Exposes economies funded by short-term foreign debt to immediate banking collapse and severe domestic recession.',
      tr: 'Kısa vadeli dış borçla dönen ekonomileri anında bankacılık krizine ve derin daralmaya sürükler.',
      az: 'Qısamüddətli xarici borcdan asılı iqtisadiyyatları dərhal bank böhranına və dərin tənəzzülə salır.',
    },
  },
  'fiscal-austerity': {
    id: 'fiscal-austerity',
    termEn: 'Fiscal Austerity',
    termTr: 'Sert Mali Kemer Sıkma',
    termAz: 'Sərt Fiskal Qənaət',
    category: 'Macroeconomics',
    definitionEn:
      'Cutting public spending, unemployment benefits, and civil salaries while raising taxes during a recession to balance the state budget.',
    definitionTr:
      'Ekonomik daralma sırasında bütçeyi dengelemek uğruna kamu harcamalarını, işsizlik ödeneklerini ve maaşları kesip vergileri artırma politikasıdır.',
    definitionAz:
      'İqtisadi tənəzzül zamanı büdcəni tarazlamaq üçün dövlət xərclərini, müavinətləri kəsmək və vergiləri qaldırmaqdır.',
    businessMeaning: {
      en: 'Chancellor Brüning’s pro-cyclical austerity in 1930–32 deepened German unemployment to 30%, collapsing tax receipts further and fueling political extremism.',
      tr: 'Şansölye Brüning’in 1930–32’deki sert kemer sıkması Alman işsizliğini %30’a çıkarıp vergi gelirini daha da düşürdü ve radikalizmi besledi.',
      az: 'Kansler Brüninqin 1930–32-dəki sərt qənaəti Almaniyada işsizliyi 30%-ə qaldırıb siyasi ekstremizmi alovlandırdı.',
    },
  },
  'automatic-stabilizers': {
    id: 'automatic-stabilizers',
    termEn: 'Automatic Stabilizers',
    termTr: 'Otomatik Dengeleyiciler',
    termAz: 'Avtomatik Sabitləşdiricilər',
    category: 'Macroeconomics',
    definitionEn:
      'Built-in fiscal mechanisms—such as unemployment insurance and progressive taxes—that automatically cushion household income during downturns without new legislation.',
    definitionTr:
      'Yeni yasa gerekmeden daralma dönemlerinde işsizlik sigortası ve artan oranlı vergiler aracılığıyla toplam talebi otomatik destekleyen mali mekanizmalardır.',
    definitionAz:
      'Yeni qanun tələb etmədən böhran zamanı işsizlik sığortası və proqressiv vergilər vasitəsilə gəlirləri avtomatik qoruyan mexanizmlərdir.',
    businessMeaning: {
      en: 'Cutting unemployment insurance during a slump disables automatic stabilizers and accelerates economic contraction.',
      tr: 'Kriz anında işsizlik sigortasını kesmek otomatik dengeleyicileri devre dışı bırakır ve daralmayı hızlandırır.',
      az: 'Böhranda işsizlik müavinətini kəsmək avtomatik sabitləşdiriciləri söndürür və tənəzzülü dərinləşdirir.',
    },
  },
  'article-48': {
    id: 'article-48',
    termEn: 'Emergency Decree (Article 48)',
    termTr: 'Olağanüstü Hal Kararnamesi (48. Madde)',
    termAz: 'Fövqəladə Fərman (48-ci Maddə)',
    category: 'Risk & Credit',
    definitionEn:
      'The Weimar constitutional clause permitting the President to enact economic decrees without parliamentary consent—repeatedly invoked to force through austerity.',
    definitionTr:
      'Weimar Anayasasında Cumhurbaşkanına meclis onayı olmadan kararname çıkarma yetkisi veren ve kemer sıkma paketleri için sıkça kullanılan olağanüstü hal maddesidir.',
    definitionAz:
      'Veymar Konstitusiyasında parlamentin razılığı olmadan iqtisadi fərmanlar verməyə imkan yaradan fövqəladə maddədir.',
    businessMeaning: {
      en: 'Bypassing parliamentary consensus enabled swift budget cuts but permanently normalized authoritarian rule and eroded democratic legitimacy.',
      tr: 'Meclisi devre dışı bırakmak hızlı bütçe kesintisi sağladı ancak otoriter yönetimi normalleştirip demokratik meşruiyeti yıktı.',
      az: 'Parlamenti kənarda qoymaq sürətli qərarlara imkan versə də, demokratik legitimliyi dağıdıb avtoritarizmə yol açdı.',
    },
  },
  'systemic-contagion': {
    id: 'systemic-contagion',
    termEn: 'Systemic Banking Contagion',
    termTr: 'Sistemik Bankacılık Bulaşıcılığı',
    termAz: 'Sistemik Bank Sirayəti',
    category: 'Risk & Credit',
    definitionEn:
      'Cross-border financial panic spreading rapidly from one failed institution (such as Austria’s Creditanstalt in May 1931) to collapse major banks in neighboring countries (Germany’s Danatbank).',
    definitionTr:
      'Tek bir büyük bankanın (Mayıs 1931 Avusturya Creditanstalt) çöküşünün sınır ötesi panikle komşu ülkelerdeki dev bankaları (Almanya Danatbank) devirmesidir.',
    definitionAz:
      'Bir iri bankın (1931 Avstriya Creditanstalt) çökməsinin sərhədlərarası panika ilə qonşu ölkənin banklarını (Almaniya Danatbank) yıxmasıdır.',
    businessMeaning: {
      en: 'Requires immediate lender-of-last-resort backstops, bank holidays, and coordinated liquidity lines before panic freezes the payments system.',
      tr: 'Ödeme sistemi tamamen donmadan acil son başvuru mercii desteği, banka tatili ve eşgüdümlü likidite hattı gerektirir.',
      az: 'Ödəniş sistemi tam donmadan təcili son instansiya kreditoru dəstəyi və bank tətili tələb edir.',
    },
  },
  reparations: {
    id: 'reparations',
    termEn: 'War Reparations (Versailles)',
    termTr: 'Savaş Tazminatları (Versay)',
    termAz: 'Müharibə Təzminatları (Versal)',
    category: 'Macroeconomics',
    definitionEn:
      'Post-WWI gold and hard-currency indemnity payments imposed on Germany under the Treaty of Versailles and restructured under the Dawes and Young Plans.',
    definitionTr:
      '1. Dünya Savaşı sonrası Versay Antlaşmasıyla Almanya’ya yüklenen ve Dawes/Young planlarıyla taksitlendirilen altın/döviz tazminat ödemeleridir.',
    definitionAz:
      'Birinci Dünya müharibəsindən sonra Versal müqaviləsi ilə Almaniyaya yüklənən qızıl və valyuta təzminat ödənişləridir.',
    businessMeaning: {
      en: 'Keynes warned in 1919 that extracting massive transfer payments without open export markets would destabilize European finance—a prophecy fulfilled in 1931.',
      tr: 'Keynes 1919’da açık ihracat pazarı olmadan devasa tazminat çekmenin Avrupa finansını çökerteceğini öngörmüştü; 1931’de bu gerçekleşti.',
      az: 'Keyns 1919-da xəbərdarlıq etmişdi ki, açıq ixrac bazarları olmadan ağır təzminatlar Avropa maliyyəsini dağıdacaq—1931-də bu baş verdi.',
    },
  },
  'debt-relief': {
    id: 'debt-relief',
    termEn: 'Sovereign Debt Relief (Hoover Moratorium)',
    termTr: 'Dış Borç Hafifletmesi (Hoover Moratoryumu)',
    termAz: 'Xarici Borc Yüngülləşdirilməsi',
    category: 'Corporate Finance',
    definitionEn:
      'International reduction or suspension of inter-governmental debt obligations—such as US President Hoover’s June 1931 one-year freeze on reparations and war debts.',
    definitionTr:
      'Devletler arası borç yükümlülüklerinin uluslararası anlaşmayla askıya alınması veya silinmesidir (ör. Haziran 1931 Hoover Moratoryumu).',
    definitionAz:
      'Dövlətlərarası borc öhdəliklərinin beynəlxalq razılaşma ilə dayandırılması və ya silinməsidir (1931 Huver Moratoriumu).',
    businessMeaning: {
      en: 'Relieves fiscal and FX transfer pressure immediately, creating breathing room for domestic economic stabilization.',
      tr: 'Mali ve döviz transfer baskısını anında hafifletir; iç ekonomik istikrar için nefes alanı yaratır.',
      az: 'Fiskal və valyuta təzyiqini dərhal azaldır, daxili sabitləşmə üçün nəfəs imkanı yaradır.',
    },
  },
  'technology-transfer': {
    id: 'technology-transfer',
    termEn: 'Industrial Technology Transfer',
    termTr: 'Sanayi Teknoloji Transferi',
    termAz: 'Sənaye Texnologiya Transferi',
    category: 'Corporate Finance',
    definitionEn:
      'Acquiring advanced foreign machinery, factory blueprints, and engineering expertise—as the USSR did by hiring unemployed American and German industrial firms in 1929–32.',
    definitionTr:
      'Gelişmiş yabancı makine, fabrika tasarımı ve mühendislik bilgisinin ithal edilmesidir; SSCB 1929–32’de Batılı işsiz mühendis ve firmalardan yoğun yararlandı.',
    definitionAz:
      'Qabaqcıl xarici avadanlıqların, zavod layihələrinin və mühəndis təcrübəsinin cəlb edilməsidir.',
    businessMeaning: {
      en: 'Allows late-industrializing states to leapfrog decades of R&D, provided they can finance hard-currency import bills and train local technicians.',
      tr: 'Geç sanayileşen ülkelerin onlarca yıllık Ar-Ge sürecini atlamasını sağlar; ancak döviz finansmanı ve yerli usta eğitimi gerektirir.',
      az: 'Gec sənayeləşən ölkələrə onillikləri qısaltmağa imkan verir, lakin valyuta maliyyəsi və yerli kadr hazırlığı tələb edir.',
    },
  },
  'capital-goods': {
    id: 'capital-goods',
    termEn: 'Capital Goods',
    termTr: 'Sermaye Malları (Üretim Araçları)',
    termAz: 'Kapital Malları (İstehsal Vasitələri)',
    category: 'Macroeconomics',
    definitionEn:
      'Heavy machinery, blast furnaces, turbines, and machine tools used to produce other goods—prioritized above consumer items during rapid industrialization.',
    definitionTr:
      'Tüketim malları yerine yeni üretim yapmaya yarayan ağır makineler, yüksek fırınlar, türbinler ve takım tezgâhlarıdır.',
    definitionAz:
      'İstehlak malları deyil, başqa məhsullar istehsal etmək üçün istifadə olunan ağır dəzgahlar, sobalar və avadanlıqlardır.',
    businessMeaning: {
      en: 'Diverting national output heavily into capital goods accelerates long-run industrial capacity while squeezing current household living standards.',
      tr: 'Ulusal kaynakları ağırlıklı sermaye mallarına yönlendirmek uzun vadeli sanayi gücünü büyütürken bugünkü hane tüketimini sıkıştırır.',
      az: 'Resursları kapital mallarına yönəltmək uzunmüddətli sənaye gücünü artırır, amma cari istehlakı sıxır.',
    },
  },
  'command-economy': {
    id: 'command-economy',
    termEn: 'Command Economy',
    termTr: 'Merkezi Planlı (Kumanda) Ekonomi',
    termAz: 'İnzibati-Amirlik (Planlı) İqtisadiyyatı',
    category: 'Macroeconomics',
    definitionEn:
      'An economic system in which central state planners set production quotas, prices, investment allocations, and distribution rather than market price signals.',
    definitionTr:
      'Üretim kotalarının, fiyatların, yatırımların ve dağıtımın piyasa sinyalleri yerine merkezi devlet planlamacıları tarafından belirlendiği sistemdir.',
    definitionAz:
      'İstehsal kvotalarının, qiymətlərin və investisiyaların bazar deyil, mərkəzi dövlət planlaşdırıcıları tərəfindən müəyyən edildiyi sistemdir.',
    businessMeaning: {
      en: 'Can mobilize massive resources rapidly into strategic heavy industry, yet suffers chronic coordination bottlenecks, shortages, and misallocation without market prices.',
      tr: 'Stratejik ağır sanayiye dev kaynakları hızla aktarabilir; ancak piyasa fiyatları olmadan kronik kıtlık ve koordinasyon darboğazı doğurur.',
      az: 'Strateji ağır sənayeyə böyük resursları sürətlə cəmləyə bilir, lakin bazar qiymətləri olmadan xroniki qıtlıq və darlıqlar yaradır.',
    },
  },
  'five-year-plan': {
    id: 'five-year-plan',
    termEn: 'Five-Year Plan (Gosplan)',
    termTr: 'Beş Yıllık Kalkınma Planı (Gosplan)',
    termAz: 'Beşillik Plan (Qosplan)',
    category: 'Macroeconomics',
    definitionEn:
      'Multi-year centralized industrial target blueprints—pioneered by Soviet Gosplan in 1928–32 to rapidly expand steel, coal, electricity, and tractor output.',
    definitionTr:
      'Çelik, kömür, elektrik ve traktör üretimini hızla artırmak üzere 1928–32’de Sovyet Gosplan tarafından başlatılan çok yıllık merkezi üretim hedefleridir.',
    definitionAz:
      'Polad, kömür, elektrik və traktor istehsalını sürətlə artırmaq üçün 1928–32-də Qosplan tərəfindən tətbiq edilən çoxillik planlardır.',
    businessMeaning: {
      en: 'Transformed agrarian Russia into a major heavy-industrial power in a single decade, though taut over-ambitious quotas caused severe waste and human hardship.',
      tr: 'Tarım ülkesini on yılda ağır sanayi gücüne dönüştürdü; ancak aşırı sıkı kotalar büyük israf ve ağır toplumsal bedel yarattı.',
      az: 'Aqrar ölkəni on ildə ağır sənaye gücünə çevirdi, lakin həddən artıq sərt kvotalar böyük itki və sosial bədəl yaratdı.',
    },
  },
  collectivization: {
    id: 'collectivization',
    termEn: 'Forced Collectivization',
    termTr: 'Zorunlu Kolektifleştirme (Kolhoz)',
    termAz: 'Məcburi Kollektivləşmə (Kolxoz)',
    category: 'Macroeconomics',
    definitionEn:
      'Consolidating individual peasant farms into state-controlled collective farms (kolkhozes) to enforce state grain procurement quotas and fund urban industrialization.',
    definitionTr:
      'Devlet tahıl alım kotalarını zorla uygulamak ve sanayileşmeyi finanse etmek amacıyla bireysel köylü çiftliklerinin devlet kontrollü kolhozlarda birleştirilmesidir.',
    definitionAz:
      'Dövlət taxıl kvotalarını təmin etmək və sənayeləşməni maliyyələşdirmək üçün fərdi kəndli təsərrüfatlarının kolxozlarda birləşdirilməsidir.',
    businessMeaning: {
      en: 'Sparked massive livestock slaughter, plunging agricultural productivity, and catastrophic rural famine across Ukraine, Kazakhstan, and the Volga in 1932–33.',
      tr: 'Büyük çaplı hayvan kesimine, tarımsal verim çöküşüne ve 1932–33’te Ukrayna, Kazakistan ve Volga’da yıkıcı kıtlığa yol açtı.',
      az: 'Kütləvi mal-qara itkisinə, aqrar məhsuldarlığın çökməsinə və 1932–33-də fəlakətli aclığa səbəb oldu.',
    },
  },
  'price-scissors': {
    id: 'price-scissors',
    termEn: 'Price Scissors Crisis',
    termTr: 'Fiyat Makası Krizi',
    termAz: 'Qiymət Qayçısı Böhranı',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'A widening gap where state-set industrial goods prices soar while state procurement prices paid to farmers for grain are kept artificially low.',
    definitionTr:
      'Sanayi mallarının fiyatları hızla yükselirken devletin çiftçiden aldığı tahıl fiyatlarının yapay olarak düşük tutulmasıyla açılan ticaret haddi makasıdır.',
    definitionAz:
      'Sənaye mallarının qiymətləri yüksələrkən fermerlərdən alınan taxıl qiymətlərinin süni şəkildə aşağı saxlanması nəticəsində yaranan fərqdir.',
    businessMeaning: {
      en: 'Destroys peasants’ voluntary incentive to bring grain to market, tempting command planners toward coercive requisitions.',
      tr: 'Köylünün gönüllü olarak pazara tahıl getirme isteğini kırar ve merkezi planlamayı zorla el koymaya iter.',
      az: 'Kəndlilərin bazara könüllü taxıl çıxarmaq stimulunu məhv edir və planlaşdırıcıları məcburi müsadirəyə itələyir.',
    },
  },
  'hard-currency': {
    id: 'hard-currency',
    termEn: 'Hard Currency',
    termTr: 'Sert Döviz (Konvertibl Döviz)',
    termAz: 'Sərt Valyuta (Konvertasiya Olunan)',
    category: 'FX & Treasury',
    definitionEn:
      'Globally trusted, convertible currencies (such as USD, GBP, or gold bullion) required to purchase foreign machinery when a country’s own currency is non-convertible.',
    definitionTr:
      'Yerel paranın dışarıda geçmediği durumlarda yabancı makine ve hammadde ithalatı için zorunlu olan uluslararası güvenilir konvertibl döviz veya altındır.',
    definitionAz:
      'Milli pul xaricdə qəbul edilmədikdə xarici avadanlıq almaq üçün tələb olunan etibarlı beynəlxalq valyuta və ya qızıldır.',
    businessMeaning: {
      en: 'As world grain prices halved in 1930–32, the USSR had to export twice as much wheat just to pay the same hard-currency bill for Western steel mills.',
      tr: '1930–32’de dünya buğday fiyatları yarıya inince SSCB aynı Batılı fabrika faturasını ödemek için iki kat fazla tahıl ihraç etmek zorunda kaldı.',
      az: '1930–32-də dünya taxıl qiymətləri yarıya düşdükdə SSRİ eyni avadanlıq hesabını ödəmək üçün ikiqat çox taxıl ixrac etməli oldu.',
    },
  },
  'forced-extraction': {
    id: 'forced-extraction',
    termEn: 'Forced Agricultural Extraction',
    termTr: 'Zorunlu Tarımsal Artık Aktarımı',
    termAz: 'Məcburi Aqrar Müsadirə',
    category: 'Macroeconomics',
    definitionEn:
      'Seizing agricultural surplus below market cost to finance industrial capital imports—treating the rural sector as an internal colony for heavy industry.',
    definitionTr:
      'Ağır sanayi ithalatını finanse etmek uğruna tarımsal ürüne maliyetinin altında zorla el koyarak kırsaldan sanayiye kaynak aktarmaktır.',
    definitionAz:
      'Ağır sənaye idxalını maliyyələşdirmək üçün kənd təsərrüfatı məhsullarının bazar dəyərindən aşağı məcburi alınmasıdır.',
    businessMeaning: {
      en: 'Generates short-term export tonnage for steel mills while devastating long-run food security and rural demographics.',
      tr: 'Çelik tesisleri için kısa vadeli ihracat tonajı sağlar ama uzun vadeli gıda güvenliğini ve kırsal nüfusu tahrip eder.',
      az: 'Polad zavodları üçün qısamüddətli ixrac həcmi verir, lakin uzunmüddətli ərzaq təhlükəsizliyini məhv edir.',
    },
  },
  'supply-bottleneck': {
    id: 'supply-bottleneck',
    termEn: 'Supply Bottleneck',
    termTr: 'Tedarik ve Üretim Darboğazı',
    termAz: 'Təchizat Darboğazı',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'A critical missing input—such as rail cars, coking coal, or ball bearings—that stalls an entire downstream industrial complex regardless of other surpluses.',
    definitionTr:
      'Vagon, kok kömürü veya rulman gibi tek bir kritik girdinin eksikliği yüzünden tüm dev sanayi zincirinin kilitlenmesidir.',
    definitionAz:
      'Vaqon, kömür və ya detal kimi tək bir vacib resursun çatışmazlığı səbəbindən bütün sənaye kompleksinin dayanmasıdır.',
    businessMeaning: {
      en: 'In Magnitogorsk and modern global supply chains alike, total output is strictly limited by the single tightest bottleneck.',
      tr: 'Hem Magnitogorsk’ta hem modern tedarik zincirlerinde toplam üretim en dar tek bir halka tarafından belirlenir.',
      az: 'Həm Maqnitoqorskda, həm müasir təchizat zəncirlərində ümumi istehsal ən dar halqa ilə məhdudlaşır.',
    },
  },
  'soft-budget-constraint': {
    id: 'soft-budget-constraint',
    termEn: 'Soft Budget Constraint',
    termTr: 'Yumuşak Bütçe Kısıtı',
    termAz: 'Yumşaq Büdcə Məhdudiyyəti',
    category: 'Corporate Finance',
    definitionEn:
      'János Kornai’s concept describing state enterprises that expect automatic government bailouts whenever they overrun costs, eliminating incentives for efficiency.',
    definitionTr:
      'János Kornai’nin tanımladığı, maliyet aşımı yaşayan kamu işletmelerinin devlet tarafından otomatik kurtarılacağını bilmesi nedeniyle verimlilik disiplininin kaybolmasıdır.',
    definitionAz:
      'Dövlət müəssisələrinin xərc aşımı zamanı avtomatik xilas ediləcəyinə arxalanaraq səmərəlilik intizamını itirməsidir.',
    businessMeaning: {
      en: 'Causes factory managers to hoard raw materials and labor while chasing raw tonnage quotas rather than cost efficiency.',
      tr: 'Fabrika yöneticilerini maliyet verimliliği yerine yalnızca tonaj kotası tutturmak için aşırı hammadde ve işgücü istiflemeye iter.',
      az: 'Zavod rəhbərlərini xərc səmərəliliyi yerinə sadəcə plan tonajını doldurmaq üçün resurs israfına sövq edir.',
    },
  },
};
