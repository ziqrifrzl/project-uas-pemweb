import type { ChatMessage } from "@/lib/data/types";

const WASTE_KEYWORDS = [
  "sampah",
  "pilah",
  "daur ulang",
  "kompos",
  "bank sampah",
  "plastik",
  "kertas",
  "kardus",
  "kaca",
  "logam",
  "kaleng",
  "organik",
  "anorganik",
  "b3",
  "baterai",
  "telur",
  "botol",
  "masker",
  "styrofoam",
  "elektronik",
  "minyak",
  "obat",
  "makanan",
  "daun",
  "ranting",
  "limbah",
  "buang",
  "residu",
  "dapur",
  "sachet",
  "sedotan",
  "kain",
  "tekstil",
  "tisu",
  "kabel",
  "lampu",
];

type Rule = {
  keywords: string[];
  reply: string;
};

const RULES: Rule[] = [
  {
    keywords: ["kulit telur", "cangkang telur", "telur"],
    reply:
      "Kulit telur termasuk sampah organik. Remukkan atau keringkan dulu, lalu masukkan ke wadah organik atau komposter. Jika dicampur ke kompos, pecahkan menjadi bagian kecil agar lebih cepat terurai.",
  },
  {
    keywords: ["baterai"],
    reply:
      "Baterai bekas termasuk sampah B3, jadi jangan dicampur dengan sampah rumah tangga. Kumpulkan terpisah dalam wadah tertutup dan serahkan ke bank sampah atau petugas pengelola B3 setempat. Jangan membakar atau membongkar baterai.",
  },
  {
    keywords: ["botol", "plastik"],
    reply:
      "Botol plastik termasuk sampah anorganik yang bisa didaur ulang. Kosongkan, bilas dengan air bersih, lalu keringkan sebelum dimasukkan ke wadah daur ulang. Pisahkan tutup yang berbeda jenis plastik bila memungkinkan.",
  },
  {
    keywords: ["kardus", "kertas", "koran", "buku"],
    reply:
      "Kertas dan kardus termasuk sampah anorganik daur ulang. Simpan tetap kering, lipat agar tidak memakan tempat, lalu serahkan ke bank sampah. Pisahkan dari tisu bekas atau kertas berminyak.",
  },
  {
    keywords: ["kaca", "beling"],
    reply:
      "Kaca termasuk sampah anorganik yang bisa didaur ulang. Bilas hingga bersih dan bungkus bagian yang pecah dengan kertas tebal agar aman sebelum disalurkan. Jangan mencampur pecahan kaca dengan sampah plastik.",
  },
  {
    keywords: ["kaleng", "logam", "besi", "aluminium"],
    reply:
      "Kaleng dan logam termasuk sampah anorganik daur ulang. Bilas hingga bersih, keringkan, lalu kumpulkan terpisah untuk diserahkan ke bank sampah. Tekan tepi kaleng yang tajam agar aman.",
  },
  {
    keywords: ["sisa makanan", "sisa dapur", "sayur", "buah", "nasi", "makanan", "organik"],
    reply:
      "Sisa makanan dan sisa dapur termasuk sampah organik. Tiriskan airnya, lalu olah menjadi kompos atau buang ke wadah organik terpisah. Jangan campur dengan kemasan plastik.",
  },
  {
    keywords: ["styrofoam", "gabus"],
    reply:
      "Styrofoam termasuk sampah residu yang sulit didaur ulang. Kurangi penggunaannya dan buang ke tempat sampah residu yang tertutup. Jangan mencampurnya dengan sampah daur ulang.",
  },
  {
    keywords: ["masker"],
    reply:
      "Masker sekali pakai termasuk sampah residu. Buang ke tempat sampah residu tertutup dan pisahkan dari sampah daur ulang. Ikat atau bungkus dulu agar tidak menyebar.",
  },
  {
    keywords: ["elektronik", "hp", "ponsel", "kabel", "charger", "lampu"],
    reply:
      "Sampah elektronik termasuk B3 sehingga tidak boleh dicampur dengan sampah harian. Serahkan ke bank sampah yang menerima elektronik atau titik pengumpulan limbah elektronik setempat. Jangan membakar atau membongkar komponennya.",
  },
  {
    keywords: ["minyak jelantah", "jelantah", "minyak goreng", "minyak"],
    reply:
      "Minyak jelantah termasuk limbah yang tidak boleh dibuang ke saluran air. Tampung dalam wadah tertutup lalu serahkan ke bank sampah atau pengelola limbah setempat. Jangan mencampurnya dengan sampah dapur.",
  },
  {
    keywords: ["obat", "kedaluwarsa", "kadaluarsa"],
    reply:
      "Obat kedaluwarsa termasuk limbah B3 rumah tangga. Pisahkan dari kemasan bila memungkinkan, kumpulkan di wadah tertutup, lalu serahkan ke fasilitas kesehatan atau petugas setempat. Jangan dibuang ke saluran air.",
  },
  {
    keywords: ["daun", "ranting", "kayu"],
    reply:
      "Daun dan ranting termasuk sampah organik. Kumpulkan terpisah dari plastik lalu jadikan kompos atau buang ke wadah organik. Cacah dulu agar lebih cepat terurai.",
  },
  {
    keywords: ["tisu", "pembalut", "popok", "pampers"],
    reply:
      "Tisu, popok, dan pembalut termasuk sampah residu. Bungkus rapat lalu buang ke tempat sampah residu tertutup. Jangan mencampurnya dengan sampah daur ulang.",
  },
];

const GREETING_PATTERN = /^(halo|hai|hi|hello|pagi|siang|sore|malam|selamat\s+\w+)\b/i;
const THANKS_PATTERN = /(terima kasih|makasih|thanks|thank you)/i;

export function getLocalReply(messages: ChatMessage[]): string {
  const lastUserMessage = [...messages]
    .reverse()
    .find((message) => message.role === "user");
  const text = lastUserMessage?.content.trim().toLowerCase() ?? "";

  if (!text) {
    return "Silakan tulis pertanyaan tentang jenis sampah yang ingin kamu pilah.";
  }

  if (THANKS_PATTERN.test(text)) {
    return "Sama-sama. Semoga makin semangat memilah sampah di rumah ya.";
  }

  if (GREETING_PATTERN.test(text) && text.length < 40) {
    return "Halo. Aku asisten Sirkula. Tanyakan saja jenis sampah yang ingin kamu pilah, nanti aku bantu jelaskan kategorinya.";
  }

  const matchedRule = RULES.find((rule) =>
    rule.keywords.some((keyword) => text.includes(keyword))
  );

  if (matchedRule) {
    return matchedRule.reply;
  }

  const isWasteTopic = WASTE_KEYWORDS.some((keyword) => text.includes(keyword));

  if (isWasteTopic) {
    return "Aku belum yakin dengan jenis sampah itu. Sebaiknya tanyakan ke bank sampah atau petugas setempat agar tidak salah pilah. Untuk sementara, pisahkan dulu dari sampah lain ya.";
  }

  return "Maaf, aku hanya bisa membantu soal pemilahan dan pengelolaan sampah rumah tangga. Coba tanyakan jenis sampah yang ingin kamu pilah ya.";
}
