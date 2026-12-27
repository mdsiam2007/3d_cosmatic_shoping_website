import "./globals.css";
import Store from "@/components/Store";
export const metadata={title:"GO GO Gorgeous — The trust you know, now online",description:"Authentic imported cosmetics in Bangladesh since 2014. Problem-first shopping, shade help, makeup bouquet and four outlets."};
/* viewport-fit=cover: Chrome Android edge-to-edge opt-in — no bottom "chin"
   appearing/disappearing on scroll, so no white drawer/gap when toolbars hide.
   Safe-area insets (CSS --sab) keep fixed bars clear of the gesture bar. */
export const viewport={width:"device-width",initialScale:1,viewportFit:"cover",interactiveWidget:"resizes-content",themeColor:"#fdf8f2"};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><head>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><circle cx=%2250%22 cy=%2250%22 r=%2248%22 fill=%22%236d1028%22/><text x=%2250%22 y=%2266%22 font-size=%2252%22 text-anchor=%22middle%22 fill=%22%23e7c98a%22 font-family=%22Georgia%22>G</text></svg>"/>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..650;1,9..144,400..650&family=Manrope:wght@400..700&family=Hind+Siliguri:wght@400;500;600&family=Noto+Serif+Bengali:wght@500;600&family=Noto+Sans+Bengali:wght@400;500;600&display=swap" rel="stylesheet"/>
 </head><body><Store>{children}</Store></body></html>;
}
