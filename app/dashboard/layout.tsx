import Link from "next/link";
export default function Layout({children}:{children:React.ReactNode}){return <div className="wrap grid gap-8 py-8 md:grid-cols-[12rem_1fr]">
<nav aria-label="Dashboard" className="flex gap-1 overflow-x-auto md:flex-col">{["overview","bookings","events","tickets","payments","notifications","profile","support"].map(s=><Link key={s} href={s==="overview"?"/dashboard":`/dashboard/${s}`} className="border-l-2 border-line px-3 py-2 capitalize hover:border-blood">{s}</Link>)}</nav>
<main className="min-w-0 space-y-5"><p className="text-sm text-ember">Sample account. No sign-in is active and all information is fictional.</p>{children}</main></div>}
