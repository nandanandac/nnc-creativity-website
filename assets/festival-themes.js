/* NNC Creativity — automatic Indian festival theme selector.
   Dates are maintained in Asia/Kolkata time. Lunar dates marked tentative
   should be checked against the local calendar before each year begins. */
(function(){
  "use strict";
  var schedule = [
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

  function indiaDate(){
    var parts = new Intl.DateTimeFormat("en-CA",{
      timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"
    }).formatToParts(new Date());
    var values = {};
    parts.forEach(function(p){values[p.type]=p.value;});
    return values.year+"-"+values.month+"-"+values.day;
  }
  function activate(event){
    document.documentElement.setAttribute("data-festival",event.key);
    var old = document.getElementById("nnc-festival-greeting");
    if(old) old.remove();
    var banner = document.createElement("aside");
    banner.id = "nnc-festival-greeting";
    banner.setAttribute("role","status");
    banner.setAttribute("aria-live","polite");
    var mark = document.createElement("span");
    mark.className = "nnc-festival-mark";
    mark.setAttribute("aria-hidden","true");
    mark.textContent = event.icon;
    var copy = document.createElement("span");
    copy.className = "nnc-festival-copy";
    var title = document.createElement("strong");
    title.textContent = event.name+" · NNC Creativity";
    var message = document.createElement("span");
    message.textContent = event.greeting;
    copy.appendChild(title);copy.appendChild(message);
    var close = document.createElement("button");
    close.type = "button";close.setAttribute("aria-label","Dismiss festival greeting");
    close.textContent = "×";
    close.addEventListener("click",function(){banner.remove();});
    banner.appendChild(mark);banner.appendChild(copy);banner.appendChild(close);
    document.body.appendChild(banner);
  }
  var today = indiaDate();
  var active = schedule.find(function(event){return today>=event.start && today<=event.end;});
  if(active){
    if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",function(){activate(active);},{once:true});
    else activate(active);
  }
  // Expose a read-only diagnostic label for future testing, not a visitor control.
  document.documentElement.setAttribute("data-festival-engine","active");
})(); 
