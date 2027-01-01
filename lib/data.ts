// Fictional sample data. Part 2: replace these functions with Supabase queries.
export type Event={id:string;name:string;artist:string;date:string;venue:string;city:string;country:string;status:string;description:string;schedule:[string,string][]};
const schedule:[string,string][]=[["16:00","Sample check-in"],["17:00","Venue orientation"],["18:00","Fictional lounge session"],["20:00","Imagined show start"]];
const events:Event[]=[
{id:"red-room",name:"The Red Room Demo Night",artist:"Shinedown (featured in this demo)",date:"2027-06-19T20:00:00Z",venue:"Example Hall",city:"Sample City",country:"Demoland",status:"Demonstration only",description:"A made-up evening showing how a VIP portal presents arrival times, venue notes and a digital pass. No artist access is offered.",schedule},
{id:"soundcheck",name:"Soundcheck Story Demo",artist:"Shinedown (featured in this demo)",date:"2027-09-04T18:00:00Z",venue:"Placeholder Theatre",city:"Mockville",country:"Demoland",status:"Demonstration only",description:"A second fictional listing for testing event pages. It is not a tour date.",schedule}];
export const getEvents=async()=>events;
export const getEvent=async(id:string)=>events.find(e=>e.id===id);
export const booking={ref:"DEMO-0001",eventId:"red-room",holder:"Alex Sample",email:"alex@example.com",status:"Sample booking"};
export const payments=[["DEMO-TX-01","Sample deposit","$0.00 real ($50 simulated)"],["DEMO-TX-02","Sample balance","$0.00 real ($100 simulated)"]];
export const notes=["Your sample booking was added to this demo.","The fictional schedule is ready to view.","Reminder: no real admission or artist access exists."];
export const when=(d:string)=>new Date(d).toLocaleDateString("en-GB",{dateStyle:"long",timeZone:"UTC"});
