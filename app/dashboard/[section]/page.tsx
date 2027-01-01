import {notFound} from "next/navigation";
import {EventCard,Status} from "@/components/ui";
import {CancelBooking,Notifications} from "@/components/Panels";
import {booking,getEvent,getEvents,payments,when} from "@/lib/data";
const sections=["bookings","events","tickets","payments","notifications","profile","support"];
export const dynamicParams=false;
export const generateStaticParams=()=>sections.map(section=>({section}));
export default async function Page({params}:{params:Promise<{section:string}>}){const {section}=await params;if(!sections.includes(section))notFound();const e=(await getEvent(booking.eventId))!;
const views:Record<string,React.ReactNode>={
bookings:<div className="card"><h3>{e.name}</h3><p>{booking.ref}, {when(e.date)}</p><Status>{booking.status}</Status><br/><CancelBooking/></div>,
events:<div className="grid gap-4">{(await getEvents()).map(x=><EventCard key={x.id} e={x}/>)}</div>,
tickets:<div className="border-2 border-dashed border-ember p-6"><p className="font-display text-3xl text-ember">DEMO PASS: NOT VALID FOR ENTRY</p><p>{booking.holder}<br/>{e.name}<br/>{booking.ref}</p><p className="text-mute">No barcode or QR code by design.</p></div>,
payments:<div className="overflow-x-auto"><table className="w-full text-left"><thead><tr><th>Reference</th><th>Item</th><th>Amount</th></tr></thead><tbody>{payments.map(p=><tr key={p[0]} className="border-t border-line">{p.map(c=><td key={c} className="py-3 pr-3">{c}</td>)}</tr>)}</tbody></table></div>,
notifications:<Notifications/>,
profile:<dl className="card"><dt className="text-mute">Name</dt><dd className="mb-3">{booking.holder}</dd><dt className="text-mute">Email</dt><dd>{booking.email}</dd><p className="mt-4 text-mute">Editing arrives with accounts.</p></dl>,
support:<div className="card"><p>This demo has no live support desk. Placeholder contact: hello@example.com. Never send passwords or payment details.</p></div>};
return <><h1 className="capitalize">{section}</h1>{views[section]}</>}
