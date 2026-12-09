export interface AzGlossaryEntry {
  termAz: string;
  definitionAz: string;
  businessMeaningAz: string;
}

export const AZ_GLOSSARY_CORE: Record<string, AzGlossaryEntry> = {
  'fx-exposure': {
    termAz: 'Məzənnə Riski (Valyuta Mövqeyi Riski)',
    definitionAz: 'Şirkətin pul axınlarının, mənfəət marjalarının və balansının valyuta məzənnələrindəki dəyişikliklərə həssaslığıdır.',
    businessMeaningAz: 'Gəlirlər EUR, xammal USD, əməliyyat xərcləri isə yerli valyutada olduqda satış həcmi dəyişməsə belə USD/TRY və ya EUR/USD məzənnəsindəki əks hərəkət ümumi marjanı azaldır.',
  },
  'fx-hedging': {
    termAz: 'Məzənnə Riskindən Qorunma (Hedcinq)',
    definitionAz: 'Valyuta məzənnəsi dalğalanmalarından yarana biləcək zərərləri tarazlaşdırmaq üçün törəmə alətlərdən (forvard, opsion, svop) və ya əməliyyat uyğunlaşdırmasından istifadə strategiyasıdır.',
    businessMeaningAz: 'Maliyyə direktorları valyuta bazarında spekulyasiya etmək üçün deyil, proqnozlaşdırıla bilən əməliyyat marjasını sabitləmək və borc ödəmə qabiliyyətini qorumaq üçün hedcinq edirlər.',
  },
  'forward-contract': {
    termAz: 'Forvard Müqaviləsi (Müddətli Valyuta Sazişi)',
    definitionAz: 'Şirkət ilə bank arasında müəyyən məbləğdə valyutanın gələcək tarixdə əvvəlcədən razılaşdırılmış məzənnə ilə alqı-satqısına dair birjadan kənar müqavilədir.',
    businessMeaningAz: 'Gələcək pambıq idxalının USD xərcini bu gündən sabitləyir; komissiya və forvard fərqi əvəzində pul axınına dəqiqlik qazandırır.',
  },
  'spot-market': {
    termAz: 'Spot Bazar',
    definitionAz: 'Valyuta, əmtəə və ya qiymətli kağızların cari bazar qiyməti ilə dərhal çatdırılma və hesablaşma (T+0 / T+2) şərti ilə alınıb-satıldığı bazardır.',
    businessMeaningAz: 'Xammalı spot bazardan nağd almaq gələcək məzənnə artımından qoruyur, lakin dərhal ehtiyata pul bağlayaraq qısamüddətli likvidliyi sıxışdırır.',
  },
  'working-capital': {
    termAz: 'İşçi Kapitalı (Dövriyyə Kapitalı)',
    definitionAz: 'Şirkətin cari aktivləri (nağd pul, debitor borcları, mal-material ehtiyatları) ilə qısamüddətli öhdəlikləri arasındakı fərqdir; gündəlik əməliyyat likvidliyini ölçür.',
    businessMeaningAz: 'Mənfəətli ixracatçı belə debitor borclarını 60 gündə yığarkən əməkhaqqı və təchizatçıları 10 günə ödəməlidirsə, likvidlik böhranı yaşaya bilər.',
  },
  'liquidity-crunch': {
    termAz: 'Likvidlik Sıxışması (Nağd Pul Qıtlığı)',
    definitionAz: 'Əməkhaqqı, vergi və təchizatçı ödənişləri kimi təcili öhdəlikləri qarşılamaq üçün mövcud nağd pulun və ya qısamüddətli kreditlərin kəskin daralmasıdır.',
    businessMeaningAz: 'Likvidlik sıxışması zamanı marja optimallaşdırılmasından çox yaşamaq prioritetdir; idarəetmə təcili pul daxilolmalarını sürətləndirməlidir.',
  },
  'short-term-debt': {
    termAz: 'Qısamüddətli Borc',
    definitionAz: '12 ay ərzində ödənilməli olan dönər kredit xətləri, kommersiya bank kreditləri və qısamüddətli maliyyə öhdəlikləridir.',
    businessMeaningAz: 'Mövsümi əməkhaqqı boşluğunu örtmək üçün faydalıdır, lakin yüksək faiz mühitində yeniləmə riski və faiz xərcləri xalis mənfəəti sürətlə əridir.',
  },
  factoring: {
    termAz: 'Faktorinq (Debitor Borclarının Maliyyələşdirilməsi)',
    definitionAz: 'Şirkətin müddətli satış fakturalarını müəyyən endirim (diskont) müqabilində maliyyə qurumuna ötürərək dərhal nağd pula çevirməsi əməliyyatıdır.',
    businessMeaningAz: '60 günlük EUR ixrac fakturalarını əlavə bank krediti borcu yaratmadan bu gün nağda çevirir; dəyəri isə xalis marjanı azaldan diskont xərcidir.',
  },
  'price-elasticity': {
    termAz: 'Tələbin Qiymət Elastikliyi',
    definitionAz: 'Müştəri tələbinin qiymət dəyişikliklərinə həssaslığını ölçən göstəricidir (tələb olunan miqdardakı faiz dəyişiminin qiymət dəyişiminə nisbəti).',
    businessMeaningAz: 'Alıcı asanlıqla Vyetnam və ya Banqladeşə keçə bilirsə, tələb yüksək elastikdir; sərt qiymət siyasəti bütün sifariş portfelinin itirilməsinə səbəb ola bilər.',
  },
  'contribution-margin': {
    termAz: 'Töhfə Marjası (Marjinal Gəlir)',
    definitionAz: 'Vahid satış qiymətindən vahid dəyişən xərclərin çıxılması ilə qalan məbləğdir; sabit xərcləri qarşılamaq və mənfəət yaratmaq üçün qalan payı göstərir.',
    businessMeaningAz: 'Kiçik endirimdən sonra belə müsbət töhfə marjası verən böyük sifarişi saxlamaq fabrikin boş qalaraq sabit xərc zərəri yazmasının qarşısını alır.',
  },
  'economies-of-scale': {
    termAz: 'Miqyas İqtisadiyyatı',
    definitionAz: 'İstehsal həcmi artdıqca sabit xərclərin daha çox vahidə bölünməsi və topdan alış gücü hesabına vahid maya dəyərinin düşməsi üstünlüyüdür.',
    businessMeaningAz: 'Böyük Avropa pərakəndəçisini itirmək fabrikin yüklənməsini azaldır və qalan hər məhsulun vahid xərcini yüksəldir.',
  },
  'monetary-tightening': {
    termAz: 'Pul-Kredit Sərtləşdirilməsi',
    definitionAz: 'Mərkəzi Bankın inflyasiyanı cilovlamaq və həddindən artıq kredit genişlənməsini yavaşlatmaq üçün uçot dərəcəsini artırması və ya pul kütləsini daraltmasıdır.',
    businessMeaningAz: '500 baza bəndi faiz artımı borcun yenidən maliyyələşdirilməsini bahalaşdırır və bankların kredit xətlərini dondurmasına səbəb olur.',
  },
  'cost-of-capital': {
    termAz: 'Kapital Dəyəri (WACC)',
    definitionAz: 'Şirkətin yeni investisiyadan kreditorların (borc dəyəri) və səhmdarların (öz kapital dəyəri) gözləntisini qarşılamaq üçün qazanmalı olduğu minimum gəlirlilik dərəcəsidir.',
    businessMeaningAz: 'Faizlər sıçradıqda yeni investisiyalar üçün hədd gəlirliliyi yüksəlir; aşağı faizdə cəlbedici görünən layihələr yüksək kapital dəyərində dəyər itirir.',
  },
  leverage: {
    termAz: 'Maliyyə Çiyini (Borc Yükü)',
    definitionAz: 'Aktivləri və ya genişlənməni maliyyələşdirmək üçün borc vəsaitlərindən istifadə edilməsidir; həm kapital gəlirliliyini, həm də defolt riskini artırır.',
    businessMeaningAz: 'Kredit bazarlarının donduğu dövrdə yüksək maliyyə çiyini səhv payını sıfırlayır; borcun azaldılması kredit reytinqini gücləndirir.',
  },
  solvency: {
    termAz: 'Ödəmə Qabiliyyəti (Uzunmüddətli Davamlılıq)',
    definitionAz: 'Şirkətin uzunmüddətli perspektivdə bütün maliyyə öhdəliklərini qarşılaya bilməsi və müsbət öz kapitalı ilə fəaliyyətini davam etdirmə qabiliyyətidir.',
    businessMeaningAz: 'Likvidlik gələn həftəki əməkhaqqını ödəməyə imkan verir; ödəmə qabiliyyəti isə şirkətin bütün iqtisadi tsikldən sağ çıxıb-çıxmayacağını müəyyənləşdirir.',
  },
  ebitda: {
    termAz: 'EBITDA (Faiz, Vergi və Amortizasiyadan Əvvəlki Mənfəət)',
    definitionAz: 'Faiz, vergi, köhnəlmə və amortizasiya xərclərindən əvvəlki mənfəətdir; şirkətin maliyyələşmə strukturundan kənar əsas əməliyyat gəlir gücünü göstərir.',
    businessMeaningAz: 'İdarə heyətləri və investorlar şirkətləri EV/EBITDA əmsalı ilə qiymətləndirir, lakin yüksək EBITDA ağır faiz yükü altında şirkəti təkbaşına xilas etmir.',
  },
  'free-cash-flow': {
    termAz: 'Sərbəst Pul Axını (FCF)',
    definitionAz: 'Əməliyyat fəaliyyətindən əldə olunan pul axınından əsas vəsaitlərin qorunması və ya genişləndirilməsi üçün kapital xərclərinin (CapEx) çıxılması ilə qalan real puldur.',
    businessMeaningAz: 'Mühasibat mənfəətindən fərqli olaraq Sərbəst Pul Axını borc ödəmək, böhran ehtiyatı yığmaq və ya satınalmalar aparmaq üçün real xərclənə bilən nağd puldur.',
  },
  'revolving-credit': {
    termAz: 'Dönər Kredit Xətti (Revolving Credit)',
    definitionAz: 'Borcalana təsdiqlənmiş limit daxilində ehtiyac olduqca vəsait çəkib geri ödəmək və yalnız istifadə olunan məbləğə faiz ödəmək imkanı verən çevik bank kreditidir.',
    businessMeaningAz: 'İxracatçının təcili likvidlik xilasedicisidir; nağd daralması anında bankın bu xətti dondurması əməkhaqqı və təchizat axınını dərhal təhdid edir.',
  },
  collateral: {
    termAz: 'Girov (Təminat)',
    definitionAz: 'Kreditin qaytarılmasını təmin etmək və defolt halında kreditoru qorumaq üçün təqdim olunan daşınmaz əmlak, avadanlıq və ya debitor borc təminatıdır.',
    businessMeaningAz: 'Fabrik əmlakını girov qoymaq təcili likvidliyi tez açır, lakin balansı yükləyir və gələcək maliyyələşmə çevikliyini məhdudlaşdırır.',
  },
  covenant: {
    termAz: 'Kredit Kovenantı (Müqavilə Şərti)',
    definitionAz: 'Borcalanın kredit müqaviləsi boyunca riayət etməli olduğu məcburi maliyyə və əməliyyat əmsallarıdır (məsələn, maksimum Borc/EBITDA və ya minimum likvidlik).',
    businessMeaningAz: 'Kovenantın pozulması banklara hələ ödəniş gecikməsə belə krediti vaxtından əvvəl geri çağırmaq və ya limitləri dondurmaq hüququ verir.',
  },
  'credit-rating': {
    termAz: 'Kredit Reytinqi',
    definitionAz: 'Borcalanın kredit etibarlılığının və borc öhdəliklərini vaxtında yerinə yetirmə ehtimalının müstəqil qiymətləndirilməsidir.',
    businessMeaningAz: 'Neqativ izləmə və ya reytinq endirimi borclanma faiz marjalarını dərhal artırır və təchizatçıları ödəniş müddətlərini sərtləşdirməyə vadar edir.',
  },
  'default-risk': {
    termAz: 'Defolt Riski (Ödənişdən İmtina Riski)',
    definitionAz: 'Şirkətin borcları üzrə vaxtı çatan əsas məbləğ və ya faiz ödənişlərini yerinə yetirə bilməməsi ehtimalıdır.',
    businessMeaningAz: 'Qəbul olunan defolt riski artdıqca həm banklar, həm də xammal təchizatçıları əlavə risk mükafatı və ya əvvəlcədən nağd depozit tələb edirlər.',
  },
  'trade-credit': {
    termAz: 'Ticarət Krediti (Möhlətli Təchizat)',
    definitionAz: 'Təchizatçıların şirkətə xammalı bu gün alıb ödənişi rəsmi bank krediti olmadan 30–90 gün sonra etməsinə imkan verməsi ilə yaranan qısamüddətli B2B maliyyələşmədir.',
    businessMeaningAz: 'Ticarət krediti faktiki olaraq faizsiz işçi kapitalıdır; bu etimadın itirilməsi hər xammal partiyasında dərhal nağd pul çıxışı yaradır.',
  },
  'fixed-overhead': {
    termAz: 'Sabit Ümumi Xərclər',
    definitionAz: 'İstehsal həcmi düşdükdə dərhal azalmayan icarə, əsas kommunal/enerji, sığorta və daimi işçi əməkhaqları kimi müntəzəm xərclərdir.',
    businessMeaningAz: 'Ağır sabit xərclərin üzərinə 25% enerji artımı gəldikdə əməliyyat çiyini əksinə işləyir və mənfəət dövriyyədən daha sürətlə sıxılır.',
  },
  'operating-margin': {
    termAz: 'Əməliyyat Mənfəəti Marjası (EBIT Marjası)',
    definitionAz: 'Əməliyyat mənfəətinin (EBIT) ümumi satış gəlirlərinə nisbətidir; faiz və vergidən əvvəl əsas fəaliyyətdən nə qədər mənfəət yaradıldığını ölçür.',
    businessMeaningAz: 'Daralan əməliyyat marjası yüksələn faiz dərəcələrini və ya məzənnə dalğalanmalarını udmaq üçün daha az bufer saxlayır.',
  },
  'break-even-point': {
    termAz: 'Zərərsizlik Nöqtəsi (Başabaş Nöqtəsi)',
    definitionAz: 'Ümumi gəlirlərin ümumi sabit və dəyişən xərclərə bərabər olduğu, yəni şirkətin nə mənfəət, nə də zərər etdiyi kritik satış həcmidir.',
    businessMeaningAz: 'Enerji qiymət şoku zərərsizlik nöqtəsini yuxarı qaldırır; mənfəətli qalmaq üçün ya istehsal səmərəliliyi, ya da qiymət düzəlişi tələb olunur.',
  },
  'esg-financing': {
    termAz: 'ESG / Yaşıl Maliyyələşmə',
    definitionAz: 'Ekoloji, sosial və korporativ idarəetmə (ESG) hədəflərinə və yaşıl transformasiya investisiyalarına bağlı olaraq güzəştli faizlərlə təqdim olunan kredit və fondlardır.',
    businessMeaningAz: 'Yüksək bazar inamı enerji xərclərini azaldan və Avropa alıcılarının loyallığını gücləndirən ucuz yaşıl kapitala çıxış açır.',
  },
  'cost-of-debt': {
    termAz: 'Borclanma Dəyəri',
    definitionAz: 'Şirkətin kredit və istiqrazlar üzrə ödədiyi effektiv faiz dərəcəsidir; faiz xərcləri vergidən çıxıldığı üçün adətən vergidən sonrakı əsasla qiymətləndirilir.',
    businessMeaningAz: 'Baha kommersiya kreditlərini güzəştli EUR yaşıl maliyyələşmə ilə əvəz etmək orta borclanma xərcini azaldır və sərbəst pul axınını artırır.',
  },
  capex: {
    termAz: 'Kapital Xərcləri (CapEx)',
    definitionAz: 'Fabrik avadanlıqları, günəş panelləri və ya istehsal xətləri kimi uzunmüddətli əsas vəsaitlərin alınması və yenilənməsinə yönəldilən investisiya xərcləridir.',
    businessMeaningAz: 'CapEx qısa müddətdə nağd pul çıxışı yaradır, lakin uzunmüddətli məhsuldarlıq gətirir; faiz zirvəsində yüksək gəlirli layihələr seçilməlidir.',
  },
  'commodity-futures': {
    termAz: 'Əmtəə Fyuçers Müqavilələri',
    definitionAz: 'Pambıq kimi xammal əmtəələrinin gələcək tarixdə sabit qiymətlə alqı-satqısını nəzərdə tutan standartlaşdırılmış birja törəmə müqavilələridir.',
    businessMeaningAz: 'Asiya təchizat şoku pambıq qiymətlərini 18% qaldırdıqda istehsalçılar fyuçerslə qiyməti sabitləməli, tərkibi optimallaşdırmalı və ya qiyməti ötürməlidir.',
  },
  'supply-chain-shock': {
    termAz: 'Təchizat Zənciri Şoku',
    definitionAz: 'Məhsul qıtlığı, liman tıxacları və ya geosiyasi məhdudiyyətlər səbəbindən xammal təklifini qəfil daraldan və çatdırılma xərclərini sıçradan xarici şokdur.',
    businessMeaningAz: 'Təchizatçı şaxələndirilməsi və strateji ehtiyat istehsal dayanmalarının qarşısını alır, lakin əlavə stok işçi kapitalını bağlayır.',
  },
  'pass-through-pricing': {
    termAz: 'Xərcin Qiymətə Ötürülməsi',
    definitionAz: 'Xammal, əməkhaqqı və ya tarif artımlarının şirkət tərəfindən müştəri satış qiymətlərinə nə dərəcədə əks etdirilə bilməsidir.',
    businessMeaningAz: 'Tam ötürmə vahid marjanı qoruyur, lakin rəqabətli ixrac bazarlarında müştəri etirazına və sifariş itkisinə səbəb ola bilər.',
  },
  'inflation-accounting': {
    termAz: 'İnflyasiya Mühasibatlığı (İnflyasiya Düzəlişi)',
    definitionAz: 'Yüksək inflyasiya şəraitində qeyri-monetar aktivlərin, ehtiyatların və kapitalın real alıcılıq qabiliyyətini əks etdirməsi üçün qiymət indeksi ilə yenidən hesablanmasıdır.',
    businessMeaningAz: 'Şirkətlərin inflyasiyadan yaranan fiktiv stok mənfəəti üzərindən real nağd vergi ödəməsinin qarşısını alır.',
  },
  'nominal-vs-real': {
    termAz: 'Nominal və Real Dəyər Fərqi',
    definitionAz: 'Nominal göstəricilər cari pul ifadəsini, real göstəricilər isə inflyasiyadan təmizlənmiş həqiqi alıcılıq qabiliyyətini və artımı ifadə edir.',
    businessMeaningAz: '55% inflyasiyada 40% nominal dövriyyə artımı əslində real daralmadır; performans real və sərt valyuta əsasında ölçülməlidir.',
  },
  'tax-shield': {
    termAz: 'Vergi Qalxanı',
    definitionAz: 'Amortizasiya, faiz xərcləri, Ar-Ge güzəştləri və ya inflyasiya düzəlişləri kimi qanuni çıxılmalar hesabına vergi tutulan mənfəətin və nağd vergi çıxışının azaldılmasıdır.',
    businessMeaningAz: 'Amortizasiya və ixrac güzəştlərinin düzgün qurulması aqressiv vergi riskinə girmədən real Sərbəst Pul Axınını qoruyur.',
  },
  'capacity-utilization': {
    termAz: 'İstehsal Gücündən İstifadə Səviyyəsi',
    definitionAz: 'Fabrikin maksimum potensial istehsal gücünün faktiki istifadə olunan faiz göstəricisidir.',
    businessMeaningAz: 'İstifadə səviyyəsi 62%-ə düşdükdə sabit amortizasiya və əsas işçi xərcləri daha az məhsula bölünərək vahid maya dəyərini artırır.',
  },
  'fixed-cost-absorption': {
    termAz: 'Sabit Xərclərin Udulması (Bölüşdürülməsi)',
    definitionAz: 'Sabit istehsal xərclərinin istehsal edilən ümumi məhsul vahidlərinə bölünərək maya dəyərində qarşılanması prosesidir.',
    businessMeaningAz: 'Aşağı həcm udulmayan boş sabit xərc yaradır və xammal qiymətləri sabit qalsa belə ümumi marjanı azaldır.',
  },
  subcontracting: {
    termAz: 'Subpodrat / Fason İstehsal',
    definitionAz: 'Boş istehsal güclərini digər şirkətlərə icarəyə vermək və ya istehsal mərhələlərini kənar icraçılara ötürərək sabit gücü çevik gəlirə çevirməkdir.',
    businessMeaningAz: 'Boş xətləri yerli rəqiblərə açmaq sabit xərcləri tez qarşılayır, lakin keyfiyyət nəzarəti və kommersiya sirri riskləri daşıyır.',
  },
  'cash-conversion-cycle': {
    termAz: 'Nağd Pulun Çevrilmə Dövrü (CCC)',
    definitionAz: 'Xammal və stoka yatırılan nağd pulun satışdan sonra müştəridən yenidən nağd pul kimi yığılmasına qədər keçən günlərin sayıdır (DIO + DSO − DPO).',
    businessMeaningAz: 'ABŞ bazarına çıxış 90 günlük dəniz daşıması əlavə edərək çevrilmə dövrünü uzadır və xarici ticarət maliyyələşməsi tələb edir.',
  },
  'letter-of-credit': {
    termAz: 'Akkreditiv (L/C)',
    definitionAz: 'Beynəlxalq ticarətdə alıcının bankının uyğun yükləmə sənədləri təqdim edildikdə ixracatçıya ödəniş edəcəyinə dair verdiyi bank zəmanətidir.',
    businessMeaningAz: 'Şimali Amerika kimi yeni ixrac bazarında ödəniş riskini aradan qaldırır və münasib bank komissiyası ilə maliyyələşməni asanlaşdırır.',
  },
  'tariff-classification': {
    termAz: 'Gömrük Tarif Təsnifatı (XİFMN / HS Kodu)',
    definitionAz: 'İxrac edilən malların gömrük rüsumlarını, kvotaları və mənşə qaydalarını müəyyənləşdirmək üçün beynəlxalq standart kodlarla təsnif edilməsidir.',
    businessMeaningAz: 'ABŞ gömrüyündə səhv tarif kodu və ya natamam mənşə sənədi cərimələrə, yükün saxlanmasına və ağır gecikmələrə yol açır.',
  },
  'equity-dilution': {
    termAz: 'Səhm Payının Seyrəlməsi (Dilüsiya)',
    definitionAz: 'Yeni investorlara və ya birgə müəssisə tərəfdaşlarına səhm buraxılması nəticəsində mövcud səhmdarların mülkiyyət və səs faizinin azalmasıdır.',
    businessMeaningAz: 'Təchizatçıya 20% pay vermək borclanmadan nağd sıxıntını azaldır, lakin gələcək dəyər artımını və idarəetmə təsirini daimi paylaşır.',
  },
  'corporate-governance': {
    termAz: 'Korporativ İdarəetmə',
    definitionAz: 'Şirkətin necə idarə olunduğunu və nəzarət edildiyini tənzimləyən müşahidə şurası, səs hüquqları, balans-nəzarət və şəffaflıq sistemidir.',
    businessMeaningAz: 'İnstitusional investorlar və fondlar təsadüfi veto mübahisələri əvəzinə müstəqil və şəffaf korporativ idarəetməyə daha yüksək qiymət verirlər.',
  },
  'transfer-pricing': {
    termAz: 'Transfer Qiymətqoyması',
    definitionAz: 'Əlaqəli şirkətlər və ya birgə müəssisə tərəfləri arasında mal və xidmət qiymətlərinin bazar prinsiplərinə (arm’s-length) uyğun müəyyən edilməsidir.',
    businessMeaningAz: 'Əlaqəli tərəflər arasında bazar kənarı xammal qiymətləri ağır vergi yoxlaması cərimələrinə və tərəfdaş mübahisələrinə səbəb olur.',
  },
  cbam: {
    termAz: 'Sərhəddə Karbon Tənzimləməsi (CBAM)',
    definitionAz: 'Avropa İttifaqının idxal mallarına istehsal prosesindəki karbon emissiyalarına görə sərhəd karbon rüsumu tətbiq edən ticarət mexanizmidir.',
    businessMeaningAz: 'Avropaya satan ixracatçılar üçün təsdiqlənmiş karbonsuzlaşma rəqabət gücünü siləcək 9%-lik sərhəd vergisindən qaçmağın yeganə yoludur.',
  },
  'scope-3-emissions': {
    termAz: '3-cü Səviyyə Emissiyaları (Dəyər Zənciri)',
    definitionAz: 'Şirkətin birbaşa nəzarətindən kənarda — xammal əkinçiliyi, iplik istehsalı və logistika boyunca yaranan dolayı istixana qazı emissiyalarıdır.',
    businessMeaningAz: 'Avropa moda brendləri təchizatçılarının 3-cü səviyyə emissiyalarını hesabat verməlidir; sertifikatlı yaşıl fabriklər üstünlük qazanır.',
  },
  'green-capex': {
    termAz: 'Yaşıl Kapital Xərcləri (Green CapEx)',
    definitionAz: 'Damüstü günəş enerjisi, suyun təkrar emalı və enerji səmərəli avadanlıqlara yönəldilən davamlılıq investisiyalarıdır.',
    businessMeaningAz: 'Bu gün nağd pul tələb edir, lakin düşən enerji hesabları, CBAM azadolması və geri qaytarılmayan qrantlarla özünü tez doğruldur.',
  },
  'distressed-asset': {
    termAz: 'Çətinlikdə Olan Aktiv (Endirimli Aktiv)',
    definitionAz: 'Sahibinin likvidlik böhranı və ya müflisləşmə təzyiqi altında olması səbəbindən real əvəzetmə dəyərindən xeyli ucuz satılan zavod və ya avadanlıqdır.',
    businessMeaningAz: 'Tsikl-əleyhinə satınalmalar güclü balanslı şirkətlərə müasir dəzgahları çox ucuz almağa imkan verir — borc yükünü aşırı artırmamaq şərti ilə.',
  },
  'vertical-integration': {
    termAz: 'Şaquli İnteqrasiya',
    definitionAz: 'Təchizat zəncirinin yuxarı (toxuculuq, iplik) və ya aşağı (paylama, pərakəndə) mərhələlərini şirkət daxilinə alaraq nəzarəti genişləndirmək strategiyasıdır.',
    businessMeaningAz: 'Toxuculuq fabrikinə sahib olmaq təchizatçı marjasını daxilə gətirir və müddətləri qısaldır, lakin sabit kapital intensivliyini artırır.',
  },
  synergy: {
    termAz: 'Sinerji (Birləşmə Dəyər Artımı)',
    definitionAz: 'İki müəssisənin birləşməsindən ayrı-ayrılıqda yarada biləcəklərindən artıq əldə edilən əlavə xərc qənaəti və ya gəlir artımıdır.',
    businessMeaningAz: 'M&A əməliyyatlarında ortaq alış və ümumi xərc qənaəti kimi xərc sinerjiləri nikbin gəlir sinerjilərindən daha etibarlıdır.',
  },
  'tax-audit': {
    termAz: 'Vergi Yoxlaması (Auditi)',
    definitionAz: 'Vergi orqanlarının şirkətin maliyyə qeydlərini, məzənnə fərqi gəlirlərini, çıxılmalarını və bəyannamələrini qanunvericiliyə uyğunluq baxımından rəsmi yoxlamasıdır.',
    businessMeaningAz: 'Kiçik mübahisələri tez razılaşdırmaq çox vaxt dondurulmuş iri ƏDV qaytarmalarını açır; uzun məhkəmələr isə qeyri-müəyyənlik yaradır.',
  },
  'deferred-tax-asset': {
    termAz: 'Təxirə Salınmış Vergi Aktivi (DTA)',
    definitionAz: 'Keçmiş zərərlər və ya mühasibat-vergi zamanlama fərqlərindən yaranan və gələcək dövrlərdə nağd vergi ödənişini azaldacaq balans aktividir.',
    businessMeaningAz: 'Bu gün balans kapitalını dəstəkləyir, lakin yalnız şirkət gələcəkdə kifayət qədər vergi tutulan mənfəət yaratdıqda real nağd dəyərə çevrilir.',
  },
  'vat-rebate': {
    termAz: 'İxrac ƏDV Geri Qaytarması',
    definitionAz: 'İxrac mallarının istehsalında istifadə olunan yerli xammal, enerji və xidmətlər üzrə ödənilmiş ƏDV-nin vergi orqanı tərəfindən ixracatçıya geri qaytarılmasıdır.',
    businessMeaningAz: 'Gecikən ƏDV qaytarmaları dövlətə verilmiş faizsiz kredit kimidir; onların tez açılması dərhal işçi kapitalı yaradır.',
  },
  reer: {
    termAz: 'Real Effektiv Valyuta Məzənnəsi (REVM)',
    definitionAz: 'Ölkə valyutasının əsas ticarət tərəfdaşlarının valyuta səbətinə qarşı nisbi inflyasiya fərqlərindən təmizlənmiş çəkili orta dəyəridir.',
    businessMeaningAz: 'Daxili inflyasiya məzənnə artımını aşdıqda REVM bahalaşır; yerli əməkhaqqı xərcləri EUR/USD ifadəsində artaraq ixracatçının rəqabət gücünü sıxır.',
  },
  'monetary-easing': {
    termAz: 'Pul-Kredit Yumşaldılması',
    definitionAz: 'İnflyasiya soyumağa başladıqda borclanma xərclərini azaltmaq və iqtisadi fəallığı dəstəkləmək üçün Mərkəzi Bankın uçot dərəcəsini endirməsidir.',
    businessMeaningAz: 'Böhrandan çıxan şirkətlərə baha qısamüddətli kreditləri daha uzunmüddətli və ucuz borclarla yenidən maliyyələşdirmək imkanı yaradır.',
  },
  refinancing: {
    termAz: 'Yenidən Maliyyələşdirmə (Refinansman)',
    definitionAz: 'Mövcud borc öhdəliklərinin daha aşağı faizli, daha uzun müddətli və ya daha əlverişli kovenantlı yeni kreditlə əvəz edilməsidir.',
    businessMeaningAz: 'Faiz endirimi tsiklində borc müddətlərini uzatmaq illik faiz yükünü kəskin azaldır və yaxın ödəniş divarlarını aradan qaldırır.',
  },
  'inventory-turnover': {
    termAz: 'Ehtiyatların Dövriyyə Sürəti',
    definitionAz: 'Satışların maya dəyərinin orta ehtiyatlara nisbətidir; şirkətin anbar ehtiyatlarını bir dövrdə neçə dəfə satıb yenilədiyini ölçür.',
    businessMeaningAz: 'Yüksək dövriyyə sürəti anbarda bağlı qalan işçi kapitalını azad edir və mövsümi moda endirimi riskini azaldır.',
  },
  'deadstock-write-off': {
    termAz: 'Hərəkətsiz Ehtiyatın Silinməsi (Dəyərdən Düşmə)',
    definitionAz: 'Satılmayan, köhnəlmiş və ya mövsümdən çıxmış ehtiyatların balans dəyərinin xalis satış dəyərinə endirilərək zərər yazılmasıdır.',
    businessMeaningAz: 'Sürətli modada yanlış proqnozla artıq istehsal etmək böyük endirimlərlə təmizləmə zamanı həm nağd pulu, həm də ümumi mənfəəti əridir.',
  },
  'just-in-time': {
    termAz: 'Tam Vaxtında İstehsal (JIT)',
    definitionAz: 'Xammalın və kiçik istehsal partiyalarının real vaxtlı müştəri sifarişləri ilə sinxronlaşdırılaraq minimum anbar ehtiyatı ilə idarə olunduğu modeldir.',
    businessMeaningAz: 'Anbar xərclərini və satılmayan ehtiyat zərərini kəskin azaldır, 2 həftəlik sürətli Avropa sifarişlərinə uyğunlaşmanı təmin edir.',
  },
  'ev-ebitda-multiple': {
    termAz: 'EV/EBITDA Qiymətləndirmə Əmsalı',
    definitionAz: 'Müəssisə Dəyərinin (Bazar Dəyəri + Xalis Borc) EBITDA-ya nisbətidir; özəl kapital fondları və M&A alıcıları üçün əsas qiymətləndirmə meyarıdır.',
    businessMeaningAz: 'Güclü korporativ idarəetmə, yaşıl sertifikat və aşağı risk qiymətləndirmə əmsalını böyüdür; eyni EBITDA daha yüksək satış qiyməti gətirir.',
  },
  'due-diligence': {
    termAz: 'Maliyyə və Hüquqi Audit (Due Diligence)',
    definitionAz: 'Potensial investor və ya alıcıların sövdələşmədən əvvəl şirkətin maliyyə hesabatlarını, vergi uyğunluğunu, müqavilələrini və risklərini ətraflı yoxlamasıdır.',
    businessMeaningAz: 'Təmiz mühasibatlıq, həll edilmiş vergi məsələləri və şəffaf məzənnə nəzarəti due diligence prosesini sürətləndirir.',
  },
  'minority-stake': {
    termAz: 'Azlıq Səhm Payı',
    definitionAz: 'Səsvermə hüquqlarının 50%-dən azını təmsil edən, adətən müşahidə şurası təmsilçiliyi və investor qorumaları ilə müşayiət olunan mülkiyyət payıdır.',
    businessMeaningAz: 'Avropa özəl kapital fonduna 40% strateji pay satmaq təsisçilərin əsas nəzarətini qoruyarkən inkişaf kapitalı və qlobal şəbəkə gətirir.',
  },
  roic: {
    termAz: 'İnvestisiya Edilmiş Kapitalın Gəlirliliyi (ROIC)',
    definitionAz: 'Vergidən sonrakı xalis əməliyyat mənfəətinin (NOPAT) investisiya edilmiş kapitala nisbətidir; şirkətin kapitalı iqtisadi mənfəətə çevirmə səmərəliliyini ölçür.',
    businessMeaningAz: 'Şirkət yalnız ROIC kapital dəyərini (WACC) üstələdikdə həqiqi səhmdar dəyəri yaradır; əks halda böyümə dəyər dağıdır.',
  },
  'dividend-payout-ratio': {
    termAz: 'Dividend Ödəniş Əmsalı',
    definitionAz: 'Şirkətin xalis mənfəətinin yenidən investisiya əvəzinə nağd dividend şəklində səhmdarlara bölüşdürülən faiz payıdır.',
    businessMeaningAz: 'Balanslı dividend siyasəti şirkəti likvidlik buferindən məhrum etmədən səhmdarları mükafatlandırır və maliyyə yetkinliyi siqnalı verir.',
  },
  'sustainable-growth-rate': {
    termAz: 'Davamlı Artım Dərəcəsi (SGR)',
    definitionAz: 'Şirkətin borc yükünü artırmadan və yeni səhm buraxmadan yalnız bölüşdürülməmiş mənfəətlə maliyyələşdirə biləcəyi maksimum illik artım sürətidir.',
    businessMeaningAz: 'Davamlı artım sürətindən daha sürətlə böyümək əlavə borclanma və ya kapital cəlbi tələb edir; şuralar dividend və investisiya tarazlığını SGR ilə qurur.',
  },
  'margin-call': {
    termAz: 'Təminat Tamamlama Çağırışı (Margin Call)',
    definitionAz: 'Açıq törəmə müqavilələrində bazar dəyişkənliyi və ya yenidən qiymətləndirmə zərəri artdıqda bankın əlavə nağd pul və ya girov tələb etməsidir.',
    businessMeaningAz: 'İqtisadi cəhətdən düzgün hedcinq belə ixrac ödənişi gəlmədən kəskin məzənnə hərəkəti baş verərsə qısamüddətli likvidlik təzyiqi yarada bilər.',
  },
  'derivative-collateral': {
    termAz: 'Törəmə Alət Təminatı',
    definitionAz: 'Forvard, svop və ya opsion müqavilələrindəki bazar qiymətləndirmə riskini örtmək üçün tərəf-müqabil banka qoyulan nağd pul, istiqraz və ya limit təminatıdır.',
    businessMeaningAz: 'Banklarla əlverişli təminat hədləri razılaşdırmaq dəyişkən həftələrdə əməliyyat nağd pulunun bloklanmasının qarşısını alır.',
  },
  'counterparty-risk': {
    termAz: 'Tərəf-Müqabil Riski',
    definitionAz: 'Maliyyə müqaviləsində, törəmə əməliyyatda və ya ticarət sazişində qarşı tərəfin ödəniş və ya çatdırılma öhdəliyini yerinə yetirməməsi riskidir.',
    businessMeaningAz: 'Valyuta hedcinqini bir neçə birinci dərəcəli bank arasında bölmək tək bankdan asılılığı və tərəf-müqabil riskini azaldır.',
  },
  'labor-productivity': {
    termAz: 'Əmək Məhsuldarlığı',
    definitionAz: 'İşlənən hər saat və ya hər işçi başına yaradılan məhsul həcmi və ya əlavə dəyər göstəricisidir.',
    businessMeaningAz: 'Mükafatları ölçülə bilən əmək məhsuldarlığına bağlamaq sabit əməkhaqqı bazasını şişirtmədən işçiləri motivasiya etməyə imkan verir.',
  },
  'profit-sharing': {
    termAz: 'Mənfəətdə İştirak (Nəticəyə Əsaslanan Bonus)',
    definitionAz: 'İllik mənfəətin və ya hədəf üzərində performansın müəyyən hissəsinin işçilərə dəyişən mükafat kimi bölüşdürülməsi modelidir.',
    businessMeaningAz: 'Daimi əsas maaş artımlarından fərqli olaraq mənfəətdə iştirak durğunluq dövrlərində avtomatik tənzimlənir və kollektivin maraqlarını şirkətlə uzlaşdırır.',
  },
  'unit-labor-cost': {
    termAz: 'Vahid Məhsula Düşən Əmək Xərci',
    definitionAz: 'Ümumi əməkhaqqı xərclərinin istehsal olunan ümumi məhsul sayına nisbətidir; maaş artımı ilə məhsuldarlıq arasındakı xalis tarazlığı göstərir.',
    businessMeaningAz: 'Avtomatlaşdırma və təlim məhsuldarlığı yetərincə artırsa, maaşlar yüksəlsə belə vahid əmək xərci sabit qala və ixrac marjası qoruna bilər.',
  },
  'revenue-recognition': {
    termAz: 'Gəlirin Tanınması (IFRS 15)',
    definitionAz: 'Satış gəlirinin maliyyə hesabatlarında tam olaraq nə vaxt (adətən mal üzərində nəzarət alıcıya keçdikdə) qeydə alınacağını müəyyən edən mühasibat standartıdır.',
    businessMeaningAz: 'Çatdırılma əsaslı müqavilələrdə Qırmızı dəniz gecikməsi mallar fabrikdən çıxsa belə gəlirin növbəti rübə keçməsinə səbəb olur.',
  },
  incoterms: {
    termAz: 'Beynəlxalq Çatdırılma Şərtləri (FOB / CIF)',
    definitionAz: 'Beynəlxalq ticarətdə daşıma xərci, sığorta və nəqliyyat riskinin satıcıdan alıcıya hansı nöqtədə keçdiyini tənzimləyən ICC qaydalarıdır.',
    businessMeaningAz: 'Müqavilələri FOB şərtinə yaxınlaşdırmaq dəniz gecikməsi və fraxt artımı riskini alıcıya ötürür, gəlirin yerli limanda tanınmasını sürətləndirir.',
  },
  'supply-chain-bottleneck': {
    termAz: 'Təchizat Zənciri Darboğazı',
    definitionAz: 'Liman sıxlığı, dəniz marşrutu tıxacı və ya istehsal məhdudiyyəti səbəbindən ümumi çatdırılma axınını ləngidən tıxanma nöqtəsidir.',
    businessMeaningAz: 'Avropaya quru/intermodal daşımaya keçmək dəniz darboğazını aşaraq mağaza müddətlərini qoruyur, lakin vahid logistika xərcini artırır.',
  },
  'operational-risk': {
    termAz: 'Əməliyyat Riski',
    definitionAz: 'Daxili proses xətaları, kiberhücumlar, ERP dayanmaları, insan səhvi və ya xarici kəsintilər nəticəsində yaranan birbaşa və dolayı zərər riskidir.',
    businessMeaningAz: 'Rüb bağlanışında 72 saatlıq ERP kiberhücumu gömrük fakturalamasını dayandıra, yığımları gecikdirə və bank etimadını zədələyə bilər.',
  },
  'business-continuity': {
    termAz: 'Biznesin Davamlılığı Planı (BCP)',
    definitionAz: 'Kiberhücum, fəlakət və ya sistem nasazlığı zamanı kritik əməliyyatların fasiləsiz davamını təmin edən ehtiyat nüsxə və bərpa prosedurlarıdır.',
    businessMeaningAz: 'Dəyişdirilməz bulud ehtiyatlarına investisiya tək bir fidyə ödənişi və ya dayanan ixrac həftəsinin zərərindən qat-qat ucuzdur.',
  },
  'internal-controls': {
    termAz: 'Daxili Nəzarət Sistemləri',
    definitionAz: 'Aktivləri qorumaq, sui-istifadənin qarşısını almaq və maliyyə hesabatlarının etibarlılığını təmin etmək üçün qurulan səlahiyyət bölgüsü və audit mexanizmləridir.',
    businessMeaningAz: 'Güclü daxili nəzarət sistemləri IPO hazırlığı və institusional özəl kapital auditi (due diligence) üçün məcburi şərtdir.',
  },
  'export-subsidy': {
    termAz: 'İxrac Subsidiyası / Dövlət Qrantı',
    definitionAz: 'Beynəlxalq rəqabət qabiliyyətini artırmaq üçün dövlət tərəfindən verilən yaşıl sertifikatlaşdırma, Ar-Ge və ya sərgi dəstəyi qrantlarıdır.',
    businessMeaningAz: 'Yaşıl ixrac qrantlarından proaktiv yararlanmaq borclanmadan investisiyanın geri ödəniş müddətini qısaldır və gəlirliliyi yüksəldir.',
  },
  'non-dilutive-capital': {
    termAz: 'Payı Seyrəltməyən Kapital (Qrant / Subsidiya)',
    definitionAz: 'Şirkətin səhm payı vermədən və borc öhdəliyi götürmədən pul axınını gücləndirən dövlət qrantı, subsidiya və təşviq vəsaitləridir.',
    businessMeaningAz: 'İstənilən balans üçün ən keyfiyyətli kapitaldır: sıfır faiz xərci, sıfır qaytarma riski və sıfır səhm seyrəlməsi.',
  },
  'net-present-value': {
    termAz: 'Xalis Cari Dəyər (NPV)',
    definitionAz: 'Layihənin gələcək pul axınlarının kapital dəyəri ilə bu günə diskontlaşdırılmış cəmindən ilkin investisiya məbləğinin çıxılması ilə alınan dəyərdir.',
    businessMeaningAz: '30%-lik geri qaytarılmayan ixrac subsidiyası ilkin xərci azaldaraq yaşıl layihələri güclü müsbət NPV-li investisiyaya çevirir.',
  },
  'cds-spread': {
    termAz: 'CDS Spredi (Kredit Defolt Svopu)',
    definitionAz: 'Ölkə və ya şirkət borcunun defoltuna qarşı sığorta haqqını baza bəndi ilə göstərən və ölkə risk mükafatının real vaxt barometri olan göstəricidir.',
    businessMeaningAz: 'Ölkə CDS-i 150 baza bəndi düşdükdə xarici banklar aparıcı ixracatçıların xarici borclanma faiz marjalarını dərhal azaldır.',
  },
  'sovereign-risk': {
    termAz: 'Suveren Risk (Ölkə Riski)',
    definitionAz: 'Ölkənin makroiqtisadi sabitliyi və xarici öhdəliklərini yerinə yetirmə qabiliyyəti ilə bağlı riskdir; yerli şirkətlərin xarici borclanma xərcində alt hədd yaradır.',
    businessMeaningAz: 'Borcsuz ixracatçı belə xarici maliyyələşmədə ölkə risk mükafatı ödəyir; ölkə reytinqinin yüksəlməsi ucuz qlobal kapital qapısını açır.',
  },
  'yield-spread': {
    termAz: 'Gəlirlilik Fərqi (Faiz Spredi)',
    definitionAz: 'Şirkət borclanma faizi ilə risksiz istiqraz (məsələn, ABŞ Xəzinəsi və ya Almaniya Bund) gəlirliliyi arasındakı fərqdir; kredit və likvidlik riskini əks etdirir.',
    businessMeaningAz: 'Reytinq artımı dövründə daralan faiz spredləri təcrübəli maliyyə direktorlarına uzunmüddətli münasib kredit xətlərini bağlamaq imkanı verir.',
  },
};
