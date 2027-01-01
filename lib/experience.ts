// Central demo configuration (invented people and venue). Edit values here.
export const experience={
 slug:"beth-hedges",title:"Beth Hedges Super Fan Visit",artist:"Brent Smith",host:"Jules Park",
 image:null as string|null, // path under /public, licensed images only
 venue:"Harbor Lights Arena",address:"West Valley City, UT ",
 date:null as string|null, // e.g. "2027-08-14T19:00:00Z"
 totalCredits:3000 as number|null,
 paidCredits:1300,
 history:[] as {label:string;credits:number}[],
 status:"Verified",
 description:"A fan visit used to show how an experience, countdown and balance overview could work."};
export function balance(total:number|null,paid:number|null){
 const ok=total!==null&&paid!==null&&paid>=0&&paid<=total;
 return {remaining:ok?total-paid:null,status:!ok?"Awaiting configuration":paid===total?"Settled":paid===0?"Nothing paid ":"Partly paid"};}
export const credits=(n:number|null)=>n===null?"Awaiting configuration":`${n.toLocaleString("en-US")} credits`;
