"use client";
import Link from "next/link";
import {useState} from "react";
import {Eye,EyeOff} from "lucide-react";
const titles={login:"Login",register:"Create Account","forgot-password":"Reset password"};
export default function AuthForm({mode}:{mode:keyof typeof titles}){
const [show,setShow]=useState(false),[busy,setBusy]=useState(false),[err,setErr]=useState<Record<string,string>>({}),[done,setDone]=useState(false);
const fields=[...(mode==="register"?[["name","Full name","text","name"]]:[]),["email","Email","email","email"],...(mode!=="forgot-password"?[["password","Password","password",mode==="login"?"current-password":"new-password"]]:[]),...(mode==="register"?[["confirm","Confirm password","password","new-password"]]:[])];
function submit(ev:React.FormEvent<HTMLFormElement>){ev.preventDefault();const f=ev.currentTarget,d=new FormData(f),v=(k:string)=>String(d.get(k)??""),x:Record<string,string>={};
for(const [k,l] of fields)if(!v(k).trim())x[k]=`Enter your ${l.toLowerCase()}.`;
if(v("email")&&!/^\S+@\S+\.\S+$/.test(v("email")))x.email="Enter a valid email address.";
if(mode==="register"&&v("password")&&v("password").length<8)x.password="Use at least 8 characters.";
if(mode==="register"&&v("confirm")!==v("password"))x.confirm="Passwords do not match.";
setErr(x);setDone(false);if(Object.keys(x).length)return;setBusy(true);setTimeout(()=>{setBusy(false);setDone(true);f.reset()},600)}
return <main className="wrap max-w-md py-12"><h1>{titles[mode]}</h1><p className="my-3 text-mute">Preview form: accounts are not connected yet. Do not enter a real password.</p>
<form noValidate onSubmit={submit} className="card space-y-4">{fields.map(([k,l,t,a])=><div key={k}><label htmlFor={k}>{l}</label><div className="flex border border-line bg-ink">
<input id={k} name={k} autoComplete={a} type={t==="password"&&show?"text":t} aria-invalid={!!err[k]} aria-describedby={err[k]?k+"-e":undefined} className="w-full bg-transparent p-3"/>
{t==="password"&&<button type="button" onClick={()=>setShow(!show)} aria-label={show?"Hide password":"Show password"} className="px-3">{show?<EyeOff size={18}/>:<Eye size={18}/>}</button>}</div>
{err[k]&&<p id={k+"-e"} className="text-sm text-ember">{err[k]}</p>}</div>)}
<button className="btn w-full" disabled={busy}>{busy?"Checking…":"Check form"}</button>
<p role="status">{done&&"The form is valid. Nothing was sent or saved, and no account or email was created."}</p></form>
<p className="mt-4 flex gap-4 underline"><Link href="/login">Login</Link><Link href="/register">Create Account</Link><Link href="/forgot-password">Forgot password?</Link></p></main>}
