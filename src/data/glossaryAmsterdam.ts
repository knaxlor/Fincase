import type { GlossaryTerm } from '../types/simulator';

export const AMSTERDAM_GLOSSARY_TERMS: Record<string, GlossaryTerm> = {
  'supply-and-demand': {
    id: 'supply-and-demand',
    termEn: 'Supply & Demand',
    termTr: 'Arz ve Talep',
    termAz: 'Təklif və Tələb',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'The core market mechanism where prices rise when scarce goods face eager buyers, and fall when supply exceeds willingness to buy.',
    definitionTr:
      'Kıt mallara yüksek talep olduğunda fiyatların yükseldiği, arz talebi aştığında ise fiyatların düştüğü temel piyasa mekanizmasıdır.',
    definitionAz:
      'Qıt mallara tələb artdıqda qiymətlərin yüksəldiyi, təklif tələbi ötdükdə isə qiymətlərin düşdüyü əsas bazar mexanizmidir.',
    businessMeaning: {
      en: 'Rare striped tulips were scarce in 1636, pulling prices upward—until demand vanished overnight in Haarlem.',
      tr: '1636’da nadir desenli lalelerin arzı çok kısıtlıydı ve fiyatlar fırladı—ta ki Haarlem’de talep bir gecede buharlaşana kadar.',
      az: '1636-da nadir lalələrin təklifi az idi və qiymətlər uçurdu—ta ki Haarlemdə tələb bir gecədə yox olana qədər.',
    },
  },
  'futures-contract': {
    id: 'futures-contract',
    termEn: 'Futures Contract',
    termTr: 'Vadeli İşlem Sözleşmesi (Futures)',
    termAz: 'Fyuçers Müqaviləsi',
    category: 'FX & Treasury',
    definitionEn:
      'A binding agreement to buy or sell an asset at a predetermined price on a specified future delivery date.',
    definitionTr:
      'Bir varlığı gelecekteki belirli bir tarihte bugünden sabitlenen bir fiyattan alma veya satma taahhüdü içeren sözleşmedir.',
    definitionAz:
      'Bir aktivi gələcəkdəki müəyyən tarixdə bu gündən razılaşdırılmış qiymətlə almaq və ya satmaq öhdəliyidir.',
    businessMeaning: {
      en: 'Winter tulip traders traded paper promises for bulbs still buried underground—creating one of history’s earliest futures markets.',
      tr: 'Kışın toprak altındaki soğanlar için kâğıt senetler alınıp satıldı; böylece tarihin ilk vadeli işlem piyasalarından biri doğdu.',
      az: 'Qışda torpaq altındakı soğanlar üçün kağız müqavilələr satılırdı—tarixin ilk fyuçers bazarlarından biri belə yarandı.',
    },
  },
  diversification: {
    id: 'diversification',
    termEn: 'Diversification',
    termTr: 'Çeşitlendirme (Portföy Dağılımı)',
    termAz: 'Diversifikasiya (Şaxələndirmə)',
    category: 'Risk & Credit',
    definitionEn:
      'Spreading capital across multiple uncorrelated assets or trade lines so a collapse in one market cannot ruin your entire business.',
    definitionTr:
      'Tek bir piyasadaki çöküşün tüm işletmeyi batırmaması için sermayeyi farklı ve birbiriyle tam korelasyonlu olmayan varlıklara dağıtma stratejisidir.',
    definitionAz:
      'Bir bazarın çökməsinin bütün biznesi müflis etməməsi üçün kapitalı müxtəlif aktivlərə bölmək strategiyasıdır.',
    businessMeaning: {
      en: 'Balancing durable pepper and nutmeg trade alongside modest tulip positions protects merchants from single-asset crashes.',
      tr: 'Dayanıklı karabiber ve muskat ticaretini mütevazı lale pozisyonlarıyla dengelemek tüccarı tek varlık çöküşünden korur.',
      az: 'Ədviyyat ticarətini kiçik lələ mövqeləri ilə balanslaşdırmaq taciri tək aktivin çökməsindən qoruyur.',
    },
  },
  'interest-rate': {
    id: 'interest-rate',
    termEn: 'Interest Rate',
    termTr: 'Faiz Oranı',
    termAz: 'Faiz Dərəcəsi',
    category: 'Macroeconomics',
    definitionEn:
      'The price paid by borrowers to use someone else’s capital over time, compensating lenders for time value and default risk.',
    definitionTr:
      'Borç alanların başkasının sermayesini belirli süre kullanmak için ödediği, borç vereni zaman değeri ve temerrüt riskine karşı koruyan bedeldir.',
    definitionAz:
      'Borc alanın başqasının kapitalından istifadə üçün ödədiyi, kreditoru zaman dəyəri və riskə görə mükafatlandıran qiymətdir.',
    businessMeaning: {
      en: 'Lending guilders against solid spice collateral yields steady income without betting directly on tulip prices.',
      tr: 'Sağlam baharat teminatı karşılığında borç vermek, lale fiyatlarına doğrudan kumar oynamadan düzenli getiri sağlar.',
      az: 'Etibarlı ədviyyat girovu ilə kredit vermək lələ qiymətlərinə birbaşa risk etmədən sabit gəlir gətirir.',
    },
  },
  'take-profit': {
    id: 'take-profit',
    termEn: 'Take Profit',
    termTr: 'Kâr Realizasyonu',
    termAz: 'Mənfəətin Reallaşdırılması',
    category: 'Financial Analysis',
    definitionEn:
      'Closing an appreciating position early to lock in realized cash gains rather than holding for an uncertain peak.',
    definitionTr:
      'Belirsiz bir zirveyi beklemek yerine yükselen bir pozisyonu kapatarak kâğıt üzerindeki kazancı nakde dönüştürme disiplinidir.',
    definitionAz:
      'Qeyri-müəyyən zirvəni gözləmək əvəzinə qalxan mövqeni bağlayıb kağız mənfəətini nağd pula çevirmək intizamıdır.',
    businessMeaning: {
      en: 'Paper fortunes in a bubble vanish instantly when sentiment turns; realized guilders in the vault survive the crash.',
      tr: 'Balon dönemindeki kâğıt servetler hava dönünce anında silinir; kasaya giren nakit guldenler çöküşten sağ çıkar.',
      az: 'Köpük dövründəki kağız sərvət bir anda yox olur; kassadakı real pul isə böhrandan sağ çıxır.',
    },
  },
  'margin-leverage': {
    id: 'margin-leverage',
    termEn: 'Margin Leverage',
    termTr: 'Kaldıraçlı İşlem (Kredili Pozisyon)',
    termAz: 'Marja Kaldıracı',
    category: 'FX & Treasury',
    definitionEn:
      'Using borrowed funds or tiny upfront deposits to control a much larger asset position, magnifying both gains and catastrophic losses.',
    definitionTr:
      'Çok küçük bir peşinat veya borçla çok daha büyük bir pozisyon yönetme yöntemidir; kârları da yıkıcı zararları da katlar.',
    definitionAz:
      'Kiçik ilkin ödəniş və ya borcla daha böyük mövqe açmaq üsuludur; həm qazancı, həm də zərəri qatlayır.',
    businessMeaning: {
      en: 'Buying tulip contracts with only 10% down looks thrilling while prices climb, but a 20% drop wipes out 200% of your equity.',
      tr: 'Yalnızca %10 peşinatla lale kontratı almak yükselişte baş döndürür; ama %20 düşüş özkaynağınızın tamamını ve fazlasını siler.',
      az: 'Yalnız 10% ilkin ödənişlə müqavilə almaq yüksəlişdə cazibədar görünür, amma 20% eniş bütün kapitalı silir.',
    },
  },
  'risk-hedging': {
    id: 'risk-hedging',
    termEn: 'Risk Hedging',
    termTr: 'Riskten Korunma (Sigorta & Hedging)',
    termAz: 'Riskdən Qorunma (Hedcinq)',
    category: 'Risk & Credit',
    definitionEn:
      'Paying a modest upfront premium or offsetting contract cost to cap downside losses from storms, defaults, or price swings.',
    definitionTr:
      'Fırtına, temerrüt veya fiyat çöküşünden doğabilecek büyük zararları sınırlamak için önceden makul bir koruma primi ödeme pratiğidir.',
    definitionAz:
      'Fırtına, defolt və ya qiymət çöküşündən yaranacaq böyük zərəri məhdudlaşdırmaq üçün qabaqcadan sığorta/hedc xərci ödəməkdir.',
    businessMeaning: {
      en: 'Maritime insurance on VOC spice cargoes costs a slice of margin today but prevents total ruin if winter gales strike.',
      tr: 'Baharat gemilerine deniz sigortası yaptırmak bugünkü marjdan küçük bir pay alır ama kış fırtınasında tam iflası önler.',
      az: 'Ədviyyat gəmilərini sığortalamaq bugünkü marjadan az pay aparır, lakin fırtınada tam müflisliyin qarşısını alır.',
    },
  },
  'market-crash': {
    id: 'market-crash',
    termEn: 'Market Crash',
    termTr: 'Piyasa Çöküşü',
    termAz: 'Bazar Çöküşü',
    category: 'Risk & Credit',
    definitionEn:
      'A sudden, steep collapse in asset prices triggered when speculative optimism breaks and panicked holders rush to exit simultaneously.',
    definitionTr:
      'Spekülatif iyimserliğin kırılması ve panikleyen yatırımcıların aynı anda satışa hücum etmesiyle varlık fiyatlarının aniden çökmesidir.',
    definitionAz:
      'Spekulyativ nikbinliyin qırılması və satıcıların eyni anda çıxışa tələsməsi nəticəsində aktiv qiymətlərinin kəskin çökməsidir.',
    businessMeaning: {
      en: 'In February 1637, bids vanished at the Haarlem tulip auction, proving that prices backed only by hype can drop 90% in days.',
      tr: 'Şubat 1637’de Haarlem müzayedesinde alıcılar bir anda kayboldu; yalnızca coşkuya dayanan fiyatların günler içinde %90 eriyebileceği görüldü.',
      az: '1637-ci ilin fevralında Haarlem hərracında alıcılar yoxa çıxdı və yalnız ajiotaja söykənən qiymətlər 90% çökdü.',
    },
  },
  'liquidity-freeze': {
    id: 'liquidity-freeze',
    termEn: 'Liquidity Freeze',
    termTr: 'Likidite Donması',
    termAz: 'Likvidlik Donması',
    category: 'Risk & Credit',
    definitionEn:
      'A market breakdown where buyers disappear and credit stops flowing, making even valuable assets impossible to convert into cash quickly.',
    definitionTr:
      'Alıcıların çekildiği ve kredi akışının durduğu, değerli varlıkların dahi hızla nakde çevrilemediği piyasa kilitlenmesidir.',
    definitionAz:
      'Alıcıların yoxa çıxdığı, kredit axınının dayandığı və aktivlərin tez nağda çevrilə bilmədiyi bazar donmasıdır.',
    businessMeaning: {
      en: 'During a liquidity freeze, cash-rich merchants survive and buy distressed real goods, while illiquid speculators default.',
      tr: 'Likidite donduğunda elinde nakit tutan tüccarlar ayakta kalır ve kelepir gerçek mal toplar; nakitsiz spekülatörler temerrüde düşer.',
      az: 'Likvidlik donanda nağd pulu olan tacirlər ayaqda qalır, nağdsız spekulyantlar isə defolta düşür.',
    },
  },
  'contract-enforcement': {
    id: 'contract-enforcement',
    termEn: 'Contract Enforcement',
    termTr: 'Sözleşme İcrası ve Hukuki Güvence',
    termAz: 'Müqavilə İcrası',
    category: 'Corporate Finance',
    definitionEn:
      'The legal framework by which courts and authorities uphold, arbitrate, or restructure commercial agreements when disputes erupt.',
    definitionTr:
      'Ticari anlaşmazlık patlak verdiğinde mahkemelerin ve kamu otoritelerinin sözleşmeleri uygulama, uzlaştırma veya yeniden yapılandırma çerçevesidir.',
    definitionAz:
      'Mübahisə yarandıqda məhkəmə və hakimiyyət orqanlarının kommersiya müqavilələrini icra etmə və ya tənzimləmə mexanizmidir.',
    businessMeaning: {
      en: 'When Holland’s magistrates converted ruined tulip futures into modest 3.5% cancellation fees, they halted systemic bankruptcy across Amsterdam.',
      tr: 'Hollanda meclisi batık lale kontratlarını %3,5’lik uzlaşma ücretine çevirerek Amsterdam genelinde zincirleme iflası durdurdu.',
      az: 'Hollandiya hakimiyyəti batmış lələ müqavilələrini kiçik kompensasiya ilə bağlayaraq şəhər boyu zəncirvari müflisliyi dayandırdı.',
    },
  },
};
