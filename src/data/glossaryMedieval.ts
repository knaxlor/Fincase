import type { GlossaryTerm } from '../types/simulator';

export const MEDIEVAL_GLOSSARY_TERMS: Record<string, GlossaryTerm> = {
  seigniorage: {
    id: 'seigniorage',
    termEn: 'Seigniorage',
    termTr: 'Senyoraj (Para Basma Geliri)',
    termAz: 'Senyoraj (Pul Emissiyası Gəliri)',
    category: 'Macroeconomics',
    definitionEn:
      'The net fiscal revenue a sovereign earns from the difference between the face value of currency issued and the actual cost of minting or producing it.',
    definitionTr:
      'Devletin bastığı paranın nominal değeri ile basım maliyeti arasındaki farktan elde ettiği net mali gelirdir.',
    definitionAz:
      'Dövlətin buraxdığı pulun nominal dəyəri ilə onun istehsal xərci arasındakı fərqdən qazandığı xalis maliyyə gəliridir.',
    businessMeaning: {
      en: 'Historically collected at royal mints via silver alloy margins; in modern economies, central banks earn seigniorage by issuing base money—excessive reliance triggers inflation.',
      tr: 'Tarihte kraliyet darphanelerinde gümüş ayar farkıyla toplanırdı; modern ekonomide merkez bankalarının parasal taban genişletmesine aşırı yaslanması enflasyonu tetikler.',
      az: 'Tarixən kral zərbxanalarında gümüş əyar fərqi ilə yığılırdı; müasir iqtisadiyyatda pul emissiyasına həddən artıq arxalanmaq inflyasiya yaradır.',
    },
  },
  'coin-debasement': {
    id: 'coin-debasement',
    termEn: 'Coin Debasement',
    termTr: 'Sikke Tağşişi (Para Ayarını Düşürme)',
    termAz: 'Sikkə Tağşişi (Pulun Əyarının Düşürülməsi)',
    category: 'Macroeconomics',
    definitionEn:
      'Lowering the precious metal content of coinage while keeping its legal face value unchanged in order to stretch royal funds.',
    definitionTr:
      'Kraliyet gelirini artırmak amacıyla sikkedeki değerli maden oranını azaltıp bakır gibi metaller karıştırırken nominal değeri sabit tutma uygulamasıdır.',
    definitionAz:
      'Xəzinə vəsaitini artırmaq üçün sikkənin nominal dəyərini dəyişmədən tərkibindəki qızıl və ya gümüş payını azaltmaqdır.',
    businessMeaning: {
      en: 'The medieval equivalent of unbacked money printing (monetizing deficits). It buys short-term breathing room but inevitably erodes purchasing power and triggers inflation.',
      tr: 'Modern dönemdeki karşılıksız para basmanın (bütçe açığını monetize etmenin) tarihsel karşılığıdır; kısa vadeli nefes aldırır ama alım gücünü eritir.',
      az: 'Müasir dövrdə qarşılıqsız pul çapının (kəsirin monetizasiyasının) tarixi ekvivalentidir; qısamüddətli rahatlıq verir, amma alıcılıq qabiliyyətini dağıdır.',
    },
  },
  'greshams-law': {
    id: 'greshams-law',
    termEn: "Gresham's Law",
    termTr: 'Gresham Yasası',
    termAz: 'Qreşem Qanunu',
    category: 'Macroeconomics',
    definitionEn:
      'The monetary principle stating that "bad money drives out good" whenever the state fixes an artificial exchange rate between overvalued (debased) and undervalued (pure) currencies.',
    definitionTr:
      'Devlet iki para arasında yapay bir kur sabitlediğinde "kötü paranın iyi parayı piyasadan kovduğunu" ifade eden parasal ilkedir.',
    definitionAz:
      'Dövlət keyfiyyətsiz və keyfiyyətli pullar arasında süni məzənnə tətbiq etdikdə "pis pulun yaxşı pulu dövriyyədən çıxardığını" bildirən qanundur.',
    businessMeaning: {
      en: 'Merchants hoard pure silver coins (or hard foreign FX today) and spend debased coins (or depreciating local fiat) for taxes and daily transactions.',
      tr: 'Tüccarlar yüksek ayarlı gümüş sikkeleri (günümüzde sert dövizi) yastık altında saklar; vergi ve ödemelerde değeri düşmüş parayı kullanır.',
      az: 'Tacirlər saf gümüş sikkələri (bu gün güclü xarici valyutanı) yığıb saxlayır, vergi və ödənişləri isə dəyərdən düşmüş pulla edir.',
    },
  },
  'price-ceiling': {
    id: 'price-ceiling',
    termEn: 'Price Ceiling',
    termTr: 'Tavan Fiyat (Narh Uygulaması)',
    termAz: 'Qiymət Tavanı (Məhdudiyyəti)',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'A legally mandated maximum price that sellers are allowed to charge for a good or service, typically set below the market-clearing equilibrium price.',
    definitionTr:
      'Devletin bir mal veya hizmet için yasal olarak belirlediği, genellikle piyasa denge fiyatının altında kalan azami satış fiyatıdır.',
    definitionAz:
      'Dövlətin bir əmtəə və ya xidmət üçün qanunla müəyyən etdiyi, adətən bazar tarazlıq qiymətindən aşağı olan maksimum qiymətdir.',
    businessMeaning: {
      en: 'While politically popular during food or rent crises, binding price ceilings shrink supply incentives, cause chronic shortages, and fuel underground markets.',
      tr: 'Gıda veya kira krizlerinde politik olarak cazip görünse de bağlayıcı tavan fiyatlar arz iştahını kırar, kıtlık doğurur ve karaborsayı besler.',
      az: 'Ərzaq və ya kirayə böhranlarında populyar görünsə də, sərt qiymət tavanları təklifi azaldır, qıtlıq və qara bazar yaradır.',
    },
  },
  'black-market': {
    id: 'black-market',
    termEn: 'Black Market',
    termTr: 'Karaborsa (Kayıt Dışı Piyasa)',
    termAz: 'Qara Bazar',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'An illicit parallel market where goods, currencies, or services are traded illegally to bypass price controls, rationing, or punitive taxes.',
    definitionTr:
      'Fiyat kontrollerini, tayınlamayı veya aşırı vergileri aşmak amacıyla mal, hizmet ve dövizin yasa dışı biçimde alınıp satıldığı paralel piyasadır.',
    definitionAz:
      'Qiymət nəzarətini, normalaşdırmanı və ya ağır vergiləri aşmaq üçün malların və valyutanın qeyri-qanuni ticarət olunduğu paralel bazardır.',
    businessMeaning: {
      en: 'Whenever regulated prices diverge sharply from true scarcity value, trade migrates underground—eroding tax revenues and raising effective prices via risk premiums.',
      tr: 'Resmi fiyatlar gerçek kıtlık değerinden koptuğunda ticaret yer altına kayar; devlet vergi kaybeder ve risk primi nedeniyle fiyatlar daha da artar.',
      az: 'Rəsmi qiymətlər real qıtlıq dəyərindən uzaqlaşdıqda ticarət gizli dövriyyəyə keçir, vergi gəlirləri azalır və risk mükafatı qiymətləri qaldırır.',
    },
  },
  'deadweight-loss': {
    id: 'deadweight-loss',
    termEn: 'Deadweight Loss',
    termTr: 'Dara Kaybı (Refah Kaybı)',
    termAz: 'Ölü Çəki İtkisi (Rifah İtkisi)',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'The net loss in total economic surplus (consumer plus producer surplus) caused by market distortions such as price controls, monopolies, or distortionary taxes.',
    definitionTr:
      'Fiyat kontrolleri, tekeller veya bozucu vergiler nedeniyle gerçekleşmeyen faydalı işlemlerin yol açtığı net toplumsal refah kaybıdır.',
    definitionAz:
      'Qiymət məhdudiyyətləri, inhisarlar və ya təhrifedici vergilər səbəbindən baş tutmayan qarşılıqlı faydalı əməliyyatların yaratdığı xalis rifah itkisidir.',
    businessMeaning: {
      en: 'Represents value destroyed rather than transferred—bakers stop baking bread below cost and hungry citizens go unserved.',
      tr: 'Bir kesimden diğerine aktarılan değil, tamamen yok olan ekonomik değeri temsil eder; maliyetin altında ekmek üretemeyen fırıncı kepenk kapatır.',
      az: 'Bir tərəfdən digərinə ötürülən deyil, tamamilə itən dəyəri ifadə edir; zərərlə çörək bişirə bilməyən çörəkçi istehsalı dayandırır.',
    },
  },
  'rent-seeking': {
    id: 'rent-seeking',
    termEn: 'Rent-Seeking',
    termTr: 'Rant Kollama',
    termAz: 'Renta Axtarışı',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'Attempting to capture wealth by lobbying for political privileges, monopolies, or regulatory barriers rather than creating new economic value through productivity.',
    definitionTr:
      'Üretkenlik ve yenilikle yeni değer yaratmak yerine siyasi imtiyaz, tekel veya düzenleyici bariyerler elde ederek servet transfer etmeye çalışmaktır.',
    definitionAz:
      'Məhsuldarlıqla yeni dəyər yaratmaq əvəzinə siyasi imtiyazlar, inhisarlar və tənzimləyici maneələr hesabına gəlir əldə etməyə çalışmaqdır.',
    businessMeaning: {
      en: 'Medieval guild charters mirror modern regulatory capture: incumbents pay tribute to block rivals, raising consumer prices and stifling innovation.',
      tr: 'Ortaçağ lonca imtiyazları modern lobicilikle aynıdır: mevcut aktörler rakipleri engellemek için imtiyaz satın alır, fiyatlar yükselir ve inovasyon durur.',
      az: 'Orta əsr gildiya imtiyazları müasir lobbiçiliyin əksidir: bazar iştirakçıları rəqibləri kənarlaşdırmaq üçün imtiyaz alır və innovasiyanı boğur.',
    },
  },
  'monopoly-charter': {
    id: 'monopoly-charter',
    termEn: 'Monopoly Charter',
    termTr: 'Tekel Beratı (İmtiyaz Sözleşmesi)',
    termAz: 'İnhisar Fərmanı (İmtiyaz)',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'A state-granted exclusive legal right allowing a single guild or corporation to control production or trade in a specific industry.',
    definitionTr:
      'Devletin belirli bir sektördeki üretim veya ticaret hakkını tek bir lonca ya da şirkete münhasıran tanıdığı yasal imtiyazdır.',
    definitionAz:
      'Dövlətin konkret bir sahədə istehsal və ya ticarət hüququnu yalnız bir gildiyaya və ya şirkətə verdiyi eksklüziv hüquqdur.',
    businessMeaning: {
      en: 'Provides quick upfront fiscal tribute to cash-strapped rulers, but entrenches high markups, restricts output, and weakens long-term tax base growth.',
      tr: 'Nakit sıkışıklığındaki devletlere hızlı peşin gelir sağlar; ancak yüksek tekel kârları, düşük arz ve uzun vadeli vergi tabanı aşınması yaratır.',
      az: 'Nağd pul sıxıntısı çəkən dövlətə sürətli gəlir gətirsə də, yüksək qiymətlər, məhdud təklif və zəif uzunmüddətli iqtisadi artım yaradır.',
    },
  },
  'tariff-protection': {
    id: 'tariff-protection',
    termEn: 'Tariff Protection',
    termTr: 'Gümrük Korumacılığı',
    termAz: 'Gömrük Tarif Qoruması',
    category: 'Macroeconomics',
    definitionEn:
      'Imposing customs duties on imported goods to shield domestic producers from foreign competition while generating border tax revenue.',
    definitionTr:
      'Yerli üreticileri dış rekabetten korumak ve gümrük geliri elde etmek amacıyla ithal mallara uygulanan vergi duvarıdır.',
    definitionAz:
      'Yerli istehsalçıları xarici rəqabətdən qorumaq və gömrük gəliri əldə etmək üçün idxal mallarına tətbiq olunan rüsumlardır.',
    businessMeaning: {
      en: 'Can nurture infant domestic industries and fill treasury coffers, but excessive tariffs invite retaliation and raise input costs for local artisans.',
      tr: 'Yeni gelişen yerli sanayileri koruyup hazineye gelir getirebilir; ancak aşırı gümrükler misilleme doğurur ve girdi maliyetlerini şişirir.',
      az: 'Yerli sənayeni qoruyub xəzinəyə gəlir gətirə bilər, lakin həddən artıq rüsumlar cavab tədbirlərinə və xammal bahalaşmasına səbəb olur.',
    },
  },
  'sovereign-default': {
    id: 'sovereign-default',
    termEn: 'Sovereign Default',
    termTr: 'Devlet Temerrüdü (Moratoryum)',
    termAz: 'Suveren Defolt',
    category: 'Risk & Credit',
    definitionEn:
      'The failure or refusal of a national government or crown to honor scheduled principal or interest payments on its public debt.',
    definitionTr:
      'Bir devletin veya kraliyet hazinesinin dış ya da iç borçlarının anapara veya faiz ödemelerini vadesinde yapamaması ya da reddetmesidir.',
    definitionAz:
      'Dövlətin və ya xəzinənin borc öhdəlikləri üzrə əsas məbləğ və ya faiz ödənişlərini vaxtında yerinə yetirməməsi və ya imtina etməsidir.',
    businessMeaning: {
      en: 'Frees cash immediately by wiping out debt service, but cuts the state off from global credit markets and forces sky-high risk premiums for decades.',
      tr: 'Borç servisini durdurarak anlık nakit rahatı sağlasa da devleti küresel kredi piyasalarından koparır ve yıllarca aşırı risk primi ödetir.',
      az: 'Borc ödənişlərini dayandırıb dərhal nağd rahatlıq versə də, dövləti beynəlxalq kredit bazarlarından təcrid edir və borclanma xərcini kəskin artırır.',
    },
  },
  'fiscal-capacity': {
    id: 'fiscal-capacity',
    termEn: 'Fiscal Capacity',
    termTr: 'Mali Kapasite (Vergi Toplama Gücü)',
    termAz: 'Fiskal Potensial (Vergi Yığma Gücü)',
    category: 'Macroeconomics',
    definitionEn:
      'The institutional and administrative ability of a state to raise tax revenues efficiently, equitably, and sustainably across its economy.',
    definitionTr:
      'Bir devletin ekonomisinden verimli, adil ve sürdürülebilir biçimde vergi geliri toplayabilme kurumsal ve idari kabiliyetidir.',
    definitionAz:
      'Dövlətin iqtisadiyyatdan səmərəli, ədalətli və davamlı şəkildə vergi gəlirləri toplamaq üzrə institusional bacarığıdır.',
    businessMeaning: {
      en: 'States with broad, audited tax bases can borrow cheaply in crises; those reliant on ad-hoc emergency levies face revolts and chronic insolvency.',
      tr: 'Geniş ve denetimli vergi tabanına sahip devletler krizde ucuza borçlanabilir; keyfi ek vergilere sığınanlar isyan ve iflasla yüzleşir.',
      az: 'Geniş və şəffaf vergi bazasına malik dövlətlər böhranda ucuz borclana bilir; fövqəladə vergilərə əl atanlar isə üsyan və iflasla üzləşir.',
    },
  },
  mercantilism: {
    id: 'mercantilism',
    termEn: 'Mercantilism',
    termTr: 'Merkantilizm',
    termAz: 'Merkantilizm',
    category: 'Macroeconomics',
    definitionEn:
      'An early economic doctrine viewing national wealth as accumulated gold and silver bullion, achieved through trade surpluses, export subsidies, and import restrictions.',
    definitionTr:
      'Ulusal zenginliği biriktirilen altın ve gümüş stokuyla ölçen; dış ticaret fazlası, ihracat teşviki ve ithalat kısıtlamasını savunan iktisadi doktrindir.',
    definitionAz:
      'Milli sərvəti toplanmış qızıl və gümüş ehtiyatı ilə ölçən, ticarət profisiti və idxal məhdudiyyətlərini təşviq edən iqtisadi doktrinadır.',
    businessMeaning: {
      en: 'Treats trade as a zero-sum game for bullion; modern neo-mercantilism shows up in industrial subsidies, export controls, and strategic stockpiling.',
      tr: 'Ticareti sıfır toplamlı bir maden yarışı olarak görür; modern neo-merkantilizm sanayi sübvansiyonları ve stratejik ticaret politikalarında yaşar.',
      az: 'Ticarəti sıfır cəmli ehtiyat yarışı kimi görür; müasir neo-merkantilizm sənaye subsidiyaları və strateji ticarət məhdudiyyətlərində təzahür edir.',
    },
  },
  hyperinflation: {
    id: 'hyperinflation',
    termEn: 'Hyperinflation',
    termTr: 'Hiperenflasyon',
    termAz: 'Hiperinflyasiya',
    category: 'Macroeconomics',
    definitionEn:
      'An extreme, self-reinforcing collapse in monetary purchasing power—typically exceeding 50% monthly price rises—as citizens flee the official currency.',
    definitionTr:
      'Halkın resmi paradan kaçmasıyla alım gücünün hızla çöktüğü, genellikle aylık %50’yi aşan kontrolden çıkmış enflasyon sürecidir.',
    definitionAz:
      'Əhalinin rəsmi puldan qaçması nəticəsində alıcılıq qabiliyyətinin sürətlə çökməsi və qiymətlərin aylıq 50%-dən çox artmasıdır.',
    businessMeaning: {
      en: 'Triggered when fiscal deficits are endlessly financed via debasement or money creation, destroying savings, contracts, and credit markets.',
      tr: 'Bütçe açıklarının sürekli tağşiş veya para basımıyla finanse edilmesiyle doğar; tasarrufları, sözleşmeleri ve kredi piyasasını yok eder.',
      az: 'Büdcə kəsirlərinin daim pul çapı və ya tağşişlə maliyyələşdirilməsindən yaranır; əmanətləri və kredit sistemini məhv edir.',
    },
  },
  'intrinsic-value': {
    id: 'intrinsic-value',
    termEn: 'Intrinsic Value',
    termTr: 'İçsel Değer (Gerçek Madeni Değer)',
    termAz: 'Daxili Dəyər (Real Metal Dəyəri)',
    category: 'Financial Analysis',
    definitionEn:
      'The objective underlying worth of an asset—whether the actual precious silver weight inside a coin or the discounted future cash flows of a modern business.',
    definitionTr:
      'Bir varlığın piyasa etiketinden bağımsız temel değeridir; sikkede gerçek gümüş ağırlığı, modern şirkette ise gelecekteki nakit akışlarının bugünkü değeridir.',
    definitionAz:
      'Bir aktivin nominal qiymətindən asılı olmayan əsas dəyəridir; sikkədə saf gümüş çəkisi, müasir şirkətdə isə gələcək pul axınlarının dəyəridir.',
    businessMeaning: {
      en: 'When face value detaches from intrinsic value without institutional backing, markets swiftly discount the asset to its real worth.',
      tr: 'Nominal değer kurumsal güven olmadan içsel değerden koptuğunda piyasalar varlığı hızla gerçek değerine iskonto eder.',
      az: 'Nominal dəyər etibarlı təminat olmadan daxili dəyərdən uzaqlaşdıqda bazarlar aktivi dərhal real dəyərinə endirir.',
    },
  },
  'customs-union': {
    id: 'customs-union',
    termEn: 'Customs Union',
    termTr: 'Gümrük Birliği',
    termAz: 'Gömrük İttifaqı',
    category: 'Macroeconomics',
    definitionEn:
      'A trade agreement eliminating internal border tolls and tariffs among member states while adopting a unified external customs schedule.',
    definitionTr:
      'Üye devletler veya bölgeler arasındaki iç gümrük duvarlarını kaldırıp dış dünyaya karşı ortak tarife uygulayan ticaret anlaşmasıdır.',
    definitionAz:
      'Üzv dövlətlər arasında daxili gömrük rüsumlarını ləğv edən və üçüncü ölkələrə qarşı vahid xarici tarif tətbiq edən ticarət birliyidir.',
    businessMeaning: {
      en: 'Eliminating fragmented baronial river tolls lowers trade friction, curbs smuggling, and grows overall customs revenue through higher trade volume.',
      tr: 'Parçalı derebeyi nehir geçiş vergilerini kaldırmak ticaret sürtünmesini ve kaçakçılığı azaltır; artan hacimle toplam geliri büyütür.',
      az: 'Pərakəndə feodal keçid rüsumlarını aradan qaldırmaq qaçaqmalçılığı azaldır və ticarət həcmini artıraraq ümumi gəliri yüksəldir.',
    },
  },
  'tax-evasion': {
    id: 'tax-evasion',
    termEn: 'Tax Evasion',
    termTr: 'Vergi Kaçakçılığı',
    termAz: 'Vergidən Yayınma',
    category: 'Corporate Finance',
    definitionEn:
      'The illegal concealment of income, trade flows, or taxable property to avoid paying legally owed duties and taxes.',
    definitionTr:
      'Yasal olarak ödenmesi gereken vergi ve harçlardan kaçınmak amacıyla gelir, ticaret veya varlıkların yasa dışı gizlenmesidir.',
    definitionAz:
      'Qanuni vergi və rüsumları ödəməmək məqsədilə gəlirlərin, ticarət axınlarının və ya əmlakın qeyri-qanuni gizlədilməsidir.',
    businessMeaning: {
      en: 'Spikes sharply when tax rates feel confiscatory or enforcement is weak—shrinking sovereign revenues and shifting burdens onto compliant citizens.',
      tr: 'Vergi oranları müsadere düzeyine çıktığında veya denetim zayıfladığında patlar; hazineyi daraltır ve yükü dürüst mükelleflere yıkar.',
      az: 'Vergi dərəcələri həddən artıq yüksək olduqda və ya nəzarət zəiflədikdə artır; xəzinəni daraldır və yükü dürüst ödəyicilərin üzərinə qoyur.',
    },
  },
  'comparative-advantage': {
    id: 'comparative-advantage',
    termEn: 'Comparative Advantage',
    termTr: 'Karşılaştırmalı Üstünlük',
    termAz: 'Müqayisəli Üstünlük',
    category: 'Macroeconomics',
    definitionEn:
      'David Ricardo’s trade principle that regions gain mutually when each specializes in goods it can produce at a lower relative opportunity cost.',
    definitionTr:
      'David Ricardo’nun her bölgenin daha düşük fırsat maliyetiyle üretebildiği mallarda uzmanlaşıp ticaret yaparak karşılıklı kazanç sağladığını gösteren ilkesidir.',
    definitionAz:
      'David Rikardonun hər bölgənin daha aşağı alternativ xərclə istehsal etdiyi məhsullarda ixtisaslaşaraq qarşılıqlı qazanc əldə etdiyini göstərən prinsipidir.',
    businessMeaning: {
      en: 'Specializing in Valenwood’s fine wool while importing cheap Oakhaven iron expands total output far more than self-sufficient autarky.',
      tr: 'Valenwood’un kaliteli yününde uzmanlaşıp ucuz demir ithal etmesi, her şeyi içeride üretmeye çalışmaktan çok daha yüksek refah yaratır.',
      az: 'Valenvudun keyfiyyətli yunda ixtisaslaşıb ucuz dəmir idxal etməsi qapalı iqtisadiyyatdan qat-qat yüksək rifah yaradır.',
    },
  },
  'supply-side-shock': {
    id: 'supply-side-shock',
    termEn: 'Supply-Side Shock',
    termTr: 'Arz Yönlü Şok',
    termAz: 'Təklif Yönlü Şok',
    category: 'Macroeconomics',
    definitionEn:
      'A sudden disruption to an economy’s productive capacity—such as a plague, war, or energy cutoff—that simultaneously shrinks output and raises prices.',
    definitionTr:
      'Salgın, savaş veya enerji kesintisi gibi ekonominin üretim kapasitesini aniden daraltıp hem çıktıyı düşüren hem fiyatları artıran şoktur.',
    definitionAz:
      'Epidemiya, müharibə və ya enerji kəsintisi kimi istehsal gücünü qəfil azaldıb eyni anda həm buraxılışı düşürən, həm qiymətləri qaldıran şokdur.',
    businessMeaning: {
      en: 'Unlike demand booms, supply shocks cannot be cured merely by decreeing lower prices; recovery requires restoring labor, logistics, and workshop capacity.',
      tr: 'Talep patlamalarının aksine arz şokları sadece fiyat yasağıyla çözülmez; işgücü, lojistik ve üretim kapasitesinin onarılması gerekir.',
      az: 'Tələb artımından fərqli olaraq təklif şokları qiymət qadağası ilə həll olunmur; işçi qüvvəsi və istehsal gücü bərpa edilməlidir.',
    },
  },
  'wage-price-spiral': {
    id: 'wage-price-spiral',
    termEn: 'Wage-Price Spiral',
    termTr: 'Ücret-Fiyat Sarmalı',
    termAz: 'Əməkhaqqı-Qiymət Spiralı',
    category: 'Macroeconomics',
    definitionEn:
      'A self-reinforcing inflationary cycle where higher living costs drive workers to demand higher wages, which raises production costs and pushes prices even higher.',
    definitionTr:
      'Artan yaşam maliyetlerinin daha yüksek ücret taleplerini, artan ücretlerin de daha yüksek mal fiyatlarını tetiklediği kendini besleyen enflasyon döngüsüdür.',
    definitionAz:
      'Artan yaşayış xərclərinin daha yüksək əməkhaqqı tələbinə, bunun isə istehsal xərclərini və qiymətləri daha da yüksəltməsinə gətirən dövrü prosesdir.',
    businessMeaning: {
      en: 'Post-plague labor scarcity triggered classic medieval wage surges; freezing wages by statute failed and sparked uprisings, whereas productivity incentives restored balance.',
      tr: 'Salgın sonrası işgücü kıtlığı ücretleri hızla artırdı; yasa ile ücret dondurmak isyan doğururken verimlilik teşvikleri dengeyi yeniden kurdu.',
      az: 'Vəbadan sonra işçi çatışmazlığı maaşları kəskin qaldırdı; qanunla maaş dondurmaq üsyan yaratdı, məhsuldarlıq təşviqləri isə tarazlığı bərpa etdi.',
    },
  },
  'public-health-expenditure': {
    id: 'public-health-expenditure',
    termEn: 'Public Health Expenditure',
    termTr: 'Kamu Sağlığı Harcaması',
    termAz: 'İctimai Səhiyyə Xərcləri',
    category: 'Macroeconomics',
    definitionEn:
      'Government fiscal spending on quarantines, hospitals, and sanitation to preserve human capital and shorten epidemic disruptions.',
    definitionTr:
      'Beşeri sermayeyi korumak ve salgın kaynaklı ekonomik duraklamayı kısaltmak için karantina, hastane ve halk sağlığına yapılan kamu harcamasıdır.',
    definitionAz:
      'İnsan kapitalını qorumaq və epidemiya fasiləsini qısaltmaq üçün karantin, xəstəxana və səhiyyəyə yönəldilən dövlət xərcləridir.',
    businessMeaning: {
      en: 'Drains treasury cash upfront, yet protects the labor force and consumer confidence—acting as an investment in long-run productive capacity.',
      tr: 'Kısa vadede hazineyi zorlasa da işgücünü ve toplumsal güveni koruyarak uzun vadeli üretim kapasitesine yatırım işlevi görür.',
      az: 'Qısamüddətli xəzinə yükü yaratsa da, işçi qüvvəsini və ictimai etimadı qoruyaraq uzunmüddətli istehsal potensialına investisiya rolunu oynayır.',
    },
  },
  'debt-restructuring': {
    id: 'debt-restructuring',
    termEn: 'Debt Restructuring',
    termTr: 'Borç Yapılandırması',
    termAz: 'Borcun Restrukturizasiyası',
    category: 'Corporate Finance',
    definitionEn:
      'Renegotiating existing debt terms with creditors—extending maturities, lowering coupons, or swapping short-term notes into long-term annuities—to avoid default.',
    definitionTr:
      'Temerrütten kaçınmak amacıyla alacaklılarla vade uzatma, faiz indirimi veya kısa vadeli borcu uzun vadeli tahvile çevirme yoluyla borç koşullarını yenilemektir.',
    definitionAz:
      'Defoltdan yayınmaq üçün kreditorlarla müddətin uzadılması, faizin azaldılması və ya qısamüddətli borcun uzunmüddətli annuitetə çevrilməsidir.',
    businessMeaning: {
      en: 'Converting maturing war loans into salt-mine-backed perpetual annuities lowers immediate liquidity strain while keeping foreign bankers onside.',
      tr: 'Vadesi gelen savaş borçlarını tuz madeni gelirine dayalı uzun vadeli tahvillere çevirmek anlık nakit baskısını azaltıp kredi itibarını korur.',
      az: 'Müddəti bitən müharibə borclarını duz mədəni gəlirinə söykənən daimi annuitetlərə çevirmək likvidlik təzyiqini azaldır və etibarı qoruyur.',
    },
  },
  creditworthiness: {
    id: 'creditworthiness',
    termEn: 'Creditworthiness',
    termTr: 'Kredi İtibarı (Ödeme Güvenilirliği)',
    termAz: 'Kredit Etibarlılığı',
    category: 'Risk & Credit',
    definitionEn:
      'A lender’s assessment of how reliably a sovereign or corporate borrower will honor future principal and interest obligations.',
    definitionTr:
      'Kreditörlerin bir devletin veya şirketin gelecekteki anapara ve faiz yükümlülüklerini zamanında ödeme güvenilirliğine dair değerlendirmesidir.',
    definitionAz:
      'Kreditorların dövlətin və ya şirkətin gələcək borc və faiz öhdəliklərini vaxtında ödəmə qabiliyyətinə dair qiymətləndirməsidir.',
    businessMeaning: {
      en: 'High creditworthiness lowers sovereign borrowing rates and ensures allies will finance you during emergencies; repudiation destroys it overnight.',
      tr: 'Yüksek kredi itibarı borçlanma maliyetini düşürür ve kriz anında finansmana erişimi garanti eder; borç reddi bu itibarı bir gecede yıkar.',
      az: 'Yüksək kredit etibarlılığı borclanma xərcini azaldır və fövqəladə hallarda maliyyəyə çıxışı təmin edir; borcdan imtina bunu bir gecədə dağıdır.',
    },
  },
  'sovereign-bond': {
    id: 'sovereign-bond',
    termEn: 'Sovereign Bond',
    termTr: 'Devlet Tahvili (Hazine Senedi)',
    termAz: 'Suveren İstiqraz (Dövlət İstiqrazı)',
    category: 'Corporate Finance',
    definitionEn:
      'A tradable debt security issued by a sovereign government promising periodic interest payments and repayment of principal backed by state revenues.',
    definitionTr:
      'Bir devletin kamu gelirlerini teminat göstererek dönemsel faiz ve vade sonunda anapara ödemesi taahhüdüyle ihraç ettiği borçlanma aracıdır.',
    definitionAz:
      'Dövlətin büdcə gəlirlərinə söykənərək dövri faiz və müddət sonunda əsas məbləğ ödənişi öhdəliyi ilə buraxdığı qiymətli kağızdır.',
    businessMeaning: {
      en: 'Medieval Venetian prestiti and Florentine annuities evolved directly into modern Treasury bonds—allowing states to smooth war and infrastructure costs across decades.',
      tr: 'Ortaçağ Venedik ve Floransa borç senetleri modern hazine tahvillerinin atasıdır; devletlerin savaş ve yatırım maliyetlerini zamana yaymasını sağlar.',
      az: 'Orta əsr Venesiya və Florensiya istiqrazları müasir dövlət istiqrazlarının əsasını qoymuş, böyük xərcləri illər üzrə bölməyə imkan vermişdir.',
    },
  },
  'beggar-thy-neighbor': {
    id: 'beggar-thy-neighbor',
    termEn: 'Beggar-Thy-Neighbor Policy',
    termTr: 'Komşuyu Yoksullaştırma Politikası',
    termAz: 'Qonşunu Yoxsullaşdırma Siyasəti',
    category: 'Macroeconomics',
    definitionEn:
      'An economic strategy that seeks domestic advantage—through tariffs, embargoes, or competitive devaluation—directly at the expense of trading partners.',
    definitionTr:
      'Gümrük duvarları, ambargolar veya rekabetçi devalüasyon yoluyla ticaret ortaklarının aleyhine kendi ekonomisine avantaj sağlamaya çalışan politikadır.',
    definitionAz:
      'Tariflər, embarqolar və ya rəqabətli devalvasiya vasitəsilə ticarət tərəfdaşlarının zərərinə daxili üstünlük qazanmağa yönələn siyasətdir.',
    businessMeaning: {
      en: 'Almost always provokes retaliatory trade wars that shrink mutual exports, leaving every participating duchy or nation poorer.',
      tr: 'Neredeyse her zaman misilleme ticaret savaşlarını tetikler; karşılıklı ihracat daralır ve tüm taraflar daha yoksul kalır.',
      az: 'Demək olar ki, həmişə cavab ticarət müharibələrinə gətirib çıxarır və bütün tərəflərin ixracını və rifahını azaldır.',
    },
  },
  'trade-deficit': {
    id: 'trade-deficit',
    termEn: 'Trade Deficit',
    termTr: 'Dış Ticaret Açığı',
    termAz: 'Ticarət Kəsiri',
    category: 'Macroeconomics',
    definitionEn:
      'A condition where the value of a realm’s or country’s imports exceeds the value of its exports over a given period, causing a net outflow of gold or foreign exchange.',
    definitionTr:
      'Belirli bir dönemde ithalat değerinin ihracat değerini aşması sonucu ülkeden net altın veya döviz çıkışı yaşanması durumudur.',
    definitionAz:
      'Müəyyən dövrdə idxalın dəyərinin ixracı üstələməsi və ölkədən xalis qızıl və ya valyuta çıxışının baş verməsidir.',
    businessMeaning: {
      en: 'Under metallic coinage, persistent trade deficits literally drained silver bullion out of the duchy, tightening domestic money supply.',
      tr: 'Madeni para sisteminde kronik dış ticaret açıkları dükalıktan doğrudan gümüş çıkışı yaratarak iç para arzını daraltırdı.',
      az: 'Metal pul sistemində davamlı ticarət kəsiri ölkədən gümüş axınına səbəb olaraq daxili pul təklifini daraldırdı.',
    },
  },
  'retaliatory-tariff': {
    id: 'retaliatory-tariff',
    termEn: 'Retaliatory Tariff',
    termTr: 'Misilleme Gümrük Vergisi',
    termAz: 'Cavab Gömrük Tarifi',
    category: 'Macroeconomics',
    definitionEn:
      'A customs duty imposed specifically to punish or pressure a foreign trading partner that has restricted your exports.',
    definitionTr:
      'İhracatınızı kısıtlayan bir ticaret ortağını cezalandırmak veya müzakereye zorlamak amacıyla uygulanan karşılık gümrük vergisidir.',
    definitionAz:
      'İxracınızı məhdudlaşdıran ticarət tərəfdaşına təzyiq göstərmək məqsədilə tətbiq olunan qarşılıqlı gömrük rüsumudur.',
    businessMeaning: {
      en: 'Satisfies domestic guilds politically and raises short-term port revenue, but escalates trade wars and inflates consumer prices.',
      tr: 'Yerli loncaları politik olarak memnun eder ve kısa vadeli gümrük geliri sağlar; ancak ticaret savaşını büyütüp fiyatları artırır.',
      az: 'Yerli gildiyaları siyasi cəhətdən razı salıb gömrük gəliri gətirsə də, ticarət müharibəsini dərinləşdirir və qiymətləri qaldırır.',
    },
  },
  'war-economy': {
    id: 'war-economy',
    termEn: 'War Economy',
    termTr: 'Savaş Ekonomisi',
    termAz: 'Müharibə İqtisadiyyatı',
    category: 'Macroeconomics',
    definitionEn:
      'The reorganization of a state’s fiscal, industrial, and agricultural resources to prioritize military defense and logistics during conflict.',
    definitionTr:
      'Çatışma dönemlerinde bir devletin mali, sınai ve tarımsal kaynaklarını askeri savunma ve lojistiğe öncelik verecek biçimde yeniden örgütlemesidir.',
    definitionAz:
      'Münaqişə dövründə dövlətin maliyyə, sənaye və aqrar resurslarını hərbi müdafiə və logistikaya yönəltməsidir.',
    businessMeaning: {
      en: 'Financing war through voluntary bonds preserves civilian production better than forced requisitions, which destroy farm capital and spark revolts.',
      tr: 'Savaşı gönüllü tahvillerle finanse etmek sivil üretimi korur; zorunlu müsadere ise tarım sermayesini yok edip isyanı tetikler.',
      az: 'Müharibəni könüllü istiqrazlarla maliyyələşdirmək mülki istehsalı qoruyur; məcburi müsadirə isə kənd təsərrüfatını dağıdıb üsyan doğurur.',
    },
  },
  'resource-allocation': {
    id: 'resource-allocation',
    termEn: 'Resource Allocation',
    termTr: 'Kaynak Tahsisi',
    termAz: 'Resursların Bölgüsü',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'The process of assigning scarce capital, labor, grain, and raw materials across competing uses—such as military defense versus civilian investment.',
    definitionTr:
      'Kıt sermaye, işgücü, tahıl ve hammaddelerin askeri savunma ile sivil yatırım gibi rakip kullanım alanları arasında paylaştırılması sürecidir.',
    definitionAz:
      'Məhdud kapital, işçi qüvvəsi, taxıl və xammalın hərbi müdafiə və mülki investisiya kimi rəqabətli sahələr arasında bölüşdürülməsidir.',
    businessMeaning: {
      en: 'The classic "guns vs. butter" trade-off: every florin diverted to siege engines carries an opportunity cost in trade, harvests, or infrastructure.',
      tr: 'Klasik "silah mı, tereyağı mı" ödünleşmesidir: kuşatma silahına ayrılan her florinin ticaret ve altyapıda bir fırsat maliyeti vardır.',
      az: 'Klassik "silah, yoxsa yağ" seçimidir: mühasirə texnikasına xərclənən hər florinin ticarət və infrastrukturda alternativ xərci var.',
    },
  },
  'central-banking': {
    id: 'central-banking',
    termEn: 'Central Banking',
    termTr: 'Merkez Bankacılığı',
    termAz: 'Mərkəzi Bankçılıq',
    category: 'Macroeconomics',
    definitionEn:
      'An independent monetary institution chartered to manage currency issuance, stabilize banking liquidity, and oversee sovereign debt operations.',
    definitionTr:
      'Para ihracını yönetmek, bankacılık likiditesini dengelemek ve devlet borç yönetimini desteklemek üzere yetkilendirilmiş bağımsız parasal kurumdur.',
    definitionAz:
      'Pul emissiyasını idarə etmək, bank likvidliyini sabitləşdirmək və dövlət borc əməliyyatlarını tənzimləmək üçün yaradılmış müstəqil qurumdur.',
    businessMeaning: {
      en: 'Historically pioneered by the Bank of Amsterdam (1609) and Bank of England (1694) to separate sovereign coinage from monarchs’ arbitrary seizures.',
      tr: 'Tarihte Amsterdam Bankası (1609) ve İngiltere Bankası (1694) ile parayı hükümdarın keyfi müdahalesinden ayırmak için doğmuştur.',
      az: 'Tarixən Amsterdam Bankı (1609) və İngiltərə Bankı (1694) tərəfindən pulu hökmdarların özbaşına müdaxiləsindən qorumaq üçün yaradılıb.',
    },
  },
  'fractional-reserve': {
    id: 'fractional-reserve',
    termEn: 'Fractional Reserve Banking',
    termTr: 'Kısmi Rezerv Bankacılığı',
    termAz: 'Kəsrli Ehtiyat Bankçılığı',
    category: 'Corporate Finance',
    definitionEn:
      'A banking model where institutions hold only a fraction of gold or cash deposits in reserve and lend out the remainder to finance commerce and credit.',
    definitionTr:
      'Bankaların topladıkları altın veya nakit mevduatların yalnızca bir kısmını kasada tutup kalanını ticaret kredisi olarak dağıttığı bankacılık modelidir.',
    definitionAz:
      'Bankların cəlb etdikləri qızıl və ya nağd əmanətlərin yalnız bir hissəsini ehtiyatda saxlayıb qalanını kredit kimi verdiyi sistemdir.',
    businessMeaning: {
      en: 'Multiplies productive credit across the duchy, but relies critically on depositor trust and prudent reserve ratios to prevent bank runs.',
      tr: 'Dükalıkta üretken kredi hacmini büyütür; ancak mevduat hücumlarını önlemek için yüksek güven ve ihtiyatlı rezerv oranları şarttır.',
      az: 'İqtisadiyyatda kredit həcmini genişləndirir, lakin bank panikasının qarşısını almaq üçün yüksək etimad və ehtiyatlı rezerv tələb edir.',
    },
  },
  'institutional-credibility': {
    id: 'institutional-credibility',
    termEn: 'Institutional Credibility',
    termTr: 'Kurumsal Güvenilirlik',
    termAz: 'İnstitusional Etibarlılıq',
    category: 'Risk & Credit',
    definitionEn:
      'The market’s confidence that legal charters, monetary rules, and property commitments will be respected consistently—even when rulers face political pressure.',
    definitionTr:
      'Hükümdarlar veya hükümetler siyasi baskı altında kalsa bile yasaların, parasal kuralların ve sözleşmelerin tutarlı biçimde korunacağına dair piyasa güvenidir.',
    definitionAz:
      'Siyasi təzyiq altında belə qanunların, pul qaydalarının və öhdəliklərin ardıcıl qorunacağına dair bazar inamıdır.',
    businessMeaning: {
      en: 'Credible institutions slash sovereign risk premiums, attract long-term capital, and allow paper credit to trade at par with gold.',
      tr: 'Güvenilir kurumlar ülke risk primini düşürür, uzun vadeli sermaye çeker ve kâğıt tahvillerin altınla başabaş işlem görmesini sağlar.',
      az: 'Etibarlı institutlar risk mükafatını azaldır, uzunmüddətli kapital cəlb edir və istiqrazların qızılla bərabər etibar qazanmasını təmin edir.',
    },
  },
  'property-rights': {
    id: 'property-rights',
    termEn: 'Property Rights',
    termTr: 'Mülkiyet Hakları',
    termAz: 'Mülkiyyət Hüquqları',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'Legally enforceable ownership rules guaranteeing individuals and firms secure control over land, capital, and the fruits of their investment.',
    definitionTr:
      'Bireylerin ve işletmelerin toprak, sermaye ve emeklerinin ürünü üzerinde güvenli ve yasal güvenceli kontrol sahibi olmasını sağlayan kurallardır.',
    definitionAz:
      'Fərdlərin və müəssisələrin torpaq, kapital və investisiyalarının bəhrəsi üzərində qanuni qorunan mülkiyyət hüququdur.',
    businessMeaning: {
      en: 'Farmers who own secure land titles invest in irrigation and crop rotation—multiplying harvests and expanding the Crown’s sustainable tax base.',
      tr: 'Güvenli tapu hakkına sahip çiftçiler sulamaya ve verimliliğe yatırım yapar; böylece hasat büyür ve devletin vergi tabanı kalıcı olarak genişler.',
      az: 'Etibarlı torpaq mülkiyyətinə malik fermerlər suvarma və məhsuldarlığa sərmayə qoyur; nəticədə məhsul və davamlı vergi bazası böyüyür.',
    },
  },
  'diminishing-returns': {
    id: 'diminishing-returns',
    termEn: 'Diminishing Returns',
    termTr: 'Azalan Verimler Yasası',
    termAz: 'Azalan Gəlirlilik Qanunu',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'The principle that adding more units of one input (such as labor or taxes) to a fixed asset (such as unimproved land) eventually yields progressively smaller incremental output.',
    definitionTr:
      'Sabit bir üretim faktörüne (ör. sınırlı toprak) diğer bir girdiden sürekli ekleme yapıldığında bir noktadan sonra ek çıktının giderek azalması ilkesidir.',
    definitionAz:
      'Sabit bir resursa (məs. torpağa) digər amildən ardıcıl əlavə edildikdə müəyyən həddən sonra əlavə məhsulun getdikcə azalması qanunudur.',
    businessMeaning: {
      en: 'Squeezing more labor or tithes out of stagnant feudal estates hits diminishing returns; sustainable growth requires land reform and better tools.',
      tr: 'Durağan feodal arazilerden daha fazla emek veya vergi sıkmak azalan verime çarpar; sürdürülebilir büyüme reform ve verimlilik gerektirir.',
      az: 'Durğun feodal torpaqlardan daha çox vergi və əmək sıxmaq azalan gəlirliliyə dirənir; davamlı artım islahat və texnologiya tələb edir.',
    },
  },
  'land-tenure': {
    id: 'land-tenure',
    termEn: 'Land Tenure',
    termTr: 'Toprak Mülkiyet Rejimi',
    termAz: 'Torpaq İstifadəsi Rejimi',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'The legal and customary framework defining how land is owned, leased, inherited, and taxed within an economy.',
    definitionTr:
      'Bir ekonomide toprağın nasıl sahiplenildiğini, kiralandığını, miras bırakıldığını ve vergilendirildiğini belirleyen hukuki çerçevedir.',
    definitionAz:
      'İqtisadiyyatda torpağın mülkiyyət, icarə, vərəsəlik və vergitutma qaydalarını müəyyən edən hüquqi çərçivədir.',
    businessMeaning: {
      en: 'Moving from arbitrary feudal serfdom to predictable leasehold or freehold tenure unlocks agrarian productivity and collateralized rural credit.',
      tr: 'Keyfi feodal bağımlılıktan öngörülebilir mülkiyet veya kiracılık düzenine geçmek tarımsal verimliliği ve kırsal krediyi açığa çıkarır.',
      az: 'Özbaşına feodal asılılıqdan sabit mülkiyyət və icarə sisteminə keçid aqrar məhsuldarlığı və kənd kreditləşməsini sürətləndirir.',
    },
  },
  'fiscal-sustainability': {
    id: 'fiscal-sustainability',
    termEn: 'Fiscal Sustainability',
    termTr: 'Mali Sürdürülebilirlik',
    termAz: 'Fiskal Davamlılıq',
    category: 'Macroeconomics',
    definitionEn:
      'The capacity of a government to finance its long-term expenditures and service public debt without resorting to default, currency debasement, or destabilizing tax hikes.',
    definitionTr:
      'Bir devletin temerrüde, para tağşişine veya yıkıcı vergi artışlarına başvurmadan uzun vadeli harcamalarını ve borç servisini karşılayabilme gücüdür.',
    definitionAz:
      'Dövlətin defolta, pul tağşişinə və ya dağıdıcı vergi artımlarına getmədən uzunmüddətli xərclərini və borcunu ödəyə bilmə qabiliyyətidir.',
    businessMeaning: {
      en: 'Achieved when economic growth and broad tax revenues keep pace with debt interest—giving the realm permanent resilience.',
      tr: 'Ekonomik büyüme ve geniş vergi gelirleri borç faizini rahatça karşıladığında sağlanır; devlete kalıcı mali dayanıklılık kazandırır.',
      az: 'İqtisadi artım və geniş vergi gəlirləri borc faizlərini rahat qarşıladıqda əldə olunur və dövlətə uzunmüddətli dayanıqlıq verir.',
    },
  },
  'sound-money': {
    id: 'sound-money',
    termEn: 'Sound Money',
    termTr: 'Sağlam Para (İstikrarlı Para)',
    termAz: 'Sağlam Pul',
    category: 'Macroeconomics',
    definitionEn:
      'A currency whose purchasing power remains stable and predictable over time because its supply is disciplined by institutional rules or verifiable metal backing.',
    definitionTr:
      'Arzı kurumsal kurallar veya doğrulanabilir maden karşılığı ile disiplin altında tutulduğu için alım gücünü zaman içinde koruyan istikrarlı paradır.',
    definitionAz:
      'Təklifi institusional qaydalar və ya real metal təminatı ilə nəzarətdə saxlanıldığı üçün alıcılıq qabiliyyətini qoruyan sabit puldur.',
    businessMeaning: {
      en: 'Lowers transaction friction, encourages long-term saving, and turns a duchy’s florin into the preferred reserve currency of regional trade.',
      tr: 'İşlem maliyetlerini düşürür, uzun vadeli tasarrufu teşvik eder ve dükalığın florinini bölgesel ticaretin tercih edilen rezerv parasına dönüştürür.',
      az: 'Əməliyyat xərclərini azaldır, uzunmüddətli yığımı təşviq edir və florini regional ticarətin əsas ehtiyat valyutasına çevirir.',
    },
  },
  'economic-prosperity': {
    id: 'economic-prosperity',
    termEn: 'Economic Prosperity',
    termTr: 'Ekonomik Refah',
    termAz: 'İqtisadi Rifah',
    category: 'Macroeconomics',
    definitionEn:
      'Broad-based, sustained improvements in real per-capita income, trade openness, human capital, and institutional stability.',
    definitionTr:
      'Kişi başına reel gelirde, ticari açıklıkta, beşeri sermayede ve kurumsal istikrarda tabana yayılan kalıcı iyileşmedir.',
    definitionAz:
      'Adambaşına düşən real gəlirdə, ticarət açıqlığında, insan kapitalında və institusional sabitlikdə davamlı yüksəlişdir.',
    businessMeaning: {
      en: 'True wealth is not a locked chest of idle gold, but a productive economy of skilled artisans, secure farmers, and open trade roads.',
      tr: 'Gerçek zenginlik kasada kilitli duran atıl altın değil; üretken zanaatkârlar, güvenceli çiftçiler ve açık ticaret yollarından oluşan canlı ekonomidir.',
      az: 'Həqiqi sərvət sandıqda bağlı qalan qızıl deyil; məhsuldar sənətkarlar, etibarlı fermerlər və açıq ticarət yollarıdır.',
    },
  },
  'transaction-costs': {
    id: 'transaction-costs',
    termEn: 'Transaction Costs',
    termTr: 'İşlem Maliyetleri',
    termAz: 'Əməliyyat Xərcləri',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'The time, verification, legal, and intermediary expenses incurred in making an economic exchange beyond the price of the good itself.',
    definitionTr:
      'Bir malın fiyatının ötesinde alım-satım gerçekleştirmek için katlanılan doğrulama, zaman, hukuki ve aracılık giderleridir.',
    definitionAz:
      'Əmtəənin öz qiymətindən əlavə alqı-satqını həyata keçirmək üçün çəkilən yoxlama, vaxt, hüquqi və vasitəçilik xərcləridir.',
    businessMeaning: {
      en: 'When clipped coins force every merchant to weigh and test silver at the market stall, soaring transaction costs slow commerce to a crawl.',
      tr: 'Kenarı tıraşlanmış sikkeler her tüccarı pazarda gümüş tartmaya zorladığında artan işlem maliyetleri ticareti yavaşlatır.',
      az: 'Kənarı kəsilmiş sikkələr hər taciri bazarda pul çəkməyə məcbur etdikdə yüksələn əməliyyat xərcləri ticarəti ləngidir.',
    },
  },
  assay: {
    id: 'assay',
    termEn: 'Assay (Coin Purity Testing)',
    termTr: 'Ayar Denetimi (Sikke Kalite Testi)',
    termAz: 'Əyar Yoxlaması (Sikkə Analizi)',
    category: 'Financial Analysis',
    definitionEn:
      'The metallurgical testing and official certification of the exact weight and fineness of gold or silver in minted coinage.',
    definitionTr:
      'Basılan sikkelerdeki altın veya gümüşün kesin ağırlık ve saflık derecesinin metalürjik olarak test edilip belgelenmesidir.',
    definitionAz:
      'Zərb olunmuş sikkələrdə qızıl və ya gümüşün dəqiq çəki və saflıq dərəcəsinin rəsmi yoxlanılması və təsdiqidir.',
    businessMeaning: {
      en: 'The medieval forerunner of independent financial auditing—restoring confidence in currency standards and deterring counterfeiting.',
      tr: 'Bağımsız finansal denetimin ortaçağdaki öncüsüdür; para standardına güveni tazeler ve kalpazanlığı caydırır.',
      az: 'Müstəqil maliyyə auditinin orta əsr sələfidir; pul standartına inamı bərpa edir və saxtakarlığın qarşısını alır.',
    },
  },
  'regressive-tax': {
    id: 'regressive-tax',
    termEn: 'Regressive Tax',
    termTr: 'Azalan Oranlı (Regresif) Vergi',
    termAz: 'Reqressiv Vergi',
    category: 'Macroeconomics',
    definitionEn:
      'A tax that takes a larger percentage of income from low-income households than from wealthy ones—such as flat poll taxes or essential salt taxes.',
    definitionTr:
      'Maktu baş vergisi veya temel tuz vergisi gibi düşük gelirli hanelerin gelirinden zenginlere kıyasla oransal olarak daha büyük pay alan vergidir.',
    definitionAz:
      'Sabit can vergisi və ya duz vergisi kimi aztəminatlı ailələrin gəlirindən varlılara nisbətən daha böyük faiz tutan vergidir.',
    businessMeaning: {
      en: 'Easy for medieval collectors to administer, but deeply destabilizing socially because it pushes subsistence households toward hunger and revolt.',
      tr: 'Tahsilatı idari açıdan kolaydır ancak geçim sınırındaki haneleri açlığa ve isyana ittiği için yüksek toplumsal risk taşır.',
      az: 'Yığılması inzibati cəhətdən asan olsa da, yaşayış həddindəki ailələri üsyana itələdiyi üçün yüksək sosial risk yaradır.',
    },
  },
  'tax-incidence': {
    id: 'tax-incidence',
    termEn: 'Tax Incidence',
    termTr: 'Vergi Yansıması (Nihai Vergi Yükü)',
    termAz: 'Vergi Yükünün Bölgüsü',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'The economic analysis of who ultimately bears the true financial burden of a tax—buyers or sellers—regardless of who legally writes the check to the state.',
    definitionTr:
      'Vergiyi devlete yasal olarak kimin ödediğinden bağımsız olarak gerçek ekonomik yükün alıcı ve satıcı arasında nasıl paylaşıldığını inceleyen kavramdır.',
    definitionAz:
      'Vergini dövlətə hüquqi olaraq kimin ödəməsindən asılı olmayaraq real iqtisadi yükün alıcı və satıcı arasında necə bölündüyünü göstərir.',
    businessMeaning: {
      en: 'For inelastic necessities like salt or grain, merchants pass nearly 100% of any tax straight onto peasants through higher retail prices.',
      tr: 'Tuz ve tahıl gibi talep esnekliği düşük temel mallarda tüccarlar verginin neredeyse tamamını fiyat artışı yoluyla halka yansıtır.',
      az: 'Duz və taxıl kimi tələb elastikliyi aşağı olan mallarda tacirlər verginin demək olar hamısını qiymət artımı ilə əhaliyə ötürür.',
    },
  },
  'laffer-curve': {
    id: 'laffer-curve',
    termEn: 'Laffer Curve',
    termTr: 'Laffer Eğrisi',
    termAz: 'Laffer Əyrisi',
    category: 'Macroeconomics',
    definitionEn:
      'The economic relationship showing that beyond an optimal tax rate, further rate hikes reduce total tax revenue by discouraging production and driving evasion.',
    definitionTr:
      'Optimum vergi oranı aşıldıktan sonra yapılan ilave vergi artışlarının üretimi caydırıp kaçakçılığı artırarak toplam vergi gelirini düşürdüğünü gösteren eğridir.',
    definitionAz:
      'Optimal vergi dərəcəsi keçildikdən sonra əlavə vergi artımlarının istehsalı zəiflədib yayınmanı artıraraq ümumi vergi gəlirini azaltdığını göstərən əyridir.',
    businessMeaning: {
      en: 'Lowering punitive river tolls or salt levies can paradoxically increase royal treasury collections by bringing trade back out of smuggling.',
      tr: 'Aşırı nehir geçiş vergilerini veya tuz harçlarını makul düzeye çekmek, ticareti kayıt içine döndürerek hazine gelirini artırabilir.',
      az: 'Həddən artıq yüksək rüsumları ağlabatan səviyyəyə endirmək ticarəti leqallaşdıraraq xəzinə gəlirlərini artıra bilər.',
    },
  },
  'balance-of-trade': {
    id: 'balance-of-trade',
    termEn: 'Balance of Trade',
    termTr: 'Dış Ticaret Dengesi',
    termAz: 'Ticarət Balansı',
    category: 'Macroeconomics',
    definitionEn:
      'The difference between the monetary value of a realm’s merchandise exports and its merchandise imports over a fiscal period.',
    definitionTr:
      'Bir ülkenin belirli bir dönemde ihraç ettiği malların değeri ile ithal ettiği malların değeri arasındaki farktır.',
    definitionAz:
      'Ölkənin müəyyən dövrdə əmtəə ixracının dəyəri ilə əmtəə idxalının dəyəri arasındakı fərqdir.',
    businessMeaning: {
      en: 'Welcoming Venetian trade galleons for high-value wool exports generates a trade surplus that brings hard gold florins into domestic circulation.',
      tr: 'Yüksek katma değerli yün ihracatı için Venedik kalyonlarına liman açmak dış ticaret fazlası yaratarak ülkeye altın florin girişini hızlandırır.',
      az: 'Yüksək dəyərli yun ixracı üçün Venesiya gəmilərinə liman açmaq ticarət profisiti yaradaraq ölkəyə qızıl florin axını gətirir.',
    },
  },
  'specie-flow': {
    id: 'specie-flow',
    termEn: 'Price-Specie Flow Mechanism',
    termTr: 'Madeni Para Akım Mekanizması (Specie Flow)',
    termAz: 'Qiymət-Metal Axını Mexanizmi',
    category: 'Macroeconomics',
    definitionEn:
      'David Hume’s classic monetary insight that massive inflows of gold or silver raise domestic prices, eventually eroding export competitiveness and self-correcting trade imbalances.',
    definitionTr:
      'David Hume’un ülkeye giren aşırı altın/gümüşün iç fiyatları yükselterek ihracat rekabetini azalttığını ve ticaret dengesini otomatik düzelttiğini açıklayan mekanizmasıdır.',
    definitionAz:
      'Devid Yumun ölkəyə böyük qızıl və gümüş axınının daxili qiymətləri qaldıraraq ixrac rəqabətini azaltdığını və ticarəti tarazladığını izah edən mexanizmdir.',
    businessMeaning: {
      en: 'Explains why hoarding endless bullion without increasing real goods production simply drives domestic inflation rather than lasting wealth.',
      tr: 'Gerçek mal üretimi artmadan yalnızca altın biriktirmenin kalıcı refah değil, iç enflasyon doğurduğunu açıklar.',
      az: 'Real əmtəə istehsalı artmadan yalnız qızıl toplamağın davamlı rifah deyil, daxili inflyasiya yaratdığını izah edir.',
    },
  },
  'port-duty': {
    id: 'port-duty',
    termEn: 'Port Duty',
    termTr: 'Liman Resmi (Gümrük Harcı)',
    termAz: 'Liman Rüsumu',
    category: 'Corporate Finance',
    definitionEn:
      'A customs fee charged on foreign vessels and cargo entering a harbor in exchange for anchorage, protection, and market access.',
    definitionTr:
      'Bir limana giren yabancı gemi ve yüklerden demirleme, güvenlik ve pazar erişimi karşılığında alınan gümrük harcıdır.',
    definitionAz:
      'Limana daxil olan xarici gəmilərdən və yüklərdən lövbər, təhlükəsizlik və bazar çıxışı müqabilində alınan gömrük rüsumudur.',
    businessMeaning: {
      en: 'Competitive port duties turn coastal cities into bustling entrepôts; gouging foreign fleets drives them straight to rival ports.',
      tr: 'Rekabetçi liman harçları kıyı kentlerini canlı ticaret merkezlerine dönüştürür; fahiş harçlar yabancı filoları rakip limanlara kaçırır.',
      az: 'Rəqabətqabiliyyətli liman rüsumları şəhəri ticarət mərkəzinə çevirir; həddən artıq rüsumlar gəmiləri rəqib limanlara yönəldir.',
    },
  },
  'resource-curse': {
    id: 'resource-curse',
    termEn: 'Resource Curse (Dutch Disease)',
    termTr: 'Kaynak Laneti (Hollanda Hastalığı)',
    termAz: 'Resurs Lənəti (Hollandiya Xəstəliyi)',
    category: 'Macroeconomics',
    definitionEn:
      'The paradox where sudden natural resource windfalls (silver mines, oil) appreciate prices/currency, crowd out manufacturing workshops, and weaken fiscal discipline.',
    definitionTr:
      'Ani doğal kaynak keşiflerinin (gümüş madeni, petrol) fiyatları ve kuru şişirerek imalat sektörünü zayıflatması ve mali disiplini bozması paradoksudur.',
    definitionAz:
      'Qəfil təbii sərvət kəşfinin (gümüş mədəni, neft) qiymətləri qaldıraraq emal sənayesini zəiflətməsi və fiskal intizamı pozması paradoksudur.',
    businessMeaning: {
      en: 'Mirrors 16th-century Spain’s silver influx and modern oil economies: parking windfalls in a sovereign reserve fund avoids overheating.',
      tr: '16. yüzyıl İspanya’sındaki gümüş akını ve modern petrol ekonomileriyle aynıdır; rüzgâr gelirini egemen rezerv fonuna ayırmak aşırı ısınmayı önler.',
      az: '16-cı əsr İspaniya gümüş axını və müasir neft iqtisadiyyatları ilə eynidir; qəfil gəliri ehtiyat fonduna yönəltmək iqtisadi qızmanın qarşısını alır.',
    },
  },
  'price-revolution': {
    id: 'price-revolution',
    termEn: 'Price Revolution',
    termTr: 'Fiyat Devrimi (Gümüş Enflasyonu)',
    termAz: 'Qiymət İnqilabı',
    category: 'Macroeconomics',
    definitionEn:
      'A historic, prolonged wave of inflation triggered when a surge in precious-metal money supply far outpaces the growth of real goods and harvests.',
    definitionTr:
      'Değerli maden para arzındaki ani patlamanın reel mal ve hasat üretimini aşmasıyla tetiklenen uzun süreli tarihsel enflasyon dalgasıdır.',
    definitionAz:
      'Qiymətli metal pul təklifinin real əmtəə və məhsul istehsalını kəskin üstələməsi nəticəsində yaranan uzunmüddətli inflyasiya dalğasıdır.',
    businessMeaning: {
      en: 'Demonstrates the Quantity Theory of Money (MV = PY): flooding the realm with newly mined silver simply bids up bread and wool prices.',
      tr: 'Paranın Miktar Teorisini (MV = PY) kanıtlar: yeni çıkarılan gümüşü doğrudan dolaşıma salmak sadece ekmek ve yün fiyatlarını şişirir.',
      az: 'Pulun Miqdar Nəzəriyyəsini (MV = PY) sübut edir: yeni gümüşü birbaşa dövriyyəyə buraxmaq sadəcə çörək və yun qiymətlərini qaldırır.',
    },
  },
  'money-supply': {
    id: 'money-supply',
    termEn: 'Money Supply',
    termTr: 'Para Arzı',
    termAz: 'Pul Təklifi',
    category: 'Macroeconomics',
    definitionEn:
      'The total stock of minted coins, promissory notes, and liquid monetary instruments circulating within an economy at a given point in time.',
    definitionTr:
      'Belirli bir anda ekonomide dolaşımda bulunan madeni sikkeler, senetler ve likit parasal araçların toplam stokudur.',
    definitionAz:
      'Müəyyən anda iqtisadiyyatda dövriyyədə olan sikkələr, veksellər və likvid pul alətlərinin ümumi həcmidir.',
    businessMeaning: {
      en: 'Growing money supply steadily alongside trade volume fuels commerce; sudden uncontrolled expansion fuels inflation.',
      tr: 'Para arzının ticaret hacmiyle uyumlu artması ekonomiyi destekler; ani ve kontrolsüz genişleme ise enflasyonu patlatır.',
      az: 'Pul təklifinin ticarət həcmi ilə ahəngdar artması iqtisadiyyatı canlandırır; nəzarətsiz sıçrayış isə inflyasiya doğurur.',
    },
  },
  'speculative-bubble': {
    id: 'speculative-bubble',
    termEn: 'Speculative Bubble',
    termTr: 'Spekülatif Balon',
    termAz: 'Spekulyativ Köpük',
    category: 'Risk & Credit',
    definitionEn:
      'A mania where investors pour capital into an overhyped scheme or asset far above its intrinsic value, driven by promises of effortless riches before an inevitable crash.',
    definitionTr:
      'Kolay zenginlik vaatlerinin etkisiyle sermayenin içsel değerinin çok üzerinde bir varlığa veya projeye akıp ardından sert biçimde çökmesi sürecidir.',
    definitionAz:
      'Asan qazanc vədləri ilə kapitalın daxili dəyərindən qat-qat yüksək qiymətə bir layihəyə axması və sonradan kəskin çökməsidir.',
    businessMeaning: {
      en: 'From royal alchemists to Tulip Mania and modern crypto frauds, desperate treasurers who chase "free wealth" lose their last liquid reserves.',
      tr: 'Saray simyacılarından Lale Çılgınlığına ve modern balonlara kadar "zahmetsiz servet" peşine düşen hazineler son nakitlerini kaybeder.',
      az: 'Saray kimyagərlərindən Lalə Qızdırmasına və müasir köpüklərə qədər "havayı sərvət" axtaran xəzinələr son ehtiyatlarını itirir.',
    },
  },
  'asymmetric-information': {
    id: 'asymmetric-information',
    termEn: 'Asymmetric Information',
    termTr: 'Asimetrik Bilgi',
    termAz: 'Asimmetrik İnformasiya',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'A market failure occurring when one party to a transaction (such as a charlatan or borrower) holds critical private information hidden from the other party.',
    definitionTr:
      'Bir işlemdeki taraflardan birinin (ör. bir dolandırıcı veya borçlu) diğer tarafın bilmediği kritik özel bilgilere sahip olması durumudur.',
    definitionAz:
      'Əməliyyatda tərəflərdən birinin digər tərəfə məlum olmayan mühüm məlumatlara malik olması nəticəsində yaranan bazar nasazlığıdır.',
    businessMeaning: {
      en: 'Auditing, independent assay tests, and collateral requirements exist specifically to neutralize asymmetric information before capital is risked.',
      tr: 'Bağımsız denetim, ayar testleri ve teminat şartları, sermaye riske edilmeden önce asimetrik bilgiyi etkisiz kılmak için vardır.',
      az: 'Müstəqil audit, əyar yoxlamaları və girov tələbləri kapital riskə atılmadan əvvəl asimmetrik informasiyanı aradan qaldırmaq üçündür.',
    },
  },
  'supply-elasticity': {
    id: 'supply-elasticity',
    termEn: 'Price Elasticity of Supply',
    termTr: 'Arzın Fiyat Esnekliği',
    termAz: 'Təklifin Qiymət Elastikliyi',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'A measure of how quickly and strongly producers can expand output in response to rising prices.',
    definitionTr:
      'Fiyat artışlarına karşılık üreticilerin arz miktarını ne kadar hızlı ve güçlü biçimde artırabildiğinin ölçüsüdür.',
    definitionAz:
      'Qiymət artımına cavab olaraq istehsalçıların məhsul təklifini nə qədər tez və güclü artıra bildiyini ölçən göstəricidir.',
    businessMeaning: {
      en: 'Agricultural harvests have near-zero short-run supply elasticity after locusts strike—meaning only stored buffer grain or imports can prevent price spikes.',
      tr: 'Çekirge istilası sonrası tarımsal arz kısa vadede neredeyse tamamen esneksizdir; fiyatları ancak yedek tahıl stokları veya ithalat dizginleyebilir.',
      az: 'Çəyirtkə hücumundan sonra qısamüddətli aqrar təklif demək olar elastik deyil; qiyməti yalnız ehtiyat taxıl və ya idxal sabitləşdirə bilər.',
    },
  },
  'buffer-stock': {
    id: 'buffer-stock',
    termEn: 'Buffer Stock',
    termTr: 'Tampon Stok (Stratejik Rezerv)',
    termAz: 'Bufer Ehtiyatı (Strateji Ehtiyat)',
    category: 'Macroeconomics',
    definitionEn:
      'A reserve of essential commodities (such as royal granary wheat or modern strategic oil reserves) bought in surplus years and released during shortages to stabilize prices.',
    definitionTr:
      'Bolluk yıllarında biriktirilip kıtlık dönemlerinde piyasaya sürülerek fiyatları dengeleyen stratejik temel mal (tahıl, petrol) rezervidir.',
    definitionAz:
      'Bolluq illərində toplanıb qıtlıq dövründə qiymətləri sabitləşdirmək üçün bazara buraxılan strateji əmtəə (taxıl, neft) ehtiyatıdır.',
    businessMeaning: {
      en: 'Carries storage costs in calm years, yet acts as priceless fiscal and social insurance against famine shocks.',
      tr: 'Sakin yıllarda depolama maliyeti taşır; ancak kıtlık şoklarında paha biçilmez bir mali ve toplumsal sigorta işlevi görür.',
      az: 'Sakit illərdə saxlama xərci tələb etsə də, aclıq şoklarında əvəzsiz maliyyə və sosial sığorta rolunu oynayır.',
    },
  },
  'famine-economics': {
    id: 'famine-economics',
    termEn: 'Famine Economics',
    termTr: 'Kıtlık Ekonomisi',
    termAz: 'Aclıq İqtisadiyyatı',
    category: 'Macroeconomics',
    definitionEn:
      'Amartya Sen’s framework showing famines arise not only from crop loss, but from collapsing purchasing power ("entitlement failures") and hoarding.',
    definitionTr:
      'Amartya Sen’in kıtlıkların yalnızca ürün kaybından değil, alım gücü çöküşü ("erişim hakkı kaybı") ve istifçilikten kaynaklandığını gösteren analiz çerçevesidir.',
    definitionAz:
      'Amartya Senin aclıqların yalnız məhsul itkisindən deyil, alıcılıq qabiliyyətinin çökməsindən və möhtəkirlikdən yarandığını göstərən nəzəriyyəsidir.',
    businessMeaning: {
      en: 'Targeted food relief and open grain trade routes save lives and preserve labor capital far better than confiscatory price bans.',
      tr: 'Hedefli gıda desteği ve açık tahıl ticareti, baskıcı fiyat yasaklarına kıyasla hem insan hayatını hem de üretim gücünü çok daha iyi korur.',
      az: 'Ünvanlı ərzaq yardımı və açıq taxıl ticarəti sərt qiymət qadağalarından fərqli olaraq həm insanları, həm əmək potensialını qoruyur.',
    },
  },
  'political-economy': {
    id: 'political-economy',
    termEn: 'Political Economy',
    termTr: 'Politik İktisat (Siyasal Ekonomi)',
    termAz: 'Siyasi İqtisad',
    category: 'Macroeconomics',
    definitionEn:
      'The study of how political power, institutional rules, and competing interest groups shape real-world economic policies and outcomes.',
    definitionTr:
      'Siyasi güç, kurumsal kurallar ve rakip çıkar gruplarının gerçek dünyadaki ekonomi politikalarını ve sonuçlarını nasıl şekillendirdiğini inceleyen alandır.',
    definitionAz:
      'Siyasi gücün, institusional qaydaların və rəqabət aparan maraq qruplarının real iqtisadi siyasəti necə formalaşdırdığını öyrənən elm sahəsidir.',
    businessMeaning: {
      en: 'Textbook-optimal reforms fail if you ignore the coalitions of nobles, guilds, or voters who hold veto power over implementation.',
      tr: 'Ders kitabında kusursuz görünen reformlar, uygulama üzerinde veto gücü olan lordlar, loncalar veya çıkar koalisyonları hesaba katılmazsa başarısız olur.',
      az: 'Dərslikdə ideal görünən islahatlar veto gücünə malik zadəganlar, gildiyalar və maraq koalisiyaları nəzərə alınmazsa uğursuz olur.',
    },
  },
  'institutional-capture': {
    id: 'institutional-capture',
    termEn: 'Institutional Capture',
    termTr: 'Kurumsal Ele Geçirme',
    termAz: 'İnstitusional Ələ Keçirmə',
    category: 'Risk & Credit',
    definitionEn:
      'A governance failure where private cartels, guilds, or oligarchs gain control over state policy and regulators to serve their private enrichment.',
    definitionTr:
      'Özel kartellerin, loncaların veya oligarkların kamu politikalarını ve düzenleyici kurumları kendi çıkarlarına hizmet edecek şekilde kontrol altına almasıdır.',
    definitionAz:
      'Özəl kartellərin, gildiyaların və ya oliqarxların dövlət siyasətini və tənzimləyiciləri öz şəxsi mənfəətlərinə tabe etməsidir.',
    businessMeaning: {
      en: 'Replacing an independent treasurer with a guild puppet drains public revenues into private monopolies and triggers long-term decline.',
      tr: 'Bağımsız bir hazinedarın yerine lonca güdümlü bir yönetici getirmek kamu kaynaklarını özel tekellere aktarır ve uzun vadeli çöküş başlatır.',
      az: 'Müstəqil xəzinədarı gildiya marioneti ilə əvəz etmək dövlət gəlirlərini özəl inhisarlara yönəldir və uzunmüddətli tənəzzül yaradır.',
    },
  },
  'vested-interests': {
    id: 'vested-interests',
    termEn: 'Vested Interests',
    termTr: 'Yerleşik Çıkar Grupları',
    termAz: 'Möhkəmlənmiş Maraq Qrupları',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'Established elites or organizations that profit from the existing economic status quo and fiercely resist reforms that threaten their privileges.',
    definitionTr:
      'Mevcut ekonomik statükodan kâr sağlayan ve ayrıcalıklarını tehdit eden reformlara şiddetle direnen yerleşik elitler veya örgütlerdir.',
    definitionAz:
      'Mövcud iqtisadi status-kvodan qazanc əldə edən və imtiyazlarını təhdid edən islahatlara sərt müqavimət göstərən qruplardır.',
    businessMeaning: {
      en: 'Managing vested interests requires either building a broader reform coalition (commons + merchants) or offering transparent compensation.',
      tr: 'Yerleşik çıkar gruplarını yönetmek, ya daha geniş bir reform koalisyonu kurmayı ya da şeffaf geçiş uzlaşmaları sunmayı gerektirir.',
      az: 'Bu qrupları idarə etmək üçün ya daha geniş islahat koalisiyası qurmaq, ya da şəffaf keçid kompromisi təklif etmək lazımdır.',
    },
  },
  'double-entry-bookkeeping': {
    id: 'double-entry-bookkeeping',
    termEn: 'Double-Entry Bookkeeping',
    termTr: 'Çift Taraflı Kayıt Sistemi',
    termAz: 'İkili Mühasibat Uçotu',
    category: 'Financial Analysis',
    definitionEn:
      'The accounting framework codified by Luca Pacioli in 1494 in which every financial transaction is recorded as equal and opposite debits and credits.',
    definitionTr:
      'Luca Pacioli’nin 1494’te sistemleştirdiği, her finansal işlemin eşit tutarda borç ve alacak kayıtlarıyla iki yönlü izlendiği muhasebe sistemidir.',
    definitionAz:
      'Luka Paçolinin 1494-cü ildə sistemləşdirdiyi, hər maliyyə əməliyyatının bərabər debet və kredit qeydləri ilə izlənildiyi mühasibat metodudur.',
    businessMeaning: {
      en: 'Revolutionized Renaissance commerce and public finance by exposing embezzlement, tracking arrears, and measuring true net worth.',
      tr: 'Zimmetleri ortaya çıkararak, alacakları izleyerek ve gerçek net değeri ölçerek Rönesans ticaretinde ve kamu maliyesinde devrim yarattı.',
      az: 'Mənimsəmələri üzə çıxarmaq, borcları izləmək və real xalis dəyəri ölçməklə İntibah dövrü ticarətində və dövlət maliyyəsində inqilab yaratdı.',
    },
  },
  'balance-sheet': {
    id: 'balance-sheet',
    termEn: 'Balance Sheet',
    termTr: 'Bilanço',
    termAz: 'Balans Hesabatı',
    category: 'Financial Analysis',
    definitionEn:
      'A foundational financial statement presenting a snapshot of Assets, Liabilities, and Equity/Net Worth at a specific point in time (Assets = Liabilities + Equity).',
    definitionTr:
      'Belirli bir tarihteki Varlıklar, Yükümlülükler ve Öz Kaynakları gösteren temel mali tablodur (Varlıklar = Borçlar + Öz Kaynaklar).',
    definitionAz:
      'Müəyyən tarixə Aktivlər, Öhdəliklər və Kapitalın vəziyyətini əks etdirən əsas maliyyə hesabatıdır (Aktivlər = Öhdəliklər + Kapital).',
    businessMeaning: {
      en: 'Separates real sovereign solvency from temporary cash inflows—showing whether full vaults came from earned surplus or hidden debt.',
      tr: 'Gerçek ödeme gücünü geçici nakit girişinden ayırır; dolu kasaların kazanılmış fazladan mı yoksa gizli borçtan mı geldiğini gösterir.',
      az: 'Real ödəmə qabiliyyətini müvəqqəti pul axınından ayırır; dolu xəzinənin qazanılmış gəlirdən, yoxsa gizli borcdan yarandığını göstərir.',
    },
  },
  'audit-trail': {
    id: 'audit-trail',
    termEn: 'Audit Trail',
    termTr: 'Denetim İzi (Kayıt Zinciri)',
    termAz: 'Audit İzi (Sənəd Zənciri)',
    category: 'Financial Analysis',
    definitionEn:
      'A chronological, verifiable record of every fiscal disbursement, tax collection, and ledger entry allowing independent inspectors to trace funds end-to-end.',
    definitionTr:
      'Bağımsız denetçilerin fon akışını uçtan uca izleyebilmesini sağlayan her vergi tahsilatı, harcama ve defter kaydının doğrulanabilir kronolojik zinciridir.',
    definitionAz:
      'Müstəqil müfəttişlərin vəsaitlərin hərəkətini tam izləməsinə imkan verən hər vergi yığımı, xərc və qeydin xronoloji sübut zənciridir.',
    businessMeaning: {
      en: 'Cuts corruption among tax farmers and quartermasters dramatically, raising net treasury collections without hiking tax rates.',
      tr: 'Mültezim ve levazım subaylarındaki yolsuzluğu sertçe azaltarak vergi oranlarını artırmadan net hazine tahsilatını yükseltir.',
      az: 'Vergi yığanlar və təchizatçılar arasında korrupsiyanı kəskin azaldaraq vergi dərəcələrini qaldırmadan xəzinə gəlirlərini artırır.',
    },
  },
};
