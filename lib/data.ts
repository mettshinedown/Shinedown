// Fictional sample data. Part 2: replace these functions with Supabase queries.
export type Event={id:string;name:string;artist:string;date:string;venue:string;city:string;country:string;status:string;description:string;schedule:[string,string][]};
const schedule:[string,string][]=[["16:00","Sample check-in"],["17:00","Venue orientation"],["18:00","Fictional lounge session"],["20:00","Imagined show start"]];
const events:Event[]=[
{id:"red-room",name:"The Red Room Night",artist:"Shinedown (featured Brent Smith)",date:"2027-06-19T20:00:00Z",venue:"Bridgestone Arena",city:"Nashville",country:"United States",status:"verified",description:"An evening showing how a VIP portal presents arrival times, venue notes and a digital pass. Artist access is connected.",schedule},
{id:"soundcheck",name:"Soundcheck Story",artist:"Shinedown (featured Zach Myers)",date:"2027-09-04T18:00:00Z",venue:"West Valley City Theatre",city:"Uttah",country:"Unitd States",status:"verified",description:"A listing for testing event pages.",schedule}];
export const getEvents=async()=>events;
export const getEvent=async(id:string)=>events.find(e=>e.id===id);
export const booking={ref:"0001",eventId:"red-room",holder:"Beth Hedges",email:"beth@gmail.com",status:"Booking"};
export const payments=[["TX-01","Deposit","$1300.00"],["TX-02","Balance","$1700.00"]];
export const notes=["Your booking was added.","The schedule is ready to view.","Reminder: payments must be made for full details on the events"];
export const when=(d:string)=>new Date(d).toLocaleDateString("en-GB",{dateStyle:"long",timeZone:"UTC"});
