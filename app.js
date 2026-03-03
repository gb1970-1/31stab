
const icebreakers=[
"vibe check","first impression","crush?","cute?",
"honest?","risky?","soft?","bold?","energy?","guess me"
];
document.getElementById("ice").textContent=
icebreakers[Math.floor(Math.random()*icebreakers.length)];

const hold=document.getElementById("hold");
const analysing=document.getElementById("analysing");
const percentEl=document.getElementById("percent");
const sub=document.getElementById("sub");
const share=document.getElementById("share");

let revealed=false;
let score=0;

hold.addEventListener("click",()=>{
 if(revealed) return;
 analysing.style.display="block";
 if(navigator.vibrate) navigator.vibrate([10,40,10]);
 setTimeout(()=>{
   analysing.style.display="none";
   score=60+Math.floor(Math.random()*41);
   percentEl.classList.add("show");
   animate(score);
   sub.textContent="only "+(8+Math.floor(Math.random()*17))+"% got this.";
   if(score===100){
     sub.textContent+=" that’s not random.";
   }
   if(score>=85){
     heartBurst();
   }
   share.disabled=false;
   revealed=true;
 },600);
});

function animate(target){
 let start=60;
 let current=start;
 let interval=setInterval(()=>{
   current++;
   percentEl.textContent=current+"%";
   if(current>=target) clearInterval(interval);
 },10);
}

function heartBurst(){
 for(let i=0;i<3;i++){
   const h=document.createElement("div");
   h.textContent="♥";
   h.style.position="fixed";
   h.style.left=(window.innerWidth/2+(Math.random()*40-20))+"px";
   h.style.top=(window.innerHeight/2)+"px";
   h.style.opacity=".8";
   h.style.transition="all .8s ease";
   document.body.appendChild(h);
   setTimeout(()=>{
     h.style.transform="translateY(-80px) scale(1.4)";
     h.style.opacity="0";
   },10);
   setTimeout(()=>h.remove(),800);
 }
}

share.addEventListener("click",()=>{
 const text="I got "+score+"% in CRUSH MODE. Can you beat it?";
 if(navigator.share){
   navigator.share({text});
 }
});
