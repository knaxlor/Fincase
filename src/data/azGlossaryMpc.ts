import type { AzGlossaryEntry } from './azGlossaryCore';

export const AZ_GLOSSARY_MPC: Record<string, AzGlossaryEntry> = {
  'real-interest-rate': {
    termAz: 'Real Faiz Dərəcəsi',
    definitionAz: 'Nominal faiz dərəcəsinin gözlənilən və ya faktiki inflyasiyadan təmizlənmiş dəyəridir (Fişer tənliyi: Real Faiz ≈ Nominal Faiz − Gözlənilən İnflyasiya).',
    businessMeaningAz: 'İnflyasiya 48%, uçot dərəcəsi 35% olduqda dərin mənfi real faiz borclanmanı və valyuta tələbini artırır; real faiz müsbətə keçmədən dezinflasiya mümkün deyil.',
  },
  'taylor-rule': {
    termAz: 'Teylor Qaydası',
    definitionAz: 'İnflyasiyanın hədəfdən kənarlaşmasına və buraxılış boşluğuna uyğun olaraq Mərkəzi Bankın uçot dərəcəsini nə qədər dəyişməli olduğunu göstərən qayda əsaslı düsturdur.',
    businessMeaningAz: 'Teylor prinsipinə görə inflyasiya 1 bənd artdıqda nominal faiz 1 bənddən çox qaldırılmalıdır ki, real faiz sərtləşsin və həddən artıq tələb soyusun.',
  },
  'monetary-transmission': {
    termAz: 'Pul-Kredit Ötürücülüyü Mexanizmi',
    definitionAz: 'Mərkəzi Bankın uçot dərəcəsi qərarlarının bank faizləri, kreditlər, məzənnə, aktiv qiymətləri və gözləntilər vasitəsilə real iqtisadiyyata və inflyasiyaya təsir kanallarıdır.',
    businessMeaningAz: 'Bank sistemindəki artıq likvidlik depozit faizlərini uçot dərəcəsindən xeyli aşağı saxlayırsa, ötürücülük zəifləyir və faiz artımları tələbi cilovlaya bilmir.',
  },
  sterilization: {
    termAz: 'Sterilizasiya (Likvidliyin Çəkilməsi)',
    definitionAz: 'Mərkəzi Bankın valyuta alışları nəticəsində bazara çıxan artıq yerli pul kütləsini notlar, əks-repo və ya məcburi ehtiyatlarla geri çəkməsi əməliyyatıdır.',
    businessMeaningAz: 'Sterilizasiya olmadan valyuta ehtiyatı yığmaq bazarı ucuz yerli likvidliklə doldurur və inflyasiyaya qarşı faiz artımlarının təsirini neytrallaşdırır.',
  },
  'reserve-requirement-ratio': {
    termAz: 'Məcburi Ehtiyat Norması (MEN)',
    definitionAz: 'Kommersiya banklarının cəlb etdikləri əmanətlərin kredit kimi verməyib Mərkəzi Bankda saxlamağa borclu olduqları məcburi faiz hissəsidir.',
    businessMeaningAz: 'Məcburi ehtiyat normasını artırmaq artıq bank likvidliyini dərhal çəkir və əmanət faizlərini yuxarı qaldırır, lakin bank marjalarına əlavə yük salır.',
  },
  'open-market-operations': {
    termAz: 'Açıq Bazar Əməliyyatları (ABƏ)',
    definitionAz: 'Mərkəzi Bankın qısamüddətli bazar faizlərini və pul kütləsini tənzimləmək üçün dövlət istiqrazları, likvidlik notları və repo alətləri alıb-satmasıdır.',
    businessMeaningAz: 'Mərkəzi Bank notları buraxmaq bazar qiymətləndirməsi ilə artıq likvidliyi səliqəli şəkildə çəkir və pul-kredit ötürücülüyünü gücləndirir.',
  },
  'fiscal-dominance': {
    termAz: 'Fiskal Üstünlük (Büdcə Təzyiqi)',
    definitionAz: 'Böyük dövlət büdcəsi kəsirlərinin və borclanma ehtiyacının Mərkəzi Bankı faizləri süni aşağı saxlamağa və ya borcu monetizasiya etməyə məcbur etdiyi rejimdir.',
    businessMeaningAz: 'Seçkiqabağı fiskal genişlənmə sərt pul siyasəti ilə toqquşduqda Mərkəzi Bank etimadı qorumaq üçün faizləri daha uzun müddət yüksək saxlamalıdır.',
  },
  'crowding-out': {
    termAz: 'Sıxışdırıb Çıxarma Effekti (Crowding Out)',
    definitionAz: 'Yüksək dövlət borclanmasının bazar faizlərini qaldıraraq və bank resurslarını udaraq özəl sektor investisiyalarını sıxışdırması effektidir.',
    businessMeaningAz: 'Sərt pul siyasəti dövründə iri Xəzinə borclanması özəl istehsalçıları məhdud daxili yığımlar uğrunda dövlət istiqrazları ilə rəqabətə vadar edir.',
  },
  'aggregate-demand': {
    termAz: 'Məcmu Tələb',
    definitionAz: 'Müəyyən qiymət səviyyəsində iqtisadiyyatda son mal və xidmətlərə olan ümumi tələbdir (İstehlak + İnvestisiya + Dövlət Xərcləri + Xalis İxrac).',
    businessMeaningAz: 'Kredit kartları və büdcə transfertləri ilə qızışan daxili istehlak, maliyyə şərtləri sərtləşib məcmu tələb tarazlaşana qədər inflyasiyanı yüksək saxlayır.',
  },
  'forward-guidance': {
    termAz: 'Sözlü Yönləndirmə (Forward Guidance)',
    definitionAz: 'Mərkəzi Bankın uçot dərəcəsinin gələcək trayektoriyası və yumşalma/sərtləşmə şərtləri barədə bazarlara verdiyi açıq və şəffaf kommunikasiyadır.',
    businessMeaningAz: 'Etibarlı sərt sözlü yönləndirmə istiqraz gəlirliliklərini və qiymətqoyma davranışını dərhal dəyişərək real faiz artımının işinin yarısını görür.',
  },
  'inflation-expectations': {
    termAz: 'İnflyasiya Gözləntiləri',
    definitionAz: 'Ev təsərrüfatlarının, şirkətlərin və maliyyə bazarlarının gələcək dövr üzrə gözlədiyi qiymət artımı sürətidir; əməkhaqqı və qiymət müqavilələrini birbaşa yönləndirir.',
    businessMeaningAz: 'Əhali hələ də 42% inflyasiya gözləyirsə, alışları önə çəkir və 42% maaş artımı tələb edir — gözləntilər özünü doğruldan inflyasiyaya çevrilir.',
  },
  anchoring: {
    termAz: 'Gözləntilərin Lövbərlənməsi',
    definitionAz: 'Müvəqqəti qiymət şoklarına baxmayaraq uzunmüddətli inflyasiya gözləntilərinin Mərkəzi Bankın rəsmi hədəfinə möhkəm bağlı qalması vəziyyətidir.',
    businessMeaningAz: 'Lövbərlənmiş gözləntilər Mərkəzi Banka müvəqqəti neft və ya ərzaq şoklarında əməkhaqqı-qiymət spiralına düşmədən soyuqqanlı qalmaq imkanı verir.',
  },
  'output-gap': {
    termAz: 'Buraxılış Boşluğu (Çıxış Fərqi)',
    definitionAz: 'İqtisadiyyatın faktiki ÜDM-i ilə inflyasiya yaratmayan potensial ÜDM-i arasındakı faiz fərqidir (qızışmada müsbət, daralmada mənfi).',
    businessMeaningAz: 'Dərinləşmiş inflyasiyanı endirmək üçün pul siyasəti adətən buraxılış boşluğunu kəskin çöküş yaratmadan mülayim mənfi zonaya yönəldir.',
  },
  'carry-trade': {
    termAz: 'Carry Trade (Faiz Arbitrajı Axınları)',
    definitionAz: 'Aşağı faizli valyutalarda (USD, JPY, EUR) borclanaraq yüksək gəlirli inkişaf etməkdə olan bazar istiqrazlarına və əmanətlərinə yönəldilən portfel strategiyasıdır.',
    businessMeaningAz: 'Güclü carry trade axınları Mərkəzi Banka xalis valyuta ehtiyatlarını sürətlə bərpa etmək imkanı verir, lakin qəfil çıxışlar məzənnəni silkələyə bilər.',
  },
  'current-account-deficit': {
    termAz: 'Cari Əməliyyatlar Balansı Kəsiri',
    definitionAz: 'Ölkənin mal və xidmət idxalı ilə xaricə xalis gəlir ödənişlərinin ixrac və daxilolmaları üstələməsi vəziyyətidir; xarici kapital maliyyələşməsi tələb edir.',
    businessMeaningAz: 'Sürətli real məzənnə bahalaşması idxalı ucuzlaşdırıb ixracı bahalaşdıraraq cari kəsiri böyüdür və xarici həssaslığı artırır.',
  },
  'fx-reserve-accumulation': {
    termAz: 'Valyuta Ehtiyatlarının Toplanması',
    definitionAz: 'Güclü kapital axını dövrlərində xarici şok buferi yaratmaq və qısamüddətli xarici borcu qarşılamaq məqsədilə Mərkəzi Bankın bazardan valyuta almasıdır.',
    businessMeaningAz: 'Kapital axını zamanı USD alışı tədiyyə balansı sığortasını gücləndirir — bir şərtlə ki, bazara buraxılan yerli pul sterilizasiya edilsin.',
  },
  'phillips-curve': {
    termAz: 'Fillips Əyrisi',
    definitionAz: 'Qısamüddətli dövrdə inflyasiyanın endirilməsi ilə işsizliyin artması arasındakı əks əlaqəni əks etdirən makroiqtisadi qanunauyğunluqdur.',
    businessMeaningAz: 'Mərkəzi Bank etimadı yüksək olduqda qurban əmsalı kiçilir — yəni inflyasiyanı salmaq üçün daha az işsizlik artımı tələb olunur.',
  },
  npl: {
    termAz: 'Problemli Kreditlər (NPL)',
    definitionAz: 'Borcalanların əsas məbləğ və ya faiz ödənişlərini 90 gündən artıq gecikdirdiyi qeyri-işlək bank kreditləridir.',
    businessMeaningAz: 'Uzunmüddətli yüksək faizlərdə KOB problemli kreditlərinin artması bankları ehtiyat ayırmağa və yeni kreditləşməni dayandırmağa məcbur edir.',
  },
  'credit-crunch': {
    termAz: 'Kredit Daralması (Credit Crunch)',
    definitionAz: 'Faiz dərəcəsindən asılı olmayaraq bankların risk iştahının düşməsi və likvidlik qoruması səbəbindən kredit təklifini qəfil və kəskin azaltmasıdır.',
    businessMeaningAz: 'Sərt kredit daralması nəzarətli dezinflasiya yavaşlamasını qəfil sərt enişə və kütləvi KOB müflisləşməsinə çevirə bilər.',
  },
  'dual-exchange-rate': {
    termAz: 'İkili Məzənnə (Paralel Bazar Məzənnəsi)',
    definitionAz: 'Valyuta məhdudiyyətləri və müdaxilələr səbəbindən rəsmi bank məzənnəsi ilə sərbəst/paralel bazar məzənnəsi arasında nəzərəçarpacaq fərq yaranmasıdır.',
    businessMeaningAz: 'İkili məzənnə fərqinin böyüməsi ixrac valyutasının rəsmi sistemə daxil olmasını azaldır, ehtiyatları əridir və etimadı sürətlə zədələyir.',
  },
  'net-international-reserves': {
    termAz: 'Xalis Beynəlxalq Ehtiyatlar',
    definitionAz: 'Mərkəzi Bankın ümumi valyuta və qızıl aktivlərindən bankların məcburi valyuta ehtiyatları və svop borcları kimi qısamüddətli öhdəliklərin çıxılması ilə qalan xalis ehtiyatdır.',
    businessMeaningAz: 'Qlobal investorlar həqiqi böhran müdafiə gücünü ölçmək üçün ümumi ehtiyatlara deyil, svopsuz xalis beynəlxalq ehtiyatlara baxırlar.',
  },
  'balance-of-payments': {
    termAz: 'Tədiyyə Balansı',
    definitionAz: 'Ölkənin müəyyən dövrdə xarici dünya ilə bütün ticarət (cari hesab) və maliyyə-kapital əməliyyatlarını əks etdirən makroiqtisadi hesabatdır.',
    businessMeaningAz: 'Xarici kapital axını cari kəsiri maliyyələşdirməyi dayandırdıqda boşluq ya valyuta ehtiyatlarının azalması, ya da kəskin məzənnə düzəlişi ilə bağlanır.',
  },
  'cost-push-inflation': {
    termAz: 'Xərc İnflyasiyası',
    definitionAz: 'Artıq istehlak tələbindən deyil, neft, enerji, xammal və ya məzənnə artımı kimi istehsal xərclərinin yüksəlməsindən qaynaqlanan inflyasiyadır.',
    businessMeaningAz: 'Xərc şokları ən çətin pul-kredit dilemması yaradır: faiz artımı gözləntiləri qoruyur, lakin artan enerji xərclərinin yaratdığı yavaşlamanı dərinləşdirir.',
  },
  'second-round-effects': {
    termAz: 'İkinci Dalğa Təsirləri',
    definitionAz: 'İlkin enerji və ya ərzaq qiyməti şokunun əməkhaqqı artımlarına və digər sektorlardakı ümumi qiymət artımlarına yayılması ilə yaranan davamlı inflyasiya dalğasıdır.',
    businessMeaningAz: 'Mərkəzi Banklar birdəfəlik ilk dalğa neft sıçramasını izləyə bilər, lakin təsir baza qiymətlərinə yayıldığı anda qətiyyətlə sərtləşməlidir.',
  },
  'core-vs-headline-inflation': {
    termAz: 'Baza və Ümumi (Manşet) İnflyasiya',
    definitionAz: 'Ümumi İQİ bütün istehlak səbətini, Baza İQİ isə dəyişkən ərzaq və enerji qiymətlərini çıxararaq daxili inflyasiyanın əsas meylini ölçür.',
    businessMeaningAz: 'Baza inflyasiyaya fokuslanmaq mövsümi ərzaq dalğalanmalarına həddən artıq reaksiya verməyin qarşısını alır və daimi tələb təzyiqini tutur.',
  },
  'duration-risk': {
    termAz: 'Dürasiya (Müddət) Riski',
    definitionAz: 'Sabit faizli istiqraz qiymətlərinin faiz dərəcəsi dəyişikliklərinə həssaslığıdır; faizlər qalxdıqda uzunmüddətli istiqrazlarda böyük bazar dəyəri itkisi yaranır.',
    businessMeaningAz: 'Sürətli faiz artımları aşağı kuponlu uzunmüddətli dövlət istiqrazı daşıyan banklarda dəyərləndirmə zərəri yaradır və hədəfli likvidlik dəstəyi tələb edə bilər.',
  },
  'lender-of-last-resort': {
    termAz: 'Son İnstansiya Kreditoru',
    definitionAz: 'Sistem böhranının qarşısını almaq üçün ödəmə qabiliyyətli, lakin müvəqqəti likvidlik sıxıntısı yaşayan banklara Mərkəzi Bankın girov qarşılığında təcili likvidlik verməsidir.',
    businessMeaningAz: 'Bagehot prinsipinə uyğun etibarlı təminatla repo likvidliyi vermək inflyasiya mübarizəsini pozmadan bank sistemini sabitləşdirir.',
  },
  'moral-hazard': {
    termAz: 'Mənəvi Risk (Moral Hazard)',
    definitionAz: 'Bankların və qurumların zərərlərinin Mərkəzi Bank və ya dövlət tərəfindən şərtsiz ödəniləcəyinə arxayın olaraq həddən artıq risk almağa meyillənməsidir.',
    businessMeaningAz: 'Şərtsiz bank xilasetmələri bazar intizamını və etimadı dağıdır; təminatlı repo pəncərələri daha az mənəvi risklə likvidlik stresini həll edir.',
  },
  'reserve-adequacy': {
    termAz: 'Ehtiyatların Kifayətliliyi (IMF ARA)',
    definitionAz: 'Ölkənin valyuta ehtiyatlarının qısamüddətli xarici borcu, idxalı, geniş pul kütləsini (M2) və portfel çıxış riskini qarşılama səviyyəsini ölçən IMF meyarlarıdır.',
    businessMeaningAz: 'IMF ARA göstəricisində 100% və üzərinə çıxmaq ölkə kredit reytinqinin yüksəlməsi və CDS spredlərinin azalması üçün əsas katalizatordur.',
  },
  'central-bank-independence': {
    termAz: 'Mərkəzi Bankın Müstəqilliyi',
    definitionAz: 'Pul-kredit siyasəti qurumlarının uçot dərəcəsini və likvidlik alətlərini qısamüddətli siyasi və seçki təzyiqlərindən azad şəkildə idarə etmə muxtariyyətidir.',
    businessMeaningAz: 'Müstəqil mərkəzi bankların bəyanatlarına bazarlar inandığı üçün qiymət sabitliyinə daha aşağı işsizlik bədəli ilə nail olunur.',
  },
  'sovereign-spread': {
    termAz: 'Suveren İstiqraz Risk Mükafatı (Spred)',
    definitionAz: 'İnvestorların ölkənin xarici valyutalı dövlət istiqrazları üzrə risksiz ABŞ Xəzinə istiqrazlarından əlavə tələb etdiyi gəlirlilik fərqidir.',
    businessMeaningAz: 'Etibarlı və qayda əsaslı siyasət suveren spredləri daraldaraq bütün iqtisadiyyatın xarici borclanma xərcini aşağı salır.',
  },
  'price-stickiness': {
    termAz: 'Qiymət Yapışqanlığı (Sərtliyi)',
    definitionAz: 'Xüsusilə icarə, təhsil və səhiyyə kimi xidmət qiymətlərinin məcmu tələb soyuduqdan sonra belə aşağı istiqamətdə çox yavaş uyğunlaşmasıdır.',
    businessMeaningAz: 'Xidmət qiymətlərinin sərtliyi inflyasiyanı 20%-dən tək rəqəmə salmağı ("son mil") pul-kredit siyasətinin ən çətin imtahanına çevirir.',
  },
  'backward-indexation': {
    termAz: 'Keçmişə Görə İndeksləşmə',
    definitionAz: 'Cari ilin icarə, təhsil və əməkhaqqı müqavilələrinin gələcək hədəflər əvəzinə ötən ilin faktiki inflyasiyasına görə artırılması praktikasıdır.',
    businessMeaningAz: 'Keçmişə görə indeksləşmə xidmət qiymətlərinə mexaniki ətalət yükləyir və irəliyə baxan qiymətqoyma bərpa olunana qədər müsbət real faiz tələb edir.',
  },
  'services-disinflation': {
    termAz: 'Xidmət İnflyasiyasında Yavaşlama',
    definitionAz: 'Xarici ticarətə daxil olmayan xidmət sektorunda qiymət artım sürətinin davamlı zəifləməsidir; daxili inflyasiya ətalətinin qırıldığının ən aydın sübutudur.',
    businessMeaningAz: 'Xidmət inflyasiyasında aydın yavaşlama görülmədən faiz endirmək ümumi inflyasiyanı yenidən alovlandıra bilər.',
  },
  'interest-rate-differential': {
    termAz: 'Faiz Dərəcəsi Fərqi (Diferensial)',
    definitionAz: 'Daxili Mərkəzi Bankın uçot dərəcəsi ilə Fed və ya AMB (ECB) kimi qlobal ehtiyat valyuta mərkəzi banklarının faizləri arasındakı fərqdir.',
    businessMeaningAz: 'Fed və ECB faiz endirdikdə inkişaf etməkdə olan mərkəzi banklar cəlbedici faiz fərqini qorumaq şərti ilə kapital çıxışı yaratmadan tədricən yumşala bilər.',
  },
  'global-liquidity-cycle': {
    termAz: 'Qlobal Likvidlik Tsikli',
    definitionAz: 'Əsasən ABŞ Federal Ehtiyat Sistemi (Fed) siyasəti, dolların qlobal dəyəri və risk iştahı ilə yönləndirilən beynəlxalq kapital bolluğu və daralması dövrüdür.',
    businessMeaningAz: 'Daxili dezinflasiyanın qlobal likvidlik yumşalması ilə üst-üstə düşməsi valyuta ehtiyatları və suveren spredlər üçün güclü dəstək yaradır.',
  },
  'capital-flight': {
    termAz: 'Kapital Qaçışı (Sərmayə Çıxışı)',
    definitionAz: 'Siyasət etimadının aşınması, mənfi real gəlirlilik və ya makro qeyri-sabitlik səbəbindən yerli və xarici maliyyə aktivlərinin sürətlə ölkədən çıxmasıdır.',
    businessMeaningAz: 'Qlobal göstəricilərdən qoparaq həddən artıq sürətli faiz endirimi faiz fərqini silərək qəfil kapital qaçışını tətikləyə bilər.',
  },
  'neutral-rate': {
    termAz: 'Neytral Faiz Dərəcəsi (r*)',
    definitionAz: 'İqtisadiyyat tam məşğulluq və hədəf inflyasiya səviyyəsində olduqda artımı nə stimullaşdıran, nə də məhdudlaşdıran nəzəri real qısamüddətli faiz dərəcəsidir.',
    businessMeaningAz: 'r*-dən yuxarı real faizlər məhdudlaşdırıcı, aşağısı isə stimullaşdırıcıdır; neytral faiz intizamını qorumaq erkən qızışmanın qarşısını alır.',
  },
  'total-factor-productivity': {
    termAz: 'Ümumi Faktor Məhsuldarlığı (TFP)',
    definitionAz: 'İqtisadi artımın sadəcə əlavə əmək və kapital qoyuluşundan deyil, texnologiya, innovasiya və institusional səmərəlilikdən gələn hissəsidir.',
    businessMeaningAz: 'Pul siyasəti qısa müddətdə qiymətləri sabitləşdirir, lakin inflyasiyasız davamlı rifah artımı TFP-ni yüksəldən təklif yönlü islahatlara bağlıdır.',
  },
  'supply-side-reform': {
    termAz: 'Təklif Yönlü Struktur İslahatlar',
    definitionAz: 'Enerji keçidi, rəqabət qanunvericiliyi, təhsil, vergi sadələşdirilməsi və logistika modernizasiyası kimi iqtisadiyyatın potensial gücünü artıran islahatlardır.',
    businessMeaningAz: 'Mərkəzi banklar struktur darboğazları təkbaşına faizlə həll edə bilməz; struktur islahat çağırışı pul siyasətinin sərhədlərini dəqiqləşdirir.',
  },
  'price-stability-mandate': {
    termAz: 'Qiymət Sabitliyi Əsas Mandatı',
    definitionAz: 'Aşağı, sabit və proqnozlaşdırıla bilən inflyasiyanı Mərkəzi Bankın başlıca qanuni məqsədi kimi müəyyən edən tək-hədəfli institusional mandatdır.',
    businessMeaningAz: 'Yüksək inflyasiya tarixi olan ölkələrdə aydın tək mandat ziddiyyətli siqnalların qarşısını alır və etimadı möhkəmləndirir.',
  },
  'inflation-targeting-regime': {
    termAz: 'İnflyasiya Hədəfləməsi Rejimi',
    definitionAz: 'Açıq rəqəmsal inflyasiya hədəfi, şəffaf proqnoz hesabatları, uçot dərəcəsi hesabatlılığı və üzən məzənnə əsasında qurulan müasir pul-kredit çərçivəsidir.',
    businessMeaningAz: 'Şəffaf inflyasiya hədəfləməsinin institusionallaşması uzunmüddətli risk mükafatını azaldır və real investisiyaları dəstəkləyir.',
  },
  'macroeconomic-equilibrium': {
    termAz: 'Makroiqtisadi Tarazlıq',
    definitionAz: 'Məcmu tələbin potensial təkliflə uyğunlaşdığı, inflyasiyanın hədəfə yaxınlaşdığı, xarici balansın davamlı və məşğulluğun sabit olduğu tarazlıq vəziyyətidir.',
    businessMeaningAz: 'Qiymətlər, artım və xarici ehtiyatlar arasında davamlı tarazlıq qurmaq uğurlu 3 illik Mərkəzi Bank dövrünün ali mirasıdır.',
  },
  'speculative-attack': {
    termAz: 'Spekulyativ Valyuta Hücumu',
    definitionAz: 'Mərkəzi Bankın məzənnəni qoruyacaq kifayət qədər ehtiyatı olmadığı gözləntisi ilə treyderlərin yerli valyutaya qarşı kütləvi qısa satış (short) hücumudur.',
    businessMeaningAz: 'Aşağı xalis ehtiyatlar (<30) spekulyativ hücumları cəlb edir; son dollarları yandırmaq əvəzinə qətiyyətli faiz müdafiəsi sabitliyi daha yaxşı bərpa edir.',
  },
  'offshore-swap-market': {
    termAz: 'Ofşor Svop Bazarı',
    definitionAz: 'Xarici investorların istiqraz mövqelərini hedcinq etmək və ya valyuta mövqeyi açmaq üçün yerli valyutanı borc alıb-verdikləri London kimi beynəlxalq svop bazarlarıdır.',
    businessMeaningAz: 'Ofşor svop likvidliyini kəsmək qısa müddətdə qısa satıcıları sıxsa da, xarici istiqraz axınını dondurur və investisiya cəlbediciliyini zədələyir.',
  },
  'currency-defense': {
    termAz: 'Valyuta Müdafiəsi',
    definitionAz: 'Nizamsız məzənnə dəyərdən düşməsini dayandırmaq üçün Mərkəzi Bankın birbaşa valyuta satışı, təcili faiz artımı və ya likvidlik sərtləşdirməsi tətbiq etməsidir.',
    businessMeaningAz: 'Faiz əsaslı müdafiə kök gəlirlilik stimulunu düzəldir; mənfi real faiz şəraitində yalnız ehtiyat satmaqla məzənnə müdafiəsi davamlı olmur.',
  },
  stagflation: {
    termAz: 'Staqflyasiya (Durğunluq İçində İnflyasiya)',
    definitionAz: 'Zəif iqtisadi artım və yüksələn işsizliyin davamlı yüksək inflyasiya ilə eyni vaxtda yaşandığı ən mürəkkəb makroiqtisadi böhrandır.',
    businessMeaningAz: 'Staqflyasiya siyasətçiləri ağır dilemma qarşısında qoyur: yumşalma inflyasiyanı alovlandırır, sərtləşmə isə işsizliyi dərinləşdirir.',
  },
  'misery-index': {
    termAz: 'Səfalət İndeksi (Misery Index)',
    definitionAz: 'Ümumi inflyasiya dərəcəsi ilə işsizlik dərəcəsinin cəmindən ibarət olan və əhalinin gündəlik iqtisadi rifah təzyiqini ölçən göstəricidir.',
    businessMeaningAz: 'Həm inflyasiya, həm də işsizlik eyni anda yüksəldikdə artan Səfalət İndeksi sərt pul siyasətinə qarşı ictimai və siyasi təzyiqi gücləndirir.',
  },
  'social-cohesion': {
    termAz: 'İctimai Həmrəylik və Sabitlik',
    definitionAz: 'Çətin iqtisadi sabitləşdirmə proqramları dövründə ictimaiyyətin qurumlara etimadı və proqramın davamlılığını dəstəkləyən sosial razılıq səviyyəsidir.',
    businessMeaningAz: 'Müvəqqəti sərtləşmənin real alıcılıq qabiliyyətini necə bərpa edəcəyini şəffaf izah etmək dezinflasiyaya ictimai dəstəyi qoruyur.',
  },
  dollarization: {
    termAz: 'Dollarlaşma (Valyuta Əvəzlənməsi)',
    definitionAz: 'Əhalinin və şirkətlərin dəyər saxlama və qiymətqoyma vasitəsi kimi yerli valyutadan xarici valyutalara (USD/EUR) və ya qızıla kütləvi keçididir.',
    businessMeaningAz: 'Yüksək dollarlaşma yerli pul bazasını daraldır; müsbət real gəlirliliklə yerli pula inam bərpa olunmadan pul siyasətinin təsiri zəifləyir.',
  },
  'velocity-of-money': {
    termAz: 'Pulun Dövriyyə Sürəti',
    definitionAz: 'Bir vahid yerli pulun müəyyən dövrdə mal və xidmət alışında neçə dəfə əl dəyişdirdiyini göstərən sürətdir (ÜDM / Pul Kütləsi).',
    businessMeaningAz: 'İnflyasiya spiralında heç kim nağd pul saxlamaq istəmir; pulun dövriyyə sürəti artır və yeni emissiya olmadan belə qiymət təzyiqini qatlayır.',
  },
  'currency-substitution': {
    termAz: 'Valyuta Əvəzlənməsi',
    definitionAz: 'Gündəlik ticarət əməliyyatlarında, pərakəndə qiymətqoymada və müqavilələrdə yerli pul vahidinin xarici valyuta ilə əvəz olunmasıdır.',
    businessMeaningAz: 'Pərakəndəçilər həftəlik USD/EUR qiymətləndirməsinə keçdikdə valyuta əvəzlənməsini dayandırmaq üçün inzibati qadağalar deyil, qətiyyətli müsbət real faiz lazımdır.',
  },
  'concessional-financing': {
    termAz: 'Güzəştli Beynəlxalq Maliyyələşmə',
    definitionAz: 'Dünya Bankı, EBRD və ya IMF kimi beynəlxalq qurumların sabitləşdirmə və infrastruktur investisiyaları üçün bazar altından faizlə verdiyi uzunmüddətli kreditlərdir.',
    businessMeaningAz: 'Yüksək siyasət etimadı milyardlarla dollarlıq ucuz çoxtərəfli maliyyələşməni açaraq valyuta ehtiyatlarını gücləndirir.',
  },
  'structural-adjustment': {
    termAz: 'Struktur Uyğunlaşdırma Proqramı',
    definitionAz: 'Davamlı makroiqtisadi tarazlığı və xarici kredit etibarını bərpa etmək üçün maliyyə intizamı, ortodoks pul siyasəti və struktur islahatların uzlaşdırılmasıdır.',
    businessMeaningAz: 'Beynəlxalq qurumların texniki dəstəyi qlobal istiqraz fondları üçün etimad möhürü rolunu oynayaraq uzunmüddətli kapital axınını sürətləndirir.',
  },
  'capital-account': {
    termAz: 'Kapital və Maliyyə Hesabı',
    definitionAz: 'Tədiyyə balansının birbaşa xarici investisiyaları (FDI), portfel (səhm/istiqraz) axınlarını və xarici borclanmanı əks etdirən bölməsidir.',
    businessMeaningAz: 'Uzunmüddətli birbaşa investisiyalar və çoxtərəfli kreditlər kapital hesabını qısamüddətli isti puldan qat-qat davamlı gücləndirir.',
  },
  'terms-of-trade': {
    termAz: 'Xarici Ticarət Şərtləri',
    definitionAz: 'Ölkənin ixrac qiymət indeksinin idxal qiymət indeksinə nisbətidir; bir vahid ixracla nə qədər idxal alına biləcəyini ölçür.',
    businessMeaningAz: 'Yüksək əlavə dəyərli sənaye ixracının artması ticarət şərtlərini yaxşılaşdırır, ticarət kəsirini daraldır və orqanik valyuta ehtiyatı yaradır.',
  },
  'trade-balance': {
    termAz: 'Xarici Ticarət Balansı',
    definitionAz: 'Müəyyən dövr ərzində ölkənin mal ixracı ilə mal idxalının pul ifadəsində fərqidir.',
    businessMeaningAz: 'Yaxşılaşan ticarət balansı iqtisadiyyata borc yaratmayan valyuta axını gətirir və Mərkəzi Banka ehtiyat toplamaq imkanı verir.',
  },
  'export-led-growth': {
    termAz: 'İxrac Yönümlü İqtisadi Artım',
    definitionAz: 'Borcla maliyyələşən daxili istehlak əvəzinə qlobal rəqabətli istehsalı və xarici tələbi artımın əsas mühərrikinə çevirən inkişaf strategiyasıdır.',
    businessMeaningAz: 'Xarici tələb artımı sərt pul siyasəti daxili istehlakı soyudarkən belə ÜDM-in artmasına imkan verir və inflyasiya-artım tarazlığını yaxşılaşdırır.',
  },
  'supply-shock': {
    termAz: 'Təklif Şoku',
    definitionAz: 'Şiddətli quraqlıq, enerji kəsintisi və ya logistika böhranı kimi istehsal təklifini qəfil azaldıb qiymətləri sıçradan xarici şokdur.',
    businessMeaningAz: 'Faiz artımı quraqlıq vurmuş tarlalara yağış yağdıra bilməz; Mərkəzi Banklar kənd təsərrüfatı şoklarının baza gözləntilərini pozmamasına fokuslanır.',
  },
  'engels-law': {
    termAz: 'Engel Qanunu',
    definitionAz: 'Ev təsərrüfatlarının gəliri azaldıqca (və ya inkişaf etməkdə olan ölkələrdə) ümumi xərclər daxilində əsas ərzaq payının artdığını göstərən iqtisadi qanundur.',
    businessMeaningAz: 'Ərzaq istehlak səbətinin 25%-dən çoxunu tutduğuna görə 14%-lik quraqlıq şoku əhalinin hiss etdiyi inflyasiyanı qeyri-mütənasib sıçradır.',
  },
  'headline-volatility': {
    termAz: 'Ümumi İnflyasiya Dəyişkənliyi',
    definitionAz: 'Hava şəraitinə həssas emal olunmamış ərzaq və ya qlobal enerji qiymətlərindən yaranan qısamüddətli aylıq İQİ dalğalanmalarıdır.',
    businessMeaningAz: 'Aydın Mərkəzi Bank kommunikasiyası müvəqqəti manşet dəyişkənliyini baza trendindən ayıraraq bazarların tək bir veriyə səhv reaksiya verməsini önləyir.',
  },
  'primary-dealer': {
    termAz: 'İlkin Diler Bank (Primary Dealer)',
    definitionAz: 'Dövlət istiqraz hərraclarında birbaşa iştirak etmək və təkrar bazarda likvidlik təmin etmək səlahiyyətinə malik bazar yaradıcı banklardır.',
    businessMeaningAz: 'İlkin dilerlərin Xəzinə hərracında 400 baza bəndi əlavə gəlirlilik tələb etməsi ciddi etimad stresinə və fiskal-monetar gərginliyə işarədir.',
  },
  'yield-curve-inversion': {
    termAz: 'Gəlirlilik Əyrisinin İnversiyası',
    definitionAz: 'Qısamüddətli faiz dərəcələrinin uzunmüddətli istiqraz gəlirliliklərini üstələməsi vəziyyətidir; adətən sərt cari siyasəti və gələcək yavaşlama/dezinflasiya gözləntisini əks etdirir.',
    businessMeaningAz: 'İnversiya bəzən etibarlı dezinflasiyaya işarə etsə də, uzunmüddətli gəlirliliklərin kəskin artımı xroniki inflyasiya və ya borc riski siqnalıdır.',
  },
  'sovereign-default-risk': {
    termAz: 'Dövlət Borcu Defolt Riski',
    definitionAz: 'Dövlətin daxili və ya xarici borc öhdəliklərini vaxtında yeniləyə və ya ödəyə bilməməsi ehtimalıdır.',
    businessMeaningAz: 'Zəif tələbli Xəzinə hərracları artan borc stresindən xəbər verir; pul çapı ilə kəsiri bağlamaq əvəzinə fiskal-monetar intizama qayıtmaq daha təhlükəsizdir.',
  },
  'money-multiplier': {
    termAz: 'Pul Multiplikatoru (Çarpanı)',
    definitionAz: 'Kommersiya banklarının kredit mexanizmi ilə yaratdığı geniş pul kütləsinin Mərkəzi Bankın pul bazasına nisbətidir.',
    businessMeaningAz: 'Anlıq FinTech ödəniş şəbəkələri nağd saxlama meylini azaldır və dövriyyə sürətini dəyişərək pul multiplikatoruna təsir göstərir.',
  },
  'm1-vs-m2': {
    termAz: 'M1 və M2 Pul Aqreqatları',
    definitionAz: 'M1 ən likvid pulu (dövriyyədəki nağd + tələbli əmanətlər), M2 isə əlavə olaraq müddətli əmanətləri əhatə edən geniş pul kütləsini göstərir.',
    businessMeaningAz: 'Tələbli M1-in müddətli M2-yə nisbətən sürətlə böyüməsi yüksək xərcləmə təciliyinə və zəif əmanət stimullarına işarə edir.',
  },
  cbdc: {
    termAz: 'Mərkəzi Bankın Rəqəmsal Valyutası (CBDC)',
    definitionAz: 'Birbaşa Mərkəzi Bank tərəfindən buraxılan, ödəniş hesablaşmalarını müasirləşdirən və pul-kredit görünürlüyünü artıran rəsmi rəqəmsal valyutadır.',
    businessMeaningAz: 'Düzgün dizayn edilmiş CBDC pilot layihəsi kommersiya banklarını kənarlaşdırmadan ödəniş infrastrukturunu yeniləyir və pul suverenliyini qoruyur.',
  },
};
