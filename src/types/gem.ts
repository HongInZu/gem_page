export type GemCategory =
  | 'ruby'      // 紅寶石
  | 'sapphire'  // 藍寶石
  | 'emerald'   // 祖母綠
  | 'diamond'   // 鑽石
  | 'jade'      // 翡翠
  | 'pearl';    // 珍珠

export type GemCut =
  | 'round'     // 圓形
  | 'princess'  // 公主方形
  | 'cushion'   // 墊形
  | 'oval'      // 橢圓形
  | 'emerald'   // 祖母綠形
  | 'pear'      // 梨形
  | 'heart'     // 心形
  | 'marquise'; // 橄欖形

export type GemClarity =
  | 'FL'    // Flawless
  | 'IF'    // Internally Flawless
  | 'VVS1'  // Very Very Slightly Included 1
  | 'VVS2'  // Very Very Slightly Included 2
  | 'VS1'   // Very Slightly Included 1
  | 'VS2'   // Very Slightly Included 2
  | 'SI1'   // Slightly Included 1
  | 'SI2';  // Slightly Included 2

export type SortOption =
  | 'price-asc'
  | 'price-desc'
  | 'carat-asc'
  | 'carat-desc'
  | 'newest';

export interface Gem {
  id: string;
  name: string;
  nameEn: string;
  category: GemCategory;
  price: number;
  originalPrice?: number;
  carat: number;
  cut: GemCut;
  clarity: GemClarity;
  color: string;
  colorGrade?: string;
  origin: string;
  certification: string;
  imageUrl: string;
  images: string[];
  description: string;
  features: string[];
  isNew?: boolean;
  isSale?: boolean;
  stock: number;
}

export interface CategoryInfo {
  id: GemCategory;
  name: string;
  nameEn: string;
  icon: string;
  description: string;
}

export interface FilterState {
  category: GemCategory | 'all';
  priceRange: [number, number] | null;
  caratRange: [number, number] | null;
  cut: GemCut | 'all';
  sortBy: SortOption;
}
