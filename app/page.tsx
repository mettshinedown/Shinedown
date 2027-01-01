import Link from "next/link";
import Countdown from "@/components/Countdown";
import {EventCard} from "@/components/ui";
import {getEvents} from "@/lib/data";
import ExperienceCard from "@/components/ExperienceCard";
const features=[["Customer dashboard","Your sample booking in one place."],["Event countdown","Live timer to a fictional date."],["Booking management","Review or cancel a sample booking."],["Event information","Schedule and status."],["Venue information","Made-up location details."],["Digital demo passes","Clearly marked, never scannable."],["Notifications","Sample updates."]];
const steps=["Create an account (preview form)","Open a demonstration booking","View event information","Watch the countdown","Explore the dashboard"];
const faq=[["Is this official?","No. It is an independent fan-made demonstration."],["Can I buy a ticket or meet the band?","No. Nothing here is for sale and no artist access exists."],["Are payments real?","No. Payment history is simulated and no card details are collected."],["Is my account saved?","Not yet. Authentication is not connected."]];
export default async function Home(){const [e]=await getEvents();return <main>
<section className="stage py-24 sm:py-36"><div className="wrap"><h1 className="max-w-3xl sm:text-7xl">Step behind the lights of a VIP night</h1><p className="my-5 max-w-xl text-mute">Try a demonstration of a VIP event portal inspired by the energy of a Shinedown show. Every event and booking is fictional.</p><div className="flex flex-wrap gap-3"><Link className="btn" href="#experience">Explore Experiences</Link><Link className="ghost" href="/events">View Events</Link></div></div></section>
<div className="wrap space-y-20 pt-16">
<ExperienceCard/>
<section id="experience"><h2>How a VIP portal works</h2><p className="my-3 max-w-2xl text-mute">A guest signs in, finds their booking, checks the schedule and venue, and keeps a pass to hand. This demo walks through that with sample data.</p><ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">{features.map(([t,d])=><li key={t} className="border-t border-line py-4"><h3>{t}</h3><p className="text-mute">{d}</p></li>)}</ul></section>
<section id="about" className="grid gap-8 md:grid-cols-2"><div role="img" aria-label="Abstract stage lights, a placeholder for a licensed band photograph" className="stage min-h-64 border border-line"/><div><h2>Featured artist: Shinedown</h2><p className="mt-3 text-mute">Shinedown is an American rock band formed in Jacksonville, Florida, in 2001 and fronted by Brent Smith. Their music pairs heavy riffs with big, singable choruses. The band has no involvement in this project.</p></div></section>
<section><h2 className="mb-4">Featured demonstration event</h2><div className="grid gap-5 md:grid-cols-2"><EventCard e={e}/><Countdown date={e.date}/></div></section>
<section><h2>How it works</h2><ol className="mt-4 list-inside list-decimal">{steps.map(s=><li key={s} className="border-b border-line py-3">{s}</li>)}</ol></section>
<section id="faq"><h2 className="mb-4">FAQ</h2>{faq.map(([q,a])=><details key={q} className="border-b border-line py-3"><summary className="cursor-pointer">{q}</summary><p className="pt-2 text-mute">{a}</p></details>)}</section></div></main>}
