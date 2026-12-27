// Go Go Gorgeous catalogue — real product names, prices (BDT) and photos
// taken from gogogorgeous.com.bd (Trending Now / New Arrival / Skincare
// listings, checked 2026-12-26). No invented ratings or discounts.
export type Category = "Makeup" | "Lips" | "Skincare" | "K-Beauty";
export type Product = {
  id: string;
  brand: string;
  name: string;
  cat: Category;
  price: number;
  priceNote?: string;
  img: string;
  badge?: "Trending" | "New" | "Best Seller";
  bg: string;
  desc: string;
  tags: string[];
  photo?: boolean; // full-scene photo (not a cutout)
};

const BG = [
  "linear-gradient(150deg,#fde8e0,#f6cdbd)",
  "linear-gradient(150deg,#fbe3ec,#f3c3d2)",
  "linear-gradient(150deg,#fdf3e3,#f0dcb8)",
  "linear-gradient(150deg,#f3e8f7,#dec9ec)",
  "linear-gradient(150deg,#e6f2ec,#c4e0d2)",
  "linear-gradient(150deg,#fdeae2,#f5c6b3)",
];

export const PRODUCTS: Product[] = [
  { id:"ct-foundation", brand:"Charlotte Tilbury", name:"Airbrush Flawless Foundation 30ml", cat:"Makeup", price:9250,
    img:"/assets/gg/ct-foundation.webp", badge:"Best Seller", bg:BG[2],
    desc:"The award-winning, full-coverage, weightless foundation for an airbrush-effect, natural matte finish that lasts all day.",
    tags:["foundation","full coverage","matte","base"] },
  { id:"ct-lipstick", brand:"Charlotte Tilbury", name:"Matte Revolution Lipstick", cat:"Lips", price:5250,
    img:"/assets/gg/ct-lipstick.webp", photo:true, badge:"Trending", bg:BG[1],
    desc:"The iconic matte lipstick with a soft, buildable finish — the shade wardrobe every makeup bag deserves.",
    tags:["lipstick","matte","pillow talk"] },
  { id:"elf-lip-liner", brand:"e.l.f.", name:"Cream Glide Lip Liner", cat:"Lips", price:750,
    img:"/assets/gg/elf-lip-liner.webp", badge:"Trending", bg:BG[1],
    desc:"The perfect pencil lip liner to pair up with your favourite lipstick — creamy glide, precise line.",
    tags:["lip liner","pencil"] },
  { id:"elf-lip-oil", brand:"e.l.f.", name:"Glow Reviver Lip Oil", cat:"Lips", price:1650,
    img:"/assets/gg/elf-lip-oil.webp", badge:"Trending", bg:BG[0],
    desc:"A glossy, nourishing lip oil that revives lips with shine and a wash of colour.",
    tags:["lip oil","gloss","shine"] },
  { id:"elf-halo-filter", brand:"e.l.f.", name:"Halo Glow Liquid Filter 31.5ml", cat:"Makeup", price:2850,
    img:"/assets/gg/elf-halo-filter.webp", badge:"Trending", bg:BG[2],
    desc:"The internet-famous glow booster — wear alone, under or over makeup for a soft-focus radiant finish.",
    tags:["glow","primer","radiant","filter"] },
  { id:"maybelline-age-rewind", brand:"Maybelline", name:"Instant Age Rewind Eraser Concealer 6ml", cat:"Makeup", price:2050,
    img:"/assets/gg/maybelline-age-rewind.webp", badge:"Trending", bg:BG[0],
    desc:"The cult multi-use concealer that erases dark circles and brightens the under-eye in seconds.",
    tags:["concealer","under eye","dark circle"] },
  { id:"sheglam-concealer", brand:"Sheglam", name:"Perfect Skin High Coverage Concealer 4.5g", cat:"Makeup", price:1350,
    img:"/assets/gg/sheglam-concealer.webp", badge:"Trending", bg:BG[3],
    desc:"High coverage with a skin-like finish — covers, corrects and stays comfortable all day.",
    tags:["concealer","full coverage"] },
  { id:"ct-setting-spray", brand:"Charlotte Tilbury", name:"Airbrush Flawless Setting Spray 100ml", cat:"Makeup", price:7250,
    img:"/assets/gg/ct-setting-spray.webp", badge:"Best Seller", bg:BG[2],
    desc:"Locks makeup in place with a flawless, airbrushed finish — no melting, no fading.",
    tags:["setting spray","fixing"] },
  { id:"nyx-concealer", brand:"NYX", name:"Can't Stop Won't Stop Concealer 3.5ml", cat:"Makeup", price:1850,
    img:"/assets/gg/nyx-concealer.webp", badge:"Trending", bg:BG[0],
    desc:"A lightweight, waterproof concealer with serious staying power for blemishes and dark circles.",
    tags:["concealer","waterproof"] },
  { id:"elf-camo", brand:"e.l.f.", name:"16H Camo Concealer 6ml", cat:"Makeup", price:1650,
    img:"/assets/gg/elf-camo.webp", badge:"Trending", bg:BG[5],
    desc:"Full-coverage, matte concealer that camouflages imperfections for up to 16 hours.",
    tags:["concealer","matte","full coverage"] },
  { id:"elf-palette", brand:"e.l.f.", name:"Perfect 10 Eyeshadow Palette", cat:"Makeup", price:2250,
    img:"/assets/gg/elf-palette.webp", badge:"Trending", bg:BG[3],
    desc:"Ten perfectly curated shades, from soft everyday neutrals to deeper evening tones.",
    tags:["eyeshadow","palette","eyes"] },
  { id:"elf-blush-wand", brand:"e.l.f.", name:"Halo Glow Liquid Blush Wand", cat:"Makeup", price:1850,
    img:"/assets/gg/elf-blush-wand.webp", photo:true, badge:"Trending", bg:BG[1],
    desc:"A radiant liquid blush wand that melts into skin for a lit-from-within flush.",
    tags:["blush","glow","wand"] },
  { id:"sheglam-like-magic", brand:"Sheglam", name:"Like Magic 12HR Full Coverage Concealer 4.5g", cat:"Makeup", price:1350,
    img:"/assets/gg/sheglam-like-magic.webp", badge:"Trending", bg:BG[0],
    desc:"12-hour full coverage that feels like nothing — the concealer that works like magic.",
    tags:["concealer","full coverage"] },
  { id:"elf-setting-powder", brand:"e.l.f.", name:"Halo Glow Setting Powder", cat:"Makeup", price:2650,
    img:"/assets/gg/elf-setting-powder.webp", badge:"Trending", bg:BG[2],
    desc:"A silky setting powder that blurs and glows — never flat, never cakey.",
    tags:["powder","setting","glow"] },
  { id:"elf-highlight-wand", brand:"e.l.f.", name:"Halo Glow Highlight Beauty Wand", cat:"Makeup", price:1850,
    img:"/assets/gg/elf-highlight-wand.webp", badge:"Trending", bg:BG[2],
    desc:"Liquid gold in a wand — tap on cheekbones, brow bone and cupid's bow for instant light.",
    tags:["highlighter","glow","wand"] },
  { id:"ct-magic-cream", brand:"Charlotte Tilbury", name:"Magic Cream", cat:"Skincare", price:10200, priceNote:"from",
    img:"/assets/gg/ct-magic-cream.webp", photo:true, badge:"Best Seller", bg:BG[2],
    desc:"The legendary moisturiser that plumps, smooths and preps skin for flawless makeup.",
    tags:["moisturizer","cream","luxury"] },
  { id:"ct-blush-wand", brand:"Charlotte Tilbury", name:"Pillow Talk Matte Beauty Blush Wand", cat:"Makeup", price:6500,
    img:"/assets/gg/ct-blush-wand.webp", badge:"Trending", bg:BG[1],
    desc:"The Pillow Talk blush, reimagined as a matte liquid wand for a soft-focus cheek.",
    tags:["blush","pillow talk","wand"] },
  { id:"kiko-lip-stylo", brand:"Kiko Milano", name:"One Magic Touch Lip Stylo", cat:"Lips", price:3850,
    img:"/assets/gg/kiko-lip-stylo.webp", badge:"New", bg:BG[1],
    desc:"One swipe, magic touch — a creamy lip stylo with rich colour and a comfortable finish.",
    tags:["lipstick","stylo"] },
  { id:"haus-foundation", brand:"Haus Labs", name:"Triclone Skin Tech Medium Coverage Foundation 30ml", cat:"Makeup", price:9850,
    img:"/assets/gg/haus-foundation.webp", photo:true, badge:"New", bg:BG[0],
    desc:"Lady Gaga's skin-tech foundation: medium coverage, weightless feel, real-skin finish.",
    tags:["foundation","medium coverage"] },
  { id:"sheglam-lipstick", brand:"Sheglam", name:"Dynamatte Boom Long-Lasting Matte Lipstick", cat:"Lips", price:1250,
    img:"/assets/gg/sheglam-lipstick.webp", badge:"New", bg:BG[1],
    desc:"Boom — long-lasting matte colour that stays put through chai, lunch and everything after.",
    tags:["lipstick","matte","long lasting"] },
  { id:"medicube-gel-mask", brand:"Medicube", name:"PDRN Pink Collagen Gel Mask", cat:"K-Beauty", price:750,
    img:"/assets/gg/medicube-gel-mask.webp", badge:"New", bg:BG[1],
    desc:"The viral K-beauty gel mask with PDRN and collagen for bouncy, glass-skin glow.",
    tags:["mask","pdrn","collagen","k-beauty","glow"] },
  { id:"arencia-vitc", brand:"Arencia", name:"Vitamin C Booster Shot Face & Eye Cream 30ml", cat:"K-Beauty", price:1750,
    img:"/assets/gg/arencia-vitc.webp", badge:"New", bg:BG[2],
    desc:"A vitamin C booster shot for face and eyes — brightening care in one step.",
    tags:["vitamin c","brightening","eye cream","k-beauty"] },
  { id:"dr-althea-345", brand:"Dr. Althea", name:"345 Relief Cream", cat:"K-Beauty", price:1450, priceNote:"from",
    img:"/assets/gg/dr-althea-345.webp", badge:"New", bg:BG[4],
    desc:"The K-beauty relief cream everyone talks about — calm, repair and moisturise sensitive skin.",
    tags:["cream","sensitive","repair","k-beauty"] },
  { id:"medicube-night-mask", brand:"Medicube", name:"Collagen Night Wrapping Mask 75ml", cat:"K-Beauty", price:2250,
    img:"/assets/gg/medicube-night-mask.webp", badge:"Best Seller", bg:BG[3],
    desc:"Wake up to glass skin — the overnight collagen wrapping mask that works while you sleep.",
    tags:["mask","collagen","night","k-beauty"] },
  { id:"rare-highlighter", brand:"Rare Beauty", name:"Silky Touch Powder Highlighter", cat:"Makeup", price:4950,
    img:"/assets/gg/rare-highlighter.webp", badge:"New", bg:BG[2],
    desc:"Selena's silky highlighter — a glass-like sheen that melts into skin, never glittery.",
    tags:["highlighter","powder","glow"] },
  { id:"nyx-buttermelt", brand:"NYX", name:"Buttermelt Highlight", cat:"Makeup", price:2450,
    img:"/assets/gg/nyx-buttermelt.webp", badge:"New", bg:BG[2],
    desc:"Buttery-soft powder highlight that glazes skin with a smooth, luminous finish.",
    tags:["highlighter","powder"] },
  { id:"huda-lip-stain", brand:"Huda Beauty", name:"Lip Contour Stain", cat:"Lips", price:4250,
    img:"/assets/gg/huda-lip-stain.webp", badge:"New", bg:BG[5],
    desc:"Contour and stain in one — long-wear lip definition with a natural, just-bitten finish.",
    tags:["lip stain","contour","long wear"] },
  { id:"ordinary-niacinamide", brand:"The Ordinary", name:"Niacinamide 10% + Zinc 1% Serum 30ml", cat:"Skincare", price:1550,
    img:"/assets/extracted/img-54528dc5bb2f.webp", badge:"Best Seller", bg:BG[4],
    desc:"A multipurpose serum that brightens, strengthens and smoothes skin prone to blemishes.",
    tags:["serum","niacinamide","blemish","oily"] },
];

export const BRANDS = [
  "Charlotte Tilbury","Huda Beauty","Rare Beauty","Dior","e.l.f.","NYX","Sheglam",
  "Maybelline","CeraVe","COSRX","The Ordinary","Anua","Medicube","Beauty of Joseon",
  "Fenty Beauty","Bobbi Brown","NARS","YSL","Kiko Milano","Haus Labs",
];

export const OUTLETS = [
  { city:"Dhaka — Banani", name:"Banani Outlet",
    address:"Tower B11, Ground floor (same building of Anzara), Plot 43, Road 11, Block F, Banani, Dhaka-1213",
    phone:"01716400425" },
  { city:"Dhaka — Dhanmondi", name:"Dhanmondi Outlet",
    address:"Shop-08, 1st floor (level-2), 27 Shaptak Square, Road-27 (old), 16 (new), Dhanmondi, Dhaka-1205",
    phone:"01336440505" },
  { city:"Dhaka — Uttara", name:"Uttara Outlet",
    address:"Shop C-14, 2nd floor, Centre Point, Airport Road, Uttara, Dhaka-1229",
    phone:"01329950805" },
  { city:"Chittagong", name:"Chittagong Outlet",
    address:"Shop-231, 2nd floor, Finlay Square, 2 No. Gate, Chittagong",
    phone:"" },
];

export const fmt = (n: number) => "৳" + n.toLocaleString("en-IN");
export const byId = (id: string) => PRODUCTS.find((p) => p.id === id)!;

export const taka = (n:number)=>"৳"+n.toLocaleString("en-IN");
export const CONCERNS=[
 {id:"acne",title:"Acne & Marks",sub:"Calm breakouts, fade marks",img:"/assets/gg/dr-althea-345.webp",routine:["dr-althea-345","ordinary-niacinamide","medicube-night-mask"]},
 {id:"pigmentation",title:"Pigmentation",sub:"Even tone, brighter glow",img:"/assets/gg/arencia-vitc.webp",routine:["arencia-vitc","ordinary-niacinamide","elf-halo-filter"]},
 {id:"dull",title:"Dull & Dry",sub:"Deep hydration, lit-from-within",img:"/assets/gg/ct-magic-cream.webp",routine:["ct-magic-cream","medicube-gel-mask","elf-highlight-wand"]},
 {id:"oily",title:"Oily & Pores",sub:"Balance oil, refine pores",img:"/assets/gg/elf-setting-powder.webp",routine:["ordinary-niacinamide","elf-camo","elf-setting-powder"]},
 {id:"shade",title:"Find My Shade",sub:"Lip & base, matched to you",img:"/assets/gg/ct-foundation.webp",routine:["ct-foundation","maybelline-age-rewind","ct-lipstick"]},
 {id:"bouquet",title:"Makeup Bouquet",sub:"Curated gift sets",img:"/assets/original/makeup-bouquet.webp",routine:["ct-lipstick","rare-highlighter","elf-lip-oil"]},
];
export const SHADES=[{name:"Fair",hex:"#f3d7c3"},{name:"Light",hex:"#eac3a6"},{name:"Medium",hex:"#dda77e"},{name:"Tan",hex:"#c98d5f"},{name:"Deep",hex:"#a96f45"},{name:"Rich",hex:"#7d4f30"}];

export const INGREDIENTS=[{name:"Niacinamide",note:"Brightens & balances",q:"niacinamide"},{name:"Vitamin C",note:"Glow & even tone",q:"vitamin"},{name:"Collagen",note:"Firm, bouncy skin",q:"collagen"},{name:"PDRN",note:"Repair & renew",q:"pdrn"}];

// Transparent reference cutout used inside the bouquet builder (single upright
// product, no square photo box / swatch smears). Prepared 2026-12-27.
export const bouquetImg = (id: string) => `/assets/bouquet/cutouts/${id}.webp`;
