"use client";
import {useRef,useState} from "react";
import {notes} from "@/lib/data";
import {Empty} from "./ui";
export function CancelBooking(){const d=useRef<HTMLDialogElement>(null);const [off,setOff]=useState(false);
return <><button className="ghost mt-3" disabled={off} onClick={()=>d.current?.showModal()}>{off?"Sample booking cancelled (until reload)":"Cancel sample booking"}</button>
<dialog ref={d} className="card max-w-sm text-white backdrop:bg-black/80"><p className="mb-4">Cancel this sample booking? Nothing real changes.</p><button className="btn mr-2" onClick={()=>{setOff(true);d.current?.close()}}>Cancel booking</button><button className="ghost" onClick={()=>d.current?.close()}>Keep booking</button></dialog></>}
export function Notifications(){const [list,set]=useState(notes);return list.length?<ul className="space-y-2">{list.map(n=><li key={n} className="card flex justify-between gap-3">{n}<button className="underline" onClick={()=>set(list.filter(x=>x!==n))}>Dismiss</button></li>)}</ul>:<Empty text="No notifications. Reload to restore the samples."/>}
