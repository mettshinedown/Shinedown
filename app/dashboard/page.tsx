import Countdown from "@/components/Countdown";
import {EventCard,Status} from "@/components/ui";
import {Notifications} from "@/components/Panels";
import {booking,getEvents,payments} from "@/lib/data";
export default async function Dashboard(){const [e,next]=await getEvents();return <><h1>Welcome, {booking.holder}</h1><p className="text-mute">{booking.email} (sample profile)</p><Countdown date={e.date}/>
<div className="grid gap-4 sm:grid-cols-2"><div className="card"><h3>Booking overview</h3><p>{booking.ref}</p><Status>{booking.status}</Status></div><div className="card"><h3>Payment summary</h3><p>{payments.length} simulated entries. Real money paid: $0.</p></div></div>
<h2>Featured event</h2><EventCard e={e}/><h2>Also upcoming</h2><EventCard e={next}/><h2>Notifications</h2><Notifications/></>}
