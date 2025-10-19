export type Product = {
  name: string
  price: string
  description: string
  ingredients: string[]
  imageSrc: string
  id?: string
  priceIdr?: number
  category?: "fresh-milk" | "fresh-tea" | "fresh-fruit"
  images?: string[]
  bestSeller?: boolean
  hasCupOptions?: boolean
  hasTopping?: boolean
}

export const products: Record<string, Product> = {
  "choco-hazelnut": {
    name: "Choco Hazelnut",
    price: "Rp10.000",
    description:
      "Perpaduan bubuk premium cokelat hazelnut, yang lembut, menghadirkan rasa manis yang menenangkan di setiap tegukan.",
    ingredients: ["Bubuk cokelat", "bubuk hazelnut", "susu fresh milk", "simple syrup", "susu kental manis"],
    imageSrc: "/coco-hazelnut.jpg",
    id: "choco-hazelnut",
    priceIdr: 10000,
    category: "fresh-milk",
    images: ["/coco-hazelnut.jpg", "/choco-hazelnut-jumbo.jpg"],
    bestSeller: true,
    hasCupOptions: true,
  },
  "fresh-milk-strawberry": {
    name: "Strawberry",
    price: "Rp10.000",
    description: "Perpaduan bubuk stroberi premium dan susu segar menghadirkan rasa manis lembut yang menyegarkan.",
    ingredients: ["Bubuk stroberi", "susu fresh milk", "simple syrup", "susu kental manis"],
    imageSrc: "/strawberry.jpg",
    id: "fresh-milk-strawberry",
    priceIdr: 10000,
    category: "fresh-milk",
    bestSeller: false,
    hasCupOptions: true,
  },
  "fresh-milk-greentea": {
    name: "Green Tea",
    price: "Rp10.000",
    description:
      "Lembutnya bubuk green tea berpadu dengan susu segar menciptakan rasa earthy dan menenangkan di setiap tegukan.",
    ingredients: ["Bubuk green tea", "susu fresh milk", "simple syrup", "susu kental manis"],
    imageSrc: "/greentea.jpg",
    id: "fresh-milk-greentea",
    priceIdr: 10000,
    category: "fresh-milk",
    bestSeller: false,
    hasCupOptions: true,
  },
  "fresh-milk-taro": {
    name: "Taro",
    price: "Rp10.000",
    description:
      "Lembutnya bubuk taro premium berpadu dengan susu segar, menghadirkan cita rasa manis yang ringan dan menenangkan di setiap tegukan.",
    ingredients: ["Bubuk taro", "susu fresh milk", "simple syrup", "susu kental manis"],
    imageSrc: "/taro.jpg",
    id: "fresh-milk-taro",
    priceIdr: 10000,
    category: "fresh-milk",
    bestSeller: true,
    hasCupOptions: true,
  },
  "fresh-milk-redVelvet": {
    name: "Red Velvet",
    price: "Rp10.000",
    description:
      "Rasa lembut dari bubuk red velvet premium berpadu dengan susu segar, menghasilkan sensasi manis dan menenangkan.",
    ingredients: ["Bubuk red velvet", "susu fresh milk", "simple syrup", "susu kental manis"],
    imageSrc: "/red-velvet.jpg",
    id: "fresh-milk-redVelvet",
    priceIdr: 10000,
    category: "fresh-milk",
    bestSeller: false,
    hasCupOptions: true,
  },
  "fresh-milk-silverKing": {
    name: "Silver King",
    price: "Rp10.000",
    description:
      "Rasa khas bubuk Silver King berpadu dengan susu segar menghasilkan cita rasa creamy dan lembut yang elegan.",
    ingredients: ["Bubuk Silver King", "susu fresh milk", "simple syrup", "susu kental manis"],
    imageSrc: "/silver-king.jpg",
    id: "fresh-milk-silverKing",
    priceIdr: 10000,
    category: "fresh-milk",
    bestSeller: true,
    hasCupOptions: true,
  },
  "fresh-milk-thaiTea": {
    name: "Thai Tea",
    price: "Rp10.000",
    description:
      "Kelezatan khas teh Thailand yang berpadu dengan susu segar dan creamer menghadirkan cita rasa manis, creamy, dan sedikit earthy yang menyegarkan.",
    ingredients: ["Larutan teh Thailand", "susu kental manis", "simple syrup", "creamer"],
    imageSrc: "/thai-tea.jpg",
    id: "fresh-milk-thaiTea",
    priceIdr: 10000,
    category: "fresh-milk",
    bestSeller: false,
    hasCupOptions: false,
  },
  "fresh-milk-tiramisu": {
    name: "Tiramisu",
    price: "Rp10.000",
    description:
      "Perpaduan bubuk tiramisu premium dan susu segar menciptakan rasa manis lembut dengan aroma khas kopi dan krim yang menenangkan.",
    ingredients: ["Bubuk tiramisu", "susu fresh milk", "simple syrup", "susu kental manis"],
    imageSrc: "/Tiramisu.jpg",
    id: "fresh-milk-tiramisu",
    priceIdr: 10000,
    category: "fresh-milk",
    bestSeller: false,
    hasCupOptions: true,
  },
  "fresh-milk-coffeeCaramel": {
    name: "Coffee Caramel",
    price: "Rp10.000",
    description: "Kombinasi bubuk kopi, caramel menciptakan rasa manis dengan sedikit pahit yang menenangkan.",
    ingredients: ["Bubuk kopi", "bubuk caramel", "susu fresh milk", "simple syrup", "susu kental manis"],
    imageSrc: "/coffe caramel.jpg",
    id: "fresh-milk-coffeeCaramel",
    priceIdr: 10000,
    category: "fresh-milk",
    bestSeller: false,
    hasCupOptions: true,
  },
  "fresh-tea-mango": {
    name: "Mango",
    price: "Rp10.000",
    description:
      "Rasa manis alami dari bubuk dan sirup mangga berpadu sempurna dengan sensasi segar dari biji selasih dan nata de coco.",
    ingredients: ["Bubuk mangga", "sirup mangga", "simple syrup", "biji selasih", "nata de coco"],
    imageSrc: "/mango.jpg",
    id: "fresh-tea-mango",
    priceIdr: 10000,
    category: "fresh-tea",
    bestSeller: false,
    hasCupOptions: false,
  },
  "fresh-tea-tehThailand": {
    name: "Es Teh Thailand Jumbo",
    price: "Rp5.000",
    description:
      "Perpaduan tiga larutan bubuk teh pilihan yang menciptakan rasa segar dan khas dengan sentuhan manis ringan dari simple syrup.",
    ingredients: ["Tiga larutan teh pilihan", "simple syrup"],
    imageSrc: "/es teh thailand jumbo.jpg",
    id: "fresh-tea-tehThailand",
    priceIdr: 5000,
    category: "fresh-tea",
    bestSeller: false,
    hasCupOptions: false,
  },
  "fresh-tea-lemonTea": {
    name: "Lemon Tea",
    price: "Rp7.000",
    description:
      "Kesegaran lemon yang berpadu dengan teh pilihan memberikan rasa manis-asam yang menyegarkan di setiap tegukan.",
    ingredients: ["Bubuk lemon tea", "simple syrup", "topping jelly"],
    imageSrc: "/lemon tea.jpg",
    id: "fresh-tea-lemonTea",
    priceIdr: 7000,
    category: "fresh-tea",
    bestSeller: false,
    hasCupOptions: true,
  },
  "durian-kocok-medium": {
    name: "Durian Kocok Medium",
    price: "Rp8.000",
    description:
      "Rasa legit durian berpadu lembut dengan susu, menghadirkan sensasi manis khas buah tropis yang creamy dan segar.",
    ingredients: ["Daging durian asli", "susu kental manis"],
    imageSrc: "/durian-origina-kecil-besar.png",
    id: "durian-kocok-medium",
    priceIdr: 8000,
    category: "fresh-fruit",
    bestSeller: false,
    hasCupOptions: false,
  },
  "durian-kocok-jumbo": {
    name: "Durian Kocok Jumbo",
    price: "Rp9.000",
    description: "Porsi lebih besar dengan rasa durian yang kuat dan tekstur lembut cocok untuk pecinta durian sejati.",
    ingredients: ["Daging durian asli", "susu kental manis"],
    imageSrc: "/durian-origina-kecil-besar.png",
    id: "durian-kocok-jumbo",
    priceIdr: 9000,
    category: "fresh-fruit",
    bestSeller: false,
    hasCupOptions: false,
  },
  "durian-kocok-toping": {
    name: "Durian Kocok + Topping",
    price: "Rp14.000",
    description: "Durian creamy dengan sentuhan topping pilihan yang memperkaya cita rasa.",
    ingredients: ["Daging durian asli", "susu kental manis"],
    imageSrc: "/durian-top-jumbo-toping.png",
    id: "durian-kocok-toping",
    priceIdr: 14000,
    category: "fresh-fruit",
    bestSeller: false,
    hasCupOptions: false,
    hasTopping: true,
  },
  "alpukat-kocok-kecil": {
    name: "Alpukat Kocok (Kecil)",
    price: "Rp6.000",
    description: "Rasa lembut alpukat asli berpadu manisnya susu, segar dinikmati kapan saja.",
    ingredients: ["Daging alpukat asli", "susu kental manis"],
    imageSrc: "/alpukat-kceil.jpg",
    id: "alpukat-kocok-kecil",
    priceIdr: 6000,
    category: "fresh-fruit",
    bestSeller: false,
    hasCupOptions: false,
  },
  "alpukat-kocok-jumbo": {
    name: "Alpukat Kocok (Jumbo)",
    price: "Rp11.000",
    description: "Tekstur creamy dengan cita rasa alpukat yang lebih tebal dan memanjakan lidah.",
    ingredients: ["Daging alpukat asli", "susu kental manis"],
    imageSrc: "/alpukat-jumbo.jpg",
    id: "alpukat-kocok-jumbo",
    priceIdr: 11000,
    category: "fresh-fruit",
    bestSeller: false,
    hasCupOptions: false,
  },
  "alpukat-kocok-toping": {
    name: "Alpukat Kocok + Topping",
    price: "Rp15.000",
    description: "Perpaduan lembut alpukat dengan topping favorit, menghasilkan rasa manis dan gurih yang seimbang.",
    ingredients: ["Daging alpukat asli", "susu kental manis"],
    imageSrc: "/alpukat-toping.jpg",
    id: "alpukat-kocok-toping",
    priceIdr: 15000,
    category: "fresh-fruit",
    bestSeller: false,
    hasCupOptions: false,
    hasTopping: true,
  },
  "alpukat-durian-kocok": {
    name: "Alpukat Durian Kocok (Kecil)",
    price: "Rp9.000",
    description:
      "Campuran alpukat dan durian menciptakan cita rasa unik, creamy, manis, dan autentik khas buah tropis Indonesia.",
    ingredients: ["Daging durian asli", "daging alpukat segar", "susu kental manis"],
    imageSrc: "/alpukat-durian.jpg",
    id: "alpukat-durian-kocok",
    priceIdr: 9000,
    category: "fresh-fruit",
    bestSeller: false,
    hasCupOptions: false,
  },
  "alpukat-durian-kocok-jumbo": {
    name: "Alpukat Durian Kocok (Jumbo)",
    price: "Rp14.000",
    description: "Paduan sempurna alpukat lembut dan durian legit dalam porsi besar, nikmat dan mengenyangkan.",
    ingredients: ["Daging durian asli", "daging alpukat segar", "susu kental manis"],
    imageSrc: "/alpukat-durian.jpg",
    id: "alpukat-durian-kocok-jumbo",
    priceIdr: 14000,
    category: "fresh-fruit",
    bestSeller: false,
    hasCupOptions: false,
  },
  "alpukat-durian-kocok-toping": {
    name: "Alpukat Durian Kocok + Topping",
    price: "Rp19.000",
    description:
      "Perpaduan antara daging durian asli dan daging alpukat segar yang creamy, diperkaya dengan topping pilihan seperti es krim, keju, dan tambahan durian.",
    ingredients: ["Daging durian asli", "daging alpukat segar", "susu kental manis"],
    imageSrc: "/alpukat-durian.jpg",
    id: "alpukat-durian-kocok-toping",
    priceIdr: 19000,
    category: "fresh-fruit",
    bestSeller: false,
    hasCupOptions: false,
    hasTopping: true,
  },
}

Object.entries(products).forEach(([slug, p]) => {
  p.id ??= slug
  if (p.priceIdr == null) {
    const digits = (p.price || "").replace(/[^\d]/g, "")
    const parsed = digits ? Number(digits) : 0
    p.priceIdr = parsed && parsed < 1000 ? parsed * 1000 : parsed
  }
})
