import Link from "next/link";
import Countdown from "./Countdown";
import {Status} from "./ui";
import {experience as x,balance,credits} from "@/lib/experience";
export default function ExperienceCard(){const {remaining}=balance(x.totalCredits,x.paidCredits);
return <article className="grid border border-blood bg-coal md:grid-cols-2">
{x.image?<img src={x.image} alt={x.artist} className="h-full w-full object-cover"/>:<div role="img" aria-label="Stage light artwork in place of an artist photograph" className="stage min-h-56"/>}
<div className="space-y-3 p-6"><Status>Invented experience, no real visit</Status><h2>{x.title}</h2><p className="text-mute">{x.venue}<br/>{x.date?new Date(x.date).toUTCString():"Date to be announced"}</p>
{x.date&&<Countdown date={x.date}/>}<p>Remaining: <b>{credits(remaining)}</b></p><Link className="btn" href={`/experiences/${x.slug}`}>View Super Fan Visit</Link></div></article>}
