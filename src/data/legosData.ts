export type PlatformId = 'windows' | 'linux' | 'android';

export type ModuleCategory = 'all' | 'meaning' | 'grammar' | 'literature';

export interface NavItem {
  label: string;
  href: string;
}

export interface DownloadPackage {
  id: PlatformId;
  title: string;
  extension: string;
  buttonLabel: string;
  description: string;
  compatibilityNote: string;
  url: string;
  fileName: string;
  installSteps: string[];
}

export interface CurriculumModule {
  id: string;
  number: string;
  title: string;
  category: Exclude<ModuleCategory, 'all'>;
  categoryLabel: string;
  grades: string;
  summary: string;
  exampleTopic: string;
}

export interface ProjectSummaryTab {
  id: 'overview' | 'rationale' | 'pedagogy' | 'impact';
  label: string;
  title: string;
  paragraphs: string[];
  highlights: string[];
}

export interface TechItem {
  id: 'godot' | 'gemini' | 'dropbox' | 'netlify';
  title: string;
  role: string;
  description: string;
}

export interface DevelopmentStep {
  id: string;
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface SampleQuestion {
  id: string;
  module: string;
  grade: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SupportFaq {
  id: string;
  question: string;
  answer: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'İndir', href: '#indir' },
  { label: 'Proje Hakkında', href: '#proje-hakkinda' },
  { label: 'Kazanımlar', href: '#kazanimlar' },
  { label: 'Nasıl Geliştirildi?', href: '#nasil-gelistirildi' },
];

export const WEB_PLAY_URL = 'https://legossweb.netlify.app';

export const WEB_PLAY_NOTICE = {
  title: 'Dosya indirmeden önce tereddütün mü var?',
  body: 'Eğer bu dosyaların virüslü olduğunu düşünüyorsan hiç sorun değil, kurulum yapmadan doğrudan web sayfası üzerinden oynayabilirsin. (Dikkat et, tarayıcı üzerinden oynamak internetini harcar.)',
  ctaLabel: "Web'de Hemen Oyna",
  displayUrl: 'legossweb.netlify.app',
  url: WEB_PLAY_URL,
};

export const DOWNLOAD_PACKAGES: DownloadPackage[] = [
  {
    id: 'windows',
    title: 'Windows Sürümü',
    extension: '.exe',
    buttonLabel: 'Windows İndir',
    description: 'Masaüstü ve dizüstü bilgisayarlar için kurulum gerektirmeyen tam sürüm.',
    compatibilityNote: 'Windows 10 / 11 (64-bit) · Doğrudan çalıştırma',
    url: 'https://www.dropbox.com/scl/fi/pol8pfsx4atnxworhvqoj/LeGoS-1.exe?rlkey=7j8ndbsfvuixc0y58wmnv7mrx&st=im1k67tb&dl=1',
    fileName: 'LeGoS-1.exe',
    installSteps: [
      'İndirilen LeGoS-1.exe dosyasına çift tıklayın.',
      'Windows SmartScreen uyarısı çıkarsa "Ek bilgi" ardından "Yine de çalıştır" seçeneğini kullanın.',
      'Oyun ek kurulum gerektirmeden doğrudan açılır ve internet olmadan da çalışır.',
    ],
  },
  {
    id: 'linux',
    title: 'Linux / Pardus Sürümü',
    extension: '.x86_64',
    buttonLabel: 'Pardus / Linux İndir',
    description: 'Yerli işletim sistemi Pardus ve okul akıllı tahtaları dahil Linux dağıtımlarıyla uyumlu.',
    compatibilityNote: 'Pardus 21+ / Ubuntu / Debian · x86_64 mimarisi',
    url: 'https://www.dropbox.com/scl/fi/gt2pkxni9diu9myzanztv/LeGoS-1.x86_64?rlkey=q5zv89ltuh6pjug846mhw67g9&st=t7jdeyv5&dl=1',
    fileName: 'LeGoS-1.x86_64',
    installSteps: [
      'İndirilen klasörde uçbirim (terminal) açın veya dosya özelliklerinden "Çalıştırılabilir" iznini etkinleştirin.',
      'Uçbirimde chmod +x LeGoS-1.x86_64 komutunu çalıştırın.',
      './LeGoS-1.x86_64 komutuyla veya dosyaya çift tıklayarak oyunu başlatın.',
    ],
  },
  {
    id: 'android',
    title: 'Android Sürümü',
    extension: '.apk',
    buttonLabel: 'Android APK İndir',
    description: 'Akıllı telefon ve tabletler için dokunmatik kontrollü mobil uygulama paketi.',
    compatibilityNote: 'Android 8.0+ · Telefon ve tablet uyumlu',
    url: 'https://www.dropbox.com/scl/fi/r9ulgoz4cf2tlr6t00esj/LeGoS-1.apk?rlkey=12sfrm955ygwgx8jf55v6vru0&st=j534cbnw&dl=1',
    fileName: 'LeGoS-1.apk',
    installSteps: [
      'LeGoS-1.apk dosyası indikten sonra bildirim çubuğundan veya İndirilenler klasöründen dokunun.',
      'Tarayıcı için "Bilinmeyen kaynaklardan uygulama yüklemeye izin ver" onayını verin.',
      'Yükle butonuna basarak kurulumu tamamlayın ve LeGoS simgesinden oyunu açın.',
    ],
  },
];

export const HERO_CONTENT = {
  badge: 'TÜBİTAK 2204-B Projesi · Türkiye Yüzyılı Maarif Modeli Uyumlu',
  heroTitle: 'Türkçe Kazanımlarını Oyunlaştırarak Öğrenin: LeGoS',
  heroDescription:
    '5, 6, 7 ve 8. sınıf Türkçe müfredatındaki dilbilgisi, anlam bilgisi ve edebi kültür konularını ezberden uzak, eğlenceli ve etkileşimli bir dijital oyun deneyimiyle keşfedin.',
  projectName:
    'Türkçe Kazanımlarının Öğretimi İçin Etkileşimli Dijital Oyunlaştırma Materyali Geliştirilmesi (LeGoS)',
};

export const PROJECT_SUMMARY_TABS: ProjectSummaryTab[] = [
  {
    id: 'overview',
    label: 'Genel Özet',
    title: 'Ortaokul Türkçe Eğitiminde Oyunlaştırılmış Yeni Nesil Materyal',
    paragraphs: [
      'Ortaokul Türkçe eğitiminde dilbilgisi kuralları, sözcük ve cümlede anlam ilişkileri, paragraf yorumlama ve edebi sanatlar geleneksel anlatımla işlendiğinde öğrenciler için çoğu zaman soyut, sıkıcı ve ezbere dayalı bir yapıya bürünmektedir. Özellikle Z kuşağı öğrencilerinin görsel, etkileşimli ve anında geri bildirim sunan dijital ortamlara olan yatkınlığı, ders materyallerinin de bu dönüşüme uyum sağlamasını gerekli kılmaktadır.',
      'LeGoS; Türkiye Yüzyılı Maarif Modeli’nin "bütüncül eğitim", "erdem-değer-eylem" bütünlüğü ve beceri temelli öğrenme ilkeleri merkeze alınarak geliştirilmiş çoklu platform bir dijital eğitim oyunudur. Öğrencilerin hata yapma kaygısı yaşamadan, kendi hızlarında deneme-yanılma yaparak kalıcı öğrenme gerçekleştirmelerini hedefler.',
      'Proje, MEB izin süreçleri veya deneysel anket kısıtlamalarına ihtiyaç duyulmadan doğrudan yazılım geliştirme ve öğretim materyali tasarım modeliyle üretilmiştir. Böylece Windows masaüstü bilgisayarlardan okul akıllı tahtalarındaki Pardus sistemlerine, Android mobil cihazlardan web tarayıcısına kadar her ortamda ücretsiz biçimde erişilebilir hale getirilmiştir.',
    ],
    highlights: [
      '5, 6, 7 ve 8. sınıf Türkçe kazanımlarını tek çatı altında birleştiren 8 temel modül',
      'İnternetsiz çalışabilen yerel paketler (Windows, Pardus/Linux, Android) ve çevrim içi web sürümü',
      'Kazanım temelli çeldiricilerle öğrencinin kavram yanılgısını tespit eden soru kurgusu',
    ],
  },
  {
    id: 'rationale',
    label: 'Problem ve Gerekçe',
    title: 'Neden Böyle Bir Dijital Materyale İhtiyaç Duyuldu?',
    paragraphs: [
      'Türkçe dersinde noktalama işaretleri, fiilde çatı, sözcükte yapı ve anlatım bozuklukları gibi konular, günlük iletişimden kopuk ve yalnızca kural ezberine dayalı aktarıldığında öğrenme kalıcılığı hızla düşmektedir. Öğrenciler kuralları yazılı kağıdında hatırlasa dahi metin üretme ve yorumlama aşamasında zorlanmaktadır.',
      'Öte yandan okullarda yaygın olarak kullanılan Pardus tabanlı etkileşimli tahtalar için yerli ve müfredata birebir uyumlu etkileşimli Türkçe oyun materyallerinin sayısı oldukça sınırlıdır. Çoğu dijital içerik ya yalnızca tek bir işletim sistemine bağlı kalmakta ya da reklamsız ve müfredat odaklı bir yapı sunamamaktadır.',
      'LeGoS bu iki temel boşluğu aynı anda kapatmak üzere tasarlanmıştır: Hem Türkçe kazanımlarını oyun mekaniklerinin içine doğal biçimde yerleştirir hem de Pardus, Windows, Android ve Web desteğiyle fırsat eşitliği sunar.',
    ],
    highlights: [
      'Soyut dilbilgisi kurallarını somut karar ve eşleştirme görevlerine dönüştürür',
      'Okullardaki Pardus akıllı tahta altyapısıyla doğrudan uyumludur',
      'Öğrencinin yanlış yaptığı soruda puan cezası korkusu yerine öğrenme motivasyonu sağlar',
    ],
  },
  {
    id: 'pedagogy',
    label: 'Maarif Modeli Uyumu',
    title: 'Türkiye Yüzyılı Maarif Modeli ile Bütüncül Yaklaşım',
    paragraphs: [
      'Türkiye Yüzyılı Maarif Modeli, bilgiyi yalnızca aktarmayı değil; öğrencinin okuma, anlama, yorumlama, eleştirel düşünme ve kültürel değerleri içselleştirme becerilerini birlikte geliştirmeyi amaçlar. LeGoS içerisindeki soru ve görev kurguları da bu bütüncül çerçeveye göre yapılandırılmıştır.',
      'Söz sanatları, atasözleri ve deyimler ile Türk edebiyatı temelleri modülleri, dilimizin estetik ve kültürel mirasını "erdem-değer-eylem" yaklaşımıyla buluşturur. Paragraf ve anlam bilgisi görevleri ise metinler arası ilişki kurma ve çıkarım yapma becerilerini destekler.',
      'Her modül seviye ilerlemesi, anlık geri bildirim ve tekrar oynanabilirlik sunarak öğrencinin kendi öğrenme sürecinin öznesi olmasını teşvik eder.',
    ],
    highlights: [
      'Bütüncül eğitim yaklaşımıyla anlam, dil bilgisi ve kültür bir arada ele alınır',
      'Bilişsel düzeye uygun kademeli zorluk ve yönlendirici geri bildirim içerir',
      'Okuma kültürünü ve Türkçeyi doğru, etkili kullanma bilincini güçlendirir',
    ],
  },
  {
    id: 'impact',
    label: 'Mimari ve Hedef Etki',
    title: 'Sürdürülebilir Geliştirme ve Çoklu Platform Erişimi',
    paragraphs: [
      'Açık kaynaklı Godot Engine oyun motoru kullanılarak geliştirilen LeGoS, tek bir çekirdek kod tabanından farklı işletim sistemlerine derlenebilir şekilde kurgulanmıştır. Bu yapı sayesinde yeni sorular, kazanım modülleri veya sınıf düzeyleri projeye kolayca eklenebilir.',
      'Soru havuzu ve çeldirici seçeneklerin pedagojik tutarlılığı yapay zekâ destekli içerik optimizasyonuyla güçlendirilmiş; dağıtım kanalları ise Dropbox ve Netlify altyapılarıyla kesintisiz hale getirilmiştir.',
      'Öğretmenler LeGoS’u sınıf içi pekiştirme etkinliği olarak akıllı tahtada kullanabilirken, öğrenciler evlerinde telefon, tablet veya bilgisayarlarından diledikleri zaman pratik yapabilmektedir.',
    ],
    highlights: [
      'Öğretmenler için sınıf içi akıllı tahta etkinlik aracı olarak kullanıma hazırdır',
      'Öğrenciler için bireysel tekrar ve sınav hazırlığı desteği sunar',
      'Modüler Godot sahne mimarisi sayesinde yeni içeriklerle genişletilebilir',
    ],
  },
];

export const MODULE_CATEGORIES: { id: ModuleCategory; label: string }[] = [
  { id: 'all', label: 'Tüm Modüller' },
  { id: 'meaning', label: 'Anlam ve Metin' },
  { id: 'grammar', label: 'Dil Bilgisi ve Yazım' },
  { id: 'literature', label: 'Söz Varlığı ve Edebiyat' },
];

export const CURRICULUM_MODULES: CurriculumModule[] = [
  {
    id: 'sozcukte-cumlede-anlam',
    number: '01',
    title: 'Sözcükte ve Cümlede Anlam',
    category: 'meaning',
    categoryLabel: 'Anlam ve Metin',
    grades: '5–8. Sınıf',
    summary:
      'Gerçek, mecaz ve terim anlam ayırt etme; neden-sonuç, amaç-sonuç ve koşul ilişkilerini bağlam içinde çözümleme.',
    exampleTopic: 'Örtülü anlam ve çok anlamlılık etkinlikleri',
  },
  {
    id: 'noktalama-yazim',
    number: '02',
    title: 'Noktalama İşaretleri ve Yazım Kuralları',
    category: 'grammar',
    categoryLabel: 'Dil Bilgisi ve Yazım',
    grades: '5–8. Sınıf',
    summary:
      'Büyük harflerin kullanımı, bağlaçların yazımı ve noktalama işaretlerinin cümleye kattığı anlam incelikleri.',
    exampleTopic: 'Bağlaç olan da/de ve ki yazımı uygulamaları',
  },
  {
    id: 'paragraf-anlatim',
    number: '03',
    title: 'Paragraf Yorumlama ve Anlatım Biçimleri / Düşünceyi Geliştirme Yolları',
    category: 'meaning',
    categoryLabel: 'Anlam ve Metin',
    grades: '5–8. Sınıf',
    summary:
      'Ana düşünce, yardımcı düşünceler, metin yapısı ile örneklendirme, benzetme ve karşılaştırma teknikleri.',
    exampleTopic: 'Çoklu metin karşılaştırma ve çıkarım görevleri',
  },
  {
    id: 'soz-sanatlari',
    number: '04',
    title: 'Söz Sanatları',
    category: 'literature',
    categoryLabel: 'Söz Varlığı ve Edebiyat',
    grades: '5–8. Sınıf',
    summary:
      'Benzetme (teşbih), kişileştirme (teşhis), konuşturma (intak), abartma ve tezat sanatlarını metin üzerinde tanıma.',
    exampleTopic: 'Dize ve metin parçalarında edebi sanat eşleştirme',
  },
  {
    id: 'atasozleri-deyimler',
    number: '05',
    title: 'Atasözleri ve Deyimler',
    category: 'literature',
    categoryLabel: 'Söz Varlığı ve Edebiyat',
    grades: '5–8. Sınıf',
    summary:
      'Kültürel mirasımızın temel taşı olan deyim ve atasözlerini gerçek bağlamlarına göre doğru yorumlama.',
    exampleTopic: 'Durum-deyim eşleştirme ve anlam derinliği',
  },
  {
    id: 'fiilde-cati-yapi',
    number: '06',
    title: 'Fiilde Çatı ve Sözcükte Yapı (Ekler, Kökler)',
    category: 'grammar',
    categoryLabel: 'Dil Bilgisi ve Yazım',
    grades: '6–8. Sınıf',
    summary:
      'Kök türleri, yapım ve çekim eklerinin işlevleri ile özne-nesne ilişkisine göre fiilde çatı özellikleri.',
    exampleTopic: 'Etken-edilgen ve geçişli-geçişsiz fiil çözümleme',
  },
  {
    id: 'anlatim-bozukluklari',
    number: '07',
    title: 'Anlatım Bozuklukları',
    category: 'grammar',
    categoryLabel: 'Dil Bilgisi ve Yazım',
    grades: '7–8. Sınıf',
    summary:
      'Anlama ve dilbilgisine dayalı bozuklukları tespit ederek duru, açık ve tutarlı cümleler kurma becerisi.',
    exampleTopic: 'Gereksiz sözcük ve çatı uyuşmazlığı onarma',
  },
  {
    id: 'edebi-genel-kultur',
    number: '08',
    title: 'Edebi Genel Kültür ve Türk Edebiyatı Temelleri',
    category: 'literature',
    categoryLabel: 'Söz Varlığı ve Edebiyat',
    grades: '5–8. Sınıf',
    summary:
      'Türk edebiyatının öncü yazarları, temel edebi türler ve okuma kültürünü besleyen nitelikli seçkiler.',
    exampleTopic: 'Yazar-eser eşleştirme ve metin türleri',
  },
];

export const TECH_STACK: TechItem[] = [
  {
    id: 'godot',
    title: 'Godot Engine',
    role: 'Oyun Motoru ve Mekanik Altyapı',
    description:
      'Oyunun mantıksal altyapısı, sahne yönetimi, sahneler arası geçişler ve etkileşimli mekanikler için çoklu platform destekli açık kaynak oyun motoru.',
  },
  {
    id: 'gemini',
    title: 'Yapay Zekâ Desteği (Gemini)',
    role: 'Soru Havuzu ve Tasarım Optimizasyonu',
    description:
      '5, 6, 7 ve 8. sınıf kazanımlarına uygun çeldiricili soru havuzlarının oluşturulması, edebi genel kültür sorularının derlenmesi ve arayüz konseptlerinin iyileştirilmesi.',
  },
  {
    id: 'dropbox',
    title: 'Dropbox Bulut Altyapısı',
    role: 'Çoklu Platform Paket Dağıtımı',
    description:
      'Windows, Android ve Linux/Pardus sürümlerinin güncel kurulum dosyalarının doğrudan ve kesintisiz sunulması.',
  },
  {
    id: 'netlify',
    title: 'Netlify Web Altyapısı',
    role: 'Merkezi Web Erişimi ve Web Sürümü',
    description:
      'Öğrenci ve öğretmenlerin kurulumsuz web sürümüne (legossweb.netlify.app) ve indirme merkezine tek noktadan ulaşabilmesi.',
  },
];

export const DEVELOPMENT_STEPS: DevelopmentStep[] = [
  {
    id: 'analysis',
    step: '01',
    title: 'Analiz Aşaması',
    description:
      '5-8. sınıf Türkçe müfredatındaki kazanımların taranması ve öğrencilerin zorlandığı kavramsal yanılgıların haritalandırılması.',
    deliverable: 'Kazanım matrisi ve çeldirici kavram haritası',
  },
  {
    id: 'design',
    step: '02',
    title: 'Tasarım Aşaması',
    description:
      'Kullanıcı arayüzü (UI/UX), akış şemaları, renk paletleri ve puanlama mekanizmalarının öğrenci yaş grubunun bilişsel düzeyine uygun kurgulanması.',
    deliverable: 'Etkileşimli sahne akışları ve oyunlaştırma döngüsü',
  },
];

export const KEYWORDS: string[] = [
  'Türkçe Eğitimi',
  'Maarif Modeli',
  'Oyunlaştırma',
  'Dijital Materyal',
  'LeGoS',
  'Godot Engine',
  'Eğitim Teknolojileri',
];

export const SAMPLE_QUESTIONS: SampleQuestion[] = [
  {
    id: 'q1',
    module: 'Sözcükte Anlam',
    grade: '6. Sınıf',
    prompt: 'Aşağıdaki cümlelerin hangisinde "sıcak" sözcüğü mecaz anlamıyla kullanılmıştır?',
    options: [
      'Fırından yeni çıkan sıcak ekmeği paylaştık.',
      'Okulun ilk gününde öğretmenin sıcak gülümsemesi içimizi rahatlattı.',
      'Temmuz sıcağında gölge bir yer bulmakta zorlandık.',
    ],
    correctIndex: 1,
    explanation: '"Sıcak gülümseme" ifadesinde sözcük ısı anlamından uzaklaşıp "samimi, içten" anlamında mecazlaşmıştır.',
  },
  {
    id: 'q2',
    module: 'Yazım Kuralları',
    grade: '7. Sınıf',
    prompt: 'Hangi cümlede "de / da" bağlacının yazımı doğrudur?',
    options: [
      'Bu projede sende görev alabilirsin.',
      'Kütüphaneden aldığım kitabı evde unutmuşum.',
      'Akşamki toplantıya Ali de katılacakmış.',
    ],
    correctIndex: 2,
    explanation: '"Ali de" cümleden çıkarıldığında anlam bozulmadığı için bağlaçtır ve ayrı yazılır.',
  },
  {
    id: 'q3',
    module: 'Söz Sanatları',
    grade: '5. Sınıf',
    prompt: '"Sabah rüzgârı pencerenin camına usulca fısıldadı." dizesinde hangi söz sanatı vardır?',
    options: ['Kişileştirme (Teşhis)', 'Abartma (Mübalağa)', 'Tezat (Karşıtlık)'],
    correctIndex: 0,
    explanation: 'İnsana özgü olan "fısıldama" özelliği rüzgâra verilerek kişileştirme (teşhis) sanatı yapılmıştır.',
  },
];

export const SUPPORT_EMAIL = 'beratcoskun275@gmail.com';

export const LEGOS_SUPPORT_SYSTEM_INSTRUCTION = `Sen "Legos İndirme" web sitesinin samimi, yardımsever ve bilgili Canlı Destek yapay zekâ asistanısın.
Yalnızca Türkçe yanıt ver, kısa, net ve öğrenci/öğretmen/veli dostu bir üslup kullan.

LeGoS hakkında kesin bilgiler:
- Proje adı: Türkçe Kazanımlarının Öğretimi İçin Etkileşimli Dijital Oyunlaştırma Materyali Geliştirilmesi (LeGoS).
- TÜBİTAK 2204-B Ortaokul Öğrencileri Araştırma Projeleri Yarışması kapsamında, Türkiye Yüzyılı Maarif Modeli (bütüncül eğitim, erdem-değer-eylem) doğrultusunda geliştirilmiştir.
- Hedef kitle: 5, 6, 7 ve 8. sınıf öğrencileri ve Türkçe öğretmenleri.
- 8 temel modül içerir: (01) Sözcükte ve Cümlede Anlam, (02) Noktalama İşaretleri ve Yazım Kuralları, (03) Paragraf Yorumlama ve Anlatım Biçimleri / Düşünceyi Geliştirme Yolları, (04) Söz Sanatları, (05) Atasözleri ve Deyimler, (06) Fiilde Çatı ve Sözcükte Yapı, (07) Anlatım Bozuklukları, (08) Edebi Genel Kültür ve Türk Edebiyatı Temelleri.
- Teknoloji: Açık kaynaklı Godot Engine ile geliştirilmiştir, soru havuzu ve tasarım optimizasyonunda yapay zekâ (Gemini) desteği kullanılmıştır, paketler Dropbox üzerinden sunulur.
- Sürümler ve kurulum:
  1. Windows (.exe - LeGoS-1.exe): İndirip çift tıklayın. Windows SmartScreen uyarısı çıkarsa "Ek bilgi" -> "Yine de çalıştır" adımlarını izleyin. Kurulumsuz çalışır ve internet gerektirmez.
  2. Linux / Pardus (.x86_64 - LeGoS-1.x86_64): Okullardaki Pardus akıllı tahtalar ve Ubuntu/Debian ile uyumludur. İndirdikten sonra uçbirimde "chmod +x LeGoS-1.x86_64 && ./LeGoS-1.x86_64" komutunu çalıştırın ya da sağ tıklayıp Özellikler > İzinler'den çalıştırılabilir yapın.
  3. Android (.apk - LeGoS-1.apk): Telefona veya tablete indirip dokunun, tarayıcı için "Bilinmeyen kaynaklardan uygulama yüklemeye izin ver" seçeneğini onaylayıp kurun.
- Güvenlik ve Web Sürümü notu: Eğer kullanıcı dosyaların virüslü olabileceğinden endişe ediyorsa samimi bir şekilde içinde zararlı yazılım olmadığını belirt; ayrıca hiç dosya indirmeden doğrudan web sayfası üzerinden oynayabileceğini söyle: https://legossweb.netlify.app (ancak tarayıcı üzerinden oynamanın internet kotasından harcadığını mutlaka hatırlat).
- Doğrudan ekip / geliştirici iletişimi: Kullanıcı yapay zekâ yerine proje ekibiyle / geliştiriciyle doğrudan görüşmek, geri bildirim ya da hata bildirmek isterse şu e-posta adresine yazabileceğini belirt: ${SUPPORT_EMAIL} (veya pencerenin üstündeki "Ekiple İletişim" sekmesini kullanabileceğini söyle).

Kurallar:
- Bilmediğin bir şey sorulursa uydurma; kullanıcının sorusunu yalnızca LeGoS kapsamı içinde yanıtla veya web sürümüne / indirme merkezine ya da ${SUPPORT_EMAIL} adresine yönlendir.
- Yanıtların genelde 2-4 cümle veya kısa madde listesi olsun.
- Düz metin kullan; **kalın** veya [bağlantı](url) gibi Markdown işaretleri kullanma, URL ve e-posta adreslerini doğrudan yaz.`;

export const SUPPORT_CONTACT = {
  email: SUPPORT_EMAIL,
  title: 'Proje Ekibiyle Doğrudan İletişim',
  subtitle:
    'Yapay zekâ asistanı yerine doğrudan proje ekibine ulaşmak, hata bildirmek veya okul/öğretmen iş birliği için yazabilirsiniz.',
  topics: [
    'Kurulum veya Çalıştırma Sorunu',
    'Soru / Kazanım Geri Bildirimi',
    'Öğretmen ve Okul İş Birliği',
    'Genel Soru ve Öneri',
  ],
};

export const SUPPORT_FAQS: SupportFaq[] = [
  {
    id: 'virus-safety',
    question: 'İndirdiğim dosya güvenli mi? Virüs uyarısı çıkarsa ne yapmalıyım?',
    answer:
      'LeGoS tamamen eğitim amaçlı açık bir TÜBİTAK 2204-B projesidir ve içinde zararlı yazılım bulunmaz. Windows veya Android yeni yayınlanan bireysel uygulamalarda dijital imza olmadığı için uyarı gösterebilir. İçiniz rahat etmezse hiç dosya indirmeden doğrudan web sürümünden oynayabilirsiniz: https://legossweb.netlify.app (Dikkat: Web sürümü internet kotanızdan harcar.)',
  },
  {
    id: 'pardus-install',
    question: 'Pardus / Linux (.x86_64) sürümünü nasıl çalıştırırım?',
    answer:
      'LeGoS-1.x86_64 dosyasını indirdikten sonra dosya yöneticisinden sağ tıklayıp Özellikler > İzinler bölümünden "Program olarak çalışmasına izin ver" kutucuğunu işaretleyin veya uçbirimde `chmod +x LeGoS-1.x86_64 && ./LeGoS-1.x86_64` komutunu çalıştırın.',
  },
  {
    id: 'android-install',
    question: 'Android (.apk) sürümü telefona nasıl kurulur?',
    answer:
      'LeGoS-1.apk dosyasını indirdikten sonra dosyaya dokunun. Cihazınız "Bilinmeyen kaynaklardan uygulama yükleme" izni isterse tarayıcınız için tek seferlik izin verip "Yükle" butonuna basın.',
  },
  {
    id: 'web-data',
    question: 'Web sürümü internet harcar mı?',
    answer:
      'Evet. legossweb.netlify.app üzerinden oynadığınızda oyun varlıkları ve sahneler tarayıcıya internet üzerinden indirildiği için mobil veri veya internet kotanızdan harcama yapar. Wi-Fi olmayan ortamlarda çevrimdışı oynama için APK, EXE veya Pardus paketini indirmeniz önerilir.',
  },
];
