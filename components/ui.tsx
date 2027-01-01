import Link from "next/link";
import {Event,when} from "@/lib/data";
export const Status=({children}:{children:React.ReactNode})=><span className="inline-block border border-ember px-2 py-0.5 text-sm text-ember">{children}</span>;
export const Empty=({text}:{text:string})=><p className="border border-dashed border-line p-6 text-mute">{text}</p>;
const links=[["Home","/"],["Super Fan Visit","/experiences/nova-reyes"],["Events","/events"],["About","/#about"],["FAQ","/#faq"],["Contact","/#contact"],["Login","/login"],["Create Account","/register"]];
export function Nav(){const items=links.map(([t,h])=><Link key={h} href={h} className="py-2 text-mute hover:text-white">{t}</Link>);
return <header className="border-b border-line"><p className="bg-blood px-4 py-1 text-center text-sm">Fan-made demonstration. Not official; no real tickets, bookings or payments.</p>
<div className="wrap flex flex-wrap items-center justify-between gap-2 py-3"><Link href="/" className="font-display text-xl">Shinedown VIP Experience <span className="text-ember">demo</span></Link>
<nav className="hidden gap-5 text-sm lg:flex">{items}</nav><details className="lg:hidden"><summary className="cursor-pointer py-2">Menu</summary><nav className="flex flex-col">{items}</nav></details></div></header>}
export function Footer(){return <footer id="contact" className="mt-20 border-t border-line py-10 text-sm text-mute"><div className="wrap space-y-3">
<nav className="flex flex-wrap gap-4">{[...links,["Privacy policy","/privacy"],["Terms of service","/terms"]].map(([t,h])=><Link key={h} href={h}>{t}</Link>)}</nav>
<p>Contact (placeholder): hello@example.com</p><p>Independent fan demonstration. Not affiliated with or endorsed by Shinedown, their label, any promoter or ticket seller. All events and bookings are fictional.</p></div></footer>}
export const EventCard=({e}:{e:Event})=><article className="card"><Status>{e.status}</Status><h3 className="mt-3">{e.name}</h3><p className="text-mute">{e.artist}<br/>{when(e.date)} (sample date)<br/>{e.venue}, {e.city}, {e.country}</p><p className="my-3">{e.description}</p><Link className="ghost" href={`/events/${e.id}`}>View event details</Link></article>;
