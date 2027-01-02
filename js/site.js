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
  fetch(CFG.url+"/rest/v1/products?select=*&order=sort.asc,created_at.asc",{headers:{apikey:CFG.anonKey,Authorization:"Bearer "+CFG.anonKey},cache:"no-store"})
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

const P_MIN=Math.floor(Math.min(...P.map(p=>p.price))/10)*10;
const P_MAX=Math.ceil(Math.max(...P.map(p=>p.price))/100)*100;
const P_STEP=10;
let fCat="All",fMin=P_MIN,fMax=P_MAX,fSort="featured",fQuery="";
let toastT;
/* the toast is built when there is something to say and taken out again after —
   an empty pill never sits in the page */
function toast(m){
  let t=document.getElementById("toast");
  if(!t){t=document.createElement("div");t.id="toast";t.setAttribute("role","status");document.body.appendChild(t);}
  t.textContent=m;t.classList.add("show");clearTimeout(toastT);
  toastT=setTimeout(()=>{
    t.classList.remove("show");
    setTimeout(()=>{if(t.parentNode&&!t.classList.contains("show"))t.parentNode.removeChild(t);},500);
  },2400);
}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.1});

/* ================= SHOP GRID ================= */
function heartSvg(){return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#171513" stroke-width="2"><path d="M12 21C7 16.5 3 13 3 8.8 3 6 5 4 7.5 4c1.8 0 3.4 1 4.5 2.6C13.1 5 14.7 4 16.5 4 19 4 21 6 21 8.8c0 4.2-4 7.7-9 12.2z"/></svg>';}
function cmpSvg(){return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#171513" stroke-width="2"><path d="M8 7h13l-3.5-3.5M16 17H3l3.5 3.5"/></svg>';}
function visible(){
  let list=P.filter(p=>(fCat==="All"||p.cat===fCat)&&p.price>=fMin&&p.price<=fMax);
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
    const d=document.createElement("div");d.className="pcard";
    d.innerHTML=`<div class="p-img">
      <img src="${p.img}" alt="${p.name}" loading="lazy">
      <button class="p-icon p-heart ${wish.some(w=>w.id===p.id)?"active":""}" data-id="${p.id}" aria-label="Wishlist ${p.name}">${heartSvg()}</button>
      <button class="p-icon p-compare ${cmp.some(c=>c===p.id)?"active":""}" data-id="${p.id}" aria-label="Compare ${p.name}">${cmpSvg()}</button>
      ${p.back?'<span class="p-back-tag">Front + back</span>':''}</div>
      <div class="p-info"><div class="p-cat">${p.cat}</div><div class="p-name">${p.name}</div><div class="p-price">${fmt(p.price)}</div></div>`;
    d.querySelector(".p-heart").onclick=e=>{e.stopPropagation();toggleWish(p);};
    d.querySelector(".p-compare").onclick=e=>{e.stopPropagation();toggleCmp(p.id);};
    d.onclick=()=>openQV(p);
    g.appendChild(d);
  });
}
/* filter bar */
CATS.forEach(c=>{
  const b=document.createElement("button");b.className="chip"+(c==="All"?" on":"");b.textContent=c;
  b.onclick=()=>{fCat=c;document.querySelectorAll("#catChips .chip").forEach(x=>x.classList.toggle("on",x===b));renderGrid();};
  $("catChips").appendChild(b);
});
/* price range: two thumbs on one line, bounds read from the catalogue */
(function(){
  const dual=document.querySelector(".fp-dual");
  if(!dual)return;
  const a=$("priceMin"),b=$("priceMax"),fill=$("priceFill");
  if(!a||!b||!fill)return;
  let drag=null,pending=false;
  const pos=v=>(v-P_MIN)/(P_MAX-P_MIN);
  const cur=()=>(lang==="ar"?"\u062c.\u0645 ":"EGP ");
  function draw(){
    a.min=b.min=P_MIN;a.max=b.max=P_MAX;a.step=b.step=P_STEP;
    a.value=fMin;b.value=fMax;
    const w=dual.clientWidth||0,t=16;
    const x1=8+pos(fMin)*(w-t),x2=8+pos(fMax)*(w-t);
    fill.style.left=x1+"px";fill.style.width=Math.max(0,x2-x1)+"px";
    $("priceLabel").innerHTML=cur()+'<bdi dir="ltr">'+fMin.toLocaleString()+" \u2013 "+fMax.toLocaleString()+"</bdi>";
    a.setAttribute("aria-label",lang==="ar"?"\u0623\u0642\u0644 \u0633\u0639\u0631":"Minimum price");
    b.setAttribute("aria-label",lang==="ar"?"\u0623\u0639\u0644\u0649 \u0633\u0639\u0631":"Maximum price");
  }
  function repaint(){
    if(pending)return;pending=true;
    requestAnimationFrame(()=>{pending=false;renderGrid();});
  }
  function setVal(p,which){
    p=Math.min(1,Math.max(0,p));
    const v=Math.round((P_MIN+p*(P_MAX-P_MIN))/P_STEP)*P_STEP;
    if(which==="min")fMin=Math.min(Math.max(v,P_MIN),fMax-P_STEP);
    else fMax=Math.max(Math.min(v,P_MAX),fMin+P_STEP);
    draw();repaint();
  }
  const at=e=>{const r=dual.getBoundingClientRect();return (e.clientX-r.left-8)/Math.max(1,r.width-16);};
  dual.addEventListener("pointerdown",e=>{
    e.preventDefault();
    const p=Math.min(1,Math.max(0,at(e)));
    drag=Math.abs(p-pos(fMin))<=Math.abs(p-pos(fMax))?"min":"max";
    try{dual.setPointerCapture(e.pointerId);}catch(err){}
    setVal(p,drag);
  });
  dual.addEventListener("pointermove",e=>{if(drag)setVal(at(e),drag);});
  const stop=()=>{drag=null;};
  dual.addEventListener("pointerup",stop);
  dual.addEventListener("pointercancel",stop);
  a.addEventListener("input",()=>{fMin=Math.min(+a.value,fMax-P_STEP);draw();repaint();});
  b.addEventListener("input",()=>{fMax=Math.max(+b.value,fMin+P_STEP);draw();repaint();});
  window.addEventListener("resize",draw,{passive:true});
  window.updatePrice=draw;
  draw();
})();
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
    ["Price",items.map(p=>`<b class="mono" style="color:var(--brand)">${fmt(p.price)}</b>`).join("</div><div>")],
    ["Category",items.map(p=>p.cat).join("</div><div>")],
    ["Fit",items.map(p=>p.fit).join("</div><div>")],
    ["Material",items.map(p=>((lang==="ar"&&p.mats_ar)?p.mats_ar:p.mats)[0][1]).join("</div><div>")],
    ["Sizes",items.map(p=>p.sizes.map(sizeLabel).join(" · ")).join("</div><div>")]];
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
  p.sizes.forEach(s=>{s=sizeLabel(s);
    const b=document.createElement("button");b.type="button";b.className="chip";b.textContent=s;
    b.onclick=()=>{qvSize=s;sz.querySelectorAll(".chip").forEach(c=>c.classList.remove("sel"));b.classList.add("sel");};
    sz.appendChild(b);
  });
  if(p.sizes.length===1)sz.firstChild.click();
  $("qvWish").textContent=wish.some(w=>w.id===p.id)?"♥ Saved":"♡ Wishlist";
  $("qv").showModal();
}
$("qvFront").onclick=()=>{if(!qvP)return;qvBack=false;$("qvImg").src=qvP.img;$("qvFront").className="on";$("qvBack").className="";$("qvBack").style.display=$("qvFront").style.display=qvP.back?"":"none";};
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

/* ================= DRAWERS ================= */
function closeDrawers(){["wishDrawer","bagDrawer"].forEach(d=>$(d).classList.remove("open"));["wishOverlay","bagOverlay"].forEach(o=>$(o).classList.remove("open"));}
$("wishBtn").onclick=()=>{closeDrawers();renderWish();$("wishDrawer").classList.add("open");$("wishOverlay").classList.add("open");};
$("bagBtn").onclick=()=>{closeDrawers();renderBag();$("bagDrawer").classList.add("open");$("bagOverlay").classList.add("open");};
$("wishClose").onclick=closeDrawers;$("bagClose").onclick=closeDrawers;
$("wishOverlay").onclick=closeDrawers;$("bagOverlay").onclick=closeDrawers;
function syncBadges(){const b=$("bagCount"),w=$("wishCount");if(b)b.textContent=bag.reduce((a,it)=>a+(it.qty||1),0);if(w){w.textContent=wish.length;w.hidden=wish.length===0;}}
/* ================= SHOPPABLE VIDEO ================= */
/* the films come from the data: a piece with a video is a film, nothing else is */
function videoFilms(){return P.filter(p=>p.video).map(p=>({pid:p.id,src:p.video,poster:p.img}));}
/* the owner can switch the whole section off from the admin (homepage_sections.is_visible) */
function videoSectionOff(){return !!(window.__VIDEO_ROW&&window.__VIDEO_ROW.is_visible===false);}
let vdIdx=0;
/* the section starts hidden in the HTML; this copy lets it come back if a film arrives later */
const VD_TMPL=(function(){const s=document.getElementById("videos");return s?s.cloneNode(true):null;})();
function dropVideoSection(){
  const s=document.getElementById("videos");
  if(s&&s.parentNode)s.parentNode.removeChild(s);
  /* a story button that pointed at the films now points at the brand page */
  document.querySelectorAll('a[href="#videos"]').forEach(function(a){a.setAttribute("href","about.html");});
}
function ensureVideoSection(){
  let s=document.getElementById("videos");
  if(!s&&VD_TMPL){s=VD_TMPL.cloneNode(true);const f=document.querySelector("footer");
    if(f&&f.parentNode)f.parentNode.insertBefore(s,f);else document.body.appendChild(s);}
  return s;
}
function renderVideos(){
  const VIDEOS=videoFilms();
  /* no films in the data, or the section switched off: it leaves the page and the DOM, heading and copy with it */
  if(!VIDEOS.length||videoSectionOff()){dropVideoSection();return;}
  const sec=ensureVideoSection();
  const pl=$("vdPlayer"),rail=$("vdRail"),panel=$("vdPanel");if(!pl)return;
  if(sec)sec.hidden=false;
  if(vdIdx>=VIDEOS.length)vdIdx=0;
  const v=VIDEOS[vdIdx],pr=P.find(x=>x.id===v.pid);
  pl.innerHTML=`<video id="vdVideo" src="${v.src}" poster="${v.poster}" playsinline preload="metadata"></video>
    <div class="vd-prod"><img src="${pr.img}" alt=""><div><div class="vp-name">${L(pr,"name")}</div><div class="vp-price">${fmt(pr.price)}</div></div><button class="btn btn-brand" id="vdAdd" type="button">${t("qv_add")}</button></div>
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

document.addEventListener("piece:videos",renderVideos);

/* ================= I18N data ================= */
const CATS_AR={"All":"الكل","Bags":"شنط","Tops":"قطع علوية","Dresses":"فساتين","Shoes":"أحذية","Blankets":"بطانيات","Home":"البيت","Accessories":"إضافات","Gifts":"هدايا"};
const AR={};
P.forEach(p=>{const a=AR[p.id];if(a){p.name_ar=a.n;p.story_ar=a.s;p.fit_ar=a.f;}});
window.__STARTERS=JSON.parse(JSON.stringify(P));
function sizeLabel(v){return lang==="ar"&&/^one size$/i.test(String(v||"").trim())?"مقاس واحد":v;}
function L(p,f){return lang==="ar"?(p[f+"_ar"]||p[f]):p[f];}
function catName(c){return lang==="ar"?(CATS_AR[c]||c):c;}
const MATS_AR={"Yarn":"الخيط","Hook":"الإبرة","Motif":"الموتيف","Trim":"الحافة","Edge":"الحافة","Pockets":"الجيوب","Brim":"الحافة","Stuffing":"الحشو","Ring":"الحلقة","Set":"المجموعة","Shell":"الخامة","Cut":"القصّة","Care":"العناية","Lining":"البطانة","Fit":"القصّة","Strap":"السير","Sole":"النعل","Size":"المقاس"};
function matLabel(m){return lang==="ar"?(MATS_AR[m]||m):m;}
const T={
en:{title:"Piece — More than just a piece",search_ph:"Search pieces, materials, moods…",
cta_videos:"The PIECE story",cta_shop:"Shop now",chip1b:"Sea Dress",chip1s:"EGP 2,600 · S–L",chip2b:"Drop 01 — Cairo Edit",chip2s:P.length+" pieces, first edit",aitag:"More than just a piece",manifesto_t:"More Than Just a Piece",
flash_eyeb:"Ends soon",flash_h2:"Flash <em>sale.</em>",fl_ends:"Ends in",fl_days:"days",fl_hours:"hrs",fl_mins:"min",fl_secs:"sec",
best_eyeb:"Best sellers",best_h2:"The ones <em>that keep going.</em>",

shop_eyeb:"Drop 01 — The Cairo Edit",shop_h2:"Shop all <em>"+P.length+" pieces.</em>",shop_sub:"Browse by category, or start with what just landed.",
maxprice:"MAX PRICE",price_lbl:"Price",sort_featured:"Featured",sort_low:"Price: low to high",sort_high:"Price: high to low",sort_name:"Name A–Z",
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
vd_eyeb:"Shoppable video",vd_h2:"Watch it, <em>then wear it.</em>",vd_sub:"Short films of the edit. Play, pause, mute or go fullscreen — the piece on screen sits one tap from your bag.",vd_now:"On screen now",vd_empty_t:"The films are still being cut.",vd_empty_p:"The player is built — play, pause, sound, fullscreen and the tagged piece — and it goes live with the first clip.",vd_panel_t:"What this section will do",vd_panel_p:"Each clip carries its own piece tag: name, price and a button into the same bag.",
wish_t:"Wishlist",bag_t:"Your bag",total_lbl:"Total",checkout_btn:"Checkout",
checkout_note:"<b>Nothing is charged here.</b> The bag keeps your pieces while you look around.",
wish_empty:"Nothing saved yet.<br>Tap the heart on any piece.",bag_empty:"Your bag is empty.<br>The edit is waiting.",
cmp_t:"Side by side",cmp_tray:"Compare",cmp_piece:"Piece",cmp_price:"Price",cmp_cat:"Category",cmp_fit:"Fit",cmp_mat:"Material",cmp_sizes:"Sizes",
qv_add:"Add to bag",qv_wish:"♡ Wishlist",qv_wished:"♥ Saved",qv_try:"Try it on",qv_size_link:"Not sure? Find my size ↓",qv_comp:"Completes the look",drop01:"Drop 01",
f_p:"A Cairo brand of clothes and things for the home, worked by hand in small batches. Fewer pieces, made to stay.",f_store:"The brand",f_hon:"The details",
f_h1:"Worked by hand in Cairo",f_h2:"Prices in Egyptian pounds",f_h3:"Cotton, wool and thread",f_h4:"Looks are built from real pieces",
f_bottom:"<b>Piece — More than just a piece.</b> Cairo. © 2026 Piece, Cairo.",f_about:"About PIECE",f_faq:"Questions",f_ship:"Shipping",f_ret:"Returns",f_contact:"Contact",view_bag:"View the full bag",cmp_open:"Open",
t_wishadd:"saved to wishlist",t_wishrm:"removed from wishlist",t_cmpfull:"Compare holds 3 pieces — remove one first",t_picksize:"Pick a size first",
t_addbag:"added to your bag",t_qty:"quantity updated in your bag",t_bagempty:"Your bag is empty",t_pickone:"Pick at least one piece",
t_sizedef:"Sized pieces added in a default size — tap any to adjust",t_enterhw:"Enter a height and weight in range",
t_onmann:"— in the fitting room",t_notry:"This piece doesn't go in the fitting room — clothing only",
t_copied:"Look link copied — send it to a friend",t_lookload:"A shared look was loaded for you",
size_pre:"Size"},
ar:{title:"Piece. أكتر من مجرد قطعة",search_ph:"دوّري على قطعة، خامة، أو مزاج…",
cta_videos:"حكاية PIECE",cta_shop:"تسوقي الآن",chip1b:"فستان البحر",chip1s:"ج.م 2,600 · S–L",chip2b:"الدفعة الأولى: القاهرة",chip2s:P.length+" قطعة، أول دفعة",aitag:"أكتر من مجرد قطعة",manifesto_t:"أكثر من مجرد قطعة",
flash_eyeb:"لآخر وقت",flash_h2:"سيل <em>سريع.</em>",fl_ends:"باقي",fl_days:"يوم",fl_hours:"ساعة",fl_mins:"دقيقة",fl_secs:"ثانية",
best_eyeb:"الأكثر مبيعًا",best_h2:"القطع <em>اللي بتفضل معاكي.</em>",

shop_eyeb:"الدفعة الأولى: القاهرة",shop_h2:"تسوقي <em>الـ"+P.length+" قطعة.</em>",shop_sub:"اتفرجي حسب القسم، أو ابدئي باللي وصل آخر حاجة.",
maxprice:"أقصى سعر",price_lbl:"السعر",sort_featured:"مميز",sort_low:"السعر: من الأقل",sort_high:"السعر: من الأعلى",sort_name:"الاسم أ–ي",
count:"بيعرض {a} من {b} قطعة",empty_msg:"<b>مفيش نتايج.</b>وسّعي البحث أو امسحيه. الدفعة صغيرة بقصد.",
b_eyeb:"أداة 01",b_h2:"باني <em>الطقم.</em>",b_sub:"اختاري قطعة لكل خانة، وشوفي الطقم كامل وإجماليه قدامك.",
b_look:"الطقم بتاعك",b_total:"إجمالي الطقم",slot_top:"علوي",slot_bottom:"سفلي",slot_layer:"طبقة",slot_acc:"إضافة",b_add:"ضيفي الطقم للشنطة",b_share:"شاركي الطقم ده",
s_eyeb:"أداة 02",s_h2:"حاسب <em>المقاس.</em>",s_sub:"3 أرقام، إجابات صريحة. بنقرا قصّة كل قطعة. واسع، ولا على الجسم، ولا مقاس واحد. وبنقولك تطلبي إيه.",
s_h:"الطول (سم)",s_w:"الوزن (كجم)",s_fit:"بتحبي اللبس إزاي؟",fit_slim:"ضيق",fit_regular:"عادي",fit_loose:"واسع",s_btn:"اعرفي مقاساتي",s_results:"نتايجك",
s_idle:"اكتبي أرقامك، وهنقولك تطلبي أي مقاس في كل قطعة.",
s_note:"تقدير من جدول مقاسات، مش مقاس مضمون.",
sr_os:"نزّلنا مقاس. القطعة واسعة.",sr_slim:"طلعنا مقاس. القطعة على الجسم.",sr_std:"قصّة عادية.",
s_shoes_note:"الأحذية والشنط والمجوهرات مقاسها مظبوط أو مقاس واحد. الطول {h} سم · {w} كجم · تفضيل القصّة: {f}.",
try_eyeb:"أداة 03",try_h2:"لوحة <em>القياس.</em>",try_sub:"اختاري القطع وشوفيها متجمّعة مع بعض، زي ما هتلبسيها.",
try_hint_t:"لوحة القياس",try_hint_p:"اختاري قطع من الشريط، واسحبي كل قطعة لمكانها.",
front:"قدام",back:"ورا",size_lbl:"الحجم",rot_lbl:"تدوير",remove_layer:"شيلي القطعة دي",clear_all:"امسحي الكل",
try_note:"ركّبي الطقم على لوحة واحدة، وشوفيه قبل ما تطلبي.",
vd_eyeb:"مقاطع قصيرة",vd_h2:"اتفرجي عليه، <em>وبعدين البسيه.</em>",vd_sub:"مقاطع قصيرة للقطعة وهي بتتلبس.",vd_now:"تشغيل وإيقاف وصوت، والقطعة موضوعة على الشاشة.",vd_empty_t:"المقطعهات لسه بتتقص.",vd_empty_p:"المشغّل جاهز. تشغيل وإيقاف وصوت وشاشة كاملة ووسم القطعة. وهينزل مع أول كليب.",vd_panel_t:"القسم ده هيعمل إيه",vd_panel_p:"كل كليب بيشيل وسم القطعة بتاعه: الاسم والسعر وزرار بيودّي لنفس الشنطة.",
wish_t:"المفضلة",bag_t:"شنطتك",total_lbl:"الإجمالي",checkout_btn:"إتمام الشراء",
checkout_note:"<b>مفيش دفع بيحصل هنا.</b> الشنطة بتحفظ قطعك لحد ما تخلصي.",
wish_empty:"لسه مفيش حاجة.<br>دوسي على القلب على أي قطعة.",bag_empty:"شنطتك فاضية.<br>الدفعة مستنياكي.",
cmp_t:"جنب بعض",cmp_tray:"قارني",cmp_piece:"القطعة",cmp_price:"السعر",cmp_cat:"القسم",cmp_fit:"القصّة",cmp_mat:"الخامة",cmp_sizes:"المقاسات",
qv_add:"ضيفي للشنطة",qv_wish:"♡ المفضلة",qv_wished:"♥ محفوظة",qv_try:"جرّبيها",qv_size_link:"مش متأكدة؟ اعرفي مقاسك ↓",qv_comp:"بيكمّلوا الطقم",drop01:"الدفعة الأولى",
f_p:"Piece بتعمل قطع بالإيد في القاهرة، على دفعات صغيرة. قطع أقل، معمولة تعيش.",f_store:"المتجر",f_hon:"التفاصيل",
f_h1:"مشتغل بالإيد في القاهرة",f_h2:"الأسعار بالجنيه المصري",f_h3:"قطن وصوف وخيط",f_h4:"الأطقم مبنية من قطع حقيقية",
f_bottom:"<b>Piece. أكتر من مجرد قطعة.</b> القاهرة. © 2026 Piece، القاهرة.",f_about:"عن PIECE",f_faq:"أسئلة",f_ship:"الشحن",f_ret:"الإرجاع",f_contact:"تواصل",view_bag:"شوفي الشنطة كلها",cmp_open:"افتحي",
t_wishadd:"اتحفظت في المفضلة",t_wishrm:"اتشالت من المفضلة",t_cmpfull:"المقارنة بتاخد 3 قطع بالكتير. شيلي واحدة الأول",t_picksize:"اختاري المقاس الأول",
t_addbag:"نزلت شلتك",t_qty:"الكمية اتحدثت في شلتك",t_bagempty:"شلتك فاضية",t_pickone:"اختاري قطعة واحدة على الأقل",
t_sizedef:"القطع اتضافت بمقاس افتراضي. دوسي على أي واحدة تعدّليها",t_enterhw:"اكتبي طول ووزن في الحدود",
t_onmann:"في غرفة القياس",t_notry:"القطعة دي مش بتتعرض في لوحة القياس. اللبس بس",
t_copied:"رابط الطقم اتنسخ. ابعته لصاحبتك",t_lookload:"طقم متشارك اتحمّل ليكي",
size_pre:"مقاس"}
};
function t(k){return (T[lang]&&T[lang][k])||T.en[k]||k;}
/* ================= I18N apply ================= */
const SEL=[
[".hero .cta-row .btn-line","cta_videos"],
[".cta-row .btn-brand","cta_shop"],
[".hv-chip.c1 b","chip1b"],[".hv-chip.c1 span","chip1s"],[".hv-chip.c2 b","chip2b"],[".hv-chip.c2 span","chip2s"],[".hv-tag","aitag"],
["#shop .eyebrow","shop_eyeb"],["#shop h2.sec","shop_h2"],["#shop .sec-sub","shop_sub"],
["#wishDrawer h3","wish_t"],["#bagDrawer h3","bag_t"],[".dr-total span","total_lbl"],["#checkoutBtn","checkout_btn"],
["#cmp .cmp-head h3","cmp_t"],["#qvFront","front"],["#qvBack","back"],["#qvAdd","qv_add"],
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
  if(window.updatePrice)window.updatePrice();
  $("langBtn").textContent=lang==="ar"?"EN":"ع";
  renderChips();renderGrid();renderWish();renderBag();renderVideos();renderSalesSections();
  $("cmpCount").textContent=t("cmp_tray")+" ("+cmp.length+")";
  if(window.mfRender)window.mfRender();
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
  let list=P.filter(p=>(fCat==="All"||p.cat===fCat)&&p.price>=fMin&&p.price<=fMax);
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
    [t("cmp_price"),[""].concat(items.map(p=>`<b class="mono" style="color:var(--brand)">${fmt(p.price)}</b>`))],
    [t("cmp_cat"),[""].concat(items.map(p=>catName(p.cat)))],
    [t("cmp_fit"),[""].concat(items.map(p=>L(p,"fit")))],
    [t("cmp_mat"),[""].concat(items.map(p=>((lang==="ar"&&p.mats_ar)?p.mats_ar:p.mats)[0][1]))],
    [t("cmp_sizes"),[""].concat(items.map(p=>p.sizes.map(sizeLabel).join(" · ")))]];
  $("cmpTable").innerHTML=rows.map(r=>`<div class="cmp-row" style="grid-template-columns:120px repeat(${items.length},1fr)"><div class="c-label">${r[0]}</div>${r[1].slice(1).map(c=>`<div>${c}</div>`).join("")}</div>`).join("");
  $("cmp").showModal();
};
function addToBag(p,size){
  const pid=p.uuid||p.id;
  const ex=bag.find(it=>it.id===pid&&it.size===size);
  if(ex){ex.qty=(ex.qty||1)+1;toast(L(p,"name")+" — "+t("t_qty"));}
  else{bag.push({id:pid,name:p.name,name_ar:p.name_ar||p.name,img:p.img,cat:p.cat,price:p.price,size:size,qty:1,variant_id:null});toast(L(p,"name")+" — "+t("t_addbag"));}
  save();syncBadges();renderBag();
}
function renderBag(){
  const w=$("bagItems");
  if(!bag.length){w.innerHTML=`<div class="dr-empty">${t("bag_empty")}</div>`;$("bagTotal").textContent=fmt(0);return;}
  w.innerHTML="";let total=0;
  bag.forEach((it,i)=>{
    const q=it.qty||1;total+=it.price*q;
    const prod=P.find(x=>x.id===it.id||(x.uuid&&x.uuid===it.id));const nm=prod?L(prod,"name"):it.name;const ct=prod?catName(prod.cat):it.cat;
    const d=document.createElement("div");d.className="dr-item";
    d.innerHTML=`<img src="${String(it.img||"").replace(/^(\.\.\/)+/,"")}" alt="${nm}"><div><div class="b-name">${nm}</div><div class="b-meta">${t("size_pre")} ${sizeLabel(it.size)} · ${ct}${q>1?` · ×${q}`:""}</div><div class="b-price">${fmt(it.price*q)}</div></div><button class="b-rm" aria-label="Remove ${nm}">✕</button>`;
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
  p.sizes.forEach(s=>{s=sizeLabel(s);
    const b=document.createElement("button");b.type="button";b.className="chip";b.textContent=s;
    b.onclick=()=>{qvSize=s;sz.querySelectorAll(".chip").forEach(c=>c.classList.remove("sel"));b.classList.add("sel");};
    sz.appendChild(b);
  });
  if(p.sizes.length===1)sz.firstChild.click();
  $("qvWish").textContent=wish.some(w=>w.id===p.id)?t("qv_wished"):t("qv_wish");
  if(!$("qv").open)$("qv").showModal();
}
$("qvAdd").onclick=()=>{if(!qvSize){toast(t("t_picksize"));return;}addToBag(qvP,qvSize);$("qv").close();};
$("qvWish").onclick=()=>{toggleWish(qvP);$("qvWish").textContent=wish.some(w=>w.id===qvP.id)?t("qv_wished"):t("qv_wish");};
/* ================= SLOTS (used by the "completes the look" rail) ================= */
applyLang();


/* ================= DATABASE CATALOG ================= */
function hydrate(){
  if(!REMOTE)return Promise.resolve();
  const h={apikey:CFG.anonKey,Authorization:"Bearer "+CFG.anonKey};
  const COLS_NEW="id,slug,name_en,name_ar,price,flash_price,flash_starts_at,flash_ends_at,best_seller_rank,stock_mode,stock_qty,sort,categories(name_en,name_ar),product_media(url,sort)";
  const COLS_OLD="id,slug,name_en,name_ar,price,stock_mode,stock_qty,sort,categories(name_en,name_ar),product_media(url,sort)";
  const catalog=cols=>fetch(CFG.url+"/rest/v1/products?select="+cols+"&status=eq.published&order=sort.asc",{headers:h})
    .then(r=>r.ok?r.json():Promise.reject(new Error("catalog "+r.status)));
  /* the flash columns arrive with supabase/flash-bestsellers.sql; until it runs the store still loads */
  return catalog(COLS_NEW).catch(()=>catalog(COLS_OLD))
    .then(rows=>{
      if(!Array.isArray(rows)||!rows.length)return;
      const byPrefix={};rows.forEach(x=>{const k=String(x.slug||"").split("--")[0];byPrefix[k]=x;});
      P.forEach(p=>{
        const row=byPrefix[p.id];if(!row)return;
        p.uuid=row.id;
        if(row.name_en)p.name=row.name_en;
        if(row.name_ar)p.name_ar=row.name_ar;
        if(row.price!=null)p.price=+row.price;
        p.flash_price=row.flash_price==null?null:+row.flash_price;
        p.flash_starts_at=row.flash_starts_at||null;
        p.flash_ends_at=row.flash_ends_at||null;
        p.best_seller_rank=row.best_seller_rank==null?null:+row.best_seller_rank;
        if(row.categories&&row.categories.name_en)p.cat=row.categories.name_en;
        if(row.stock_mode)p.stock_mode=row.stock_mode;
        if(row.stock_qty!=null)p.stock_qty=row.stock_qty;
        const m=(row.product_media||[]).slice().sort((a,b)=>(a.sort||0)-(b.sort||0))[0];
        if(m&&m.url)p.img=m.url;
      });
      let moved=false;
      bag.forEach(it=>{const p=P.find(x=>x.uuid&&x.id===it.id);if(p){it.id=p.uuid;moved=true;}});
      if(moved)save();
    })
    .catch(e=>{try{console.warn("catalog:",e.message);}catch(_){}})
    .then(()=>{renderGrid();renderWish();renderBag();syncBadges();renderVideos();return loadSalesSettings();})
    .then(()=>renderSalesSections());
}
/* ================= FLASH SALE + BEST SELLERS ================= */
var FLASH={enabled:true,durationHours:24};
var BEST={enabled:true,limit:8};
var BEST_AUTO=[];        // product uuids, ranked by real orders (cancelled ones do not count)
var flashTick=null;

function flashBase(p){return p.list_price!=null?+p.list_price:+p.price;}
function flashOn(p){
  if(!p||p.flash_price==null||!p.flash_ends_at)return false;
  const end=Date.parse(p.flash_ends_at);if(!(end>Date.now()))return false;
  if(p.flash_starts_at){const st=Date.parse(p.flash_starts_at);if(st&&Date.now()<st)return false;}
  const base=flashBase(p);
  return +p.flash_price>0&&+p.flash_price<base;
}
/* while a window is open, the sale price is the price the whole store charges */
function applyFlashPrices(){
  let live=0;
  P.forEach(p=>{
    if(flashOn(p)){
      if(p.list_price==null)p.list_price=+p.price;
      p.price=+p.flash_price;p.flash=true;live++;
    }else if(p.flash){
      if(p.list_price!=null)p.price=p.list_price;
      p.flash=false;p.list_price=null;
    }
  });
  return live;
}
function flashDeadline(){
  const ends=P.filter(flashOn).map(p=>Date.parse(p.flash_ends_at)).filter(x=>x>Date.now());
  return ends.length?Math.min.apply(null,ends):0;
}
function flashCard(p){
  const d=document.createElement("div");d.className="pcard flash-card";
  const nm=L(p,"name");
  const off=p.list_price?Math.round((1-(+p.price/+p.list_price))*100):0;
  d.innerHTML=`<div class="p-img"><img src="${p.img}" alt="${nm}" loading="lazy">
      ${off>0?`<span class="off-chip">-${off}%</span>`:""}</div>
    <div class="p-info"><div class="p-cat">${catName(p.cat)}</div><div class="p-name">${nm}</div>
      <div class="p-price">${fmt(p.price)}${p.list_price?` <s class="price-was">${fmt(p.list_price)}</s>`:""}</div></div>`;
  d.onclick=()=>openQV(p);
  return d;
}
function renderFlash(){
  const sec=$("flash");if(!sec||!FLASH)return;
  const rail=$("flashRail");
  applyFlashPrices();
  const items=P.filter(flashOn);
  if(!FLASH.enabled||!items.length){
    sec.hidden=true;rail.innerHTML="";
    if(flashTick){clearInterval(flashTick);flashTick=null;}
    return;
  }
  sec.hidden=false;rail.innerHTML="";
  items.slice(0,12).forEach(p=>rail.appendChild(flashCard(p)));
  tickFlash();
  if(!flashTick)flashTick=setInterval(tickFlash,1000);
}
function tickFlash(){
  const el=$("flashTimer");if(!el)return;
  const end=flashDeadline();
  if(!end){renderFlash();return;}
  const left=Math.max(0,Math.floor((end-Date.now())/1000));
  const dd=Math.floor(left/86400),hh=Math.floor((left%86400)/3600),mm=Math.floor((left%3600)/60),ss=left%60;
  const p2=n=>String(n).padStart(2,"0");
  el.innerHTML=`<span class="ft-cell"><b>${p2(dd)}</b><i>${t("fl_days")}</i></span><span class="ft-cell"><b>${p2(hh)}</b><i>${t("fl_hours")}</i></span><span class="ft-cell"><b>${p2(mm)}</b><i>${t("fl_mins")}</i></span><span class="ft-cell"><b>${p2(ss)}</b><i>${t("fl_secs")}</i></span>`;
  if(Date.now()>=end)renderFlash();
}
function renderBest(){
  const sec=$("best");if(!sec||!BEST)return;
  const g=$("bestGrid");
  const manual=P.filter(p=>p.best_seller_rank!=null).sort((a,b)=>(+a.best_seller_rank)-(+b.best_seller_rank));
  const auto=BEST_AUTO.map(id=>P.find(p=>p.uuid===id)).filter(Boolean).filter(p=>manual.indexOf(p)<0);
  const list=manual.concat(auto).slice(0,Math.max(1,BEST.limit||8));
  if(!BEST.enabled||!list.length){sec.hidden=true;g.innerHTML="";return;}
  sec.hidden=false;g.innerHTML="";
  list.forEach(p=>{
    const nm=L(p,"name");
    const d=document.createElement("div");d.className="pcard";
    d.innerHTML=`<div class="p-img"><img src="${p.img}" alt="${nm}" loading="eager">
        <button class="p-icon p-heart ${wish.some(w=>w.id===p.id)?"active":""}" data-id="${p.id}" aria-label="Wishlist">${heartSvg()}</button></div>
      <div class="p-info"><div class="p-cat">${catName(p.cat)}</div><div class="p-name">${nm}</div><div class="p-price">${fmt(p.price)}</div></div>`;
    d.querySelector(".p-heart").onclick=e=>{e.stopPropagation();toggleWish(p);};
    d.onclick=()=>openQV(p);
    g.appendChild(d);
  });
}
function renderSalesSections(){renderFlash();renderBest();}
/* section switches and the flash length live in site_settings, set from the admin */
function loadSalesSettings(){
  if(!REMOTE)return Promise.resolve();
  const h={apikey:CFG.anonKey,Authorization:"Bearer "+CFG.anonKey};
  const one=k=>fetch(CFG.url+"/rest/v1/site_settings?select=value&key=eq."+k,{headers:h})
    .then(r=>r.ok?r.json():[]).then(rows=>rows&&rows[0]?rows[0].value:null).catch(()=>null);
  const rpc=fetch(CFG.url+"/rest/v1/rpc/best_sellers",{method:"POST",headers:Object.assign({"Content-Type":"application/json"},h),body:JSON.stringify({p_limit:50})})
    .then(r=>r.ok?r.json():[]).catch(()=>[]);
  return Promise.all([one("flash_sale"),one("best_sellers"),rpc]).then(([f,b,rows])=>{
    if(f&&typeof f==="object"){
      if(typeof f.enabled==="boolean")FLASH.enabled=f.enabled;
      if(f.duration_hours!=null)FLASH.durationHours=+f.duration_hours||24;
    }
    if(b&&typeof b==="object"){
      if(typeof b.enabled==="boolean")BEST.enabled=b.enabled;
      if(b.limit!=null)BEST.limit=+b.limit||8;
    }
    BEST_AUTO=(Array.isArray(rows)?rows:[]).map(r=>r&&r.product_id).filter(Boolean);
  }).catch(()=>{});
}
/* ================= INIT ================= */
function boot(){renderGrid();renderWish();renderBag();syncBadges();renderVideos();renderSalesSections();}
boot();hydrate();
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

/* the hero film: one item behaves exactly like the old single film; two or more
   cross-fade on a timer, and each item keeps its own mobile and desktop cut */
(function(){
  var film=document.querySelector(".hero-film");
  if(!film)return;
  var v=film.querySelector(".hero-video");
  var mq=window.matchMedia?window.matchMedia("(max-width:700px)"):null;
  var items=[],slides=[],idx=0,timer=null,built=0;

  function isMobile(){return mq?mq.matches:(window.innerWidth||0)<=700;}

  function legacy(){
    if(!v||!mq)return;
    var src=mq.matches?v.dataset.mobileSrc:v.dataset.desktopSrc;
    var pos=mq.matches?v.dataset.mobilePoster:v.dataset.desktopPoster;
    if(!src)return;
    if(pos&&v.getAttribute("poster")!==pos)v.setAttribute("poster",pos);
    if(v.getAttribute("data-cur")===src)return;
    v.setAttribute("data-cur",src);
    v.src=src;v.load();
    var p=v.play();if(p&&p.catch)p.catch(function(){});
  }

  function pick(it){
    var mob=isMobile();
    if(it.type==="image"){
      return {kind:"image",src:mob?(it.image_mobile||it.image_desktop):(it.image_desktop||it.image_mobile),poster:""};
    }
    return {kind:"video",
      src:mob?(it.video_mobile||it.video_desktop):(it.video_desktop||it.video_mobile),
      poster:mob?(it.poster_mobile||it.poster_desktop||""):(it.poster_desktop||it.poster_mobile||"")};
  }

  function show(i){
    if(!slides.length)return;
    idx=(i+slides.length)%slides.length;
    slides.forEach(function(el,n){el.classList.toggle("on",n===idx);});
    var dots=document.querySelector(".hero--film .hero-dots");
    if(dots)[].forEach.call(dots.children,function(b,n){b.classList.toggle("on",n===idx);});
    var act=slides[idx],vid=act.querySelector("video");
    if(vid){var p=vid.play();if(p&&p.catch)p.catch(function(){});}
    slides.forEach(function(el,n){if(n!==idx){var o=el.querySelector("video");if(o)o.pause();}});
  }

  function stop(){if(timer){clearInterval(timer);timer=null;}}

  function build(list){
    items=list||[];
    var live=items.filter(function(it){
      return it&&it.enabled!==false&&(it.video_mobile||it.video_desktop||it.image_mobile||it.image_desktop);
    });
    stop();
    if(v){v.style.display="";v.removeAttribute("data-cur");}
    [].forEach.call(document.querySelectorAll(".hero--film .hero-slide,.hero--film .hero-dots"),function(el){el.parentNode.removeChild(el);});
    slides=[];
    if(live.length<=1){
      /* one item: no slider, no dots — the film simply stays put */
      if(live.length===1){
        var one=pick(live[0]);
        if(v&&one.kind==="video"){
          v.style.display="";
          if(one.poster)v.setAttribute("poster",one.poster);
          v.setAttribute("data-cur",one.src);v.src=one.src;v.load();
          var pv=v.play();if(pv&&pv.catch)pv.catch(function(){});
        }else if(v){
          v.style.display="none";
          var s1=document.createElement("div");s1.className="hero-slide on";
          s1.innerHTML='<img src="'+one.src+'" alt="">';
          film.appendChild(s1);slides=[s1];
        }
      }else if(v){v.style.display="";legacy();}
      built=live.length;
      return;
    }
    if(v)v.style.display="none";
    live.forEach(function(it,i){
      var sel=pick(it),el=document.createElement("div");
      el.className="hero-slide"+(i===0?" on":"");
      if(sel.kind==="image"){el.innerHTML='<img src="'+sel.src+'" alt=""'+(i===0?' fetchpriority="high"':' loading="lazy"')+'>';}
      else{el.innerHTML='<video muted loop playsinline preload="'+(i===0?'auto':'metadata')+'"'+(sel.poster?' poster="'+sel.poster+'"':'')+'><source src="'+sel.src+'" type="video/mp4"></video>';}
      film.appendChild(el);slides.push(el);
    });
    var dots=document.createElement("div");dots.className="hero-dots";
    live.forEach(function(it,i){
      var b=document.createElement("button");b.type="button";b.className=i===0?"on":"";
      b.setAttribute("aria-label",(lang==="ar"?"عنصر ":"Item ")+(i+1));
      b.onclick=function(){stop();show(i);start();};
      dots.appendChild(b);
    });
    (film.parentNode||film).appendChild(dots);
    idx=0;show(0);
    start();
    built=live.length;
  }

  function start(){
    stop();
    if(slides.length<2)return;
    timer=setInterval(function(){if(!document.hidden)show(idx+1);},6000);
  }

  legacy();
  if(mq){if(mq.addEventListener)mq.addEventListener("change",function(){if(items.length)build(items);else legacy();});
         else if(mq.addListener)mq.addListener(function(){if(items.length)build(items);else legacy();});}
  if(v){
    v.addEventListener("loadeddata",function(){var p=v.play();if(p&&p.catch)p.catch(function(){});});
    document.addEventListener("piece:herovideo",legacy);
  }
  document.addEventListener("piece:heroitems",function(e){
    var d=e.detail||{};
    if(Array.isArray(d.items)&&d.items.length)build(d.items);
  });
})();

/* header search: the row itself turns into the field, height never changes */
(function(){
  var hd=document.querySelector('.hd');
  if(!hd)return;
  var t=document.getElementById('searchToggle');
  var i=document.getElementById('searchInput')||document.getElementById('pageSearch');
  var x=document.getElementById('searchClose');
  if(!t||!i)return;
  function open(){
    hd.classList.add('searching');
    t.setAttribute('aria-expanded','true');
    setTimeout(function(){try{i.focus();}catch(e){}},60);
  }
  function close(){
    if(!hd.classList.contains('searching'))return;
    hd.classList.remove('searching');
    t.setAttribute('aria-expanded','false');
    try{t.focus();}catch(e){}
  }
  t.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();
    hd.classList.contains('searching')?close():open();});
  if(x)x.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'||e.key==='Esc')close();});
  document.addEventListener('click',function(e){
    if(hd.classList.contains('searching')&&!hd.contains(e.target))close();});
})();

/* home header: transparent over the hero, cream once the page is scrolled */
(function(){
  var body=document.body,hd=document.querySelector('.hd'),hdr=document.querySelector('header');
  if(!body||!body.classList.contains('home')||!hd||!hdr)return;
  function sync(){hdr.classList.toggle('scrolled',window.scrollY>20||hd.classList.contains('searching'));}
  window.addEventListener('scroll',sync,{passive:true});
  new MutationObserver(sync).observe(hd,{attributes:true,attributeFilter:['class']});
  sync();
})();

/* manifesto: the line is written in by scroll position, and un-writes when you scroll back */
(function(){
  var m=document.querySelector('.manifesto');
  if(!m)return;
  var line=document.getElementById('mfLine');
  if(!line)return;
  var box=m.querySelector('.mf-box')||m;
  var wrapEl=m.querySelector('.mf-wrap')||m;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var units=[],raf=0,linesEl=[];

  function mk(cls,txt){var s=document.createElement('span');s.className=cls;s.textContent=txt;return s;}
  function makeWord(wd,isAr){
    var w=document.createElement('span');w.className='mf-w';
    if(isAr){w.appendChild(mk('mf-c',wd));}
    else{for(var k=0;k<wd.length;k++)w.appendChild(mk('mf-c',wd[k]));}
    return w;
  }
  function render(groups,isAr){
    linesEl=[];
    var wr=line.querySelector('.mf-words');
    if(!wr)return;
    wr.innerHTML='';
    groups.forEach(function(g){
      var d=document.createElement('span');d.className='mf-l';
      g.forEach(function(wd,i){
        if(i)d.appendChild(document.createTextNode(' '));
        d.appendChild(makeWord(wd,isAr));
      });
      wr.appendChild(d);linesEl.push(d);
    });
    units=[].slice.call(line.querySelectorAll('.mf-c'));
  }
  function natWidths(){
    line.style.fontSize='100px';
    var i,w=[];
    for(i=0;i<linesEl.length;i++)linesEl[i].style.maxWidth='none';
    for(i=0;i<linesEl.length;i++)w.push(linesEl[i].getBoundingClientRect().width||1);
    for(i=0;i<linesEl.length;i++)linesEl[i].style.maxWidth='';
    return w;
  }

  /* the display face is optically sized, so glyph widths are not linear in
     font-size: settle on the real rendered width instead of trusting 100px */
  function settle(target,minPx,maxPx,startSize){
    var size=startSize,it,ji,mx,next;
    for(it=0;it<6;it++){
      line.style.fontSize=size.toFixed(2)+'px';
      mx=0;
      for(ji=0;ji<linesEl.length;ji++){if(linesEl[ji].scrollWidth>mx)mx=linesEl[ji].scrollWidth;}
      if(!mx)break;
      next=Math.min(maxPx,Math.max(minPx,size*target/mx));
      if(Math.abs(next-size)<0.4){size=next;break;}
      size=next;
    }
    line.style.fontSize=size.toFixed(2)+'px';
    return size;
  }

  function build(){
    var sr0=line.querySelector('.mf-sr');
    var txt=(sr0?sr0.textContent:line.textContent||'').replace(/\s+/g,' ').trim();
    if(!txt)return;
    var isAr=document.documentElement.lang==='ar';
    var words=txt.split(' ');
    line.innerHTML='';
    line.appendChild(mk('mf-sr',txt));
    var wr=document.createElement('span');wr.className='mf-words';wr.setAttribute('aria-hidden','true');
    line.appendChild(wr);

    var vw=window.innerWidth||document.documentElement.clientWidth;
    var mobile=vw<=700;
    var wcs=getComputedStyle(wrapEl);
    var avail=(wrapEl.clientWidth||vw)-(parseFloat(wcs.paddingLeft)||0)-(parseFloat(wcs.paddingRight)||0);
    var target=avail*(mobile?0.97:0.95);
    var maxPx=mobile?Math.min(120,vw*0.28):Math.min(200,vw*0.14);
    var minPx=mobile?22:44;
    var floor=mobile?40:70;

    render([words],isAr);
    var nat1=Math.max.apply(null,natWidths());
    var size1=settle(target,minPx,maxPx,100*target/nat1);
    if(size1<floor&&words.length>2){
      var best=1,bestW=1e9,k;
      for(k=1;k<words.length;k++){
        render([words.slice(0,k),words.slice(k)],isAr);
        var w2=natWidths(),mx=Math.max(w2[0],w2[1]);
        if(mx<bestW){bestW=mx;best=k;}
      }
      var groups=[words.slice(0,best),words.slice(best)];
      render(groups,isAr);
      var nat2=Math.max.apply(null,natWidths());
      settle(target,minPx,maxPx,100*target/nat2);
    }
    paint();
  }

  function paint(){
    if(!units.length)return;
    if(reduce){for(var j=0;j<units.length;j++)units[j].style.opacity='1';return;}
    /* one read per frame, then the writes */
    var vh=window.innerHeight||document.documentElement.clientHeight;
    var top=box.getBoundingClientRect().top;
    var start=vh*0.62, dist=Math.max(240,Math.min(620,vh*0.5));
    var p=(start-top)/dist;
    if(p<0)p=0;else if(p>1)p=1;
    var n=units.length,t=p*n;
    for(var i=0;i<n;i++){
      var u=t-i;
      if(u<0)u=0;else if(u>1)u=1;
      u=u*u*(3-2*u);
      units[i].style.opacity=(0.16+0.84*u).toFixed(3);
    }
  }

  function onScroll(){
    if(raf)return;
    raf=requestAnimationFrame(function(){raf=0;paint();});
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',function(){build();onScroll();},{passive:true});
  window.mfRender=build;
  build();
  onScroll();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){build();onScroll();});
})();
