import type { ScenarioAzOverlay } from './azOverlay';

export const AZ_SCENARIO_1: ScenarioAzOverlay = {
  title: 'Məzənnə Şoku və Tekstil İxracatçısı Böhranı',
  subtitle:
    'Çoxillik məzənnə şokları, şaxələnən strategiyalar, dinamik bazar böhranları və rüblük kapital bölgüsü boyunca ixracatçı şirkəti idarə edin.',
  role: 'CFO · Orta Ölçülü Tekstil İxracatçısı',
  companyContext:
    'Anatolia Apparel A.Ş. xam pambığı USD ilə idxal edir, hazır geyim məhsullarını Avropaya 60 gün möhlətlə EUR-la ixrac edir, əməkhaqqı və ümumi xərcləri isə TRY ilə ödəyir.',
  difficultyAz: 'Orta Səviyyə',
  scoreLabel: '3 İllik CFO Balı',
  metricLabels: {
    liquidity: { az: 'Likvidlik', shortAz: 'LİK' },
    profitability: { az: 'Mənfəətlilik', shortAz: 'MƏN' },
    marketTrust: { az: 'Bazar İnamı', shortAz: 'İNAM' },
    risk: { az: 'Risk Səviyyəsi', shortAz: 'RİSK', collapseHintAz: '100 = Çöküş' },
  },
  macroIndicators: {
    usdTry: { label: 'USD/TRY Məzənnəsi', shortLabel: 'USD/TRY' },
    policyRate: { label: 'Uçot Dərəcəsi', shortLabel: 'UÇOT', suffix: '%' },
    debtToEquity: { label: 'Borc / Kapital', shortLabel: 'B/K', suffix: 'x' },
    orderBacklogMonths: { label: 'Sifariş Portfeli', shortLabel: 'SİFARİŞ', suffix: ' ay' },
  },
  quarterThemes: {
    1: 'Məzənnə Dəyişkənliyi və Çarpaz Məzənnə Təzyiqi',
    2: 'İşçi Kapitalı Sıxıntısı və Əməkhaqqı Artımı',
    3: 'Avropa Resessiyası və Müştəri Danışıqları',
    4: 'Mərkəzi Bankın 500 bp Artımı və 1-ci İl Auditi',
    5: 'Strateji Dönüşün İcrası (2-ci İl Açılışı)',
    6: 'Avropa Sərhəd Karbon Vergisi (CBAM) Şoku',
    7: 'Rəqibin Müflisləşməsi və Satınalma Fürsəti',
    8: '2-ci İl Vergi Yoxlaması və Transfer Qiymətqoyması',
    9: 'Pul-Kredit Siyasətində Dönüş və Real Məzənnə Təzyiqi',
    10: 'Təchizat Zənciri Avtomatlaşdırması və Süni İntellekt',
    11: 'Strateji Qiymətləndirmə və İnvestisiya Təklifi',
    12: 'Yekun Ümumi Yığıncaq — 3 İllik Mandat',
  },
  coreEvents: {
    'y1-q1-fx-shock': {
      title: 'Məzənnə Dəyişkənliyi və Çarpaz Məzənnə Sıxışması',
      situation:
        'Gecəlik makro təlatüm USD/TRY məzənnəsində qəfil 12% sıçrayışa səbəb olarkən EUR/USD pariteti enir. USD ilə pambıq hesablarınız dərhal artaraq kəskin [[fx-exposure|Məzənnə Riski]] yaradır; EUR ixrac debitor borclarının yığımına isə hələ 60 gün var.',
      marketSignal: 'USD/TRY +12.0% (38.30) · EUR/USD -3.2% · 60G EUR Debitor Açıq',
      choices: {
        'q1-a': {
          title: 'Bankla Forvard Müqaviləsi bağlayaraq USD xərcini sabitlə',
          description:
            'Gələcək pambıq idxalını [[fx-hedging|Məzənnə Riskindən Qorunma]] ilə təmin etmək üçün 90 günlük [[forward-contract|Forvard Müqaviləsi]] imzala.',
          feedback:
            'Qeyri-müəyyənliyi azaldır və əlavə devalvasiyaya qarşı marjanı qoruyur, lakin bank komissiyası qısamüddətli nağdı azaldır.',
          balanceSheetNote:
            'Balansdankənar törəmə hedcinq mənfəət dəyişkənliyini endirir və bank etimadını gücləndirir.',
        },
        'q1-b': {
          title: 'Nağd ehtiyatlarla Spot Bazarda dərhal pambıq al',
          description:
            'USD/TRY daha da yüksəlmədən [[spot-market|Spot Bazarda]] nağd ehtiyatlarla xam pambıq stokunu əvvəlcədən al.',
          feedback:
            'Bu partiyada məzənnə riskini aradan qaldırır, lakin ilin lap əvvəlində işçi kapitalını təhlükəli şəkildə əridir.',
          balanceSheetNote:
            'Nağd pul birbaşa ehtiyata çevrilir — ümumi aktiv sabit qalır, lakin təcili likvidlik əmsalı kəskin düşür.',
        },
        'q1-c': {
          title: 'Açıq mövqedə qal və məzənnənin sabitləşməsini gözlə',
          description:
            'Hedcinq xərcindən yayınaraq [[fx-exposure|Məzənnə Riskini]] açıq saxla və sıçrayışın müvəqqəti olduğuna ümid et.',
          feedback:
            'Valyuta bərpasına spekulyasiya etmək məzənnə yüksək qaldıqca balansı ağır marja itkisinə məruz qoyur.',
          balanceSheetNote:
            'Qorunmasız məzənnə zərərləri birbaşa maya dəyərini artırır və zəif risk nəzarəti siqnalı verir.',
        },
      },
    },
    'y1-q2-wage-hike': {
      title: 'İşçi Kapitalı Sıxışması və İldaxili Əməkhaqqı Artımı',
      situation:
        'Daxili inflyasiya gözlənilməz 30%-lik minimum əməkhaqqı artımına yol açır. Fabrik əməkhaqqı və sosial ödənişlərə 10 gün qalıb; EUR fakturaları hələ ödənilmədiyindən kəskin [[working-capital|İşçi Kapitalı]] boşluğu və [[liquidity-crunch|Likvidlik Sıxışması]] yaranıb.',
      marketSignal: 'Əməkhaqqı +30% · Ödənişə 10 Gün · TRY Kredit Faizi ~48%',
      choices: {
        'q2-a': {
          title: '60 günlük EUR ixrac fakturalarına 4% endirimlə Faktorinq et',
          description:
            'Yeni TRY bank borcu götürmədən Avropa debitor borclarını dərhal nağda çevirmək üçün ixrac [[factoring|Faktorinqindən]] istifadə et.',
          feedback:
            'Əməkhaqqı üçün dərhal valyuta əsaslı likvidlik təmin edir, lakin 4% diskont xalis marjanı azaldır.',
          balanceSheetNote:
            'Borc/Kapital əmsalını şişirtmədən debitor borclarını nağd pula çevirərək pul dövriyyəsini sürətləndirir.',
        },
        'q2-b': {
          title: 'Yüksək faizli qısamüddətli TRY kommersiya krediti götür',
          description:
            'Fakturalara toxunmadan əməkhaqqı boşluğunu örtmək üçün dəyişən faizli [[short-term-debt|Qısamüddətli Borc]] çək.',
          feedback:
            'Nağd sıxıntını tez həll edir və bazar nüfuzunu qoruyur, lakin yüksək dəyişən TRY faizləri gələcək faiz artımlarına həssaslıq yaradır.',
          balanceSheetNote:
            'Nağdı dərhal artırır, lakin qısamüddətli öhdəlikləri və faiz yükünü kəskin böyüdür.',
        },
        'q2-c': {
          title: 'Təchizatçı ödənişlərini 30 gün təxirə sal',
          description:
            'Kredit götürmədən əməkhaqqı nağdını qorumaq üçün yerli boya və qablaşdırma təchizatçılarına ödənişləri 30 gün gecikdir.',
          feedback:
            'Görünən faiz xərci olmadan nağdı saxlayır, lakin birtərəfli gecikmə təchizatçı inamını dağıdır və növbəti rübdə keyfiyyət riski doğurur.',
          balanceSheetNote:
            'Kreditor ödəniş müddətini (DPO) süni uzatmaq təchizat zəncirində ticarət krediti nüfuzunu zədələyir.',
        },
      },
    },
    'y1-q3-client-negotiation': {
      title: 'Avropa Resessiyası və Əsas Müştəri Qiymət Təzyiqi',
      situation:
        'İllik dövriyyənizin 35%-ni təşkil edən əsas Alman pərakəndə müştəriniz Avropa resessiyasını əsas gətirərək 5% endirim tələb edir, əks halda sifarişləri Vyetnama köçürəcəyini bildirir. Yüksək [[price-elasticity|Qiymət Elastikliyi]] fonunda bu həcmi itirmək [[economies-of-scale|Miqyas İqtisadiyyatınızı]] poza bilər.',
      marketSignal: 'Əsas Müştəri: 35% Gəlir · Vyetnam Təklifi: -6% · AB PMI 46.8',
      consequences: {
        'q3-consequence-delayed-suppliers': {
          title: 'Keçmiş Qərar Təsiri: Keyfiyyətsiz Boya Partiyası Cəriməsi',
          description:
            'Q2-də təchizatçı ödənişlərini gecikdirdiyiniz üçün boya təchizatçısı aşağı keyfiyyətli xammal göndərdi və Alman müştəri danışıqlarından əvvəl keyfiyyət cəriməsi yarandı.',
        },
      },
      choices: {
        'q3-a': {
          title: '12 aylıq həcm zəmanəti qarşılığında 5% endirimi qəbul et',
          description:
            'Fabrikin [[economies-of-scale|Miqyas İqtisadiyyatını]] qorumaq üçün məcburi illik sifariş öhdəliyi qarşılığında 5% güzəşt ver.',
          feedback:
            '2-ci il boyu fabrik yüklənməsini təmin edir və Avropanın əsas alıcısı ilə uzunmüddətli etimadı gücləndirir.',
          balanceSheetNote:
            'Ümumi marjanı bir qədər daraldır, lakin 12 aylıq gəlir sabitliyi və sabit xərc örtüyünü qoruyur.',
        },
        'q3-b': {
          title: 'Endirimi rədd et və vahid marjanı qoru',
          description:
            'Müştərinin Asiya logistika gecikməsinə risk etməyəcəyini güman edərək vahid [[contribution-margin|Töhfə Marjasını]] qorumaq üçün endirimi tam rədd et.',
          feedback:
            'Qalan kiçik sifarişlərdə marjanı qoruyur, lakin alıcı əsas mövsüm kolleksiyasını Vyetnama keçirir və xətlər boş qalır.',
          balanceSheetNote:
            'Yüksək qiymət elastikliyi sərt qiymətqoymanı cəzalandırır; daralan sifariş portfeli pul axınını zəiflədir.',
        },
        'q3-c': {
          title: 'Ödəniş müddətini 60 gündən 15 günə endirmək şərtilə 3% endirim təklif et',
          description:
            'Həm [[contribution-margin|Töhfə Marjasını]] qoruyan, həm də pul dövriyyəsini sürətləndirən 15 günlük ödəniş qarşılığında 3% endirim razılaşdır.',
          feedback:
            'Klassik CFO addımı: qiymətdən 3% güzəşt edib debitor yığımını 45 gün qısaltmaq böyük işçi kapitalı azad edir.',
          balanceSheetNote:
            'Debitor borclarını və məzənnə riski pəncərəsini kəskin kiçildir; maliyyə qənaəti 3% endirimi artıqlaması ilə örtür.',
        },
      },
    },
    'y1-q4-rate-hike-audit': {
      title: 'Mərkəzi Bankın 500 bp Faiz Artımı və 1-ci İl Auditi',
      situation:
        'İnflyasiyanı cilovlamaq üçün Mərkəzi Bank uçot dərəcəsini 500 baza bəndi artıraraq 50%-ə çatdırır ([[monetary-tightening|Pul-Kredit Sərtləşdirilməsi]]). Bank kredit xətləri donur, [[cost-of-capital|Kapital Dəyəri]] zirvəyə qalxır və auditorlar [[solvency|Ödəmə Qabiliyyətinizi]] və [[leverage|Maliyyə Çiyininizi]] yoxlayır.',
      marketSignal: 'Uçot Dərəcəsi +500 bp (50.0%) · Kredit Limitləri Dondu · Audit',
      consequences: {
        'q4-consequence-try-loan': {
          title: 'Keçmiş Qərar Təsiri: Dəyişən Faizli TRY Kreditin Yenidən Qiymətləndirilməsi',
          description:
            'Q2-də dəyişən faizli TRY krediti götürdüyünüz üçün 500 bp faiz artımı kredit ödənişlərinizi dərhal bahalaşdırdı — likvidlik və mənfəətlilik ağır zərbə aldı.',
        },
      },
      choices: {
        'q4-a': {
          title: 'CapEx-i dondur və 2-ci il üçün aqressiv borc azaltmasına keç',
          description:
            'Vacib olmayan [[capex|Kapital Xərclərini]] dayandır, [[free-cash-flow|Sərbəst Pul Axınını]] önə çək və [[leverage|Maliyyə Çiyinini]] endir.',
          feedback:
            'Kredit donmasına qarşı balansı möhkəmləndirir, auditor və bankların tam etimadını qazanır.',
          balanceSheetNote:
            'Borcun azaldılması Borc/EBITDA əmsalını yaxşılaşdırır və çətin dövrdə nağd buferi qoruyur.',
        },
        'q4-b': {
          title: 'Şimali Amerika USD alıcılarına aqressiv ixrac açılımı et',
          description:
            'Pambıq idxalındakı [[fx-exposure|Məzənnə Riskini]] təbii yolla tarazlayacaq USD gəlir yaratmaq üçün ABŞ bazarına sərmayə qoy.',
          feedback:
            'Yüksək riskli böyümə: Şimali Amerika müştəriləri EBITDA potensialını artırır və təbii USD hedcinqi yaradır, lakin nağdı sürətlə azaldır.',
          balanceSheetNote:
            'Yüksək kapital dəyəri dövründə nağd çıxışını artırır, əvəzində coğrafi şaxələnmə qazandırır.',
        },
        'q4-c': {
          title: 'Təchizatçılarla səhm / birgə müəssisə (JV) strukturu qur',
          description:
            'Əsas yerli iplik təchizatçılarını strateji tərəfdaş et; kiçik mənfəət payı müqabilində zəmanətli xammal krediti və aşağı [[leverage|Borc Yükü]] əldə et.',
          feedback:
            'Yaradıcı balans mühəndisliyi: bank borcu olmadan işçi kapitalını rahatladır, lakin 2-ci il üçün idarəetmə mürəkkəbliyi yaradır.',
          balanceSheetNote:
            'Baha bank kreditini strateji kapital uyğunlaşması ilə əvəz edərək ödəmə qabiliyyətini gücləndirir.',
        },
      },
    },
    'y2-q5-conservative-idle-capacity': {
      title: 'Boş İstehsal Gücü Dilemması',
      situation:
        '1-ci ildə investisiyaları dondurmanız nağdı qorudu, lakin fabrikin [[capacity-utilization|İstehsal Gücündən İstifadə Səviyyəsi]] 62%-ə düşdü. Zəif [[fixed-cost-absorption|Sabit Xərclərin Udulması]] vahid xərcləri yüksəldir; əməliyyat direktoru [[subcontracting|Fason İstehsal]] və ya yenidənqurma təklif edir.',
      marketSignal: 'ROTA [conservative_y2]: Güc İstifadəsi 62% · Vahid Xərc +19%',
      choices: {
        'q5-cons-a': {
          title: 'Boş istehsal xətlərini yerli rəqiblərə fason icarəyə ver',
          description:
            'İxtisaslı işçiləri itirmədən [[fixed-cost-absorption|Sabit Xərc Udulmasını]] bərpa etmək üçün [[subcontracting|Subpodrat]] gəliri yarat.',
          feedback:
            'Güc istifadəsini və nağdı sürətlə yaxşılaşdırır, lakin zavodda rəqib sifarişi istehsalı kiçik keyfiyyət və brend riski daşıyır.',
          balanceSheetNote:
            'Boş sabit amortizasiyanı müsbət əməliyyat pul axınına çevirir.',
        },
        'q5-cons-b': {
          title: 'İşdənçıxarma müavinətlərini ödəyərək işçi sayını azalt',
          description:
            'Əməkhaqqı fondunu 62%-lik [[capacity-utilization|İstifadə Səviyyəsinə]] uyğunlaşdırmaq üçün birdəfəlik müavinət ödənişi ilə ştatı ixtisar et.',
          feedback:
            'Sabit əməkhaqqı yükünü daimi azaldır və marjanı artırır, lakin ilkin nağd çıxışı və nüfuz itkisi yaradır.',
          balanceSheetNote:
            'Birdəfəlik nağd çıxışı əvəzində struktur olaraq aşağı əməliyyat xərci yaradır.',
        },
        'q5-cons-c': {
          title: 'Təcili spot sifarişlər üçün tam gücü və heyəti saxla',
          description:
            'Avropadan gələ biləcək sürətli sifarişlərə hazır olmaq üçün müvəqqəti boş xərcləri qəbul edərək kollektivi qoru.',
          feedback:
            'Təcrübəli heyəti və Avropa alıcıları qarşısında sabitlik imicini qoruyur, lakin Q5 mənfəətini sıxır.',
          balanceSheetNote:
            'Udulmayan sabit xərclər sifariş portfeli bərpa olunana qədər ümumi marjanı aşağı saxlayır.',
        },
      },
    },
    'y2-q5-us-expansion-customs': {
      title: 'ABŞ Gömrük və Uyğunluq Maneəsi',
      situation:
        'Şimali Amerika açılımı ilk sifarişləri gətirir, lakin ABŞ gömrüyü ciddi [[tariff-classification|Gömrük Tarif Təsnifatı]] yoxlaması tələb edir və 90 günlük dəniz daşıması [[cash-conversion-cycle|Nağd Pulun Çevrilmə Dövrünü]] uzadır. Yükləmədən əvvəl [[letter-of-credit|Akkreditiv]] daxil olmaqla ticarət maliyyələşməsi qurulmalıdır.',
      marketSignal: 'ROTA [us_expansion_y2]: Dəniz Daşıması 90G · ABŞ Gömrük Auditi',
      choices: {
        'q5-us-a': {
          title: 'Yoldakı ehtiyatı bank Akkreditivi (L/C) ilə maliyyələşdir',
          description:
            'Uzanan [[cash-conversion-cycle|Çevrilmə Dövründəki]] yığım riskini aradan qaldırmaq üçün geri çağırılmayan [[letter-of-credit|Akkreditiv]] istifadə et.',
          feedback:
            'İnstitusional ixrac maliyyələşməsi: bank komissiyası nağdı yüngül azaltsa da, ABŞ alıcı riskini sıfırlayır və güclü etimad yaradır.',
          balanceSheetNote:
            'Uzun tranzitli xarici debitor borclarını birinci dərəcəli bank zəmanəti ilə qoruyur.',
        },
        'q5-us-b': {
          title: 'Yeni ABŞ alıcılarından 40% avans depozit tələb et',
          description:
            'İstehsaldan əvvəl 40% avans tələb edərək tranzit dövrünün işçi kapitalı yükünü alıcılara ötür.',
          feedback:
            'Təsdiqlənmiş sifarişlərdə dərhal nağd qoruma verir, lakin sərt avans şərti iri ABŞ mağaza şəbəkələrini uzaqlaşdırır.',
          balanceSheetNote:
            'Alıcı avansları qısamüddətli nağdı dəstəkləyir, lakin ABŞ satış artımını məhdudlaşdırır.',
        },
        'q5-us-c': {
          title: 'İlkin kolleksiyaları baha hava karqosu ilə göndər',
          description:
            '90 günlük dəniz yolunu keçərək [[tariff-classification|Tarif Təsnifatını]] sürətli həll etmək və ABŞ pərakəndəçilərini razı salmaq üçün hava karqosu seç.',
          feedback:
            'Amerikalı alıcılardan sürətli çatdırılma təqdiri alır, lakin baha hava daşıması nağdı və marjanı ciddi əridir.',
          balanceSheetNote:
            'Yüksək logistika xərcləri ümumi marjanı sıxır və bazara girişdə nağd çıxışını sürətləndirir.',
        },
      },
    },
    'y2-q5-jv-governance-clash': {
      title: 'Birgə Müəssisə (JV) İdarəetmə Münaqişəsi',
      situation:
        'Q4 strukturundan sonra yerli pambıq təchizatçınız 20% paya ([[equity-dilution|Səhm Seyrəlməsi]]) sahib olub və qiymətqoyma üzərində şura vetosu tələb edir. Şəffaf [[corporate-governance|Korporativ İdarəetmə]] və bazar uyğun [[transfer-pricing|Transfer Qiymətqoyması]] olmasa, banklar risk görür.',
      marketSignal: 'ROTA [jv_restructure_y2]: 20% Təchizatçı Payı · Şura Veto Mübahisəsi',
      choices: {
        'q5-jv-a': {
          title: 'Bazar altından xammal qiyməti qarşılığında veto hüququ ver',
          description:
            'Endirimli iplik təchizatı əvəzində qiymət vetosu ver — mənfəəti artır, lakin [[transfer-pricing|Transfer Qiymətqoyması]] və idarəetmə riskini qəbul et.',
          feedback:
            'Rəqabətli xammal xərci ilə əməliyyat mənfəətini artırır, lakin təchizatçı vetosu bankları narahat edir və vergi yoxlaması riski yaradır.',
          balanceSheetNote:
            'Aşağı maya dəyəri EBITDA-nı böyüdür, əlaqəli tərəf nəzarəti isə uyğunluq riskini yüksəldir.',
        },
        'q5-jv-b': {
          title: 'Konvertasiya olunan istiqrazla qismən nəzarəti geri al',
          description:
            '[[equity-dilution|Səhm Seyrəlməsini]] qismən geri qaytarmaq üçün konvertasiya olunan borc aləti ilə səs payını geri al.',
          feedback:
            'Şura nəzarətini bərpa edir və xarici investorları sakitləşdirir, lakin nağdı azaldır və borc yükünü yüksəldir.',
          balanceSheetNote:
            'Azlıq kapitalını hibrid borcla əvəz edərək idarəetmə aydınlığı verir, lakin Borc/Kapital əmsalını artırır.',
        },
        'q5-jv-c': {
          title: 'Müstəqil bazar əsaslı qiymətqoyma komitəsi yarat',
          description:
            'İplik qiymətlərini şəffaf bazar indekslərinə bağlayan [[transfer-pricing|Transfer Qiymətqoyması]] və güclü [[corporate-governance|Korporativ İdarəetmə]] komitəsi qur.',
          feedback:
            'Nümunəvi idarəetmə həlli: indeksli qiymətqoyma münaqişəni bitirir, vergi uyğunluğunu qoruyur və nağd itkisi yaratmır.',
          balanceSheetNote:
            'Təmiz əlaqəli tərəf idarəetməsi hüquqi riskləri azaldır və gələcək qiymətləndirmə əmsalını dəstəkləyir.',
        },
      },
    },
    'y2-q6-cbam-shock': {
      title: 'Avropa Sərhəd Karbon Vergisi (CBAM) Tətbiqi',
      situation:
        'AB gömrük orqanları tekstil idxalında [[cbam|Sərhəddə Karbon Tənzimləməsini (CBAM)]] sərtləşdirir və təsdiqlənmiş [[scope-3-emissions|3-cü Səviyyə Emissiya]] hesabatı tələb edir. Sertifikatsız yüklərə dərhal [[green-capex|Yaşıl Kapital Xərci]] edilməsə 9% sərhəd vergisi tətbiq olunacaq.',
      marketSignal: 'AB QAYDASI: Sertifikatsız Məhsula 9% CBAM · Scope 3 Məcburi',
      consequences: {
        'q6-consequence-german-locked': {
          title: 'Keçmiş Qərar Üstünlüyü: Alman Müştəri Karbon Auditini Birgə Maliyyələşdirdi',
          description:
            'Y1 Q3-də 12 aylıq Alman müqaviləsini bağladığınız üçün əsas alıcınız sizi əsas təchizatçı siyahısında saxlamaq naminə Scope 3 hazırlığına maliyyə dəstəyi verdi.',
        },
        'q6-consequence-lost-german': {
          title: 'Keçmiş Qərar Təsiri: Kiçilən AB Payı Yaşıl Dəstəyi Azaltdı',
          description:
            'Y1 Q3-də əsas Alman müştərini itirdiyiniz üçün AB CBAM sertifikatlaşdırma xərclərini alıcı dəstəyi olmadan təkbaşına qarşılamalısınız.',
        },
      },
      choices: {
        'q6-a': {
          title: 'Damüstü günəş enerjisi və su təkrar emalı sertifikatına sərmayə qoy',
          description:
            'Tam [[cbam|CBAM]] və [[scope-3-emissions|Scope 3]] sertifikatı almaq, enerji xərcini azaltmaq və yaşıl qrantları açmaq üçün [[green-capex|Yaşıl CapEx]] yatır.',
          feedback:
            'İlkin nağd tələbi böyükdür, lakin tam yaşıl sertifikat 9% vergidən azad edir, elektrik xərcini salır və geri qaytarılmayan ixrac qrantlarına yol açır.',
          balanceSheetNote:
            'Nağdı yüksək gəlirli yaşıl aktivlərə çevirir və Avropa bazarına çıxışı struktur olaraq təminat altına alır.',
        },
        'q6-b': {
          title: '9%-lik AB sərhəd vergisini müvəqqəti olaraq öz üzərinə götür',
          description:
            'Böyük CapEx çıxışından yayınaraq daha ucuz yollar axtararkən 9% [[cbam|CBAM]] rüsumunu əməliyyat marjasından ödə.',
          feedback:
            'Qısa vaxt qazandırır, lakin 9% rüsumu üstlənmək ixrac mənfəətliliyini birbaşa əridir.',
          balanceSheetNote:
            'Birbaşa sərhəd vergisi xərci rübdən-rübə əməliyyat marjasını və sərbəst pul axınını azaldır.',
        },
        'q6-c': {
          title: 'Sertifikatsız ehtiyatı daxili və MENA bazarlarına yönəlt',
          description:
            'Sərt AB qaydalarından yan keçərək yükləri daha sürətli nağd dövriyyəsi olan regional və daxili topdansatış bazarlarına yönləndir.',
          feedback:
            'Yaşıl xərc olmadan yaxın likvidliyi qoruyur, lakin aşağı seqmentə keçid EUR qiymət gücünü zəiflədir.',
          balanceSheetNote:
            'Q6-da işçi kapitalını qoruyur, lakin daha zəif valyutalı regional debitor borclarını artırır.',
        },
      },
    },
    'y2-q7-competitor-ma': {
      title: 'Bursadakı Rəqibin Müflisləşməsi və Hərrac Fürsəti',
      situation:
        'İki illik sərt kredit şərtləri Bursadakı rəqib toxuculuq fabrikini müflisləşdirir. Müasir Avropa dəzgahları və təcrübəli heyət [[distressed-asset|Endirimli Aktiv]] kimi hərraca çıxır — nadir [[vertical-integration|Şaquli İnteqrasiya]] və [[synergy|Sinerji]] fürsəti yaranır.',
      marketSignal: 'M&A FÜRSƏTİ: Hərrac Zavodu 0.55x Dəyərlə · Bank Satışı',
      choices: {
        'q7-a': {
          title: 'Borc maliyyələşməsi ilə rəqibin avadanlıq və müqavilələrini al',
          description:
            '[[vertical-integration|Şaquli İnteqrasiya]] və xərc [[synergy|Sinerjisi]] əldə etmək üçün [[distressed-asset|Endirimli Aktivi]] borcla satın al.',
          feedback:
            'Dəyişdirici tsikl-əleyhinə konsolidasiya: toxuculuq marjasını daxilə almaq EBITDA-nı sıçradır, lakin borc yükü likvidlik və risk hədlərini sınağa çəkir.',
          balanceSheetNote:
            'Əsas vəsaitləri və uzunmüddətli gəlir gücünü böyüdür, eyni zamanda Borc/Kapital əmsalını kəskin artırır.',
        },
        'q7-b': {
          title: 'Borc götürmədən onların ən güclü satış mühəndislərini transfer et',
          description:
            'Müflis aktivin borc yükünə girmədən əsas kommersiya və texniki mütəxəssisləri işə götürərək açıqda qalan Avropa sifarişlərini orqanik qazan.',
          feedback:
            'Kapitala qənaətli bazar payı artımı: satınalma dəyərinin kiçik hissəsi ilə yeni sifarişlər gətirir.',
          balanceSheetNote:
            'Balansa heç bir maliyyə çiyini əlavə etmədən əməliyyat xərcindən yüksək gəlir yaradır.',
        },
        'q7-c': {
          title: 'Balans dayanıqlığını qorumaq üçün hərracdan imtina et',
          description:
            'Faizlər hələ 40%-dən yüksək ikən intizamı qoru — 2-ci il bağlanışında likvidliyi yüksək və riski aşağı saxla.',
          feedback:
            'Nümunəvi kapital intizamı: banklar yüksək faizdə aşırı borclanmamanızı təqdir edir və 3-cü ilə güclü ehtiyatla girirsiniz.',
          balanceSheetNote:
            'Nağd və ödəmə qabiliyyəti əmsallarını qoruyur, inteqrasiya riskindən uzaq durur.',
        },
      },
    },
    'y2-q8-tax-audit': {
      title: '2-ci İl Vergi Yoxlaması və İxrac ƏDV Bloku',
      situation:
        'Vergi müfəttişləri hedcinq gəlirlərinizi, inflyasiya düzəlişli [[deferred-tax-asset|Təxirə Salınmış Vergi Aktivi]] qalıqlarını və ixrac fakturalarını əhatə edən [[tax-audit|Vergi Yoxlaması]] başladır — altı aylıq [[vat-rebate|İxrac ƏDV Geri Qaytarması]] müvəqqəti dondurulur.',
      marketSignal: 'AUDİT: 6 Aylıq İxrac ƏDV Bloku · Məzənnə və Ehtiyat Yoxlaması',
      consequences: {
        'q8-consequence-hedged-fx': {
          title: 'Keçmiş Qərar Üstünlüyü: Təmiz Bank Forvard Audit Sənədləri',
          description:
            'Y1 Q1-də sənədləşdirilmiş bank Forvard Müqavilələri bağladığınız üçün məzənnə qeydləriniz vergi auditindən rahat keçdi — cərimə riski azaldı.',
        },
        'q8-consequence-unhedged-gamble': {
          title: 'Keçmiş Qərar Təsiri: Nizamsız Spot Məzənnə Zərərləri Auditi Dərinləşdirdi',
          description:
            'Y1 Q1-də məzənnə riskini açıq buraxdığınız üçün iri qeyri-sabit kur fərqi zərərləri əlavə yoxlama və məsləhət xərci yaratdı.',
        },
      },
      choices: {
        'q8-a': {
          title: 'Bloklanmış ƏDV nağdını açmaq üçün mübahisəli bəndlərdə dərhal razılaş',
          description:
            '[[tax-audit|Vergi Yoxlamasını]] təmiz bağlayıb altı aylıq [[vat-rebate|İxrac ƏDV Geri Qaytarmasını]] dərhal nağda çevirmək üçün uzlaşma ödə.',
          feedback:
            'Praqmatik CFO qərarı: kiçik birdəfəlik xərc müqabilində böyük ƏDV nağdını açır və 3-cü il qiymətləndirməsi öncəsi audit kölgəsini silir.',
          balanceSheetNote:
            'Gecikmiş vergi alacağını dərhal nağda çevirir və şərti vergi öhdəliklərini bağlayır.',
        },
        'q8-b': {
          title: 'Vergi məhkəməsində 18 aylıq etiraz prosesinə başla',
          description:
            '[[deferred-tax-asset|Təxirə Salınmış Vergi Aktivi]] hesablamalarını məhkəmədə müdafiə et — anlıq zərər yazma, lakin ƏDV nağdının gözləməsini qəbul et.',
          feedback:
            'Kağız üzərində mənfəəti qoruyur, lakin 18 aylıq məhkəmə nağdı bağlayır və investorlar üçün açıq risk maddəsi saxlayır.',
          balanceSheetNote:
            'İşçi kapitalının kilidlənməsini uzadır və maliyyə hesabatı qeydlərində məhkəmə riski açır.',
        },
        'q8-c': {
          title: 'İxrac fakturalamasını azad iqtisadi zona törəmə şirkətinə köçür',
          description:
            'Gələcək ixracı vergi güzəştli azad zona qurumuna yönləndir — xalis mənfəəti kəskin artır, lakin daha yüksək tənzimləyici nəzarət riskini götür.',
          feedback:
            'Ciddi vergi qənaəti və marja artımı gətirir, lakin aqressiv struktur beynəlxalq auditorların transfer qiymətqoyması diqqətini artırır.',
          balanceSheetNote:
            'Effektiv vergi dərəcəsini azaldır, lakin transsərhəd uyğunluq mürəkkəbliyini yüksəldir.',
        },
      },
    },
    'y3-q9-monetary-pivot': {
      title: 'Pul-Kredit Yumşalması və Real Effektiv Məzənnə Sıxışması',
      situation:
        'İnflyasiya enir və Mərkəzi Bank [[monetary-easing|Pul-Kredit Yumşaldılmasına]] başlayaraq faizi 36%-ə salır. Lakin kapital axınları [[reer|Real Effektiv Valyuta Məzənnəsini]] güclü saxladığından TRY əməkhaqqı EUR ifadəsində bahalaşır və [[refinancing|Yenidən Maliyyələşdirmə]] pəncərəsi açılır.',
      marketSignal: 'MAKRO DÖNÜŞ: Uçot 36.0% · REVM +11% · Refinansman Açıq',
      choices: {
        'q9-a': {
          title: 'Baha qısamüddətli TRY borcunu uzunmüddətli sabit kreditlə yenilə',
          description:
            '[[monetary-easing|Yumşalma]] tsiklində intizamlı [[refinancing|Yenidən Maliyyələşdirmə]] apararaq müddətləri uzat və faiz xərcini endir.',
          feedback:
            'Nümunəvi xəzinə zamanlaması: daha aşağı sabit faiz və uzun müddət pul axınını, mənfəəti gücləndirir və yaxın ödəniş riskini silir.',
          balanceSheetNote:
            'Qısamüddətli borcu uzunmüddətli öhdəliyə köçürərək cari likvidlik əmsalını kəskin yaxşılaşdırır.',
        },
        'q9-b': {
          title: 'Borclanmanı aşağı faizli EUR kreditlərinə keçir',
          description:
            'EUR ixrac gəlirlərinə söykənərək aşağı Avropa faizlərindən faydalan — mənfəəti artır, lakin ani məzənnə sıçrayışı riskini qəbul et.',
          feedback:
            'Faiz xərcini kəskin azaldıb xalis mənfəəti sıçradır, lakin kapital çıxışı olarsa valyuta borcu balans riskini böyüdür.',
          balanceSheetNote:
            'Nominal faiz xərcini azaldır, eyni zamanda balansdakı valyuta öhdəliyi həssaslığını artırır.',
        },
        'q9-c': {
          title: 'Güclü məzənnə əməkhaqqı təzyiqini aşmaq üçün avtomatlaşdırma CapEx-ini sürətləndir',
          description:
            '[[reer|Real Effektiv Məzənnə]] qaynaqlı yüksək işçilik xərcini lazer kəsim və avtomatik tikiş robotları ilə tarazla.',
          feedback:
            'Real bahalaşmanın kök rəqabət problemini həll edir: ilkin nağd azalsa da, işçi başına məhsuldarlıq ixrac marjasını qoruyur.',
          balanceSheetNote:
            'Qısamüddətli nağd əvəzində daimi əmək məhsuldarlığı və daha güclü ixrac marjası qazandırır.',
        },
      },
    },
    'y3-q10-ai-jit-shift': {
      title: '2 Həftəlik Mikro-Partiya Keçidi və Hərəkətsiz Stok Riski',
      situation:
        'Qlobal moda zəncirləri iri mövsümi sifarişlərdən qəfil 2 həftəlik mikro-partiyalara keçir. Ənənəvi proqnozlaşdırma [[inventory-turnover|Ehtiyat Dövriyyə Sürətini]] ləngidir və [[just-in-time|Tam Vaxtında İstehsala (JIT)]] keçməsəniz ağır [[deadstock-write-off|Hərəkətsiz Ehtiyat Silinməsi]] təhlükəsi doğurur.',
      marketSignal: 'SEKTOR DÖNÜŞÜ: Çatdırılma 14 Gün · Anbar Stoku +28%',
      choices: {
        'q10-a': {
          title: 'ERP/Süni İntellekt tələb proqnozu və modulyar JIT xətləri qur',
          description:
            '[[inventory-turnover|Ehtiyat Dövriyyəsini]] ikiqat artırmaq və sürətli Avropa sifarişlərini qazanmaq üçün ERP/AI və [[just-in-time|JIT]] istehsalına investisiya et.',
          feedback:
            'Şirkəti texnoloji yaxın-təchizat liderinə çevirir: sürətli yenilənmə yüksək marja gətirir, stok riskini aradan qaldırır və investorları cəlb edir.',
          balanceSheetNote:
            'Anbarda qalma günlərini (DIO) daimi qısaldaraq davamlı sərbəst pul axını yaradır.',
        },
        'q10-b': {
          title: 'Artıq mövsümi ehtiyatı 35% endirimlə dərhal sat',
          description:
            'Anbarı boşaltmaq və yavaş ehtiyatı nağda çevirmək üçün nəzarətli [[deadstock-write-off|Ehtiyat Silinməsi]] ilə 35% endirimli satış et.',
          feedback:
            'Tez və iri nağd girişi təmin edir, lakin dərin endirim rüblük mənfəəti azaldır və əsas proqnoz problemini həll etmir.',
          balanceSheetNote:
            'Birdəfəlik ümumi marja itkisi hesabına dövriyyə aktivlərini sürətlə nağda çevirir.',
        },
        'q10-c': {
          title: 'Müştərilər üçün sərt minimum sifariş miqdarı (MOQ) tətbiq et',
          description:
            'Ənənəvi kütləvi istehsalı qorumaq üçün kiçik partiyaları rədd et — daha çevik rəqiblərə müştəri itirmə riskini qəbul et.',
          feedback:
            'İstehsal səmərəliliyini qısa müddətdə qoruyur, lakin çevik pərakəndə dönüşünə dirənmək Avropa sifariş axınını daraldır.',
          balanceSheetNote:
            'Partiya xərcini qoruyarkən gələcək sifariş portfelini və strateji rəqabət gücünü azaldır.',
        },
      },
    },
    'y3-q11-pe-valuation': {
      title: 'Avropa Özəl Kapital Fondundan 40% Strateji Pay Təklifi',
      situation:
        '3 illik böhran dayanıqlığınızı görən aparıcı Avropa özəl kapital fondu institusional [[ev-ebitda-multiple|EV/EBITDA Əmsalı]] ilə 40% [[minority-stake|Azlıq Səhm Payı]] təklif edir. [[due-diligence|Audit (Due Diligence)]] otağını açıb qlobal böyüyə, yaxud yerli IPO və ya yenidənqurma seçə bilərsiniz.',
      marketSignal: 'TƏKLİF: 40% Pay @ İnstitusional EV/EBITDA · Data Otağı Hazır',
      consequences: {
        'q11-consequence-green-premium': {
          title: 'Keçmiş Qərar Üstünlüyü: ESG Qiymətləndirmə Əmsalı Mükafatı',
          description:
            'Y2 Q6-da aldığınız təsdiqlənmiş CBAM yaşıl sertifikatı Avropa fondunun təklifində +1.2x ESG qiymətləndirmə mükafatı qazandırdı.',
        },
        'q11-consequence-acquired-scale': {
          title: 'Keçmiş Qərar Üstünlüyü: Şaquli Miqyas Strateji Dəyəri Yüksəltdi',
          description:
            'Y2 Q7-də Bursa toxuculuq fabrikini birləşdirməyiniz ümumi EBITDA bazasını böyütdü və institusional investor marağını artırdı.',
        },
      },
      choices: {
        'q11-a': {
          title: 'Due Diligence aç və 40% özəl kapital investisiyasını qəbul et',
          description:
            '[[due-diligence|Auditi]] tamamla və qlobal miqyaslanmaq üçün [[minority-stake|Azlıq Səhm Payı]] ilə Avropa böyümə kapitalını cəlb et.',
          feedback:
            'Tarixi institusional təsdiq: borcsuz böyümə kapitalı likvidliyi zirvəyə qaldırır, borc yükünü kəskin endirir və Avropa şəbəkələrini açır.',
          balanceSheetNote:
            'İlkin kapital inyeksiyası nizamnamə kapitalını və nağdı böyüdür, Borc/Kapital əmsalını əhəmiyyətli dərəcədə yaxşılaşdırır.',
        },
        'q11-b': {
          title: 'Təklifi rədd et və yerli birjada IPO-ya hazırlaş',
          description:
            'Təsisçi nəzarətini tam saxla və ictimai bazarın [[ev-ebitda-multiple|EV/EBITDA]] tələbindən faydalanmaq üçün IPO hazırlığına başla.',
          feedback:
            'İddialı ictimai bazar yolu: brend nüfuzunu və nəzarəti qoruyur, lakin ilkin IPO xərcləri və bazar zamanlaması riski yaradır.',
          balanceSheetNote:
            'Gələcək ictimai səhm likvidliyi naminə bu gün məsləhət və anderraytinq xərcləri yaradır.',
        },
        'q11-c': {
          title: 'Borcla maliyyələşdirilən xüsusi dividend ödənişi (recap) et',
          description:
            '[[minority-stake|Azlıq Payı]] satmaq əvəzinə artan EBITDA-ya əsaslanaraq borc götür və mövcud təsisçilərə iri xüsusi dividend ödə.',
          feedback:
            'Pay seyrəlmədən dərhal təsisçi gəliri yaradır, lakin balansı yenidən borclandırmaq nağd buferi boşaldır və kreditorları narahat edir.',
          balanceSheetNote:
            'Bölüşdürülməmiş mənfəəti və nağdı azaldır, maliyyə çiyinini kəskin yüksəldir.',
        },
      },
    },
    'y3-q12-final-assembly': {
      title: 'Yekun Ümumi Yığıncaq — 3 İllik Kapital Doktrinası',
      situation:
        '12 rüblük CFO mandatınız yekunlaşır. Səhmdarlar, banklar və analitiklər [[roic|İnvestisiya Edilmiş Kapitalın Gəlirliliyi (ROIC)]], [[dividend-payout-ratio|Dividend Ödəniş Əmsalı]] və [[sustainable-growth-rate|Davamlı Artım Dərəcəsi]] tarazlığını müəyyən edən yekun siyasətinizi səsverməyə çıxarır.',
      marketSignal: 'YEKUN YIĞINCAQ: Y3 Q12 Bağlanışı · İnstitusional Səsvermə',
      choices: {
        'q12-a': {
          title: '6 aylıq likvidlik buferi saxlayaraq balanslı dividend ödə',
          description:
            '[[sustainable-growth-rate|Davamlı Artım Dərəcəsini]] qoruyaraq 30% [[dividend-payout-ratio|Dividend Ödəniş Əmsalı]] təyin et, 70% mənfəəti biznesdə saxla.',
          feedback:
            'Qızıl standartlı kapital bölgüsü: səhmdarlara sabit nağd gəlir verir, eyni zamanda ödəmə qabiliyyətini və daxili artımı qoruyur.',
          balanceSheetNote:
            'Bütün makro tsikllərdə yetkin Sərbəst Pul Axını istehsalını və intizamlı idarəetməni sübut edir.',
        },
        'q12-b': {
          title: 'Bölüşdürülməmiş mənfəətin 100%-ni yüksək ROIC-li genişlənməyə yatır',
          description:
            'Öz kapitalını sürətlə böyütmək üçün hər avro mənfəəti yüksək [[roic|ROIC]] gətirən avtomatlaşdırma və Avropa şəbəkəsinə yönəlt.',
          feedback:
            'ROIC kapital dəyərini üstələdikcə iqtisadi mənfəəti maksimuma çatdırır, lakin sıfır dividend yüksək icra intizamı tələb edir.',
          balanceSheetNote:
            '100% mənfəət saxlanması Davamlı Artım Dərəcəsini maksimuma qaldırır.',
        },
        'q12-c': {
          title: 'Mühafizəkar “Balans Qalası” ehtiyat və borcsuzluq planı icra et',
          description:
            'Mənfəəti sərt valyutalı likit ehtiyatlarda saxla və qalan bütün borcu bağla — sürətli böyümədən çox sarsılmaz ödəmə qabiliyyətini seç.',
          feedback:
            'İstənilən gələcək bazar fırtınasına davamlı xalis-nağd balans yaradır, lakin yüksək boş nağd manşet ROIC göstəricisini bir qədər yumşaldır.',
          balanceSheetNote:
            'Xalis nağd mövqeyi maliyyə riskini sıfıra endirir və strateji seçim azadlığı saxlayır.',
        },
      },
    },
  },
  poolEvents: {
    'pool-liquidity-crunch': {
      categoryBadge: 'LİKVİDLİK SIXIŞMASI',
      title: 'Bank Dönər Kredit Xəttini Dondurma Xəbərdarlığı Etdi',
      description:
        'Nağd ehtiyatlarınız kritik həddə endiyindən əsas bankınız [[covenant|Kredit Kovenantı]] yoxlaması başladır və 72 saat ərzində əlavə fabrik [[collateral|Girovu]] təqdim etməsəniz [[revolving-credit|Dönər Kredit]] xəttini donduracağını bildirir.',
      marketSignal: 'XƏBƏRDARLIQ: Nağd Ehtiyat Kritik · Bank Kovenant Yoxlaması',
      choices: {
        'pool-liq-a': {
          title: 'Xəttin açıq qalması üçün fabrik əmlakını girov qoy',
          description:
            '[[revolving-credit|Dönər Kredit]] xəttinə çıxışı saxlamaq üçün əsas zavod əmlakını [[collateral|Girov]] kimi rəsmiləşdir.',
          feedback:
            'Təcili nağd donmasının qarşısını alır, lakin əsas əmlakın girovlanması gələcək maliyyələşmə çevikliyini məhdudlaşdırır.',
          balanceSheetNote:
            'Qısamüddətli likvidliyi qoruyarkən sərbəst əsas vəsaitləri girov statusuna keçirir.',
        },
        'pool-liq-b': {
          title: 'Yavaş dönən hazır məhsul stokunu 15% endirimlə nağda çevir',
          description:
            'Əmlak girovu vermədən bankın [[covenant|Kovenant]] şərtini ödəmək üçün anbar stokunu yerli topdansatışçılara nağd sat.',
          feedback:
            'Borcsuz təmiz nağd girişi yaradır və stok riskini azaldır, lakin endirim rüblük ümumi marjanı endirir.',
          balanceSheetNote:
            'Borcu artırmadan qeyri-likvid ehtiyatları birbaşa nağd pula çevirir.',
        },
      },
    },
    'pool-high-risk-watch': {
      categoryBadge: 'YÜKSƏK RİSK',
      title: 'Kredit Reytinqi Neqativ İzləmə və Təchizatçı Depoziti',
      description:
        'Yüksələn [[default-risk|Defolt Riskinə]] görə reytinq agentliyi [[credit-rating|Kredit Reytinqinizi]] Neqativ İzləməyə salır. Narahat təchizatçılar [[trade-credit|Ticarət Krediti]] müddətlərini kəsir və 40% avans depozit tələb edir.',
      marketSignal: 'XƏBƏRDARLIQ: Reytinq Neqativ İzləmə · Ticarət Krediti Daralır',
      choices: {
        'pool-risk-a': {
          title: 'Şəffaf borc azaltma planı açıqla və təchizatçılara eskrou hesabı aç',
          description:
            'Auditli pul axını proqnozlarını paylaş və [[trade-credit|Ticarət Krediti]] inamını bərpa etmək üçün kiçik təminat hesabı ayır.',
          feedback:
            'Proaktiv şəffaflıq analitikləri sakitləşdirir və normal təchizatçı müddətlərini bərpa edərək defolt riskini endirir.',
          balanceSheetNote:
            'Məhdud eskrou hesabı daha baha ticarət krediti itkisinin qarşısını alır.',
        },
        'pool-risk-b': {
          title: 'Reytinq xəbərdarlığına etiraz et və depozitləri nağd ödə',
          description:
            'Rəsmi yenidənqurma öhdəliyi vermədən 40% avans tələbini mövcud likvidlikdən qarşıla.',
          feedback:
            'Qısa müddətdə idarəetmə sərbəstliyini saxlayır, lakin yüksək risk altında avans ödəmək nağd axınını sürətlə əridir.',
          balanceSheetNote:
            'Kreditor ödəniş müddətinin qısalması xarici kredit sıx olduğu vaxtda işçi kapitalı ehtiyacını böyüdür.',
        },
      },
    },
    'pool-energy-margin-squeeze': {
      categoryBadge: 'MARJA SIXIŞMASI',
      title: 'Sənaye Enerji Tariflərində 25% Sıçrayış',
      description:
        'Tənzimləyici qurum sənaye elektrik və qaz tariflərini qəfil 25% qaldırır. Fabrikin [[fixed-overhead|Sabit Ümumi Xərcləri]] artır, [[operating-margin|Əməliyyat Marjası]] daralır və [[break-even-point|Zərərsizlik Nöqtəsi]] təhlükəli həddə qalxır.',
      marketSignal: 'XƏBƏRDARLIQ: Sənaye Enerjisi +25% · Zərərsizlik Həddi Yüksəlir',
      choices: {
        'pool-margin-a': {
          title: 'Gecə tarifi növbələrinə keç və boya qazanlarını optimallaşdır',
          description:
            'Ucuz gecə tariflərindən yararlanmaq üçün növbə cədvəlini yenilə; [[fixed-overhead|Sabit Xərcləri]] və [[break-even-point|Zərərsizlik Nöqtəsini]] endir.',
          feedback:
            'Ağıllı əməliyyat intizamı: gecə tarifi və qazan tənzimləməsi minimal xərclə əməliyyat marjasını bərpa edir.',
          balanceSheetNote:
            'Vahid istehsal xərcini azaldır və gələcək rüblərdə EBITDA marjasını davamlı dəstəkləyir.',
        },
        'pool-margin-b': {
          title: 'Müştəri fakturalarına təcili 4% enerji əlavəsi tətbiq et',
          description:
            'Fabrik növbələrini dəyişmədən [[operating-margin|Əməliyyat Marjasını]] qorumaq üçün xərci birbaşa alıcılara ötür.',
          feedback:
            'Cari yükləmələrdə nağd və marjanı tez bərpa edir, lakin birtərəfli əlavə ödəniş Avropa alıcılarını narazı salır.',
          balanceSheetNote:
            'Müştəri loyallığı və gələcək sifariş portfeli hesabına qısamüddətli marjanı qoruyur.',
        },
      },
    },
    'pool-esg-windfall': {
      categoryBadge: 'YAŞIL FÜRSƏT',
      title: 'Avropa ESG Fondundan Ucuz Yaşıl Maliyyələşmə Təklifi',
      description:
        'İdarəetmə keyfiyyətinizdən razı qalan Avropa inkişaf fondu günəş panelləri və qənaətli boya [[capex|CapEx]] öhdəliyi qarşılığında daxili [[cost-of-debt|Borclanma Dəyərinizdən]] xeyli aşağı (EURIBOR + 1.5%) 5 illik [[esg-financing|ESG Maliyyələşməsi]] təklif edir.',
      marketSignal: 'FÜRSƏT: EUR Yaşıl Kredit @ EURIBOR+1.5% · AB CBAM Uyğun',
      choices: {
        'pool-esg-a': {
          title: 'ESG kreditini qəbul et və yaşıl modernizasiyaya başla',
          description:
            'Enerji xərclərini azaltmaq və seçkin AB alıcıları qazanmaq üçün güzəştli [[esg-financing|ESG Maliyyələşməsi]] ilə yaşıl [[capex|CapEx]] icra et.',
          feedback:
            'Dəyər yaradan nümunəvi addım: ucuz EUR yaşıl borc orta kapital dəyərini endirir, enerji hesabını salır və AB qaydalarında irəli çıxarır.',
          balanceSheetNote:
            'Uzunmüddətli güzəştli borc yüksək gəlirli yaşıl aktivləri maliyyələşdirir.',
        },
        'pool-esg-b': {
          title: 'Yeni CapEx və valyuta borcu öhdəliyindən yayınmaq üçün imtina et',
          description:
            'Makro dəyişkənlik fonunda layihə icra riskindən uzaq dur və balansı tam sadə saxla.',
          feedback:
            'Yaxın nağd sadəliyini qoruyur, lakin rəqiblərin arzuladığı bazar altından maliyyələşmə fürsətini əldən verirsiniz.',
          balanceSheetNote:
            'Əlavə borc yaratmır, lakin uzunmüddətli enerji qənaəti fürsəti qaçırılır.',
        },
      },
    },
    'pool-cotton-supply-shock': {
      categoryBadge: 'ƏMTƏƏ ŞOKU',
      title: 'Asiya Pambıq Təchizat Şoku Fyuçersləri 18% Sıçratdı',
      description:
        'Asiyanın əsas pambıq bölgələrindəki daşqınlar qlobal [[supply-chain-shock|Təchizat Zənciri Şoku]] yaradır və pambıq [[commodity-futures|Əmtəə Fyuçersləri]] 18% bahalaşır.',
      marketSignal: 'MAKRO: Pambıq Fyuçersi +18.0% · Liman Sıxlığı Artır',
      choices: {
        'pool-cotton-a': {
          title: 'Paylaşımlı qiymət ötürməsi və təkrar emal pambıq qarışığı razılaşdır',
          description:
            '[[pass-through-pricing|Xərcin Qiymətə Ötürülməsi]] ilə artımı 50/50 böl və xam pambıq asılılığını azaltmaq üçün 20% təkrar emal iplik əlavə et.',
          feedback:
            'Əməkdaşlıq yanaşması alıcı hörməti qazandırır: təkrar emal qarışığı xərci azaldır və davamlılıq reytinqini yüksəldir.',
          balanceSheetNote:
            'Spekulyativ ehtiyat toplamadan maya dəyəri inflyasiyasını tarazlayır.',
        },
        'pool-cotton-b': {
          title: 'Əmtəə Fyuçersləri ilə 6 aylıq pambıq qiymətini hedcinq et',
          description:
            'Qiymətlərin +25%-i aşma riskinə qarşı təminat qoyaraq [[commodity-futures|Əmtəə Fyuçersləri]] al.',
          feedback:
            'Xammal riskinə yuxarı hədd qoyur və büdcə proqnozunu sabitləyir, lakin fyuçers təminatı nağdı bir qədər bağlayır.',
          balanceSheetNote:
            'Birja təminatı likvidliyi müvəqqəti azaldır, lakin kəskin marja itkisi riskini məhdudlaşdırır.',
        },
      },
    },
    'pool-inflation-accounting': {
      categoryBadge: 'VERGİ VƏ MÜHASİBAT',
      title: 'İnflyasiya Mühasibatlığı və Real Mənfəət Auditi',
      description:
        'Yeni [[inflation-accounting|İnflyasiya Mühasibatlığı]] qaydaları [[nominal-vs-real|Nominal və Real]] mənfəət arasındakı böyük fərqi üzə çıxarır. Düzgün [[tax-shield|Vergi Qalxanı]] qurulmasa, fiktiv stok mənfəətindən real nağd vergi ödəmə riski yaranır.',
      marketSignal: 'QANUNVERİCİLİK: İnflyasiya Düzəlişi Aktiv · Vergi Qalxanı Vacib',
      choices: {
        'pool-tax-a': {
          title: 'Qanuni Vergi Qalxanını optimallaşdırmaq üçün Big-4 vergi məsləhətçisi tut',
          description:
            'Əsas vəsaitləri [[inflation-accounting|İnflyasiya Mühasibatlığına]] uyğun yenidən qiymətləndir və qanuni [[tax-shield|Vergi Qalxanını]] maksimumlaşdır.',
          feedback:
            'Fiktiv vergi yükünü silərək real pul axınını qoruyur və bankların etibar etdiyi şəffaf maliyyə hesabatları təqdim edir.',
          balanceSheetNote:
            'Yenidən qiymətləndirilmiş amortizasiya davamlı qeyri-nağd Vergi Qalxanı yaradaraq Sərbəst Pul Axınını artırır.',
        },
        'pool-tax-b': {
          title: 'Nominal mənfəəti yüksək göstərmək üçün minimal düzəlişlə daxildə həll et',
          description:
            'Məsləhət xərcindən yayın və daha yüksək nominal mühasibat mənfəəti elan et — daha böyük nağd vergi çıxışını qəbul et.',
          feedback:
            'Kağız mənfəəti müvəqqəti parlaq görünsə də, inflyasiya mənfəətindən real nağd vergi ödəmək likvidliyi əridir.',
          balanceSheetNote:
            'Yüksək inflyasiyada nominal mənfəəti real Sərbəst Pul Axını ilə qarışdırmaq şirkət dəyərini azaldır.',
        },
      },
    },
    'pool-fx-margin-call': {
      categoryBadge: 'TÖRƏMƏ TEMİNAT ÇAĞIRIŞI',
      title: 'Valyuta Hedcinqi Tərəf-Müqabil Gərginliyi və Margin Call',
      description:
        'Artan məzənnə dəyişkənliyi səbəbindən xəzinə bankınız [[counterparty-risk|Tərəf-Müqabil Riskini]] azaltmaq üçün gün içi [[margin-call|Təminat Tamamlama Çağırışı]] edərək əlavə nağd [[derivative-collateral|Törəmə Təminatı]] istəyir.',
      marketSignal: 'XƏZİNƏ UYARISI: Məzənnə Oynaklığı · T+1 Margin Call',
      choices: {
        'pool-mcall-a': {
          title: 'Nağd əvəzinə EUR ixrac fakturalarını girov qoy və bankları şaxələndir',
          description:
            'Nağd [[derivative-collateral|Törəmə Təminatını]] təsdiqlənmiş Avropa fakturaları ilə əvəz et və [[counterparty-risk|Tərəf-Müqabil Riskini]] azaltmaq üçün ikinci bank aç.',
          feedback:
            'Peşəkar xəzinə danışıqları: debitor girovu əməliyyat nağdını qoruyur və tək bank asılılığını azaldır.',
          balanceSheetNote:
            'Nağd qalıqları qoruyarkən valyuta hedcinqinin iqtisadi səmərəliliyini saxlayır.',
        },
        'pool-mcall-b': {
          title: 'Bloklanmış nağdı açmaq üçün törəmə hedcinqi vaxtından əvvəl bağla',
          description:
            '[[margin-call|Margin Call]] ödəməmək üçün açıq forvardları dərhal bağla və gələcək valyuta axınlarını açıq burax.',
          feedback:
            'Anlıq nağd təzyiqini azaldır, lakin dəyişkən bazarda hedcinqi pozmaq balansı kəskin kur dalğalanmalarına açır.',
          balanceSheetNote:
            'Bu gün nağdı artırır, lakin gələcək mənfəət dəyişkənliyini ciddi yüksəldir.',
        },
      },
    },
    'pool-labor-union-strike': {
      categoryBadge: 'ƏMƏK MÜNASİBƏTLƏRİ',
      title: 'Rekor İxrac Mənfəəti Fonunda Həmkarlar İttifaqı Tətil Xəbərdarlığı',
      description:
        'Güclü ixrac mənfəətinizi görən fabrik həmkarlar ittifaqı ildaxili əlavə bonus tələb edərək iş dayandırma xəbərdarlığı verir. [[unit-labor-cost|Vahid Əmək Xərci]] intizamını [[labor-productivity|Əmək Məhsuldarlığı]] və [[profit-sharing|Mənfəətdə İştirak]] ilə tarazlamalısınız.',
      marketSignal: 'ZAVOD UYARISI: 7 Günlük Tətil Xəbərdarlığı · Yüksək Marja',
      choices: {
        'pool-labor-a': {
          title: 'Məhsuldarlığa bağlı dəyişən Mənfəətdə İştirak bonusu təklif et',
          description:
            'Daimi əsas maaş şişməsi əvəzinə rüblük mükafatları [[labor-productivity|Əmək Məhsuldarlığına]] bağlayan [[profit-sharing|Mənfəətdə İştirak]] sistemi qur.',
          feedback:
            'Tətili konstruktiv həll edir: dəyişən bonus durğunluqda avtomatik uyğunlaşır və kollektivi keyfiyyətə motivasiya edir.',
          balanceSheetNote:
            'Sabit əməkhaqqı tələbini əməliyyat pul axınına uyğun dəyişən ödənişə çevirir.',
        },
        'pool-labor-b': {
          title: 'Vahid Əmək Xərcini qorumaq üçün ildaxili artımı rədd et',
          description:
            '[[unit-labor-cost|Vahid Əmək Xərcini]] müdafiə etmək üçün plandankənar artımdan imtina et və qısa yavaşlama riskini qəbul et.',
          feedback:
            'Əsas maaş fondunu sabit saxlayır, lakin 5 günlük iş yavaşlaması Avropa yükləmələrini gecikdirir və ESG əmək balını salır.',
          balanceSheetNote:
            'Qısamüddətli maaş qənaəti gecikən satış gəlirləri və əməliyyat riski ilə kölgələnir.',
        },
      },
    },
    'pool-port-logistics': {
      categoryBadge: 'QLOBAL LOGİSTİKA ŞOKU',
      title: 'Qırmızı Dəniz Marşrut Dəyişikliyi və Liman Tıxacı',
      description:
        'Geosiyasi dəniz marşrutu dəyişikliyi kəskin [[supply-chain-bottleneck|Təchizat Zənciri Darboğazı]] yaradaraq Avropa və ABŞ çatdırılmasına 21 gün əlavə edir. Mövcud [[incoterms|FOB/CIF Şərtləri]] altında gecikmə [[revenue-recognition|Gəlirin Tanınmasını]] təxirə salır.',
      marketSignal: 'MAKRO LOGİSTİKA: Dəniz Yolu +21 Gün · Konteyner Fraxtı +45%',
      choices: {
        'pool-port-a': {
          title: 'Müqavilələri FOB-a yaxınlaşdır və təcili AB yüklərini quru yoluna keçir',
          description:
            '[[revenue-recognition|Gəlirin Tanınmasının]] yerli limanda baş tutması üçün [[incoterms|FOB Şərti]] razılaşdır və təcili AB yüklərini TIR-la göndər.',
          feedback:
            'Ağıllı yaxın-təchizat üstünlüyü: quru/intermodal daşımalar dəniz darboğazını aşır və pərakəndə raf müddətlərini qoruyur.',
          balanceSheetNote:
            'Gəlirin tanınmasını sürətləndirir və yoldakı mal ehtiyatı riskini azaldır.',
        },
        'pool-port-b': {
          title: 'Mövcud CIF dəniz marşrutunu saxla və 21 günlük gecikməni qəbul et',
          description:
            'Yüksək quru daşıma xərcindən yayın və yüklərin [[supply-chain-bottleneck|Darboğazı]] dənizlə keçməsini gözlə.',
          feedback:
            'Kağız üzərində fraxt qənaəti yaradır, lakin 3 həftəlik gəlir və yığım gecikməsi rüb sonu işçi kapitalını sıxır.',
          balanceSheetNote:
            'Rüb bağlanışında stok və debitor günlərini uzadaraq pul axınını zəiflədir.',
        },
      },
    },
    'pool-cyber-erp-outage': {
      categoryBadge: 'KİBER VƏ ƏMƏLİYYAT RİSKİ',
      title: 'Fidyə Hücumu ERP və Fakturalama Sistemini Dondurdu',
      description:
        'Fidyə proqramı hücumu kəskin [[operational-risk|Əməliyyat Riski]] yaradaraq rüb bağlanışında ERP fakturalamasını 72 saat kilidləyir. Tam [[business-continuity|Biznes Davamlılığı]] bərpası və gücləndirilmiş [[internal-controls|Daxili Nəzarət]] üçün qərar lazımdır.',
      marketSignal: 'KRİTİK İT UYARISI: ERP 72 Saat Kilidli · Rüb Bağlanışı Dayandı',
      choices: {
        'pool-cyber-a': {
          title: 'Fidyəni rədd et; tam bulud bərpası və güclü Daxili Nəzarət qur',
          description:
            'Oflayn ehtiyatlardan təmiz bərpa et, bankları şəffaf məlumatlandır və [[business-continuity|Biznes Davamlılığı]] ilə [[internal-controls|Daxili Nəzarəti]] yenilə.',
          feedback:
            'Nümunəvi böhran idarəetməsi: fidyəni rədd edib daxili nəzarəti yeniləmək auditor və bank hörməti qazandırır.',
          balanceSheetNote:
            'Birdəfəlik kibertəhlükəsizlik xərci böyük hüquqi riskləri önləyir və IPO/PE audit hazırlığını gücləndirir.',
        },
        'pool-cyber-b': {
          title: 'Bağlanışı ləngitməmək üçün sürətli yamaq et və hadisəni gizli saxla',
          description:
            'Təcili İT xərcini minimal saxla və əsaslı [[internal-controls|Daxili Nəzarət]] yeniləməsi olmadan manuel fakturalamaya keç.',
          feedback:
            'Anlıq nağd çıxışından qaçır, lakin açıq boşluqları saxlamaq ağır uyğunluq və təkrar hücum riski yaradır.',
          balanceSheetNote:
            'Həll olunmamış əməliyyat riski gələcək maliyyələşmə auditlərində ciddi xəbərdarlıq yaradır.',
        },
      },
    },
    'pool-export-incentive-grant': {
      categoryBadge: 'YAŞIL İXRAC QRANTI',
      title: 'Ticarət Nazirliyindən Geri Qaytarılmayan Yaşıl İxrac Qrantı',
      description:
        'Təsdiqlənmiş yaşıl sertifikatınız və yüksək nüfuzunuz sayəsində sertifikatlaşdırma və günəş enerjisi xərclərinin 30%-ni qarşılayan [[export-subsidy|İxrac Subsidiyasına]] uyğun oldunuz; bu [[non-dilutive-capital|Payı Seyrəltməyən Kapital]] layihənin [[net-present-value|Xalis Cari Dəyərini (NPV)]] yüksəldir.',
      marketSignal: 'QRANT FÜRSƏTİ: 30% Yaşıl Xərc Geri Ödənişi · Sıfır Borc',
      choices: {
        'pool-grant-a': {
          title: 'Qrantı al; nağdı borc azaltma və likvidlik ehtiyatına yönəlt',
          description:
            '[[export-subsidy|İxrac Subsidiyasını]] [[non-dilutive-capital|Payı Seyrəltməyən Kapital]] kimi balansa daxil et — nağdı gücləndir və riski endir.',
          feedback:
            'Proaktiv yaşıl sərmayənin zirvə gəliri: pulsuz qrant nağdı birbaşa likvidliyi, mənfəəti və investor inamını qaldırır.',
          balanceSheetNote:
            'Geri qaytarılmayan subsidiya layihə NPV-sini və Sərbəst Pul Axınını dərhal gücləndirir.',
        },
        'pool-grant-b': {
          title: 'Qrant vəsaitini ikinci günəş fazası və Ar-Ge-yə yatır',
          description:
            'Müsbət [[net-present-value|NPV-ni]] böyütmək üçün subsidiyanı yüksək marjalı orqanik texniki parça Ar-Ge-sinə yönəlt.',
          feedback:
            'Davamlılıq üstünlüyünü qatlayır: qrantı Ar-Ge-yə yatırmaq gələcək əməliyyat marjalarını genişləndirir.',
          balanceSheetNote:
            'Sıfır dəyərli dövlət kapitalı ilə yüksək ROIC-li innovativ aktiv artımını maliyyələşdirir.',
        },
      },
    },
    'pool-sovereign-credit-upgrade': {
      categoryBadge: 'SUVEREN REYTİNQ ARTIRIMI',
      title: 'Ölkə Kredit Reytinqi Artımı CDS Spredini 150 bp Endirdi',
      description:
        'Beynəlxalq agentliklərin reytinq artımı 5 illik [[cds-spread|CDS Spredini]] 150 baza bəndi aşağı saldı. Azalan [[sovereign-risk|Suveren Risk]] aparıcı ixracatçılar üçün xarici [[yield-spread|Gəlirlilik Fərqini]] daraldır.',
      marketSignal: 'MAKRO DƏSTƏK: Reytinq Artımı · 5İ CDS -150 bp · Spred Daraldı',
      choices: {
        'pool-cds-a': {
          title: 'Daralan spredlə 3 illik ucuz sindikatlaşdırılmış ixrac krediti bağla',
          description:
            'Aşağı [[yield-spread|Faiz Spredi]] və [[cds-spread|CDS]] mühitindən yararlanaraq 3 illik beynəlxalq ehtiyat kredit xətti kilidlə.',
          feedback:
            'Proaktif kapital bazarı addımı: daralan spredləri bağlamaq WACC-ı endirir və uzunmüddətli likvidlik təminatı verir.',
          balanceSheetNote:
            'Baha daxili fonlamanı daha ucuz beynəlxalq limitlə əvəz edərək faiz qarşılama əmsalını yaxşılaşdırır.',
        },
        'pool-cds-b': {
          title: 'Cari borc strukturunu saxla və yalnız orqanik nağd istehsalına odaklan',
          description:
            'Yeni xarici kredit müqaviləsi imzalamadan aşağı [[sovereign-risk|Suveren Risk]] mühitinin üstünlüyündən sakit yararlan.',
          feedback:
            'Sadə və zahmətsiz yanaşma: əlavə mürəkkəblik yaratmadan yaxşılaşan makro iqlimdən ölçülü fayda götürür.',
          balanceSheetNote:
            'Təmiz, mühafizəkar borc profilini qoruyarkən aşağı ölkə riskindən passiv faydalanır.',
        },
      },
    },
  },
  stances: {
    'stance-debt-paydown': {
      title: 'Aqressiv Borc Azaltma',
      description: 'Kredit nüfuzunu gücləndirmək və faiz yükünü azaltmaq üçün artıq nağdı əsas borc ödənişinə yönəlt.',
      modifierLabel: 'Borc Qalxanı (Növbəti Rüb -5 Risk)',
      modifierDescription: 'Azalan borc yükü növbəti əsas qərarda Risk Səviyyəsini -5 bənd azaldır.',
    },
    'stance-wc-buffer': {
      title: 'İşçi Kapitalı Buferi',
      description: 'Qəfil makro şoklara qarşı yığım intizamını gücləndir və likvid EUR/nağd ehtiyatı saxla.',
      modifierLabel: 'Likvidlik Buferi (Növbəti Rüb +5 Likvidlik)',
      modifierDescription: 'Hazır nağd buferi növbəti əsas rüb qərarında +5 Likvidlik dəstəyi verir.',
    },
    'stance-rd-export': {
      title: 'Ar-Ge və İxrac Genişlənməsi',
      description: 'Yüksək marjalı ixrac sifarişləri üçün texniki parça Ar-Ge-sinə və sərgilərə investisiya et.',
      modifierLabel: 'İxrac İmpulsu (Növbəti Rüb +5 Mənfəət)',
      modifierDescription: 'Yeni kolleksiyalar növbəti əsas rübdə +5 Mənfəətlilik töhfəsi yaradır.',
    },
    'stance-cost-defense': {
      title: 'Xərc İxtisarı və Marja Müdafiəsi',
      description: 'İnzibati xərcləri azaldın, logistika müqavilələrini yeniləyin və parça itkisini minimuma endirin.',
      modifierLabel: 'Səmərəli Əməliyyat (Növbəti Rüb +5 Mənfəət)',
      modifierDescription: 'Sadələşdirilmiş xərc strukturu növbəti əsas qərarda +5 Mənfəətlilik dəstəyi verir.',
    },
  },
  flags: {
    hedged_fx: 'Məzənnə Qorunmalı',
    cash_depleted: 'Spot Nağd Azaldı',
    unhedged_gamble: 'Açıq Məzənnə Riski',
    used_factoring: 'İxrac Faktorinqi',
    took_try_loan: 'Dəyişən TRY Krediti',
    delayed_suppliers: 'Gecikən Təchizatçı',
    german_volume_locked: 'Alman Həcmi Bağlı',
    lost_german_client: 'Alman Müştəri İtkisi',
    fast_cash_cycle: '15G Sürətli Yığım',
    conservative_y2: 'Mühafizəkar Y2 Yolu',
    us_expansion_y2: 'Şimali Amerika Açılımı',
    jv_restructure_y2: 'Təchizatçı JV Strukturu',
    collateral_pledged: 'Zavod Girovlu',
    esg_certified: 'ESG Yaşıl Keçid',
    green_certified: 'CBAM Yaşıl Sertifikatlı',
    acquired_rival: 'Bursa Rəqibi Alındı',
    pe_backed: 'Avropa PE Dəstəkli',
    ipo_track: 'IPO Hazırlıq Yolu',
  },
  failStates: {
    liquidity: {
      headline: 'Likvidlik Çöküşü — Texniki Defolt',
      economicReason:
        'İxrac debitor borcları yığılmadan nağd ehtiyatlarınız sıfırlandı. Təcili əməkhaqqı, vergi və təchizatçı ödənişlərini qarşılaya bilməmək fəaliyyətin dayanmasına və bank yenidənqurmasına yol açdı.',
      remediationTip:
        'Makro şoklarda Nağd Çevrilmə Dövrünü erkən qoruyun: Likvidlik 35-in altına enmədən İşçi Kapitalı Buferi və ya 15 günlük ödəniş razılaşmalarından istifadə edin.',
    },
    profitability: {
      headline: 'Struktur Mənfəət Çöküşü — Vəzifədən Kənarlaşdırma',
      economicReason:
        'Qorunmasız məzənnə zərərləri, dəyişən faiz yükü və ağır qiymət güzəştləri əməliyyat marjanızı tam əridib. Davamlı zərər öz kapitalını tükətdiyi üçün İdarə Heyəti CFO-nu dəyişdi.',
      remediationTip:
        'Qısamüddətli likvidlik həllərini vahid iqtisadiyyatla tarazlayın: məzənnə uyğunsuzluğunu hedcinq edin və Xərc İxtisarı və ya İxrac Genişlənməsi mövqelərindən yararlanın.',
    },
    marketTrust: {
      headline: 'Bazar İnamı Sıfırlandı — Kredit və Təchizat Donması',
      economicReason:
        'Təchizatçı gecikmələri, keyfiyyət cərimələri və sərt alıcı siyasəti institusional etibarı yox etdi. Banklar kredit limitlərini ləğv etdi və təchizatçılar yalnız nağd işləməyə keçdi.',
      remediationTip:
        'Bazar inamı görünməz kredit xəttidir: təchizatçı ödənişlərini gecikdirməkdən qaçın və güzəştli ESG maliyyələşməsi üçün Bazar İnamını 65-dən yuxarı saxlayın.',
    },
    risk: {
      headline: 'Risk Həddi Aşıldı (100/100) — Ödəmə Qabiliyyəti Böhranı',
      economicReason:
        'Qorunmasız məzənnə mövqeyi, yüksək faizli borclanma və 500 bp faiz artımı zamanı aqressiv genişlənmə balans riskini qırılma nöqtəsinə çatdırdı. Kovenantlar pozuldu və kreditorlar müdaxilə etdi.',
      remediationTip:
        'Risk rüblər boyu qatlanaraq artır. Riski 65 həddindən aşağı saxlamaq üçün FX hedcinqi və Aqressiv Borc Azaltma mövqelərindən istifadə edin.',
    },
  },
  interviewTakeaways: [
    {
      topic: 'İkinci Dərəcəli Təsirlər və Çoxillik Yol Asılılığı',
      talkingPoint:
        'Müsahibələrdə 1-ci il xəzinə qərarlarının 2-ci və 3-cü illərə necə əks olunduğunu vurğulayın: təchizatçını gecikdirmək Q3 inamını vurur, dəyişən TRY krediti Q4 faiz şokunu qatlayır.',
    },
    {
      topic: 'Kovenantlar, Reytinq İzləməsi və Makro Tsikl Dönüşləri',
      talkingPoint:
        'Tam tsikl xəzinə strategiyasını göstərin: +500 bp sərtləşmədə likvidliyi qoruyun, 3-cü ildə pul-kredit yumşalması və CDS enişi başladıqda isə borcları uzun müddətə yenidən maliyyələşdirin.',
    },
    {
      topic: 'Əməliyyat Keyfiyyətini Qiymətləndirmə Əmsallarına (EV/EBITDA və ROIC) Bağlamaq',
      talkingPoint:
        'İnstitusional çıxış əmsallarının yalnız gəlir həcmindən asılı olmadığını izah edin: təmiz korporativ idarəetmə, JIT stok dövriyyəsi və ROIC > WACC balansı EV/EBITDA əmsalını böyüdür.',
    },
  ],
  flagInterviewTakeaways: {
    green_certified: {
      topic: 'Maliyyə Üstünlüyü Kimi CBAM Yaşıl Sertifikatlaşdırma',
      talkingPoint:
        'Q6-dakı günəş enerjisi və su təkrar emalı investisiyasını yüksək gəlirli strateji qalxan kimi təqdim edin: 9% AB sərhəd vergisindən qaçdınız, 30% qrant açdınız və ESG qiymətləndirmə mükafatı qazandınız.',
    },
    acquired_rival: {
      topic: 'Tsikl-Əleyhinə Endirimli Satınalma və Şaquli İnteqrasiya',
      talkingPoint:
        'Bursa toxuculuq zavodunu ~0.55x dəyərlə almağın ümumi EBITDA-nı necə böyütdüyünü və satınalmadan sonra Borc/Kapital riskini necə nəzarətdə saxladığınızı izah edin.',
    },
    pe_backed: {
      topic: 'İnstitusional Böyümə Kapitalı və Risksiz Miqyaslanma (PE Dəstəyi)',
      talkingPoint:
        '40% Avropa özəl kapital ortaqlığının borcla böyümədən üstünlüyünü vurğulayın: borcsuz likvidlik inyeksiyası kaldıracı azaltdı və qlobal pərakəndə şəbəkələrini açdı.',
    },
    ipo_track: {
      topic: 'Təsisçi Müstəqilliyi və İctimai Bazar Qiymətləndirməsi (IPO)',
      talkingPoint:
        'PE-ni rədd edib IPO yolunu seçməyin əvəzini izah edin: əsas nəzarəti qorumaq üçün ilkin anderraytinq xərcləri, güclü daxili nəzarət və bazar zamanlaması intizamı tələb olunur.',
    },
    us_expansion_y2: {
      topic: 'Coğrafi Şaxələndirmə ilə Təbii Məzənnə Hedcinqi (ABŞ Açılımı)',
      talkingPoint:
        'Şimali Amerika USD alıcılarına çıxışın USD pambıq idxalına qarşı necə təbii hedcinq yaratdığını və 90 günlük çevrilmə dövrünü Akkreditivlə necə idarə etdiyinizi vurğulayın.',
    },
    conservative_y2: {
      topic: 'Əməliyyat Çiyini və Güc İstifadəsinin İdarə Edilməsi (Mühafizəkar Y2)',
      talkingPoint:
        '50% faiz dövründə CapEx dondurmağın ödəmə qabiliyyətini necə qoruduğunu və Q5-də yaranan 62% güc istifadəsi boşluğunu necə həll etdiyinizi izah edin.',
    },
    jv_restructure_y2: {
      topic: 'Şaquli Uyğunlaşma və Korporativ İdarəetmə Tarazlığı (JV)',
      talkingPoint:
        'Təchizatçıların səhm ortağına çevrilməsinin baha bank kreditini necə əvəzlədiyini, lakin müstəqil transfer qiymətqoyması komitəsinin niyə vacib olduğunu göstərin.',
    },
    hedged_fx: {
      topic: 'İntizamlı Xəzinə Hedcinqi və Audit Hazırlığı',
      talkingPoint:
        'Q1-dən etibarən Forvard Müqavilələrinin məzənnə proqnozu üçün deyil, marja sabitliyi üçün edildiyini və 2-ci il vergi auditini necə sürətləndirdiyini qeyd edin.',
    },
    fast_cash_cycle: {
      topic: 'Qiymət və İşçi Kapitalı Tarazlığı (15 Günlük Sürətli Yığım)',
      talkingPoint:
        '45–50% faiz mühitində 3% endirim qarşılığında debitor yığımını 60 gündən 15 günə salmağın maliyyə xərcində 3%-dən qat-qat çox qənaət gətirdiyini əsaslandırın.',
    },
  },
};
