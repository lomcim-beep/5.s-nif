export type SkillDomain = 'Dinleme / İzleme' | 'Konuşma' | 'Okuma' | 'Yazma';

export interface Kazanim {
  code: string;
  domain: SkillDomain;
  text: string;
  teacherTip: string;
}

export interface TopicSlide {
  id: string;
  title: string;
  subtitle: string;
  definition: string;
  rule: string;
  examples: {
    sentence: string;
    highlight: string;
    note: string;
  }[];
  classQuestion: string;
  classAnswer: string;
}

export interface ReadingPassage {
  title: string;
  author: string;
  type: string;
  readingTime: string;
  paragraphs: string[];
  questions: {
    question: string;
    answer: string;
  }[];
}

export interface CurriculumTheme {
  id: string;
  order: string;
  title: string;
  period: string;
  hours: number;
  summary: string;
  keyConcepts: string[];
  kazanimlar: Kazanim[];
  slides: TopicSlide[];
  sampleText: ReadingPassage;
}

export const TURKCE_5_CURRICULUM: CurriculumTheme[] = [
  {
    id: 'tema-1',
    order: '01',
    title: 'Birey ve Toplum',
    period: 'Eylül – Ekim · 4 Hafta',
    hours: 24,
    summary:
      'İletişim, empati ve toplum yaşamı bağlamında sözcüğün gerçek, mecaz ve terim anlamlarını kavrama; eş ve zıt anlamlı sözcüklerle kelime hazinesini geliştirme.',
    keyConcepts: [
      'Gerçek, Mecaz ve Terim Anlam',
      'Eş Anlamlı (Anlamdaş) Sözcükler',
      'Zıt (Karşıt) Anlamlı Sözcükler',
      'Sözlük Kullanımı ve Bağlamdan Anlam Çıkarma',
    ],
    kazanimlar: [
      {
        code: 'T.5.3.5',
        domain: 'Okuma',
        text: 'Bağlamdan yararlanarak bilmediği kelime ve kelime gruplarının anlamını tahmin eder.',
        teacherTip: 'Metindeki yabancı sözcüğü tahtaya yazıp cümlenin öncesini ve sonrasını birlikte okutun.',
      },
      {
        code: 'T.5.3.6',
        domain: 'Okuma',
        text: 'Kelimelerin gerçek, mecaz ve terim anlamlarını ayırt eder.',
        teacherTip: 'Aynı sözcüğü ("açık", "kırmak", "soğuk") hem gerçek hem mecaz cümlede kullandırım.',
      },
      {
        code: 'T.5.3.7',
        domain: 'Okuma',
        text: 'Kelimelerin eş ve zıt anlamlılarını belirler ve cümlede kullanır.',
        teacherTip: 'Olumsuzluk eki (-ma/-me) alan sözcüklerin zıt anlamlı olmadığını özellikle vurgulayın.',
      },
      {
        code: 'T.5.1.3',
        domain: 'Dinleme / İzleme',
        text: 'Dinlediklerinin/izlediklerinin konusunu ve ana fikrini belirler.',
        teacherTip: 'Dinleme metnini iki kez oynatın; ilkinde not almadan, ikincisinde anahtar sözcükleri yazarak dinletin.',
      },
      {
        code: 'T.5.4.2',
        domain: 'Yazma',
        text: 'Bilgilendirici ve hikâye edici metinlerde giriş, gelişme ve sonuç bölümlerine dikkat ederek yazar.',
        teacherTip: 'Öğrencilerden arkadaşlık temalı kısa bir anı yazarken üç paragraflı plan kurmalarını isteyin.',
      },
    ],
    slides: [
      {
        id: 't1-s1',
        title: 'Sözcükte Anlam: Gerçek, Mecaz ve Terim',
        subtitle: 'Sözcükler cümledeki yerine göre yeni anlamlar kazanır.',
        definition:
          'Gerçek anlam sözcüğün akla gelen ilk temel anlamıdır. Mecaz anlam sözcüğün gerçek anlamından tamamen uzaklaşarak kazandığı yeni anlamdır. Terim anlam ise bilim, sanat veya spor alanına özgü anlamdır.',
        rule: 'Aynı sözcüğü önce sözlükteki ilk anlamıyla, sonra duygusal veya benzetmeli bir cümle içinde test edin.',
        examples: [
          {
            sentence: 'Kışın ellerimiz soğuk sudan hemen üşür.',
            highlight: 'soğuk',
            note: 'Gerçek anlam: Isısı düşük olan.',
          },
          {
            sentence: 'Yeni komşumuz bize oldukça soğuk davrandı.',
            highlight: 'soğuk',
            note: 'Mecaz anlam: İlgisiz, samimiyetsiz.',
          },
          {
            sentence: 'Öğretmenimiz tahtaya geniş bir açı çizdi.',
            highlight: 'açı',
            note: 'Terim anlam: Geometri alanına özgü kavram.',
          },
        ],
        classQuestion: '"Tatlı" sözcüğünü bir cümlede gerçek, bir cümlede mecaz anlamda kullanabilir misiniz?',
        classAnswer: 'Gerçek: Bu elma çok tatlıymış. · Mecaz: Teyzem çok tatlı dilli bir insandır.',
      },
      {
        id: 't1-s2',
        title: 'Eş Anlamlı ve Zıt Anlamlı Sözcükler',
        subtitle: 'Anlatımı zenginleştiren anlam ilişkileri',
        definition:
          'Yazılışları farklı ancak anlamları aynı olan sözcüklere eş anlamlı (anlamdaş); anlamca birbirinin tamamen karşıtı olan sözcüklere zıt (karşıt) anlamlı sözcükler denir.',
        rule: 'Dikkat: Bir sözcüğün olumsuzu ("gelmek – gelmemek") onun zıt anlamlısı değildir; zıttı "gitmek"tir.',
        examples: [
          {
            sentence: 'Öğretmenimiz sınıfımıza yeni bir misafir davet etti.',
            highlight: 'misafir ↔ konuk',
            note: 'Eş anlamlı sözcükler cümlede birbirinin yerini tutar.',
          },
          {
            sentence: 'Sabahları erken uyanıp akşamları vaktinde uyurum.',
            highlight: 'erken ↔ geç',
            note: 'Zıt anlamlı sözcükler karşıt durumları ifade eder.',
          },
          {
            sentence: 'Bu sınavda tüm soruları doğru yanıtladım.',
            highlight: 'yanıt ↔ cevap',
            note: 'Eş anlamlı sözcüklerin birlikte kullanımı anlatım bozukluğu yapar.',
          },
        ],
        classQuestion: '"Almak" sözcüğünün zıt anlamlısı "almamak" mıdır, yoksa başka bir sözcük müdür?',
        classAnswer: '"Almamak" olumsuzudur. "Almak" sözcüğünün zıt anlamlısı "vermek"tir.',
      },
    ],
    sampleText: {
      title: 'Kütüphanedeki Sessiz Dostluk',
      author: 'Örnek Ders Metni',
      type: 'Hikâye Edici Metin',
      readingTime: '3 dakika okuma',
      paragraphs: [
        'Okulun ilk haftasıydı. Kerem, yeni sınıfına alışmakta biraz çekiniyordu. Teneffüslerde bahçedeki kalabalığın arasına karışmak yerine kütüphanenin pencere kenarına oturmayı seçmişti.',
        'Bir gün raftan uzanıp kalın, mavi kapaklı bir öykü kitabı aldı. Tam sayfalarını çevirecekti ki aynı kitabın diğer ucundan bir elin daha tuttuğunu fark etti. Bu, yan sınıftan Zeynep’ti.',
        'İkisi de şaşkınlıkla gülümsedi. Zeynep, "İstersen sırayla okuyalım, ben de senin gibi resimli öyküleri çok severim," dedi. O gün Kerem, kütüphanenin sadece kitaplarla değil, sıcak bir dostlukla da dolu olduğunu anladı.',
      ],
      questions: [
        {
          question: 'Metindeki "sıcak bir dostluk" ifadesinde "sıcak" sözcüğü hangi anlamda kullanılmıştır?',
          answer: 'Mecaz anlamda kullanılmıştır (samimi, içten anlamında).',
        },
        {
          question: 'Kerem’in teneffüslerde kütüphaneyi seçme nedeni nedir?',
          answer: 'Yeni sınıfına alışmakta çekinmesi ve kalabalığa karışmak istememesidir.',
        },
        {
          question: 'Metindeki "kalabalık" sözcüğünün zıt anlamlısı nedir?',
          answer: 'Tenha (veya seyrek).',
        },
      ],
    },
  },
  {
    id: 'tema-2',
    order: '02',
    title: 'Millî Kültürümüz',
    period: 'Ekim – Kasım · 4 Hafta',
    hours: 24,
    summary:
      'Geleneklerimiz, halk hikâyeleri ve kültürel mirasımız eşliğinde kök ve ek yapısını çözme; deyimler, atasözleri ve söz sanatlarını tanıma.',
    keyConcepts: [
      'Kök, Yapım Eki ve Çekim Eki',
      'Atasözleri ve Deyimler Arasındaki Fark',
      'Söz Sanatları: Benzetme ve Kişileştirme',
      'Kültürel Değerleri Yansıtan Metinler',
    ],
    kazanimlar: [
      {
        code: 'T.5.3.10',
        domain: 'Okuma',
        text: 'Kökleri ve ekleri ayırt eder; yapım ve çekim eklerinin işlevlerini kavrar.',
        teacherTip: 'Ek geldiğinde sözcüğün anlamı değişiyorsa yapım eki, sadece görev/çoğul/hâl bildiriyorsa çekim ekidir.',
      },
      {
        code: 'T.5.3.8',
        domain: 'Okuma',
        text: 'Deyim ve atasözlerinin metne katkısını belirler.',
        teacherTip: 'Atasözlerinin öğüt ve genel kural verdiğini, deyimlerin ise anlık bir durumu süslediğini karşılaştırın.',
      },
      {
        code: 'T.5.3.9',
        domain: 'Okuma',
        text: 'Metindeki söz sanatlarını (benzetme, kişileştirme) tespit eder.',
        teacherTip: '"Gibi" edatını benzetmede, insana ait özelliklerin doğaya verilmesini kişileştirmede aratın.',
      },
      {
        code: 'T.5.2.3',
        domain: 'Konuşma',
        text: 'Hazırlıklı konuşmalar yapar; konuşmasında kültürel değerlerden örnekler verir.',
        teacherTip: 'Öğrencilere aile büyüklerinden öğrendikleri bir atasözünü 1 dakikalık konuşmayla anlatma görevi verin.',
      },
    ],
    slides: [
      {
        id: 't2-s1',
        title: 'Kök ve Ekler: Yapım ve Çekim Ekleri',
        subtitle: 'Türkçenin sondan eklemeli kelime mimarisi',
        definition:
          'Bir sözcüğün parçalanamayan en küçük anlamlı parçasına kök denir. Köke gelerek yeni anlamlı sözcük türeten eklere yapım eki; sözcüğün anlamını değiştirmeyip cümledeki görevini belirleyen eklere çekim eki denir.',
        rule: 'Yapım eki yeni bir kavram oluşturur (göz → gözlük). Çekim eki sadece sayı, sahiplik veya yer bildirir (ev → evler, evde).',
        examples: [
          {
            sentence: 'Dedem çarşıdan yeni bir gözlük aldı.',
            highlight: 'göz + lük',
            note: 'Yapım eki (-lük): Organ adından araç adı türetmiştir.',
          },
          {
            sentence: 'Bayramda misafirlerimiz kapıda karşılandı.',
            highlight: 'kapı + da',
            note: 'Çekim eki (-da): Anlam değişmemiş, bulunma yeri bildirmiştir.',
          },
          {
            sentence: 'Simitçi sabah erkenden sokağımıza geldi.',
            highlight: 'simit + çi',
            note: 'Yapım eki (-çi): Yiyecekten meslek adı türetmiştir.',
          },
        ],
        classQuestion: '"Kitaplık" ve "Kitaplar" sözcüklerinden hangisi yeni bir anlam kazanmıştır?',
        classAnswer: '"Kitaplık" (-lık yapım eki ile kitap konulan dolap olmuştur). "Kitaplar" ise sadece çoğul çekim eki almıştır.',
      },
      {
        id: 't2-s2',
        title: 'Benzetme ve Kişileştirme Sanatları',
        subtitle: 'Anlatımı güçlendiren edebî dokunuşlar',
        definition:
          'Aralarında ilgi bulunan iki varlıktan zayıf olanın güçlü olana benzetilmesine benzetme; insan dışındaki varlıklara insana özgü özelliklerin verilmesine kişileştirme denir.',
        rule: 'Benzetmede genellikle "gibi, kadar, sanki" sözcükleri ipucu verir. Kişileştirmede ise doğadaki varlıklar düşünür, üzülür veya konuşur.',
        examples: [
          {
            sentence: 'Kar taneleri pamuk gibi sessizce yere iniyordu.',
            highlight: 'pamuk gibi',
            note: 'Benzetme: Kar taneleri yumuşaklık ve beyazlık yönünden pamuğa benzetilmiş.',
          },
          {
            sentence: 'Yaşlı çınar ağacı rüzgârla fısıldaşıyordu.',
            highlight: 'fısıldaşıyordu',
            note: 'Kişileştirme: İnsana özgü fısıldaşma eylemi ağaca verilmiş.',
          },
          {
            sentence: 'Güneş bu sabah bize neşeyle gülümsedi.',
            highlight: 'neşeyle gülümsedi',
            note: 'Kişileştirme: Güneşe insani bir duygu ve davranış yüklenmiş.',
          },
        ],
        classQuestion: '"Aslan gibi güçlü askerlerimiz vatanı korudu." cümlesinde hangi söz sanatı vardır?',
        classAnswer: 'Benzetme sanatı vardır (askerler güç yönünden aslana benzetilmiştir).',
      },
    ],
    sampleText: {
      title: 'Bakır İşlemeciliği ve Sabır',
      author: 'Örnek Kültür Metni',
      type: 'Bilgilendirici Metin',
      readingTime: '3 dakika okuma',
      paragraphs: [
        'Anadolu’nun eski çarşılarında yürürken kulağınıza çekiç sesleri gelirse bir bakırcı dükkânına yaklaşmışsınız demektir. Yüzlerce yıllık bu el sanatı, ustanın sabrıyla şekillenir.',
        'Bakır ustası, ham bakırı ateşle yumuşatır ve üzerine ince motifler işler. Her vuruş, sabırla örülen bir nakış gibidir. Bu yüzden halk arasında "Emek olmadan yemek olmaz" sözü sıkça hatırlatılır.',
        'Bugün Gaziantep, Kahramanmaraş ve Trabzon gibi şehirlerimizde yaşayan bakırcılık, geçmişimizle bugünü birbirine bağlayan canlı bir kültür köprüsüdür.',
      ],
      questions: [
        {
          question: 'Metinde geçen "Emek olmadan yemek olmaz" sözü deyim midir atasözü müdür?',
          answer: 'Atasözüdür; çünkü genel bir yargı ve öğüt vermektedir.',
        },
        {
          question: 'Metindeki "bakırcı" sözcüğünün kökü ve aldığı ek türü nedir?',
          answer: 'Kökü "bakır", aldığı "-cı" eki ise meslek adı türeten yapım ekidir.',
        },
        {
          question: '"Her vuruş, sabırla örülen bir nakış gibidir." cümlesinde hangi söz sanatı vardır?',
          answer: 'Benzetme sanatı vardır.',
        },
      ],
    },
  },
  {
    id: 'tema-3',
    order: '03',
    title: 'Doğa ve Evren',
    period: 'Kasım – Aralık · 4 Hafta',
    hours: 24,
    summary:
      'Çevre bilinci ve doğa olayları üzerinden cümlede anlam ilişkilerini (neden-sonuç, amaç-sonuç, koşul-sonuç) ve öznel-nesnel yargıları ayırt etme.',
    keyConcepts: [
      'Neden-Sonuç (Sebep-Sonuç) Cümleleri',
      'Amaç-Sonuç ve Koşul-Sonuç Cümleleri',
      'Öznel ve Nesnel Yargılı Cümleler',
      'Bilgilendirici Metinlerde Karşılaştırma',
    ],
    kazanimlar: [
      {
        code: 'T.5.3.14',
        domain: 'Okuma',
        text: 'Metindeki neden-sonuç, amaç-sonuç ve koşul-sonuç ilişkilerini belirler.',
        teacherTip: 'Öğrencilere "Neden?" ve "Hangi amaçla?" sorularını ayrı ayrı sordurarak ikisi arasındaki farkı somutlaştırın.',
      },
      {
        code: 'T.5.3.15',
        domain: 'Okuma',
        text: 'Metindeki öznel ve nesnel yargıları ayırt eder.',
        teacherTip: '"Kanıtlanabilir mi, yoksa kişiden kişiye değişir mi?" tek sorusuyla sınıfça hızlı karar alıştırması yapın.',
      },
      {
        code: 'T.5.3.20',
        domain: 'Okuma',
        text: 'Metinle ilgili soruları cevaplar ve görsellerden hareketle çıkarımlarda bulunur.',
        teacherTip: 'Doğa fotoğrafları üzerinden öğrencilere önce tahminde bulunma, sonra metni okuma fırsatı verin.',
      },
      {
        code: 'T.5.4.6',
        domain: 'Yazma',
        text: 'Yazılarında sebep-sonuç ve amaç-sonuç ifadelerini uygun bağlaçlarla kullanır.',
        teacherTip: '"Çünkü, bu yüzden, için, amacıyla" ifadelerini cümle kartlarında birleştirin.',
      },
    ],
    slides: [
      {
        id: 't3-s1',
        title: 'Neden-Sonuç, Amaç-Sonuç ve Koşul-Sonuç',
        subtitle: 'Cümleler arasındaki mantıksal bağlar',
        definition:
          'Neden-sonuç cümlelerinde eylem gerçekleşmiş bir sebebe bağlıdır. Amaç-sonuç cümlelerinde henüz gerçekleşmemiş bir hedef vardır. Koşul-sonuç cümlelerinde ise bir durumun gerçekleşmesi başka bir şarta bağlıdır.',
        rule: '"-dığı için" genellikle neden-sonuç, "-mek için / amacıyla" ise amaç-sonuç bildirir. "-sa/-se" eki koşul işaretidir.',
        examples: [
          {
            sentence: 'Şiddetli yağmur yağdığı için pikniği erteledik.',
            highlight: 'yağmur yağdığı için',
            note: 'Neden-Sonuç: Yağmur olayı gerçekleşmiştir (neden).',
          },
          {
            sentence: 'Doğayı korumak amacıyla okul bahçesine fidan diktik.',
            highlight: 'korumak amacıyla',
            note: 'Amaç-Sonuç: Hedeflenen bir amaç vardır.',
          },
          {
            sentence: 'Suyu tasarruflu kullanırsak gelecekte susuzluk çekmeyiz.',
            highlight: 'kullanırsak',
            note: 'Koşul-Sonuç: Sonuç, tasarruf şartına bağlıdır.',
          },
        ],
        classQuestion: '"Sınavdan yüksek not almak için düzenli çalışıyor." cümlesi neden-sonuç mu, amaç-sonuç mudur?',
        classAnswer: 'Amaç-sonuçtur; çünkü henüz yüksek not alınıp alınmadığı belli değil, bu bir hedeftir.',
      },
      {
        id: 't3-s2',
        title: 'Öznel ve Nesnel Yargılar',
        subtitle: 'Kişisel görüş mü, kanıtlanabilir bilgi mi?',
        definition:
          'Doğruluğu ya da yanlışlığı kişiden kişiye değişmeyen, herkesçe kanıtlanabilen yargılara nesnel; kişisel beğeni, duygu ve yorum içeren yargılara öznel yargı denir.',
        rule: 'Cümlede "güzel, harika, sıkıcı, bence, en iyi" gibi değerlendirme sözcükleri varsa yargı özneldir.',
        examples: [
          {
            sentence: 'Türkiye’nin en yüksek dağı Ağrı Dağı’dır.',
            highlight: '5.137 metre · Kanıtlanabilir',
            note: 'Nesnel yargı: Ölçülebilir ve doğrulanabilir bilgi.',
          },
          {
            sentence: 'İlkbahar, yılın en huzurlu ve büyüleyici mevsimidir.',
            highlight: 'en huzurlu ve büyüleyici',
            note: 'Öznel yargı: Kişisel beğeni içerir.',
          },
          {
            sentence: 'Dünya, Güneş etrafındaki dönüşünü yaklaşık 365 günde tamamlar.',
            highlight: 'Bilimsel gerçek',
            note: 'Nesnel yargı: Deney ve gözlemle kanıtlanmıştır.',
          },
        ],
        classQuestion: '"Yazarın son kitabı 180 sayfadan oluşuyor." cümlesi öznel midir, nesnel midir?',
        classAnswer: 'Nesneldir; sayfa sayısı sayılarak herkes tarafından aynı şekilde doğrulanabilir.',
      },
    ],
    sampleText: {
      title: 'Göçmen Kuşların Uzun Yolculuğu',
      author: 'Örnek Doğa Metni',
      type: 'Bilgilendirici Metin',
      readingTime: '3 dakika okuma',
      paragraphs: [
        'Sonbahar rüzgârları serinlemeye başladığında gökyüzünde V biçiminde süzülen kuş sürüleri görürüz. Kış aylarında yiyecek bulmak zorlaştığı için leylekler ve kırlangıçlar daha sıcak bölgelere göç eder.',
        'Kuşlar binlerce kilometrelik bu yolculukta yönlerini Güneş’in konumuna, yıldızlara ve Dünya’nın manyetik alanına göre bulurlar. V şeklinde uçmaları ise enerji tasarrufu yapmalarını sağlar.',
        'Bilim insanları göç yollarını korumak amacıyla sulak alanların temiz tutulması gerektiğini vurgular. Doğanın dengesi korunursa bu muhteşem gökyüzü şöleni her yıl yeniden yaşanacaktır.',
      ],
      questions: [
        {
          question: 'İlk paragrafta geçen neden-sonuç cümlesini bulunuz.',
          answer: '"Kış aylarında yiyecek bulmak zorlaştığı için leylekler ve kırlangıçlar daha sıcak bölgelere göç eder."',
        },
        {
          question: 'Son paragraftaki amaç-sonuç ifadesi hangisidir?',
          answer: '"...göç yollarını korumak amacıyla sulak alanların temiz tutulması..."',
        },
        {
          question: 'Son cümlede geçen "muhteşem" sözcüğü cümleye öznellik mi nesnellik mi katar?',
          answer: 'Öznellik katar; çünkü "muhteşem" kişisel bir beğeniyi ifade eder.',
        },
      ],
    },
  },
  {
    id: 'tema-4',
    order: '04',
    title: 'Millî Mücadele ve Atatürk',
    period: 'Aralık – Ocak · 4 Hafta',
    hours: 24,
    summary:
      'Kurtuluş Savaşı ve Atatürk’ün yaşamından metinlerle parçada ana fikir, konu ve başlık bulma; büyük harflerin ve sayıların yazım kurallarını uygulama.',
    keyConcepts: [
      'Parçada Konu, Ana Fikir ve Başlık',
      'Yardımcı Düşünceleri Belirleme',
      'Büyük Harflerin Yazımı (Özel Adlar, Tarihler)',
      'Sayıların ve "de/da" Bağlacının Yazımı',
    ],
    kazanimlar: [
      {
        code: 'T.5.3.18',
        domain: 'Okuma',
        text: 'Okuduğu metnin konusunu, ana fikrini ve ana duygusunu belirler.',
        teacherTip: 'Konuyu "Metinde ne anlatılıyor?", ana fikri "Yazar bize ne mesaj vermek istiyor?" sorularıyla ayırt ettirin.',
      },
      {
        code: 'T.5.3.19',
        domain: 'Okuma',
        text: 'Metnin içeriğine uygun başlık belirler.',
        teacherTip: 'Başlığın metnin tamamını kapsaması ve merak uyandırması gerektiğini örneklerle gösterin.',
      },
      {
        code: 'T.5.4.14',
        domain: 'Yazma',
        text: 'Büyük harfleri ve sayıları yazım kurallarına uygun kullanır.',
        teacherTip: 'Belirli bir tarih bildiren gün ve ay adlarının ("19 Mayıs 1919") büyük yazıldığını hatırlatın.',
      },
      {
        code: 'T.5.4.15',
        domain: 'Yazma',
        text: 'Yazdıklarını dil bilgisi ve yazım kuralları bakımından düzenler.',
        teacherTip: 'Öğrencilerin kendi paragraflarını eşleriyle değiştirip yazım kontrolü yapmalarını sağlayın.',
      },
    ],
    slides: [
      {
        id: 't4-s1',
        title: 'Parçada Konu, Ana Fikir ve Başlık',
        subtitle: 'Metnin omurgasını oluşturan üç temel unsur',
        definition:
          'Konu, metinde üzerinde durulan olay ya da durumdur. Ana fikir, yazarın okuyucuya vermek istediği temel ders veya mesajdır. Başlık ise konuyu ve ana fikri en öz şekilde yansıtan etikettir.',
        rule: 'Konu tek veya birkaç sözcüklük bir kavramdır ("Atatürk’ün kitap sevgisi"). Ana fikir ise tam bir yargı cümlesidir ("Okumak insanın ufkunu açar").',
        examples: [
          {
            sentence: 'Atatürk, cephede bile yanında kitap taşır, fırsat buldukça tarih ve edebiyat okurdu.',
            highlight: 'Konu: Atatürk’ün okuma tutkusu',
            note: 'Metnin ne hakkında olduğunu anlatır.',
          },
          {
            sentence: 'Zor şartlar altında bile öğrenmekten vazgeçmeyen insanlar büyük işler başarır.',
            highlight: 'Ana Fikir: Tam cümle',
            note: 'Metinden çıkaracağımız asıl mesajdır.',
          },
          {
            sentence: 'Kitaplarla Aydınlanan Lider',
            highlight: 'Başlık',
            note: 'Kısa, kapsayıcı ve metinle uyumludur.',
          },
        ],
        classQuestion: 'Bir metnin ana fikri bir kelime olabilir mi, yoksa cümle olmak zorunda mıdır?',
        classAnswer: 'Ana fikir bir mesaj bildirdiği için yargı içeren tam bir cümle olmalıdır.',
      },
      {
        id: 't4-s2',
        title: 'Büyük Harflerin ve Tarihlerin Yazımı',
        subtitle: 'Millî tarih ve özel ad yazımında dikkat edilecekler',
        definition:
          'Kişi adları, yer adları, kurum adları, bayram adları ve belirli bir gün-yıl bildiren tarihlerdeki ay-gün adları büyük harfle başlar.',
        rule: 'Sayılardan sonra gelen ekler kesme işaretiyle ayrılır ve ünsüz uyumuna uyar ("1923’te", "1919’da").',
        examples: [
          {
            sentence: 'Mustafa Kemal Atatürk, 19 Mayıs 1919’da Samsun’a çıktı.',
            highlight: '19 Mayıs 1919’da',
            note: 'Belirli bir tarih olduğu için Mayıs büyük yazılır; ek kesmeyle ayrılır.',
          },
          {
            sentence: 'Türkiye Büyük Millet Meclisi 23 Nisan 1920’de açıldı.',
            highlight: 'Kurum ve Tarih',
            note: 'Kurum adlarının tüm kelimeleri büyük harfle başlar.',
          },
          {
            sentence: 'Cumhuriyet Bayramı her yıl ekim ayında coşkuyla kutlanır.',
            highlight: 'ekim ayında',
            note: 'Yanında rakam yoksa ay adı küçük harfle yazılır.',
          },
        ],
        classQuestion: '"Okullar haziran ayında tatile girer." cümlesinde "haziran" neden küçük harfle yazılmıştır?',
        classAnswer: 'Belirli bir gün sayısıyla birlikte kullanılmadığı için küçük harfle yazılmıştır.',
      },
    ],
    sampleText: {
      title: 'Samsun’a Doğru İlk Adım',
      author: 'Örnek Tarih Metni',
      type: 'Bilgilendirici Metin',
      readingTime: '3 dakika okuma',
      paragraphs: [
        '1919 yılının baharında Anadolu zorlu günlerden geçiyordu. Ancak Mustafa Kemal Paşa, milletin azmine ve bağımsızlık inancına yürekten güveniyordu.',
        '16 Mayıs 1919’da Bandırma Vapuru ile İstanbul’dan yola çıktı. Karadeniz’in hırçın dalgalarını aşarak 19 Mayıs 1919 sabahı Samsun’a ulaştı. Bu yolculuk, bir milletin yeniden doğuşunun başlangıcıydı.',
        'Atatürk her fırsatta "Birlik ve beraberlik içinde hareket edildiğinde aşılmayacak engel yoktur" düşüncesini halka anlattı. Samsun’da yakılan umut ışığı kısa sürede tüm yurda yayıldı.',
      ],
      questions: [
        {
          question: 'Bu metnin konusu nedir?',
          answer: 'Atatürk’ün 19 Mayıs 1919’da Samsun’a çıkarak Millî Mücadele’yi başlatmasıdır.',
        },
        {
          question: 'Metnin ana fikri nedir?',
          answer: 'Bir millet birlik, beraberlik ve inançla en zor engelleri bile aşabilir.',
        },
        {
          question: 'Metinde büyük harfle yazılan tarih ifadelerine bir örnek veriniz.',
          answer: '16 Mayıs 1919’da ve 19 Mayıs 1919.',
        },
      ],
    },
  },
  {
    id: 'tema-5',
    order: '05',
    title: 'Erdemler',
    period: 'Şubat – Mart · 4 Hafta',
    hours: 24,
    summary:
      'Yardımlaşma, dürüstlük ve saygı değerleri ışığında noktalama işaretlerinin doğru kullanımını ve metin özetleme becerisini pekiştirme.',
    keyConcepts: [
      'Nokta, Virgül, Soru ve Ünlem İşareti',
      'İki Nokta, Tırnak İşareti ve Kesme İşareti',
      'Metin Özetleme Teknikleri',
      'Fabl ve Öğretici Hikâye Türleri',
    ],
    kazanimlar: [
      {
        code: 'T.5.4.16',
        domain: 'Yazma',
        text: 'Noktalama işaretlerini işlevlerine uygun olarak kullanır.',
        teacherTip: 'Virgülün eş görevli sözcükleri ayırma ve sıralı cümleleri bağlama görevlerini tahtada renklendirin.',
      },
      {
        code: 'T.5.3.22',
        domain: 'Okuma',
        text: 'Okuduğu metni kendi cümleleriyle özetler.',
        teacherTip: 'Özetlemede ayrıntıların atılıp yalnızca ana olayların kendi sözcükleriyle yazılması gerektiğini vurgulayın.',
      },
      {
        code: 'T.5.3.24',
        domain: 'Okuma',
        text: 'Metin türlerini (fabl, hikâye, bilgilendirici metin) ayırt eder.',
        teacherTip: 'Fabl türünün sonunda mutlaka bir ahlak dersi veya öğüt yer aldığını hatırlatın.',
      },
      {
        code: 'T.5.2.4',
        domain: 'Konuşma',
        text: 'Konuşmalarında nezaket ifadelerini uygun biçimde kullanır.',
        teacherTip: 'Sınıf içi rol canlandırmalarla teşekkür, özür ve rica cümlelerini uygulatın.',
      },
    ],
    slides: [
      {
        id: 't5-s1',
        title: 'Temel Noktalama İşaretleri',
        subtitle: 'Yazının anlamını netleştiren işaretler',
        definition:
          'Noktalama işaretleri; duygu ve düşünceleri daha açık ifade etmek, okumayı kolaylaştırmak ve anlam karışıklığını önlemek için kullanılır.',
        rule: 'Soru anlamı taşıyan cümlelerin sonuna soru işareti, heyecan veya seslenme bildiren cümlelerin sonuna ünlem işareti konur.',
        examples: [
          {
            sentence: 'Pazardan elma, armut, üzüm ve şeftali aldık.',
            highlight: 'Virgül (,)',
            note: 'Eş görevli sözcükleri birbirinden ayırır.',
          },
          {
            sentence: 'Eyvah, kitabımı okulda unutmuşum!',
            highlight: 'Ünlem (!)',
            note: 'Şaşkınlık ve telaş duygusunu belirtir.',
          },
          {
            sentence: 'Öğretmenimiz şöyle dedi: "Dürüstlük en büyük erdemdir."',
            highlight: 'İki Nokta (:) ve Tırnak (" ")',
            note: 'Başkasından yapılan alıntıyı göstermek için kullanılır.',
          },
        ],
        classQuestion: '"Annem pazardan domates _ biber ve salatalık aldı _" cümlesinde boşluklara sırasıyla hangi işaretler gelmelidir?',
        classAnswer: 'İlk boşluğa virgül (,), cümle sonuna ise nokta (.) gelmelidir.',
      },
    ],
    sampleText: {
      title: 'Karınca ile Güvercin',
      author: 'Klasik Fabl Uyarlaması',
      type: 'Fabl',
      readingTime: '2 dakika okuma',
      paragraphs: [
        'Sıcak bir yaz günü susayan bir karınca dere kenarına inmiş. Tam su içecekken ayağı kayıp akıntıya kapılmış. Dalın üzerinde oturan güvercin bunu görünce hemen bir yaprak koparıp suya bırakmış.',
        'Karınca yaprağın üzerine tırmanarak kıyıya çıkmış ve güvercine teşekkür etmiş. Aradan birkaç gün geçince bir avcının güvercine nişan aldığını görmüş.',
        'Karınca hiç düşünmeden avcının ayağını ısırmış. Avcı irkilince güvercin sesi duyup uçarak kurtulmuş. İyilik yapan, gün gelir mutlaka karşılığını görür.',
      ],
      questions: [
        {
          question: 'Bu metnin türü nedir ve neden o türe girer?',
          answer: 'Fabldır; kahramanları hayvanlardır ve sonunda bir ders vermektedir.',
        },
        {
          question: 'Bu metni tek bir cümleyle nasıl özetlersiniz?',
          answer: 'Güvercinin hayatını kurtardığı karınca, daha sonra güvercini avcıdan kurtararak iyiliğe iyilikle karşılık verir.',
        },
      ],
    },
  },
  {
    id: 'tema-6',
    order: '06',
    title: 'Bilim ve Teknoloji',
    period: 'Mart – Nisan · 4 Hafta',
    hours: 24,
    summary:
      'Buluşlar, uzay ve teknoloji temalı metinlerle Türkçedeki ses olaylarını (ünsüz yumuşaması, benzeşmesi, ünlü düşmesi) tanıma ve grafik okuma.',
    keyConcepts: [
      'Ünsüz Yumuşaması (p, ç, t, k → b, c, d, ğ)',
      'Ünsüz Benzeşmesi (Sertleşme)',
      'Ünlü Düşmesi (Hece Düşmesi)',
      'Grafik, Tablo ve Görsel Yorumlama',
    ],
    kazanimlar: [
      {
        code: 'T.5.4.13',
        domain: 'Yazma',
        text: 'Türkçedeki temel ses olaylarını (ünsüz yumuşaması, benzeşmesi, ünlü düşmesi) fark eder ve yazımında uygular.',
        teacherTip: '"Fıstıkçı Şahap" sert ünsüzlerini ve "p, ç, t, k" değişimlerini sözcük kartlarıyla eşleştirin.',
      },
      {
        code: 'T.5.3.28',
        domain: 'Okuma',
        text: 'Görsellerle, grafiklerle ve tablolarla ilgili soruları cevaplar.',
        teacherTip: 'Bir tablodan sadece "görünen veriyi" okuma ile "çıkarım yapma" arasındaki farkı gösterin.',
      },
      {
        code: 'T.5.3.12',
        domain: 'Okuma',
        text: 'Metinler arasında karşılaştırma yapar.',
        teacherTip: 'İki farklı buluş metninin ortak ve farklı yönlerini tahtada Venn şemasıyla kıyaslayın.',
      },
    ],
    slides: [
      {
        id: 't6-s1',
        title: 'Ünsüz Yumuşaması ve Ünsüz Benzeşmesi',
        subtitle: 'Sözcükler ek alırken seslerin uyumu',
        definition:
          'Sert ünsüzlerle (p, ç, t, k) biten sözcükler ünlüyle başlayan bir ek aldığında yumuşar (b, c, d, g/ğ). Sert ünsüzlerle (f, s, t, k, ç, ş, h, p) biten sözcüklere "c, d, g" ile başlayan ek gelirse sertleşerek "ç, t, k" olur.',
        rule: 'Yumuşama örneği: kitap + ı → kitabı. Benzeşme örneği: dolap + da → dolapta.',
        examples: [
          {
            sentence: 'Bilim insanı laboratuvardaki cihazın kapağını açtı.',
            highlight: 'kapak + ı → kapağı',
            note: 'Ünsüz Yumuşaması: Sonundaki "k" sesi "ğ"ye dönüşmüştür.',
          },
          {
            sentence: 'Öğrenciler robot yarışmasında birinci oldu.',
            highlight: 'yarış + ma + da (normal), mutfak + ta → mutfakta',
            note: 'Ünsüz Benzeşmesi: Sert ünsüzden sonra "da" eki "ta" olmuştur.',
          },
          {
            sentence: 'Bu buluşun sırrını anlamak için aklını kullandı.',
            highlight: 'akıl + ı → aklı',
            note: 'Ünlü Düşmesi: İkinci hecedeki "ı" ünlüsü düşmüştür.',
          },
        ],
        classQuestion: '"Ağaç + a" ve "Sokak + da" sözcükleri ek aldığında nasıl yazılır?',
        classAnswer: 'Ağaca (ünsüz yumuşaması: ç → c) ve Sokakta (ünsüz benzeşmesi: d → t).',
      },
    ],
    sampleText: {
      title: 'Gökyüzünün Haritasını Çizen Teleskop',
      author: 'Örnek Bilim Metni',
      type: 'Bilgilendirici Metin',
      readingTime: '3 dakika okuma',
      paragraphs: [
        'İnsanlık yüzyıllar boyunca gece gökyüzüne bakıp yıldızların sırrını merak etti. İlk mercekli teleskobun geliştirilmesiyle uzak gezegenler ve Ay’ın kraterleri daha yakından incelenebildi.',
        'Günümüzde uzaya gönderilen modern teleskoplar, atmosferin ötesinden çok net fotoğraflar çekmektedir. Bilim insanları bu görüntüleri inceleyerek yeni yıldız oluşumlarını gözlemler.',
        'Merak duygusu ve düzenli araştırma sayesinde gökyüzüne dair bilgimiz her gün biraz daha artmaktadır.',
      ],
      questions: [
        {
          question: 'Metindeki "yüz + yıl" veya "git + dik" gibi sözcüklerden yola çıkarak "görüntü" ya da "merakı" kelimesinde yumuşama var mıdır?',
          answer: '"Merak" sözcüğü ünlü aldığında yumuşamaz ("merakı" olarak kalır). Ancak "teleskobun" sözcüğünde p → b yumuşaması vardır.',
        },
        {
          question: 'Uzay teleskoplarının Dünya’daki teleskoplara göre avantajı nedir?',
          answer: 'Atmosferin ötesinde oldukları için çok daha net görüntüler çekebilmeleridir.',
        },
      ],
    },
  },
  {
    id: 'tema-7',
    order: '07',
    title: 'Sağlık ve Spor',
    period: 'Nisan – Mayıs · 4 Hafta',
    hours: 24,
    summary:
      'Sağlıklı yaşam ve takım ruhu ekseninde eş sesli (sesteş) sözcükleri, isim-sıfat temel ayrımını ve hikâye unsurlarını (olay, kişi, yer, zaman) çözümleme.',
    keyConcepts: [
      'Eş Sesli (Sesteş) Sözcükler',
      'Hikâye Unsurları (Olay, Kişi, Yer, Zaman)',
      'Sözcük Türlerine Giriş: İsim ve Sıfat',
      'Sağlık ve Spor Temalı Metinler',
    ],
    kazanimlar: [
      {
        code: 'T.5.3.7b',
        domain: 'Okuma',
        text: 'Eş sesli (sesteş) kelimelerin farklı anlamlarını ayırt eder.',
        teacherTip: '"Yüz, gül, çay, ben, kaz" gibi sözcükleri tahtaya yazıp öğrencilerden iki farklı anlamda cümle isteyin.',
      },
      {
        code: 'T.5.3.21',
        domain: 'Okuma',
        text: 'Hikâye edici metinlerdeki olay, kişi, yer ve zaman unsurlarını belirler.',
        teacherTip: 'Tahtaya 4 kutulu hikâye haritası çizerek okunan öykünün unsurlarını yerleştirin.',
      },
      {
        code: 'T.5.3.11',
        domain: 'Okuma',
        text: 'Varlıkları karşılayan sözcükleri (isim) ve onları niteleyen sözcükleri (sıfat) fark eder.',
        teacherTip: '"Kırmızı top", "hızlı koşucu" örnekleriyle ismin önüne gelip onu niteleyen sözcükleri gösterin.',
      },
    ],
    slides: [
      {
        id: 't7-s1',
        title: 'Eş Sesli (Sesteş) Sözcükler',
        subtitle: 'Yazılışı ve okunuşu aynı, anlamı tamamen farklı sözcükler',
        definition:
          'Yazılışları ve okunuşları aynı olduğu hâlde aralarında hiçbir anlam bağı bulunmayan sözcüklere eş sesli (sesteş) sözcükler denir.',
        rule: 'Bir sözcüğün gerçek anlamı ile mecaz anlamı eş sesli sayılmaz. Anlamlar tamamen farklı olmalıdır (örneğin "çay": içecek ve akarsu).',
        examples: [
          {
            sentence: 'Yaz tatilinde denizde her sabah yarım saat yüzdüm.',
            highlight: 'yüz- (eylem)',
            note: 'Suda ilerlemek anlamındadır.',
          },
          {
            sentence: 'Basketbol maçında takımımız tam yüz sayı attı.',
            highlight: 'yüz (sayı)',
            note: 'Sayı adı olarak kullanılmıştır; sesteşidir.',
          },
          {
            sentence: 'Bahçeden topladığımız gülleri vazoya yerleştirdik.',
            highlight: 'gül (çiçek) / gül- (eylem)',
            note: 'Çiçek adı ve gülmek eylemi sesteş sözcüklerdir.',
          },
        ],
        classQuestion: '"Bin" sözcüğünü iki farklı anlamıyla iki ayrı cümlede kullanır mısınız?',
        classAnswer: '1) Köprüden bin kişi geçti (sayı). · 2) Sabah erkenden okul servisine bindik (eylem).',
      },
      {
        id: 't7-s2',
        title: 'Hikâye Unsurları',
        subtitle: 'Her öyküyü ayakta tutan 4 temel yapı taşı',
        definition:
          'Bir hikâyede anlatılan durum Olay, olayın gerçekleştiği çevre Yer (Mekân), olayın yaşandığı süre Zaman ve olayı yaşayan varlıklar Kişiler (Şahıs Kadrosu) olarak adlandırılır.',
        rule: 'Metni okurken "Ne oldu?, Kim yaşadı?, Nerede geçti?, Ne zaman oldu?" sorularını sormak dört unsuru hemen ortaya çıkarır.',
        examples: [
          {
            sentence: 'Cumartesi sabahı okulun spor salonunda basketbol turnuvası başladı.',
            highlight: 'Zaman: Cumartesi sabahı · Yer: Spor salonu',
            note: 'Zaman ve mekân net olarak verilmiştir.',
          },
          {
            sentence: 'Takım kaptanı Emre, arkadaşlarına moral vererek oyunu çevirdi.',
            highlight: 'Kişi: Emre ve arkadaşları · Olay: Maçı çevirmeleri',
            note: 'Olay ve kişiler belirgindir.',
          },
        ],
        classQuestion: 'Bir hikâyede zaman ifadesi açıkça yazılmamışsa neye bakarak tahmin edebiliriz?',
        classAnswer: 'Kıyafetlere, hava durumuna, okulun açık olup olmamasına veya mevsim ipuçlarına bakabiliriz.',
      },
    ],
    sampleText: {
      title: 'Son Saniye Pası',
      author: 'Örnek Spor Hikâyesi',
      type: 'Hikâye Edici Metin',
      readingTime: '2 dakika okuma',
      paragraphs: [
        'Mayıs ayının güneşli bir öğleden sonrasıydı. 5-A sınıfı takımı, okul bahçesindeki final maçında heyecanla mücadele ediyordu.',
        'Skor berabereyken kaptan Mert topu aldı. Kendi başına şut atmak yerine, potanın altında boşta bekleyen hızlı arkadaşı Arda’ya pas verdi. Arda topu sayıya çevirdi.',
        'Bitiş düdüğü çaldığında tüm takım sevinçle sarıldı. Mert o gün, kazanmanın sırrının bireysel gösterişte değil, takım oyununda olduğunu bir kez daha anladı.',
      ],
      questions: [
        {
          question: 'Metnin hikâye unsurlarını (olay, kişi, yer, zaman) sıralayınız.',
          answer: 'Olay: Final maçında son saniye pasıyla kazanılması · Kişiler: Mert, Arda ve 5-A takımı · Yer: Okul bahçesi · Zaman: Mayıs ayında güneşli bir öğleden sonra.',
        },
        {
          question: '"Hızlı arkadaş" ve "güneşli gün" ifadelerinde isimlerin önüne gelen sözcükler hangileridir?',
          answer: '"Hızlı" ve "güneşli" sözcükleri isimleri niteleyen sıfatlardır.',
        },
      ],
    },
  },
  {
    id: 'tema-8',
    order: '08',
    title: 'Okuma Kültürü',
    period: 'Mayıs – Haziran · 4 Hafta',
    hours: 24,
    summary:
      'Kitap sevgisi ve şiir dünyasıyla dize, kıta ve ana duygu kavramlarını pekiştirme; yıl sonu yazım-noktalama ve anlam bütünlüğü değerlendirmesi.',
    keyConcepts: [
      'Şiir Bilgisi: Dize, Kıta ve Ana Duygu',
      'Metin Tamamlama ve Yaratıcı Yazma',
      'Yazım Yanlışlarını Düzeltme',
      'Yıl Sonu Genel Değerlendirme',
    ],
    kazanimlar: [
      {
        code: 'T.5.3.17',
        domain: 'Okuma',
        text: 'Şiirin şekil özelliklerini (dize, kıta) ve ana duygusunu belirler.',
        teacherTip: 'Düz yazıda "ana fikir", şiirde ise "ana duygu" arandığını net bir şekilde vurgulayın.',
      },
      {
        code: 'T.5.4.4',
        domain: 'Yazma',
        text: 'Kısa metinler ve şiirler yazar; yazdıklarına uygun başlık koyar.',
        teacherTip: 'Öğrencilere "Kitaplarım" konulu 1 kıtalık bir şiir yazdırarak uyak ve duyguyu deneyimletin.',
      },
      {
        code: 'T.5.4.18',
        domain: 'Yazma',
        text: 'Yıl boyunca öğrenilen yazım ve noktalama kurallarını tüm yazılarında uygular.',
        teacherTip: 'Sınıf içi "Hata Avı" oyunuyla tüm temalardaki yazım kurallarını pekiştirin.',
      },
    ],
    slides: [
      {
        id: 't8-s1',
        title: 'Şiir Bilgisi: Dize, Kıta ve Ana Duygu',
        subtitle: 'Duyguların ritmik anlatımı',
        definition:
          'Şiirin her bir satırına dize (mısra), dört dizeden oluşan bölümüne kıta (dörtlük) denir. Şiirin okuyucuda uyandırdığı temel his ise ana duygudur.',
        rule: 'Düzyazıda mesaj (ana fikir), şiirde ise his (ana duygu: özlem, sevgi, umut, doğa sevgisi) ön plandadır.',
        examples: [
          {
            sentence: 'Bir kitap açtım akşamüstü / Sayfalarında dünya vardı / Kelimeler kanatlandı / Hayallerim göğe vardı.',
            highlight: '4 Dize = 1 Kıta (Dörtlük)',
            note: 'Ana duygu: Okuma heyecanı ve hayal gücü.',
          },
          {
            sentence: 'Kuşlar gibi özgürdür okuyan çocuk / Her satırda yeni bir yolculuk.',
            highlight: 'Dize sonlarında ses benzerliği',
            note: 'Şiire ahenk ve ritim katar.',
          },
        ],
        classQuestion: 'Şiirdeki "ana duygu" ile öyküdeki "ana fikir" arasındaki fark nedir?',
        classAnswer: 'Ana fikir bir düşünce/öğüt cümlesidir; ana duygu ise sevgi, özlem, sevinç gibi bir histir.',
      },
    ],
    sampleText: {
      title: 'Sayfalar Arasındaki Yolcu',
      author: 'Örnek Şiir',
      type: 'Şiir',
      readingTime: '2 dakika okuma',
      paragraphs: [
        'Açılınca kapağı eski bir kitabın,\nBambaşka diyarlara açılır kapın.\nKimi zaman bir gemi, kimi zaman bir kuş,\nSeni bekler sessizce nice güzel buluş.',
        'Her satır bir merdiven, çıkarır göklere,\nIşık taşır kalbinden bütün yüreklere.\nOkudukça büyürsün, bilginle parlar iz,\nKitaplarla aydınlanır yarınlarımız temiz.',
      ],
      questions: [
        {
          question: 'Bu şiir kaç kıtadan ve kaç dizeden oluşmaktadır?',
          answer: '2 kıtadan (dörtlükten) ve toplam 8 dizeden oluşmaktadır.',
        },
        {
          question: 'Şiirin ana duygusu nedir?',
          answer: 'Kitap sevgisi ve okumanın verdiği heyecan.',
        },
      ],
    },
  },
];
