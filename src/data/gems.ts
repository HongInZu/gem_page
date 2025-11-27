import { Gem, CategoryInfo } from '../types/gem';

export const categories: CategoryInfo[] = [
  {
    id: 'ruby',
    name: '紅寶石',
    nameEn: 'Ruby',
    icon: '💎',
    description: '象徵熱情與愛情的珍貴寶石'
  },
  {
    id: 'sapphire',
    name: '藍寶石',
    nameEn: 'Sapphire',
    icon: '💠',
    description: '代表智慧與高貴的經典寶石'
  },
  {
    id: 'emerald',
    name: '祖母綠',
    nameEn: 'Emerald',
    icon: '🟢',
    description: '自然之美的極致展現'
  },
  {
    id: 'diamond',
    name: '鑽石',
    nameEn: 'Diamond',
    icon: '💍',
    description: '永恆璀璨的極致選擇'
  },
  {
    id: 'jade',
    name: '翡翠',
    nameEn: 'Jade',
    icon: '🌿',
    description: '東方文化中最珍貴的瑰寶'
  },
  {
    id: 'pearl',
    name: '珍珠',
    nameEn: 'Pearl',
    icon: '⚪',
    description: '來自海洋的溫潤珍寶'
  }
];

export const gems: Gem[] = [
  // 紅寶石 Ruby
  {
    id: 'ruby-001',
    name: '緬甸鴿血紅寶石',
    nameEn: 'Burma Pigeon Blood Ruby',
    category: 'ruby',
    price: 2850000,
    originalPrice: 3200000,
    carat: 3.25,
    cut: 'oval',
    clarity: 'VVS1',
    color: '鴿血紅',
    colorGrade: 'Vivid Red',
    origin: '緬甸',
    certification: 'GRS',
    imageUrl: 'https://images.unsplash.com/photo-1551122087-f99a4f5889d2?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1551122087-f99a4f5889d2?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1583937443566-6537a0a85d43?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=800&fit=crop'
    ],
    description: '這顆稀有的緬甸鴿血紅寶石展現出最純淨、最飽和的紅色，被公認為紅寶石中的極品。其獨特的螢光效果使色彩更加生動，是收藏家夢寐以求的珍品。',
    features: ['GRS認證鴿血紅', '無燒處理', '極高淨度', '稀有產地'],
    isNew: false,
    isSale: true,
    stock: 1
  },
  {
    id: 'ruby-002',
    name: '莫三比克紅寶石',
    nameEn: 'Mozambique Ruby',
    category: 'ruby',
    price: 980000,
    carat: 2.15,
    cut: 'cushion',
    clarity: 'VS1',
    color: '濃紅色',
    colorGrade: 'Intense Red',
    origin: '莫三比克',
    certification: 'GIA',
    imageUrl: 'https://images.unsplash.com/photo-1583937443566-6537a0a85d43?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1583937443566-6537a0a85d43?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1551122087-f99a4f5889d2?w=800&h=800&fit=crop'
    ],
    description: '來自非洲莫三比克的優質紅寶石，色澤濃郁均勻，火彩絕佳。墊形切工完美展現其內在美感。',
    features: ['GIA認證', '優質火彩', '均勻色澤'],
    isNew: true,
    isSale: false,
    stock: 2
  },
  {
    id: 'ruby-003',
    name: '泰國紅寶石戒指',
    nameEn: 'Thailand Ruby Ring',
    category: 'ruby',
    price: 450000,
    originalPrice: 520000,
    carat: 1.58,
    cut: 'round',
    clarity: 'VS2',
    color: '正紅色',
    origin: '泰國',
    certification: 'GIA',
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=800&fit=crop'
    ],
    description: '經典圓形切工泰國紅寶石，配以18K白金鑲嵌，適合日常佩戴的優雅之選。',
    features: ['18K白金鑲嵌', '日常佩戴適用', '經典設計'],
    isNew: false,
    isSale: true,
    stock: 3
  },

  // 藍寶石 Sapphire
  {
    id: 'sapphire-001',
    name: '克什米爾藍寶石',
    nameEn: 'Kashmir Sapphire',
    category: 'sapphire',
    price: 5200000,
    carat: 4.82,
    cut: 'cushion',
    clarity: 'VVS2',
    color: '矢車菊藍',
    colorGrade: 'Royal Blue',
    origin: '克什米爾',
    certification: 'SSEF',
    imageUrl: 'https://images.unsplash.com/photo-1615655406736-b37c4fabf923?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1615655406736-b37c4fabf923?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?w=800&h=800&fit=crop'
    ],
    description: '極為罕見的克什米爾藍寶石，展現出獨特的「絲絨般」光澤。矢車菊藍色被譽為藍寶石中最高貴的色彩，此寶石堪稱博物館級珍品。',
    features: ['SSEF認證', '克什米爾產地', '無燒處理', '絲絨光澤'],
    isNew: false,
    isSale: false,
    stock: 1
  },
  {
    id: 'sapphire-002',
    name: '斯里蘭卡藍寶石',
    nameEn: 'Ceylon Sapphire',
    category: 'sapphire',
    price: 1680000,
    originalPrice: 1880000,
    carat: 3.15,
    cut: 'oval',
    clarity: 'VS1',
    color: '皇家藍',
    colorGrade: 'Vivid Blue',
    origin: '斯里蘭卡',
    certification: 'GRS',
    imageUrl: 'https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1615655406736-b37c4fabf923?w=800&h=800&fit=crop'
    ],
    description: '來自錫蘭的頂級藍寶石，皇家藍色彩飽和度極高，橢圓形切工完美展現其璀璨光芒。',
    features: ['GRS認證皇家藍', '高飽和度', '優質切工'],
    isNew: true,
    isSale: true,
    stock: 1
  },
  {
    id: 'sapphire-003',
    name: '馬達加斯加藍寶石',
    nameEn: 'Madagascar Sapphire',
    category: 'sapphire',
    price: 720000,
    carat: 2.08,
    cut: 'emerald',
    clarity: 'VS2',
    color: '深藍色',
    origin: '馬達加斯加',
    certification: 'GIA',
    imageUrl: 'https://images.unsplash.com/photo-1586187543548-b13da6926952?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1586187543548-b13da6926952?w=800&h=800&fit=crop'
    ],
    description: '祖母綠切工的馬達加斯加藍寶石，展現深邃神秘的藍色，適合追求獨特風格的收藏家。',
    features: ['獨特祖母綠切工', '深邃色彩', '現代感設計'],
    isNew: false,
    isSale: false,
    stock: 2
  },

  // 祖母綠 Emerald
  {
    id: 'emerald-001',
    name: '哥倫比亞祖母綠',
    nameEn: 'Colombian Emerald',
    category: 'emerald',
    price: 3850000,
    carat: 5.23,
    cut: 'emerald',
    clarity: 'VS1',
    color: '純正綠',
    colorGrade: 'Vivid Green',
    origin: '哥倫比亞',
    certification: 'Gübelin',
    imageUrl: 'https://images.unsplash.com/photo-1567591370504-80c2e0c7aea4?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1567591370504-80c2e0c7aea4?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1574870111867-089730e5a72b?w=800&h=800&fit=crop'
    ],
    description: '頂級哥倫比亞祖母綠，產自著名的穆佐礦區。其獨特的「花園」內含物為寶石增添了獨特魅力，純正的綠色令人心曠神怡。',
    features: ['Gübelin認證', '穆佐礦區', '微油處理', '收藏級'],
    isNew: false,
    isSale: false,
    stock: 1
  },
  {
    id: 'emerald-002',
    name: '贊比亞祖母綠',
    nameEn: 'Zambian Emerald',
    category: 'emerald',
    price: 1280000,
    originalPrice: 1450000,
    carat: 2.86,
    cut: 'oval',
    clarity: 'VS2',
    color: '深綠色',
    colorGrade: 'Intense Green',
    origin: '贊比亞',
    certification: 'GIA',
    imageUrl: 'https://images.unsplash.com/photo-1574870111867-089730e5a72b?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1574870111867-089730e5a72b?w=800&h=800&fit=crop'
    ],
    description: '贊比亞祖母綠以其獨特的藍綠色調著稱，此寶石展現出深沉而神秘的綠色，極為迷人。',
    features: ['GIA認證', '獨特藍綠調', '高透明度'],
    isNew: true,
    isSale: true,
    stock: 2
  },
  {
    id: 'emerald-003',
    name: '巴西祖母綠吊墜',
    nameEn: 'Brazilian Emerald Pendant',
    category: 'emerald',
    price: 680000,
    carat: 1.92,
    cut: 'pear',
    clarity: 'SI1',
    color: '翠綠色',
    origin: '巴西',
    certification: 'GIA',
    imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=800&fit=crop'
    ],
    description: '梨形切工的巴西祖母綠，搭配精緻的18K黃金吊墜設計，優雅大方。',
    features: ['18K黃金鑲嵌', '梨形切工', '日常優雅'],
    isNew: false,
    isSale: false,
    stock: 3
  },

  // 鑽石 Diamond
  {
    id: 'diamond-001',
    name: '頂級圓形鑽石',
    nameEn: 'Premium Round Diamond',
    category: 'diamond',
    price: 4500000,
    carat: 3.01,
    cut: 'round',
    clarity: 'IF',
    color: 'D',
    colorGrade: 'D Color',
    origin: '南非',
    certification: 'GIA',
    imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1586882829491-b81178aa622e?w=800&h=800&fit=crop'
    ],
    description: '完美的3克拉D色內部無瑕圓形明亮式切工鑽石，展現極致的火彩與閃爍。三倍優秀切工，是訂婚戒指的理想之選。',
    features: ['GIA認證', 'D色IF淨度', '3EX切工', '無螢光'],
    isNew: false,
    isSale: false,
    stock: 1
  },
  {
    id: 'diamond-002',
    name: '公主方形鑽石',
    nameEn: 'Princess Cut Diamond',
    category: 'diamond',
    price: 2280000,
    originalPrice: 2580000,
    carat: 2.15,
    cut: 'princess',
    clarity: 'VVS1',
    color: 'E',
    colorGrade: 'E Color',
    origin: '波札那',
    certification: 'GIA',
    imageUrl: 'https://images.unsplash.com/photo-1586882829491-b81178aa622e?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1586882829491-b81178aa622e?w=800&h=800&fit=crop'
    ],
    description: '現代感十足的公主方形切工鑽石，E色VVS1淨度，閃耀奪目。獨特的幾何美感深受年輕藏家喜愛。',
    features: ['GIA認證', '現代設計', '優質切工'],
    isNew: true,
    isSale: true,
    stock: 2
  },
  {
    id: 'diamond-003',
    name: '心形粉紅鑽石',
    nameEn: 'Heart Shape Pink Diamond',
    category: 'diamond',
    price: 8800000,
    carat: 1.52,
    cut: 'heart',
    clarity: 'VS2',
    color: '粉紅色',
    colorGrade: 'Fancy Pink',
    origin: '澳洲',
    certification: 'GIA',
    imageUrl: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&h=800&fit=crop'
    ],
    description: '極為稀有的澳洲阿蓋爾礦區粉紅鑽石，心形切工浪漫至極。隨著阿蓋爾礦區關閉，此類鑽石更顯珍貴。',
    features: ['GIA認證', '阿蓋爾礦區', '投資級', '稀有粉紅'],
    isNew: false,
    isSale: false,
    stock: 1
  },

  // 翡翠 Jade
  {
    id: 'jade-001',
    name: '帝王綠翡翠',
    nameEn: 'Imperial Green Jadeite',
    category: 'jade',
    price: 6800000,
    carat: 15.8,
    cut: 'oval',
    clarity: 'IF',
    color: '帝王綠',
    colorGrade: 'Imperial Green',
    origin: '緬甸',
    certification: 'NGTC',
    imageUrl: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=800&h=800&fit=crop'
    ],
    description: '頂級緬甸帝王綠翡翠，色澤純正濃郁，質地細膩如玻璃種，通透感極佳。此等品質的翡翠在市場上極為罕見。',
    features: ['NGTC認證', '玻璃種', 'A貨天然', '帝王綠'],
    isNew: false,
    isSale: false,
    stock: 1
  },
  {
    id: 'jade-002',
    name: '冰種翡翠手鐲',
    nameEn: 'Icy Jadeite Bangle',
    category: 'jade',
    price: 1880000,
    originalPrice: 2100000,
    carat: 58.5,
    cut: 'round',
    clarity: 'VS1',
    color: '淡綠色',
    colorGrade: 'Light Green',
    origin: '緬甸',
    certification: 'NGTC',
    imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=800&fit=crop'
    ],
    description: '優質冰種翡翠手鐲，通透如冰，帶有淡雅的綠色飄花。圓條設計，佩戴舒適，是傳承之選。',
    features: ['NGTC認證', '冰種質地', '圓條設計', '飄花'],
    isNew: true,
    isSale: true,
    stock: 2
  },
  {
    id: 'jade-003',
    name: '紫羅蘭翡翠吊墜',
    nameEn: 'Lavender Jadeite Pendant',
    category: 'jade',
    price: 520000,
    carat: 8.2,
    cut: 'pear',
    clarity: 'VS2',
    color: '紫羅蘭',
    colorGrade: 'Lavender',
    origin: '緬甸',
    certification: 'NGTC',
    imageUrl: 'https://images.unsplash.com/photo-1589128777073-263566ae5e4d?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1589128777073-263566ae5e4d?w=800&h=800&fit=crop'
    ],
    description: '夢幻紫羅蘭色翡翠吊墜，色彩浪漫迷人，質地糯冰。搭配18K金鑲嵌鑽石，華麗典雅。',
    features: ['NGTC認證', '紫羅蘭色', '18K金鑲嵌', '糯冰種'],
    isNew: false,
    isSale: false,
    stock: 3
  },

  // 珍珠 Pearl
  {
    id: 'pearl-001',
    name: '南洋金珠項鍊',
    nameEn: 'South Sea Gold Pearl Necklace',
    category: 'pearl',
    price: 1250000,
    carat: 180,
    cut: 'round',
    clarity: 'IF',
    color: '金色',
    colorGrade: 'Deep Gold',
    origin: '菲律賓',
    certification: 'GIA',
    imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=800&fit=crop'
    ],
    description: '頂級南洋金珠項鍊，由33顆11-14mm濃金色珍珠組成，顆顆圓潤光滑，光澤強烈。18K金扣頭，奢華尊貴。',
    features: ['GIA認證', '濃金色', '11-14mm', '33顆'],
    isNew: false,
    isSale: false,
    stock: 1
  },
  {
    id: 'pearl-002',
    name: '大溪地黑珍珠',
    nameEn: 'Tahitian Black Pearl',
    category: 'pearl',
    price: 380000,
    originalPrice: 450000,
    carat: 45,
    cut: 'round',
    clarity: 'VVS1',
    color: '孔雀綠',
    colorGrade: 'Peacock',
    origin: '大溪地',
    certification: 'GIA',
    imageUrl: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&h=800&fit=crop'
    ],
    description: '神秘迷人的大溪地黑珍珠，展現獨特的孔雀綠光暈。13mm正圓形，無瑕完美，是珍珠愛好者的必藏之選。',
    features: ['GIA認證', '孔雀綠光暈', '13mm正圓', '無瑕'],
    isNew: true,
    isSale: true,
    stock: 4
  },
  {
    id: 'pearl-003',
    name: '日本Akoya珍珠耳環',
    nameEn: 'Japanese Akoya Pearl Earrings',
    category: 'pearl',
    price: 68000,
    carat: 12,
    cut: 'round',
    clarity: 'VS1',
    color: '白色',
    colorGrade: 'White Rose',
    origin: '日本',
    certification: 'JAPAN PA',
    imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=800&fit=crop'
    ],
    description: '經典日本Akoya珍珠耳環，7-7.5mm正圓，呈現優雅的粉白光澤。18K白金耳針，適合各種場合佩戴。',
    features: ['日本認證', '粉白光澤', '7-7.5mm', '18K白金'],
    isNew: false,
    isSale: false,
    stock: 8
  }
];

export const getGemById = (id: string): Gem | undefined => {
  return gems.find(gem => gem.id === id);
};

export const getGemsByCategory = (category: string): Gem[] => {
  if (category === 'all') return gems;
  return gems.filter(gem => gem.category === category);
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('zh-TW', {
    style: 'currency',
    currency: 'TWD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};
