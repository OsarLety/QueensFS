/**
 * Fashion Star — Motor de Recomendaciones
 * Algoritmo híbrido: favoritos + carrito + historial + popularidad
 */

export interface RecommendableProduct {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  badge?: string | null;
  score?: number;
}

export interface ProductSignal {
  id: number;
  category: string;
  price: number;
}

// ── Helper: sustituye .includes() para evitar error TS2550 ───────────────────
function inArray<T>(arr: T[], val: T): boolean {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === val) return true;
  }
  return false;
}

function countCategory(arr: Array<{ category: string }>, cat: string): number {
  let n = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].category === cat) n++;
  }
  return n;
}

// ── Catálogo ─────────────────────────────────────────────────────────────────
export const ALL_PRODUCTS: RecommendableProduct[] = [
  {
    id: 101,
    name: "Vestido Floral Estampado",
    category: "vestidos",
    price: 32800,
    image:
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80",
    badge: "Nuevo",
  },
  {
    id: 102,
    name: "Blusa Elegante de Seda",
    category: "vestidos",
    price: 26200,
    image:
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80",
  },
  {
    id: 103,
    name: "Vestido Noche Milano",
    category: "vestidos",
    price: 78500,
    image:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&q=80",
    badge: "Premium",
  },
  {
    id: 104,
    name: "Falda Midi Plisada",
    category: "vestidos",
    price: 22900,
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80",
  },
  {
    id: 201,
    name: "Tacon Suede Paris",
    category: "zapatos",
    price: 108200,
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80",
  },
  {
    id: 202,
    name: "Sandalia Premium Gold",
    category: "zapatos",
    price: 65500,
    image:
      "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=600&q=80",
    badge: "Nuevo",
  },
  {
    id: 203,
    name: "Botin Chelsea Cuero",
    category: "zapatos",
    price: 89200,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
  },
  {
    id: 301,
    name: "Bolso Cuero Florencia",
    category: "accesorios",
    price: 141000,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
  },
  {
    id: 302,
    name: "Cinturon Trenzado Gold",
    category: "accesorios",
    price: 29500,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
  },
  {
    id: 303,
    name: "Gafas de Sol Nero",
    category: "accesorios",
    price: 84600,
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80",
  },
  {
    id: 304,
    name: "Panuelo Seda Parisino",
    category: "accesorios",
    price: 19700,
    image:
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&q=80",
    badge: "-15%",
  },
  {
    id: 401,
    name: "Reloj Minimalist Gold",
    category: "relojes",
    price: 58400,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    badge: "Nuevo",
  },
  {
    id: 402,
    name: "Reloj Clasico Plateado",
    category: "relojes",
    price: 94800,
    image:
      "https://images.unsplash.com/photo-1585123334904-845d60e97b29?w=600&q=80",
  },
  {
    id: 403,
    name: "Smartwatch Obsidian",
    category: "relojes",
    price: 157300,
    image:
      "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&q=80",
    badge: "Premium",
  },
  {
    id: 501,
    name: "Perfume Essence Noir",
    category: "fragancias",
    price: 49200,
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80",
  },
  {
    id: 502,
    name: "Eau de Parfum Blanche",
    category: "fragancias",
    price: 72100,
    image:
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80",
    badge: "Nuevo",
  },
  {
    id: 503,
    name: "Colonia Amberwood",
    category: "fragancias",
    price: 38900,
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80",
  },
  {
    id: 601,
    name: "Blazer Lino Natural",
    category: "ropa-mujer",
    price: 93100,
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4e5a?w=600&q=80",
  },
  {
    id: 602,
    name: "Top Crop Premium",
    category: "ropa-mujer",
    price: 18700,
    image:
      "https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?w=600&q=80",
  },
  {
    id: 603,
    name: "Pantalon Palazzo Seda",
    category: "ropa-mujer",
    price: 45800,
    image:
      "https://images.unsplash.com/photo-1560243563-062bfc001d68?w=600&q=80",
  },
  {
    id: 701,
    name: "Collar Dorado Minimal",
    category: "joyeria",
    price: 36100,
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80",
    badge: "-20%",
  },
  {
    id: 702,
    name: "Pendientes Perla Clasica",
    category: "joyeria",
    price: 52400,
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80",
  },
  {
    id: 703,
    name: "Pulsera Oro 18K",
    category: "joyeria",
    price: 118600,
    image:
      "https://images.unsplash.com/photo-1573408301185-9519bf3b6a1c?w=600&q=80",
    badge: "Premium",
  },
];

// ── Historial ─────────────────────────────────────────────────────────────────
export function trackCategoryView(category: string): void {
  try {
    const raw = localStorage.getItem("fs_viewed_categories");
    const prev: string[] = raw ? (JSON.parse(raw) as string[]) : [];
    const filtered: string[] = [];
    for (let i = 0; i < prev.length; i++) {
      if (prev[i] !== category) filtered.push(prev[i]);
    }
    const updated = [category].concat(filtered).slice(0, 10);
    localStorage.setItem("fs_viewed_categories", JSON.stringify(updated));
  } catch (_) {
    /* silencioso */
  }
}

function getViewedCategories(): string[] {
  try {
    const raw = localStorage.getItem("fs_viewed_categories");
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch (_) {
    return [];
  }
}

// ── Puntuacion ────────────────────────────────────────────────────────────────
function scoreProduct(
  product: RecommendableProduct,
  favoriteIds: number[],
  favorites: Array<{ category: string }>,
  cartItems: Array<{ category: string }>,
  cartPrices: number[],
  viewedCategories: string[]
): number {
  if (inArray(favoriteIds, product.id)) return -999;

  let score = 0;

  if (product.badge === "Nuevo") score += 8;
  if (product.badge === "Premium") score += 5;
  if (product.badge != null && product.badge.charAt(0) === "-") score += 12;

  score += countCategory(favorites, product.category) * 40;
  score += countCategory(cartItems, product.category) * 30;

  let viewIdx = -1;
  for (let i = 0; i < viewedCategories.length; i++) {
    if (viewedCategories[i] === product.category) {
      viewIdx = i;
      break;
    }
  }
  if (viewIdx !== -1) score += Math.max(20 - viewIdx * 3, 5);

  if (cartPrices.length > 0) {
    let sum = 0;
    for (let i = 0; i < cartPrices.length; i++) sum += cartPrices[i];
    const avg = sum / cartPrices.length;
    const diff = Math.abs(product.price - avg) / avg;
    if (diff <= 0.3) score += 10;
    else if (diff <= 0.6) score += 5;
  }

  const seed = (product.id * 9301 + 49297) % 233280;
  score += (seed / 233280) * 5;

  return score;
}

// ── API publica ───────────────────────────────────────────────────────────────
export function getRecommendations(
  favorites: ProductSignal[],
  cartItems: ProductSignal[],
  limit: number
): RecommendableProduct[] {
  const favoriteIds: number[] = [];
  for (let i = 0; i < favorites.length; i++) favoriteIds.push(favorites[i].id);

  const cartPrices: number[] = [];
  for (let i = 0; i < cartItems.length; i++)
    cartPrices.push(cartItems[i].price);

  const viewedCategories = getViewedCategories();
  const hasSignals =
    favoriteIds.length > 0 ||
    cartItems.length > 0 ||
    viewedCategories.length > 0;

  const result: RecommendableProduct[] = [];
  for (let i = 0; i < ALL_PRODUCTS.length; i++) {
    const p = ALL_PRODUCTS[i];
    if (inArray(favoriteIds, p.id)) continue;
    const s = hasSignals
      ? scoreProduct(
          p,
          favoriteIds,
          favorites,
          cartItems,
          cartPrices,
          viewedCategories
        )
      : (p.badge ? 20 : 10) + ((p.id * 7) % 15);
    result.push({
      id: p.id,
      name: p.name,
      category: p.category,
      price: p.price,
      image: p.image,
      badge: p.badge,
      score: s,
    });
  }

  result.sort(function (a, b) {
    return (b.score || 0) - (a.score || 0);
  });
  return result.slice(0, limit);
}

export function getRecommendationReason(
  product: RecommendableProduct,
  favorites: ProductSignal[],
  cartItems: ProductSignal[]
): string {
  for (let i = 0; i < cartItems.length; i++) {
    if (cartItems[i].category === product.category)
      return "Porque esta en tu carrito";
  }
  for (let i = 0; i < favorites.length; i++) {
    if (favorites[i].category === product.category)
      return "Basado en tus favoritos";
  }
  if (product.badge === "Nuevo") return "Recien llegado";
  if (product.badge === "Premium") return "Seleccion premium";
  if (product.badge != null && product.badge.charAt(0) === "-")
    return "Oferta especial";
  return "Tendencia del momento";
}
