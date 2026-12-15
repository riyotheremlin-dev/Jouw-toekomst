const messages={
 partner:{title:"Met je partner",text:"“Ik vind het fijn als we samen nadenken over anticonceptie en bescherming. Kunnen we rustig bespreken wat voor ons allebei goed voelt?”",next:"Kies een rustig moment. Vertel wat jij belangrijk vindt en vraag ook naar de wensen en grenzen van de ander. Je hoeft niet direct een besluit te nemen."},
 vrienden:{title:"Met vrienden",text:"“Ik hoor verschillende dingen over anticonceptie. Weet jij waar je betrouwbare informatie vindt? Ik wil liever niet zomaar iets van social media aannemen.”",next:"Je hoeft geen persoonlijke details te delen. Je kunt samen betrouwbare informatie bekijken, bijvoorbeeld op Sense.info."},
 anders:{title:"Iets anders / ik twijfel",text:"“Ik weet nog niet precies wat ik wil weten, maar ik wil graag betrouwbare informatie en even rustig kunnen nadenken.”",next:"Schrijf je vragen op en bekijk de bronnenpagina. Een huisarts of Sense kan helpen bij persoonlijke vragen."}
};
document.querySelectorAll(".choice").forEach(button=>button.addEventListener("click",()=>{
 const item=messages[button.dataset.situation];const box=document.getElementById("choice-result");
 if(box) box.innerHTML=`<strong>${item.title}</strong><p>${item.text}</p><p><b>Volgende stap:</b> ${item.next}</p>`;
}));
const starters={
 nadenken:{rustig:"Ik wil graag samen rustig nadenken over anticonceptie. Wat vind jij belangrijk en wat voelt voor ons allebei goed?",direct:"Laten we bespreken welke anticonceptie we gebruiken en wat we allebei willen.",appje:"Zullen we binnenkort even praten over anticonceptie? Ik vind het fijn als we daar samen over nadenken."},
 condoom:{rustig:"Ik vind het belangrijk dat we het ook over condooms en bescherming tegen soa's hebben. Kunnen we daar open over praten?",direct:"Ik wil dat we condooms en soa-bescherming bespreken voordat we seks hebben.",appje:"Kunnen we ook even afstemmen over condooms en soa-bescherming?"},
 grenzen:{rustig:"Ik wil graag vertellen wat mijn wensen en grenzen zijn, en ook horen wat die van jou zijn.",direct:"Dit zijn mijn grenzen. Ik wil dat we die allebei respecteren.",appje:"Ik wil graag even praten over wat voor ons wel en niet fijn voelt."},
 informatie:{rustig:"Ik heb online iets gelezen over anticonceptie en weet niet of het klopt. Zullen we het samen checken bij een betrouwbare bron?",direct:"Ik wil informatie die klopt. Zullen we dit bij Sense of de huisarts nakijken?",appje:"Ik zag iets online over anticonceptie. Zullen we samen checken of dat klopt?"}
};
let currentStarter="";
const make=document.getElementById("make-starter");
if(make) make.addEventListener("click",()=>{currentStarter=starters[document.getElementById("topic").value][document.getElementById("tone").value];document.getElementById("starter-result").textContent=currentStarter;});
const copy=document.getElementById("copy-starter");
if(copy) copy.addEventListener("click",async()=>{if(!currentStarter){document.getElementById("starter-result").textContent="Maak eerst een gespreksstarter.";return;}try{await navigator.clipboard.writeText(currentStarter);copy.textContent="Gekopieerd ✓";}catch(e){document.getElementById("starter-result").textContent=currentStarter+" (Selecteer en kopieer deze tekst handmatig.)";}});
if("serviceWorker" in navigator && location.protocol.startsWith("http")) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
