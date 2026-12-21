import type { ImageMetadata } from "astro";

const faces = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/members/faces/*.jpg",
  { eager: true },
);

const portraits = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/members/portraits/*.jpg",
  { eager: true },
);

export interface MemberPhoto {
  face: ImageMetadata;
  portrait: ImageMetadata;
}

const photo = (file: string): MemberPhoto | undefined => {
  const face = faces[`../assets/members/faces/${file}.jpg`]?.default;
  const portrait = portraits[`../assets/members/portraits/${file}.jpg`]?.default;
  return face && portrait ? { face, portrait } : undefined;
};

export interface Member {
  number: number;
  nickname: string;
  name: string;
  birthPlace?: string;
  birthDate?: string;
  instagram?: string;
  role?: string;
  builder?: boolean;
  quote?: string;
  photo?: MemberPhoto;
}

export const members: Member[] = [
  { number: 1, nickname: "Faizal", name: "Faizal Maulana Syifa", birthPlace: "Tulungagung", birthDate: "2006-05-28", instagram: "s444lll___", quote: "Pelan-pelan, yang penting sampai.", photo: photo("faizal") },
  { number: 2, nickname: "Feli", name: "Falihatus Sa'adah Azizah Rahmah", birthPlace: "Lamongan", birthDate: "2006-03-05", instagram: "feelll_05", role: "Sekretaris", quote: "Catat dulu, panik belakangan.", photo: photo("falihatus") },
  { number: 3, nickname: "Ardi", name: "Fan Ardiyansyah", birthPlace: "Mojokerto", birthDate: "2007-09-05", instagram: "f.ardi00", quote: "mie ayam adalah obat", photo: photo("fan") },
  { number: 4, nickname: "Andien", name: "Fandina Amira Kartika Dewi", birthPlace: "Malang", birthDate: "2007-04-09", instagram: "mirrartika", role: "Sekretaris", quote: "Small steps still count.", photo: photo("fandina") },
  { number: 5, nickname: "Farel", name: "Farel Sang Putra Perdhana", birthPlace: "Malang", birthDate: "2007-05-23", instagram: "farelsang_putra", quote: "Santai, semua ada waktunya.", photo: photo("farel") },
  { number: 6, nickname: "Farhan", name: "Farhan Yuval Susanto", birthPlace: "Malang", birthDate: "2006-05-11", instagram: "farhanyuval", quote: "Gas dulu, rapikan kemudian.", photo: photo("farhna") },
  { number: 7, nickname: "Zaya", name: "Fatimatuzzahrah", birthPlace: "Polewali Mandar", birthDate: "2007-03-11", instagram: "fatimatuzzahrahaq_", role: "Wakil Ketua", quote: "Be kind, it's free.", photo: photo("zaya") },
  { number: 8, nickname: "Eka", name: "Faujiah Eka Nuraini", birthPlace: "Mendik", birthDate: "2007-06-18", instagram: "flvdyo", quote: "Senyum dulu, tugas belakangan.", photo: photo("eka") },
  { number: 9, nickname: "Yayan", name: "Ferly Rudian Saputra", birthPlace: "Cilacap", birthDate: "2007-04-30", instagram: "iiiaannaaiii", quote: "Life is short, make it count.", photo: photo("ferly") },
  { number: 10, nickname: "Fina", name: "Fina Najma Fadhila", birthPlace: "Tulungagung", birthDate: "2005-07-10", instagram: "fina.jma", quote: "Do it scared.", photo: photo("fina") },
  { number: 11, nickname: "Firyal", name: "Firyal Adilah Ra'fah", birthPlace: "Majalengka", birthDate: "2005-12-09", instagram: "yfrzldlhh", quote: "Tenang, pasti ketemu jalannya.", photo: photo("firyal") },
  { number: 12, nickname: "Gigih", name: "Gigih Suryo Tri Prakoso", birthPlace: "Kediri", birthDate: "2006-04-08", instagram: "gigihsuryo_", quote: "Sesuai nama, gigih terus.", photo: photo("gigih") },
  { number: 13, nickname: "Gio", name: "Giovanni Asrorur Shafa", birthPlace: "Pamekasan", birthDate: "2008-03-01", instagram: "giovnnias", quote: "Stay curious.", photo: photo("gio") },
  { number: 14, nickname: "Dila", name: "Gusti Fadila Khoirun Nisa", birthPlace: "Balikpapan", birthDate: "2007-03-23", instagram: "dhillakhrn", role: "Bendahara", quote: "Jangan lupa bayar kas.", photo: photo("dila") },
  { number: 15, nickname: "Ibi", name: "Habibi Raihan Nugraha", birthPlace: "Malang", birthDate: "2007-05-30", instagram: "ibirhn", quote: "Tidak dapat bicara, whatsapp saja", photo: photo("habibi") },
  { number: 16, nickname: "Hafidz", name: "Hafidz Achmad Prasetya", birthPlace: "Probolinggo", birthDate: "2006-09-13", instagram: "fdzxprsty_", role: "Admin Sosmed", quote: "nothing teaches a man about life. more than his own mistakes", photo: photo("hapid") },
  { number: 17, nickname: "Indria", name: "Indria Rahma Aulia", birthPlace: "Malang", birthDate: "2007-01-29", instagram: "indria__a", quote: "Bloom where you are planted.", photo: photo("indria") },
  { number: 18, nickname: "Izaz", name: "Izaz Saputra", birthPlace: "Malang", birthDate: "2006-11-13", instagram: "izazsaja_", builder: true, quote: "Fantasy Lives On", photo: photo("izaz") },
  { number: 19, nickname: "Kemal", name: "Kemal Yusuf Sugiar", birthPlace: "Malang", birthDate: "2007-04-16", instagram: "kvmalysf", quote: "carpe diem", photo: photo("kemal") },
  { number: 20, nickname: "Keysa", name: "Keysa Lena Misdona", birthPlace: "Malang", birthDate: "2007-01-25", instagram: "keysalenaa", quote: "Hidup itu dinikmati, bukan dikejar.", photo: photo("keysa") },
  { number: 21, nickname: "Malva", name: "Malva Lidya Az Zahra", birthPlace: "Blitar", birthDate: "2006-08-27", instagram: "malvalydy_a", quote: "Good things take time.", photo: photo("malva") },
  { number: 22, nickname: "Ifa", name: "Ma'rifatu Leyla Nabila", birthPlace: "Blitar", birthDate: "2006-08-14", instagram: "im_lilula", quote: "Jalani, syukuri, nikmati.", photo: photo("ifa") },
  { number: 23, nickname: "Faza", name: "M. Faza Musyaffa Al Azizi", birthPlace: "Sidoarjo", birthDate: "2006-06-10", instagram: "faza.m.a19_", quote: "Dream big, start small.", photo: photo("faza") },
  { number: 24, nickname: "Amin", name: "Mochamad Amin Royandi", birthPlace: "Malang", birthDate: "2005-04-04", instagram: "r.royandii", quote: "If god said it, he will do it", photo: photo("amin") },
  { number: 25, nickname: "Rasha", name: "Mochamad Rasha Dwi Saputra", birthPlace: "Malang", birthDate: "2007-05-27", instagram: "m_rshaaa", role: "Ketua Kelas", quote: "Satu kelas, satu suara.", photo: photo("rasha") },
  { number: 26, nickname: "Jhendy", name: "Mochammad Jhendy Al Fajary", birthPlace: "Kediri", birthDate: "2007-01-26", instagram: "onlyjenreall", quote: "Keep moving forward.", photo: photo("jhendy") },
  { number: 27, nickname: "Rezi", name: "Mochammad Maftuh Rezei", birthPlace: "Lumajang", birthDate: "2006-07-21", instagram: "mochammadmaftuhrezei", quote: "Veni, Vidi, Vici.", photo: photo("kokoh") },
  { number: 28, nickname: "Thoriq", name: "Moch Thoriqul Firdaus", birthPlace: "Malang", birthDate: "2007-02-21", instagram: "moch.thoriqul", quote: "Diam-diam berproses.", photo: photo("thoriq") },
  { number: 29, nickname: "Candy", name: "Mohammad Nugroho Candy Pratama", birthPlace: "Kediri", birthDate: "2007-02-04", instagram: "cndprtm_", quote: "Manis itu pilihan.", photo: photo("cendy") },
  { number: 30, nickname: "Haqi", name: "Moh. Dhiyaulhaq Ulumuddin", birthPlace: "Lamongan", birthDate: "2006-08-30", instagram: "haqikuy", quote: "working, sleep, IMORTALITY", photo: photo("haqi") },
  { number: 31, nickname: "Al", name: "Muhammad Al Hafizh", birthPlace: "Malang", birthDate: "2007-03-30", instagram: "fizzaja._", quote: "Less talk, more do.", photo: photo("al") },
  { number: 32, nickname: "Dhimas", name: "Muhammad Dhimas Ekasapta", birthPlace: "Ngawi", birthDate: "2007-05-24", instagram: "maazzekaaa", role: "Admin Sosmed & Buruh Kreatif", quote: "Tidur cukup, mimpi besar.", photo: photo("dhimas") },
  { number: 33, nickname: "Jeje", name: "Muhammad Jihad Al-Hakim Batubara", birthPlace: "Medan", birthDate: "2007-06-13", instagram: "mjihadalhakimbtbr", quote: "Selow, tapi pasti.", photo: photo("jeje") },
  { number: 34, nickname: "Rafie", name: "Muhammad Rafie Rahmatullah", birthPlace: "Gresik", birthDate: "2007-01-14", instagram: "muhrafiee", role: "Bendahara", quote: "Yang penting jalan dulu.", photo: photo("rafi") },
  { number: 35, nickname: "Sultan", name: "Muhammad Sultan Zulfikar", birthPlace: "Malang", birthDate: "2006-08-04", instagram: "only_fikar", quote: "Sultan mah bebas.", photo: photo("sulton") },
];

const birthDateFormat = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export const formatBirthDate = (date: string) =>
  birthDateFormat.format(new Date(`${date}T00:00:00Z`));

export const formatBirth = (member: Member) =>
  [member.birthPlace, member.birthDate && formatBirthDate(member.birthDate)]
    .filter(Boolean)
    .join(", ");
