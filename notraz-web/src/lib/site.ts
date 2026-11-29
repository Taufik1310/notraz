export const site = {
  name: "Notraz",
  logo: "/brand/logo-white.png",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://instagram.com/",
  tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL ?? "https://tiktok.com/",
  shopee: process.env.NEXT_PUBLIC_SHOPEE_URL ?? "https://shopee.co.id/",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "6281234567890",
  whatsappText: "Halo Notraz, saya mau tanya soal produk.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  address: "Kp.Gudang Sikat, RT02/RW02, Pasir Biru, Cibiru, Kota Bandung, Jawa Barat",
  hours: "Senin – Minggu, 01.00 – 00.00 WIB",
};

export const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
];

export const heroImage = { src: "/photoshoot/hero.png", alt: "Photoshoot koleksi Notraz" };

export const photoshoot = [1, 2, 3, 4, 5, 6].map((n) => ({
  src: `/photoshoot/0${n}.png`,
  alt: `Notraz photoshoot ${n}`,
}));