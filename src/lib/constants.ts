import { Service, Testimonial, BlogPost, ClinicInfo } from "@/types";

export const CLINIC_INFO: ClinicInfo = {
  name: "Dt. Umut Demir Diş Kliniği",
  doctorName: "Dt. Umut Demir",
  phone: "+90 212 000 00 00",
  email: "info@dtumutdemir.com",
  address: "Yeniköy Mahallesi, Köybaşı Caddesi No: 45",
  district: "Sarıyer",
  city: "İstanbul",
  postalCode: "34464",
  whatsapp: "902120000000",
  workingHours: {
    weekdays: "09:00 - 18:00",
    saturday: "09:00 - 14:00",
    sunday: "Kapalı",
  },
};

export const SERVICES: Service[] = [
  {
    id: "implant",
    name: "Diş İmplant",
    slug: "implant",
    icon: "🦷",
    description:
      "Eksik dişleriniz için kalıcı ve doğal görünümlü implant çözümleri. Modern teknoloji ile ağrısız ve hızlı implant tedavisi.",
    conditions: [
      "Eksik Diş",
      "Protez Uyumsuzluğu",
      "Kemik Kaybı",
      "Çoklu Diş Eksikliği",
    ],
    treatments: [
      {
        name: "Tek Diş İmplant",
        description: "Tek eksik diş için titanyum implant uygulaması",
        icon: "🔩",
      },
      {
        name: "All-on-4",
        description: "4 implant üzerine sabit protez çözümü",
        icon: "🏗️",
      },
      {
        name: "All-on-6",
        description: "6 implant ile tam çene rehabilitasyonu",
        icon: "✨",
      },
      {
        name: "Kemik Grefti",
        description: "İmplant öncesi kemik yoğunluğu artırma",
        icon: "🦴",
      },
    ],
  },
  {
    id: "ortodonti",
    name: "Ortodonti",
    slug: "ortodonti",
    icon: "😁",
    description:
      "Düzgün ve sağlıklı bir gülüş için ortodontik tedavi seçenekleri. Çocuk ve yetişkinler için uygun çözümler.",
    conditions: [
      "Çapraşık Dişler",
      "Açık Kapanış",
      "Derin Kapanış",
      "Çene Uyumsuzluğu",
    ],
    treatments: [
      {
        name: "Metal Braket",
        description: "Klasik ve etkili ortodontik tedavi",
        icon: "⚙️",
      },
      {
        name: "Şeffaf Plak",
        description: "Görünmez hizalayıcı ile estetik tedavi",
        icon: "💎",
      },
      {
        name: "Lingual Ortodonti",
        description: "Dişlerin arkasına yerleştirilen braketler",
        icon: "🔬",
      },
      {
        name: "Hareketli Aparey",
        description: "Çıkarılabilir ortodontik apareyler",
        icon: "🔄",
      },
    ],
  },
  {
    id: "dis-beyazlatma",
    name: "Diş Beyazlatma",
    slug: "dis-beyazlatma",
    icon: "⭐",
    description:
      "Profesyonel diş beyazlatma ile parlak ve beyaz bir gülüş. Güvenli ve etkili beyazlatma yöntemleri.",
    conditions: [
      "Sararmış Dişler",
      "Lekelenme",
      "Renk Değişimi",
      "Estetik Kaygı",
    ],
    treatments: [
      {
        name: "Ofis Tipi Beyazlatma",
        description: "Klinikte tek seansta profesyonel beyazlatma",
        icon: "💡",
      },
      {
        name: "Ev Tipi Beyazlatma",
        description: "Kişiye özel plak ile evde beyazlatma",
        icon: "🏠",
      },
      {
        name: "Kombine Beyazlatma",
        description: "Ofis ve ev tipinin birlikte uygulanması",
        icon: "🔗",
      },
      {
        name: "Lazer Beyazlatma",
        description: "Lazer destekli hızlı beyazlatma tedavisi",
        icon: "⚡",
      },
    ],
  },
  {
    id: "zirkonyum",
    name: "Zirkonyum Kaplama",
    slug: "zirkonyum",
    icon: "💠",
    description:
      "Doğal diş görünümünde estetik zirkonyum kaplama ve lamina tedavileri. Dayanıklı ve estetik sonuçlar.",
    conditions: [
      "Kırık Diş",
      "Renk Bozukluğu",
      "Şekil Bozukluğu",
      "Aralıklı Dişler",
    ],
    treatments: [
      {
        name: "Tam Seramik Kron",
        description: "Metal içermeyen doğal görünümlü kronlar",
        icon: "👑",
      },
      {
        name: "Lamina Veneer",
        description: "İnce porselen kaplamalar ile estetik gülüş",
        icon: "✨",
      },
      {
        name: "Zirkonyum Köprü",
        description: "Eksik dişler için estetik köprü protezi",
        icon: "🌉",
      },
      {
        name: "E-max Kaplama",
        description: "Üstün estetikte lityum disilikat kaplamalar",
        icon: "💎",
      },
    ],
  },
  {
    id: "kanal-tedavisi",
    name: "Kanal Tedavisi",
    slug: "kanal-tedavisi",
    icon: "🔧",
    description:
      "Ağrısız ve güvenli kanal tedavisi ile doğal dişlerinizi koruyun. Modern endodonti yöntemleri.",
    conditions: ["Diş Ağrısı", "İltihaplanma", "Kırık Diş", "Derin Çürük"],
    treatments: [
      {
        name: "Tek Seans Kanal Tedavisi",
        description: "Tek oturumda tamamlanan kanal tedavisi",
        icon: "⏱️",
      },
      {
        name: "Kanal Tedavisi Yenileme",
        description: "Başarısız kanal tedavisinin yenilenmesi",
        icon: "🔄",
      },
      {
        name: "Apıkal Rezeksiyon",
        description: "Kök ucu enfeksiyonlarının cerrahi tedavisi",
        icon: "🔬",
      },
      {
        name: "Mikroskobik Tedavi",
        description: "Mikroskop altında hassas kanal tedavisi",
        icon: "🔍",
      },
    ],
  },
  {
    id: "dis-eti",
    name: "Diş Eti Tedavisi",
    slug: "dis-eti",
    icon: "🩺",
    description:
      "Sağlıklı diş etleri için kapsamlı periodontoloji hizmetleri. Diş eti hastalıklarında uzman tedavi.",
    conditions: [
      "Diş Eti Kanaması",
      "Diş Eti Çekilmesi",
      "Diş Taşı",
      "Ağız Kokusu",
    ],
    treatments: [
      {
        name: "Diş Taşı Temizliği",
        description: "Ultrasonik cihazla profesyonel temizlik",
        icon: "🧹",
      },
      {
        name: "Küretaj",
        description: "Diş eti altı derin temizlik işlemi",
        icon: "🩹",
      },
      {
        name: "Flep Operasyonu",
        description: "İleri diş eti hastalığı cerrahi tedavisi",
        icon: "✂️",
      },
      {
        name: "Diş Eti Grefti",
        description: "Çekilen diş etlerinin greft ile onarımı",
        icon: "🌱",
      },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Ayşe K.",
    initials: "AK",
    treatment: "İmplant Tedavisi",
    quote:
      "Yıllardır ertelediğim implant tedavisini Dt. Umut Bey sayesinde korkusuzca tamamladım. Sonuçtan çok memnunum, artık rahatça gülümseyebiliyorum.",
  },
  {
    id: 2,
    name: "Mehmet Y.",
    initials: "MY",
    treatment: "Ortodonti",
    quote:
      "Çocuğumun ortodonti tedavisi boyunca her adımda bilgilendirildik. Harika bir ekip ve profesyonel yaklaşım. Kesinlikle tavsiye ediyorum.",
  },
  {
    id: 3,
    name: "Zeynep A.",
    initials: "ZA",
    treatment: "Diş Beyazlatma",
    quote:
      "Diş beyazlatma sonrası gülümsemem tamamen değişti. Profesyonel ve güler yüzlü yaklaşım için teşekkürler. Sonuç beklediğimden çok daha iyi.",
  },
  {
    id: 4,
    name: "Ali R.",
    initials: "AR",
    treatment: "Zirkonyum Kaplama",
    quote:
      "Zirkonyum kaplamalarım o kadar doğal görünüyor ki kimse fark edemiyor. Dt. Umut Bey'in titiz çalışması ve estetik bakış açısı gerçekten fark yaratıyor.",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "İmplant Tedavisi Hakkında Bilmeniz Gereken Her Şey",
    excerpt:
      "Diş implant tedavisi sürecini, avantajlarını ve dikkat edilmesi gereken noktaları detaylı olarak ele aldığımız kapsamlı rehberimiz.",
    icon: "🦷",
  },
  {
    id: 2,
    title: "Çocuklarda Ortodonti: Doğru Zaman Ne Zaman?",
    excerpt:
      "Çocuğunuzun ortodontik tedaviye ne zaman başlaması gerektiğini ve erken müdahalenin önemini öğrenin.",
    icon: "👶",
  },
  {
    id: 3,
    title: "Diş Beyazlatma: Yöntemler ve Dikkat Edilmesi Gerekenler",
    excerpt:
      "Profesyonel diş beyazlatma yöntemlerini, ev bakımı ipuçlarını ve beyazlatma sonrası dikkat edilmesi gerekenleri keşfedin.",
    icon: "✨",
  },
  {
    id: 4,
    title: "Diş Eti Hastalıkları: Belirtiler ve Tedavi Yöntemleri",
    excerpt:
      "Diş eti hastalıklarının erken belirtilerini tanıyın ve tedavi seçenekleri hakkında bilgi edinin.",
    icon: "🩺",
  },
];

export const STATS = [
  { value: "%98", label: "Hasta Memnuniyeti" },
  { value: "15+", label: "Yıllık Deneyim" },
  { value: "10.000+", label: "Mutlu Hasta" },
  { value: "25.000+", label: "Başarılı Tedavi" },
];
