const $=id=>document.getElementById(id);
const HASH="a8f27f49839e8a371479c6716a3e81042630e673a10fd560a55a39f083ca900f";
const TARGET=new Date("2026-12-12T00:00:00+02:00");
async function sha(s){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
function mk(c,n){for(let i=0;i<n;i++){const s=document.createElement("i");s.style.left=Math.random()*100+"%";s.style.top=Math.random()*100+"%";s.style.animationDelay=Math.random()*5+"s";c.appendChild(s)}}
mk($("stars"),90);
function heart(){const h=document.createElement("span");h.className="heart";h.textContent=["♡","♥","✦"][Math.floor(Math.random()*3)];h.style.left=Math.random()*100+"%";h.style.setProperty("--dx",(Math.random()-.5)*150+"px");h.style.setProperty("--dur",4+Math.random()*3+"s");$("hearts").appendChild(h);setTimeout(()=>h.remove(),7500)}
function rain(n=20){for(let i=0;i<n;i++)setTimeout(heart,i*100)}
setInterval(heart,1400);
function left(){return Math.max(0,TARGET-new Date())}
function tick(){const t=left(),d=Math.floor(t/864e5),h=Math.floor(t/36e5)%24,m=Math.floor(t/6e4)%60,s=Math.floor(t/1e3)%60;
 $("cdMini").textContent=d;
 const box=(v,l)=>`<div><b>${String(v).padStart(2,"0")}</b><small>${l}</small></div>`;
 $("cd").innerHTML=t<=0?"<div><b>🎂</b><small>كل سنة وانتي طيبة يا وفاء</small></div>":box(d,"DAYS")+box(h,"HRS")+box(m,"MIN")+box(s,"SEC")}
tick();setInterval(tick,1000);

$("gateForm").addEventListener("submit",async e=>{e.preventDefault();
 const v=$("pw").value.replace(/\D/g,"");
 if(await sha(v)===HASH){$("gate").classList.add("hidden");$("app").classList.remove("hidden");rain(30)}
 else{$("err").textContent="لا… جربي تاني 🤍 (يوم/شهر/سنة ميلادك)";$("gate").querySelector(".gate-card").classList.remove("shake");void $("gate").offsetWidth;$("gate").querySelector(".gate-card").classList.add("shake")}});

const PH=n=>`photos/${n}.jpeg`;
function pimg(n,alt,gf){const im=new Image();im.alt=alt||"Wafaa";im.src=PH(n);
 im.onerror=()=>{if(!im.dataset.t){im.dataset.t=1;im.src=`photos/${n}.jpg`}else if(im.dataset.t==1){im.dataset.t=2;im.src=`photos/${n}.png`}else{im.onerror=null;if(gf)gf();else im.src="bac.jpeg"}};return im}
const messages=[
 {time:"23 AUG · THE FIRST LOOK",side:"left",text:"فاكرة أول مرة شوفتك فيها؟",sub:"أنا وقتها مكنتش أعرف إن النظرة الصغيرة دي هتكون أول سطر في حكاية كبيرة.",pic:"kb",ph:1},
 {time:"THE BEGINNING",side:"right",text:"وقتها كنتي مجرد بنت لفتت نظري.",sub:"ومكنتش أعرف إن بعد فترة قصيرة هبقى مستني أشوفك وأتكلم معاكي وأعرف عنك تفاصيل أكتر."},
 {time:"A LITTLE CURIOSITY",side:"left",text:"كل مرة كنت بشوفك فيها كنت باخد بالي أكتر.",sub:"ومع كل مرة الموضوع كان بيكبر شوية من غير ما أحس."},
 {time:"10 SEP · CRUSH",side:"right",text:"لحد ما وصلت للحظة اللي اعترفت فيها لنفسي… أنا بدأت أكراش عليكي بجد 😂🤍",sub:"مش مجرد إعجاب عابر، لأ… بقيتي حد بيفضل في بالي حتى وأنا مشغول.",pic:"float",ph:2,cap:"🤍"},
 {time:"THE SCARY PART",side:"left",text:"بس كان في حاجة خوفتني.",sub:"إني مكنتش عارف أبدأ كلام معاكي إزاي، وكنت خايف إن أي خطوة غلط تبوّظ كل حاجة قبل ما تبدأ أصلاً."},
 {time:"THAT TOUCH",side:"right",text:"والتاتش اللي حصل… بجد كنت خايف يخسرنا بعض بسببه.",sub:"كنت بفكر يا ترى اللي حصل ده هيخلينا منتكلمش؟ وكان عندي خوف حقيقي إننا منعرفش حتى نبدأ كلام."},
 {time:"BUT…",side:"left",text:"الحمدلله إن خوفي مطلعش في محله.",sub:"لأن بدل ما الحاجة دي تبعدنا أهو احنا وصلنا لهدفنا… وبقينا جزء من يوم بعض.",pic:"frame",ph:3},
 {time:"15 SEP · FIRST REAL TALK",side:"right",text:"وبعدين بدأنا نتكلم بجد.",sub:"وده كان من أحلى الحاجات، لأنك من بعيد كنتي جميلة… بس وأنا بعرفك اكتشفت إن شخصيتك أحلى من كل اللي كنت متخيله."},
 {time:"THE MOMENT I NEVER EXPECTED",side:"left",text:"ولما انتي اعترفتي… أنا بجد مكنتش مصدق.",sub:"فضلت مستغرب ومبسوط في نفس الوقت. يمكن من كتر ما كنت خايف إن اللي جوايا يكون من طرف واحد.",pic:"zoom",ph:4,cap:"وفاء 🤍"},
 {time:"22 SEP · US",side:"right",text:"لحد ما جه 22/09.",sub:"اليوم اللي الكلام بقى اسمه «احنا». اليوم اللي حسيت فيه إن كل الصدف والخوف والتردد وصلونا لحاجة جميلة أوي."},
 {time:"AND THEN… 21 DAYS",side:"left",text:"21 يوم بس.",sub:"رقم صغير جدًا، بس خلالهم بقيتي جزء من تفاصيل يومي بطريقة أنا نفسي مكنتش متوقعها."},
 {time:"THE PHOTO",side:"left",text:"وبصراحة… انتي قمر.",sub:"قمر بجد وربنا يديمك ليا ويخلي ضحكتك دي دايمًا موجودة، وبقيت بطلبك كل يوم من ربنا.",pic:"float",ph:5,cap:"بجد انتي قمر 🤍"},
 {time:"MY HONEST CONFESSION",side:"left",text:"أنا مهقولش كلام كتير ولا هوعدك بالدنيا كلها.",sub:"بس هقولك حاجة صادقة: أنا مبسوط إنك دخلتي حياتي، ومبسوط أكتر إن كل ده حصل بالطريقة دي."},
 {time:"ONE LAST MESSAGE",side:"right",text:"انتي بجد أحلى صدفة حصلت في حياتي.",sub:"وربنا يديمك ليا ويديم بينا كل حاجة حلوة ويخلي الـ21 يوم دول مجرد بداية لحاجات كتير أحلى جاية. 🤍",pic:"kb frame",ph:6,cap:"♡"}
];
$("total").textContent=String(messages.length).padStart(2,"0");
let index=0,started=false,locked=false;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function typeText(el,t,sp){el.textContent="";for(const c of t){el.textContent+=c;await sleep(sp)}}
async function render(i){locked=true;$("counter").textContent=String(i+1).padStart(2,"0");$("progress").style.width=((i+1)/messages.length*100)+"%";
 const box=$("messages");box.innerHTML="";const m=messages[i];
 if(m.pic){const p=document.createElement("figure");p.className="pic "+m.pic;p.appendChild(pimg(m.ph,"Wafaa",()=>p.remove()));if(m.cap){const c=document.createElement("span");c.textContent=m.cap;p.appendChild(c)}box.appendChild(p);await sleep(600)}
 const meta=document.createElement("div");meta.className="message-meta";meta.textContent=m.time;box.appendChild(meta);
 const b=document.createElement("article");b.className="bubble "+m.side;const a=document.createElement("div");a.className="main-line";const s=document.createElement("p");s.className="sub-line";b.append(a,s);box.appendChild(b);
 await sleep(250);await typeText(a,m.text,m.text.length>55?12:20);await typeText(s,m.sub,10);
 if(m.pic||i===5||i===8)rain(20);
 const last=i===messages.length-1;$("nextBtn").classList.toggle("hidden",last);$("finishBtn").classList.toggle("hidden",!last);locked=false}
async function begin(){if(started)return;started=true;
 const mu=$("bgMusic");mu.volume=.4;mu.play().catch(()=>{});
 $("opening").classList.add("hidden");$("story").classList.remove("hidden");render(0)}
$("startBtn").onclick=begin;
$("nextBtn").onclick=()=>{if(started&&!locked&&index<messages.length-1)render(++index)};
$("finishBtn").onclick=()=>{if(locked)return;$("story").classList.add("fade-out");setTimeout(()=>{$("story").classList.add("hidden");$("ending").classList.remove("hidden");window.scrollTo(0,0);rain(35)},700)};
$("replay").onclick=()=>{$("ending").classList.add("hidden");$("story").classList.remove("fade-out","hidden");$("story").classList.add("hidden");$("opening").classList.remove("hidden");index=0;started=false};
document.addEventListener("keydown",e=>{if(["Space","ArrowDown","Enter"].includes(e.code)&&!$("app").classList.contains("hidden")&&e.target.tagName!=="INPUT"){e.preventDefault();started?$("nextBtn").click():begin()}});

const gal=$("gallery");
for(let n=1;n<=12;n++){const f=document.createElement("figure");f.className="g g"+(n%4);f.style.animationDelay=(n*.12)+"s";
 const im=pimg(n,"Wafaa",()=>f.remove());im.loading="lazy";
 f.appendChild(im);f.onclick=()=>{$("lb").classList.remove("hidden");$("lbImg").src=im.src};gal.appendChild(f)}
$("lb").onclick=()=>$("lb").classList.add("hidden");
