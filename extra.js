/* YENİ İL + YENİ BÖLMƏLƏR */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),
LS=(k,d)=>{try{return JSON.parse(localStorage[k])}catch(e){return d}},SS=(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch(e){}},
AY=['yanvar','fevral','mart','aprel','may','iyun','iyul','avqust','sentyabr','oktyabr','noyabr','dekabr'],EM=['🎄','💖','❄️','🎁','⭐','🔔'],
DEFA='Burada özüm haqqında qısa məlumat yaza bilərəm. ✏️ düyməsi ilə dəyiş!';
for(let i=0;i<34;i++){const e=document.createElement('i');e.className='sn';e.textContent='❄';e.style.cssText=`left:${R(100)}vw;font-size:${10+R(16)}px;animation-duration:${7+R(9)}s;animation-delay:-${R(12)}s;opacity:${.5+Math.random()*.5}`;document.body.append(e)}
{const o=initHome;initHome=()=>{o();const t=new Date(),y=t.getFullYear(),d=Math.round((new Date(y+1,0,1)-new Date(y,t.getMonth(),t.getDate()))/864e5);$('#ny').textContent=(t.getMonth()==0&&t.getDate()==1)?'🎆 Yeni iliniz mübarək! 🎆':`🎄 Yeni ilə ${d} gün qaldı!`}}
function pz(v){PZ=v;$('#pz').hidden=!v}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!$('#gz').hidden&&$('#games').classList.contains('on'))pz(1)});

/* XATİRƏ LÖVHƏSİ */
function initWall(){const w=LS('fzWall',[]);$('#wl').innerHTML=w.length?w.map((r,i)=>`<div class="wc w${r.s}" data-e="${EM[r.s]}"><button class="x" onclick="wDel(${i})">✕</button><q>“${esc(r.w)}”</q><b>— ${esc(r.n)}</b></div>`).reverse().join(''):'<div class="bubble">Hələ arzu yoxdur. İlk arzunu sən yaz! 💌</div>';$('#wm').textContent=''}
function wAdd(){const n=$('#wn').value.trim(),t=$('#ww').value.trim();if(!n||!t){$('#wm').textContent='Adını və arzunu yaz 😊';return}const w=LS('fzWall',[]);w.push({n,w:t,s:R(6)});SS('fzWall',w);$('#wn').value=$('#ww').value='';conf();initWall();$('#wm').textContent='Arzu lövhəyə əlavə olundu! 💌'}
function wDel(i){if(!confirm('Bu arzu silinsin?'))return;const w=LS('fzWall',[]);w.splice(i,1);SS('fzWall',w);initWall()}

/* NAİLİYYƏTLƏRİM */
function initWins(){const a=LS('fzWins',[]),Y=new Date().getFullYear();$('#al').innerHTML=a.length?a.map((r,i)=>`<div class="ac"><i>${['🏅','🥇','🌟','🏆','🎖️'][i%5]}</i><div><b>${r.dd} ${AY[r.m]}${r.y!=Y?' '+r.y:''}:</b> ${esc(r.t)}</div><button class="x2" onclick="aDel(${i})">✕</button></div>`).join('')+`<div class="bubble">🏅 Cəmi nailiyyət: ${a.length}</div>`:'<div class="bubble">İlk nailiyyətini yaz! 🌟</div>'}
function aAdd(){const t=$('#at').value.trim();if(!t)return;const d=new Date(),a=LS('fzWins',[]);a.push({dd:d.getDate(),m:d.getMonth(),y:d.getFullYear(),t});SS('fzWins',a);$('#at').value='';conf();initWins();scrollTo(0,document.body.scrollHeight)}
function aDel(i){if(!confirm('Bu nailiyyət silinsin?'))return;const a=LS('fzWins',[]);a.splice(i,1);SS('fzWins',a);initWins()}

/* PROFİL */
const curAge=()=>{const a=days();return a.n==0?a.age:a.age-1};
function initProf(){const p=PL();$('#pv').innerHTML=`<div class="pc">${p.length?`<img class="sticker" src="${p[0]}" alt="">`:'<div class="sticker">🧒</div>'}<h2>${esc(PROF.name||CFG.name)}</h2><div class="tag">🎂 ${esc(PROF.age||curAge())} yaş</div><p>${esc(PROF.about||DEFA)}</p><button class="btn" onclick="pEdit()">✏️ Redaktə et</button></div>`;$('#pf').hidden=true}
function pEdit(){$('#pf').hidden=false;$('#pn').value=PROF.name||CFG.name;$('#pa').value=PROF.age||curAge();$('#pb').value=PROF.about||DEFA;$('#pf').scrollIntoView({behavior:'smooth'})}
function pSave(){const f=$('#pp').files[0],fin=ph=>{PROF={name:$('#pn').value.trim()||CFG.name,age:$('#pa').value.trim(),about:$('#pb').value.trim(),photo:ph||PROF.photo};SS('fzProf',PROF);setSt();initProf();conf()};if(!f)return fin();const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas'),s=Math.min(i.width,i.height);c.width=c.height=320;c.getContext('2d').drawImage(i,(i.width-s)/2,(i.height-s)/2,s,s,0,0,320,320);fin(c.toDataURL('image/jpeg',.85))};i.src=r.result};r.readAsDataURL(f)}

/* YENİ OYUNLAR */
function whack(){const m=$('#mm');m.className='wg';let h,sc,tm,run;
const dr=()=>{m.innerHTML=Array.from({length:9},(_,i)=>`<button class="mc" onclick="W(${i})">${h[i]||'❄️'}</button>`).join('')},
rs=()=>{h={};sc=0;tm=30;run=1;msg('⛄ Qar adamlarına toxun! 0 · ⏱ 30');dr()};
window.W=i=>{if(!run||!h[i])return;sc+=h[i]=='🎅'?3:1;delete h[i];dr();msg(`⛄ Qar adamlarına toxun! ${sc} · ⏱ ${Math.ceil(tm)}`)};
T(()=>{if(!run)return;tm-=.8;h={};h[R(9)]=Math.random()<.2?'🎅':'⛄';dr();msg(`⛄ Qar adamlarına toxun! ${sc} · ⏱ ${Math.max(0,Math.ceil(tm))}`);if(tm<=0){run=0;h={};dr();msg(`⏰ Vaxt bitdi! ⛄ ${sc}`+bst('whack',sc)+'<br>Yenidən: bura toxun')}},800);
$('#gt').onclick=()=>{if(!run)rs()};rs()}

function tree(){const c=$('#cv'),x=c.getContext('2d');c.width=cw();c.height=ch();let o=[];const w=c.width,h=c.height,E=['🔴','🟡','🔵','⭐','🎁','🔔','🍬','❄️'];
const dr=()=>{x.fillStyle='#14305c';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.fillRect(0,h-34,w,34);x.fillStyle='#8d5524';x.fillRect(w/2-14,h-84,28,52);x.lineWidth=3;x.strokeStyle='#1d2a44';for(let t=0;t<3;t++){const by=h-80-t*h*.2,hw=w*.4-t*w*.09;x.fillStyle=['#2f9e44','#37b24d','#51cf66'][t];x.beginPath();x.moveTo(w/2,by-h*.3);x.lineTo(w/2-hw,by);x.lineTo(w/2+hw,by);x.closePath();x.fill();x.stroke()}x.font='40px serif';x.fillText('🌟',w/2-20,h-80-2*h*.2-h*.3+14);x.font='26px serif';o.forEach(q=>x.fillText(q.e,q.x-13,q.y+9))};
c.onpointerdown=e=>{const r=c.getBoundingClientRect();o.push({x:(e.clientX-r.left)*w/r.width,y:(e.clientY-r.top)*h/r.height,e:E[R(E.length)]});dr()};
$('#gt').onclick=()=>{o=[];dr()};msg('🎄 Yolkaya toxun, bəzək asılsın!<br><small>Təmizləmək: bura toxun</small>');dr()}

function simon(){const m=$('#mm');m.className='sg';let q,i,lk;const C=['#ff5d8f','#ffd23f','#51cf66','#4dabf7'];
const dr=()=>{m.innerHTML=C.map((c,k)=>`<button class="sp" id="s${k}" style="background:${c}" onclick="S(${k})"></button>`).join('')},
fl=k=>{const e=$('#s'+k);if(!e)return;e.classList.add('lt');setTimeout(()=>e.classList.remove('lt'),350)},
pl=()=>{lk=1;i=0;msg(`🎵 Bax və yadda saxla! Səviyyə ${q.length}`);q.forEach((k,n)=>setTimeout(()=>fl(k),700+n*650));setTimeout(()=>{lk=0;msg('👆 İndi sən təkrarla!')},700+q.length*650)},
rs=()=>{q=[R(4)];dr();pl()};
window.S=k=>{if(lk)return;fl(k);if(q[i]!=k){lk=1;msg(`Oy! Səviyyə ${q.length}`+bst('simon',q.length-1)+'<br>Yenidən: bura toxun');return}i++;if(i==q.length){q.push(R(4));lk=1;msg('🎉 Əhsən!');setTimeout(pl,900)}};
$('#gt').onclick=rs;rs()}

function diff(){const m=$('#mm');m.className='mg';let sc,tm,run,a,b,p;const P=[['🐶','🐱'],['🍎','🍅'],['⭐','🌟'],['🎄','🌲'],['⛄','☃️'],['🎁','📦']];
const dr=()=>{m.innerHTML=Array.from({length:16},(_,i)=>`<button class="mc" onclick="D(${i})">${i==p?b:a}</button>`).join('')},
nr=()=>{const z=P[R(P.length)];a=z[R(2)];b=z[0]==a?z[1]:z[0];p=R(16);dr()},
mg=()=>msg(`🔍 Fərqli olanı tap! ${sc} · ⏱ ${tm}`),
rs=()=>{sc=0;tm=30;run=1;mg();nr()};
window.D=i=>{if(!run||i!=p)return;sc++;mg();nr()};
T(()=>{if(!run)return;tm--;mg();if(tm<=0){run=0;msg(`⏰ Vaxt bitdi! 🔍 ${sc}`+bst('diff',sc)+'<br>Yenidən: bura toxun')}},1000);
$('#gt').onclick=()=>{if(!run)rs()};rs()}
