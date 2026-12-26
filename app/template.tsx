"use client";
import {motion,useReducedMotion} from "framer-motion";
export default function Template({children}:{children:React.ReactNode}){
 const reduce=useReducedMotion();
 return <motion.div initial={reduce?false:{opacity:0,y:22,scale:.995}} animate={{opacity:1,y:0,scale:1}} transition={{duration:.55,ease:[.2,.8,.25,1]}}>{children}</motion.div>;
}
