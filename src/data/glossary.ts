import type { GlossaryTerm } from '../types/simulator';
import { MPC_GLOSSARY_TERMS } from './glossaryMpc';
import { MEDIEVAL_GLOSSARY_TERMS } from './glossaryMedieval';
import { SME_GLOSSARY_TERMS } from './glossarySme';
import { DEPRESSION_GLOSSARY_TERMS } from './glossaryDepression';
import { AMSTERDAM_GLOSSARY_TERMS } from './glossaryAmsterdam';
import { AZ_GLOSSARY_CORE } from './azGlossaryCore';
import { AZ_GLOSSARY_MPC } from './azGlossaryMpc';

const CORE_GLOSSARY_TERMS: Record<string, GlossaryTerm> = {
  'fx-exposure': {
    id: 'fx-exposure',
    termEn: 'FX Exposure',
    termTr: 'Kur Riski (Döviz Pozisyonu Riski)',
    category: 'FX & Treasury',
    definitionEn:
      'The financial sensitivity of a company’s cash flows, profit margins, and balance sheet to fluctuations in foreign exchange rates.',
    definitionTr:
      'Bir şirketin nakit akışlarının, kâr marjlarının ve bilançosunun döviz kurlarındaki dalgalanmalara karşı duyarlılığıdır.',
    businessMeaning: {
      en: 'When revenues are in EUR, raw materials in USD, and overhead in TRY, an adverse move in USD/TRY or EUR/USD compresses gross margins even if sales volume stays unchanged.',
      tr: 'Gelirler EUR, hammaddeler USD ve genel giderler TRY cinsinden olduğunda; satış hacmi değişmese bile USD/TRY veya EUR/USD paritesindeki ters bir hareket brüt kâr marjını eritir.',
    },
  },
  'fx-hedging': {
    id: 'fx-hedging',
    termEn: 'FX Hedging',
    termTr: 'Kur Riskinden Korunma (Hedging)',
    category: 'FX & Treasury',
    definitionEn:
      'A risk management strategy using financial instruments (forwards, options, swaps) or operational matching to offset potential losses from exchange rate movements.',
    definitionTr:
      'Döviz kuru hareketlerinden kaynaklanabilecek olası zararları dengelemek amacıyla türev ürünler (forward, opsiyon, swap) veya operasyonel eşleştirme kullanılan risk yönetimi stratejisidir.',
    businessMeaning: {
      en: 'CFOs hedge not to beat the FX market, but to lock in predictable operating margins and protect debt service capacity.',
      tr: 'CFO’lar döviz piyasasından spekülatif kâr etmek için değil, öngörülebilir faaliyet kârlılığını sabitlemek ve borç ödeme kapasitesini korumak için hedging yapar.',
    },
  },
  'forward-contract': {
    id: 'forward-contract',
    termEn: 'Forward Contract',
    termTr: 'Vadeli İşlem Sözleşmesi (Forward)',
    category: 'FX & Treasury',
    definitionEn:
      'A customized over-the-counter (OTC) agreement between a company and a bank to buy or sell a specific amount of currency at a predetermined exchange rate on a future date.',
    definitionTr:
      'Bir şirket ile banka arasında, belirli miktardaki dövizi gelecekteki bir tarihte önceden belirlenen bir kurdan alıp satmak üzere yapılan tezgâh üstü (OTC) sözleşmedir.',
    businessMeaning: {
      en: 'Locks in your exact USD cost for future cotton shipments. You give up upside if the lira strengthens, and pay an implied forward points spread, in exchange for cash flow certainty.',
      tr: 'Gelecekteki pamuk alımlarınızın USD maliyetini bugünden sabitler. TL değerlenirse olası kur avantajından vazgeçer ve vadeli kur farkı (forward puanı) ödersiniz; karşılığında nakit akışı kesinliği kazanırsınız.',
    },
  },
  'spot-market': {
    id: 'spot-market',
    termEn: 'Spot Market',
    termTr: 'Spot Piyasa',
    category: 'FX & Treasury',
    definitionEn:
      'A financial or commodity market where currencies, raw materials, or securities are traded for immediate delivery and settlement (typically T+0 to T+2).',
    definitionTr:
      'Döviz, emtia veya menkul kıymetlerin anlık piyasa fiyatından alınıp satıldığı ve takasın hemen (genellikle T+0 veya T+2) gerçekleştiği piyasadır.',
    businessMeaning: {
      en: 'Buying raw inputs on the spot market stops future price inflation on that batch, but ties up cash in inventory right away—straining short-term liquidity.',
      tr: 'Hammaddeyi spot piyasadan peşin almak o parti için gelecekteki fiyat artışını durdurur; ancak nakdi hemen stoka bağlayarak kısa vadeli likiditeyi zorlar.',
    },
  },
  'working-capital': {
    id: 'working-capital',
    termEn: 'Working Capital',
    termTr: 'İşletme Sermayesi (Net İşletme Sermayesi)',
    category: 'Corporate Finance',
    definitionEn:
      'The difference between a company’s current assets (cash, accounts receivable, inventory) and current liabilities (accounts payable, short-term debt), measuring day-to-day operational liquidity.',
    definitionTr:
      'Şirketin dönen varlıkları (nakit, ticari alacaklar, stoklar) ile kısa vadeli yükümlülükleri (ticari borçlar, kısa vadeli krediler) arasındaki farktır; günlük operasyonel likiditeyi ölçer.',
    businessMeaning: {
      en: 'A profitable exporter can still go bankrupt if receivables take 60 days to collect while wages and suppliers must be paid in 10 days.',
      tr: 'Kârlı bir ihracatçı bile, alacaklarını 60 günde tahsil ederken maaş ve tedarikçi ödemelerini 10 gün içinde yapmak zorundaysa nakit sıkışıklığı nedeniyle iflas riski yaşayabilir.',
    },
  },
  'liquidity-crunch': {
    id: 'liquidity-crunch',
    termEn: 'Liquidity Crunch',
    termTr: 'Likidite Sıkışıklığı',
    category: 'Corporate Finance',
    definitionEn:
      'A sharp shortage of readily available cash or short-term credit needed to meet immediate obligations like payroll, taxes, and supplier invoices.',
    definitionTr:
      'Maaş, vergi ve tedarikçi faturaları gibi acil yükümlülükleri karşılamak için gerekli hazır nakit veya kısa vadeli kredi kaynaklarının sert biçimde daralması durumudur.',
    businessMeaning: {
      en: 'During a liquidity crunch, survival takes priority over margin optimization—management must accelerate cash inflows or secure bridge financing immediately.',
      tr: 'Likidite sıkışıklığı anında kâr marjı optimizasyonundan ziyade hayatta kalmak önceliklidir; yönetim nakit girişlerini hızlandırmalı veya köprü finansman sağlamalıdır.',
    },
  },
  'short-term-debt': {
    id: 'short-term-debt',
    termEn: 'Short-Term Debt',
    termTr: 'Kısa Vadeli Borç',
    category: 'Corporate Finance',
    definitionEn:
      'Financial obligations—such as revolving credit lines, commercial loans, or commercial paper—that mature within 12 months.',
    definitionTr:
      'Rotatif krediler, ticari banka kredileri veya finansman bonoları gibi vadesi 12 ay içinde dolan finansal yükümlülüklerdir.',
    businessMeaning: {
      en: 'Useful as a bridge for seasonal payroll spikes, but in a high-inflation, high-interest environment, rollover risk and interest expense can rapidly erode net income.',
      tr: 'Mevsimsel maaş veya hammadde çıkışları için köprü işlevi görür; ancak yüksek enflasyon ve yüksek faiz ortamında yenileme riski (rollover) ve faiz gideri net kârı hızla aşındırır.',
    },
  },
  factoring: {
    id: 'factoring',
    termEn: 'Factoring',
    termTr: 'Faktoring (Alacak Finansmanı)',
    category: 'Corporate Finance',
    definitionEn:
      'A financing transaction in which a business sells its accounts receivable (invoices) to a third-party financial institution at a discount in exchange for immediate cash.',
    definitionTr:
      'Bir işletmenin vadeli ticari alacaklarını (faturalarını) belirli bir iskonto ve komisyon karşılığında bir finans kuruluşuna devrederek anında nakde çevirmesi işlemidir.',
    businessMeaning: {
      en: 'Turns 60-day EUR export invoices into cash today without adding traditional bank loan leverage—at the cost of a discount fee that trims net profit margin.',
      tr: '60 gün vadeli EUR ihracat faturalarını klasik banka kredisi borcu eklemeden bugün nakde dönüştürür; bedeli ise net kâr marjını düşüren iskonto maliyetidir.',
    },
  },
  'price-elasticity': {
    id: 'price-elasticity',
    termEn: 'Price Elasticity',
    termTr: 'Fiyat Esnekliği (Talebin Fiyat Esnekliği)',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'A measure of how sensitive customer demand is to a change in price (% change in quantity demanded divided by % change in price).',
    definitionTr:
      'Müşteri talebinin fiyat değişimlerine karşı duyarlılığını ölçen göstergedir (talep edilen miktardaki % değişimin fiyattaki % değişime oranı).',
    businessMeaning: {
      en: 'When a buyer can easily switch to Vietnam or Bangladesh, demand is highly elastic—meaning rigid pricing risks losing the entire order book.',
      tr: 'Alıcı kolayca Vietnam veya Bangladeş gibi alternatiflere geçebiliyorsa talep oldukça esnektir; katı fiyat politikası tüm sipariş hacminin kaybedilmesine yol açabilir.',
    },
  },
  'contribution-margin': {
    id: 'contribution-margin',
    termEn: 'Contribution Margin',
    termTr: 'Katkı Payı (Katkı Marjı)',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'Selling price per unit minus variable costs per unit—representing the revenue left over to cover fixed overhead (rent, salaried staff, machinery) and generate profit.',
    definitionTr:
      'Birim satış fiyatından birim değişken maliyetlerin çıkarılmasıyla elde edilen tutardır; sabit giderleri (kira, idari maaşlar, amortisman) karşılamak ve kâr üretmek için kalan payı gösterir.',
    businessMeaning: {
      en: 'Even after a modest discount, keeping a high-volume contract with positive contribution margin prevents idle factory lines from bleeding fixed costs.',
      tr: 'Makul bir iskontodan sonra bile pozitif katkı payı bırakan yüksek hacimli bir sözleşmeyi tutmak, atıl kalan üretim hatlarının sabit gider zararı yazmasını önler.',
    },
  },
  'economies-of-scale': {
    id: 'economies-of-scale',
    termEn: 'Economies of Scale',
    termTr: 'Ölçek Ekonomisi',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'Cost advantages achieved as production volume increases, because fixed costs are spread across more units and bulk purchasing lowers input costs.',
    definitionTr:
      'Üretim hacmi arttıkça sabit maliyetlerin daha fazla birime yayılması ve toplu alım gücü sayesinde birim maliyetlerin düşmesiyle elde edilen maliyet avantajıdır.',
    businessMeaning: {
      en: 'Losing a flagship European retailer shrinks factory utilization, raising unit cost on every remaining garment you produce.',
      tr: 'Büyük bir Avrupalı perakendeciyi kaybetmek fabrika kapasite kullanım oranını düşürür ve ürettiğiniz kalan her ürünün birim maliyetini artırır.',
    },
  },
  'monetary-tightening': {
    id: 'monetary-tightening',
    termEn: 'Monetary Tightening',
    termTr: 'Parasal Sıkılaştırma',
    category: 'Macroeconomics',
    definitionEn:
      'Central bank policy actions—such as raising benchmark policy interest rates or restricting money supply—designed to cool inflation and curb excessive credit growth.',
    definitionTr:
      'Merkez bankasının enflasyonu düşürmek ve aşırı kredi büyümesini dizginlemek amacıyla politika faizini artırması veya para arzını daraltması yönündeki adımlarıdır.',
    businessMeaning: {
      en: 'A 500 bps hike makes refinancing expensive and causes commercial banks to ration credit, rewarding cash-rich, low-debt firms.',
      tr: '500 baz puanlık bir faiz artışı borç yenilemeyi pahalılaştırır ve ticari bankaların kredi musluklarını kısmasına neden olur; nakdi güçlü ve düşük borçlu şirketleri avantajlı konuma getirir.',
    },
  },
  'cost-of-capital': {
    id: 'cost-of-capital',
    termEn: 'Cost of Capital',
    termTr: 'Sermaye Maliyeti',
    category: 'Corporate Finance',
    definitionEn:
      'The minimum return a company must earn on an investment to satisfy its lenders (cost of debt) and shareholders (cost of equity), often summarized as WACC.',
    definitionTr:
      'Bir şirketin yeni bir yatırımdan kredi verenlerin (borç maliyeti) ve hissedarların (özsermaye maliyeti) beklentilerini karşılayabilmesi için elde etmesi gereken asgari getiri oranıdır (genellikle WACC ile ifade edilir).',
    businessMeaning: {
      en: 'When interest rates surge, the hurdle rate for new CapEx jumps—projects that looked attractive at 15% rates destroy value at 45% rates.',
      tr: 'Faiz oranları sıçradığında yeni yatırımlar için eşik getiri oranı yükselir; düşük faizde cazip görünen projeler yüksek sermaye maliyeti altında değer yok etmeye başlar.',
    },
  },
  leverage: {
    id: 'leverage',
    termEn: 'Leverage',
    termTr: 'Finansal Kaldıraç',
    category: 'Corporate Finance',
    definitionEn:
      'The use of borrowed funds (debt) to finance assets or expansion, amplifying both potential returns on equity and downside bankruptcy risk.',
    definitionTr:
      'Varlıkları veya büyümeyi finanse etmek için yabancı kaynak (borç) kullanılmasıdır; özsermaye getirisini büyütme potansiyeli sunarken aşağı yönlü iflas riskini de katlar.',
    businessMeaning: {
      en: 'High leverage during a credit freeze leaves zero room for operational error; deleveraging strengthens creditworthiness and board trust.',
      tr: 'Kredi piyasalarının donduğu bir dönemde yüksek kaldıraç operasyonel hata payını sıfırlar; borç azaltımı (deleveraging) kredi itibarını ve yönetim kurulu güvenini güçlendirir.',
    },
  },
  solvency: {
    id: 'solvency',
    termEn: 'Solvency',
    termTr: 'Ödeme Gücü (Uzun Vadeli Borç Karşılama)',
    category: 'Financial Analysis',
    definitionEn:
      'A company’s long-term ability to meet its total financial obligations and sustain operations, reflected by positive net equity and manageable debt ratios.',
    definitionTr:
      'Bir şirketin uzun vadede tüm finansal yükümlülüklerini karşılayabilme ve faaliyetlerini sürdürebilme kapasitesidir; güçlü özsermaye ve sürdürülebilir borç rasyolarıyla ölçülür.',
    businessMeaning: {
      en: 'Liquidity gets you through next Friday’s payroll; solvency determines whether your business survives the full economic cycle.',
      tr: 'Likidite gelecek haftaki maaş ödemesini aşmanızı sağlar; ödeme gücü (solvency) ise şirketin tüm ekonomik döngüden sağ çıkıp çıkamayacağını belirler.',
    },
  },
  ebitda: {
    id: 'ebitda',
    termEn: 'EBITDA',
    termTr: 'FAVÖK (Faiz, Amortisman ve Vergi Öncesi Kâr)',
    category: 'Financial Analysis',
    definitionEn:
      'Earnings Before Interest, Taxes, Depreciation, and Amortization—a core proxy for a firm’s operating cash-generating performance before financing and accounting structure.',
    definitionTr:
      'Faiz, Amortisman ve Vergi Öncesi Kâr; şirketin finansman yapısı ve muhasebe tercihlerinden arındırılmış temel operasyonel performansını gösteren temel göstergedir.',
    businessMeaning: {
      en: 'Boards and M&A buyers value distressed competitors on EV/EBITDA multiples, though high EBITDA alone cannot save a company crushed by interest expense.',
      tr: 'Yönetim kurulları ve satın alma yatırımcıları zor durumdaki rakipleri FD/FAVÖK çarpanlarıyla değerler; ancak yüksek FAVÖK tek başına ağır faiz yükü altındaki bir şirketi kurtarmaya yetmez.',
    },
  },
  'free-cash-flow': {
    id: 'free-cash-flow',
    termEn: 'Free Cash Flow',
    termTr: 'Serbest Nakit Akışı (FCF)',
    category: 'Financial Analysis',
    definitionEn:
      'Cash generated by operating activities minus capital expenditures (CapEx) required to maintain or expand the asset base.',
    definitionTr:
      'İşletme faaliyetlerinden elde edilen nakit akışından, varlık tabanını korumak veya büyütmek için yapılan yatırım harcamalarının (CapEx) düşülmesiyle kalan nakittir.',
    businessMeaning: {
      en: 'Unlike accounting profit, Free Cash Flow is real spendable cash available to repay debt, build crisis buffers, or fund opportunistic acquisitions.',
      tr: 'Muhasebe kârından farklı olarak Serbest Nakit Akışı; borç ödemek, kriz tamponu oluşturmak veya fırsatçı satın almalar yapmak için fiilen harcanabilir gerçek nakittir.',
    },
  },

  // ===== NEW DYNAMIC EVENT POOL TERMINOLOGY =====
  'revolving-credit': {
    id: 'revolving-credit',
    termEn: 'Revolving Credit',
    termTr: 'Rotatif Kredi (Yenilenebilir Kredi Limiti)',
    category: 'Corporate Finance',
    definitionEn:
      'A flexible bank credit facility that allows a borrower to draw funds, repay, and borrow again up to an approved limit—paying interest only on the amount drawn.',
    definitionTr:
      'Şirketin onaylı bir limit dahilinde ihtiyaç duydukça para çekip geri ödeyebildiği ve yalnızca kullandığı tutar üzerinden faiz ödediği esnek banka kredi hattıdır.',
    businessMeaning: {
      en: 'Revolving lines act as an exporter’s emergency liquidity lifeline; if a bank freezes your revolver during a cash trough, payroll and supplier continuity are immediately threatened.',
      tr: 'Rotatif kredi limitleri ihracatçının acil likidite can simididir; nakit daralmasında bankanın bu limiti dondurması maaş ve tedarik akışını anında tehlikeye sokar.',
    },
  },
  collateral: {
    id: 'collateral',
    termEn: 'Collateral',
    termTr: 'Teminat (İpotek / Rehin)',
    category: 'Risk & Credit',
    definitionEn:
      'Specific assets—such as real estate, factory equipment, or pledged receivables—offered by a borrower to secure a loan and protect the lender against default.',
    definitionTr:
      'Borçlunun kredi geri ödemesini güvence altına almak ve temerrüt halinde kreditörü korumak amacıyla sunduğu fabrika gayrimenkulü, makine parkı veya alacak rehni gibi varlıklardır.',
    businessMeaning: {
      en: 'Pledging factory land unlocks emergency liquidity fast, but encumbers your balance sheet and reduces flexibility for future financing.',
      tr: 'Fabrika arazisini ipotek göstermek acil likiditeyi hızla açar; ancak bilançoyu teminat yükü altına sokar ve gelecekteki finansman esnekliğini kısıtlar.',
    },
  },
  covenant: {
    id: 'covenant',
    termEn: 'Covenant',
    termTr: 'Kredi Sözleşmesi Taahhüdü (Covenant)',
    category: 'Risk & Credit',
    definitionEn:
      'Binding financial or operational conditions embedded in a loan agreement (such as maximum Debt/EBITDA or minimum liquidity ratios) that the borrower must maintain.',
    definitionTr:
      'Kredi sözleşmesine eklenen ve borçlunun uymak zorunda olduğu bağlayıcı finansal veya operasyonel koşullardır (ör. azami Borç/FAVÖK veya asgari nakit oranı).',
    businessMeaning: {
      en: 'Breaching a covenant gives lenders the legal right to accelerate loan repayment or freeze undrawn credit lines—even if you haven’t missed an interest payment yet.',
      tr: 'Henüz bir taksit aksatmamış olsanız bile covenant ihlali, bankalara krediyi vadesinden önce geri çağırma veya kalan limitleri dondurma hakkı verir.',
    },
  },
  'credit-rating': {
    id: 'credit-rating',
    termEn: 'Credit Rating',
    termTr: 'Kredi Notu (Derecelendirme)',
    category: 'Risk & Credit',
    definitionEn:
      'An independent assessment of a borrower’s creditworthiness and likelihood of repaying debt obligations on time.',
    definitionTr:
      'Bir şirketin veya borçlunun kredi itibarını ve borçlarını zamanında ödeme olasılığını gösteren bağımsız değerlendirmedir.',
    businessMeaning: {
      en: 'A negative watch or downgrade widens borrowing spreads immediately and prompts suppliers to tighten payment terms.',
      tr: 'Negatif izlemeye alınmak veya not indirimi yemek, borçlanma faiz marjlarını anında açar ve tedarikçilerin vade koşullarını sıkılaştırmasına yol açar.',
    },
  },
  'default-risk': {
    id: 'default-risk',
    termEn: 'Default Risk',
    termTr: 'Temerrüt Riski',
    category: 'Risk & Credit',
    definitionEn:
      'The probability that a company will fail to make scheduled interest or principal payments on its debt obligations.',
    definitionTr:
      'Bir şirketin borçlarına ilişkin vadesi gelen anapara veya faiz ödemelerini zamanında gerçekleştirememe olasılığıdır.',
    businessMeaning: {
      en: 'As perceived default risk climbs, both banks and raw-material vendors price in a risk premium—demanding higher rates or upfront cash deposits.',
      tr: 'Algılanan temerrüt riski yükseldikçe hem bankalar hem de hammadde tedarikçileri risk primi ister; daha yüksek faiz veya peşin depozito talep ederler.',
    },
  },
  'trade-credit': {
    id: 'trade-credit',
    termEn: 'Trade Credit',
    termTr: 'Ticari Kredi (Vadeli Tedarik)',
    category: 'Corporate Finance',
    definitionEn:
      'Short-term B2B financing extended by suppliers who allow a company to buy inputs today and pay 30–90 days later without formal bank borrowing.',
    definitionTr:
      'Tedarikçilerin, bir şirketin hammaddeyi bugün alıp ödemesini banka kredisi kullanmadan 30–90 gün sonra yapmasına izin vermesiyle oluşan kısa vadeli ticari finansmandır.',
    businessMeaning: {
      en: 'Trade credit is effectively interest-free working capital; losing it forces immediate cash outflows for every raw-material shipment.',
      tr: 'Ticari kredi fiilen faizsiz işletme sermayesidir; bu güvenin kaybolması her hammadde sevkiyatında anında peşin nakit çıkışı yaratır.',
    },
  },
  'fixed-overhead': {
    id: 'fixed-overhead',
    termEn: 'Fixed Overhead',
    termTr: 'Sabit Genel Giderler',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'Recurring business expenses—such as facility rent, base utilities, insurance, and salaried staff—that do not scale down immediately when production drops.',
    definitionTr:
      'Üretim hacmi düştüğünde anında azalmayan fabrika kirası, temel enerji/altyapı, sigorta ve sabit kadro maaşları gibi düzenli işletme giderleridir.',
    businessMeaning: {
      en: 'When energy tariffs jump 25% alongside heavy fixed overhead, operating leverage works in reverse—squeezing profits far faster than revenue changes.',
      tr: 'Ağır sabit genel giderlere %25 enerji zammı eklendiğinde faaliyet kaldıracı tersine çalışır ve kârlılık cirodan çok daha hızlı daralır.',
    },
  },
  'operating-margin': {
    id: 'operating-margin',
    termEn: 'Operating Margin',
    termTr: 'Faaliyet Kâr Marjı (EBIT Marjı)',
    category: 'Financial Analysis',
    definitionEn:
      'Operating income (EBIT) divided by total revenue, measuring how much profit a company earns from core operations before interest and taxes.',
    definitionTr:
      'Faaliyet kârının (FVÖK / EBIT) toplam satış gelirlerine bölünmesiyle bulunur; faiz ve vergi öncesi ana faaliyetlerden ne kadar kâr üretildiğini ölçer.',
    businessMeaning: {
      en: 'A shrinking operating margin leaves less cushion to absorb rising interest rates or currency swings.',
      tr: 'Daralan bir faaliyet kâr marjı, artan kredi faizlerini veya kur dalgalanmalarını absorbe edecek tamponu zayıflatır.',
    },
  },
  'break-even-point': {
    id: 'break-even-point',
    termEn: 'Break-Even Point',
    termTr: 'Başabaş Noktası',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'The exact sales volume or revenue level where total revenues equal total fixed and variable costs, resulting in zero operating profit or loss.',
    definitionTr:
      'Toplam gelirlerin toplam sabit ve değişken maliyetlere eşit olduğu, yani işletmenin ne kâr ne de zarar ettiği kritik üretim/satış hacmidir.',
    businessMeaning: {
      en: 'An energy cost shock pushes your break-even point higher—requiring either higher unit output, efficiency gains, or selective price increases to stay profitable.',
      tr: 'Enerji maliyetindeki sıçrama başabaş noktasını yukarı taşır; kârlılığı korumak için ya kapasite artırımı, ya verimlilik yatırımı ya da fiyat ayarlaması gerekir.',
    },
  },
  'esg-financing': {
    id: 'esg-financing',
    termEn: 'ESG Financing',
    termTr: 'ESG / Yeşil ve Sürdürülebilir Finansman',
    category: 'Corporate Finance',
    definitionEn:
      'Green loans, sustainability-linked credit, or impact funds offering preferential interest rates tied to environmental, social, and governance upgrades.',
    definitionTr:
      'Çevresel, sosyal ve yönetişim (ESG) hedeflerine ve yeşil dönüşüm yatırımlarına bağlı olarak avantajlı faiz oranlarıyla sunulan kredi ve fonlardır.',
    businessMeaning: {
      en: 'European buyers increasingly mandate green supply chains (CBAM/ESG). High market trust unlocks cheap green capital that cuts long-term energy costs and deepens EU loyalty.',
      tr: 'Avrupalı alıcılar giderek daha fazla yeşil tedarik zinciri (SKDM/ESG) talep ediyor. Yüksek piyasa güveni, hem enerji maliyetini düşüren hem de AB müşteri bağlılığını artıran ucuz yeşil finansman kapısını açar.',
    },
  },
  'cost-of-debt': {
    id: 'cost-of-debt',
    termEn: 'Cost of Debt',
    termTr: 'Borçlanma Maliyeti',
    category: 'Corporate Finance',
    definitionEn:
      'The effective interest rate a company pays on its loans and bonds—often evaluated after tax because interest expense is typically tax-deductible.',
    definitionTr:
      'Şirketin kullandığı kredi ve tahviller için ödediği efektif faiz oranıdır; faiz giderleri vergiden düşülebildiği için genellikle vergi sonrası olarak değerlendirilir.',
    businessMeaning: {
      en: 'Replacing expensive commercial TRY loans with concessional EUR green financing lowers your blended cost of debt and expands free cash flow.',
      tr: 'Pahalı ticari TRY kredileri yerine düşük faizli EUR yeşil finansman kullanmak ortalama borçlanma maliyetinizi düşürür ve serbest nakit akışını büyütür.',
    },
  },
  capex: {
    id: 'capex',
    termEn: 'CapEx',
    termTr: 'Yatırım Harcamaları (CapEx)',
    category: 'Corporate Finance',
    definitionEn:
      'Capital Expenditures: funds spent to acquire, upgrade, or extend the life of long-term physical assets such as factory machinery, solar roofs, or buildings.',
    definitionTr:
      'Fabrika makineleri, güneş enerjisi panelleri veya tesis modernizasyonu gibi uzun vadeli maddi duran varlıkları edinmek veya yenilemek için yapılan sermaye harcamalarıdır.',
    businessMeaning: {
      en: 'CapEx consumes cash upfront but drives multi-year productivity; smart CFOs defer discretionary CapEx during rate spikes while selectively funding high-ROI upgrades.',
      tr: 'CapEx kısa vadede nakit çıkışı yaratır ancak uzun vadeli verimlilik sağlar; deneyimli CFO’lar faiz zirvelerinde isteğe bağlı yatırımları dondurur, yüksek getirili olanları seçici biçimde fonlar.',
    },
  },
  'commodity-futures': {
    id: 'commodity-futures',
    termEn: 'Commodity Futures',
    termTr: 'Emtia Vadeli İşlem Sözleşmeleri',
    category: 'FX & Treasury',
    definitionEn:
      'Standardized exchange-traded contracts obligating the buyer or seller to transact a specific quantity of a raw commodity (like cotton) at a fixed future price.',
    definitionTr:
      'Pamuk gibi ham emtiaların gelecekteki bir tarihte sabit bir fiyattan alınıp satılmasını bağlayan standartlaştırılmış borsa vadeli işlem sözleşmeleridir.',
    businessMeaning: {
      en: 'When Asian supply shocks send cotton futures up 18%, industrial manufacturers must decide whether to lock prices via futures, reformulate blends, or pass costs on to buyers.',
      tr: 'Asya’daki arz şoku pamuk vadeli fiyatlarını %18 sıçrattığında sanayiciler ya vadeli sözleşmelerle fiyat sabitlemeli, ya ürün bileşimini optimize etmeli ya da maliyeti müşteriye yansıtmalıdır.',
    },
  },
  'supply-chain-shock': {
    id: 'supply-chain-shock',
    termEn: 'Supply Chain Shock',
    termTr: 'Tedarik Zinciri Şoku',
    category: 'Macroeconomics',
    definitionEn:
      'An unexpected disruption—such as crop failures, port bottlenecks, or geopolitical restrictions—that sharply restricts input availability and spikes delivery costs.',
    definitionTr:
      'Tarımsal rekolte düşüşü, liman tıkanıklığı veya jeopolitik kısıtlamalar gibi hammadde arzını aniden daraltan ve tedarik maliyetlerini sıçratan dışsal şoklardır.',
    businessMeaning: {
      en: 'Diversifying suppliers and holding strategic safety stock mitigates delivery halts, though carrying extra inventory ties up working capital.',
      tr: 'Tedarikçi çeşitlendirmesi ve stratejik emniyet stoğu üretim duruşlarını önler; ancak ekstra stok taşımak işletme sermayesini bağlar.',
    },
  },
  'pass-through-pricing': {
    id: 'pass-through-pricing',
    termEn: 'Pass-Through Pricing',
    termTr: 'Maliyet Yansıtma Fiyatlaması',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'The degree to which a business transfers increases in raw material, wage, or tariff costs directly into higher selling prices for its customers.',
    definitionTr:
      'Bir şirketin hammadde, ücret veya enerji maliyetlerindeki artışları müşterilerine satış fiyatı artışı olarak ne ölçüde yansıtabildiğini ifade eder.',
    businessMeaning: {
      en: 'Full pass-through protects unit margins, but in competitive export markets it can trigger customer pushback or volume loss.',
      tr: 'Tam maliyet yansıtma birim kâr marjını korur; ancak rekabetçi ihracat pazarlarında müşteri tepkisi ve sipariş kaybı riski taşır.',
    },
  },
  'inflation-accounting': {
    id: 'inflation-accounting',
    termEn: 'Inflation Accounting',
    termTr: 'Enflasyon Muhasebesi (Enflasyon Düzeltmesi)',
    category: 'Financial Analysis',
    definitionEn:
      'Accounting adjustments that restate non-monetary assets, inventories, and equity for general price-level changes so financial statements reflect real purchasing power.',
    definitionTr:
      'Yüksek enflasyon ortamında parasal olmayan varlıkların, stokların ve özsermayenin fiyatlar genel düzeyindeki artışa göre düzeltilerek mali tabloların reel alım gücünü yansıtmasının sağlanmasıdır.',
    businessMeaning: {
      en: 'Prevents companies from paying corporate tax on fictitious inflationary inventory gains, though implementation alters reported EBITDA and debt ratios.',
      tr: 'Şirketlerin fiktif (enflasyon kaynaklı) stok kârları üzerinden vergi ödemesini engeller; ancak uygulama raporlanan FAVÖK ve borç rasyolarını önemli ölçüde değiştirebilir.',
    },
  },
  'nominal-vs-real': {
    id: 'nominal-vs-real',
    termEn: 'Nominal vs. Real',
    termTr: 'Nominal ve Reel Değer Ayrımı',
    category: 'Macroeconomics',
    definitionEn:
      'Nominal figures measure values in current face-value currency terms, whereas real figures adjust for inflation to reflect true purchasing power and economic growth.',
    definitionTr:
      'Nominal değerler cari para birimi tutarlarını gösterirken, reel değerler enflasyon etkisinden arındırılmış gerçek alım gücünü ve büyüme performansını ifade eder.',
    businessMeaning: {
      en: 'A 40% nominal TRY revenue jump during 55% inflation is actually a real contraction—CFOs must evaluate performance in real and hard-currency (EUR/USD) terms.',
      tr: '%55 enflasyon ortamında %40 nominal TL ciro artışı aslında reel bir küçülmedir; CFO’lar performansı reel ve sert döviz (EUR/USD) bazında ölçmelidir.',
    },
  },
  'tax-shield': {
    id: 'tax-shield',
    termEn: 'Tax Shield',
    termTr: 'Vergi Kalkanı',
    category: 'Financial Analysis',
    definitionEn:
      'A legal reduction in taxable income achieved through allowable deductions such as depreciation, interest expense, R&D incentives, or inflation adjustments.',
    definitionTr:
      'Amortisman, finansman giderleri, Ar-Ge teşvikleri veya enflasyon düzeltmesi gibi yasal indirimler yoluyla vergi matrahının ve nakit vergi çıkışının azaltılmasıdır.',
    businessMeaning: {
      en: 'Properly structuring depreciation and export incentives protects real Free Cash Flow without resorting to risky aggressive tax positions.',
      tr: 'Amortisman ve ihracat teşviklerinin doğru yapılandırılması, agresif vergi riskine girmeden gerçek Serbest Nakit Akışını korur.',
    },
  },

  // ===== YEAR 2 (Q5 – Q8) TERMINOLOGY =====
  'capacity-utilization': {
    id: 'capacity-utilization',
    termEn: 'Capacity Utilization',
    termTr: 'Kapasite Kullanım Oranı (KKO)',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'The percentage of a factory’s maximum potential production output that is currently being used.',
    definitionTr:
      'Bir fabrikanın veya üretim tesisinin ulaşabileceği maksimum üretim kapasitesinin fiilen kullanılan yüzdesidir.',
    businessMeaning: {
      en: 'When utilization drops to 62%, fixed factory depreciation and base labor are spread over fewer garments—driving unit production costs sharply higher.',
      tr: 'Kapasite kullanım oranı %62’ye düştüğünde sabit fabrika amortismanı ve temel işçilik daha az ürüne bölünür; birim üretim maliyeti hızla artar.',
    },
  },
  'fixed-cost-absorption': {
    id: 'fixed-cost-absorption',
    termEn: 'Fixed Cost Absorption',
    termTr: 'Sabit Maliyet Emilimi (Kapasite Dağıtımı)',
    category: 'Financial Analysis',
    definitionEn:
      'The accounting and operational process of spreading fixed manufacturing overhead across total units produced.',
    definitionTr:
      'Sabit üretim genel giderlerinin üretilen toplam ürün adedine dağıtılarak birim maliyetlerce karşılanması sürecidir.',
    businessMeaning: {
      en: 'Low volume causes under-absorbed overhead, which hits gross margin directly even if raw material prices are stable.',
      tr: 'Düşük üretim hacmi emilemeyen (atıl) sabit gider yaratır; hammadde fiyatları sabit kalsa bile brüt kâr marjını doğrudan eritir.',
    },
  },
  subcontracting: {
    id: 'subcontracting',
    termEn: 'Subcontracting',
    termTr: 'Fason Üretim (Alt Yüklenicilik)',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'Outsourcing or leasing production capacity to third-party firms to convert fixed capacity into flexible revenue or variable cost.',
    definitionTr:
      'Atıl üretim hatlarını başka firmalara kiralamak veya belirli üretim aşamalarını dış üreticilere yaptırarak sabit kapasiteyi esnek gelire/maliyete dönüştürmektir.',
    businessMeaning: {
      en: 'Leasing idle looms to local rivals absorbs fixed overhead quickly, though it carries quality control and trade-secret risks.',
      tr: 'Atıl dokuma hatlarını yerel rakiplere fason olarak açmak sabit giderleri hızla karşılar; ancak kalite kontrol ve ticari sır riskleri barındırır.',
    },
  },
  'cash-conversion-cycle': {
    id: 'cash-conversion-cycle',
    termEn: 'Cash Conversion Cycle',
    termTr: 'Nakit Dönüşüm Süresi (CCC)',
    category: 'Corporate Finance',
    definitionEn:
      'The number of days it takes a company to convert cash invested in raw materials and inventory back into cash collected from customers (DIO + DSO − DPO).',
    definitionTr:
      'Hammadde ve stoka yatırılan nakdin satış sonrası müşteriden nakit olarak tahsil edilmesine kadar geçen toplam gün sayısıdır (Stok Süresi + Alacak Süresi − Borç Süresi).',
    businessMeaning: {
      en: 'Expanding to the US adds 90 days of ocean transit (higher DIO), stretching the Cash Conversion Cycle and requiring structured trade finance.',
      tr: 'ABD pazarına açılmak 90 günlük deniz taşımacılığı süresi ekleyerek Nakit Dönüşüm Süresini uzatır ve yapılandırılmış dış ticaret finansmanı gerektirir.',
    },
  },
  'letter-of-credit': {
    id: 'letter-of-credit',
    termEn: 'Letter of Credit',
    termTr: 'Akreditif (L/C)',
    category: 'FX & Treasury',
    definitionEn:
      'A bank-backed payment guarantee in international trade assuring the exporter that payment will be made once compliant shipping documents are presented.',
    definitionTr:
      'Uluslararası ticarette alıcının bankasının, sevk belgelerinin şartlara uygun ibrazı halinde ihracatçıya ödeme yapmayı garanti ettiği banka teminatıdır.',
    businessMeaning: {
      en: 'De-risks entering a new export market like North America and lets you discount receivables at lower bank spreads, for a modest banking fee.',
      tr: 'Kuzey Amerika gibi yeni bir ihracat pazarına girişte tahsilat riskini ortadan kaldırır ve makul bir banka komisyonu karşılığında finansmana erişimi kolaylaştırır.',
    },
  },
  'tariff-classification': {
    id: 'tariff-classification',
    termEn: 'Tariff Classification',
    termTr: 'Gümrük Tarife Sınıflandırması (GTİP / HS Kodu)',
    category: 'Macroeconomics',
    definitionEn:
      'Assigning standardized Harmonized System (HS) product codes to exported goods to determine customs duties, quotas, and origin traceability compliance.',
    definitionTr:
      'İhraç edilen ürünlerin gümrük vergisi oranlarını, kotaları ve menşe kurallarını belirlemek üzere uluslararası GTİP / HS kodlarıyla sınıflandırılmasıdır.',
    businessMeaning: {
      en: 'Misclassifying cotton-blend apparel at US customs can trigger retroactive duties, shipment seizures, and costly delivery delays.',
      tr: 'ABD gümrüğünde yanlış tarife kodu veya eksik menşe belgesi kullanmak ek vergi cezalarına, sevkiyatın gümrükte tutulmasına ve ağır gecikmelere yol açar.',
    },
  },
  'equity-dilution': {
    id: 'equity-dilution',
    termEn: 'Equity Dilution',
    termTr: 'Hisse Sulandırılması (Ortaklık Payı Azalması)',
    category: 'Corporate Finance',
    definitionEn:
      'A reduction in existing shareholders’ ownership percentage and voting power when new shares are issued to investors, lenders, or JV partners.',
    definitionTr:
      'Yeni yatırımcılara, kreditörlere veya ortak girişim partnerlerine hisse ihraç edilmesiyle mevcut hissedarların ortaklık ve oy oranının azalmasıdır.',
    businessMeaning: {
      en: 'Giving a supplier a 20% stake eases cash pressure without debt, but permanently shares future upside and board influence.',
      tr: 'Tedarikçiye %20 hisse vermek borçlanmadan nakdi rahatlatır; ancak gelecekteki değer artışını ve yönetim kurulu söz hakkını kalıcı olarak paylaşmak anlamına gelir.',
    },
  },
  'corporate-governance': {
    id: 'corporate-governance',
    termEn: 'Corporate Governance',
    termTr: 'Kurumsal Yönetim',
    category: 'Risk & Credit',
    definitionEn:
      'The framework of board oversight, voting rights, checks and balances, and transparent decision rules governing how a company is directed and controlled.',
    definitionTr:
      'Bir şirketin nasıl yönetildiğini ve denetlendiğini belirleyen yönetim kurulu gözetimi, oy hakları, denge-denetleme ve şeffaflık ilkeleri bütünüdür.',
    businessMeaning: {
      en: 'Institutional investors and PE funds pay higher valuation multiples for firms with clean, independent governance rather than ad-hoc insider vetoes.',
      tr: 'Kurumsal yatırımcılar ve özel sermaye fonları, keyfi veto çatışmaları yerine bağımsız ve şeffaf kurumsal yönetime sahip şirketlere daha yüksek değerleme çarpanı öder.',
    },
  },
  'transfer-pricing': {
    id: 'transfer-pricing',
    termEn: 'Transfer Pricing',
    termTr: 'Transfer Fiyatlaması',
    category: 'Financial Analysis',
    definitionEn:
      'The pricing of goods, raw materials, or services transacted between related entities or joint-venture partners, which tax law requires to reflect arm’s-length market values.',
    definitionTr:
      'İlişkili şirketler veya ortak girişim tarafları arasındaki mal ve hizmet alım-satım fiyatlamasıdır; vergi mevzuatı emsallere uygunluk (piyasa fiyatı) ilkesini zorunlu kılar.',
    businessMeaning: {
      en: 'Manipulating raw cotton or export invoice prices between related parties invites heavy tax audit penalties and minority shareholder disputes.',
      tr: 'İlişkili taraflar arasında piyasa dışına çıkan hammadde veya ihracat fiyatlamaları ağır vergi inceleme cezalarına ve ortaklık ihtilaflarına neden olur.',
    },
  },
  cbam: {
    id: 'cbam',
    termEn: 'Carbon Border Adjustment (CBAM)',
    termTr: 'Sınırda Karbon Düzenleme Mekanizması (SKDM / CBAM)',
    category: 'Macroeconomics',
    definitionEn:
      'An EU regulatory tariff mechanism that puts a carbon price on imported goods based on their embedded greenhouse gas emissions to level the field with EU producers.',
    definitionTr:
      'Avrupa Birliği’nin ithal ürünlere, üretim süreçlerindeki gömülü karbon emisyonlarına göre sınırda karbon vergisi uyguladığı düzenleyici ticaret mekanizmasıdır.',
    businessMeaning: {
      en: 'For Turkish exporters selling into Europe, verified decarbonization is no longer PR—it directly avoids a 9% border tariff that would wipe out competitiveness.',
      tr: 'Avrupa’ya satış yapan Türk ihracatçıları için doğrulanmış karbonsuzlaşma artık bir imaj konusu değil; rekabet gücünü bitirecek %9’luk sınır vergisinden kaçınmanın tek yoludur.',
    },
  },
  'scope-3-emissions': {
    id: 'scope-3-emissions',
    termEn: 'Scope 3 Emissions',
    termTr: 'Kapsam 3 Emisyonları (Değer Zinciri Emisyonları)',
    category: 'Macroeconomics',
    definitionEn:
      'Indirect greenhouse gas emissions occurring across a company’s upstream and downstream value chain—including raw cotton farming, yarn spinning, and freight logistics.',
    definitionTr:
      'Bir şirketin doğrudan kontrolü dışındaki tedarik ve değer zincirinde (ham pamuk tarımı, iplik üretimi, lojistik dahil) oluşan dolaylı sera gazı emisyonlarıdır.',
    businessMeaning: {
      en: 'European fashion brands must report Scope 3 emissions from their suppliers—meaning certified low-carbon factories capture preferred supplier status.',
      tr: 'Avrupalı giyim markaları tedarikçilerinin Kapsam 3 emisyonlarını raporlamak zorundadır; bu nedenle düşük karbon sertifikalı fabrikalar öncelikli tedarikçi seçilir.',
    },
  },
  'green-capex': {
    id: 'green-capex',
    termEn: 'Green CapEx',
    termTr: 'Yeşil Yatırım Harcamaları (Green CapEx)',
    category: 'Corporate Finance',
    definitionEn:
      'Capital expenditures dedicated to renewable energy (such as rooftop solar), water recycling, and energy-efficient production equipment that cut emissions and operating costs.',
    definitionTr:
      'Çatı güneş enerjisi (GES), atık su geri kazanımı ve enerji verimli makineler gibi hem emisyonları hem işletme maliyetlerini azaltan sürdürülebilirlik yatırımlarıdır.',
    businessMeaning: {
      en: 'Requires upfront cash today, but pays back through lower power bills, CBAM tariff exemption, and eligibility for non-dilutive export grants.',
      tr: 'Bugün peşin nakit çıkışı gerektirir ancak düşen enerji faturaları, SKDM vergi muafiyeti ve hibe teşvikleriyle kendini hızla geri öder.',
    },
  },
  'distressed-asset': {
    id: 'distressed-asset',
    termEn: 'Distressed Asset',
    termTr: 'Zor Durumdaki Varlık (İskontolu Aktif)',
    category: 'Corporate Finance',
    definitionEn:
      'Physical equipment, real estate, or an operating business sold below intrinsic replacement value because its owner faces liquidity default or insolvency.',
    definitionTr:
      'Sahibinin likidite krizi veya iflas baskısı altında olması nedeniyle gerçek ikame değerinin oldukça altında satışa çıkarılan tesis, makine veya şirket varlığıdır.',
    businessMeaning: {
      en: 'Counter-cyclical M&A lets well-capitalized firms buy modern looms at cents on the dollar—provided acquisition debt doesn’t jeopardize their own solvency.',
      tr: 'Döngü karşıtı satın almalar, nakdi güçlü şirketlerin modern makine parklarını piyasa değerinin çok altında almasını sağlar; ancak satın alma borcu kendi ödeme gücünü tehlikeye atmamalıdır.',
    },
  },
  'vertical-integration': {
    id: 'vertical-integration',
    termEn: 'Vertical Integration',
    termTr: 'Dikey Entegrasyon',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'Expanding ownership upstream (e.g., weaving mills, yarn spinning) or downstream (e.g., retail distribution) to control more stages of the supply chain internally.',
    definitionTr:
      'Tedarik zincirinin üst (ör. dokuma, iplik) veya alt (ör. dağıtım, perakende) halkalarını şirket bünyesine katarak daha fazla aşamayı doğrudan kontrol etme stratejisidir.',
    businessMeaning: {
      en: 'Owning a weaving mill captures upstream margin and speeds lead times, though it increases fixed capital intensity and integration complexity.',
      tr: 'Bir dokuma tesisini bünyeye katmak tedarikçi marjını içeri alır ve teslim sürelerini kısaltır; ancak sabit sermaye yoğunluğunu ve entegrasyon riskini artırır.',
    },
  },
  synergy: {
    id: 'synergy',
    termEn: 'Synergy',
    termTr: 'Sinerji (Birleşme Değer Artışı)',
    category: 'Corporate Finance',
    definitionEn:
      'The incremental cost savings or revenue growth generated when two combined operations perform better together than as standalone entities.',
    definitionTr:
      'İki işletmenin birleşmesi sonucunda tek başlarına yaratabileceklerinin üzerinde elde edilen ek maliyet tasarrufu veya ciro artışıdır.',
    businessMeaning: {
      en: 'Cost synergies (shared procurement, combined overhead) are far more reliable in M&A valuation than optimistic revenue synergies.',
      tr: 'Şirket birleşmelerinde ortak satın alma ve gider paylaşımı gibi maliyet sinerjileri, iyimser ciro sinerjilerine kıyasla çok daha güvenilirdir.',
    },
  },
  'tax-audit': {
    id: 'tax-audit',
    termEn: 'Tax Audit',
    termTr: 'Vergi İncelemesi (Denetimi)',
    category: 'Financial Analysis',
    definitionEn:
      'A formal examination by revenue authorities of a company’s financial records, deductions, FX gains, and tax filings to verify compliance.',
    definitionTr:
      'Vergi idaresinin bir şirketin mali kayıtlarını, kur farkı gelirlerini, indirimlerini ve beyannamelerini mevzuata uygunluk açısından resmen incelemesidir.',
    businessMeaning: {
      en: 'Settling minor disputes quickly often unlocks large frozen VAT refunds, whereas multi-year litigation creates contingent liability overhang.',
      tr: 'İhtilaflı küçük kalemlerde uzlaşmak çoğu zaman bloke durumdaki büyük KDV iadelerini hızla çözer; uzun davalar ise bilançoda belirsiz yükümlülük gölgesi yaratır.',
    },
  },
  'deferred-tax-asset': {
    id: 'deferred-tax-asset',
    termEn: 'Deferred Tax Asset',
    termTr: 'Ertelenmiş Vergi Varlığı (DTA)',
    category: 'Financial Analysis',
    definitionEn:
      'A balance-sheet asset arising from tax loss carryforwards or timing differences between accounting and tax rules that will reduce future cash tax payments.',
    definitionTr:
      'Geçmiş yıl mali zararları veya muhasebe-vergi zamanlama farklarından doğan ve gelecek dönemlerde ödenecek nakit vergiyi azaltacak bilanço varlığıdır.',
    businessMeaning: {
      en: 'Boosts book equity today, but only converts into real cash value if the company generates sufficient future taxable profit.',
      tr: 'Bugün özkaynağı destekler ancak yalnızca şirket gelecekte yeterli vergiye tabi kâr üretebildiğinde gerçek nakit tasarrufuna dönüşür.',
    },
  },
  'vat-rebate': {
    id: 'vat-rebate',
    termEn: 'VAT Rebate',
    termTr: 'İhracat KDV İadesi',
    category: 'Corporate Finance',
    definitionEn:
      'A refund from tax authorities reimbursing exporters for Value-Added Tax (VAT) paid on domestic raw materials, energy, and services used to produce exported goods.',
    definitionTr:
      'İhracatçıların üretim sürecinde yurt içi hammadde, enerji ve hizmetler için ödedikleri Katma Değer Vergisinin (KDV) vergi dairesinden nakden veya mahsuben geri alınmasıdır.',
    businessMeaning: {
      en: 'For Turkish exporters, delayed VAT rebates act like an involuntary zero-interest loan to the state; unlocking them delivers immediate working capital.',
      tr: 'Türk ihracatçıları için geciken KDV iadeleri devlete verilen faizsiz kredi gibidir; iadelerin hızlı tahsili doğrudan işletme sermayesi yaratır.',
    },
  },

  // ===== YEAR 3 (Q9 – Q12) TERMINOLOGY =====
  reer: {
    id: 'reer',
    termEn: 'Real Effective Exchange Rate',
    termTr: 'Reel Efektif Döviz Kuru (REK)',
    category: 'Macroeconomics',
    definitionEn:
      'The weighted average value of a country’s currency against a basket of trading partners’ currencies, adjusted for relative inflation differentials.',
    definitionTr:
      'Bir ülkenin para biriminin başlıca ticaret ortaklarının para birimlerine göre enflasyon farklarından arındırılmış ağırlıklı ortalama değeridir.',
    businessMeaning: {
      en: 'When domestic inflation exceeds currency depreciation, the REER appreciates—making local TRY wages more expensive in EUR/USD terms and squeezing exporter competitiveness.',
      tr: 'Yurt içi enflasyon kur artışını aştığında REK değerlenir; bu durum TL maaş maliyetlerini EUR/USD bazında pahalılaştırarak ihracatçının rekabet gücünü daraltır.',
    },
  },
  'monetary-easing': {
    id: 'monetary-easing',
    termEn: 'Monetary Easing',
    termTr: 'Parasal Gevşeme',
    category: 'Macroeconomics',
    definitionEn:
      'Central bank policy rate reductions or liquidity injections aimed at lowering borrowing costs and stimulating economic activity once inflation cools.',
    definitionTr:
      'Enflasyon gerilemeye başladığında borçlanma maliyetlerini düşürmek ve ekonomik aktiviteyi desteklemek amacıyla merkez bankasının politika faizini indirmesidir.',
    businessMeaning: {
      en: 'Opens a golden refinancing window for surviving companies to replace punitive short-term crisis loans with longer-term lower-cost debt.',
      tr: 'Krizden sağ çıkan şirketlere, pahalı kısa vadeli kredilerini daha uzun vadeli ve düşük maliyetli borçlarla yenilemek için kritik bir fırsat penceresi açar.',
    },
  },
  refinancing: {
    id: 'refinancing',
    termEn: 'Refinancing',
    termTr: 'Yeniden Finansman (Refinansman)',
    category: 'Corporate Finance',
    definitionEn:
      'Replacing existing debt obligations with new financing that features a lower interest rate, longer maturity profile, or more favorable covenant structure.',
    definitionTr:
      'Mevcut borç yükümlülüklerinin daha düşük faizli, daha uzun vadeli veya daha esnek taahhütlü yeni finansmanla değiştirilmesidir.',
    businessMeaning: {
      en: 'Extending debt maturities during a rate-cut cycle slashes annual interest burden and eliminates near-term rollover walls.',
      tr: 'Faiz indirim döngüsünde borç vadelerini uzatmak yıllık faiz yükünü sert biçimde düşürür ve kısa vadeli ödeme duvarlarını ortadan kaldırır.',
    },
  },
  'inventory-turnover': {
    id: 'inventory-turnover',
    termEn: 'Inventory Turnover',
    termTr: 'Stok Devir Hızı',
    category: 'Financial Analysis',
    definitionEn:
      'Cost of Goods Sold divided by Average Inventory—measuring how many times a company sells and replenishes its stock during a fiscal period.',
    definitionTr:
      'Satışların Maliyetinin Ortalama Stoklara bölünmesiyle bulunur; şirketin stoklarını bir dönemde kaç kez satıp yenilediğini ölçer.',
    businessMeaning: {
      en: 'Higher inventory turnover frees trapped working capital and lowers the risk of seasonal fashion markdowns.',
      tr: 'Yüksek stok devir hızı stokta bağlı işletme sermayesini serbest bırakır ve moda kaynaklı değer kaybı riskini azaltır.',
    },
  },
  'deadstock-write-off': {
    id: 'deadstock-write-off',
    termEn: 'Deadstock Write-Off',
    termTr: 'Atıl Stok Değer Düşüklüğü (Silinmesi)',
    category: 'Financial Analysis',
    definitionEn:
      'An accounting expense reducing the carrying value of unsold, obsolete, or out-of-season inventory to its net realizable clearance value.',
    definitionTr:
      'Satılamayan, modası geçmiş veya sezon dışı kalmış stokların bilanço değerinin net gerçekleşebilir hurda/tasfiye değerine indirilerek gider yazılmasıdır.',
    businessMeaning: {
      en: 'In fast fashion, over-producing slow styles destroys both cash and reported gross profit when excess stock must be cleared at steep discounts.',
      tr: 'Hızlı modada yanlış tahminle aşırı üretim yapmak, satılamayan ürünlerin yüksek iskontoyla tasfiyesi sırasında hem nakdi hem brüt kârı eritir.',
    },
  },
  'just-in-time': {
    id: 'just-in-time',
    termEn: 'Just-In-Time (JIT)',
    termTr: 'Tam Zamanında Üretim (JIT)',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'A lean inventory and production methodology where raw materials arrive and micro-batches are manufactured tightly synchronized with real-time customer orders.',
    definitionTr:
      'Hammaddelerin ve üretim partilerinin gerçek zamanlı müşteri siparişleriyle eşzamanlı olarak asgari stokla yönetildiği yalın üretim modelidir.',
    businessMeaning: {
      en: 'Cuts warehousing costs and deadstock write-offs dramatically, enabling fast 2-week European replenishment cycles—at the cost of higher ERP/supplier coordination.',
      tr: 'Depolama maliyetini ve atıl stok zararını ciddi oranda düşürerek Avrupa’nın 2 haftalık hızlı sipariş döngüsüne uyum sağlar; ancak güçlü ERP ve tedarik senkronizasyonu gerektirir.',
    },
  },
  'ev-ebitda-multiple': {
    id: 'ev-ebitda-multiple',
    termEn: 'EV/EBITDA Multiple',
    termTr: 'FD / FAVÖK Çarpanı (EV/EBITDA)',
    category: 'Financial Analysis',
    definitionEn:
      'Enterprise Value (Market Cap + Net Debt) divided by EBITDA—the primary institutional valuation benchmark used by private equity and M&A buyers.',
    definitionTr:
      'Firma Değerinin (Özsermaye Değeri + Net Borç) FAVÖK’e bölünmesiyle hesaplanan ve özel sermaye/M&A işlemlerinde en yaygın kullanılan değerleme çarpanıdır.',
    businessMeaning: {
      en: 'Stronger governance, green certification, and lower risk expand your valuation multiple—meaning the exact same EBITDA commands a far higher sale price.',
      tr: 'Güçlü kurumsal yönetim, yeşil sertifikasyon ve düşük risk değerleme çarpanınızı büyütür; aynı FAVÖK çok daha yüksek şirket değerine dönüşür.',
    },
  },
  'due-diligence': {
    id: 'due-diligence',
    termEn: 'Due Diligence',
    termTr: 'Finansal ve Hukuki İnceleme (Due Diligence)',
    category: 'Corporate Finance',
    definitionEn:
      'A comprehensive audit conducted by prospective investors or acquirers reviewing financials, tax compliance, contracts, ESG records, and legal risks prior to closing a deal.',
    definitionTr:
      'Potansiyel yatırımcı veya alıcıların işlem kapanışı öncesi şirketin mali tablolarını, vergi uyumunu, sözleşmelerini ve hukuki risklerini derinlemesine incelemesidir.',
    businessMeaning: {
      en: 'Clean accounting, resolved tax audits, and transparent FX controls accelerate due diligence and prevent last-minute price chips.',
      tr: 'Temiz muhasebe, çözülmüş vergi süreçleri ve şeffaf kur politikaları due diligence sürecini hızlandırır ve son dakika fiyat kırımlarını önler.',
    },
  },
  'minority-stake': {
    id: 'minority-stake',
    termEn: 'Minority Stake',
    termTr: 'Azınlık Hissesi',
    category: 'Corporate Finance',
    definitionEn:
      'An equity ownership position of less than 50% of voting shares, typically paired with negotiated investor protections like board seats and exit rights.',
    definitionTr:
      'Oy haklarının %50’sinden azını temsil eden, genellikle yönetim kurulu koltuğu ve çıkış hakları gibi yatırımcı korumalarıyla desteklenen ortaklık payıdır.',
    businessMeaning: {
      en: 'Selling a 40% strategic stake to a European PE fund injects growth equity and global buyer networks while letting founders retain majority control.',
      tr: 'Avrupalı bir özel sermaye fonuna %40 stratejik pay satmak, kurucular çoğunluk kontrolünü korurken büyüme sermayesi ve küresel müşteri ağı kazandırır.',
    },
  },
  roic: {
    id: 'roic',
    termEn: 'Return on Invested Capital (ROIC)',
    termTr: 'Yatırılan Sermaye Getirisi (ROIC)',
    category: 'Financial Analysis',
    definitionEn:
      'Net Operating Profit After Tax (NOPAT) divided by Invested Capital (Debt + Equity − Excess Cash), measuring how efficiently a firm turns capital into economic profit.',
    definitionTr:
      'Vergi Sonrası Net Faaliyet Kârının (NOPAT) Yatırılan Sermayeye bölünmesiyle bulunur; şirketin sermayeyi ekonomik değere dönüştürme verimliliğini ölçer.',
    businessMeaning: {
      en: 'A business creates true shareholder value only when ROIC exceeds its Cost of Capital (WACC); otherwise growth actually destroys value.',
      tr: 'Bir şirket yalnızca ROIC oranı Sermaye Maliyetini (WACC) aştığında gerçek hissedar değeri yaratır; aksi halde büyüme değer yok eder.',
    },
  },
  'dividend-payout-ratio': {
    id: 'dividend-payout-ratio',
    termEn: 'Dividend Payout Ratio',
    termTr: 'Temettü Dağıtım Oranı',
    category: 'Corporate Finance',
    definitionEn:
      'The proportion of a company’s net earnings distributed to shareholders as cash dividends rather than retained for reinvestment.',
    definitionTr:
      'Bir şirketin net dönem kârının yatırım için içeride tutmak yerine nakit temettü olarak hissedarlara dağıttığı yüzdesidir.',
    businessMeaning: {
      en: 'A balanced payout rewards shareholders and signals cash-flow maturity without starving the firm of liquidity buffers or high-ROIC projects.',
      tr: 'Dengeli bir temettü politikası hissedarları ödüllendirir ve olgun nakit akışı sinyali verirken şirketi likidite tamponundan mahrum bırakmaz.',
    },
  },
  'sustainable-growth-rate': {
    id: 'sustainable-growth-rate',
    termEn: 'Sustainable Growth Rate',
    termTr: 'Sürdürülebilir Büyüme Oranı (SGR)',
    category: 'Financial Analysis',
    definitionEn:
      'The maximum annual growth rate a firm can achieve using internally generated retained earnings without increasing financial leverage or issuing new equity (ROE × Retention Ratio).',
    definitionTr:
      'Bir şirketin finansal kaldıracını artırmadan veya yeni hisse ihraç etmeden yalnızca dağıtılmamış kârlarıyla finanse edebileceği azami yıllık büyüme hızıdır (ROE × Kâr Alıkoyma Oranı).',
    businessMeaning: {
      en: 'Growing faster than your SGR forces either fresh borrowing or equity raises; boards use SGR to align dividends, CapEx, and solvency.',
      tr: 'Sürdürülebilir büyüme hızından daha hızlı büyümek ek borçlanma veya sermaye artırımı zorunlu kılar; yönetim kurulları temettü ve yatırım dengesini SGR ile kurar.',
    },
  },

  // ===== NEW DYNAMIC EVENT POOL TERMINOLOGY (6 CARDS) =====
  'margin-call': {
    id: 'margin-call',
    termEn: 'Margin Call',
    termTr: 'Teminat Tamamlama Çağrısı (Margin Call)',
    category: 'FX & Treasury',
    definitionEn:
      'A demand from a bank or clearinghouse requiring a company to deposit additional cash or collateral when mark-to-market losses or volatility increase on open derivative contracts.',
    definitionTr:
      'Açık türev sözleşmelerinde piyasa oynaklığı veya değerleme zararı arttığında banka ya da takas kurumunun ek nakit veya teminat yatırılmasını talep etmesidir.',
    businessMeaning: {
      en: 'Even an economically sound FX hedge can cause short-term liquidity stress if currency swings trigger cash margin calls before export receivables arrive.',
      tr: 'İktisaden doğru bir kur koruması bile, ihracat tahsilatı gelmeden kur sıçraması nakit teminat çağrısı tetiklerse kısa vadeli likidite baskısı yaratabilir.',
    },
  },
  'derivative-collateral': {
    id: 'derivative-collateral',
    termEn: 'Derivative Collateral',
    termTr: 'Türev İşlem Teminatı',
    category: 'FX & Treasury',
    definitionEn:
      'Cash, treasury bills, or credit limits pledged to a counterparty bank to secure mark-to-market exposure on forwards, swaps, or options.',
    definitionTr:
      'Forward, swap veya opsiyon sözleşmelerindeki piyasa değerleme riskini güvence altına almak amacıyla karşı taraf bankaya yatırılan nakit, tahvil veya limit teminatıdır.',
    businessMeaning: {
      en: 'Negotiating bilateral credit-support thresholds (CSAs) prevents derivative collateral calls from draining operating cash during volatile weeks.',
      tr: 'Bankalarla teminat eşikleri (CSA) müzakere etmek, oynak haftalarda türev teminatlarının operasyonel nakdi emmesini önler.',
    },
  },
  'counterparty-risk': {
    id: 'counterparty-risk',
    termEn: 'Counterparty Risk',
    termTr: 'Karşı Taraf Riski',
    category: 'Risk & Credit',
    definitionEn:
      'The risk that the other party in a financial contract, derivative, or commercial trade fails to fulfill its settlement obligation.',
    definitionTr:
      'Bir finansal sözleşmede, türev işlemde veya ticari anlaşmada karşı tarafın ödeme ya da teslimat yükümlülüğünü yerine getirememe riskidir.',
    businessMeaning: {
      en: 'Diversifying FX hedges across multiple Tier-1 banks mitigates single-bank credit line freezes and lowers counterparty concentration.',
      tr: 'Kur koruması işlemlerini birden fazla güçlü bankaya yaymak tek banka bağımlılığını ve karşı taraf yoğunlaşma riskini azaltır.',
    },
  },
  'labor-productivity': {
    id: 'labor-productivity',
    termEn: 'Labor Productivity',
    termTr: 'İşgücü Verimliliği',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'Economic output (units or value added) produced per labor hour or per employee.',
    definitionTr:
      'Çalışılan saat veya çalışan başına üretilen çıktı miktarı ya da katma değerdir.',
    businessMeaning: {
      en: 'Linking bonus adjustments to measurable labor productivity lets firms reward workers during high-profit years without permanently inflating fixed costs.',
      tr: 'Prim artışlarını ölçülebilir işgücü verimliliğine bağlamak, yüksek kârlı yıllarda çalışanları ödüllendirirken sabit maliyetlerin kalıcı şişmesini önler.',
    },
  },
  'profit-sharing': {
    id: 'profit-sharing',
    termEn: 'Profit Sharing',
    termTr: 'Kâr Paylaşımı (Performansa Dayalı Prim)',
    category: 'Corporate Finance',
    definitionEn:
      'A variable compensation structure distributing a defined share of annual earnings or margin outperformance to employees.',
    definitionTr:
      'Yıllık kârın veya hedef üzeri performansın belirli bir yüzdesinin çalışanlara değişken prim olarak dağıtıldığı ücretlendirme modelidir.',
    businessMeaning: {
      en: 'Unlike permanent base-wage hikes, profit sharing automatically flexes down during recessions—aligning labor incentives with solvency.',
      tr: 'Kalıcı taban maaş zamlarından farklı olarak kâr paylaşımı daralma dönemlerinde otomatik esner; çalışan motivasyonunu şirket sürdürülebilirliğiyle hizalar.',
    },
  },
  'unit-labor-cost': {
    id: 'unit-labor-cost',
    termEn: 'Unit Labor Cost',
    termTr: 'Birim İşgücü Maliyeti',
    category: 'Microeconomics & Pricing',
    definitionEn:
      'Total labor compensation divided by total units of output—capturing the net interplay between wage inflation and productivity gains.',
    definitionTr:
      'Toplam işgücü maliyetinin toplam üretim miktarına oranıdır; ücret artışları ile verimlilik kazanımları arasındaki net dengeyi gösterir.',
    businessMeaning: {
      en: 'Wages can rise without hurting export margins if automation and training lift productivity fast enough to keep unit labor cost flat.',
      tr: 'Otomasyon ve eğitim verimliliği yeterince artırırsa ücretler yükselse bile birim işgücü maliyeti sabit kalabilir ve ihracat marjı korunur.',
    },
  },
  'revenue-recognition': {
    id: 'revenue-recognition',
    termEn: 'Revenue Recognition',
    termTr: 'Hasılat Muhasebeleştirilmesi (Gelir Tanıma)',
    category: 'Financial Analysis',
    definitionEn:
      'Accounting standards (IFRS 15 / ASC 606) dictating the exact moment revenue is earned and recorded—typically when control of goods transfers to the buyer.',
    definitionTr:
      'Satış gelirinin mali tablolara tam olarak hangi anda (genellikle malın kontrolü alıcıya geçtiğinde) kaydedileceğini belirleyen muhasebe ilkesidir (TFRS 15 / IFRS 15).',
    businessMeaning: {
      en: 'A 21-day Red Sea shipping delay under delivered terms pushes revenue recognition into the next quarter—shrinking current-quarter EBITDA even though goods already left your factory.',
      tr: 'Teslim esaslı kontratlarda Kızıldeniz kaynaklı 21 günlük gecikme, ürünler fabrikadan çıkmış olsa bile hasılatın bir sonraki çeyreğe sarkmasına yol açar.',
    },
  },
  incoterms: {
    id: 'incoterms',
    termEn: 'Incoterms (FOB vs. CIF)',
    termTr: 'Uluslararası Teslim Şekilleri (FOB / CIF)',
    category: 'Macroeconomics',
    definitionEn:
      'Standardized ICC international trade rules defining when freight costs, insurance, and transit risk shift from seller to buyer (e.g., FOB at departure port vs. CIF/DDP at destination).',
    definitionTr:
      'Dış ticarette navlun, sigorta ve taşıma riskinin satıcıdan alıcıya tam olarak hangi noktada geçtiğini belirleyen uluslararası teslim kurallarıdır (ör. FOB yükleme limanında, CIF varış limanında).',
    businessMeaning: {
      en: 'Shifting contracts toward FOB transfers ocean rerouting delays and freight surges to the buyer while accelerating revenue recognition at the Turkish port.',
      tr: 'Sözleşmeleri FOB teslim şekline yaklaştırmak deniz yolu gecikme ve navlun artış riskini alıcıya devreder ve gelirin Türk limanında hızla tanınmasını sağlar.',
    },
  },
  'supply-chain-bottleneck': {
    id: 'supply-chain-bottleneck',
    termEn: 'Supply Chain Bottleneck',
    termTr: 'Tedarik Zinciri Darboğazı',
    category: 'Macroeconomics',
    definitionEn:
      'A congested point in logistics, port clearance, or production that limits overall throughput and extends delivery lead times.',
    definitionTr:
      'Liman yoğunluğu, deniz yolu tıkanıklığı veya üretim kısıtı nedeniyle tüm sevkiyat akışını yavaşlatan ve teslim sürelerini uzatan tıkanma noktasıdır.',
    businessMeaning: {
      en: 'Near-shoring road freight to Europe can bypass maritime bottlenecks at higher unit shipping cost—preserving retail shelf deadlines.',
      tr: 'Avrupa’ya karayolu/intermodal taşımacılığa geçmek deniz darboğazlarını aşarak raf teslim tarihlerini korur; ancak birim lojistik maliyetini artırır.',
    },
  },
  'operational-risk': {
    id: 'operational-risk',
    termEn: 'Operational Risk',
    termTr: 'Operasyonel Risk',
    category: 'Risk & Credit',
    definitionEn:
      'The risk of direct or indirect loss resulting from failed internal processes, IT/cyber outages, human error, or external disruptions.',
    definitionTr:
      'İç süreç aksaklıkları, siber saldırılar, ERP kesintileri, insan hatası veya dışsal kesintilerden kaynaklanan doğrudan ya da dolaylı kayıp riskidir.',
    businessMeaning: {
      en: 'A 72-hour ERP ransomware outage at quarter-end can freeze customs invoicing, delay export collections, and damage bank trust.',
      tr: 'Çeyrek kapanışında yaşanan 72 saatlik bir ERP siber saldırısı gümrük faturalamasını durdurabilir, tahsilatları geciktirir ve banka güvenini zedeler.',
    },
  },
  'business-continuity': {
    id: 'business-continuity',
    termEn: 'Business Continuity',
    termTr: 'İş Sürekliliği Planı (BCP)',
    category: 'Risk & Credit',
    definitionEn:
      'Pre-tested backup systems, immutable cloud recovery, and manual fallback procedures ensuring critical operations keep running during a disruption.',
    definitionTr:
      'Siber saldırı, afet veya sistem kesintisi anında kritik faaliyetlerin kesintisiz devam etmesini sağlayan yedekleme, kurtarma ve acil durum prosedürleridir.',
    businessMeaning: {
      en: 'Investing in immutable ERP backups and incident response costs a fraction of a single ransom payout or halted export week.',
      tr: 'Değiştirilemez bulut yedeklemeleri ve olay müdahale sistemlerine yatırım yapmak, tek bir fidye ödemesi veya duran ihracat haftasının maliyetinin çok altındadır.',
    },
  },
  'internal-controls': {
    id: 'internal-controls',
    termEn: 'Internal Controls',
    termTr: 'İç Kontrol Sistemleri',
    category: 'Risk & Credit',
    definitionEn:
      'Policies, access segregations, and automated audit trails designed to safeguard assets, prevent fraud, and ensure reliable financial reporting.',
    definitionTr:
      'Varlıkları korumak, suistimali önlemek ve mali tabloların doğruluğunu güvence altına almak için kurulan yetki ayrımı, onay ve denetim mekanizmalarıdır.',
    businessMeaning: {
      en: 'Strong internal controls are mandatory for IPO readiness and institutional private-equity due diligence.',
      tr: 'Güçlü iç kontrol sistemleri halka arz (IPO) hazırlığı ve kurumsal özel sermaye incelemeleri (due diligence) için vazgeçilmez bir ön koşuldur.',
    },
  },
  'export-subsidy': {
    id: 'export-subsidy',
    termEn: 'Export Subsidy',
    termTr: 'İhracat Teşvik / Hibe Desteği',
    category: 'Macroeconomics',
    definitionEn:
      'Government financial support—such as green certification reimbursements, R&D grants, or trade fair subsidies—designed to boost international export competitiveness.',
    definitionTr:
      'İhracatçıların uluslararası rekabet gücünü artırmak amacıyla devlet tarafından sağlanan yeşil sertifikasyon, Ar-Ge veya fuar katılım hibeleridir.',
    businessMeaning: {
      en: 'Proactively capturing green export grants lowers effective CapEx payback periods and improves net project returns without adding debt.',
      tr: 'Yeşil ihracat hibelerinden proaktif yararlanmak borçlanmadan yatırım geri ödeme süresini kısaltır ve proje getirisini belirgin şekilde yükseltir.',
    },
  },
  'non-dilutive-capital': {
    id: 'non-dilutive-capital',
    termEn: 'Non-Dilutive Capital',
    termTr: 'Hisse Sulandırmayan Sermaye (Hibe / Teşvik)',
    category: 'Corporate Finance',
    definitionEn:
      'Funding—such as government grants, subsidies, or tax credits—that strengthens cash flow without requiring the company to give up equity ownership or repay debt.',
    definitionTr:
      'Şirketin ortaklık payı devretmeden veya kredi geri ödemesi üstlenmeden nakit akışını güçlendiren hibe, teşvik ve nakdi destek kaynaklarıdır.',
    businessMeaning: {
      en: 'The highest-quality capital on any corporate balance sheet: zero interest expense, zero repayment risk, and zero equity dilution.',
      tr: 'Bir bilançodaki en kaliteli finansman kaynağıdır: sıfır faiz gideri, sıfır geri ödeme riski ve sıfır hisse sulandırılması sağlar.',
    },
  },
  'net-present-value': {
    id: 'net-present-value',
    termEn: 'Net Present Value',
    termTr: 'Net Bugünkü Değer (NPV / NBD)',
    category: 'Financial Analysis',
    definitionEn:
      'The sum of a project’s discounted future cash inflows minus its initial investment outlay, using the firm’s Cost of Capital as the discount rate.',
    definitionTr:
      'Bir projenin gelecekteki nakit girişlerinin Sermaye Maliyeti üzerinden bugüne indirgenmiş toplamından başlangıç yatırım tutarının çıkarılmasıyla bulunan değerdir.',
    businessMeaning: {
      en: 'A 30% non-dilutive export subsidy directly lowers initial net outlay, turning marginal green upgrades into strongly positive-NPV investments.',
      tr: '%30’luk hibe desteği başlangıç net yatırım çıkışını düşürerek sınırda görünen yeşil modernizasyon projelerini güçlü pozitif NPV’li yatırımlara dönüştürür.',
    },
  },
  'cds-spread': {
    id: 'cds-spread',
    termEn: 'CDS Spread',
    termTr: 'CDS Primi (Kredi Temerrüt Takası)',
    category: 'Macroeconomics',
    definitionEn:
      'The market price (in basis points) of a Credit Default Swap insuring against sovereign or corporate debt default—widely watched as a real-time barometer of country risk.',
    definitionTr:
      'Bir ülkenin veya şirketin borç temerrüdüne karşı sigorta maliyetini baz puan cinsinden gösteren ve ülke risk priminin anlık barometresi olarak izlenen göstergedir.',
    businessMeaning: {
      en: 'When Turkey’s sovereign CDS drops 150 bps, foreign lenders slash eurobond and syndication spreads for top-tier Turkish exporters immediately.',
      tr: 'Ülke CDS primi 150 baz puan gerilediğinde yabancı bankalar birinci sınıf Türk ihracatçılarının sendikasyon ve dış borçlanma faiz marjlarını hızla düşürür.',
    },
  },
  'sovereign-risk': {
    id: 'sovereign-risk',
    termEn: 'Sovereign Risk',
    termTr: 'Ülke Riski (Egemen Risk)',
    category: 'Macroeconomics',
    definitionEn:
      'The macroeconomic, fiscal, and political risk associated with a country’s economic stability and ability to honor external obligations—setting a floor for domestic corporate borrowing costs.',
    definitionTr:
      'Bir ülkenin makroekonomik istikrarı ve dış yükümlülüklerini karşılama kapasitesine ilişkin risktir; o ülkedeki özel sektörün borçlanma maliyetinde taban oluşturur.',
    businessMeaning: {
      en: 'Even a debt-free exporter pays a sovereign risk premium on cross-border credit; a sovereign upgrade opens cheaper global capital markets.',
      tr: 'Borçsuz bir ihracatçı bile dış finansmanda ülke risk primi öder; ülke kredi notu artışı küresel sermaye piyasalarına daha ucuz erişim kapısı açar.',
    },
  },
  'yield-spread': {
    id: 'yield-spread',
    termEn: 'Yield Spread',
    termTr: 'Getiri Farkı (Faiz Marjı / Spread)',
    category: 'FX & Treasury',
    definitionEn:
      'The difference in interest rates between a corporate borrower’s debt and a risk-free benchmark (like German Bunds or US Treasuries), reflecting credit and liquidity risk.',
    definitionTr:
      'Bir şirketin borçlanma faizi ile risksiz gösterge tahvil (ör. ABD Hazinesi veya Alman Bund) getirisi arasındaki farktır; kredi ve likidite risk primini yansıtır.',
    businessMeaning: {
      en: 'Compressing yield spreads during a sovereign upgrade lets strong CFOs lock in multi-year syndicated credit lines before macro winds shift again.',
      tr: 'Not artışı döneminde daralan faiz marjları, deneyimli CFO’lara makro rüzgârlar tekrar dönmeden uzun vadeli uygun kredi limitlerini kilitleme fırsatı verir.',
    },
  },
};

const RAW_GLOSSARY_TERMS: Record<string, GlossaryTerm> = {
  ...CORE_GLOSSARY_TERMS,
  ...MPC_GLOSSARY_TERMS,
  ...MEDIEVAL_GLOSSARY_TERMS,
  ...SME_GLOSSARY_TERMS,
  ...DEPRESSION_GLOSSARY_TERMS,
  ...AMSTERDAM_GLOSSARY_TERMS,
};

const ALL_AZ_GLOSSARY = {
  ...AZ_GLOSSARY_CORE,
  ...AZ_GLOSSARY_MPC,
};

export const GLOSSARY_TERMS: Record<string, GlossaryTerm> = Object.fromEntries(
  Object.entries(RAW_GLOSSARY_TERMS).map(([id, term]) => {
    const az = ALL_AZ_GLOSSARY[id];
    if (!az) return [id, term];
    return [
      id,
      {
        ...term,
        termAz: az.termAz,
        definitionAz: az.definitionAz,
        businessMeaning: {
          ...term.businessMeaning,
          az: az.businessMeaningAz,
        },
      },
    ];
  })
);

export const GLOSSARY_LIST: GlossaryTerm[] = Object.values(GLOSSARY_TERMS);
