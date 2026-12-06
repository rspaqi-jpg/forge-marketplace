export type Product = { id: number; name: string; creator: string; price: number; category: string; image: string; tag?: string };
export const products: Product[] = [
 { id: 1, name: "Midnight Signal Tee", creator: "Nora Studio", price: 34, category: "Apparel", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900", tag: "BESTSELLER" },
 { id: 2, name: "Abstract Forms Pack", creator: "Milo Works", price: 18, category: "Digital", image: "https://images.unsplash.com/photo-1550859492-d5da9d8e45f3?w=900", tag: "NEW DROP" },
 { id: 3, name: "Heavyweight Essential", creator: "Common Thread", price: 42, category: "Apparel", image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=900" },
 { id: 4, name: "Creator Portfolio Kit", creator: "Studio North", price: 26, category: "Digital", image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=900" }
];
export const creators = [
 { name: "Nora Studio", handle: "@norastudio", sales: "2.4k", specialty: "Graphic apparel", avatar: "N" },
 { name: "Milo Works", handle: "@miloworks", sales: "1.8k", specialty: "Digital design", avatar: "M" },
 { name: "Studio North", handle: "@studionorth", sales: "980", specialty: "Templates & UI", avatar: "S" }
];