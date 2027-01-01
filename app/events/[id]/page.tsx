import Link from "next/link";
import {notFound} from "next/navigation";
import {MapPin} from "lucide-react";
import Countdown from "@/components/Countdown";
import {Status} from "@/components/ui";
import {getEvent,when} from "@/lib/data";
export default async function Page({params}:{params:Promise<{id:string}>}){const e=await getEvent((await params).id);if(!e)notFound();
return <main className="wrap max-w-3xl space-y-8 py-12"><Link href="/events" className="underline">Back to events</Link><div><Status>{e.status}</Status><h1 className="mt-3">{e.name}</h1><p className="text-mute">{when(e.date)} (sample date)</p></div><Countdown date={e.date}/>
<section><h2>Artist</h2><p>{e.artist}. The band is not involved and will not appear.</p></section><section><h2>About this experience</h2><p>{e.description}</p></section>
<section className="card"><h2>Location</h2><p className="flex gap-2"><MapPin aria-hidden/> {e.venue}, {e.city}, {e.country}</p><p className="text-mute">Fictional venue, so no map is shown.</p></section>
<section><h2>Sample schedule (UTC)</h2><ul>{e.schedule.map(([t,x])=><li key={t} className="flex gap-6 border-b border-line py-2"><time>{t}</time>{x}</li>)}</ul></section></main>}
