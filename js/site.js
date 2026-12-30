/* ================= DATA ================= */
const P=[
{id:"p1",name:"Sunflower Square Bag",name_ar:"شنطة سكوير عبّاد الشمس",cat:"Bags",price:1450,img:"assets/p1.jpg",sizes:["One size"],cut:"regular",fit:"One size, shoulder strap",fit_ar:"مقاس واحد بسير على الكتف",mats_ar:[["Yarn","قطن"],["Motif","مربعات"],["Care","غسيل يد بمية باردة"]],mats:[["Yarn","Cotton"],["Motif","Granny square"],["Care","Hand wash cold"]],story:"Squares joined one by one, each sunflower a small decision. Made to be recognised across a room.",story_ar:"مربعات متجمّعة واحدة واحدة، وكل عبّاد شمس قرار صغير. معمولة تتعرف من آخر أوضة.",kw:"bag granny square sunflower crochet شنطة مربعات عباد شمس"},
{id:"p2",name:"Field Tote",name_ar:"شنطة فيلد",cat:"Bags",price:1250,img:"assets/p2.jpg",sizes:["One size"],cut:"regular",fit:"One size, two handles",fit_ar:"مقاس واحد بإيدين",mats_ar:[["Yarn","قطن"],["Lining","قطن"],["Care","غسيل يد بمية باردة"]],mats:[["Yarn","Cotton"],["Lining","Cotton"],["Care","Hand wash cold"]],story:"A tote that carries the market, the book and the flowers. Two handles, one pocket, no fuss.",story_ar:"شنطة تاخد السوق والكتاب والورد. إيدين وجيب واحد ومن غير كلام كتير.",kw:"bag tote market شنطة توت سوق"},
{id:"p3",name:"Cream Shoulder Bag",name_ar:"شنطة كريم على الكتف",cat:"Bags",price:1650,img:"assets/p3.jpg",sizes:["One size"],cut:"regular",fit:"One size, sits on the shoulder",fit_ar:"مقاس واحد، بتقعد على الكتف",mats_ar:[["Yarn","قطن"],["Strap","حبل"],["Care","غسيل يد بمية باردة"]],mats:[["Yarn","Cotton"],["Strap","Cord"],["Care","Hand wash cold"]],story:"Cream thread worked into a soft crescent that sits on the shoulder and stays there.",story_ar:"خيط كريمي اشتغل على شكل هلال ناعم يقعد على الكتف ويثبت.",kw:"bag shoulder cream شنطة كتف كريمي"},
{id:"p4",name:"Heart Cardigan",name_ar:"كارديجان قلب",cat:"Tops",price:2400,img:"assets/p4.jpg",sizes:["S","M","L"],cut:"regular",fit:"True to size, open front",fit_ar:"مظبوط على المقاس، مفتوح من قدام",mats_ar:[["Yarn","قطن"],["Trim","حافة مضلعة"],["Care","غسيل يد بمية باردة"]],mats:[["Yarn","Cotton"],["Trim","Ribbed"],["Care","Hand wash cold"]],story:"A cardigan dotted with hearts, open at the front, warm without weight. The one you keep on the back of the chair.",story_ar:"كارديجان منقّط بالقلوب، مفتوح من قدام، دافي من غير تقل. اللي بيفضل على ظهر الكرسي.",kw:"cardigan hearts knit كارديجان قلب"},
{id:"p5",name:"Cream Crop Top",name_ar:"توب كروب كريمي",cat:"Tops",price:1100,img:"assets/p5.jpg",sizes:["XS","S","M","L"],cut:"regular",fit:"True to size, cropped",fit_ar:"مظبوط على المقاس، قصير",mats_ar:[["Yarn","قطن"],["Fit","قصير"],["Care","غسيل يد بمية باردة"]],mats:[["Yarn","Cotton"],["Fit","Cropped"],["Care","Hand wash cold"]],story:"Short, soft, and worked in one piece so nothing interrupts the line.",story_ar:"قصير وناعم ومشتغل قطعة واحدة عشان مفيش حاجة تقطع الخط.",kw:"top crop cream توب كروب"},
{id:"p6",name:"Sand Vest",name_ar:"فيست ساند",cat:"Tops",price:1950,img:"assets/p6.jpg",sizes:["S","M","L"],cut:"loose",fit:"Relaxed, size down for a close fit",fit_ar:"واسع، انزلي مقاس لو عايزة ضيق",mats_ar:[["Yarn","صوف"],["Pockets","اتنين"],["Care","غسيل يد بمية باردة"]],mats:[["Yarn","Wool"],["Pockets","Two"],["Care","Hand wash cold"]],story:"A long vest in sand wool, pockets low, edges clean. Worn open over everything.",story_ar:"فيست طويل بصوف لون الرمل، جيوب تحت وحواف نضيفة. بيتلبس مفتوح فوق أي حاجة.",kw:"vest wool sand فيست صوف"},
{id:"p7",name:"Fringe Dress",name_ar:"فستان شراشيب",cat:"Dresses",price:2850,img:"assets/p7.jpg",sizes:["XS","S","M","L"],cut:"regular",fit:"True to size, long fringe hem",fit_ar:"مظبوط على المقاس، وشراشيب طويلة",mats_ar:[["Yarn","قطن"],["Edge","شراشيب"],["Care","غسيل يد بمية باردة"]],mats:[["Yarn","Cotton"],["Edge","Fringe"],["Care","Hand wash cold"]],story:"A dress that ends in fringe, so every step finishes the sentence.",story_ar:"فستان بينتهي بشراشيب، فكل خطوة تكمّل الجملة.",kw:"dress fringe فستان شراشيب"},
{id:"p8",name:"Sea Dress",name_ar:"فستان البحر",cat:"Dresses",price:2600,img:"assets/p8.jpg",sizes:["XS","S","M","L"],cut:"regular",fit:"True to size, open shoulders",fit_ar:"مظبوط على المقاس، مفتوح عند الكتف",mats_ar:[["Yarn","قطن"],["Lining","قطن"],["Care","غسيل يد بمية باردة"]],mats:[["Yarn","Cotton"],["Lining","Cotton"],["Care","Hand wash cold"]],story:"Cream stitches, open at the shoulders, made for wind and salt.",story_ar:"غرز كريمي، مفتوح عند الكتفين، معمول للهوا والملح.",kw:"dress sea summer فستان بحر صيف"},
{id:"p9",name:"First Booties",name_ar:"بوتي أول خطوة",cat:"Shoes",price:450,img:"assets/p9.jpg",sizes:["0–3 m","3–6 m","6–9 m"],cut:"regular",fit:"Sized by age, soft sole",fit_ar:"بالمقاس العمري، نعل طري",mats_ar:[["Yarn","قطن"],["Sole","طري"],["Care","غسيل يد بمية باردة"]],mats:[["Yarn","Cotton"],["Sole","Soft"],["Care","Hand wash cold"]],story:"Two small booties, soft sole, tied with thread. A first pair for a first walk.",story_ar:"بوتي صغير، نعل طري، مربوط بالخيط. أول جوز لأول مشوار.",kw:"booties baby shoes بوتي بيبي"},
{id:"p10",name:"Blue Knit Throw",name_ar:"بطانية تريكو أزرق",cat:"Blankets",price:2900,img:"assets/p10.jpg",sizes:["One size"],cut:"regular",fit:"150 × 200 cm",fit_ar:"150 × 200 سم",mats_ar:[["Yarn","صوف تخين"],["Size","150 × 200 سم"],["Care","غسيل يد بمية باردة"]],mats:[["Yarn","Chunky wool"],["Size","150 × 200 cm"],["Care","Hand wash cold"]],story:"Chunky stitches in a blue that holds the light. Big enough for two and a nap.",story_ar:"غرز تقيلة بلون أزرق بيمسك النور. كبيرة تكفي اتنين وقيلولة.",kw:"blanket throw blue بطانية تريكو"},
{id:"p11",name:"Lavender Stripe Blanket",name_ar:"بطانية خطوط لافندر",cat:"Blankets",price:3200,img:"assets/p11.jpg",sizes:["One size"],cut:"regular",fit:"140 × 190 cm",fit_ar:"140 × 190 سم",mats_ar:[["Yarn","قطن"],["Size","140 × 190 سم"],["Care","غسيل يد بمية باردة"]],mats:[["Yarn","Cotton"],["Size","140 × 190 cm"],["Care","Hand wash cold"]],story:"Stripes in lavender and cream, wide enough for a chair and long enough for a nap.",story_ar:"خطوط لافندر وكريمي، واسعة تكفي كرسي وطويلة تكفي قيلولة.",kw:"blanket stripes lavender بطانية خطوط"},
{id:"p12",name:"Round Rug",name_ar:"سجادة دايرة",cat:"Home",price:4200,img:"assets/p12.jpg",sizes:["One size"],cut:"regular",fit:"120 cm across",fit_ar:"120 سم قطر",mats_ar:[["Yarn","حبل قطن"],["Size","120 سم"],["Care","تنضيف موضعي"]],mats:[["Yarn","Cotton cord"],["Size","120 cm"],["Care","Spot clean"]],story:"A round rug worked from the middle out, so the pattern grows like a year.",story_ar:"سجادة دائرية بتتشغل من النص لبره، فالرسمة بتكبر زي سنة.",kw:"rug round home سجادة بيت"},
{id:"p13",name:"Woven Basket",name_ar:"سبت مخروط",cat:"Home",price:950,img:"assets/p13.jpg",sizes:["One size"],cut:"regular",fit:"28 × 32 cm",fit_ar:"28 × 32 سم",mats_ar:[["Yarn","حبل ورقي"],["Size","28 × 32 سم"],["Care","مسح بقطعة مبلولة"]],mats:[["Yarn","Paper cord"],["Size","28 × 32 cm"],["Care","Wipe clean"]],story:"Holds the yarn, the keys or the bread. Keeps its shape.",story_ar:"بيشيل الخيوط أو المفاتيح أو العيش. ومحافظ على شكله.",kw:"basket home سبت بيت"},
{id:"p14",name:"Textured Cushion",name_ar:"كوشن بارز",cat:"Home",price:780,img:"assets/p14.jpg",sizes:["One size"],cut:"regular",fit:"45 × 45 cm, cover only",fit_ar:"45 × 45 سم، الغلاف بس",mats_ar:[["Yarn","قطن"],["Size","45 × 45 سم"],["Care","غسيل يد بمية باردة"]],mats:[["Yarn","Cotton"],["Size","45 × 45 cm"],["Care","Hand wash cold"]],story:"One cushion, a hundred small stitches. The kind you notice with your hand first.",story_ar:"كوشن واحد وفيه مية غرزة صغيرة. النوع اللي بتحسّه بإيدك الأول.",kw:"cushion pillow home كوشن مخدة"},
{id:"p15",name:"Plant Hanger",name_ar:"علاقة زرع",cat:"Home",price:520,img:"assets/p15.jpg",sizes:["One size"],cut:"regular",fit:"90 cm drop, pot not included",fit_ar:"طول 90 سم، الأصيص مش معاه",mats_ar:[["Yarn","حبل قطن"],["Size","90 سم"],["Care","مسح بقطعة مبلولة"]],mats:[["Yarn","Cotton cord"],["Size","90 cm"],["Care","Wipe clean"]],story:"Three cords, one knot, and the plant gets the window.",story_ar:"تلات حبال وعقدة واحدة، والنبات ياخد الشباك.",kw:"plant hanger macrame علاقة زرع"},
{id:"p16",name:"Sun Hat",name_ar:"قبعة شمس",cat:"Accessories",price:890,img:"assets/p16.jpg",sizes:["One size"],cut:"regular",fit:"One size, wide brim",fit_ar:"مقاس واحد، حافة واسعة",mats_ar:[["Yarn","قطن"],["Brim","واسعة"],["Care","تنضيف موضعي"]],mats:[["Yarn","Cotton"],["Brim","Wide"],["Care","Spot clean"]],story:"Wide brim, open stitch, shade that travels with you.",story_ar:"حافة واسعة وغرزة مفتوحة، وظل يمشي معاكي.",kw:"hat sun قبعة شمس"},
{id:"p17",name:"Yellow Bucket Hat",name_ar:"بكت هات أصفر",cat:"Accessories",price:860,img:"assets/p17.jpg",sizes:["S","M"],cut:"regular",fit:"Two sizes, close fit",fit_ar:"مقاسين، بيقعد محكم",mats_ar:[["Yarn","قطن"],["Brim","ضيقة"],["Care","غسيل يد بمية باردة"]],mats:[["Yarn","Cotton"],["Brim","Close"],["Care","Hand wash cold"]],story:"A bucket hat in yellow and cream, worked close so it keeps its shape.",story_ar:"بكت هات أصفر وكريمي، مشتغل ضيق عشان يحافظ على شكله.",kw:"hat bucket yellow بكت هات قبعة"},
{id:"p18",name:"Wool Mittens",name_ar:"جوانتي صوف",cat:"Accessories",price:560,img:"assets/p18.jpg",sizes:["One size"],cut:"regular",fit:"One size, lined wrist",fit_ar:"مقاس واحد، مبطن عند الرسغ",mats_ar:[["Yarn","صوف"],["Lining","قطن"],["Care","غسيل يد بمية باردة"]],mats:[["Yarn","Wool"],["Lining","Cotton"],["Care","Hand wash cold"]],story:"Two mittens, one pair of hands warm. Worked tight at the wrist.",story_ar:"جوانتين، وإيد دافية. مشتغل محكم عند الرسغ.",kw:"mittens gloves wool جوانتي صوف"},
{id:"p19",name:"Cat Plush",name_ar:"قط عرايس",cat:"Gifts",price:650,img:"assets/p19.jpg",sizes:["One size"],cut:"regular",fit:"18 cm tall",fit_ar:"18 سم طول",mats_ar:[["Yarn","قطن"],["Stuffing","حشو بوليستر"],["Care","غسيل يد بمية باردة"]],mats:[["Yarn","Cotton"],["Stuffing","Polyester"],["Care","Hand wash cold"]],story:"A cat that sits where you put it and never asks for anything.",story_ar:"قط بيقعد مكان ما تحطيه ومش بيطلب حاجة.",kw:"toy cat plush gift عرايس قط هدية"},
{id:"p20",name:"Doll Basket",name_ar:"سبت عرايس",cat:"Gifts",price:1400,img:"assets/p20.jpg",sizes:["One size"],cut:"regular",fit:"Set of five dolls",fit_ar:"طقم خمس عرايس",mats_ar:[["Yarn","قطن"],["Set","خمس عرايس"],["Care","غسيل يد بمية باردة"]],mats:[["Yarn","Cotton"],["Set","Five dolls"],["Care","Hand wash cold"]],story:"A basket of small friends, each one made to be given away.",story_ar:"سبت أصحاب صغيرين، كل واحد معمول عشان يتوهب.",kw:"dolls toys gift عرايس ألعاب هدية"},
{id:"p21",name:"Bunny Doll",name_ar:"أرنب عرايس",cat:"Gifts",price:720,img:"assets/p21.jpg",sizes:["One size"],cut:"regular",fit:"24 cm tall",fit_ar:"24 سم طول",mats_ar:[["Yarn","قطن"],["Stuffing","حشو بوليستر"],["Care","غسيل يد بمية باردة"]],mats:[["Yarn","Cotton"],["Stuffing","Polyester"],["Care","Hand wash cold"]],story:"Long ears, blue overalls, one steady look. Made for small hands.",story_ar:"ودان طويلة وأفرول أزرق ونظرة ثابتة. معمول لإيدين صغيرة.",kw:"bunny doll toy gift أرنب عرايس هدية"},
{id:"p22",name:"Sunflower Keychain",name_ar:"ميدالية عبّاد شمس",cat:"Gifts",price:180,img:"assets/p22.jpg",sizes:["One size"],cut:"regular",fit:"9 cm across",fit_ar:"9 سم",mats_ar:[["Yarn","قطن"],["Ring","معدن"],["Care","مسح بقطعة مبلولة"]],mats:[["Yarn","Cotton"],["Ring","Metal"],["Care","Wipe clean"]],story:"A sunflower for the keys, so you find them at the bottom of the bag.",story_ar:"عبّاد شمس للمفاتيح، عشان تلاقيهم في قاع الشنطة.",kw:"keychain gift sunflower ميدالية مفاتيح هدية"}
];
/* ===== CATALOG SOURCE: built-in starters, or the owner's catalog (local browser DB, or Supabase when piece-config.js has keys) ===== */
const CFG=window.PIECE_CFG||{};
const REMOTE=!!(CFG.url&&CFG.anonKey);
const DB_KEY=REMOTE?"piece_remote_cache":"piece_local_db";
let OWN_ROWS=null;
try{OWN_ROWS=JSON.parse(localStorage.getItem(DB_KEY)||"null");}catch(e){}
function rowToP(r){return {id:r.id,own:true,name:r.name,name_ar:r.name_ar||r.name,cat:r.cat,price:+r.price,img:r.img,cutimg:r.cut||null,card:!r.cut,
  sizes:(r.sizes&&r.sizes.length)?r.sizes:["S","M","L"],cut:"regular",fit:r.fit||"True to size",fit_ar:r.fit_ar||"\u0645\u0638\u0628\u0648\u0637 \u0639\u0644\u0649 \u0627\u0644\u0645\u0642\u0627\u0633",
  mats:[["Shell",r.mat||"See label"]],story:r.story||"",story_ar:r.story_ar||r.story||"",kw:(r.name||"").toLowerCase()};}
if(Array.isArray(OWN_ROWS)){P.length=0;OWN_ROWS.forEach(r=>P.push(rowToP(r)));}
if(REMOTE){
  fetch(CFG.url+"/rest/v1/products?select=*&order=sort.asc,created_at.asc",{headers:{apikey:CFG.anonKey,Authorization:"Bearer "+CFG.anonKey}})
   .then(r=>r.ok?r.json():Promise.reject(r.status)).then(rows=>{
     const meta=rows.some(x=>x.id==="_meta"),list=rows.filter(x=>x.id!=="_meta");
     const now=JSON.stringify(meta?list:null),had=localStorage.getItem(DB_KEY)||"null";
     if(now!==had&&!sessionStorage.getItem("piece_synced")){localStorage.setItem(DB_KEY,now);sessionStorage.setItem("piece_synced","1");location.reload();}
   }).catch(()=>{});
}
const CATS=["All",...new Set(P.map(p=>p.cat))];
let lang="en";try{lang=localStorage.getItem("piece_lang")||"en";}catch(e){}
const fmt=n=>(typeof lang!=="undefined"&&lang==="ar"?"\u062c.\u0645 ":"EGP ")+n.toLocaleString();
const $=id=>document.getElementById(id);

/* ================= STATE (persisted) ================= */
let bag=[],wish=[],cmp=[];
try{bag=JSON.parse(localStorage.getItem("piece_bag")||"[]");wish=JSON.parse(localStorage.getItem("piece_wish")||"[]");}catch(e){}
function save(){try{localStorage.setItem("piece_bag",JSON.stringify(bag));localStorage.setItem("piece_wish",JSON.stringify(wish));}catch(e){}}

let fCat="All",fMax=Math.max(4300,Math.ceil(Math.max(...P.map(p=>p.price))/100)*100),fSort="featured",fQuery="";
let toastT;
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("show"),2400);}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.1});

/* ================= SHOP GRID ================= */
function heartSvg(){return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#17160F" stroke-width="2"><path d="M12 21C7 16.5 3 13 3 8.8 3 6 5 4 7.5 4c1.8 0 3.4 1 4.5 2.6C13.1 5 14.7 4 16.5 4 19 4 21 6 21 8.8c0 4.2-4 7.7-9 12.2z"/></svg>';}
function cmpSvg(){return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#17160F" stroke-width="2"><path d="M8 7h13l-3.5-3.5M16 17H3l3.5 3.5"/></svg>';}
function visible(){
  let list=P.filter(p=>(fCat==="All"||p.cat===fCat)&&p.price<=fMax);
  if(fQuery){const q=fQuery.toLowerCase();list=list.filter(p=>(p.name+" "+p.cat+" "+p.kw+" "+p.story+" "+p.mats.flat().join(" ")+" "+(p.mats_ar?p.mats_ar.flat().join(" "):"")).toLowerCase().includes(q));}
  if(fSort==="low")list=[...list].sort((a,b)=>a.price-b.price);
  if(fSort==="high")list=[...list].sort((a,b)=>b.price-a.price);
  if(fSort==="name")list=[...list].sort((a,b)=>a.name.localeCompare(b.name));
  return list;
}
function renderGrid(){
  const list=visible(),g=$("grid");g.innerHTML="";
  $("countLine").textContent=`Showing ${list.length} of ${P.length} pieces`;
  if(!list.length){g.innerHTML=`<div class="empty-msg"><b>Nothing matches.</b>Loosen a filter or clear the search — the drop is small on purpose.</div>`;return;}
  list.forEach(p=>{
    const d=document.createElement("div");d.className="pcard reveal";
    d.innerHTML=`<div class="p-img">
      <img src="${p.img}" alt="${p.name}" loading="lazy">
      <button class="p-icon p-heart ${wish.some(w=>w.id===p.id)?"active":""}" data-id="${p.id}" aria-label="Wishlist ${p.name}">${heartSvg()}</button>
      <button class="p-icon p-compare ${cmp.some(c=>c===p.id)?"active":""}" data-id="${p.id}" aria-label="Compare ${p.name}">${cmpSvg()}</button>
      ${p.back?'<span class="p-back-tag">Front + back</span>':''}</div>
      <div class="p-info"><div class="p-cat">${p.cat}</div><div class="p-name">${p.name}</div><div class="p-price">${fmt(p.price)}</div></div>`;
    d.querySelector(".p-heart").onclick=e=>{e.stopPropagation();toggleWish(p);};
    d.querySelector(".p-compare").onclick=e=>{e.stopPropagation();toggleCmp(p.id);};
    d.onclick=()=>openQV(p);
    g.appendChild(d);io.observe(d);
  });
}
/* filter bar */
CATS.forEach(c=>{
  const b=document.createElement("button");b.className="chip"+(c==="All"?" on":"");b.textContent=c;
  b.onclick=()=>{fCat=c;document.querySelectorAll("#catChips .chip").forEach(x=>x.classList.toggle("on",x===b));renderGrid();};
  $("catChips").appendChild(b);
});
$("priceRange").oninput=e=>{fMax=+e.target.value;$("priceLabel").textContent=fmt(fMax);renderGrid();};
$("sortSel").onchange=e=>{fSort=e.target.value;renderGrid();};
let searchT;
$("searchInput").oninput=e=>{clearTimeout(searchT);searchT=setTimeout(()=>{fQuery=e.target.value.trim();renderGrid();},180);};
/* ================= WISHLIST ================= */
function toggleWish(p){
  const i=wish.findIndex(w=>w.id===p.id);
  if(i>=0){wish.splice(i,1);toast(p.name+" removed from wishlist");}
  else{wish.push(p);toast(p.name+" saved to wishlist");}
  save();syncBadges();renderGrid();renderWish();
}
function renderWish(){
  const w=$("wishItems");
  if(!wish.length){w.innerHTML='<div class="dr-empty">Nothing saved yet.<br>Tap the heart on any piece.</div>';return;}
  w.innerHTML="";
  wish.forEach(p=>{
    const d=document.createElement("div");d.className="dr-item";
    d.innerHTML=`<img src="${p.img}" alt="${p.name}"><div><div class="b-name">${p.name}</div><div class="b-meta">${p.cat}</div><div class="b-price">${fmt(p.price)}</div></div><button class="b-rm" aria-label="Remove">✕</button>`;
    d.querySelector(".b-rm").onclick=()=>toggleWish(p);
    d.onclick=e=>{if(!e.target.closest(".b-rm")){closeDrawers();openQV(p);}};
    w.appendChild(d);
  });
}

/* ================= COMPARE ================= */
function toggleCmp(id){
  const i=cmp.indexOf(id);
  if(i>=0)cmp.splice(i,1);
  else{if(cmp.length>=3){toast("Compare holds 3 pieces — remove one first");return;}cmp.push(id);}
  $("compareTray").classList.toggle("show",cmp.length>0);
  $("cmpCount").textContent=`Compare (${cmp.length})`;
  renderGrid();
}
$("openCmp").onclick=()=>{
  const t=$("cmpTable");const items=cmp.map(id=>P.find(p=>p.id===id));
  const rows=[["",items.map(p=>`<img src="${p.img}" alt="${p.name}">`).join("</div><div>")],
    ["Piece",items.map(p=>`<span class="cmp-name">${p.name}</span>`).join("</div><div>")],
    ["Price",items.map(p=>`<b class="mono" style="color:var(--blue)">${fmt(p.price)}</b>`).join("</div><div>")],
    ["Category",items.map(p=>p.cat).join("</div><div>")],
    ["Fit",items.map(p=>p.fit).join("</div><div>")],
    ["Material",items.map(p=>((lang==="ar"&&p.mats_ar)?p.mats_ar:p.mats)[0][1]).join("</div><div>")],
    ["Sizes",items.map(p=>p.sizes.join(" · ")).join("</div><div>")]];
  t.innerHTML=rows.map(r=>`<div class="cmp-row" style="grid-template-columns:120px repeat(${items.length},1fr)"><div class="c-label">${r[0]}</div><div>${r[1]}</div></div>`).join("");
  $("cmp").showModal();
};
$("cmpClose").onclick=()=>$("cmp").close();
$("cmp").addEventListener("click",e=>{if(e.target.id==="cmp")$("cmp").close();});

/* ================= QUICK VIEW ================= */
let qvP=null,qvSize=null,qvBack=false;
function openQV(p){
  qvP=p;qvSize=null;qvBack=false;
  $("qvImg").src=p.img;$("qvImg").alt=p.name+"";
  $("qvCat").textContent=p.cat+" — Drop 01";$("qvName").textContent=p.name;
  $("qvPrice").textContent=fmt(p.price);$("qvStory").textContent=p.story;
  $("qvMats").innerHTML=((lang==="ar"&&p.mats_ar)?p.mats_ar:p.mats).map(m=>`<b>${m[0]}</b> — ${m[1]}`).join("<br>")+`<br><b>FIT</b> — ${p.fit}`;
  $("qvFront").className="on";$("qvBack").className="";$("qvBack").style.display=p.back?"":"none";$("qvBack").style.display=$("qvFront").style.display=p.back?"":"none";$("qvBack").style.display=$("qvFront").style.display=p.back?"":"none";
  const sz=$("qvSizes");sz.innerHTML="";
  p.sizes.forEach(s=>{
    const b=document.createElement("button");b.type="button";b.className="chip";b.textContent=s;
    b.onclick=()=>{qvSize=s;sz.querySelectorAll(".chip").forEach(c=>c.classList.remove("sel"));b.classList.add("sel");};
    sz.appendChild(b);
  });
  if(p.sizes.length===1)sz.firstChild.click();
  $("qvWish").textContent=wish.some(w=>w.id===p.id)?"♥ Saved":"♡ Wishlist";
  $("qv").showModal();
}
$("qvFront").onclick=()=>{if(!qvP)return;qvBack=false;$("qvImg").src=qvP.img;$("qvFront").className="on";$("qvBack").className="";$("qvBack").style.display=p.back?"":"none";$("qvBack").style.display=$("qvFront").style.display=p.back?"":"none";$("qvBack").style.display=$("qvFront").style.display=p.back?"":"none";};
$("qvBack").onclick=()=>{if(!qvP||!qvP.back)return;qvBack=true;$("qvImg").src=qvP.back;$("qvBack").className="on";$("qvFront").className="";};
$("qvClose").onclick=()=>$("qv").close();
$("qv").addEventListener("click",e=>{if(e.target.id==="qv")$("qv").close();});
$("qvAdd").onclick=()=>{if(!qvSize){toast("Pick a size first");return;}addToBag(qvP,qvSize);$("qv").close();};
$("qvWish").onclick=()=>{toggleWish(qvP);$("qvWish").textContent=wish.some(w=>w.id===qvP.id)?"♥ Saved":"♡ Wishlist";};

/* ================= BAG ================= */
function addToBag(p,size){
  const ex=bag.find(it=>it.id===p.id&&it.size===size);
  if(ex){ex.qty=(ex.qty||1)+1;toast(p.name+" — quantity updated in your bag");}
  else{bag.push({id:p.id,name:p.name,img:p.img,cat:p.cat,price:p.price,size,qty:1});toast(p.name+" — added to your bag");}
  save();syncBadges();renderBag();
}
function renderBag(){
  const w=$("bagItems");
  if(!bag.length){w.innerHTML='<div class="dr-empty">Your bag is empty.<br>The drop is waiting.</div>';$("bagTotal").textContent=fmt(0);return;}
  w.innerHTML="";let total=0;
  bag.forEach((it,i)=>{
    const q=it.qty||1;total+=it.price*q;
    const d=document.createElement("div");d.className="dr-item";
    d.innerHTML=`<img src="${it.img}" alt="${it.name}"><div><div class="b-name">${it.name}</div><div class="b-meta">Size ${it.size} · ${it.cat}${q>1?` · ×${q}`:""}</div><div class="b-price">${fmt(it.price*q)}</div></div><button class="b-rm" aria-label="Remove ${it.name}">✕</button>`;
    d.querySelector(".b-rm").onclick=()=>{bag.splice(i,1);save();syncBadges();renderBag();};
    w.appendChild(d);
  });
  $("bagTotal").textContent=fmt(total);
}
$("checkoutBtn").onclick=()=>{if(!bag.length){toast(t("t_bagempty"));return;}$("checkoutNote").classList.add("show");};

/* ================= DRAWERS ================= */
function closeDrawers(){["wishDrawer","bagDrawer"].forEach(d=>$(d).classList.remove("open"));["wishOverlay","bagOverlay"].forEach(o=>$(o).classList.remove("open"));}
$("wishBtn").onclick=()=>{closeDrawers();renderWish();$("wishDrawer").classList.add("open");$("wishOverlay").classList.add("open");};
$("bagBtn").onclick=()=>{closeDrawers();renderBag();$("bagDrawer").classList.add("open");$("bagOverlay").classList.add("open");};
$("wishClose").onclick=closeDrawers;$("bagClose").onclick=closeDrawers;
$("wishOverlay").onclick=closeDrawers;$("bagOverlay").onclick=closeDrawers;
function syncBadges(){$("bagCount").textContent=bag.reduce((a,it)=>a+(it.qty||1),0);$("wishCount").textContent=wish.length;}
/* ================= SHOP THE LOOK ================= */
const LOOKS=[
 {id:"look-01",img:"assets/look-01.jpg",t_en:"Daylight, easy",t_ar:"نهار، على مهلي",
  s_en:"The sea dress and the cream bag, shot in the studio before the heat.",
  s_ar:"فستان البحر والشنطة الكريمي، في الاستوديو قبل الحر.",
  spots:[{pid:"p8",x:46,y:42},{pid:"p3",x:68,y:62}]},
 {id:"look-02",img:"assets/look-02.jpg",t_en:"Home, slow",t_ar:"بيت، على مهله",
  s_en:"The blue throw and the textured cushion, in the corner that gets the morning.",
  s_ar:"البطانية الزرقا والكوشن البارز، في الركنة اللي بتاخد نور الصبح.",
  spots:[{pid:"p10",x:32,y:50},{pid:"p14",x:63,y:50}]},
 {id:"look-03",img:"assets/look-03.jpg",t_en:"Evening, light",t_ar:"عصر، خفيف",
  s_en:"The sea dress again, with the sun hat, for the walk back from the water.",
  s_ar:"فستان البحر تاني، مع قبعة الشمس، لمشوار الرجوع من الماية.",
  spots:[{pid:"p8",x:50,y:42},{pid:"p16",x:50,y:20}]}
];
let lookIdx=0;
function renderLooks(){
  const l=LOOKS[lookIdx];if(!l)return;
  const im=$("lkImg");if(!im)return;
  im.src=l.img;im.alt=(lang==="ar"?(l.t_ar||l.t_en):l.t_en)+"ry";
  const sp=$("lkSpots");sp.innerHTML="";
  l.spots.forEach((sp2,i)=>{
    const pr=P.find(x=>x.id===sp2.pid);if(!pr)return;
    const b=document.createElement("button");
    b.type="button";b.className="lk-spot";b.style.left=sp2.x+"%";b.style.top=sp2.y+"%";b.textContent=(i+1);
    b.setAttribute("aria-label",L(pr,"name"));
    b.onclick=()=>{sp.querySelectorAll(".lk-spot").forEach(x=>x.classList.remove("on"));b.classList.add("on");openQV(pr);};
    sp.appendChild(b);
  });
  $("lkTitle").textContent=lang==="ar"?(l.t_ar||l.t_en):l.t_en;
  $("lkSub").textContent=lang==="ar"?(l.s_ar||l.s_en):l.s_en;
  const items=$("lkItems");items.innerHTML="";let total=0;
  l.spots.forEach(sp2=>{
    const pr=P.find(x=>x.id===sp2.pid);if(!pr)return;
    total+=pr.price;
    const d=document.createElement("div");d.className="lk-item";
    d.innerHTML=`<img src="${pr.img}" alt="${L(pr,"name")}" loading="lazy"><div><div class="li-name">${L(pr,"name")}</div><div class="li-cat">${catName(pr.cat)}</div><div class="li-price">${fmt(pr.price)}</div></div><span class="li-go">→</span>`;
    d.onclick=()=>openQV(pr);
    items.appendChild(d);
  });
  $("lkTotal").textContent=fmt(total);
  const dots=$("lkDots");dots.innerHTML="";
  LOOKS.forEach((x,i)=>{
    const b=document.createElement("button");b.type="button";b.className="lk-dot"+(i===lookIdx?" on":"");
    b.setAttribute("aria-label","Look "+(i+1));b.onclick=()=>{lookIdx=i;renderLooks();};
    dots.appendChild(b);
  });
}
$("lkPrev").onclick=()=>{lookIdx=(lookIdx-1+LOOKS.length)%LOOKS.length;renderLooks();};
$("lkNext").onclick=()=>{lookIdx=(lookIdx+1)%LOOKS.length;renderLooks();};

/* ================= SHOPPABLE VIDEO ================= */
const VIDEOS=P.filter(p=>p.video).map(p=>({pid:p.id,src:p.video,poster:p.img}));
let vdIdx=0;
function renderVideos(){
  const pl=$("vdPlayer"),rail=$("vdRail"),panel=$("vdPanel");if(!pl)return;
  if(!VIDEOS.length){
    pl.innerHTML=`<div class="vd-empty"><div class="ve-eyebrow">${t("vd_eyeb")}</div><h4>${t("vd_empty_t")}</h4><p>${t("vd_empty_p")}</p></div>`;
    rail.innerHTML="";
    panel.innerHTML=`<div class="eyebrow" style="margin-bottom:8px">${t("vd_eyeb")}</div><h3 class="lk-title">${t("vd_panel_t")}</h3><div class="lk-sub">${t("vd_panel_p")}</div>`;
    return;
  }
  if(vdIdx>=VIDEOS.length)vdIdx=0;
  const v=VIDEOS[vdIdx],pr=P.find(x=>x.id===v.pid);
  pl.innerHTML=`<video id="vdVideo" src="${v.src}" poster="${v.poster}" playsinline preload="metadata"></video>
    <div class="vd-prod"><img src="${pr.img}" alt=""><div><div class="vp-name">${L(pr,"name")}</div><div class="vp-price">${fmt(pr.price)}</div></div><button class="btn btn-blue" id="vdAdd" type="button">${t("qv_add")}</button></div>
    <div class="vd-ctl"><button class="vd-btn" id="vdPlay" type="button" aria-label="Play or pause">▶</button><button class="vd-btn" id="vdMute" type="button" aria-label="Sound">🔊</button><button class="vd-btn" id="vdFull" type="button" aria-label="Fullscreen">⤢</button></div>`;
  const vid=$("vdVideo");
  vid.onplay=()=>{$("vdPlay").textContent="❚❚";};
  vid.onpause=()=>{$("vdPlay").textContent="▶";};
  $("vdPlay").onclick=()=>{if(vid.paused)vid.play().catch(()=>{});else vid.pause();};
  $("vdMute").onclick=()=>{vid.muted=!vid.muted;$("vdMute").textContent=vid.muted?"🔇":"🔊";};
  $("vdFull").onclick=()=>{if(vid.requestFullscreen)vid.requestFullscreen().catch(()=>{});else if(vid.webkitEnterFullscreen)vid.webkitEnterFullscreen();};
  $("vdAdd").onclick=()=>openQV(pr);
  rail.innerHTML="";
  VIDEOS.forEach((x,i)=>{
    const pp=P.find(q=>q.id===x.pid);
    const b=document.createElement("button");b.type="button";b.className="vd-thumb"+(i===vdIdx?" on":"");
    b.setAttribute("aria-label",L(pp,"name"));
    b.innerHTML=`<img src="${x.poster}" alt="" loading="lazy">`;
    b.onclick=()=>{vdIdx=i;renderVideos();};
    rail.appendChild(b);
  });
  panel.innerHTML=`<div class="eyebrow" style="margin-bottom:8px">${t("vd_now")}</div><h3 class="lk-title">${L(pr,"name")}</h3><div class="lk-sub">${L(pr,"fit")}</div><div class="lk-total"><span>${t("cmp_price")}</span><b>${fmt(pr.price)}</b></div>`;
}

/* ================= I18N data ================= */
const CATS_AR={"All":"الكل","Bags":"شنط","Tops":"توبات","Dresses":"فساتين","Shoes":"أحذية","Blankets":"بطانيات","Home":"البيت","Accessories":"إكسسوارات","Gifts":"هدايا"};
const AR={};
P.forEach(p=>{const a=AR[p.id];if(a){p.name_ar=a.n;p.story_ar=a.s;p.fit_ar=a.f;}});
window.__STARTERS=JSON.parse(JSON.stringify(P));
function L(p,f){return lang==="ar"?(p[f+"_ar"]||p[f]):p[f];}
function catName(c){return lang==="ar"?(CATS_AR[c]||c):c;}
const MATS_AR={"Yarn":"الخيط","Hook":"الإبرة","Motif":"الموتيف","Trim":"الحافة","Edge":"الحافة","Pockets":"الجيوب","Brim":"الحافة","Stuffing":"الحشو","Ring":"الحلقة","Set":"المجموعة","Shell":"الخامة","Cut":"القصّة","Care":"العناية","Lining":"البطانة","Fit":"القصّة","Strap":"السير","Sole":"النعل","Size":"المقاس"};
function matLabel(m){return lang==="ar"?(MATS_AR[m]||m):m;}
const T={
en:{title:"Piece — More than just a piece",nav_shop:"Shop",nav_looks:"Shop the look",nav_videos:"Shoppable video",search_ph:"Search pieces, materials, moods…",
hero_eyeb:"More than just a piece",hero_h1:"Get dressed,<br><em>not distracted.</em>",hero_lede:"Piece is a Cairo brand of clothes and things for the home, worked by hand in small edits. <b>Shop a whole look straight off the picture</b>, <b>see the pieces in short films</b>, and <b>keep the look together in one bag</b> — before you spend a pound.",
cta_shop:"Shop the drop",cta_looks:"Shop the looks",stat1:"pieces in the first edit",stat2:"ways to shop",stat3:"city",statv1:""+P.length,statv2:"2",statv3:"1",
chip1b:"Sea Dress",chip1s:"EGP 2,600 · S–L",chip2b:"Drop 01 — Cairo Edit",chip2s:P.length+" pieces, first edit",aitag:"More than just a piece",
drop_eyeb:"Drop 01 — The Cairo Edit",d_d:"PIECES",d_h:"FAMILIES",d_m:"LOOKS",d_s:"CITY",drop_t:"New pieces, first look.",drop_ph:"you@email.com",drop_btn:"Join the list",drop_note:"Your email stays in this browser — nothing is sent.",
tools_eyeb:"Why Piece",tools_h2:"Four tools. <em>No guessing.</em>",
tool1t:"Shop the look",tool1p:"A whole outfit in one picture. Tap a dot on the piece you want and it opens with its price and sizes, ready for the bag.",tool1g:"Open the looks →",
tool2t:"Shoppable video",tool2p:"Short films of the edit with sound, pause and fullscreen. The piece on screen stays one tap from your bag.",tool2g:"Watch the drop →",
tool3t:"Shop the drop",tool3p:"Every piece with its yarn, its size and its price. Filter, search and sort — the grid works for you.",tool3g:"See all pieces →",
tool4t:"Wishlist & Compare",tool4p:"Heart what you love, then put up to three pieces side by side — price, yarn, size — and pick calmly.",tool4g:"Start comparing →",
shop_eyeb:"Drop 01 — The Cairo Edit",shop_h2:"Shop all <em>"+P.length+" pieces.</em>",shop_sub:"Every piece shows its yarn, its size and who it is for. Filter, search, compare — the grid works for you.",
maxprice:"MAX PRICE",sort_featured:"Featured",sort_low:"Price: low to high",sort_high:"Price: high to low",sort_name:"Name A–Z",
count:"Showing {a} of {b} pieces",empty_msg:"<b>Nothing matches.</b>Loosen a filter or clear the search — the edit is small on purpose.",
b_eyeb:"Tool 01",b_h2:"The Outfit <em>Builder.</em>",b_sub:"Pick one piece per slot. The look and its total update as you go — then the whole outfit lands in your bag in one tap.",
b_look:"Your look",b_total:"Look total",slot_top:"Top",slot_bottom:"Bottom",slot_layer:"Layer",slot_acc:"Accessory",b_add:"Add look to bag",b_share:"Share this look",
s_eyeb:"Tool 02",s_h2:"The Size <em>Finder.</em>",s_sub:"Three numbers, honest answers. It reads each piece's cut — oversized, second-skin, one-size — and tells you what to order.",
s_h:"Height (cm)",s_w:"Weight (kg)",s_fit:"How do you like your fit?",fit_slim:"Close",fit_regular:"Regular",fit_loose:"Relaxed",s_btn:"Find my sizes",s_results:"Your results",
s_idle:"Fill in your numbers and every piece in the drop gets a size call — including the one-size pieces that fit everyone.",
s_note:"Estimate only — this preview uses a size chart.",
sr_os:"Sized down — it's oversized.",sr_slim:"Sized up — it's a close fit.",sr_std:"Standard fit.",
s_shoes_note:"Shoes, bags and jewelry are true to size or one-size. Height {h}cm · {w}kg · {f} fit preference.",
try_eyeb:"Tool 03",try_h2:"The Virtual <em>Try-On.</em>",try_sub:"No photo of you needed. Pick pieces and they stack on one fitting board — build a whole look and see how it works together.",
try_hint_t:"The fitting room",try_hint_p:"Pick pieces from the rail. Stack as many as you like — drag each one into place and size it with the sliders.",
front:"Front",back:"Back",size_lbl:"Size",rot_lbl:"Rotate",remove_layer:"Remove this piece",clear_all:"Clear all",
try_note:"A prototype board: each piece's photo stacks on one board so you can build a whole look. No photo of you is ever needed or taken.",
lk_eyeb:"Shop the look",lk_h2:"Shop the <em>look.</em>",lk_sub:"One picture, every piece in it. Tap a dot to open the piece with its price and sizes, then drop it in your bag.",lk_in:"In this look",lk_total:"Look total",lk_note:"Every dot opens the same product, price and sizes as the shop grid — one catalog, no duplicates.",
vd_eyeb:"Shoppable video",vd_h2:"Watch it, <em>then wear it.</em>",vd_sub:"Short films of the edit. Play, pause, mute or go fullscreen — the piece on screen sits one tap from your bag.",vd_now:"On screen now",vd_empty_t:"The films are still being cut.",vd_empty_p:"The player is built — play, pause, sound, fullscreen and the tagged piece — and it goes live with the first clip.",vd_panel_t:"What this section will do",vd_panel_p:"Each clip carries its own piece tag: name, price and a button into the same bag.",
wish_t:"Wishlist",bag_t:"Your bag",total_lbl:"Total",checkout_btn:"Checkout",
checkout_note:"<b>Nothing is charged here.</b> The bag keeps your pieces while you look around.",
wish_empty:"Nothing saved yet.<br>Tap the heart on any piece.",bag_empty:"Your bag is empty.<br>The edit is waiting.",
cmp_t:"Side by side",cmp_tray:"Compare",cmp_piece:"Piece",cmp_price:"Price",cmp_cat:"Category",cmp_fit:"Fit",cmp_mat:"Material",cmp_sizes:"Sizes",
qv_add:"Add to bag",qv_wish:"♡ Wishlist",qv_wished:"♥ Saved",qv_try:"Try it on",qv_size_link:"Not sure? Find my size ↓",qv_comp:"Completes the look",drop01:"Drop 01",
f_p:"A Cairo brand of clothes and things for the home, worked by hand in small edits. Fewer pieces, made to stay.",f_store:"The brand",f_hon:"The details",
f_s1:"Drop 01 — Cairo Edit",f_s2:"Shop the look",f_s3:"Shoppable video",f_s4:"Wishlist & compare",
f_h1:"Worked by hand in Cairo",f_h2:"Prices in Egyptian pounds",f_h3:"Cotton, wool and thread",f_h4:"Looks are built from real pieces",
f_bottom:"<b>Piece — More than just a piece.</b> Cairo. © 2026 Piece, Cairo.",
t_wishadd:"saved to wishlist",t_wishrm:"removed from wishlist",t_cmpfull:"Compare holds 3 pieces — remove one first",t_picksize:"Pick a size first",
t_addbag:"added to your bag",t_qty:"quantity updated in your bag",t_bagempty:"Your bag is empty",t_pickone:"Pick at least one piece",
t_sizedef:"Sized pieces added in a default size — tap any to adjust",t_enterhw:"Enter a height and weight in range",
t_onmann:"— in the fitting room",t_notry:"This piece doesn't go in the fitting room — clothing only",
t_copied:"Look link copied — send it to a friend",t_lookload:"A shared look was loaded for you",
t_wl_ok:"You're on the list",t_wl_bad:"Enter a valid email",t_wl_dup:"This email is already on the list",size_pre:"Size"},
ar:{title:"Piece — أكتر من مجرد قطعة",nav_shop:"تسوقي",nav_looks:"تسوقي اللوك",nav_videos:"فيديو قابل للشراء",search_ph:"دوّري على قطعة، خامة، مود…",
hero_eyeb:"أكتر من مجرد قطعة",hero_h1:"اتلبسي،<br><em>ومتحتاريش.</em>",hero_lede:"Piece براند قاهري للبس وحاجات البيت، بيتشغل بالإيد على دفعات صغيرة. <b>تسوقي اللوك كله من الصورة نفسها</b>، و<b>شوفي القطع في فيديوهات قصيرة</b>، و<b>لمّي اللوك في شلة واحدة</b> — قبل ما تصرفي جنيه.",
cta_shop:"تسوقي الدروب",cta_looks:"شوفي اللوكس",stat1:"قطعة في أول دفعة",stat2:"طرق للتسوق",stat3:"مدينة",statv1:""+P.length,statv2:"2",statv3:"1",
chip1b:"فستان البحر",chip1s:"ج.م 2,600 · S–L",chip2b:"دروب 01 — كايرو إديت",chip2s:P.length+" قطعة، أول دفعة",aitag:"أكتر من مجرد قطعة",
drop_eyeb:"دروب 01 — كايرو إديت",d_d:"قطعة",d_h:"عائلات",d_m:"لوكس",d_s:"مدينة",drop_t:"جديد القطع يوصلك الأول.",drop_ph:"ايميلك",drop_btn:"انضمي للقايمة",drop_note:"إيميلك بيفضل في المتصفح ده — مفيش حاجة بتتبعت.",
tools_eyeb:"ليه Piece",tools_h2:"أربع أدوات. <em>مفيش تخمين.</em>",
tool1t:"تسوقي اللوك",tool1p:"لوك كامل في صورة واحدة. دوسي على النقطة اللي على القطعة اللي عجبتك وهتفتح بسعرها ومقاساتها، جاهزة للشلة.",tool1g:"افتحي اللوكس ←",
tool2t:"فيديو قابل للشراء",tool2p:"فيديوهات قصيرة للدفعة بصوت وإيقاف وشاشة كاملة. القطعة اللي على الشاشة على بعد ضغطة من شلتك.",tool2g:"اتفرجي على الدروب ←",
tool3t:"تسوقي الدروب",tool3p:"كل قطعة بخيطها ومقاسها وسعرها. فلتري ورتّبي ودوّري — الجريد شغال ليكي.",tool3g:"شوفي كل القطع ←",
tool4t:"المفضلة والمقارنة",tool4p:"اعملي قلب للي عجبك، وبعدين حطي لحد 3 قطع جنب بعض — سعر وخيط ومقاس — واختاري على مهلك.",tool4g:"ابدئي المقارنة ←",
shop_eyeb:"دروب 01 — كايرو إديت",shop_h2:"تسوقي <em>الـ"+P.length+" قطعة.</em>",shop_sub:"كل قطعة بتوضّح خيطها ومقاسها ولمين. فلتري ودوّري وقارني — الجريد شغال ليكي.",
maxprice:"أقصى سعر",sort_featured:"مميز",sort_low:"السعر: من الأقل",sort_high:"السعر: من الأعلى",sort_name:"الاسم أ–ي",
count:"بيعرض {a} من {b} قطعة",empty_msg:"<b>مفيش نتايج.</b>وسّعي الفلاتر أو امسحي البحث — الدفعة صغيرة بقصد.",
b_eyeb:"أداة 01",b_h2:"باني <em>اللوك.</em>",b_sub:"اختاري قطعة لكل خانة. اللوك وإجماليه بيتحدثوا أول بأول — وبعدين الأوتفيت كله بينزل شلتك بضغطة واحدة.",
b_look:"اللوك بتاعك",b_total:"إجمالي اللوك",slot_top:"توب",slot_bottom:"قطعة سفلية",slot_layer:"طبقة",slot_acc:"إكسسوار",b_add:"ضيفي اللوك للشلة",b_share:"شاركي اللوك ده",
s_eyeb:"أداة 02",s_h2:"حاسب <em>المقاس.</em>",s_sub:"3 أرقام، إجابات صريحة. بيقرا قصّة كل قطعة — أوفرسايز، سكند سكين، مقاس واحد — وبيقولك تطلبي إيه.",
s_h:"الطول (سم)",s_w:"الوزن (كجم)",s_fit:"بتحبي اللبس إزاي؟",fit_slim:"ضيق",fit_regular:"عادي",fit_loose:"واسع",s_btn:"اعرفي مقاساتي",s_results:"نتايجك",
s_idle:"اكتبي أرقامك وكل قطعة في الدروب هتاخد مقاس — حتى القطع اللي مقاس واحد بتناسب الكل.",
s_note:"تقدير بس — المعاينة دي بتستخدم جدول مقاسات.",
sr_os:"انزلنا مقاس — القصّة أوفرسايز.",sr_slim:"طلعنا مقاس — القصّة لاصقة.",sr_std:"قصّة عادية.",
s_shoes_note:"الأحذية والشنط والمجوهرات مقاسها مظبوط أو مقاس واحد. الطول {h} سم · {w} كجم · تفضيل القصّة: {f}.",
try_eyeb:"أداة 03",try_h2:"غرفة <em>القياس.</em>",try_sub:"مش محتاجين صورة ليكي. اختاري القطع وهي بتتركب على بورد واحدة — كوّني لوك كامل وشوفيه مع بعض.",
try_hint_t:"غرفة القياس",try_hint_p:"اختاري قطع من الشريط. ركّبي اللي يعجبك — اسحبي كل قطعة لمكانها وظبطيها بالسلايدرز.",
front:"قدام",back:"ورا",size_lbl:"الحجم",rot_lbl:"تدوير",remove_layer:"شيلي القطعة دي",clear_all:"امسحي الكل",
try_note:"بورد بروتوتايب: صورة كل قطعة بتتركّب على بورد واحدة عشان تكوّني اللوك كله. مفيش أي صورة ليكي مطلوبة أو بتتاخد.",
lk_eyeb:"تسوقي اللوك",lk_h2:"تسوقي <em>اللوك.</em>",lk_sub:"صورة واحدة فيها كل القطع. دوسي على أي نقطة تفتحلك القطعة بسعرها ومقاساتها، وبعدين نزّليها شلتك.",lk_in:"في اللوك ده",lk_total:"إجمالي اللوك",lk_note:"كل نقطة بتفتح نفس المنتج بنفس السعر والمقاسات اللي في جريد المتجر — كتالوج واحد ومفيش تكرار.",
vd_eyeb:"فيديو قابل للشراء",vd_h2:"اتفرجي عليه، <em>وبعدين البسيه.</em>",vd_sub:"فيديوهات قصيرة للدفعة. تشغيل وإيقاف وكتم وشاشة كاملة — والقطعة اللي على الشاشة على بعد ضغطة من شلتك.",vd_now:"على الشاشة دلوقتي",vd_empty_t:"الفيديوهات لسه بتتقص.",vd_empty_p:"المشغّل جاهز — تشغيل وإيقاف وصوت وشاشة كاملة ووسم القطعة — وهينزل مع أول كليب.",vd_panel_t:"القسم ده هيعمل إيه",vd_panel_p:"كل كليب بيشيل وسم القطعة بتاعه: الاسم والسعر وزرار بيودّي لنفس الشلة.",
wish_t:"المفضلة",bag_t:"شلتك",total_lbl:"الإجمالي",checkout_btn:"إتمام الشراء",
checkout_note:"<b>مفيش دفع بيحصل هنا.</b> الشلة بتحفظ قطعك وإنتي بتتفرجي.",
wish_empty:"لسه مفيش حاجة.<br>دوسي على القلب على أي قطعة.",bag_empty:"شلتك فاضية.<br>الدفعة مستنياكي.",
cmp_t:"جنب بعض",cmp_tray:"قارني",cmp_piece:"القطعة",cmp_price:"السعر",cmp_cat:"القسم",cmp_fit:"القصّة",cmp_mat:"الخامة",cmp_sizes:"المقاسات",
qv_add:"ضيفي للشلة",qv_wish:"♡ المفضلة",qv_wished:"♥ محفوظة",qv_try:"جرّبيها",qv_size_link:"مش متأكدة؟ اعرفي مقاسك ↓",qv_comp:"بيكمّلوا اللوك",drop01:"دروب 01",
f_p:"براند قاهري للبس وحاجات البيت، بيتشغل بالإيد على دفعات صغيرة. قطع أقل، معمولة تعيش.",f_store:"البراند",f_hon:"التفاصيل",
f_s1:"دروب 01 — كايرو إديت",f_s2:"تسوقي اللوك",f_s3:"فيديو قابل للشراء",f_s4:"المفضلة والمقارنة",
f_h1:"مشتغل بالإيد في القاهرة",f_h2:"الأسعار بالجنيه المصري",f_h3:"قطن وصوف وخيط",f_h4:"اللوكس مبنية من قطع حقيقية",
f_bottom:"<b>Piece — أكتر من مجرد قطعة.</b> القاهرة. © 2026 Piece، القاهرة.",
t_wishadd:"اتحفظت في المفضلة",t_wishrm:"اتشالت من المفضلة",t_cmpfull:"المقارنة بتاخد 3 قطع بالكتير — شيلي واحدة الأول",t_picksize:"اختاري المقاس الأول",
t_addbag:"نزلت شلتك",t_qty:"الكمية اتحدثت في شلتك",t_bagempty:"شلتك فاضية",t_pickone:"اختاري قطعة واحدة على الأقل",
t_sizedef:"القطع اتضافت بمقاس افتراضي — دوسي على أي واحدة تعدّليها",t_enterhw:"اكتبي طول ووزن في الحدود",
t_onmann:"— في غرفة القياس",t_notry:"القطعة دي مش بتتعرض في غرفة القياس — اللبس بس",
t_copied:"لينك اللوك اتنسخ — ابعتيه لصاحبتك",t_lookload:"لوك متشارك اتحمّل ليكي",
t_wl_ok:"انتي في القايمة",t_wl_bad:"اكتبي إيميل صحيح",t_wl_dup:"الإيميل ده مسجل قبل كده",size_pre:"مقاس"}
};
function t(k){return (T[lang]&&T[lang][k])||T.en[k]||k;}
/* ================= I18N apply ================= */
const SEL=[
["nav.main a:nth-child(1)","nav_shop"],["nav.main a:nth-child(2)","nav_looks"],["nav.main a:nth-child(3)","nav_videos"],
[".hero .eyebrow","hero_eyeb"],[".hero h1","hero_h1"],[".hero .lede","hero_lede"],
[".cta-row .btn-blue","cta_shop"],[".cta-row .btn-line","cta_looks"],
[".hstat:nth-child(1) span","stat1"],[".hstat:nth-child(2) span","stat2"],[".hstat:nth-child(3) span","stat3"],[".hstat:nth-child(1) b","statv1"],[".hstat:nth-child(2) b","statv2"],[".hstat:nth-child(3) b","statv3"],
[".hv-chip.c1 b","chip1b"],[".hv-chip.c1 span","chip1s"],[".hv-chip.c2 b","chip2b"],[".hv-chip.c2 span","chip2s"],[".hv-tag","aitag"],
[".tools .eyebrow","tools_eyeb"],[".tools h2.sec","tools_h2"],
[".tool-grid .tool:nth-child(1) h3","tool1t"],[".tool-grid .tool:nth-child(1) p","tool1p"],[".tool-grid .tool:nth-child(1) .t-go","tool1g"],
[".tool-grid .tool:nth-child(2) h3","tool2t"],[".tool-grid .tool:nth-child(2) p","tool2p"],[".tool-grid .tool:nth-child(2) .t-go","tool2g"],
[".tool-grid .tool:nth-child(3) h3","tool3t"],[".tool-grid .tool:nth-child(3) p","tool3p"],[".tool-grid .tool:nth-child(3) .t-go","tool3g"],
[".tool-grid .tool:nth-child(4) h3","tool4t"],[".tool-grid .tool:nth-child(4) p","tool4p"],[".tool-grid .tool:nth-child(4) .t-go","tool4g"],
["#shop .eyebrow","shop_eyeb"],["#shop h2.sec","shop_h2"],["#shop .sec-sub","shop_sub"],
["#wishDrawer h3","wish_t"],["#bagDrawer h3","bag_t"],[".dr-total span","total_lbl"],["#checkoutBtn","checkout_btn"],["#checkoutNote","checkout_note"],
["#cmp .cmp-head h3","cmp_t"],["#qvFront","front"],["#qvBack","back"],["#qvAdd","qv_add"],
["footer .f-grid > div:nth-child(1) p","f_p"],["footer .f-grid > div:nth-child(2) h5","f_store"],["footer .f-grid > div:nth-child(3) h5","f_hon"],
["footer .f-grid > div:nth-child(2) li:nth-child(2) a","f_s1"],["footer .f-grid > div:nth-child(2) li:nth-child(3) a","f_s2"],["footer .f-grid > div:nth-child(2) li:nth-child(4) a","f_s3"],["footer .f-grid > div:nth-child(2) li:nth-child(5) a","f_s4"],
["footer .f-grid > div:nth-child(3) li:nth-child(2)","f_h1"],["footer .f-grid > div:nth-child(3) li:nth-child(3)","f_h2"],["footer .f-grid > div:nth-child(3) li:nth-child(4)","f_h3"],["footer .f-grid > div:nth-child(3) li:nth-child(5)","f_h4"],
["footer .f-bottom","f_bottom"]
];
function renderChips(){
  const c=$("catChips");c.innerHTML="";
  CATS.forEach(cat=>{
    const b=document.createElement("button");b.className="chip"+(cat===fCat?" on":"");b.textContent=catName(cat);
    b.onclick=()=>{fCat=cat;document.querySelectorAll("#catChips .chip").forEach(x=>x.classList.toggle("on",x===b));renderGrid();};
    c.appendChild(b);
  });
}
function applyLang(){
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  document.title=t("title");
  SEL.forEach(([sel,key])=>{const el=document.querySelector(sel);if(el)el.innerHTML=t(key);});
  document.querySelectorAll("[data-i18n]").forEach(el=>{el.innerHTML=t(el.dataset.i18n);});
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>{el.placeholder=t(el.dataset.i18nPh);});
  $("searchInput").placeholder=t("search_ph");
  const sortMap={featured:"sort_featured",low:"sort_low",high:"sort_high",name:"sort_name"};
  document.querySelectorAll("#sortSel option").forEach(o=>{o.textContent=t(sortMap[o.value]||o.value);});
  const fp=document.querySelector(".f-price");if(fp)fp.childNodes[0].textContent=t("maxprice")+" ";$("priceLabel").textContent=fmt(fMax);
  $("langBtn").textContent=lang==="ar"?"EN":"ع";
  renderChips();renderGrid();renderWish();renderBag();renderLooks();renderVideos();
  $("cmpCount").textContent=t("cmp_tray")+" ("+cmp.length+")";
}
$("langBtn").onclick=()=>{lang=lang==="ar"?"en":"ar";try{localStorage.setItem("piece_lang",lang);}catch(e){}applyLang();};
/* ================= language-aware overrides (later declarations win) ================= */
function slotLabel(s){return t("slot_"+s.key);}
function scoreItem(p,q){
  const hay=(p.name+" "+p.cat+" "+p.kw+" "+p.story+" "+(p.name_ar||"")+" "+(p.story_ar||"")).toLowerCase();
  if(hay.includes(q))return 100;
  const words=hay.split(/[\s,.\-—]+/);
  if(words.some(w=>w.startsWith(q)))return 75;
  let qi=0;
  for(const ch of hay){if(ch===q[qi]){qi++;if(qi===q.length)return 40;}}
  return 0;
}
function visible(){
  let list=P.filter(p=>(fCat==="All"||p.cat===fCat)&&p.price<=fMax);
  if(fQuery){
    const q=fQuery.toLowerCase();
    list=list.map(p=>[scoreItem(p,q),p]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
    return list;
  }
  if(fSort==="low")list=[...list].sort((a,b)=>a.price-b.price);
  if(fSort==="high")list=[...list].sort((a,b)=>b.price-a.price);
  if(fSort==="name")list=[...list].sort((a,b)=>L(a,"name").localeCompare(L(b,"name"),lang==="ar"?"ar":"en"));
  return list;
}
function renderGrid(){
  const list=visible(),g=$("grid");g.innerHTML="";
  $("countLine").textContent=t("count").replace("{a}",list.length).replace("{b}",P.length);
  if(!list.length){g.innerHTML=`<div class="empty-msg">${t("empty_msg")}</div>`;return;}
  list.forEach(p=>{
    const nm=L(p,"name");
    const d=document.createElement("div");d.className="pcard reveal";
    d.innerHTML=`<div class="p-img">
      <img src="${p.img}" alt="${nm}" loading="lazy">
      <button class="p-icon p-heart ${wish.some(w=>w.id===p.id)?"active":""}" data-id="${p.id}" aria-label="Wishlist ${nm}">${heartSvg()}</button>
      <button class="p-icon p-compare ${cmp.some(c=>c===p.id)?"active":""}" data-id="${p.id}" aria-label="Compare ${nm}">${cmpSvg()}</button>
      ${p.back?'<span class="p-back-tag">Front + back</span>':''}</div>
      <div class="p-info"><div class="p-cat">${catName(p.cat)}</div><div class="p-name">${nm}</div><div class="p-price">${fmt(p.price)}</div></div>`;
    d.querySelector(".p-heart").onclick=e=>{e.stopPropagation();toggleWish(p);};
    d.querySelector(".p-compare").onclick=e=>{e.stopPropagation();toggleCmp(p.id);};
    d.onclick=()=>openQV(p);
    g.appendChild(d);io.observe(d);
  });
}
function toggleWish(p){
  const i=wish.findIndex(w=>w.id===p.id);
  if(i>=0){wish.splice(i,1);toast(L(p,"name")+" "+t("t_wishrm"));}
  else{wish.push(p);toast(L(p,"name")+" "+t("t_wishadd"));}
  save();syncBadges();renderGrid();renderWish();
}
function renderWish(){
  const w=$("wishItems");
  if(!wish.length){w.innerHTML=`<div class="dr-empty">${t("wish_empty")}</div>`;return;}
  w.innerHTML="";
  wish.forEach(p=>{
    const d=document.createElement("div");d.className="dr-item";
    d.innerHTML=`<img src="${p.img}" alt="${L(p,"name")}"><div><div class="b-name">${L(p,"name")}</div><div class="b-meta">${catName(p.cat)}</div><div class="b-price">${fmt(p.price)}</div></div><button class="b-rm" aria-label="Remove">✕</button>`;
    d.querySelector(".b-rm").onclick=()=>toggleWish(p);
    d.onclick=e=>{if(!e.target.closest(".b-rm")){closeDrawers();openQV(p);}};
    w.appendChild(d);
  });
}
function toggleCmp(id){
  const i=cmp.indexOf(id);
  if(i>=0)cmp.splice(i,1);
  else{if(cmp.length>=3){toast(t("t_cmpfull"));return;}cmp.push(id);}
  $("compareTray").classList.toggle("show",cmp.length>0);
  $("cmpCount").textContent=t("cmp_tray")+" ("+cmp.length+")";
  renderGrid();
}
$("openCmp").onclick=()=>{
  const items=cmp.map(id=>P.find(p=>p.id===id));
  const rows=[["",[""].concat(items.map(p=>`<img src="${p.img}" alt="${L(p,"name")}">`))],
    [t("cmp_piece"),[""].concat(items.map(p=>`<span class="cmp-name">${L(p,"name")}</span>`))],
    [t("cmp_price"),[""].concat(items.map(p=>`<b class="mono" style="color:var(--blue)">${fmt(p.price)}</b>`))],
    [t("cmp_cat"),[""].concat(items.map(p=>catName(p.cat)))],
    [t("cmp_fit"),[""].concat(items.map(p=>L(p,"fit")))],
    [t("cmp_mat"),[""].concat(items.map(p=>((lang==="ar"&&p.mats_ar)?p.mats_ar:p.mats)[0][1]))],
    [t("cmp_sizes"),[""].concat(items.map(p=>p.sizes.join(" · ")))]];
  $("cmpTable").innerHTML=rows.map(r=>`<div class="cmp-row" style="grid-template-columns:120px repeat(${items.length},1fr)"><div class="c-label">${r[0]}</div>${r[1].slice(1).map(c=>`<div>${c}</div>`).join("")}</div>`).join("");
  $("cmp").showModal();
};
function addToBag(p,size){
  const ex=bag.find(it=>it.id===p.id&&it.size===size);
  if(ex){ex.qty=(ex.qty||1)+1;toast(L(p,"name")+" — "+t("t_qty"));}
  else{bag.push({id:p.id,name:p.name,img:p.img,cat:p.cat,price:p.price,size,qty:1});toast(L(p,"name")+" — "+t("t_addbag"));}
  save();syncBadges();renderBag();
}
function renderBag(){
  const w=$("bagItems");
  if(!bag.length){w.innerHTML=`<div class="dr-empty">${t("bag_empty")}</div>`;$("bagTotal").textContent=fmt(0);return;}
  w.innerHTML="";let total=0;
  bag.forEach((it,i)=>{
    const q=it.qty||1;total+=it.price*q;
    const prod=P.find(x=>x.id===it.id);const nm=prod?L(prod,"name"):it.name;const ct=prod?catName(prod.cat):it.cat;
    const d=document.createElement("div");d.className="dr-item";
    d.innerHTML=`<img src="${it.img}" alt="${nm}"><div><div class="b-name">${nm}</div><div class="b-meta">${t("size_pre")} ${it.size} · ${ct}${q>1?` · ×${q}`:""}</div><div class="b-price">${fmt(it.price*q)}</div></div><button class="b-rm" aria-label="Remove ${nm}">✕</button>`;
    d.querySelector(".b-rm").onclick=()=>{bag.splice(i,1);save();syncBadges();renderBag();};
    w.appendChild(d);
  });
  $("bagTotal").textContent=fmt(total);
}
function openQV(p){
  qvP=p;qvSize=null;qvBack=false;
  $("qvImg").src=p.img;$("qvImg").alt=L(p,"name")+"";
  $("qvCat").textContent=catName(p.cat)+" — "+t("drop01");$("qvName").textContent=L(p,"name");
  $("qvPrice").textContent=fmt(p.price);$("qvStory").textContent=L(p,"story");
  $("qvMats").innerHTML=((lang==="ar"&&p.mats_ar)?p.mats_ar:p.mats).map(m=>`<b>${matLabel(m[0])}</b> — ${m[1]}`).join("<br>")+`<br><b>${matLabel("Fit")}</b> — ${L(p,"fit")}`;
  $("qvFront").className="on";$("qvBack").className="";$("qvBack").style.display=p.back?"":"none";$("qvBack").style.display=$("qvFront").style.display=p.back?"":"none";$("qvBack").style.display=$("qvFront").style.display=p.back?"":"none";
  const sz=$("qvSizes");sz.innerHTML="";
  p.sizes.forEach(s=>{
    const b=document.createElement("button");b.type="button";b.className="chip";b.textContent=s;
    b.onclick=()=>{qvSize=s;sz.querySelectorAll(".chip").forEach(c=>c.classList.remove("sel"));b.classList.add("sel");};
    sz.appendChild(b);
  });
  if(p.sizes.length===1)sz.firstChild.click();
  $("qvWish").textContent=wish.some(w=>w.id===p.id)?t("qv_wished"):t("qv_wish");
  fillComp(p);
  if(!$("qv").open)$("qv").showModal();
}
$("qvAdd").onclick=()=>{if(!qvSize){toast(t("t_picksize"));return;}addToBag(qvP,qvSize);$("qv").close();};
$("qvWish").onclick=()=>{toggleWish(qvP);$("qvWish").textContent=wish.some(w=>w.id===qvP.id)?t("qv_wished"):t("qv_wish");};
function fillComp(p){
  const mySlot=SLOTS.find(s=>s.cats.includes(p.cat));
  const box=$("qvComp");box.innerHTML="";
  SLOTS.filter(s=>s!==mySlot).forEach(s=>{
    const cand=P.find(x=>x.id!==p.id&&s.cats.includes(x.cat));
    if(!cand)return;
    const b=document.createElement("button");b.type="button";b.className="qc-thumb";
    b.innerHTML=`<img src="${cand.img}" alt="${L(cand,"name")}" loading="lazy"><div class="qc-name">${L(cand,"name")}</div><div class="qc-price">${fmt(cand.price)}</div>`;
    b.onclick=()=>openQV(cand);
    box.appendChild(b);
  });
  box.parentElement.style.display=box.children.length?"":"none";
}
/* ================= SLOTS (used by the "completes the look" rail) ================= */
const SLOTS=[{key:"top",label:"Top",cats:["Tops","Dresses"]},{key:"bottom",label:"Bottom",cats:["Blankets","Home"]},{key:"layer",label:"Layer",cats:["Bags"]},{key:"acc",label:"Accessory",cats:["Accessories","Shoes","Gifts"]}];
/* ================= drop numbers + list ================= */
function tickDrop(){
  const el=$("dropCount");if(!el)return;
  const pad=n=>String(n).padStart(2,"0");
  el.textContent=[pad(P.length),pad(new Set(P.map(p=>p.cat)).size),pad(LOOKS.length),pad(1)].join(" : ");
}
tickDrop();
$("wlBtn").onclick=()=>{
  const v=$("wlInput").value.trim().toLowerCase();
  const note=$("wlNote");
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){note.classList.remove("ok");note.textContent=t("t_wl_bad");return;}
  let list=[];try{list=JSON.parse(localStorage.getItem("piece_waitlist")||"[]");}catch(e){}
  if(list.includes(v)){note.classList.remove("ok");note.textContent=t("t_wl_dup");return;}
  list.push(v);try{localStorage.setItem("piece_waitlist",JSON.stringify(list));}catch(e){}
  note.classList.add("ok");note.textContent=t("t_wl_ok")+" ✓ — "+t("drop_note");
  $("wlInput").value="";toast(t("t_wl_ok"));
};
applyLang();


/* ================= INIT ================= */
renderGrid();renderWish();renderBag();syncBadges();renderLooks();renderVideos();
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
/* ================= ADMIN (hidden at #admin). Local mode needs no login; Supabase mode asks for the owner's sign-in ================= */
(function(){
  const CATS_ALL=["Dresses","Tops","Tailoring","Trousers","Skirts","Shoes","Bags","Jewelry","Accessories"];
  const A=id=>document.getElementById(id);
  const root=document.createElement("div");root.id="adm";
  root.style.cssText="display:none;position:fixed;inset:0;z-index:9999;background:#f5f3ec;color:#161611;overflow:auto;font-family:inherit";
  root.innerHTML=`<div style="max-width:980px;margin:0 auto;padding:22px 18px 60px">
   <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px">
     <div style="font-size:26px;font-weight:600;letter-spacing:-.5px">Piec<span style="color:#2e44ff">e</span> <span style="font-size:13px;font-weight:500;color:#6b675e;letter-spacing:0">Owner panel</span></div>
     <div><button type="button" id="admOut" class="btn btn-line" style="padding:8px 16px;font-size:13px;display:none">Sign out</button> <button type="button" id="admClose" class="btn btn-line" style="padding:8px 16px;font-size:13px">Back to the store</button></div></div>
   <div id="admLogin" style="display:none;max-width:380px;margin:60px auto;background:#fff;border-radius:18px;padding:26px;box-shadow:0 8px 30px rgba(0,0,0,.06)">
     <h3 style="margin:0 0 6px;font-size:22px">Owner sign in</h3><p style="margin:0 0 14px;font-size:13px;color:#6b675e">Only the store owner can change products.</p>
     <input id="admEmail" type="email" placeholder="Email" autocomplete="username" style="width:100%;margin-bottom:8px">
     <input id="admPass" type="password" placeholder="Password" autocomplete="current-password" style="width:100%;margin-bottom:12px">
     <button type="button" id="admSignIn" class="btn btn-blue" style="width:100%">Sign in</button><div id="admLoginMsg" style="font-size:13px;color:#b3261e;margin-top:10px;min-height:16px"></div></div>
   <div id="admMain" style="display:none">
     <div id="admBanner" style="font-size:12.5px;color:#6b675e;margin-bottom:14px"></div>
     <div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:20px" id="admGrid">
       <div style="background:#fff;border-radius:18px;padding:20px">
         <h3 id="admFormTitle" style="margin:0 0 10px;font-size:18px">Add a product</h3>
         <div style="display:grid;gap:8px">
           <input type="file" id="admFile" accept="image/*">
           <div id="admPrev" style="display:flex;align-items:center;gap:8px"></div>
           <input id="admName" placeholder="Product name (English)"><input id="admNameAr" placeholder="\u0627\u0633\u0645 \u0627\u0644\u0645\u0646\u062a\u062c (\u0639\u0631\u0628\u064a)" dir="rtl">
           <select id="admCat"></select><input id="admPrice" type="number" min="1" placeholder="Price in EGP">
           <input id="admSizes" placeholder="Sizes, comma separated (S, M, L)"><input id="admMat" placeholder="Material (optional)">
           <textarea id="admStory" rows="2" placeholder="Short description (English, optional)"></textarea><textarea id="admStoryAr" rows="2" dir="rtl" placeholder="\u0648\u0635\u0641 \u0642\u0635\u064a\u0631 (\u0639\u0631\u0628\u064a\u060c \u0627\u062e\u062a\u064a\u0627\u0631\u064a)"></textarea>
           <div style="display:flex;gap:8px"><button type="button" class="btn btn-blue" id="admSave" style="flex:1">Add product</button><button type="button" class="btn btn-line" id="admCancel" style="display:none">Cancel edit</button></div>
           <div id="admMsg" style="font-size:13px;min-height:18px;line-height:1.5"></div>
         </div></div>
       <div style="background:#fff;border-radius:18px;padding:20px"><h3 style="margin:0 0 8px;font-size:18px">Products <span id="admCount" style="color:#6b675e;font-weight:400"></span></h3><div id="admList"></div>
         <div style="margin-top:14px"><button type="button" class="btn btn-line" id="admReset" style="font-size:12px;padding:7px 14px;display:none">Restore starter products (this browser)</button></div></div>
     </div></div></div>`;
  document.body.appendChild(root);
  const st=document.createElement("style");st.textContent="#adm input,#adm select,#adm textarea{font:inherit;font-size:14px;padding:10px 12px;border:1px solid #d9d5c9;border-radius:10px;background:#fff;color:#161611}@media(max-width:760px){#admGrid{grid-template-columns:1fr!important}}";document.head.appendChild(st);
  const cs=A("admCat");CATS_ALL.forEach(c=>{const o=document.createElement("option");o.value=o.textContent=c;cs.appendChild(o);});

  let session=null;try{session=JSON.parse(sessionStorage.getItem("piece_sess")||"null");}catch(e){}
  let rows=null,editId=null,cur=null; /* cur = result of the last photo check */
  const msg=(t,bad)=>{const m=A("admMsg");m.textContent=t;m.style.color=bad?"#b3261e":"#1b6e3a";};
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const hdr=(json)=>{const h={apikey:CFG.anonKey,Authorization:"Bearer "+((session&&session.access_token)||CFG.anonKey)};if(json)h["Content-Type"]="application/json";return h;};

  /* ---- data layer ---- */
  async function loadRows(){
    if(!REMOTE){rows=Array.isArray(OWN_ROWS)?OWN_ROWS.slice():null;return;}
    const r=await fetch(CFG.url+"/rest/v1/products?select=*&order=sort.asc,created_at.asc",{headers:hdr()});
    if(!r.ok)throw new Error("Could not load products ("+r.status+")");
    const all=await r.json();rows=all.some(x=>x.id==="_meta")?all.filter(x=>x.id!=="_meta"):null;
  }
  function persistLocal(){localStorage.setItem(DB_KEY,JSON.stringify(rows));}
  function cacheRemote(){localStorage.setItem(DB_KEY,JSON.stringify(rows));sessionStorage.setItem("piece_synced","1");}
  async function upload(blob,name){
    const r=await fetch(CFG.url+"/storage/v1/object/products/"+name,{method:"POST",headers:Object.assign(hdr(),{"Content-Type":blob.type,"x-upsert":"true"}),body:blob});
    if(!r.ok)throw new Error("Photo upload failed ("+r.status+")");
    return CFG.url+"/storage/v1/object/public/products/"+name;
  }
  async function dbWrite(method,path,body){
    const r=await fetch(CFG.url+"/rest/v1/products"+path,{method,headers:Object.assign(hdr(true),{Prefer:"return=minimal,resolution=merge-duplicates"}),body:body?JSON.stringify(body):undefined});
    if(!r.ok)throw new Error("Save failed ("+r.status+"): "+(await r.text()).slice(0,120));
  }
  async function ensureCatalog(){ /* first time: bring the built-in starters in so they can be edited or deleted too */
    if(rows)return;
    const starters=JSON.parse(JSON.stringify(window.__STARTERS||[])).map((p,i)=>({id:p.id,name:p.name,name_ar:p.name_ar||"",cat:p.cat,price:p.price,sizes:p.sizes,story:p.story,story_ar:p.story_ar||"",fit:p.fit,fit_ar:p.fit_ar||"",mat:(p.mats&&p.mats[0]&&p.mats[0][1])||"",img:p.img,cut:p.id+".webp",sort:i}));
    rows=starters;
    if(REMOTE){await dbWrite("POST","",starters.concat([{id:"_meta",name:"_meta",cat:"-",price:0,sort:-1}]));cacheRemote();}else persistLocal();
  }

  /* ---- photo: automatic background removal for single-color backgrounds ---- */
  function cutout(img){
    const MAX=640,sc=Math.min(1,MAX/Math.max(img.naturalWidth,img.naturalHeight));
    const w=Math.round(img.naturalWidth*sc),h=Math.round(img.naturalHeight*sc);
    const c=document.createElement("canvas");c.width=w;c.height=h;
    const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(img,0,0,w,h);
    const orig=document.createElement("canvas");orig.width=w;orig.height=h;orig.getContext("2d").drawImage(c,0,0);
    const id=x.getImageData(0,0,w,h),d=id.data;
    const border=[];for(let i=0;i<w;i++){border.push(i,(h-1)*w+i);}for(let j=0;j<h;j++){border.push(j*w,j*w+w-1);}
    const med=k=>{const a=border.map(i=>d[i*4+k]).sort((p,q)=>p-q);return a[a.length>>1];};
    const bg=[med(0),med(1),med(2)];
    const dist=i=>Math.hypot(d[i*4]-bg[0],d[i*4+1]-bg[1],d[i*4+2]-bg[2]);
    const TOL=42;
    if(border.filter(i=>dist(i)<TOL).length/border.length<0.85)return {ok:false,reason:"The background is busy or not one color, so it cannot be cut out cleanly in the browser.",orig};
    const seen=new Uint8Array(w*h),st=[];
    border.forEach(i=>{if(dist(i)<TOL&&!seen[i]){seen[i]=1;st.push(i);}});
    while(st.length){const i=st.pop(),cx=i%w,cy=(i/w)|0;
      for(const [nx,ny] of [[cx+1,cy],[cx-1,cy],[cx,cy+1],[cx,cy-1]]){if(nx<0||ny<0||nx>=w||ny>=h)continue;const n=ny*w+nx;if(!seen[n]&&dist(n)<TOL){seen[n]=1;st.push(n);}}}
    let removed=0;for(let i=0;i<w*h;i++)if(seen[i])removed++;
    const frac=removed/(w*h);
    if(frac<0.25||frac>0.96)return {ok:false,reason:"The garment is too close to the background color (or fills the whole photo), so the cutout would be wrong.",orig};
    const a=new Float32Array(w*h);for(let i=0;i<w*h;i++)a[i]=seen[i]?0:255;
    const o=new Float32Array(w*h);
    for(let yy=1;yy<h-1;yy++)for(let xx=1;xx<w-1;xx++){let s=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)s+=a[(yy+dy)*w+xx+dx];o[yy*w+xx]=s/9;}
    for(let i=0;i<w*h;i++)d[i*4+3]=o[i]||0;
    x.putImageData(id,0,0);
    let x0=w,y0=h,x1=0,y1=0;for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++)if(d[(yy*w+xx)*4+3]>40){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(yy<y0)y0=yy;if(yy>y1)y1=yy;}
    const cw=x1-x0+1,ch=y1-y0+1,c2=document.createElement("canvas");c2.width=cw;c2.height=ch;c2.getContext("2d").drawImage(c,x0,y0,cw,ch,0,0,cw,ch);
    return {ok:true,canvas:c2,orig,pct:Math.round(frac*100)};
  }
  const toBlob=(cv,t,q)=>new Promise(r=>cv.toBlob(r,t,q));
  function fileToImg(f){return new Promise((res,rej)=>{const u=URL.createObjectURL(f),im=new Image();im.onload=()=>res(im);im.onerror=()=>rej(new Error("Could not read that image"));im.src=u;});}
  A("admFile").onchange=async e=>{
    const f=e.target.files[0];if(!f)return;
    try{const im=await fileToImg(f);cur=cutout(im);
      const pv=A("admPrev");pv.innerHTML="";const o=document.createElement("img");o.src=cur.orig.toDataURL("image/jpeg",.8);o.style.cssText="height:150px;border-radius:8px";pv.appendChild(o);
      if(cur.ok){const c=document.createElement("img");c.src=cur.canvas.toDataURL("image/webp",.9);c.style.cssText="height:150px;border-radius:8px;background:repeating-conic-gradient(#ddd 0 25%,#fff 0 50%) 0 0/14px 14px";pv.appendChild(c);msg("Background removed automatically ("+cur.pct+"% of the photo). Check the cutout on the right.");}
      else msg(cur.reason+" The product will still be added to the catalog.",true);
    }catch(err){cur=null;msg(err.message,true);}
  };

  /* ---- list + form ---- */
  function renderList(){
    const box=A("admList");box.innerHTML="";const list=rows||[];
    A("admCount").textContent="("+list.length+")";
    if(!rows)box.innerHTML='<div style="font-size:13px;color:#6b675e">The 14 starter products are still built in. Add your first product or tap "Edit" below to start managing them.</div><button type="button" class="btn btn-line" id="admImport" style="margin-top:10px;font-size:13px">Manage the starter products</button>';
    if(!rows){A("admImport").onclick=async()=>{try{await ensureCatalog();renderList();msg("Starter products imported. You can edit or delete them now.");}catch(e){msg(e.message,true);}};return;}
    if(!list.length)box.innerHTML='<div style="font-size:13px;color:#6b675e">No products yet. The store will show an empty shop until you add one.</div>';
    list.forEach(p=>{
      const r=document.createElement("div");r.style.cssText="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #eee";
      r.innerHTML=`<img src="${esc(p.img)}" style="width:40px;height:50px;object-fit:cover;border-radius:6px"><div style="flex:1;font-size:13px;min-width:0"><b>${esc(p.name)}</b><br><span style="color:#777">${esc(p.cat)} \u00b7 EGP ${p.price}${p.cut?"":" \u00b7 photo card"}</span></div><button type="button" class="btn btn-line" data-a="e" style="padding:6px 12px;font-size:12px">Edit</button> <button type="button" class="btn btn-line" data-a="d" style="padding:6px 12px;font-size:12px">Delete</button>`;
      r.querySelector('[data-a="e"]').onclick=()=>startEdit(p.id);
      r.querySelector('[data-a="d"]').onclick=()=>delRow(p);
      box.appendChild(r);
    });
  }
  function resetForm(){editId=null;cur=null;["admName","admNameAr","admPrice","admSizes","admMat","admStory","admStoryAr"].forEach(i=>A(i).value="");A("admFile").value="";A("admPrev").innerHTML="";A("admFormTitle").textContent="Add a product";A("admSave").textContent="Add product";A("admCancel").style.display="none";}
  function startEdit(id){
    const p=rows.find(r=>r.id===id);if(!p)return;resetForm();editId=id;
    A("admName").value=p.name;A("admNameAr").value=p.name_ar||"";A("admCat").value=p.cat;A("admPrice").value=p.price;A("admSizes").value=(p.sizes||[]).join(", ");A("admMat").value=p.mat||"";A("admStory").value=p.story||"";A("admStoryAr").value=p.story_ar||"";
    A("admFormTitle").textContent="Edit: "+p.name;A("admSave").textContent="Save changes";A("admCancel").style.display="";
    const im=document.createElement("img");im.src=p.img;im.style.cssText="height:110px;border-radius:8px";A("admPrev").appendChild(im);msg("Choose a new photo only if you want to replace it.");
    A("admMain").scrollIntoView();
  }
  A("admCancel").onclick=()=>{resetForm();msg("");};
  async function delRow(p){
    if(!confirm("Delete "+p.name+"?"))return;
    try{
      if(REMOTE)await dbWrite("DELETE","?id=eq."+encodeURIComponent(p.id));
      rows=rows.filter(r=>r.id!==p.id);REMOTE?cacheRemote():persistLocal();
      if(editId===p.id)resetForm();renderList();msg("Deleted. The store updates the next time the page loads.");
    }catch(e){msg(e.message,true);}
  }
  A("admSave").onclick=async()=>{
    const name=A("admName").value.trim(),price=+A("admPrice").value;
    if(!editId&&!cur){msg("Choose a photo first.",true);return;}
    if(!name){msg("Write the product name.",true);return;}
    if(!(price>0)){msg("Write a price.",true);return;}
    A("admSave").disabled=true;
    try{
      await ensureCatalog();
      const old=editId?rows.find(r=>r.id===editId):null;
      const id=editId||("own"+Date.now().toString(36));
      const row=Object.assign({},old||{},{id,name,name_ar:A("admNameAr").value.trim()||name,cat:A("admCat").value,price,
        sizes:A("admSizes").value.split(",").map(s=>s.trim()).filter(Boolean),mat:A("admMat").value.trim(),
        story:A("admStory").value.trim(),story_ar:A("admStoryAr").value.trim(),fit:"True to size",fit_ar:"\u0645\u0638\u0628\u0648\u0637 \u0639\u0644\u0649 \u0627\u0644\u0645\u0642\u0627\u0633",sort:old?old.sort:rows.length});
      if(!row.sizes.length)row.sizes=["S","M","L"];
      if(cur){
        const ts=Date.now();
        if(REMOTE){row.img=await upload(await toBlob(cur.orig,"image/jpeg",.82),id+"-"+ts+".jpg");row.cut=cur.ok?await upload(await toBlob(cur.canvas,"image/webp",.88),id+"-"+ts+".webp"):null;}
        else{row.img=cur.orig.toDataURL("image/jpeg",.82);row.cut=cur.ok?cur.canvas.toDataURL("image/webp",.88):null;}
      }
      if(REMOTE)await dbWrite("POST","",[row]);
      if(old)rows=rows.map(r=>r.id===id?row:r);else rows.push(row);
      try{REMOTE?cacheRemote():persistLocal();}catch(e){throw new Error("Browser storage is full. Delete a product first.");}
      resetForm();renderList();msg("Saved. Open the store page to see it (it updates on the next page load).");
    }catch(e){msg(e.message,true);}
    A("admSave").disabled=false;
  };
  A("admReset").onclick=()=>{if(confirm("Remove your catalog from this browser and bring back the 14 starter products?")){localStorage.removeItem(DB_KEY);location.hash="";location.reload();}};

  /* ---- sign in / open / close ---- */
  async function signIn(){
    A("admLoginMsg").textContent="";
    try{
      const r=await fetch(CFG.url+"/auth/v1/token?grant_type=password",{method:"POST",headers:{apikey:CFG.anonKey,"Content-Type":"application/json"},body:JSON.stringify({email:A("admEmail").value.trim(),password:A("admPass").value})});
      const j=await r.json();if(!r.ok||!j.access_token)throw new Error("Wrong email or password.");
      session={access_token:j.access_token};sessionStorage.setItem("piece_sess",JSON.stringify(session));A("admPass").value="";showMain();
    }catch(e){A("admLoginMsg").textContent=e.message;}
  }
  A("admSignIn").onclick=signIn;A("admPass").onkeydown=e=>{if(e.key==="Enter")signIn();};
  A("admOut").onclick=()=>{session=null;sessionStorage.removeItem("piece_sess");open();};
  async function showMain(){
    A("admLogin").style.display="none";A("admMain").style.display="";A("admOut").style.display=REMOTE?"":"none";A("admReset").style.display=REMOTE?"none":"";
    A("admBanner").textContent=REMOTE?"Connected to the store database. Changes are public for every visitor.":"Local mode: changes are saved in this browser only. Visitors on other devices will not see them until the store database is connected.";
    try{await loadRows();}catch(e){msg(e.message,true);if(REMOTE&&/401|403/.test(e.message)){session=null;sessionStorage.removeItem("piece_sess");open();return;}}
    renderList();
  }
  function open(){
    root.style.display="block";document.body.style.overflow="hidden";
    if(REMOTE&&!session){A("admLogin").style.display="";A("admMain").style.display="none";A("admOut").style.display="none";}else showMain();
  }
  function close(){root.style.display="none";document.body.style.overflow="";if(location.hash==="#admin")history.replaceState(null,"",location.pathname+location.search);}
  A("admClose").onclick=()=>{const dirty=true;close();location.reload();};
  window.addEventListener("hashchange",()=>{if(location.hash==="#admin")open();});
  if(location.hash==="#admin")open();
})();