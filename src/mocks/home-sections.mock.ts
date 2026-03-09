import { ProductCategorySection } from "@/src/features/home/types/home";
import { Product } from "@/src/features/products/types/product";

const createProduct = (
  id: string,
  name: string,
  category: string,
  price: number,
  stock: number,
  options?: Partial<Product>
): Product => ({
  id,
  name,
  category,
  price,
  stock,
  ...options,
});

export const homeSectionsMock: ProductCategorySection[] = [
  {
    id: "pain-relief",
    title: "Ağrı Kesiciler",
    products: [
      createProduct("pr-1", "Parol 500mg", "Ağrı Kesiciler", 55, 24),
      createProduct("pr-2", "Minoset Plus", "Ağrı Kesiciler", 68, 12),
      createProduct("pr-3", "Dolorex", "Ağrı Kesiciler", 74, 8, { isDiscounted: true }),
      createProduct("pr-4", "Apranax Fort", "Ağrı Kesiciler", 89, 16),
      createProduct("pr-5", "Majezik", "Ağrı Kesiciler", 82, 9),
      createProduct("pr-6", "Arveles", "Ağrı Kesiciler", 95, 18),
      createProduct("pr-7", "Cataflam", "Ağrı Kesiciler", 77, 5),
      createProduct("pr-8", "Aferin Forte", "Ağrı Kesiciler", 70, 21),
    ],
  },
  {
    id: "antibiotics",
    title: "Antibiyotikler",
    products: [
      createProduct("ab-1", "Augmentin 1000mg", "Antibiyotikler", 210, 7, { requiresPrescription: true }),
      createProduct("ab-2", "Klavunat", "Antibiyotikler", 195, 13, { requiresPrescription: true }),
      createProduct("ab-3", "Cipro", "Antibiyotikler", 178, 10, { requiresPrescription: true }),
      createProduct("ab-4", "Amoklavin", "Antibiyotikler", 188, 4, { requiresPrescription: true }),
      createProduct("ab-5", "Azitro", "Antibiyotikler", 165, 11, { requiresPrescription: true }),
      createProduct("ab-6", "Zinnat", "Antibiyotikler", 202, 6, { requiresPrescription: true }),
      createProduct("ab-7", "Monodoks", "Antibiyotikler", 156, 15, { requiresPrescription: true }),
      createProduct("ab-8", "Cefaks", "Antibiyotikler", 214, 9, { requiresPrescription: true }),
    ],
  },
  {
    id: "anti-inflammatory",
    title: "Antiinflamatuvarlar",
    products: [
      createProduct("af-1", "Voltaren Jel", "Antiinflamatuvarlar", 98, 19),
      createProduct("af-2", "Dikloron", "Antiinflamatuvarlar", 87, 6),
      createProduct("af-3", "Etol Fort", "Antiinflamatuvarlar", 104, 14),
      createProduct("af-4", "Naproksen", "Antiinflamatuvarlar", 93, 12),
      createProduct("af-5", "Profenid", "Antiinflamatuvarlar", 118, 8),
      createProduct("af-6", "Diclomec", "Antiinflamatuvarlar", 96, 20),
      createProduct("af-7", "Naprosyn", "Antiinflamatuvarlar", 111, 5),
      createProduct("af-8", "Rantudil", "Antiinflamatuvarlar", 122, 17),
    ],
  },
  {
    id: "women",
    title: "Kadınlar",
    products: [
      createProduct("wm-1", "Demir Takviyesi", "Kadınlar", 135, 18),
      createProduct("wm-2", "Folik Asit", "Kadınlar", 92, 27),
      createProduct("wm-3", "Magnezyum Complex", "Kadınlar", 145, 9),
      createProduct("wm-4", "B12 Sprey", "Kadınlar", 160, 14, { isDiscounted: true }),
      createProduct("wm-5", "Omega 3", "Kadınlar", 199, 22),
      createProduct("wm-6", "Kolajen Toz", "Kadınlar", 245, 11),
      createProduct("wm-7", "Biotin", "Kadınlar", 109, 16),
      createProduct("wm-8", "D Vitamini", "Kadınlar", 88, 31),
    ],
  },
  {
    id: "kids",
    title: "Çocuklar",
    products: [
      createProduct("kd-1", "Çocuk Şurubu", "Çocuklar", 79, 13),
      createProduct("kd-2", "Burun Spreyi Kids", "Çocuklar", 69, 15),
      createProduct("kd-3", "Balık Yağı Çocuk", "Çocuklar", 155, 10),
      createProduct("kd-4", "Vitamin C Gummies", "Çocuklar", 128, 17),
      createProduct("kd-5", "Ateş Ölçer", "Çocuklar", 299, 6),
      createProduct("kd-6", "Çocuk Probiyotik", "Çocuklar", 145, 8),
      createProduct("kd-7", "Bebek Pişik Kremi", "Çocuklar", 102, 19),
      createProduct("kd-8", "Bebek Burun Aspiratörü", "Çocuklar", 210, 7),
    ],
  },
  {
    id: "personal-care",
    title: "Kişisel Bakım",
    products: [
      createProduct("pc-1", "Diş Macunu Sensitive", "Kişisel Bakım", 64, 20),
      createProduct("pc-2", "Ağız Gargarası", "Kişisel Bakım", 112, 9),
      createProduct("pc-3", "Yüz Temizleme Jeli", "Kişisel Bakım", 149, 12),
      createProduct("pc-4", "Nemlendirici Krem", "Kişisel Bakım", 179, 10),
      createProduct("pc-5", "Güneş Kremi SPF50", "Kişisel Bakım", 235, 16, { isDiscounted: true }),
      createProduct("pc-6", "Şampuan", "Kişisel Bakım", 118, 22),
      createProduct("pc-7", "Saç Serumu", "Kişisel Bakım", 205, 8),
      createProduct("pc-8", "Dudak Balmı", "Kişisel Bakım", 58, 25),
    ],
  },
  {
    id: "discounted",
    title: "Kampanyalı Ürünler",
    products: [
      createProduct("dc-1", "Vitamin D3", "Kampanyalı", 79, 30, { isDiscounted: true }),
      createProduct("dc-2", "Cilt Temizleme Köpüğü", "Kampanyalı", 129, 12, { isDiscounted: true }),
      createProduct("dc-3", "Omega 3 60 Kapsül", "Kampanyalı", 169, 9, { isDiscounted: true }),
      createProduct("dc-4", "Magnezyum Tablet", "Kampanyalı", 119, 14, { isDiscounted: true }),
      createProduct("dc-5", "Probiyotik", "Kampanyalı", 155, 10, { isDiscounted: true }),
      createProduct("dc-6", "Göz Damlası", "Kampanyalı", 98, 7, { isDiscounted: true }),
      createProduct("dc-7", "Boğaz Spreyi", "Kampanyalı", 88, 20, { isDiscounted: true }),
      createProduct("dc-8", "Yara Bandı Seti", "Kampanyalı", 44, 33, { isDiscounted: true }),
    ],
  },
  {
    id: "red-prescription",
    title: "Kırmızı Reçete",
    products: [
      createProduct("rr-1", "Kontrollü İlaç A", "Kırmızı Reçete", 450, 3, { requiresPrescription: true }),
      createProduct("rr-2", "Kontrollü İlaç B", "Kırmızı Reçete", 520, 2, { requiresPrescription: true }),
      createProduct("rr-3", "Kontrollü İlaç C", "Kırmızı Reçete", 610, 1, { requiresPrescription: true }),
      createProduct("rr-4", "Kontrollü İlaç D", "Kırmızı Reçete", 480, 4, { requiresPrescription: true }),
      createProduct("rr-5", "Kontrollü İlaç E", "Kırmızı Reçete", 575, 2, { requiresPrescription: true }),
      createProduct("rr-6", "Kontrollü İlaç F", "Kırmızı Reçete", 640, 1, { requiresPrescription: true }),
      createProduct("rr-7", "Kontrollü İlaç G", "Kırmızı Reçete", 490, 3, { requiresPrescription: true }),
      createProduct("rr-8", "Kontrollü İlaç H", "Kırmızı Reçete", 530, 2, { requiresPrescription: true }),
    ],
  },
];