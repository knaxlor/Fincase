import type { ScenarioAzOverlay } from './azOverlay';

export const AZ_SCENARIO_2: ScenarioAzOverlay = {
  title: 'Mərkəzi Bank PPK Üzvü: Staqflyasiya İpində Tarazlıq',
  subtitle:
    '48% inflyasiya, zəif xalis valyuta ehtiyatları, fiskal üstünlük, neft şokları və bank dürasiya stresi altında 12 rüb pul-kredit siyasətini idarə edin.',
  role: 'Səsvermə Hüquqlu PPK Üzvü · Mərkəzi Bank',
  companyContext:
    'İllik 48% inflyasiya, dərin mənfi real faiz, zəif valyuta ehtiyatları və zəifləyən sənaye fonunda Pul-Kredit Siyasəti Komitəsinə qoşulursunuz; məqsədiniz staqflyasiya çöküşü yaratmadan qiymət sabitliyini bərpa etməkdir.',
  difficultyAz: 'İrəli Səviyyə',
  scoreLabel: '3 İllik PPK Balı',
  metricLabels: {
    liquidity: { az: 'Valyuta Ehtiyatları', shortAz: 'VAL' },
    profitability: { az: 'Qiymət Sabitliyi', shortAz: 'QİY' },
    marketTrust: { az: 'MB Etimadı', shortAz: 'ETİ' },
    risk: { az: 'Resessiya Riski', shortAz: 'RES', collapseHintAz: '100 = Sərt Eniş' },
  },
  macroIndicators: {
    headlineInflation: { label: 'Ümumi İnflyasiya', shortLabel: 'İQİ', suffix: '%' },
    policyRate: { label: 'Uçot Dərəcəsi', shortLabel: 'UÇOT', suffix: '%' },
    unemployment: { label: 'İşsizlik', shortLabel: 'İŞSİZ', suffix: '%' },
    currentAccount: { label: 'Cari Əməliyyatlar Balansı', shortLabel: 'CARİ', suffix: '% ÜDM' },
  },
  quarterThemes: {
    1: 'İlk PPK Faiz Qərarı və Ortodoks Dönüş',
    2: 'Artıq Likvidlik və Sterilizasiya Əməliyyatları',
    3: 'Fiskal Üstünlük və Seçkiqabağı Xərclər',
    4: '1-ci İl İnflyasiya Hesabatı və Gözlənti Lövbəri',
    5: 'Kapital Axınları, Kredit Stresi və Məzənnə Testi',
    6: 'Qlobal Əmtəə və Enerji Təklifi Şoku',
    7: 'Bank Sektoru Müddət Uyğunsuzluğu',
    8: 'Suveren Kredit Reytinqi İcmalı',
    9: 'Xidmət İnflyasiyası və İcarə Yapışqanlığı',
    10: 'Qlobal Fed/ECB Faiz Dönüşü',
    11: 'Struktur İslahatlar və Pul Siyasətinin Sərhədləri',
    12: '3 İllik Mandatın Sonu — Pul Siyasəti Mirası',
  },
  coreEvents: {
    'mpc-y1-q1-inaugural-rate': {
      title: '48% İnflyasiya Altında İlk PPK Faiz Qərarı',
      situation:
        'Ümumi inflyasiya illik 48%-ə yüksəldiyi halda uçot dərəcəsi 35%-də qalıb və [[real-interest-rate|Real Faiz Dərəcəsi]] dərin mənfidədir. Qlobal bazarlar [[taylor-rule|Teylor Qaydasına]] əsaslanaraq [[monetary-transmission|Pul-Kredit Ötürücülüyünü]] bərpa edəcək qətiyyətli addım gözləyir.',
      marketSignal: 'İQİ 48.0% · Uçot Dərəcəsi 35.0% · Real Faiz -13.0%',
      choices: {
        'mpc-q1-a': {
          title: '650 baza bəndi aqressiv faiz artımı et (41.5%-ə qaldır)',
          description:
            'Mənfi [[real-interest-rate|Real Faiz Dərəcəsini]] sürətlə bağlamaq və qəti ortodoks dönüş göstərmək üçün [[taylor-rule|Teylor Qaydası]] ilə sərtləş.',
          feedback:
            'Qətiyyətli ortodoks siqnal: xarici istiqraz alıcıları dönüşü alqışlayır və ehtiyatlar sabitləşir, lakin yüksələn faizlər kredit tələbini soyudur.',
          balanceSheetNote:
            'Öndən yüklənmiş sərtləşdirmə Mərkəzi Bank etimadını bərpa edir və uzunmüddətli dezinflasiya bədəlini azaldır.',
        },
        'mpc-q1-b': {
          title: 'Artımı qorumaq üçün ehtiyatlı 250 baza bəndi artım seç',
          description:
            'Sənaye məşğulluğunu qorumaq üçün uçot dərəcəsini 37.5%-ə qaldır, lakin hələ də mənfi qalan [[real-interest-rate|Real Faiz]] səbəbindən bazar şübhəsini qəbul et.',
          feedback:
            'Təcili resessiya panikasının qarşısını alır, lakin əyrinin gerisində qalmaq valyuta çıxışı və tərəddüd doğurur.',
          balanceSheetNote:
            '48% inflyasiyada həddən artıq tədricilik ötürücülük mexanizmini zəiflədir.',
        },
        'mpc-q1-c': {
          title: 'Faizi sabit saxla və makroprudensial kredit tavanlarına arxalan',
          description:
            'Uçot dərəcəsini 35%-də saxla və ortodoks [[monetary-transmission|Ötürücülük]] əvəzinə kommersiya kreditlərinə inzibati limit qoy.',
          feedback:
            'Qısa müddətdə iş yerlərini saxlayır, lakin investorlar yerli aktivlərdən çıxır, valyuta ehtiyatları əriyir və inflyasiya gözləntiləri pisləşir.',
          balanceSheetNote:
            'İnzibati məhdudiyyətlər artıq pul likvidliyini çəkmədən bank qiymətqoymasını pozur.',
        },
      },
    },
    'mpc-y1-q2-sterilization': {
      title: 'Artıq Daxili Likvidlik və Zəif Əmanət Ötürücülüyü',
      situation:
        'Q1 qərarına baxmayaraq banklararası artıq likvidlik depozit faizlərini uçot dərəcəsindən 600 bp aşağı saxlayır. [[reserve-requirement-ratio|Məcburi Ehtiyat Norması]] və ya [[open-market-operations|Açıq Bazar Əməliyyatları]] ilə [[sterilization|Sterilizasiya]] edilməsə, əhali valyutaya yönəlməyə davam edəcək.',
      marketSignal: 'Bank Likvidliyi: Artıq · Depozit Faizi -600 bp vs Uçot',
      choices: {
        'mpc-q2-a': {
          title: 'Kommersiya bankları üçün Məcburi Ehtiyat Normalarını qaldır',
          description:
            'Artıq nağdı dərhal bloklamaq və əmanət faizlərini qaldırmaq üçün [[reserve-requirement-ratio|Məcburi Ehtiyat Normasını]] sərt artır.',
          feedback:
            'Banklardakı artıq pulu sürətlə çəkir və depozit faizlərini uçot dərəcəsinə yaxınlaşdırır, lakin özəl kreditləri yavaşladır.',
          balanceSheetNote:
            'Mərkəzi Bankdakı məcburi ehtiyat qalıqlarını böyüdərək effektiv pul multiplikatorunu kiçildir.',
        },
        'mpc-q2-b': {
          title: 'Açıq Bazar Əməliyyatları ilə Mərkəzi Bank likvidlik notları burax',
          description:
            'Artıq likvidliyi bazar qiyməti ilə səliqəli çəkmək üçün [[open-market-operations|Açıq Bazar Əməliyyatları]] və [[sterilization|Sterilizasiya]] notları tətbiq et.',
          feedback:
            'Nümunəvi bazar sterilizasiyası: banklara əlavə tənzimləyici yük salmadan faiz uyğunluğunu bərpa edir və yüksək etimad qazandırır.',
          balanceSheetNote:
            'Mərkəzi Bank notları kredit bölgüsünü pozmadan pul bazasındakı artıqlığı təmiz çəkir.',
        },
        'mpc-q2-c': {
          title: 'Bank mənfəətini qorumaq üçün bazar likvidliyinə toxunma',
          description:
            'Əmanət rəqabətinin faizləri zamanla yüksəldəcəyinə ümid edərək artıq likvidliyə müdaxilə etmə.',
          feedback:
            'Ucuz depozit faizləri qalır, daxili valyuta tələbi sürətlənir və sərtləşmə dövrünün inandırıcılığı aşınır.',
          balanceSheetNote:
            'Sterilizasiya edilməyən likvidlik qısamüddətli faizləri faiz dəhlizinin alt sərhədinə sıxır.',
        },
      },
    },
    'mpc-y1-q3-fiscal-dominance': {
      title: 'Fiskal Üstünlük Şoku və Seçkiqabağı Xərc Paketi',
      situation:
        'Xəzinə gözlənilməz büdcə stimulu və dövlət sektorunda maaş artımı elan edərək [[aggregate-demand|Məcmu Tələbi]] alovlandırır; bazarlarda [[fiscal-dominance|Fiskal Üstünlük]] və [[crowding-out|Sıxışdırıb Çıxarma]] narahatlığı artır. [[forward-guidance|Sözlü Yönləndirməniz]] həlledicidir.',
      marketSignal: 'FİSKAL ŞOK: Büdcə Kəsiri +1.8% ÜDM · İstehlak Sürətlənir',
      choices: {
        'mpc-q3-a': {
          title: 'Sərt Sözlü Yönləndirmə ver: faizlər daha uzun müddət yüksək qalacaq',
          description:
            '[[fiscal-dominance|Fiskal Üstünlüyə]] qarşı aydın [[forward-guidance|Sözlü Yönləndirmə]] ilə hər fiskal genişlənmənin sərt pul siyasəti ilə neytrallaşdırılacağını elan et.',
          feedback:
            'Həqiqi Mərkəzi Bank iradəsi nümayiş etdirir: istiqraz gəlirlilikləri sabitləşir və gözləntilər nəzarətdə qalır.',
          balanceSheetNote:
            'Etibarlı sərt yönləndirmə fiskal genişlənmə qarşısında institusional müstəqilliyi təsdiqləyir.',
        },
        'mpc-q3-b': {
          title: 'İstiqraz gəlirliliklərini məhdudlaşdırmaq üçün Xəzinə ilə səssiz razılaş',
          description:
            'Xəzinə borclanmasını ucuzlaşdırmaq və [[crowding-out|Sıxışdırmanı]] azaltmaq üçün banklara aşağı gəlirli dövlət istiqrazı tutma tələbi qoy.',
          feedback:
            'Qısa müddətdə Xəzinəni rahatladır, lakin fiskal üstünlüyə boyun əymək etimadı dağıdır və banklarda gizli dürasiya riski yığır.',
          balanceSheetNote:
            'Maliyyə repressiyası faizlər artdıqda banklarda böyük dürasiya zərərləri yaradır.',
        },
        'mpc-q3-c': {
          title: 'İstehlak kredit kartı taksitlərini və pərakəndə limitləri sərtləşdir',
          description:
            'Uçot dərəcəsini dəyişmədən qızışmış ev təsərrüfatı [[aggregate-demand|Məcmu Tələbini]] seçici kredit məhdudiyyəti ilə soyut.',
          feedback:
            'İdxal istehlak malları tələbini tez azaldır və ticarət kəsirini daraldır, lakin pərakəndə alıcılıq gücünü sıxır.',
          balanceSheetNote:
            'Ev təsərrüfatı kredit sürətini yavaşladaraq fiskal stimulu qismən tarazlayır.',
        },
      },
    },
    'mpc-y1-q4-inflation-report': {
      title: '1-ci İl İnflyasiya Hesabatı və 42%-də Yapışan Gözləntilər',
      situation:
        '1-ci il bitərkən əhali və biznesin [[inflation-expectations|İnflyasiya Gözləntiləri]] rəsmi 25% hədəfdən xeyli yuxarı — 42%-də qalır. Ağır mənfi [[output-gap|Buraxılış Boşluğu]] yaratmadan etibarlı [[anchoring|Lövbərlənmə]] üçün 2-ci il strategiyanızı seçin.',
      marketSignal: 'Gözlənti Sorğusu: 42.0% vs 25.0% Hədəf · 2-ci İl Çərçivəsi',
      choices: {
        'mpc-q4-a': {
          title: 'Etimadı bərpa etmək üçün şəffaf və real hədəf yenilənməsi dərc et',
          description:
            '[[anchoring|Lövbərlənmə]] etibarını bərpa etmək və [[inflation-expectations|İnflyasiya Gözləntilərini]] ardıcıl endirmək üçün aralıq proqnozu dürüst yenilə.',
          feedback:
            'Bazarlar real şəffaflığı xəyali hədəflərdən üstün tutur: etimad sıçrayır və xarici fondlar 2-ci il üçün bazarı izləməyə başlayır.',
          balanceSheetNote:
            'Real aralıq hədəflər proqnoz xətasını daraldır və beynəlxalq portfel axınlarını açır.',
        },
        'mpc-q4-b': {
          title: '25% hədəfini qoru və fövqəladə sərtləşdirmə öhdəliyi götür',
          description:
            'İnflyasiyanı sürətlə 25%-ə endirmək üçün əlavə sərt faiz artımları vəd et — 2-ci ildə kəskin mənfi [[output-gap|Buraxılış Boşluğunu]] qəbul et.',
          feedback:
            'Sürətli dezinflasiya impulsu verir, lakin həddən artıq sərtlik 2-ci ilə girərkən sənaye PMI-nı daralmaya itələyir.',
          balanceSheetNote:
            'Fillips əyrisi tarazlığını kəskinləşdirir: sürətli İQİ enişi qarşılığında artan KOB kredit stresi.',
        },
        'mpc-q4-c': {
          title: 'Real məzənnə sabitliyi ilə ixrac rəqabətçiliyinə üstünlük ver',
          description:
            'İxracatçıları və məşğulluğu qorumaq üçün aktiv valyuta idarəetməsinə keç — daha ləng dezinflasiyanı qəbul et.',
          feedback:
            'İxrac sifarişlərini və iş yerlərini müvəqqəti dəstəkləyir, lakin məzənnəyə birbaşa müdaxilə 2-ci ildə paralel bazar fərqi riski doğurur.',
          balanceSheetNote:
            'Həm daxili faizi, həm də məzənnəni eyni vaxtda hədəfləmək qeyri-mümkün üçlük prinsipi ilə ziddiyyət təşkil edir.',
        },
      },
    },
    'mpc-y2-q5-carry-inflows': {
      title: 'Carry Trade Axını və Sürətli Real Bahalaşma',
      situation:
        'Q4-dəki şəffaf lövbəriniz yerli istiqrazlara güclü xarici [[carry-trade|Carry Trade]] axını gətirdi. Valyuta sürətlə bahalaşaraq idxal inflyasiyasını endirir, lakin [[current-account-deficit|Cari Əməliyyatlar Kəsirini]] böyüdür və [[fx-reserve-accumulation|Valyuta Ehtiyatı Toplama]] pəncərəsi açır.',
      marketSignal: 'ROTA [transparent_anchor_y2]: Xarici İstiqraz Axını +$8.5M · REVM Artır',
      choices: {
        'mpc-q5-trans-a': {
          title: 'Xalis Valyuta Ehtiyatlarını bərpa etmək üçün bazardan artıq USD al',
          description:
            'Aşırı real bahalaşmanı cilovlayaraq [[current-account-deficit|Cari Kəsiri]] qorumaq üçün intizamlı [[fx-reserve-accumulation|Ehtiyat Toplanması]] apar.',
          feedback:
            'Ustalıqla xarici balans idarəetməsi: gələcək qlobal şoklara qarşı ehtiyatlar sürətlə dolur və dezinflasiyaya minimal təsir edir.',
          balanceSheetNote:
            'Borcsuz Xalis Beynəlxalq Ehtiyatları böyüdür və həddən artıq real bahalaşmanın qarşısını alır.',
        },
        'mpc-q5-trans-b': {
          title: 'İdxal inflyasiyasını əzmək üçün tam məzənnə bahalaşmasına icazə ver',
          description:
            'İxracatçılar çətinlik çəksə belə ümumi inflyasiyanı kəskin endirmək üçün valyuta bazarına müdaxilə etmə.',
          feedback:
            'İdxal qiymətləri ucuzlaşdıqca İQİ sürətlə enir, lakin sənayedə ixtisarlar artır və cari kəsir genişlənir.',
          balanceSheetNote:
            'Məzənnə əsaslı dezinflasiya sürətli İQİ qələbəsi gətirir, lakin xarici ticarət tarazlığını zəiflədir.',
        },
        'mpc-q5-trans-c': {
          title: 'İsti pul axınlarına müvəqqəti saxlama müddəti vergisi qoy',
          description:
            'Spekulyativ dəyişkənliyi azaltmaq üçün qısamüddətli [[carry-trade|Carry Trade]] vəsaitlərinə kapital giriş vergisi tətbiq et.',
          feedback:
            'Spekulyativ axınları tez zəiflədir, lakin qəfil kapital nəzarəti siqnalı uzunmüddətli istiqraz investorlarını narahat edir.',
          balanceSheetNote:
            'Kapital girişi vergisi qısamüddətli dalğalanmanı azaldır, lakin suveren risk mükafatını yüksəldir.',
        },
      },
    },
    'mpc-y2-q5-hard-landing-sme': {
      title: 'Sənaye Daralması və KOB Kredit Sıxışması',
      situation:
        'Q4-dəki fövqəladə sərtləşdirmə sənaye PMI-nı daralmaya saldı. [[phillips-curve|Fillips Əyrisi]] boyunca işsizlik artır, KOB-larda [[npl|Problemli Kreditlər (NPL)]] yüksəlir və bank sistemi [[credit-crunch|Kredit Daralmasına]] daxil olur.',
      marketSignal: 'ROTA [hard_landing_y2]: İstehsal PMI 44.2 · KOB NPL Sıçrayır',
      choices: {
        'mpc-q5-hard-a': {
          title: 'KOB təzyiqinə baxmayaraq inflyasiya ətalətini qırmaq üçün faizi saxla',
          description:
            'Erkən yumşalmanı rədd et və baza inflyasiyası qəti qırılana qədər [[phillips-curve|Fillips Əyrisi]] yavaşlamasına döz.',
          feedback:
            'Volker tipli qətiyyət inflyasiya ətalətini qırır və böyük etimad qazandırır, lakin artan işsizlik Resessiya Riskini təhlükəli həddə yaxınlaşdırır.',
          balanceSheetNote:
            'Məcmu tələbi və idxalı sürətlə soyudur, eyni zamanda banklarda problemli kredit ehtiyatı tələbini artırır.',
        },
        'mpc-q5-hard-b': {
          title: 'İxracatçılar üçün hədəfli güzəştli yenidən uçot krediti aç',
          description:
            'Əsas uçot dərəcəsini endirmədən iş yerlərini və valyuta axınını qorumaq üçün ixracatçılara seçici dəstəklə [[credit-crunch|Kredit Daralmasını]] yumşalt.',
          feedback:
            'İxracatçı sənayeyə nəfəs verir və ehtiyatları dəstəkləyir, lakin seçici subsidiya tək-faiz sadəliyini bir qədər mürəkkəbləşdirir.',
          balanceSheetNote:
            'Real sektor məşğulluğunu qoruyarkən ixrac valyuta daxilolmalarını ehtiyatlara yönləndirir.',
        },
        'mpc-q5-hard-c': {
          title: 'Erkən 200 baza bəndi rahatladıcı faiz endirimi et',
          description:
            'Artan [[npl|Problemli Kreditləri]] dayandırmaq üçün erkən endirimə keç — lakin qəfil etimad itkisini gözə al.',
          feedback:
            'KOB maliyyə təzyiqini dərhal azaldır, lakin inflyasiya qırılmadan endirim etmək valyuta çıxışını və qiymət gözləntilərini yenidən alovlandırır.',
          balanceSheetNote:
            'Dur-get pul siyasəti etimadı kəskin zədələyir və gələcəkdə daha baha faiz artımı tələb edir.',
        },
      },
    },
    'mpc-y2-q5-fx-managed-spreads': {
      title: 'Paralel Məzənnə Fərqi və Xalis Ehtiyat Əriməsi',
      situation:
        'Aylarla davam edən idarəolunan məzənnə müdafiəsi rəsmi bank kursu ilə paralel bazar arasında 7%-lik [[dual-exchange-rate|İkili Məzənnə]] fərqi yaradıb, [[net-international-reserves|Xalis Beynəlxalq Ehtiyatları]] əridir və [[balance-of-payments|Tədiyyə Balansını]] sıxır.',
      marketSignal: 'ROTA [fx_managed_y2]: Paralel Fərq 7.0% · Xalis Ehtiyatlar Enir',
      choices: {
        'mpc-q5-fx-a': {
          title: 'Məzənnə müdafiəsini dayandır və sərbəst üzən məzənnəyə keç',
          description:
            '[[dual-exchange-rate|İkili Məzənnə]] təhrifini bir gündə aradan qaldır, ehtiyat itkisini dayandır və [[balance-of-payments|Tədiyyə Balansını]] bazara burax.',
          feedback:
            'Birdəfəlik sərt inflyasiya ötürücülüyü yaratsa da, süni müdafiəni bitirmək ehtiyat qanamasını dayandırır və bazar şəffaflığını bərpa edir.',
          balanceSheetNote:
            'İkili məzənnənin ləğvi rəsmi ixrac valyuta daxilolmalarını yenidən canlandırır.',
        },
        'mpc-q5-fx-b': {
          title: 'İkitərəfli mərkəzi bank valyuta svop xətti razılaşdır',
          description:
            'İdarəolunan məzənnəni saxlayaraq ikitərəfli svop xətti ilə ümumi ehtiyatları dəstəklə — lakin analitiklərin svopsuz [[net-international-reserves|Xalis Ehtiyatlara]] baxdığını unutma.',
          feedback:
            'Təcili tədiyyə balansı nəfəsi qazandırır, lakin reytinq agentlikləri borclanılmış svop ehtiyatlarını xalis hesabdan çıxır.',
          balanceSheetNote:
            'Ümumi valyuta likvidliyini artırarkən balansdankənar svop öhdəliyi yaradır.',
        },
        'mpc-q5-fx-c': {
          title: 'İxracatçılar üçün məcburi valyuta satışı qaydalarını sərtləşdir',
          description:
            'Valyuta daxilolmasını məcbur etmək üçün ixracatçıların valyuta gəlirinin daha böyük hissəsini Mərkəzi Banka satmasını tələb et.',
          feedback:
            'Qısa müddətdə kassaya dollar gətirir, lakin sərt məhdudiyyətlər qeyri-rəsmi hesablaşmaları təşviq edir və biznes inamını zədələyir.',
          balanceSheetNote:
            'Məcburi valyuta satışı ixrac rəqabətçiliyi üzərində gizli vergi təsiri yaradır.',
        },
      },
    },
    'mpc-y2-q6-oil-shock': {
      title: 'Brent Neftində +28% Sıçrayış və Xərc İnflyasiyası Dalğası',
      situation:
        'Geosiyasi gərginlik qlobal Brent neftini 3 həftədə 28% qaldıraraq klassik [[cost-push-inflation|Xərc İnflyasiyası]] yaradır. [[second-round-effects|İkinci Dalğa Təsirlərinin]] əməkhaqqı və xidmətlərə yayılmasını önləmək üçün [[core-vs-headline-inflation|Baza və Ümumi İnflyasiyanı]] ayırd etməlisiniz.',
      marketSignal: 'ENERJİ ŞOKU: Brent Neft +28% · Enerji İdxal Hesabı Artır',
      consequences: {
        'mpc-q6-consequence-hawk': {
          title: 'Keçmiş Qərar Üstünlüyü: Lövbərlənmiş Gözləntilər Neft Ötürücülüyünü Sərhədlədi',
          description:
            '1-ci ildəki ortodoks dönüşünüz bazar gözləntilərini lövbərlədiyi üçün enerji xaric sektorlarda panik qiymət artımı baş vermədi.',
        },
        'mpc-q6-consequence-unorthodox': {
          title: 'Keçmiş Qərar Təsiri: Lövbərsiz Gözləntilər Enerji Şokunu Böyütdü',
          description:
            '1-ci ildə ortodoks faiz əvəzinə kredit limitlərinə arxalandığınız üçün pərakəndəçilər neft şokunu dərhal bütün baza qiymətlərinə ötürdü.',
        },
      },
      choices: {
        'mpc-q6-a': {
          title: 'İlk dalğa neft şokunu izlə; yalnız Baza İnflyasiya artarsa sərtləş',
          description:
            'Artıq resessiya yaratmadan [[core-vs-headline-inflation|Baza İnflyasiya]] intizamını qoru və [[second-round-effects|İkinci Dalğa Təsirlərinə]] hazır ol.',
          feedback:
            'Yetkin mərkəzi bankçılıq: bazarlar təklif şokunda həddən artıq reaksiya verməyən, veriyə əsaslanan incə yanaşmanı yüksək qiymətləndirir.',
          balanceSheetNote:
            'Gözləntilər lövbərlənmiş olduqda xarici enerji şokuna qarşı klassik optimal cavabdır.',
        },
        'mpc-q6-b': {
          title: 'İkinci Dalğa Təsirlərini əzmək üçün dərhal faiz artır',
          description:
            '[[cost-push-inflation|Xərc İnflyasiyasının]] əməkhaqqı və nəqliyyat spiralına çevrilməsinin qarşısını almaq üçün dərhal faiz qaldır.',
          feedback:
            'İnflyasiya yayılmasını qətiyyətlə kəsir və valyuta axını çəkir, lakin neft şoku üzərinə faiz artırmaq istehlakı və artımı sıxır.',
          balanceSheetNote:
            'Qısamüddətli çıxış sabitliyindən üstün olaraq nominal qiymət sabitliyini seçir.',
        },
        'mpc-q6-c': {
          title: 'Hökuməti yanacaq vergilərini büdcədən qarşılamağa çağır',
          description:
            'Uçot dərəcəsini qaldırmadan İQİ-ni qorumaq üçün müvəqqəti yanacaq vergisi güzəşti tövsiyə et.',
          feedback:
            'Yanacaq qiymətlərini və artımı qısa müddətdə yumşaldır, lakin böyüyən büdcə kəsiri istiqraz investorlarını bir qədər narahat edir.',
          balanceSheetNote:
            'Enerji şokunun yükünü istehlakçı qiymətlərindən dövlət büdcəsinə köçürür.',
        },
      },
    },
    'mpc-y2-q7-banking-duration': {
      title: 'Kommersiya Banklarında İstiqraz Zərəri və Müddət Uyğunsuzluğu',
      situation:
        'Yüksək faizlər uzunmüddətli sabit dövlət istiqrazı daşıyan banklarda kəskin [[duration-risk|Dürasiya Riskini]] üzə çıxarıb. İki orta bankda əmanət stresi başlanır; [[moral-hazard|Mənəvi Risk]] yaratmadan [[lender-of-last-resort|Son İnstansiya Kreditoru]] rolunuzu yerinə yetirməlisiniz.',
      marketSignal: 'BANK STRESİ: İstiqraz Dəyər İtkisi Artır · Banklararası Spred +140 bp',
      consequences: {
        'mpc-q7-consequence-yield-suppression': {
          title: 'Keçmiş Qərar Təsiri: Məcburi Aşağı Faizli İstiqrazlar Zərəri Dərinləşdirdi',
          description:
            'Y1 Q3-də bankları aşağı gəlirli Xəzinə istiqrazları tutmağa məcbur etdiyiniz üçün dürasiya zərərləri daha dərindir — resessiya riski yüksəldi.',
        },
      },
      choices: {
        'mpc-q7-a': {
          title: 'Faizi endirmədən girovlu repo likvidlik pəncərəsi aç',
          description:
            'İntizamlı [[lender-of-last-resort|Son İnstansiya Kreditoru]] kimi (Bagehot qaydası) sərt pul siyasətini saxlayaraq istiqraz girovu ilə təcili repo likvidliyi ver.',
          feedback:
            'Maliyyə sabitliyini pul siyasətindən ustalıqla ayırır: inflyasiya hədəfindən dönmədən bank stresini dərhal yatırdır.',
          balanceSheetNote:
            'Müvəqqəti girovlu repo kreditləri inflyasiya intizamını pozmadan likvidlik sıxıntısını həll edir.',
        },
        'mpc-q7-b': {
          title: 'Tənzimləyici istiqraz tutma əmsallarını tədricən yumşalt',
          description:
            'Bankların [[duration-risk|Dürasiya Riskini]] bir neçə rüb ərzində orqanik tarazlaması üçün köhnə məhdudiyyətləri mərhələli ləğv et.',
          feedback:
            'Ani likvidlik şoku yaratmadan bank balanslarının çevikliyini tədricən yaxşılaşdıran ölçülü normallaşmadır.',
          balanceSheetNote:
            'Pul siyasəti mövqeyini dəyişmədən tənzimləyici təhrifləri yavaş-yavaş azaldır.',
        },
        'mpc-q7-c': {
          title: 'Çətinlikdəki bankları birbaşa aktiv alışı ilə xilas et',
          description:
            'Zərərdəki istiqrazları nominal dəyərlə Mərkəzi Bank balansına al — paniği tez dayandır, lakin ağır [[moral-hazard|Mənəvi Risk]] və emissiya bədəlini qəbul et.',
          feedback:
            'Bank müflisləşməsini anında durdurur, lakin zərərlərin monetizasiyası pul bazasını genişləndirir, inflyasiyanı qaldırır və etimadı zədələyir.',
          balanceSheetNote:
            'Sterilizasiya olunmamış xilasetmə özəl riski kamuya yükləyir və bazar intizamını pozur.',
        },
      },
    },
    'mpc-y2-q8-rating-review': {
      title: 'Beynəlxalq Suveren Kredit Reytinqi İcmalı',
      situation:
        'Qlobal reytinq komitələri IMF [[reserve-adequacy|Ehtiyatların Kifayətliliyi (ARA)]] nisbətlərini və faktiki [[central-bank-independence|Mərkəzi Bank Müstəqilliyini]] yoxlayır. Müsbət qərar [[sovereign-spread|Suveren Spredinizi]] kəskin daraldacaq.',
      marketSignal: 'REYTİNQ İCMALI: 5İ Suveren Spred İdarəetmə və Ehtiyatları İzəyir',
      consequences: {
        'mpc-q8-consequence-independence': {
          title: 'Keçmiş Qərar Üstünlüyü: Sübut Olunmuş İnstitusional Müstəqillik Təqdir Edildi',
          description:
            'Reytinq analitikləri Y1 Q3-də seçkiqabağı fiskal üstünlüyə qarşı sərt duruşunuzu Mərkəzi Bank müstəqilliyinin qəti sübutu kimi qiymətləndirdi.',
        },
      },
      choices: {
        'mpc-q8-a': {
          title: 'Sərt qayda əsaslı siyasət və sıfır siyasi müdaxilə təqdim et',
          description:
            'Reytinq artımı qazanmaq üçün şəffaf modelləri, tam [[central-bank-independence|Mərkəzi Bank Müstəqilliyini]] və yüksələn [[reserve-adequacy|ARA]] göstəricilərini təqdim et.',
          feedback:
            'Suveren kredit reytinqi yüksəldi! Suveren spredlər sürətlə daralır və uzunmüddətli institusional kapital yerli istiqrazlara axır.',
          balanceSheetNote:
            'Aşağı suveren spred həm Xəzinə, həm də özəl ixracatçılar üçün xarici borclanma xərcini endirir.',
        },
        'mpc-q8-b': {
          title: 'Sürətli ÜDM artımını və daxili bank dayanıqlığını önə çıxar',
          description:
            'Sərt dezinflasiya qaydaları əvəzinə artım tempini vurğulayaraq yaxın müddətli böyümə əhvalını dəstəklə.',
          feedback:
            'Agentliklər reytinqi "Sabit" proqnozla dəyişməz saxlayır — artımın yaxşı, lakin inflyasiya etibarının hələ əlavə sübut tələb etdiyini qeyd edir.',
          balanceSheetNote:
            'Qaçırılan reytinq artımı 3-cü ilə girərkən xarici borclanma spredlərini yüksək saxlayır.',
        },
        'mpc-q8-c': {
          title: 'Açıq xalis valyuta ehtiyatı alt həddi öhdəliyi götür',
          description:
            'Xarici buferləri bərkitmək üçün rüblük xalis [[reserve-adequacy|ARA]] alt hədəfləri elan et.',
          feedback:
            'Xarici istiqraz sahibləri sərt ehtiyat həddini alqışlayır və ehtiyatlar sürətlə artır, lakin daxili siyasət çevikliyi daralır.',
          balanceSheetNote:
            'Açıq ehtiyat hədləri xarici ödəmə qabiliyyətini lövbərləyir və spekulyativ hücumları çəkindirir.',
        },
      },
    },
    'mpc-y3-q9-services-stickiness': {
      title: 'Son Mil İmtahanı: Xidmət İnflyasiyası 34%-də Sərt Qalır',
      situation:
        'Əmtəə inflyasiyası 18%-ə düşüb, lakin icarə, təhsil və səhiyyə qiymətləri [[backward-indexation|Keçmişə Görə İndeksləşmə]] və [[price-stickiness|Qiymət Yapışqanlığı]] səbəbindən 34%-də qalıb. Faiz endiriminə başlamazdan əvvəl [[services-disinflation|Xidmət İnflyasiyasında Yavaşlamanı]] gözləməlisinizmi?',
      marketSignal: 'Mal İQİ 18.0% · Xidmət İQİ 34.0% · Faiz Endirimi Mübahisəsi',
      choices: {
        'mpc-q9-a': {
          title: 'Xidmət inflyasiyası qırılana qədər faiz endirimini iki rüb təxirə sal',
          description:
            '[[backward-indexation|Keçmişə Görə İndeksləşməni]] məğlub etmək və davamlı [[services-disinflation|Xidmət Dezinflasiyası]] üçün məhdudlaşdırıcı real faizləri saxla.',
          feedback:
            'İcarə və xidmət qiymət ətalətini qəti qırır və etimadı bərkidir, lakin yüksək faizlərin uzanması məşğulluq təzyiqini artırır.',
          balanceSheetNote:
            'Xidmət sərtliyini aşmaq 3-cü ildə tək rəqəmli inflyasiya trayektoriyasını təmin edir.',
        },
        'mpc-q9-b': {
          title: 'Real faizi müsbətdə saxlayaraq ehtiyatlı 150 bp endirimə başla',
          description:
            'Ümumi inflyasiya düşdükcə real mövqeyi sərt saxlamaqla nominal faizi 150 bp yumşaq endir və resessiya təzyiqini azalt.',
          feedback:
            'İncə yumşaq eniş kalibrləməsi: müsbət real gəlirlilik investorları rahatladır, sənayeyə isə nəfəs verir.',
          balanceSheetNote:
            'İnflyasiya düşdükcə real faizin passiv aşırı sərtləşməsinin qarşısını alır.',
        },
        'mpc-q9-c': {
          title: 'Tikinti və mənzil təklifini canlandırmaq üçün endirimləri sürətləndir',
          description:
            'Yeni tikintinin icarə [[price-stickiness|Yapışqanlığını]] həll edəcəyinə ümid edərək kəskin faiz endir — ümumi tələb sıçrayışı riskini al.',
          feedback:
            'Tikintini və iş yerlərini tez canlandırır, lakin mənzil təklifi illər çəkir; ucuz kredit isə dərhal istehlakı qaldırıb dezinflasiyanı dayandırır.',
          balanceSheetNote:
            'Erkən yumşalma buraxılış boşluğunu yenidən qızışdırır və valyuta tələbini alovlandırır.',
        },
      },
    },
    'mpc-y3-q10-global-pivot': {
      title: 'Qlobal Fed və ECB Faiz Endirimləri Xarici Dəstək Açdı',
      situation:
        'Fed və ECB faiz endirimlərinə başlayaraq [[global-liquidity-cycle|Qlobal Likvidlik Tsiklini]] yumşaltdı və dolları zəiflətdi. [[capital-flight|Kapital Qaçışı]] yaratmadan axınları cəlb etmək üçün [[interest-rate-differential|Faiz Dərəcəsi Fərqini]] ustalıqla idarə etməlisiniz.',
      marketSignal: 'QLOBAL DÖNÜŞ: Fed -50 bp · ECB -50 bp · İstiqraz Axını Güclü',
      consequences: {
        'mpc-q10-consequence-upgrade': {
          title: 'Keçmiş Qərar Üstünlüyü: Reytinq Artımı Qlobal İstiqraz Axınını Qatladı',
          description:
            'Y2 Q8-də qazandığınız suveren reytinq artımı sayəsində Fed endirimləri ilə qlobal fondlar istiqrazlarınıza böyük həcmdə vəsait yönəltdi.',
        },
      },
      choices: {
        'mpc-q10-a': {
          title: 'Cəlbedici Faiz Fərqini qoruyaraq tədrici endirimləri sinxronlaşdır',
          description:
            '[[global-liquidity-cycle|Qlobal Likvidlik Tsikli]] ilə ahəngdə yumşal və valyuta axınını saxlayan sağlam [[interest-rate-differential|Faiz Fərqini]] qoru.',
          feedback:
            'Mükəmməl tarazlıq: ehtiyatlar böyüyür, inflyasiya düşməyə davam edir və ucuzlaşan kredit məşğulluğu dəstəkləyir.',
          balanceSheetNote:
            'Real gəlirliliyi emsal ölkələrdən üstün saxlayaraq qlobal likvidlik rüzgarından maksimum yararlanır.',
        },
        'mpc-q10-b': {
          title: 'Çoxillik dezinflasiyanı kilidləmək üçün daxili faizləri yüksək saxla',
          description:
            'Rekord valyuta ehtiyatı yığmaq və inflyasiyanı tək rəqəmə salmaq üçün [[interest-rate-differential|Faiz Fərqini]] daha da aç.',
          feedback:
            'Kəskin dezinflasiya və böyük ehtiyat buferi yaradır, lakin dünya yumşalarkən yüksək faizdə qalmaq daxili sənayeni sıxır.',
          balanceSheetNote:
            'Daxili istehsal marjası hesabına real gəlirlilik fərqini və qiymət sabitliyini maksimumlaşdırır.',
        },
        'mpc-q10-c': {
          title: 'Daxili kredit artımını sürətləndirmək üçün aqressiv faiz endir',
          description:
            'ÜDM artımını sıçratmaq üçün Fed/ECB-dən daha sürətli faiz endir — daralan fərq və [[capital-flight|Kapital Qaçışı]] riskini qəbul et.',
          feedback:
            'Tez kredit və iş artımı yaradır, lakin daralan faiz fərqi xarici istiqraz çıxışına və yeni inflyasiya təzyiqinə yol açır.',
          balanceSheetNote:
            'Qlobal meyarlara nisbətən həddən artıq yumşalma xarici maliyyələşmə sabitliyini zəiflədir.',
        },
      },
    },
    'mpc-y3-q11-structural-limits': {
      title: 'İxracatçı Təzyiqi və Pul Siyasətinin Sərhədləri',
      situation:
        'Sənaye ixracatçıları uzunmüddətli sərt faizlərə qarşı güclü lobbi apararaq davamlı dezinflasiyanın faizlə deyil, [[supply-side-reform|Təklif Yönlü Struktur İslahatlar]] və [[total-factor-productivity|Ümumi Faktor Məhsuldarlığı]] ilə təmin edilməli olduğunu bildirir. [[neutral-rate|Neytral Faizi (r*)]] müdafiə edəcəksinizmi?',
      marketSignal: 'SİYASƏT MÜZAKİRƏSİ: Real Faiz vs Neytral r* · İxracatçılar Təzyiq Edir',
      choices: {
        'mpc-q11-a': {
          title: 'Neytral Faiz (r*) intizamını qoruyarkən struktur islahatlara açıq çağırış et',
          description:
            'İnflyasiya hədəfə düşənədək [[neutral-rate|Neytral Faizdən]] yuxarı qalacağını bildir və [[total-factor-productivity|TFP-ni]] artıran [[supply-side-reform|Struktur İslahatlar]] tələb et.',
          feedback:
            'Dövlət xadimi səviyyəsində mərkəzi bankçılıq: pul siyasəti ilə struktur islahat sərhədlərini dəqiq çəkir və qlobal bazarlardan yüksək qiymət alır.',
          balanceSheetNote:
            'r* intizamı dövr sonu inflyasiya qayıdışının qarşısını alır və uzunmüddətli istiqrazları sabitləşdirir.',
        },
        'mpc-q11-b': {
          title: 'Yaşıl və yüksək texnologiya investisiyaları üçün hədəfli kredit pəncərəsi aç',
          description:
            'Əsas siyasəti intizamlı saxlayarkən [[total-factor-productivity|Məhsuldarlığı]] artıran layihələrə seçici kredit dəstəyi ver.',
          feedback:
            'Sənaye gərginliyini azaldır və məhsuldar yenilənməni dəstəkləyir, lakin ehtiyat artımını bir qədər yumşaldır.',
          balanceSheetNote:
            'Məhsuldarlıq investisiyası dəstəyi ilə balans bitərəfliyi arasında orta yol qurur.',
        },
        'mpc-q11-c': {
          title: 'İxracatçı təzyiqinə boyun əy və valyutanı nəzarətli zəiflət',
          description:
            'İxracatçılara nəfəs vermək üçün faizi endirib məzənnəni zəiflət — üç illik inflyasiya qazanclarından güzəştə get.',
          feedback:
            'İxrac və məşğulluq anlıq canlanır, lakin valyutanı bilərəkdən zəiflətmək üç illik etimadı dağıdır və inflyasiyanı geri qaytarır.',
          balanceSheetNote:
            'Rəqabətçi devalvasiya sürətli idxal ötürücülüyü yaradır və gözlənti lövbərini qırır.',
        },
      },
    },
    'mpc-y3-q12-monetary-legacy': {
      title: 'Yekun Parlament Çıxışı və Pul-Kredit Rejimi Mirası',
      situation:
        '12 rüblük PPK dövrünüz başa çatır. Parlament və qlobal bazarlar qarşısında Mərkəzi Bankın daimi nizamnaməsini təqdim edirsiniz: [[inflation-targeting-regime|İnflyasiya Hədəfləməsi Rejimi]] altında sərt [[price-stability-mandate|Qiymət Sabitliyi Mandatı]], yoxsa [[macroeconomic-equilibrium|Makroiqtisadi Tarazlıq]] üçün ikili mandat?',
      marketSignal: 'YEKUN MANDAT: Y3 Q12 Mirası · İnstitusional Nizamnamə',
      choices: {
        'mpc-q12-a': {
          title: 'Sərt tək-mandatlı İnflyasiya Hədəfləməsi çərçivəsini institusionallaşdır',
          description:
            'Onilliklər boyu etimadı möhkəmləndirmək üçün aydın [[price-stability-mandate|Qiymət Sabitliyi Mandatını]] və şəffaf [[inflation-targeting-regime|İnflyasiya Hədəfləməsini]] qanuniləşdir.',
          feedback:
            'Qalıcı institusional miras buraxır: qlobal investorlar tək rəqəmli uzunmüddətli inflyasiya gözləntisini qiymətləndirir.',
          balanceSheetNote:
            'Tək-mandatlı etimad iqtisadiyyatın struktur risk mükafatını daimi aşağı salır.',
        },
        'mpc-q12-b': {
          title: 'İnflyasiya və tam məşğulluğu tarazlayan ikili mandat təklif et',
          description:
            'Aşağı inflyasiya ilə dayanıqlı məşğulluq arasında [[macroeconomic-equilibrium|Makroiqtisadi Tarazlıq]] quran Fed tipli ikili çərçivə təqdim et.',
          feedback:
            'Həmkarlar ittifaqları və deputatlar tərəfindən rəğbətlə qarşılanır, institusional hörməti qoruyur.',
          balanceSheetNote:
            'Etimad bərpa olunduqdan sonra artım və inflyasiya arasında balanslı sabitliyi möhkəmləndirir.',
        },
        'mpc-q12-c': {
          title: 'Erkən qələbə elan et və bütün likvidlik alətlərini dərhal normallaşdır',
          description:
            'Mandatın sonunu qeyd etmək üçün sterilizasiyanı qaldır və faizləri sürətlə endir — klassik dövr sonu relaps riskini qəbul et.',
          feedback:
            'Pərakəndə kreditlərdə qısa eyforiya yaradır, lakin erkən qələbə elanı investorlara keçmiş dur-get böhranlarını xatırladır.',
          balanceSheetNote:
            'Likvidlik intizamını qəfil yumşaltmaq çətin qazanılan dezinflasiya nəticələrini riskə atır.',
        },
      },
    },
  },
  poolEvents: {
    'mpc-pool-speculative-attack': {
      categoryBadge: 'SPEKULYATİV HÜCUM',
      title: 'Ofşor Svop Bazarında Yerli Valyutaya Spekulyativ Hücum',
      description:
        'Xalis valyuta ehtiyatlarının kritik səviyyəyə endiyini görən hedc fondları London [[offshore-swap-market|Ofşor Svop Bazarı]] üzərindən yerli valyutaya [[speculative-attack|Spekulyativ Hücum]] başladaraq [[currency-defense|Valyuta Müdafiənizi]] sınayır.',
      marketSignal: 'VALYUTA BÖHRANI: Gün İçi -5.5% · Ofşor Qısa Satış Sıçradı',
      choices: {
        'mpc-attack-a': {
          title: 'Qısa satıcıları sındırmaq üçün təcili 400 bp faiz artımı et',
          description:
            'Qalan ehtiyatları yandırmadan qısa satışı bahalaşdıran ortodoks faiz əsaslı [[currency-defense|Valyuta Müdafiəsi]] qur.',
          feedback:
            'Klassik böhran müdafiəsi: yüksələn daşıma xərci spekulyantları mövqe bağlamağa məcbur edir, ehtiyatları və etimadı sürətlə bərpa edir.',
          balanceSheetNote:
            'Faiz müdafiəsi kıt Xalis Beynəlxalq Ehtiyatları qoruyarkən spekulyativ mövqeləri təmizləyir.',
        },
        'mpc-attack-b': {
          title: 'Ofşor svop likvidliyini məhdudlaşdır və birbaşa spot valyuta sat',
          description:
            'Gün içi dalğalanmanı boğmaq üçün ehtiyat satarkən yerli bankların [[offshore-swap-market|Ofşor Svop Bazarına]] likvidlik verməsini bağla.',
          feedback:
            'Qısa satıcıları 48 saatlıq dayandırır, lakin ofşor likvidliyi kəsmək xarici istiqraz investorlarını kilidləyir və ehtiyatları əridir.',
          balanceSheetNote:
            'Valyuta buferlərini tükəndirir və qlobal investisiya cəlbediciliyinə zərər vurur.',
        },
      },
    },
    'mpc-pool-stagflation-protests': {
      categoryBadge: 'STAQFLYASİYA ETİRAZLARI',
      title: 'Staqflyasiya Etirazları və Yüksələn Səfalət İndeksi',
      description:
        'Artan işsizlik və yüksək ərzaq qiymətləri [[misery-index|Səfalət İndeksini]] zirvəyə qaldıraraq [[stagflation|Staqflyasiya]] etirazlarını alovlandırır və [[social-cohesion|İctimai Həmrəyliyi]] sınağa çəkir.',
      marketSignal: 'SOSİAL UYARI: Səfalət İndeksi Zirvədə · Siyasi Təzyiq Güclü',
      choices: {
        'mpc-protest-a': {
          title: 'Siyasəti sabit saxla və aydın alıcılıq qabiliyyəti yol xəritəsi paylaş',
          description:
            '[[stagflation|Staqflyasiyanı]] qalıcı məğlub etməyin real əməkhaqqı bərpasının tək yolu olduğunu şəffaf izah edərək [[social-cohesion|İctimai Həmrəyliyi]] qoru.',
          feedback:
            'Aydın və empatik kommunikasiya ictimai narahatlığı yumşaldır, bazarlara isə populist təzyiqə boyun əymədiyinizi sübut edir.',
          balanceSheetNote:
            'İnstitusional etimadı gücləndirir və uzunmüddətli inflyasiya risk mükafatını azaldır.',
        },
        'mpc-protest-b': {
          title: 'Siyasi təzyiqi yatırmaq üçün plandankənar 250 bp faiz endir',
          description:
            'İşsizlik qorxusunu və [[misery-index|Səfalət İndeksini]] qısa müddətdə azaltmaq üçün dərhal faiz endir.',
          feedback:
            'Anlıq resessiya panikasını azaldır, lakin siyasi etirazlara təslim olmaq etimadı dağıdır və inflyasiyanı yenidən alovlandırır.',
          balanceSheetNote:
            'Qısamüddətli işsizlik yumşalması ağır etimad şoku hesabına başa gəlir.',
        },
      },
    },
    'mpc-pool-hyperinflation-dollarization': {
      categoryBadge: 'DOLLARLAŞMA SPİRALI',
      title: 'Hiperinflyasiya Xəbərdarlığı və Həftəlik USD Qiymətqoyması',
      description:
        'Qiymət sabitliyi kritik düşdüyündən pərakəndəçilər malları həftəlik USD ilə yenidən qiymətləndirir — [[dollarization|Dollarlaşma]], [[currency-substitution|Valyuta Əvəzlənməsi]] və [[velocity-of-money|Pulun Dövriyyə Sürəti]] kəskin artır.',
      marketSignal: 'KRİTİK İQİ: Həftəlik USD Qiymətqoyması · Valyuta Depoziti > 60%',
      choices: {
        'mpc-doll-a': {
          title: 'Yüksək real gəlirli yerli əmanət təşviqi və qəti sərtləşmə başlat',
          description:
            '[[dollarization|Dollarlaşmanı]] tərsinə çevirmək və [[velocity-of-money|Dövriyyə Sürətini]] yavaşlatmaq üçün yerli valyutada müsbət real gəlirlilik yarat.',
          feedback:
            'Valyuta əvəzlənməsini kökündən kəsir: əmanətçilər həqiqi müsbət real gəlir gördükdə dedollarlaşma dərhal başlayır.',
          balanceSheetNote:
            'Stimul uyğun real faizlər inzibati qadağalardan qat-qat davamlı yerli pul tələbi bərpa edir.',
        },
        'mpc-doll-b': {
          title: 'Faizi qaldırmadan valyutaya bağlı pərakəndə müqavilələri inzibati qadağan et',
          description:
            'Nominal faizlərə toxunmadan [[currency-substitution|Valyuta Əvəzlənməsi]] edən şirkətlərə cərimə qoy.',
          feedback:
            'Mənfi real faizi düzəltmədən valyuta qiymətqoymasını qeyri-rəsmi bazara itələyir və etimadsızlığı dərinləşdirir.',
          balanceSheetNote:
            'Qiymət nəzarəti kökdəki pul bolluğunu saxlayıb yalnız simptomları basdırmağa çalışır.',
        },
      },
    },
    'mpc-pool-imf-consultation': {
      categoryBadge: 'BEYNƏLXALQ DƏSTƏK',
      title: 'IMF və Dünya Bankası Ortodoks Dönüşü Təqdir Etdi — Güzəştli Kredit',
      description:
        'İntizamlı sabitləşdirmə nəticələrinizə əsasən beynəlxalq qurumlar [[structural-adjustment|Struktur Uyğunlaşdırmanı]] təsdiqləyir və [[capital-account|Kapital Hesabını]] gücləndirəcək uzunmüddətli [[concessional-financing|Güzəştli Maliyyələşmə]] təklif edir.',
      marketSignal: 'FÜRSƏT: Dünya Bankı / EBRD $6 Milyard Güzəştli Kredit · Təsdiq',
      choices: {
        'mpc-imf-a': {
          title: 'Dünya Bankı / EBRD güzəştli layihə maliyyələşməsini qəbul et',
          description:
            '[[capital-account|Kapital Hesabını]] möhkəmləndirmək və yaşıl/logistika layihələrini fonlamaq üçün ucuz [[concessional-financing|Güzəştli Maliyyələşməni]] qəbul et.',
          feedback:
            'Güclü makro dəstək: uzunmüddətli ucuz dollarlar ehtiyatları doldurur, spredləri salır və inflyasiyasız investisiyanı dəstəkləyir.',
          balanceSheetNote:
            'Uzunmüddətli çoxtərəfli axınlar xarici borcun ödəmə müddəti strukturunu kəskin yaxşılaşdırır.',
        },
        'mpc-imf-b': {
          title: 'Xarici kredit almadan müstəqil texniki təsdiq hesabatını dərc et',
          description:
            'Tam özünü maliyyələşdirərək müsbət [[structural-adjustment|Struktur Uyğunlaşdırma]] rəyini özəl qlobal istiqraz alıcılarını cəlb etmək üçün istifadə et.',
          feedback:
            'Özünə yetən makroiqtisadi güc siqnalı verir və rəsmi borc artırmadan sağlam özəl portfel axınları cəlb edir.',
          balanceSheetNote:
            'Müstəqil etimad təsdiqi bazar borclanma faizlərini orqanik şəkildə aşağı salır.',
        },
      },
    },
    'mpc-pool-bond-auction-stress': {
      categoryBadge: 'İSTİQRAZ HƏRRACI STRESİ',
      title: 'Xəzinə İstiqraz Hərracında Zəif Tələb — 400 bp Mükafat Tələbi',
      description:
        'Aşağı etimad [[primary-dealer|İlkin Diler Bankları]] qorxudub; banklar yeni Xəzinə borcu üçün 400 bp əlavə faiz istəyir — [[yield-curve-inversion|Gəlirlilik Əyrisi İnversiyası]] və [[sovereign-default-risk|Dövlət Defolt Riski]] müzakirə olunur.',
      marketSignal: 'İSTİQRAZ UYARISI: Tələb Əmsalı 0.72x · Hərrac Faizi +400 bp',
      choices: {
        'mpc-bond-a': {
          title: 'Borc monetizasiyasını rədd et və birgə fiskal-monetar intizam elan et',
          description:
            'Hərracların bazar faizindən bağlanmasına icazə ver və Maliyyə Nazirliyi ilə xərc intizamı elan edərək [[sovereign-default-risk|Defolt Riskini]] yatırt.',
          feedback:
            'Cəsur institusional sıfırlama: kəsirlərin heç vaxt pul çapı ilə örtülməyəcəyi zəmanəti növbəti hərracda tələbi dərhal bərpa edir.',
          balanceSheetNote:
            'Sağlam suveren faiz formalaşmasını qaytarır və etimad axınını dayandırır.',
        },
        'mpc-bond-b': {
          title: 'Satılmayan Xəzinə istiqrazlarını birbaşa Mərkəzi Bank balansına al',
          description:
            'Hərracı bağlamaq və [[yield-curve-inversion|Gəlirlilik Əyrisi]] şokunu boğmaq üçün birbaşa alıcı kimi kəsiri monetizasiya et.',
          feedback:
            'Anlıq hərracı qapadır, lakin birbaşa borc monetizasiyası qırmızı xətdir — kəskin məzənnə və inflyasiya dalğası doğurur.',
          balanceSheetNote:
            'Büdcə kəsirini bağlamaq üçün pul bazasını genişləndirmək xroniki inflyasiyanın əsas səbəbidir.',
        },
      },
    },
    'mpc-pool-export-boom': {
      categoryBadge: 'XARİCİ TƏLƏB SIÇRAYIŞI',
      title: 'Qlobal Yarımkeçirici və Sənaye İxracat Patlaması',
      description:
        'Avropadan gələn gözlənilməz sənaye sifarişləri [[terms-of-trade|Xarici Ticarət Şərtlərini]] yaxşılaşdırır, [[trade-balance|Ticarət Balansı]] kəsirini daraldır və [[export-led-growth|İxrac Yönümlü Artımı]] sürətləndirir.',
      marketSignal: 'MAKRO DƏSTƏK: Sənaye İxracı +16% · Ticarət Kəsiri Daralır',
      choices: {
        'mpc-boom-a': {
          title: 'İxrac valyutasını xalis ehtiyatlara al və yerli pulu sterilizasiya et',
          description:
            '[[trade-balance|Ticarət Balansı]] üstünlüyünü daxili qiymətləri qızışdırmadan daimi valyuta ehtiyatına çevir.',
          feedback:
            'Optimal tsikl-əleyhinə ehtiyat idarəetməsi: güclü ixrac rüblərində böhran buferi yığarkən inflyasiya yolunu qoruyur.',
          balanceSheetNote:
            'Orqanik ixrac valyuta artıqlığını borcsuz beynəlxalq ehtiyatlara çevirir.',
        },
        'mpc-boom-b': {
          title: 'Dezinflasiyanı sürətləndirmək üçün məzənnənin sərbəst güclənməsinə icazə ver',
          description:
            'Yaxşılaşan [[terms-of-trade|Ticarət Şərtlərinin]] valyutanı təbii bahalaşdıraraq idxal inflyasiyasını endirməsinə imkan ver.',
          feedback:
            'Əlavə faiz artımı etmədən dezinflasiya sürətini artırır, lakin ehtiyatlar aktiv alışdan daha yavaş böyüyür.',
          balanceSheetNote:
            'Bazar əsaslı ticarət şərtləri yaxşılaşmasını qiymət sabitliyi üçün dəstəyə çevirir.',
        },
      },
    },
    'mpc-pool-agricultural-drought': {
      categoryBadge: 'KƏND TƏSƏRRÜFATI ŞOKU',
      title: 'Şiddətli Quraqlıq Emal Olunmamış Ərzağı 14% Bahalaşdırdı',
      description:
        'Regional quraqlıq kəskin [[supply-shock|Təklif Şoku]] yaradaraq bir ayda emal olunmamış ərzağı 14% qaldırdı. [[engels-law|Engel Qanununa]] görə ərzaq büdcədə böyük pay tutduğundan [[headline-volatility|Ümumi İnflyasiya Dəyişkənliyi]] sıçrayır.',
      marketSignal: 'ƏRZAQ ŞOKU: Emal Olunmamış Ərzaq +14% Aylıq · İQİ Sıçradı',
      choices: {
        'mpc-drought-a': {
          title: 'Ətraflı Baza İQİ təhlili dərc et və müvəqqəti səs-küyə qarşı faizi saxla',
          description:
            'Faiz artımının hava qaynaqlı [[supply-shock|Təklif Şokunu]] həll etmədiyini izah et və bazarları [[headline-volatility|Müvəqqəti Dəyişkənliyin]] ötəsinə yönəlt.',
          feedback:
            'İntizamlı kommunikasiya istiqraz bazarlarını sakit saxlayır və məhsul quraqlığına görə lazımsız işsizlik itkisini önləyir.',
          balanceSheetNote:
            'Xarici ərzaq dəyişkənliyi altında yetkin inflyasiya hədəfləməsi kommunikasiyasını nümayiş etdirir.',
        },
        'mpc-drought-b': {
          title: 'Əhali gözləntilərini qorumaq üçün simvolik 150 bp şahin artım et',
          description:
            '[[engels-law|Engel Qanununun]] gündəlik qavrayışa təsirini nəzərə al və ərzaq qaynaqlı əməkhaqqı spiralına sıfır dözüm göstər.',
          feedback:
            'Əməkhaqqı müəyyən edənlər qarşısında inflyasiya həssaslığını gücləndirir, lakin pərakəndə tələbi yüngül sıxır.',
          balanceSheetNote:
            'Əhali gözləntilərini sığortalamaq üçün kiçik artım itkisini qəbul edir.',
        },
      },
    },
    'mpc-pool-fintech-cbdc': {
      categoryBadge: 'MONETAR İNNOVASİYA',
      title: 'FinTech və Rəqəmsal Ödəniş Sıçrayışı Pul Multiplikatorunu Dəyişdi',
      description:
        'Anlıq rəqəmsal pul kisələrinin sürətli yayılması [[m1-vs-m2|M1 və M2 Pul Aqreqatları]] arasında axını sürətləndirir və [[money-multiplier|Pul Multiplikatorunu]] dəyişir. Texnologiya direktorunuz tənzimlənən [[cbdc|CBDC]] topdan hesablaşma pilotu təklif edir.',
      marketSignal: 'FİNTECH KEÇİDİ: Rəqəmsal Həcm +65% · M1 Sürəti Yüksəlir',
      choices: {
        'mpc-cbdc-a': {
          title: 'Tənzimlənən topdan CBDC pilotu başlat və ehtiyat ölçülərini yenilə',
          description:
            'Bankları kənarlaşdırmadan limitli [[cbdc|CBDC]] pilotu və real vaxtlı [[m1-vs-m2|M1/M2]] izləmə sistemi qur.',
          feedback:
            'Gələcəyə baxan monetar modernizasiya: PPK-ya real vaxtlı likvidlik görünürlüyü və yüksək innovasiya nüfuzu qazandırır.',
          balanceSheetNote:
            'Ödəniş sürəti və geniş pul ötürücülüyü üzərində Mərkəzi Bank nəzarətini gücləndirir.',
        },
        'mpc-cbdc-b': {
          title: 'Rəqəmsal kisə qalıqlarına məcburi ehtiyat qoy və CBDC-ni təxirə sal',
          description:
            'Əsas diqqəti inflyasiyada saxlayarkən artan [[money-multiplier|Pul Multiplikatorunu]] ödəniş təşkilatlarına məcburi ehtiyatla tarazla.',
          feedback:
            'Parasal sızıntını təmiz qapadır və dezinflasiya intizamını qoruyur, lakin FinTech startapları uyğunluq xərcindən narazı qalır.',
          balanceSheetNote:
            'Qeyri-bank rəqəmsal likvidliyi rəsmi pul-kredit ötürücülüyü çərçivəsinə daxil edir.',
        },
      },
    },
  },
  stances: {
    'mpc-stance-sterilization': {
      title: 'Şahin Likvidlik Sterilizasiyası',
      description: 'Gecelik bazar faizlərini üst dəhlizdə saxlamaq üçün gündəlik əks-repo likvidlik çəkmə hərracları keçir.',
      modifierLabel: 'Sərt Dəhliz (Növbəti Rüb +5 Qiymət Sabitliyi)',
      modifierDescription: 'Gecelik likvidlik nəzarəti növbəti əsas PPK qərarında +5 Qiymət Sabitliyi verir.',
    },
    'mpc-stance-reserve-rebuild': {
      title: 'Xalis Valyuta Ehtiyatı Toplama',
      description: 'Xarici müdafiəni gücləndirmək üçün ixrac axınlarını və qızıl alışlarını sistemli şəkildə xalis ehtiyatlara yönəlt.',
      modifierLabel: 'Valyuta Buferi (Növbəti Rüb +5 Ehtiyat)',
      modifierDescription: 'Sistemli ehtiyat yığımı növbəti əsas PPK qərarında +5 Valyuta Ehtiyatı dəstəyi verir.',
    },
    'mpc-stance-soft-landing': {
      title: 'Seçici KOB və Yumuşaq Eniş Buferi',
      description: 'Uçot dərəcəsini endirmədən məşğulluğu qorumaq üçün seçici KOB və ixrac kredit kvotalarını incə tənzimlə.',
      modifierLabel: 'Yumşaq Eniş (Növbəti Rüb -5 Resessiya Riski)',
      modifierDescription: 'Seçici kredit dəstəyi növbəti əsas PPK qərarında Resessiya Riskini -5 bənd azaldır.',
    },
    'mpc-stance-guidance': {
      title: 'Şəffaf Sözlü Yönləndirmə Kampaniyası',
      description: 'Açıq investor brifinqləri keçir, şəffaf inflyasiya proqnoz aralığı dərc et və gözləntiləri lövbərlə.',
      modifierLabel: 'Lövbərli İletişim (Növbəti Rüb +5 Etimad)',
      modifierDescription: 'Şəffaf investor kommunikasiyası növbəti əsas PPK qərarında +5 MB Etimadı verir.',
    },
  },
  flags: {
    orthodox_hawk: 'Ortodoks Şahin Dönüş',
    gradualist_dove: 'Tədrici Göyərçin',
    unorthodox_caps: 'Qeyri-Standart Kredit Limiti',
    fought_fiscal_dominance: 'Fiskal Üstünlüyə Müqavimət',
    yield_suppression: 'Gəlirlilik Basdırılması',
    transparent_anchor_y2: 'Şəffaf Lövbər Y2',
    hard_landing_y2: 'Sərt Sıkılaşma Y2',
    fx_managed_y2: 'İdarəolunan Məzənnə Y2',
    repo_facility_active: 'Bagehot Repo Pəncərəsi',
    rating_upgrade: 'Suveren Reytinq Artımı',
    strict_inflation_targeting: 'Sərt İnflyasiya Hədəfləməsi',
    dual_mandate_charter: 'İkili Mandat Nizamnaməsi',
  },
  failStates: {
    liquidity: {
      headline: 'Tədiyyə Balansı Böhranı — Xalis Valyuta Ehtiyatları Tükəndi',
      economicReason:
        'Davamlı məzənnə müdafiəsi və kapital qaçışı nəticəsində xalis valyuta ehtiyatları sıfırlandı. Enerji idxalı və qısamüddətli xarici borc ödənilə bilmədiyi üçün Tədiyyə Balansı böhranı baş verdi.',
      remediationTip:
        'Mənfi real faiz altında kıt valyuta ehtiyatlarını yandırmayın. Kapital cəlbi üçün uçot dərəcəsini qətiyyətlə artırın və Xalis Valyuta Ehtiyatı Toplama mövqeyindən istifadə edin.',
    },
    profitability: {
      headline: 'Hiperinflyasiya Spiralı — Qiymət Sabitliyi Çökdü',
      economicReason:
        'Nəzarətdən çıxan inflyasiya gözləntiləri, erkən faiz endirimləri və borc monetizasiyası sürətli dollarlaşmaya və hiperinflyasiyaya səbəb oldu.',
      remediationTip:
        'Teylor prinsipini erkən tətbiq edin: real faizi müsbətə çıxarın, artıq likvidliyi sterilizasiya edin və xidmət inflyasiyası qırılmadan faiz endirməyin.',
    },
    marketTrust: {
      headline: 'Mərkəzi Bank Etimadı Sıfırlandı — İstiqraz Bazarı Dondu',
      economicReason:
        'Gəlirlilik basdırılması, siyasi təzyiqə boyun əymək və ardıcıllıqsız siyasət Mərkəzi Banka inamı məhv etdi. İlkin dilerlər hərraclardan çəkildi.',
      remediationTip:
        'Siyasət etimadı Mərkəzi Bankın əsas kapitalıdır: şəffaf danışın, fiskal üstünlüyə qarşı müstəqilliyi qoruyun və borc monetizasiyasından çəkinin.',
    },
    risk: {
      headline: 'Staqflyasiya / Sərt Eniş Çöküşü (Resessiya Riski 100/100)',
      economicReason:
        'Yumşaq eniş kalibrləməsi və likvidlik buferi olmadan həddən artıq sərtləşdirmə kəskin kredit daralması, sıçrayan işsizlik və kütləvi KOB iflasına səbəb oldu.',
      remediationTip:
        'Qısamüddətli Fillips Əyrisini nəzərə alın: şahin etimadı Bagehot repo pəncərələri, Yumşaq Eniş mövqeləri və qlobal dönüşlə sinxronlaşdırılmış endirimlərlə tarazlayın.',
    },
  },
  interviewTakeaways: [
    {
      topic: 'Teylor Prinsipi, Real Faizlər və Pul-Kredit Ötürücülüyü',
      talkingPoint:
        'Mərkəzi bankçılıq müsahibələrində vurğulayın ki, nominal faiz artımları yalnız gözlənilən real faizi müsbətə çıxardıqda və artıq likvidlik sterilizasiya edildikdə inflyasiyanı endirir.',
    },
    {
      topic: 'Pul Siyasətini Maliyyə Sabitliyindən Ayırmaq (Bagehot Qaydası)',
      talkingPoint:
        'Bankların istiqraz dürasiya stresinin sərt uçot dərəcəsindən imtina etmədən və mənəvi risk yaratmadan müvəqqəti girovlu repo pəncərələri ilə necə həll edildiyini izah edin.',
    },
    {
      topic: 'Dezinflasiyanın Son Mili və Qlobal Likvidlik Sinxronizasiyası',
      talkingPoint:
        'Keçmişə indekslənmiş xidmət inflyasiyasının niyə mal inflyasiyasından daha sərt olduğunu və Fed/ECB yumşalması ilə sinxron endirimlərin kapital qaçışını necə önlədiyini əsaslandırın.',
    },
  ],
  flagInterviewTakeaways: {
    orthodox_hawk: {
      topic: 'Öndən Yüklənmiş Etimad və Qurban Əmsalının Azaldılması',
      talkingPoint:
        'Q1-dəki 650 bp artımın 3 illik resessiya xərcini necə azaltdığını izah edin: erkən ortodoks lövbər Y2-dəki 28% neft şokunda ikinci dalğa ötürücülüyünü sərhədlədi.',
    },
    fought_fiscal_dominance: {
      topic: 'Fiskal Üstünlük Şəraitində Mərkəzi Bank Müstəqilliyinin Müdafiəsi',
      talkingPoint:
        'Seçkiqabağı maliyyə genişlənməsinə sərt sözlü yönləndirmə ilə cavab verməyin əməliyyat müstəqilliyini sübut etdiyini və Y2 Q8 suveren reytinq artımına zəmin yaratdığını vurğulayın.',
    },
    transparent_anchor_y2: {
      topic: 'Carry Trade Axınları və Sterilizasiyalı Ehtiyat Toplanması',
      talkingPoint:
        'Şəffaf aralıq proqnozların Y2 Q5-də xarici kapital axınını necə açdığını və xalis ehtiyat toplama ilə aşırı real bahalaşma arasındakı tarazlığı necə qurduğunuzu izah edin.',
    },
    rating_upgrade: {
      topic: 'Suveren Reytinq Artımı və Ölkə Risk Mükafatının Daralması',
      talkingPoint:
        'Qayda əsaslı etimad və IMF ARA göstəricilərinin yaxşılaşmasının reytinq artımı gətirdiyini və 3-cü ildə Fed/ECB dönüşü zamanı qlobal istiqraz axınını necə qatladığını göstərin.',
    },
    repo_facility_active: {
      topic: 'Kəmiyyət Yumşalması Etmədən Bank Dürasiya Riskinin İdarə Edilməsi',
      talkingPoint:
        'Y2 Q7 girovlu repo pəncərəsini Bagehot prinsipi əsasında izah edin: etibarlı təminatla likvidlik bankları sabitləşdirdi, uçot dərəcəsi isə inflyasiyaya qarşı sərt qaldı.',
    },
    strict_inflation_targeting: {
      topic: 'Tək-Mandatlı İnflyasiya Hədəfləməsi Nizamnaməsinin Qurulması',
      talkingPoint:
        'Yüksək inflyasiya tarixi olan ölkələrdə aydın Qiymət Sabitliyi Mandatının siyasi qeyri-müəyyənliyi aradan qaldıraraq uzunmüddətli istiqraz faizlərini daimi azaltdığını əsaslandırın.',
    },
    yield_suppression: {
      topic: 'Maliyyə Repressiyası və Gizli Bank Dürasiya Riskindən Dərslər',
      talkingPoint:
        'Gəlirlilik basdırılmasını tənqidi təhlil edin: bankları aşağı faizli istiqraz tutmağa məcbur etmək Xəzinəni qısa müddətdə rahatlatsa da, faizlər normallaşanda ağır zərərlər yaradır.',
    },
  },
};
