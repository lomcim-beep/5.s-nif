export interface WordPair {
  id: string;
  left: string;
  right: string;
  category: 'es' | 'zit';
  hint: string;
}

export const WORD_PAIRS: WordPair[] = [
  // Eş Anlamlılar
  { id: 'es-1', left: 'Kuvvet', right: 'Güç', category: 'es', hint: 'Aynı anlamı taşırlar' },
  { id: 'es-2', left: 'Misafir', right: 'Konuk', category: 'es', hint: 'Evimize gelen kimse' },
  { id: 'es-3', left: 'Sual', right: 'Soru', category: 'es', hint: 'Bilgi edinmek için sorulan söz' },
  { id: 'es-4', left: 'Yanıt', right: 'Cevap', category: 'es', hint: 'Bir soruya verilen karşılık' },
  { id: 'es-5', left: 'Öğrenci', right: 'Talebe', category: 'es', hint: 'Okulda öğrenim gören kişi' },
  { id: 'es-6', left: 'Hekim', right: 'Doktor', category: 'es', hint: 'Hastaları iyileştiren uzman' },
  { id: 'es-7', left: 'Armağan', right: 'Hediye', category: 'es', hint: 'Sevindirmek için verilen şey' },
  { id: 'es-8', left: 'Mektep', right: 'Okul', category: 'es', hint: 'Eğitim öğretim yuvası' },
  { id: 'es-9', left: 'Sene', right: 'Yıl', category: 'es', hint: 'On iki aylık zaman dilimi' },
  { id: 'es-10', left: 'Vatan', right: 'Yurt', category: 'es', hint: 'Üzerinde yaşanılan toprak' },
  { id: 'es-11', left: 'Öykü', right: 'Hikâye', category: 'es', hint: 'Kısa anlatı türü' },
  { id: 'es-12', left: 'Kalp', right: 'Yürek', category: 'es', hint: 'Göğsümüzde atan organ' },
  { id: 'es-13', left: 'Rüya', right: 'Düş', category: 'es', hint: 'Uykuda görülen imgeler' },
  { id: 'es-14', left: 'Barış', right: 'Sulh', category: 'es', hint: 'Savaşsız, huzurlu ortam' },

  // Zıt Anlamlılar
  { id: 'zit-1', left: 'Büyük', right: 'Küçük', category: 'zit', hint: 'Boyut karşıtlığı' },
  { id: 'zit-2', left: 'Erken', right: 'Geç', category: 'zit', hint: 'Zaman karşıtlığı' },
  { id: 'zit-3', left: 'Cömert', right: 'Cimri', category: 'zit', hint: 'Paylaşma karşıtlığı' },
  { id: 'zit-4', left: 'Taze', right: 'Bayat', category: 'zit', hint: 'Yiyecek durumu karşıtlığı' },
  { id: 'zit-5', left: 'Aydınlık', right: 'Karanlık', category: 'zit', hint: 'Işık karşıtlığı' },
  { id: 'zit-6', left: 'Sert', right: 'Yumuşak', category: 'zit', hint: 'Doku karşıtlığı' },
  { id: 'zit-7', left: 'Hızlı', right: 'Yavaş', category: 'zit', hint: 'Hız karşıtlığı' },
  { id: 'zit-8', left: 'Kalabalık', right: 'Tenha', category: 'zit', hint: 'İnsan yoğunluğu karşıtlığı' },
  { id: 'zit-9', left: 'Üretici', right: 'Tüketici', category: 'zit', hint: 'Ekonomi karşıtlığı' },
  { id: 'zit-10', left: 'Acemi', right: 'Usta', category: 'zit', hint: 'Deneyim karşıtlığı' },
  { id: 'zit-11', left: 'Soru', right: 'Cevap', category: 'zit', hint: 'İletişim karşıtlığı' },
  { id: 'zit-12', left: 'Barış', right: 'Savaş', category: 'zit', hint: 'Durum karşıtlığı' },
  { id: 'zit-13', left: 'İleri', right: 'Geri', category: 'zit', hint: 'Yön karşıtlığı' },
  { id: 'zit-14', left: 'Dolu', right: 'Boş', category: 'zit', hint: 'Miktar karşıtlığı' },
];

export interface RootSuffixQuestion {
  id: string;
  word: string;
  root: string;
  suffix: string;
  type: 'Yapım Eki' | 'Çekim Eki';
  explanation: string;
}

export const ROOT_SUFFIX_QUESTIONS: RootSuffixQuestion[] = [
  {
    id: 'rs-1',
    word: 'Gözlük',
    root: 'Göz',
    suffix: '-lük',
    type: 'Yapım Eki',
    explanation: '"Göz" organ adından "gözlük" araç adını türettiği için yapım ekidir.',
  },
  {
    id: 'rs-2',
    word: 'Kitaplar',
    root: 'Kitap',
    suffix: '-lar',
    type: 'Çekim Eki',
    explanation: '"-lar" çoğul eki sözcüğün anlamını değiştirmez, yalnızca sayısını belirtir; çekim ekidir.',
  },
  {
    id: 'rs-3',
    word: 'Simitçi',
    root: 'Simit',
    suffix: '-çi',
    type: 'Yapım Eki',
    explanation: '"Simit" yiyeceğinden "simit satan kişi" anlamında yeni bir sözcük türetmiştir.',
  },
  {
    id: 'rs-4',
    word: 'Okulda',
    root: 'Okul',
    suffix: '-da',
    type: 'Çekim Eki',
    explanation: '"-da" bulunma hâl eki sözcüğün cümledeki yerini bildirir; anlamı değişmez.',
  },
  {
    id: 'rs-5',
    word: 'Tuzluk',
    root: 'Tuz',
    suffix: '-luk',
    type: 'Yapım Eki',
    explanation: '"Tuz"dan tuzun konulduğu kap anlamında yeni bir isim türetmiştir.',
  },
  {
    id: 'rs-6',
    word: 'Evimiz',
    root: 'Ev',
    suffix: '-imiz',
    type: 'Çekim Eki',
    explanation: '"-imiz" iyelik (sahiplik) eki evin kime ait olduğunu bildirir; çekim ekidir.',
  },
  {
    id: 'rs-7',
    word: 'Bilgili',
    root: 'Bilgi',
    suffix: '-li',
    type: 'Yapım Eki',
    explanation: '"Bilgi" isminden "bilgisi olan" anlamında yeni bir sıfat türetmiştir.',
  },
  {
    id: 'rs-8',
    word: 'Kalemler',
    root: 'Kalem',
    suffix: '-ler',
    type: 'Çekim Eki',
    explanation: '"-ler" çoğul ekidir; kalemin anlamını değiştirmez.',
  },
  {
    id: 'rs-9',
    word: 'Yolcu',
    root: 'Yol',
    suffix: '-cu',
    type: 'Yapım Eki',
    explanation: '"Yol"dan "yolculuk yapan kişi" anlamında yeni sözcük türetmiştir.',
  },
  {
    id: 'rs-10',
    word: 'Bahçeye',
    root: 'Bahçe',
    suffix: '-ye',
    type: 'Çekim Eki',
    explanation: '"-e/-ye" yönelme hâl ekidir; yeni bir varlık adı oluşturmaz.',
  },
  {
    id: 'rs-11',
    word: 'Silgisiz',
    root: 'Silgi',
    suffix: '-siz',
    type: 'Yapım Eki',
    explanation: '"-siz" yokluk/yapım eki "silgisi olmayan" anlamında yeni sözcük türetmiştir.',
  },
  {
    id: 'rs-12',
    word: 'Defterim',
    root: 'Defter',
    suffix: '-im',
    type: 'Çekim Eki',
    explanation: '"-im" iyelik eki defterin bana ait olduğunu gösterir; çekim ekidir.',
  },
];

export type SentenceCategory = 'gercek_mecaz' | 'oznel_nesnel' | 'neden_amac';

export interface SentenceDetectiveItem {
  id: string;
  category: SentenceCategory;
  sentence: string;
  highlightWord?: string;
  answer: string;
  options: string[];
  explanation: string;
}

export const SENTENCE_DETECTIVE_ITEMS: SentenceDetectiveItem[] = [
  // Gerçek / Mecaz
  {
    id: 'sd-1',
    category: 'gercek_mecaz',
    sentence: 'Arkadaşımın kırıcı sözleri beni derinden üzdü.',
    highlightWord: 'kırıcı',
    answer: 'Mecaz Anlam',
    options: ['Gerçek Anlam', 'Mecaz Anlam'],
    explanation: '"Kırıcı" burada fiziksel kırma değil, gönül inciten anlamında mecazdır.',
  },
  {
    id: 'sd-2',
    category: 'gercek_mecaz',
    sentence: 'Masanın üzerindeki cam bardak yere düşünce kırıldı.',
    highlightWord: 'kırıldı',
    answer: 'Gerçek Anlam',
    options: ['Gerçek Anlam', 'Mecaz Anlam'],
    explanation: 'Bardağın parçalara ayrılması sözcüğün ilk (gerçek) anlamıdır.',
  },
  {
    id: 'sd-3',
    category: 'gercek_mecaz',
    sentence: 'Yeni öğretmenimiz sınıfımıza çok sıcak davrandı.',
    highlightWord: 'sıcak',
    answer: 'Mecaz Anlam',
    options: ['Gerçek Anlam', 'Mecaz Anlam'],
    explanation: '"Sıcak" burada ısı değil, samimi ve içten davranış anlamındadır.',
  },
  {
    id: 'sd-4',
    category: 'gercek_mecaz',
    sentence: 'Fırından yeni çıkan ekmeğin sıcak kokusu sokağı sardı.',
    highlightWord: 'sıcak',
    answer: 'Gerçek Anlam',
    options: ['Gerçek Anlam', 'Mecaz Anlam'],
    explanation: 'Yüksek ısıya sahip olma durumu gerçek anlamdır.',
  },
  {
    id: 'sd-5',
    category: 'gercek_mecaz',
    sentence: 'Babam işten gelince çok ağır bir çanta taşıyordu.',
    highlightWord: 'ağır',
    answer: 'Gerçek Anlam',
    options: ['Gerçek Anlam', 'Mecaz Anlam'],
    explanation: 'Kütlesi fazla olmak gerçek anlamdır.',
  },
  {
    id: 'sd-6',
    category: 'gercek_mecaz',
    sentence: 'Yıllardır bu büyük sorumluluğun ağır yükünü omuzlarında taşıyor.',
    highlightWord: 'ağır',
    answer: 'Mecaz Anlam',
    options: ['Gerçek Anlam', 'Mecaz Anlam'],
    explanation: 'Sorumluluğun zorluğu anlamında mecaz kullanılmıştır.',
  },

  // Öznel / Nesnel
  {
    id: 'sd-7',
    category: 'oznel_nesnel',
    sentence: 'Ankara, Türkiye Cumhuriyeti’nin başkentidir.',
    answer: 'Nesnel Yargı',
    options: ['Öznel Yargı', 'Nesnel Yargı'],
    explanation: 'Herkes tarafından doğrulanabilen, kanıtlanabilir bir bilgidir.',
  },
  {
    id: 'sd-8',
    category: 'oznel_nesnel',
    sentence: 'Yaz tatilinde okuduğum en eğlenceli kitap buydu.',
    answer: 'Öznel Yargı',
    options: ['Öznel Yargı', 'Nesnel Yargı'],
    explanation: '"En eğlenceli" kişisel bir beğeni ve görüş bildirir.',
  },
  {
    id: 'sd-9',
    category: 'oznel_nesnel',
    sentence: 'Cumhuriyet 29 Ekim 1923 tarihinde ilan edilmiştir.',
    answer: 'Nesnel Yargı',
    options: ['Öznel Yargı', 'Nesnel Yargı'],
    explanation: 'Tarihî ve kanıtlanabilir kesin bir olgudur.',
  },
  {
    id: 'sd-10',
    category: 'oznel_nesnel',
    sentence: 'Sonbaharda dökülen sarı yapraklar insanın içine hüzün verir.',
    answer: 'Öznel Yargı',
    options: ['Öznel Yargı', 'Nesnel Yargı'],
    explanation: 'Yaprakların hüzün verip vermemesi kişiden kişiye değişir.',
  },
  {
    id: 'sd-11',
    category: 'oznel_nesnel',
    sentence: 'Türk alfabesinde 8 ünlü, 21 ünsüz olmak üzere 29 harf vardır.',
    answer: 'Nesnel Yargı',
    options: ['Öznel Yargı', 'Nesnel Yargı'],
    explanation: 'Sayılabilen ve kesin olarak kanıtlanan bir bilgidir.',
  },
  {
    id: 'sd-12',
    category: 'oznel_nesnel',
    sentence: 'Mavi renk diğer bütün renklerden daha dinlendiricidir.',
    answer: 'Öznel Yargı',
    options: ['Öznel Yargı', 'Nesnel Yargı'],
    explanation: 'Kişisel tercih ve beğeniye dayalı bir yorumdur.',
  },

  // Neden-Sonuç / Amaç-Sonuç
  {
    id: 'sd-13',
    category: 'neden_amac',
    sentence: 'Hava çok soğuduğu için kalın paltosunu giydi.',
    answer: 'Neden-Sonuç',
    options: ['Neden-Sonuç', 'Amaç-Sonuç'],
    explanation: 'Havanın soğuması gerçekleşmiş bir nedendir.',
  },
  {
    id: 'sd-14',
    category: 'neden_amac',
    sentence: 'İngilizcesini geliştirmek amacıyla her gün kitap okuyor.',
    answer: 'Amaç-Sonuç',
    options: ['Neden-Sonuç', 'Amaç-Sonuç'],
    explanation: 'İngilizceyi geliştirmek henüz ulaşılmak istenen bir hedeftir.',
  },
  {
    id: 'sd-15',
    category: 'neden_amac',
    sentence: 'Yol çalışması nedeniyle otobüs durağa geç geldi.',
    answer: 'Neden-Sonuç',
    options: ['Neden-Sonuç', 'Amaç-Sonuç'],
    explanation: 'Yol çalışmasının varlığı otobüsün gecikmesine sebep olmuştur.',
  },
  {
    id: 'sd-16',
    category: 'neden_amac',
    sentence: 'Doğayı korumak için bahçeye onlarca fidan diktik.',
    answer: 'Amaç-Sonuç',
    options: ['Neden-Sonuç', 'Amaç-Sonuç'],
    explanation: 'Fidan dikme eylemi "doğayı koruma" amacıyla yapılmıştır.',
  },
  {
    id: 'sd-17',
    category: 'neden_amac',
    sentence: 'Çok çalıştığı için yarışmada birinci oldu.',
    answer: 'Neden-Sonuç',
    options: ['Neden-Sonuç', 'Amaç-Sonuç'],
    explanation: 'Çok çalışma eylemi gerçekleştiği için neden-sonuç cümlesidir.',
  },
  {
    id: 'sd-18',
    category: 'neden_amac',
    sentence: 'Sağlıklı kalmak üzere her sabah yürüyüş yapıyor.',
    answer: 'Amaç-Sonuç',
    options: ['Neden-Sonuç', 'Amaç-Sonuç'],
    explanation: 'Sağlıklı kalmak hedeflenen bir amaçtır.',
  },
];

export interface SpellingChallenge {
  id: string;
  mode: 'yazim' | 'noktalama';
  prompt: string;
  tokens?: string[]; // for mode === 'yazim', clickable words
  wrongIndex?: number;
  correctedWord?: string;
  sentenceWithBlank?: string; // for mode === 'noktalama', contains ___
  punctuationOptions?: string[];
  correctPunctuation?: string;
  explanation: string;
}

export const SPELLING_CHALLENGES: SpellingChallenge[] = [
  {
    id: 'sp-1',
    mode: 'yazim',
    prompt: 'Yazımı yanlış olan sözcüğü bulunuz:',
    tokens: ['Atatürk', '19', 'mayıs', '1919’da', 'Samsun’a', 'çıktı.'],
    wrongIndex: 2,
    correctedWord: 'Mayıs',
    explanation: 'Belirli bir tarih bildiren gün ve ay adları büyük harfle başlar (19 Mayıs).',
  },
  {
    id: 'sp-2',
    mode: 'noktalama',
    prompt: 'Boşluğa gelmesi gereken doğru noktalama işaretini seçiniz:',
    sentenceWithBlank: 'Pazardan çilek ___ kiraz ve şeftali aldık.',
    punctuationOptions: [',', '.', '?', '!'],
    correctPunctuation: ',',
    explanation: 'Eş görevli sözcükleri (meyveleri) ayırmak için virgül (,) kullanılır.',
  },
  {
    id: 'sp-3',
    mode: 'yazim',
    prompt: 'Yazımı yanlış olan sözcüğü bulunuz:',
    tokens: ['Yarın', 'bende', 'sizinle', 'kütüphaneye', 'gelmek', 'istiyorum.'],
    wrongIndex: 1,
    correctedWord: 'ben de',
    explanation: 'Bağlaç olan "de" cümleden çıkarıldığında anlam bozulmaz ve her zaman ayrı yazılır.',
  },
  {
    id: 'sp-4',
    mode: 'noktalama',
    prompt: 'Boşluğa gelmesi gereken doğru noktalama işaretini seçiniz:',
    sentenceWithBlank: 'Ödevlerini zamanında bitirebildin mi ___',
    punctuationOptions: ['.', ',', '?', ':'],
    correctPunctuation: '?',
    explanation: 'Soru anlamı taşıyan cümlelerin sonuna soru işareti (?) konur.',
  },
  {
    id: 'sp-5',
    mode: 'yazim',
    prompt: 'Yazımı yanlış olan sözcüğü bulunuz:',
    tokens: ['Sınıfımızdaki', 'herkes', 'herşeyin', 'en', 'iyisini', 'hak ediyor.'],
    wrongIndex: 2,
    correctedWord: 'her şeyin',
    explanation: '"Şey" sözcüğü her zaman kendinden önceki sözcükten ayrı yazılır (her şey).',
  },
  {
    id: 'sp-6',
    mode: 'noktalama',
    prompt: 'Boşluğa gelmesi gereken doğru noktalama işaretini seçiniz:',
    sentenceWithBlank: 'Yaşasın, yarın okul gezisine gidiyoruz ___',
    punctuationOptions: ['.', '!', '?', ','],
    correctPunctuation: '!',
    explanation: 'Sevinç, heyecan ve coşku bildiren cümlelerin sonuna ünlem (!) konur.',
  },
  {
    id: 'sp-7',
    mode: 'yazim',
    prompt: 'Yazımı yanlış olan sözcüğü bulunuz:',
    tokens: ['Kardeşim', 'ankara’daki', 'müzeyi', 'ziyaret', 'etmek', 'istiyor.'],
    wrongIndex: 1,
    correctedWord: 'Ankara’daki',
    explanation: 'Şehir adları özel isimdir; büyük harfle başlar ve kesme işaretiyle ayrılır.',
  },
  {
    id: 'sp-8',
    mode: 'noktalama',
    prompt: 'Boşluğa gelmesi gereken doğru noktalama işaretini seçiniz:',
    sentenceWithBlank: 'Öğretmenimiz sınıfa seslendi ___ "Lütfen defterlerinizi açın."',
    punctuationOptions: ['.', ',', ':', '?'],
    correctPunctuation: ':',
    explanation: 'Kendisiyle ilgili açıklama veya alıntı verilecek cümlelerin sonuna iki nokta (:) konur.',
  },
  {
    id: 'sp-9',
    mode: 'yazim',
    prompt: 'Yazımı yanlış olan sözcüğü bulunuz:',
    tokens: ['Bu', 'akşam', 'saat', '20.00’da', 'toplantı', 'başlayacak.'],
    wrongIndex: 3,
    correctedWord: '20.00’de',
    explanation: 'Saat 20.00 sıfırlar okunmadan "yirmide" şeklinde okunduğu için ek "-de" olarak gelir.',
  },
  {
    id: 'sp-10',
    mode: 'yazim',
    prompt: 'Yazımı yanlış olan sözcüğü bulunuz:',
    tokens: ['Annem', 'evdeki', 'çiçekleri', 'yalnız', 'bırakmadı', 'ama', 'herkez', 'şaşırdı.'],
    wrongIndex: 6,
    correctedWord: 'herkes',
    explanation: 'Bu sözcüğün doğru yazımı "z" ile değil, "s" ile "herkes" şeklindedir.',
  },
];
