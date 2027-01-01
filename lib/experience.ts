// Central demo configuration (invented people and venue). Edit values here.
export const experience={
 slug:"nova-reyes",title:"Nova Reyes Super Fan Visit",artist:"Nova Reyes (invented artist)",host:"Jules Park (invented guest host)",
 image:null as string|null, // path under /public, licensed images only
 venue:"Harbor Lights Arena",address:"1 Example Quay, Sample City, Demoland",
 date:null as string|null, // e.g. "2027-08-14T19:00:00Z"
 totalCredits:3000 as number|null,
 paidCredits:null as number|null,
 history:[] as {label:string;credits:number}[],
 status:"Demonstration only",
 description:"A made-up fan visit used to show how an experience page, countdown and balance overview could work."};
export function balance(total:number|null,paid:number|null){
 const ok=total!==null&&paid!==null&&paid>=0&&paid<=total;
 return {remaining:ok?total-paid:null,status:!ok?"Awaiting configuration":paid===total?"Settled (simulated)":paid===0?"Nothing paid (simulated)":"Partly paid (simulated)"};}
export const credits=(n:number|null)=>n===null?"Awaiting configuration":`${n.toLocaleString("en-US")} demo credits`;
