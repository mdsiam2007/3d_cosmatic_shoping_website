// Gorgeous Assistant — preset/rule-based responder (no API key yet).
// API-READY: the UI only calls respondToChat(). To plug a real AI API later,
// replace the body of respondToChat with a fetch to your AI endpoint and map
// the reply into the same ChatReply shape — no UI changes needed.
import {PRODUCTS,CONCERNS,OUTLETS,byId} from "@/lib/products";

export type Lang="en"|"bn";
export type ChatChip={id:string;label:{en:string;bn:string}};
export type ChatReply={
 text:{en:string;bn:string};
 productIds?:string[];
 why?:Record<string,{en:string;bn:string}>;
 chips?:string[];           // follow-up quick chip ids
 action?:"human"|"mirror"|"bouquet"|"quiz"|"stores";
 addAll?:boolean;
};

export const QUICK_CHIPS:ChatChip[]=[
 {id:"skin",label:{en:"My skin problem",bn:"আমার স্কিনের সমস্যা"}},
 {id:"acne",label:{en:"Acne & marks",bn:"ব্রণ ও দাগ"}},
 {id:"shade",label:{en:"Find my shade",bn:"আমার শেড খুঁজুন"}},
 {id:"trending",label:{en:"Trending now",bn:"এখন ট্রেন্ডিং"}},
 {id:"delivery",label:{en:"Delivery charge",bn:"ডেলিভারি চার্জ"}},
 {id:"outlets",label:{en:"Outlet locations",bn:"আউটলেট কোথায়"}},
 {id:"bouquet",label:{en:"Makeup bouquet",bn:"মেকআপ বুকেট"}},
 {id:"payment",label:{en:"Payment methods",bn:"পেমেন্টের উপায়"}},
 {id:"human",label:{en:"Talk to a human",bn:"মানুষের সঙ্গে কথা বলুন"}},
];
const EXTRA_CHIPS:ChatChip[]=[
 {id:"pigmentation",label:{en:"Pigmentation",bn:"পিগমেন্টেশন"}},
 {id:"dull",label:{en:"Dull & dry",bn:"নিষ্প্রাণ ও শুষ্ক"}},
 {id:"oily",label:{en:"Oily & pores",bn:"তৈলাক্ত ও পোরস"}},
];
const chipLabel=(id:string)=>[...QUICK_CHIPS,...EXTRA_CHIPS].find(c=>c.id===id)?.label;
export const chipText=(id:string,lang:Lang)=>chipLabel(id)?.[lang]||id;

const routineWhy=(ids:string[],en:string,bn:string)=>Object.fromEntries(ids.map((id,i)=>[id,{en:`Step ${i+1} · ${en}`,bn:`ধাপ ${i+1} · ${bn}`}]));
const concernReply=(id:string):ChatReply=>{
 const c=CONCERNS.find(x=>x.id===id)||CONCERNS[0];
 const names:Record<string,{en:string;bn:string}>={
  acne:{en:"Acne & marks — don't worry apu, this is so common in our weather. Gentle repair first, then niacinamide for marks, and a night mask to recover. Try this 3-step routine:",
        bn:"ব্রণ ও দাগ — চিন্তা করবেন না আপু, আমাদের আবহাওয়ায় এটা খুবই সাধারণ। আগে gentle repair, তারপর দাগের জন্য niacinamide, আর রাতে recovery mask। এই ৩ ধাপের routine-টা try করে দেখুন:"},
  pigmentation:{en:"Pigmentation needs patience + vitamin C. This routine brightens gently and evens tone — sunscreen in the morning is a must, apu:",
        bn:"পিগমেন্টেশনের জন্য ধৈর্য আর vitamin C দরকার। এই routine-টা gently brighten করে tone সমান করবে — সকালে sunscreen কিন্তু must, আপু:"},
  dull:{en:"Dull & dry skin just wants deep hydration. This routine plumps, hydrates and brings back the lit-from-within glow:",
        bn:"নিষ্প্রাণ ও শুষ্ক স্কিন শুধু deep hydration চায়। এই routine-টা plump করে, hydrate করে, ভেতর থেকে glow ফিরিয়ে আনে:"},
  oily:{en:"Oily skin & pores — balance, don't strip. Niacinamide controls oil, camo concealer covers without heaviness, setting powder keeps shine away:",
        bn:"তৈলাক্ত স্কিন ও পোরস — balance করতে হবে, strip না। Niacinamide তেল নিয়ন্ত্রণ করে, camo concealer হালকাভাবে cover করে, setting powder shine আটকায়:"},
 };
 return {text:names[id]||names.acne,productIds:c.routine,addAll:true,
  why:routineWhy(c.routine,"made for your concern","আপনার সমস্যার জন্যই বেছে নেওয়া"),
  chips:["shade","trending","human"]};
};

const trending=()=>PRODUCTS.filter(p=>p.badge==="Trending"||p.badge==="Best Seller").slice(0,4).map(p=>p.id);
const byTags=(...tags:string[])=>PRODUCTS.filter(p=>tags.some(t=>p.tags.join(" ").includes(t)||p.name.toLowerCase().includes(t))).slice(0,4).map(p=>p.id);

const INTENTS:{keys:string[];reply:()=>ChatReply}[]=[
 {keys:["human","agent","consultant","whatsapp","মানুষ","কথা বল","পরামর্শ","কনসালট্যান্ট","হোয়াটসঅ্যাপ","manush","kotha"],
  reply:()=>({text:{en:"Of course apu — our beauty consultant is on WhatsApp for free advice and shade checks. Tap below and say hello, she'll take care of you.",
   bn:"অবশ্যই আপু — আমাদের beauty consultant WhatsApp-এ আছেন, free advice আর shade check-এর জন্য। নিচে tap করে hello বলুন, উনি যত্ন করে দেখবেন।"},
   action:"human",chips:["skin","trending"]})},
 {keys:["acne","pimple","breakout","blemish","ব্রণ","দাগ","dag","bron"],
  reply:()=>concernReply("acne")},
 {keys:["pigment","dark spot","uneven","melasma","পিগমেন্ট","কালো দাগ","tone"],
  reply:()=>concernReply("pigmentation")},
 {keys:["dull","dry","hydrat","glow","শুষ্ক","নিষ্প্রাণ","গ্লো","sushko"],
  reply:()=>concernReply("dull")},
 {keys:["oily","pore","oil","তৈলাক্ত","পোর","tel"],
  reply:()=>concernReply("oily")},
 {keys:["skin","problem","concern","routine","স্কিন","সমস্যা","রুটিন","somossa"],
  reply:()=>({text:{en:"Tell me apu, what's bothering your skin most right now? Pick one and I'll build your routine:",
   bn:"বলুন আপু, এখন আপনার স্কিনের সবচেয়ে বড় সমস্যা কোনটা? একটা বেছে নিন, আমি আপনার routine সাজিয়ে দিচ্ছি:"},
   chips:["acne","pigmentation","dull","oily"]})},
 {keys:["shade","foundation","match","skin tone","শেড","ফাউন্ডেশন","রঙ মিল","mirror","scan","স্ক্যান"],
  reply:()=>({text:{en:"Shade matching is our superpower, apu. Try the Virtual Mirror — live camera or photo scan finds your depth & undertone on your device — or start with these base favourites. Still unsure? Our consultant checks your shade free on WhatsApp.",
   bn:"Shade matching-ই আমাদের superpower, আপু। Virtual Mirror try করুন — live camera বা photo scan-এ আপনার depth ও undertone বের হবে, device-এর ভেতরেই। অথবা এই base favourite-গুলো দিয়ে শুরু করুন। তবুও সন্দেহ থাকলে consultant WhatsApp-এ free shade check করে দেবেন।"},
   productIds:["ct-foundation","haus-foundation","maybelline-age-rewind"],
   why:{"ct-foundation":{en:"Full-coverage airbrush finish",bn:"Full-coverage airbrush finish"},
        "haus-foundation":{en:"Medium coverage, real-skin feel",bn:"Medium coverage, আসল স্কিনের মতো feel"},
        "maybelline-age-rewind":{en:"Brightens under-eye instantly",bn:"চোখের নিচে সঙ্গে সঙ্গে bright করে"}},
   action:"mirror",chips:["human","trending"]})},
 {keys:["lipstick","lip","লিপস্টিক","ঠোঁট","lipstik"],
  reply:()=>({text:{en:"Lip lovers, this way apu — these are flying off our shelves right now:",
   bn:"Lip lover-রা এদিকে আসুন আপু — এগুলো এখন আমাদের shelf থেকে উড়ে যাচ্ছে:"},
   productIds:byTags("lipstick","lip oil","lip stain"),
   why:Object.fromEntries(byTags("lipstick","lip oil","lip stain").map(id=>[id,{en:"Loved & trending now",bn:"সবার পছন্দ, এখন ট্রেন্ডিং"}])),
   chips:["shade","bouquet","human"]})},
 {keys:["concealer","dark circle","কনসিলার"],
  reply:()=>({text:{en:"For dark circles and spots, these concealers are our customers' favourites:",
   bn:"Dark circle আর দাগের জন্য এই concealer-গুলো আমাদের customer-দের সবচেয়ে পছন্দ:"},
   productIds:byTags("concealer").slice(0,3),
   why:Object.fromEntries(byTags("concealer").slice(0,3).map(id=>[id,{en:"Covers, still feels like skin",bn:"Cover করে, তবুও স্কিনের মতোই feel"}])),
   chips:["shade","trending"]})},
 {keys:["sunscreen","spf","sun","সানস্ক্রিন","রোদ"],
  reply:()=>({text:{en:"Sunscreen is non-negotiable in Bangladesh sun, apu. Our full sunscreen range is in the shop — and for glow under makeup, this one is loved. Want a personal pick? Our consultant will match your skin type on WhatsApp.",
   bn:"বাংলাদেশের রোদে sunscreen ছাড়া চলবেই না, আপু। পুরো sunscreen range shop-এ আছে — আর makeup-এর নিচে glow-এর জন্য এটা খুব পছন্দের। Personal pick চাইলে consultant WhatsApp-এ আপনার skin type অনুযায়ী বেছে দেবেন।"},
   productIds:["elf-halo-filter"],action:"human",chips:["skin","human"]})},
 {keys:["trending","best","popular","selling","ট্রেন্ডিং","জনপ্রিয়","ভালো চল","best seller","bestseller"],
  reply:()=>({text:{en:"These are selling really well right now, apu — our customers keep coming back for them:",
   bn:"এগুলো এখন খুব ভালো চলছে, আপু — আমাদের customer-রা বারবার এগুলোর জন্যই ফিরে আসেন:"},
   productIds:trending(),
   why:Object.fromEntries(trending().map(id=>[id,{en:"Trending / best seller now",bn:"এখন ট্রেন্ডিং / best seller"}])),
   chips:["skin","bouquet","delivery"]})},
 {keys:["delivery","shipping","charge","ডেলিভারি","চার্জ","কতদিন","pathao"],
  reply:()=>({text:{en:"Delivery is ৳80 inside Dhaka & Chattogram and ৳130 elsewhere in Bangladesh, via Pathao. Orders over ৳3,000 get free delivery. You can also pick up from any of our 4 outlets, apu.",
   bn:"ডেলিভারি ঢাকা ও চট্টগ্রামে ৳৮০, বাংলাদেশের অন্য জায়গায় ৳১৩০, Pathao-র মাধ্যমে। ৳৩,০০০-এর বেশি order-এ delivery free। চাইলে আমাদের ৪টা outlet-এর যেকোনোটা থেকে pickup-ও করতে পারবেন, আপু।"},
   chips:["outlets","payment","trending"]})},
 {keys:["outlet","store","location","address","আউটলেট","দোকান","ঠিকানা","banani","dhanmondi","uttara","chattogram","chittagong"],
  reply:()=>({text:{en:`We have 4 outlets, apu: ${OUTLETS.map(o=>o.name.replace(" Outlet","")).join(", ")}. Tap below to see addresses, call buttons and directions — or walk in, testers are waiting for you.`,
   bn:`আমাদের ৪টা outlet আছে, আপু: বনানী, ধানমন্ডি, উত্তরা, চট্টগ্রাম। নিচে tap করলে ঠিকানা, call button আর directions পাবেন — অথবা সরাসরি চলে আসুন, tester আপনার জন্য অপেক্ষা করছে।`},
   action:"stores",chips:["delivery","human"]})},
 {keys:["bouquet","gift","বুকেট","উপহার","dala","ডালা","birthday","anniversary"],
  reply:()=>({text:{en:"Our Makeup Bouquet is a signature gift, apu — pick her favourites, we wrap them like flowers (wrapping ৳1,500 for 5–9 items, ৳2,500 for 10+). Build it live and watch the bouquet come together:",
   bn:"আমাদের Makeup Bouquet একটা signature gift, আপু — ওনার পছন্দের product বেছে নিন, আমরা ফুলের মতো wrap করে দেব (wrapping ৫–৯ item-এ ৳১,৫০০, ১০+-এ ৳২,৫০০)। Live বানান আর দেখুন bouquet-টা কীভাবে সেজে ওঠে:"},
   productIds:["ct-lipstick","rare-highlighter","elf-lip-oil"],action:"bouquet",chips:["trending","human"]})},
 {keys:["payment","pay","bkash","nagad","card","cod","cash","পেমেন্ট","বিকাশ","নগদ","কার্ড","টাকা"],
  reply:()=>({text:{en:"Pay however you like, apu: cash on delivery, bKash, Nagad, Rocket and cards via SSLCommerz. Prices are shown upfront — no inbox needed, no surprises at checkout.",
   bn:"যেভাবে খুশি payment করুন, আপু: cash on delivery, বিকাশ, নগদ, রকেট আর SSLCommerz-এর মাধ্যমে card। দাম আগেই দেখানো থাকে — inbox করার দরকার নেই, checkout-এ surprise-ও নেই।"},
   chips:["delivery","trending"]})},
 {keys:["price","dam","cheap","budget","offer","discount","দাম","সস্তা","অফার","ছাড়","kom dam"],
  reply:()=>{const cheap=[...PRODUCTS].sort((a,b)=>a.price-b.price).slice(0,4).map(p=>p.id);
   return {text:{en:"Good taste doesn't need a big budget, apu. These loved picks are gentle on the wallet — and every price on our site is shown upfront.",
    bn:"ভালো taste-এর জন্য বড় budget লাগে না, আপু। এই পছন্দের product-গুলো wallet-এর জন্য হালকা — আর আমাদের site-এ সব দাম আগেই দেখানো থাকে।"},
    productIds:cheap,why:Object.fromEntries(cheap.map(id=>[id,{en:"Loved pick, friendly price",bn:"পছন্দের product, বন্ধুসুলভ দাম"}])),
    chips:["trending","skin"]}}},
 {keys:["authentic","original","fake","আসল","নকল","original kina"],
  reply:()=>({text:{en:"100% authentic imported, apu — that's the promise Mim Mahmud built Go Go Gorgeous on since 2014. Every product is sealed and batch-checked before dispatch, and you can test in store at 4 outlets.",
   bn:"100% authentic imported, আপু — এই বিশ্বাসের ওপরই মিম মাহমুদ ২০১৪ সাল থেকে Go Go Gorgeous গড়েছেন। প্রতিটা product sealed ও batch-checked হয়ে dispatch হয়, আর ৪টা outlet-এ এসে test-ও করতে পারবেন।"},
   chips:["outlets","trending","human"]})},
 {keys:["quiz","test","কুইজ"],
  reply:()=>({text:{en:"Our 60-second skin quiz builds your personal routine — no sign-up. Shall we start, apu?",
   bn:"আমাদের 60-second skin quiz আপনার personal routine সাজিয়ে দেয় — sign-up লাগে না। শুরু করি, আপু?"},
   action:"quiz",chips:["skin","human"]})},
 {keys:["order","track","return","exchange","refund","অর্ডার","ফেরত","বদলি"],
  reply:()=>({text:{en:"For order, return or exchange help, our consultant on WhatsApp will sort it out fastest with your order details, apu.",
   bn:"Order, return বা exchange-এর সাহায্যের জন্য WhatsApp-এ আমাদের consultant আপনার order-এর তথ্য নিয়ে সবচেয়ে দ্রুত সমাধান করে দেবেন, আপু।"},
   action:"human",chips:["delivery","outlets"]})},
 {keys:["hello","hi","hey","salam","assalamu","হ্যালো","আসসালামু","কেমন আছ"],
  reply:()=>({text:{en:"Hello apu, welcome to Go Go Gorgeous. I'm your Gorgeous Assistant — tell me your skin concern, or pick a quick question below and I'll help you find your perfect match.",
   bn:"হ্যালো আপু, Go Go Gorgeous-এ স্বাগতম। আমি আপনার Gorgeous Assistant — আপনার স্কিনের সমস্যা বলুন, অথবা নিচের quick question থেকে বেছে নিন, আমি আপনার perfect match খুঁজে দিচ্ছি।"},
   chips:["skin","shade","trending"]})},
 {keys:["thank","ধন্যবাদ","thanks","dhonnobad"],
  reply:()=>({text:{en:"You're most welcome, apu. Stay gorgeous — and if you need anything else, I'm right here.",
   bn:"আপনাকে অনেক স্বাগতম, আপু। Stay gorgeous — আর কিছু লাগলে আমি এখানেই আছি।"},
   chips:["trending","human"]})},
];

const CHIP_INTENT:Record<string,string>={skin:"skin",acne:"acne",pigmentation:"pigmentation",dull:"dull",oily:"oily",shade:"shade",trending:"trending",delivery:"delivery",outlets:"outlet",bouquet:"bouquet",payment:"payment",human:"human"};

// Single entry point — swap internals for a real AI API later.
export async function respondToChat(input:string):Promise<ChatReply>{
 const q=input.trim().toLowerCase();
 const chipKey=CHIP_INTENT[q];
 const needle=chipKey||q;
 for(const intent of INTENTS){
  if(intent.keys.some(k=>needle===k||needle.includes(k)))return intent.reply();
 }
 // product/brand name search
 const hits=PRODUCTS.filter(p=>(p.brand+" "+p.name+" "+p.tags.join(" ")).toLowerCase().split(/\s+/).some(w=>w.length>3&&q.includes(w))).slice(0,4);
 if(hits.length)return {text:{en:"I found these for you, apu — sealed, batch-checked and ready to pack:",
   bn:"আপনার জন্য এগুলো পেলাম, আপু — sealed, batch-checked, pack করার জন্য তৈরি:"},
  productIds:hits.map(p=>p.id),
  why:Object.fromEntries(hits.map(p=>[p.id,{en:"Matches what you asked",bn:"আপনি যা খুঁজছিলেন তার সঙ্গে মিলেছে"}])),
  chips:["trending","human"]};
 return {text:{en:"I want to get this exactly right for you, apu. Pick a quick question below — or talk to our human consultant on WhatsApp for personal advice.",
   bn:"আপনার জন্য একদম ঠিক উত্তরটাই দিতে চাই, আপু। নিচের quick question থেকে বেছে নিন — অথবা personal advice-এর জন্য WhatsApp-এ আমাদের human consultant-এর সঙ্গে কথা বলুন।"},
  action:"human",chips:["skin","shade","trending"]};
}

export const GREETING:ChatReply={
 text:{en:"Hello apu, I'm your Gorgeous Assistant. Skin problem, shade confusion, or a gift to build — ask me anything, or tap a quick question below.",
       bn:"হ্যালো আপু, আমি আপনার Gorgeous Assistant। স্কিনের সমস্যা, shade নিয়ে দ্বিধা, বা gift বানানো — যেকোনো কিছু জিজ্ঞেস করুন, অথবা নিচের quick question-এ tap করুন।"},
 chips:["skin","shade","trending","human"]};
export const productOf=(id:string)=>byId(id);
