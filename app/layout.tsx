import "./globals.css";
import {Nav,Footer} from "@/components/ui";
export const metadata={title:"Shinedown VIP Experience (fan-made demo)",description:"Independent demonstration with fictional data."};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><Nav/>{children}<Footer/></body></html>}
