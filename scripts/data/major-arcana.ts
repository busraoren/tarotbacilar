export type CardData = {
  number: number;
  slug: string;
  name: string;
  keywords: string[];
  meaningGeneral: string;
  meaningLove: string;
  meaningCareer: string;
};

export const majorArcana: CardData[] = [
  {
    number: 0,
    slug: "deli",
    name: "Deli",
    keywords: ["yeni başlangıç", "özgürlük", "cesaret"],
    meaningGeneral:
      "Deli kartı yeni bir yolculuğun başlangıcını simgeler. Bilinmeyene atılan cesur bir adımı ve saf bir güveni anlatır.",
    meaningLove:
      "Aşkta yeni bir başlangıç ya da önyargısız bir açılış vardır. Kalbini açmaya cesaret edersen sürprizlere hazır ol.",
    meaningCareer:
      "Kariyerde yeni bir fırsat ya da yön değişikliği kapıda. Risk almadan önce sağlam bir plan yapmak sana iyi gelir.",
  },
  {
    number: 1,
    slug: "buyucu",
    name: "Büyücü",
    keywords: ["irade", "yaratıcılık", "beceri"],
    meaningGeneral:
      "Büyücü, elindeki tüm araçlarla hedefini gerçeğe dönüştürebileceğini söyler. Odaklanma ve irade gücü ön plandadır.",
    meaningLove:
      "İlişkide inisiyatif almanın zamanı. Duygularını net ifade etmek bağları güçlendirir.",
    meaningCareer:
      "Yeteneklerini sergileme ve projeleri hayata geçirme dönemi. Kendine güven kariyerinde kapı açar.",
  },
  {
    number: 2,
    slug: "yuksek-rahibe",
    name: "Yüksek Rahibe",
    keywords: ["sezgi", "gizem", "içsel bilgelik"],
    meaningGeneral:
      "Yüksek Rahibe, cevapların dışarıda değil içeride olduğunu hatırlatır. Sezgilerine kulak vermeni ve sabırlı olmanı önerir.",
    meaningLove:
      "Aşkta söylenmeyenler ve gizli duygular var. Aceleci davranmak yerine sezgilerini dinle.",
    meaningCareer:
      "Kariyerde her şeyin cevabı henüz açık değil. Bilgi toplamak ve gözlem yapmak şu an en doğru hamle.",
  },
  {
    number: 3,
    slug: "imparatorice",
    name: "İmparatoriçe",
    keywords: ["bereket", "şefkat", "yaratıcılık"],
    meaningGeneral:
      "İmparatoriçe bolluğu, doğurganlığı ve doğayla uyumu simgeler. Emek verdiğin işlerin meyve verdiği, kendine ve çevrene şefkatle yaklaştığın bir dönemi anlatır.",
    meaningLove:
      "Aşkta sıcaklık, bağlılık ve karşılıklı ilgi öne çıkar. İlişki sevgiyle beslenir, yeni bir hayatın ya da derin bir yakınlaşmanın habercisi olabilir.",
    meaningCareer:
      "Yaratıcı projeler ve emeğin karşılığının alındığı bir dönem. Üretkenliğin artar, ekip içinde besleyici bir rol üstlenebilirsin.",
  },
  {
    number: 4,
    slug: "imparator",
    name: "İmparator",
    keywords: ["otorite", "düzen", "liderlik"],
    meaningGeneral:
      "İmparator yapı, disiplin ve sorumluluk getirir. Hayatında sağlam sınırlar çizip kararlı adımlar atma zamanıdır.",
    meaningLove:
      "İlişkide güven, istikrar ve koruyuculuk ön planda. Duygularını netleştirip sorumluluk almak bağı güçlendirir.",
    meaningCareer:
      "Liderlik fırsatları ve planlı ilerleme dönemi. Otoritene güven ama katı olmamaya özen göster.",
  },
  {
    number: 5,
    slug: "basrahip",
    name: "Başrahip",
    keywords: ["gelenek", "rehberlik", "inanç"],
    meaningGeneral:
      "Başrahip bilgelik, gelenek ve manevi rehberliği temsil eder. Deneyimli birinden öğrenmek ya da köklü değerlere yaslanmak sana iyi gelir.",
    meaningLove:
      "Aşkta ciddi bağlılık, ortak değerler ve resmileşen adımlar söz konusu olabilir. Aile ve çevrenin desteği önem kazanır.",
    meaningCareer:
      "Eğitim, mentorluk ve kurallara uygun ilerleme vurgulanır. Kurumsal yapılar içinde saygınlık kazanabilirsin.",
  },
  {
    number: 6,
    slug: "asiklar",
    name: "Aşıklar",
    keywords: ["seçim", "uyum", "bağ"],
    meaningGeneral:
      "Aşıklar, kalbinle aklının uzlaşması gereken önemli bir seçime işaret eder. Değerlerinle uyumlu karar vermek huzur getirir.",
    meaningLove:
      "Derin bir bağ, karşılıklı çekim ve dürüst bir uyum vardır. Bir ilişkide önemli bir tercih zamanı da gelmiş olabilir.",
    meaningCareer:
      "İş ortaklıkları ve kariyer seçimleri gündemde. Tutkularınla örtüşen yolu seçmek uzun vadede kazandırır.",
  },
  {
    number: 7,
    slug: "savas-arabasi",
    name: "Savaş Arabası",
    keywords: ["zafer", "kararlılık", "yön"],
    meaningGeneral:
      "Savaş Arabası, iradeyle engelleri aşıp hedefe ilerlemeyi anlatır. Zıt güçleri dengede tutarsan zafer yakındır.",
    meaningLove:
      "Aşkta kararlı bir ilerleyiş var. İlişkide inisiyatif almak ve yönü birlikte belirlemek gerekir.",
    meaningCareer:
      "Hedefe odaklanıp hızla ilerleyeceğin bir dönem. Disiplin ve cesaretle terfi ya da önemli bir başarı mümkün.",
  },
  {
    number: 8,
    slug: "guc",
    name: "Güç",
    keywords: ["cesaret", "sabır", "şefkat"],
    meaningGeneral:
      "Güç kartı kaba kuvvetten çok içsel dayanıklılığı ve sabırlı yumuşaklığı öne çıkarır. Korkularını sevgiyle yatıştırabilirsin.",
    meaningLove:
      "İlişkide sabır, anlayış ve şefkat bağı güçlendirir. Sert tutumlar yerine yumuşak ama net iletişim iyi gelir.",
    meaningCareer:
      "Zorlu durumlarda sakin kalarak otoriteni kanıtlarsın. Sabır ve kararlılık sonuç getirir.",
  },
  {
    number: 9,
    slug: "ermis",
    name: "Ermiş",
    keywords: ["iç yolculuk", "bilgelik", "yalnızlık"],
    meaningGeneral:
      "Ermiş, içe dönüp cevapları kendi derinliğinde arama zamanıdır. Yalnız geçirilen vakit bilgelik kazandırır.",
    meaningLove:
      "Aşkta yavaşlayıp kendini dinleme dönemi. Acele etmeden ne istediğini anlamak ilişkiye netlik katar.",
    meaningCareer:
      "Araştırma, düşünme ve strateji kurma dönemi. Kalabalıktan uzaklaşıp odaklanmak verimini artırır.",
  },
  {
    number: 10,
    slug: "kader-carki",
    name: "Kader Çarkı",
    keywords: ["döngü", "şans", "değişim"],
    meaningGeneral:
      "Kader Çarkı hayatın döngülerini ve ani dönüşleri hatırlatır. Şans lehine dönebilir, değişime uyum sağlamak anahtardır.",
    meaningLove:
      "İlişkide beklenmedik gelişmeler ve kader bağlantıları olabilir. Akışa güvenmek rahatlatır.",
    meaningCareer:
      "Fırsatlar ve konjonktür değişiyor. Zamanlamayı iyi okuyup esnek davranan kazanır.",
  },
  {
    number: 11,
    slug: "adalet",
    name: "Adalet",
    keywords: ["denge", "hakkaniyet", "sorumluluk"],
    meaningGeneral:
      "Adalet, eylemlerinin sonuçlarıyla yüzleştiğin ve dürüstlükle karar verdiğin bir dönemi gösterir. Denge ve hakkaniyet ön plandadır.",
    meaningLove:
      "İlişkide açık yüreklilik ve karşılıklı hakkaniyet gerekir. Sorumluluklar adil paylaşıldığında bağ sağlamlaşır.",
    meaningCareer:
      "Sözleşmeler, hukuki işler ve değerlendirmeler gündemde. Emeğinin karşılığını adil biçimde alabilirsin.",
  },
  {
    number: 12,
    slug: "asilan-adam",
    name: "Asılan Adam",
    keywords: ["bekleyiş", "teslimiyet", "yeni bakış"],
    meaningGeneral:
      "Asılan Adam, durup beklemenin ve olaylara farklı bir açıdan bakmanın değerini anlatır. Bırakmak bazen ilerlemektir.",
    meaningLove:
      "İlişkide duraklama ya da bekleme dönemi olabilir. Bakış açını değiştirmek düğümü çözer.",
    meaningCareer:
      "Projeler yavaşlayabilir, bu süreyi yeniden düşünmek için kullan. Fedakârlık sonradan karşılığını bulur.",
  },
  {
    number: 13,
    slug: "olum",
    name: "Ölüm",
    keywords: ["dönüşüm", "bitiş", "yenilenme"],
    meaningGeneral:
      "Ölüm kartı gerçek bir ölümü değil, bir dönemin kapanıp yenisinin başlamasını simgeler. Eskiyi bırakmak dönüşümü getirir.",
    meaningLove:
      "İlişkide köklü bir değişim ya da eski bir bağın kapanışı söz konusu olabilir. Yeni bir başlangıç için yer açılıyor.",
    meaningCareer:
      "Eski düzenin sona erip yeni bir yolun açıldığı dönem. Değişime direnmek yerine ona hazırlanmak yararlı.",
  },
  {
    number: 14,
    slug: "olcululuk",
    name: "Ölçülülük",
    keywords: ["denge", "sabır", "uyum"],
    meaningGeneral:
      "Ölçülülük orta yolu bulmayı ve sabırla uyum sağlamayı öğütler. Aşırılıklardan kaçınmak huzur getirir.",
    meaningLove:
      "İlişkide uyum, karşılıklı anlayış ve dengeli verme-alma var. Yavaş ve sağlam ilerlemek iyi gelir.",
    meaningCareer:
      "İş ve yaşam dengesini kurma, ekip uyumu ve istikrarlı ilerleme dönemi.",
  },
  {
    number: 15,
    slug: "seytan",
    name: "Şeytan",
    keywords: ["bağımlılık", "tutku", "bağlar"],
    meaningGeneral:
      "Şeytan, seni sınırlayan alışkanlıkları, bağımlılıkları ve korkuları gösterir. Zincirlerin çoğu kendi seçimindir, farkındalık özgürleştirir.",
    meaningLove:
      "Aşkta yoğun çekim ama sağlıksız bağlılık riski de var. Bağın seni besleyip beslemediğini sorgula.",
    meaningCareer:
      "Maddi hırslar ve zorlayıcı iş koşulları gündemde. Kendini kısıtlayan düzenden çıkış yolları ara.",
  },
  {
    number: 16,
    slug: "kule",
    name: "Kule",
    keywords: ["ani değişim", "yıkım", "uyanış"],
    meaningGeneral:
      "Kule ani ve sarsıcı değişimleri anlatır. Çöken şeyler sağlam olmayan temellerdir, ardından özgürleşme gelir.",
    meaningLove:
      "İlişkide ani bir yüzleşme ya da gerçeğin ortaya çıkışı olabilir. Dürüstlük zorlasa da yeniden kurmak için fırsat verir.",
    meaningCareer:
      "Beklenmedik iş değişiklikleri yaşanabilir. Sarsıntı sonrası daha sağlam bir yapı kurulur.",
  },
  {
    number: 17,
    slug: "yildiz",
    name: "Yıldız",
    keywords: ["umut", "ilham", "şifa"],
    meaningGeneral:
      "Yıldız, zor bir dönemin ardından gelen umudu, huzuru ve yenilenmeyi simgeler. Evrene ve kendine güvenmek ışık getirir.",
    meaningLove:
      "Aşkta şifa, güven ve dürüst yakınlaşma dönemi. Kalbin umutla açılıyor.",
    meaningCareer:
      "Yaratıcı ilham ve uzun vadeli hedefler için parlak bir dönem. Sabırla ilerlediğinde kapılar açılır.",
  },
  {
    number: 18,
    slug: "ay",
    name: "Ay",
    keywords: ["belirsizlik", "sezgi", "illüzyon"],
    meaningGeneral:
      "Ay, sisli ve belirsiz bir dönemi, rüyaları ve bilinçaltını anlatır. Her şey göründüğü gibi olmayabilir, sezgilerine kulak ver.",
    meaningLove:
      "Aşkta karışık duygular ve söylenmeyenler var. Netlik gelene kadar varsayımlarla hareket etme.",
    meaningCareer:
      "Belirsiz bilgiler ve gizli etkenler olabilir. Önemli kararları acele etmeden, ayrıntıları doğrulayarak ver.",
  },
  {
    number: 19,
    slug: "gunes",
    name: "Güneş",
    keywords: ["başarı", "neşe", "canlılık"],
    meaningGeneral:
      "Güneş sevinç, başarı ve açıklık getirir. Her şey aydınlanır, enerjin yükselir ve olumlu bir döneme girersin.",
    meaningLove:
      "Aşkta mutluluk, açık yüreklilik ve neşeli bir yakınlaşma var. İlişki ışıl ışıl bir döneme giriyor.",
    meaningCareer:
      "Çalışmaların görünür hâle gelir, başarı ve takdir yaklaşır. Özgüvenle ilerlemek için güzel zaman.",
  },
  {
    number: 20,
    slug: "mahkeme",
    name: "Mahkeme",
    keywords: ["uyanış", "hesaplaşma", "çağrı"],
    meaningGeneral:
      "Mahkeme, geçmişi değerlendirip yeni bir çağrıya cevap verdiğin bir dönemdir. Kendini affetmek ve yeniden doğmak mümkündür.",
    meaningLove:
      "Aşkta geçmişle yüzleşme ve ilişkiyi yeni baştan değerlendirme zamanı. Affetmek bağı yenileyebilir.",
    meaningCareer:
      "Kariyerde önemli bir karar ya da çağrı gündemde. Geçmiş deneyimlerin ışığında yeni bir yola girebilirsin.",
  },
  {
    number: 21,
    slug: "dunya",
    name: "Dünya",
    keywords: ["tamamlanma", "başarı", "bütünlük"],
    meaningGeneral:
      "Dünya, bir döngünün başarıyla tamamlanmasını ve bütünlüğü simgeler. Emeğinin karşılığını alır, yeni bir başlangıca hazırlanırsın.",
    meaningLove:
      "İlişkide tamamlanmışlık, uyum ve ortak hedeflere ulaşma var. Birlikte bir sonraki aşamaya geçilebilir.",
    meaningCareer:
      "Büyük bir projenin bitişi ve başarı kutlaması. Yeni ufuklar ve geniş fırsatlar gündeme gelebilir.",
  },
];