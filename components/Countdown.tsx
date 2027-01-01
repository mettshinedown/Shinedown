"use client";
import {useEffect,useState} from "react";
export default function Countdown({date}:{date:string}){
const [now,setNow]=useState<number|null>(null);
useEffect(()=>{setNow(Date.now());const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t)},[]);
if(now===null)return <div role="status" className="h-24 animate-pulse bg-line">Loading countdown</div>;
const s=Math.max(0,Math.floor((Date.parse(date)-now)/1000));
if(!s)return <p>This sample date has passed.</p>;
const parts=[["days",Math.floor(s/86400)],["hours",Math.floor(s/3600)%24],["minutes",Math.floor(s/60)%60],["seconds",s%60]];
return <div><div className="grid grid-cols-4 gap-px bg-line">{parts.map(([l,v])=><div key={l} className="bg-ink py-4 text-center"><b className="block font-display text-3xl tabular-nums">{v}</b><span className="text-xs text-mute">{l}</span></div>)}</div><p className="mt-2 text-xs text-mute">Counting to a fictional date, not a confirmed event.</p></div>}
