import {EventCard,Empty} from "@/components/ui";
import {getEvents} from "@/lib/data";
export default async function Events(){const all=await getEvents();return <main className="wrap py-12"><h1>Demonstration events</h1><p className="my-4 text-mute">Fictional listings, not tour dates.</p>{all.length?<div className="grid gap-5 md:grid-cols-2">{all.map(e=><EventCard key={e.id} e={e}/>)}</div>:<Empty text="No sample events yet."/>}</main>}
