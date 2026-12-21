import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/galery/*.{jpg,jpeg}", {
  eager: true,
});

export interface MomentPhoto {
  src: ImageMetadata;
  alt: string;
}

export interface Moment {
  slug: string;
  title: string;
  date?: string;
  description?: string;
  featured?: boolean;
  photos: MomentPhoto[];
}

const photo = (file: string, alt: string): MomentPhoto => {
  const image = files[`../assets/galery/${file}.jpg`] ?? files[`../assets/galery/${file}.jpeg`];
  if (!image) throw new Error(`Foto galeri tidak ditemukan: ${file}`);
  return { src: image.default, alt };
};

export const moments: Moment[] = [
  {
    slug: "hari-hari-pertama",
    title: "Hari-hari pertama",
    description: "Kemeja putih, name tag, dan wajah-wajah yang baru mulai saling kenal.",
    photos: [
      photo("1795778187156", "Foto bersama satu kelas berkemeja putih di dalam ruang kelas"),
      photo("1795778187018", "Teman-teman berkemeja putih dan name tag di depan stan Bakmin"),
      photo("1795778187299", "Swafoto satu kelas berkemeja putih di ruang kelas"),
      photo("1795778186625", "Dua teman memakai batik dan name tag di area kampus"),
      photo("1795778186972", "Dua teman berpose di depan layar presentasi himpunan"),
      photo("1795778187201", "Swafoto rombongan kelas pada malam hari"),
    ],
  },
  {
    slug: "biru-almamater",
    title: "Biru almamater",
    description: "Jaket biru yang bikin kita kelihatan kompak, walau isinya tetap beda-beda.",
    photos: [
      photo("previewIndex", "Foto bersama satu kelas memakai jaket almamater biru"),
      photo("1795778186186", "Foto bersama satu kelas di depan tulisan FT UM"),
      photo("1795778185891", "Foto bersama satu kelas berjaket biru di ruang kelas"),
      photo("1795778187534", "Teman-teman berjaket biru berfoto di depan spanduk acara"),
      photo("1795778187489", "Tiga teman berjaket biru membentuk hati di depan tulisan Aku cinta FIP UM"),
      photo("1795778187396", "Swafoto beberapa teman berjaket biru di halaman gedung"),
      photo("1795778185713", "Tiga teman berjaket biru bercanda memakai bando kelinci dan kacamata lucu"),
    ],
  },
  {
    slug: "versi-rapi",
    title: "Versi rapi",
    description: "Hari-hari pakai jas dan dasi, waktu semua mendadak kelihatan serius.",
    photos: [
      photo("1795778186333", "Foto bersama satu kelas memakai jas di ruang kuliah"),
      photo("1795778186384", "Foto bersama satu kelas memakai jas sambil berpose lucu"),
      photo("1795778187250", "Swafoto di cermin teman-teman yang memakai jas dan dasi"),
      photo("1795778188371", "Dua teman berpakaian rapi berswafoto"),
    ],
  },
  {
    slug: "kampus-sehari-hari",
    title: "Kampus sehari-hari",
    description: "Di kelas, di lorong, di kantin. Yang biasa, tapi paling sering kita jalani.",
    photos: [
      photo("1795778186577", "Foto bersama di lorong gedung kampus"),
      photo("1795778186726", "Foto bersama satu kelas di ruang kelas"),
      photo("1795778187443", "Foto bersama berpakaian bebas di depan tulisan FT UM"),
      photo("1795778188076", "Teman-teman yang sedang sibuk di dalam kelas"),
      photo("1795778188124", "Makan bareng di kantin kampus"),
    ],
  },
  {
    slug: "kumpul-sampai-malam",
    title: "Kumpul sampai malam",
    description: "Makan bareng, ngobrol, foto lagi, terus lupa waktu.",
    featured: true,
    photos: [
      photo("1795778186236", "Foto bersama pada malam hari di area parkir"),
      photo("1795778186064", "Foto bersama pada malam hari, sebagian memakai baju koko dan gamis"),
      photo("1795778185978", "Makan bareng satu kelas di sebuah rumah makan"),
      photo("1795778187109", "Foto bersama pada malam hari dengan pakaian bebas"),
      photo("1795778186775", "Foto bersama di halaman pada malam hari"),
    ],
  },
  {
    slug: "di-luar-jam-kuliah",
    title: "Di luar jam kuliah",
    description: "Jalan-jalan, olahraga, nonton acara. Kelasnya selesai, kitanya belum.",
    featured: true,
    photos: [
      photo("1795778186284", "Teman-teman duduk di batang kayu di atas sungai di tengah hutan"),
      photo("1795778186530", "Foto bersama di depan air mancur tempat wisata"),
      photo("1795778188324", "Dua teman bercanda di atas tikar di rerumputan"),
      photo("1795778187345", "Teman-teman berfoto di lapangan olahraga indoor"),
      photo("1795778186675", "Foto bersama di depan panggung sebuah acara"),
      photo("1795778186924", "Swafoto ramai di tengah penonton sebuah acara"),
      photo("1795778186434-crop", "Empat orang berfoto di depan sebuah kafe"),
    ],
  },
  {
    slug: "main-ke-pantai",
    title: "Main ke pantai",
    description: "Pasir, pohon rindang, dan matahari yang terlalu semangat.",
    photos: [
      photo("WhatsApp Image 2026-12-21 at 12.44.18 PM", "Foto bersama di pantai di bawah pohon rindang, satu teman rebahan di pasir"),
      photo("WhatsApp Image 2026-12-21 at 12.44.18 PM (1)", "Foto bersama di pantai di bawah pepohonan yang tinggi"),
      photo("WhatsApp Image 2026-12-21 at 12.44.20 PM", "Empat teman duduk di batu karang memandang laut"),
      photo("WhatsApp Image 2026-12-21 at 12.44.19 PM (1)", "Teman berkacamata hitam bersantai sambil rebahan"),
    ],
  },
  {
    slug: "random-tapi-penting",
    title: "Random tapi penting",
    description: "Foto-foto yang nggak ada konteksnya, tapi sayang kalau dibuang.",
    photos: [
      photo("1795778185799", "Teman menunjuk foto di dinding sambil berpose serius"),
      photo("1795778187928", "Teman menyuapi teman lain di bangku taman kampus"),
      photo("1795778187581", "Teman berkacamata hitam tersenyum di kelas"),
      photo("1795778187782-crop", "Swafoto dua teman di dalam kelas"),
      photo("1795778187831-crop", "Desain ucapan ulang tahun untuk Izaz"),
      photo("1795778187627", "Teman yang ketiduran pulas"),
    ],
  },
];

const monthFormat = new Intl.DateTimeFormat("id-ID", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export const formatMomentDate = (date: string) =>
  monthFormat.format(new Date(`${date}-01T00:00:00Z`));
