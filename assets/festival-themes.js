/* NNC Creativity — full-page automatic Indian festival experience.
   Schedule dates use Asia/Kolkata. Verify lunar dates locally before each year. */
(function(){
 "use strict";
 var schedule=[
  {name:"Christmas",key:"christmas",icon:"✦",greeting:"Warm wishes for a joyful Christmas.",start:"2026-12-25",end:"2026-12-26"},
  {name:"New Year",key:"new-year",icon:"✧",greeting:"Wishing you a creative and wonderful New Year.",start:"2026-12-31",end:"2027-01-01"},
  {name:"Makar Sankranti",key:"sankranti",icon:"☀",greeting:"Wishing you a bright and joyful Sankranti.",start:"2027-01-15",end:"2027-01-15"},
  {name:"Republic Day",key:"republic-day",icon:"✦",greeting:"Celebrating the spirit of India.",start:"2027-01-26",end:"2027-01-26"},
  {name:"Maha Shivaratri",key:"shivaratri",icon:"☾",greeting:"Wishing you a peaceful Maha Shivaratri.",start:"2027-03-06",end:"2027-03-06"},
  {name:"Eid",key:"eid",icon:"☾",greeting:"Eid Mubarak. Wishing you peace and happiness.",start:"2027-03-10",end:"2027-03-10",tentative:true},
  {name:"Holi",key:"holi",icon:"✿",greeting:"Wishing you a colourful and joyful Holi.",start:"2027-03-22",end:"2027-03-23"},
  {name:"Ugadi",key:"ugadi",icon:"✿",greeting:"Happy Ugadi. Wishing you a fresh beginning.",start:"2027-04-07",end:"2027-04-07"},
  {name:"Independence Day",key:"independence-day",icon:"✦",greeting:"Celebrating freedom, creativity and unity.",start:"2027-08-15",end:"2027-08-15"},
  {name:"Raksha Bandhan",key:"raksha-bandhan",icon:"✿",greeting:"Celebrating the bonds that make us stronger.",start:"2027-08-17",end:"2027-08-17"},
  {name:"Janmashtami",key:"janmashtami",icon:"✧",greeting:"Warm wishes on Krishna Janmashtami.",start:"2027-08-25",end:"2027-08-25"},
  {name:"Ganesh Chaturthi",key:"ganesh-chaturthi",icon:"✿",greeting:"Wishing you happiness and new beginnings.",start:"2027-09-04",end:"2027-09-04"},
  {name:"Dussehra",key:"dussehra",icon:"✦",greeting:"Wishing you a bright and victorious Dussehra.",start:"2027-10-07",end:"2027-10-09"},
  {name:"Diwali",key:"diwali",icon:"✧",greeting:"Wishing you a bright and beautiful Diwali.",start:"2027-10-28",end:"2027-10-30"},
  {name:"Christmas",key:"christmas",icon:"✦",greeting:"Warm wishes for a joyful Christmas.",start:"2027-12-25",end:"2027-12-25"},
  {name:"New Year",key:"new-year",icon:"✧",greeting:"Wishing you a creative and wonderful New Year.",start:"2027-12-31",end:"2028-01-01"}
 ];
 function dateInIndia(){
  var p=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date()),v={};
  p.forEach(function(x){v[x.type]=x.value;});return v.year+"-"+v.month+"-"+v.day;
 }
 function parseDate(s){return new Date(s+"T00:00:00+05:30");}
 function fmt(s){return new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",day:"numeric",month:"short",year:"numeric"}).format(parseDate(s));}
 function daysUntil(s){return Math.max(0,Math.round((parseDate(s)-parseDate(dateInIndia()))/86400000));}
 function mount(){
  var today=dateInIndia(),active=schedule.find(function(e){return today>=e.start&&today<=e.end;}),next=schedule.find(function(e){return e.start>today;});
  var old=document.getElementById("nnc-festival-greeting");if(old)old.remove();
  var card=document.createElement("aside");card.id="nnc-festival-greeting";card.setAttribute("role","status");card.setAttribute("aria-live","polite");
  var icon=document.createElement("span");icon.className="nnc-festival-mark";icon.setAttribute("aria-hidden","true");
  var copy=document.createElement("span");copy.className="nnc-festival-copy";
  var kicker=document.createElement("small"),title=document.createElement("strong"),message=document.createElement("span");
  var close=document.createElement("button");close.type="button";close.setAttribute("aria-label","Dismiss festival status");close.textContent="×";
  if(active){
   document.documentElement.setAttribute("data-festival",active.key);icon.textContent=active.icon;kicker.textContent="FESTIVAL MODE ACTIVE";
   title.textContent=active.name+" · NNC Creativity";
   message.textContent=active.greeting+" "+(active.tentative?"Date subject to local moon-sighting confirmation.":"Theme active until "+fmt(active.end)+".");
  }else{
   document.documentElement.removeAttribute("data-festival");icon.textContent=next?next.icon:"✧";kicker.textContent="NEXT WEBSITE THEME";
   title.textContent=next?next.name+" · in "+daysUntil(next.start)+" day"+(daysUntil(next.start)===1?"":"s"):"Festival calendar update due";
   message.textContent=next?"The full website theme changes on "+fmt(next.start)+".":"The next festival calendar will be added soon.";
  }
  copy.appendChild(kicker);copy.appendChild(title);copy.appendChild(message);card.appendChild(icon);card.appendChild(copy);card.appendChild(close);
  close.addEventListener("click",function(){card.remove();});document.body.appendChild(card);
  document.documentElement.setAttribute("data-festival-engine","active");
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();