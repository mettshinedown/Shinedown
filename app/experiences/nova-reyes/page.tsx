import Countdown from "@/components/Countdown";
import {Status} from "@/components/ui";
import {experience as x,balance,credits} from "@/lib/experience";
export const metadata={title:"Nova Reyes Super Fan Visit (fictional demo)"};
const faq=[["Is this a real visit?","No. The artist, host and venue are invented."],["Can I pay for it?","No. Demo credits have no cash value and there is no checkout."],["Is Shinedown involved?","No. This experience has no connection to the band."]];
export default function Page(){const {remaining,status}=balance(x.totalCredits,x.paidCredits);
const rows=[["Total package",credits(x.totalCredits)],["Already paid (simulated)",credits(x.paidCredits)],["Remaining (simulated)",credits(remaining)],["Payment status",status]];
return <main className="wrap max-w-3xl space-y-10 py-12">
<div><Status>{x.status}</Status><h1 className="mt-3">{x.title}</h1><p className="mt-3">{x.description}</p></div>
<section><h2>Artist and host</h2><p>{x.artist}<br/>{x.host}</p></section>
<section><h2 className="mb-3">Date and countdown</h2>{x.date?<Countdown date={x.date}/>:<p className="stage border border-line p-8 text-center font-display text-2xl">Date to be announced</p>}</section>
<section className="card border-blood"><h2>Demo balance</h2><dl>{rows.map(([k,v])=><div key={k} className="flex flex-wrap justify-between gap-2 border-b border-line py-3"><dt className="text-mute">{k}</dt><dd>{v}</dd></div>)}</dl>
<h3 className="mt-4">Payment history</h3>{x.history.length?<ul>{x.history.map(h=><li key={h.label}>{h.label}: {credits(h.credits)} (simulated)</li>)}</ul>:<p className="text-mute">No simulated entries yet.</p>}<p className="mt-3 text-sm text-ember">Demo credits are not money. Nothing is owed and nothing can be paid.</p></section>
<section><h2>Venue</h2><p>{x.venue}<br/>{x.address}</p><div className="mt-3 grid h-48 place-items-center border border-dashed border-line text-mute">Map placeholder: this venue does not exist</div></section>
<section><h2>Event information</h2><p>No activities, access or schedule are offered.</p></section>
<section><h2>Questions</h2>{faq.map(([q,a])=><details key={q} className="border-b border-line py-3"><summary className="cursor-pointer">{q}</summary><p className="pt-2 text-mute">{a}</p></details>)}</section></main>}
