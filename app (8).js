const $=s=>document.querySelector(s),S=[...document.querySelectorAll('.slide')];let cur=0;
function go(n){cur=Math.max(0,Math.min(S.length-1,n));S.forEach((s,i)=>{s.classList.toggle('on',i==cur);s.classList.toggle('past',i<cur)});
$('#cnt').textContent=(cur+1)+' / '+S.length;$('#prog').style.width=((cur+1)/S.length*100)+'%';
if(cur==1)document.querySelectorAll('[data-n]').forEach(e=>{let t=+e.dataset.n,v=0,iv=setInterval(()=>{v+=Math.ceil(t/30);if(v>=t){v=t;clearInterval(iv)}e.textContent=v},30)})}
function fs(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}
addEventListener('keydown',e=>{if(e.target.tagName=='INPUT')return;if(['ArrowLeft','PageDown',' '].includes(e.key))go(cur+1);if(['ArrowRight','PageUp'].includes(e.key))go(cur-1);if(e.key=='f')fs()});
let tx;addEventListener('touchstart',e=>tx=e.touches[0].clientX);addEventListener('touchend',e=>{if(e.target.closest('canvas,input'))return;let d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>70)go(cur+(d<0?1:-1))});

/* tabs helper */
function tabs(box,info,data,render){box.innerHTML=data.map((d,i)=>`<button>${d.n}</button>`).join('');
const set=i=>{[...box.children].forEach((b,j)=>b.classList.toggle('on',i==j));info.innerHTML=render(data[i])};
[...box.children].forEach((b,i)=>b.onclick=()=>set(i));set(0)}
const T=[{n:'العضلات الهيكلية',c:['مرتبطة بالعظام عبر الأوتار','أسطوانية طويلة','مخطّطة','عدة أنوية','إرادية']},
{n:'العضلات القلبية',c:['القلب','أسطوانية متفرعة ومتداخلة','مخطّطة','نواة مركزية واحدة','لا إرادية']},
{n:'العضلات الملساء',c:['جدران الأعضاء الداخلية (الهضمية، التنفسية، البولية) والأوعية','مغزلية','غير مخطّطة','نواة واحدة','لا إرادية']}];
const L=['الموقع في الأعضاء','شكل الألياف','نوع التخطيط','عدد الأنوية','إرادية / لا إرادية'];
tabs($('#tt'),$('#tinfo'),T,d=>`<h3>${d.n}</h3><dl class="rows">${L.map((l,i)=>`<dt>${l}</dt><dd>${d.c[i]}</dd>`).join('')}</dl>`+
(d.n.includes('القلبية')?'<p class="note">الأقراص البينية تنقل جهد الفعل بسرعة بين الألياف، فتنقبض بانتظام إيقاعي وبشكل كلّي.</p>':d.n.includes('الملساء')?'<p class="note">تظهر غير مخطّطة لأن خيوط الأكتين والميوسين غير مرتبة بانتظام.</p>':'<p class="note">تظهر مخطّطة عرضيًا لانتظام خيوط الأكتين والميوسين.</p>'));

/* levels */
const LV=[['العضلة','Muscle','يغلّفها غلاف ضام'],['الحزمة العضلية','Fascicle','مجموعة ألياف'],['الليف العضلي','Muscle fiber','خلية متعددة الأنوية'],['اللييف العضلي','Myofibril','وحدات دقيقة متوازية'],['القطعة العضلية','Sarcomere','من الأكتين والميوسين']];
$('#lv').innerHTML=LV.map(l=>`<li><b>${l[0]}</b> <small>${l[1]} — ${l[2]}</small></li>`).join('');
let lvI=0;setInterval(()=>{if(cur==3){[...$('#lv').children].forEach((e,i)=>e.classList.toggle('on',i==lvI%5));lvI++}},1500);

/* neural */
const N=['وصول جهد الفعل إلى منطقة التشابك العصبي العضلي','تحرّر الأستيل كولين من الحويصلات وفتح قنوات الصوديوم، فيتشكل جهد فعل في غشاء الليف','انتقال جهد الفعل على طول الأنيبيبات T إلى مخازن الكالسيوم في الشبكة الإندوبلازمية','انطلاق أيونات الكالسيوم (Ca²⁺) من الشبكة الإندوبلازمية','ارتباط رؤوس الميوسين بالأكتين الرفيعة يؤدي إلى انقباض العضلة'];
$('#ns').innerHTML=N.map((n,i)=>`<button><b>${i+1}</b>${n.split('،')[0].slice(0,40)}…</button>`).join('');
[...$('#ns').children].forEach((b,i)=>b.onclick=()=>{[...$('#ns').children].forEach((x,j)=>x.classList.toggle('on',i==j));$('#nsi').innerHTML=`<h3>الخطوة ${i+1}</h3><p>${N[i]}</p>`+(i==1?'<p class="note">دور الأستيل كولين: ناقل عصبي ينقل جهد الفعل من العصبون إلى ألياف العضلة.</p>':i==2?'<p class="note">محفّز خروج الكالسيوم: وصول جهد الفعل.</p>':'')});
$('#ns').children[0].click();

/* all or none */
$('#fib').innerHTML='<i></i>'.repeat(10);
$('#sti').oninput=e=>{let v=+e.target.value,n=v<15?0:Math.ceil((v-10)/9);[...$('#fib').children].forEach((x,i)=>x.classList.toggle('a',i<n));
$('#stt').textContent=v<15?'أقل من جهد العتبة: لا انقباض':n>=10?'انقبضت جميع الألياف: أقصى انقباض للعضلة':`انقبضت ${n} من 10 ألياف`};$('#sti').oninput({target:$('#sti')});

/* cross-bridge */
const C=[['١ ارتباط ATP','يرتبط رأس الميوسين بجزيئات ATP فيكون بحالة طاقة منخفضة وينفكّ الارتباط.'],['٢ تحليل ATP','يحلّل الرأس ATP إلى ADP + Pi ويصبح بحالة الطاقة العالية.'],['٣ الجسر العرضي','يرتبط الرأس بالأكتين مكوّنًا جسرًا عرضيًا (بعد كشف مواقع الارتباط بالكالسيوم).'],['٤ السحب','تُستخدم الطاقة المخزنة لتحريك خيط الأكتين نحو منطقة H بعملية سحب.']];
$('#cs').innerHTML=C.map(c=>`<button><b>${c[0]}</b></button>`).join('');
[...$('#cs').children].forEach((b,i)=>b.onclick=()=>{[...$('#cs').children].forEach((x,j)=>x.classList.toggle('on',i==j));$('#csi').innerHTML=`<h3>${C[i][0]}</h3><p>${C[i][1]}</p><p class="note">دور الكالسيوم: يرتبط بالتروبونين فيكشف مواقع ارتباط الميوسين على الأكتين. بعد الخطوة 4 ينفكّ الارتباط لاستنفاذ ATP وتُضخّ أيونات الكالسيوم إلى مخازنها فتسترخي العضلة.</p>`});$('#cs').children[0].click();

/* health */
const H=[{n:'التشنّج العضلي',t:'انقباض مفاجئ لا إرادي في عضلة أو مجموعة عضلات مع عدم ارتخائها، وألم شديد وحادّ. يكثر عند ممارسة الرياضة بشكل خاطئ.',s:'الأسباب: نقص الأكسجين، الكالسيوم، الإفراط في استخدام العضلات. التدليك الخفيف الهادئ يساعد على الارتخاء.'},
{n:'الإجهاد العضلي',t:'نتيجة الشدّ القوي أو التمزق أو الإفراط في الاستخدام، فيسبب ألمًا ومحدودية الحركة وقد يستمر أيامًا.',s:'العلاج: كمادات باردة أو دافئة أو مضادات التهاب في الحالات البسيطة؛ والشديدة تحتاج علاجًا طبيًا. حمض اللبن يُنقل للكبد ولا يتراكم في العضلة.'},
{n:'التمزّق العضلي',t:'نتيجة انقباض مفاجئ شديد أو ضربة قوية أو حمل ثقل أكبر من قدرة العضلة وعدم توافق العضلات المتجانسة والمضادة. قد يكون كليًا أو جزئيًا.',s:'يرافقه أحيانًا نزيف دموي، ويظهر التورّم والكدمة في المنطقة.'}];
tabs($('#ht'),$('#hinfo'),H,d=>`<h3>${d.n}</h3><p>${d.t}</p><p class="note">${d.s}</p>`);

/* lab table */
$('#lab').innerHTML=`<tr><th>وجه المقارنة</th>${T.map(t=>`<th>${t.n.replace('العضلات ','')}</th>`).join('')}</tr>`+L.map((l,r)=>`<tr><td>${l}</td>${T.map(t=>`<td data-v="${t.c[r]}">؟</td>`).join('')}</tr>`).join('');
document.querySelectorAll('#lab td[data-v]').forEach(td=>td.onclick=()=>{td.textContent=td.dataset.v;td.classList.add('h')});

/* questions */
const Q=[['ماذا يحدث لخطّي Z أثناء الانقباض والانبساط؟','يقتربان من بعضهما أثناء الانقباض ويبتعدان أثناء الانبساط.'],['هل يتغير طول الشريط A؟ وشريط I؟ ومنطقة H؟','A ثابت، بينما I و H يقصران أثناء الانقباض.'],['ما الدور الحيوي لأيونات الكالسيوم؟','ترتبط بالتروبونين فتكشف مواقع ارتباط الميوسين على الأكتين فيحدث الانقباض.'],['ما دور الأستيل كولين؟','ناقل عصبي ينقل جهد الفعل إلى ألياف العضلة.'],['لماذا يُنصح بالتدليك الخفيف عند التشنّج؟','يُرخي العضلة ويحسّن وصول الدم والأكسجين إليها.'],['أيهما يتحكم بالعضلات الهيكلية: العصبي الجسمي أم الذاتي؟','الجهاز العصبي الجسمي (حركة إرادية).']];
$('#qs').innerHTML=Q.map(q=>`<div class="q" onclick="this.classList.toggle('on')"><b>${q[0]}</b><p>${q[1]}</p></div>`).join('');

/* 3D */
const act=[];
function mk(id,build,cam){const cv=$(id),r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));
const sc=new THREE.Scene(),ca=new THREE.PerspectiveCamera(40,1,.1,100);ca.position.set(...cam);ca.lookAt(0,0,0);
sc.add(new THREE.HemisphereLight(0xffffff,0xb8c4e0,.9));const dl=new THREE.DirectionalLight(0xffffff,.9);dl.position.set(4,6,5);sc.add(dl);
const o=build(sc);let dr=false,lx=0,vy=.004;cv.onpointerdown=e=>{dr=true;lx=e.clientX;cv.setPointerCapture(e.pointerId)};cv.onpointerup=()=>dr=false;
cv.onpointermove=e=>{if(dr){o.g.rotation.y+=(e.clientX-lx)*.01;lx=e.clientX}};
act.push(()=>{if(!cv.offsetParent)return;const w=cv.clientWidth,h=cv.clientHeight;if(cv.width!=w*r.getPixelRatio()){r.setSize(w,h,false);ca.aspect=w/h;ca.updateProjectionMatrix()}
if(!dr)o.g.rotation.y+=vy;o.t&&o.t();r.render(sc,ca)})}
const M=(c,p={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.45,metalness:.05},p));
function cyl(r,l,m,x,y,z){const g=new THREE.CylinderGeometry(r,r,l,20);g.rotateZ(Math.PI/2);const e=new THREE.Mesh(g,m);e.position.set(x,y,z);return e}
mk('#c0',sc=>{const g=new THREE.Group();g.position.x=-2.2;for(let i=0;i<40;i++){const a=i/40*6.28,rr=1+.35*Math.sin(i*3),m=cyl(.12,5,M(i%2?0xd6314a:0xff6a5b),0,Math.sin(a)*rr,Math.cos(a)*rr);m.position.x=0;m.rotation.z=Math.PI/2+Math.sin(a)*.05;g.add(m)}sc.add(g);g.rotation.x=.3;return{g,t(){g.rotation.x=.3+Math.sin(Date.now()/1800)*.1}}},[0,0,9]);
mk('#c1',sc=>{const g=new THREE.Group(),m=M(0xd6314a);g.add(cyl(1.5,4,M(0xf3a0a8,{transparent:true,opacity:.28}),0,0,0));
const pos=[[0,0]];for(let i=0;i<6;i++)pos.push([Math.cos(i*1.047)*.55,Math.sin(i*1.047)*.55]);for(let i=0;i<12;i++)pos.push([Math.cos(i*.5236)*1.05,Math.sin(i*.5236)*1.05]);
pos.forEach((p,i)=>g.add(cyl(.17,4.2,M(i%2?0xd6314a:0xe8505f),0,p[0],p[1])));
[-1,1].forEach(s=>{const t=new THREE.Mesh(new THREE.ConeGeometry(.9,1.8,24),M(0xf1e6d0));t.rotation.z=-s*Math.PI/2;t.position.x=s*3.1;g.add(t)});sc.add(g);g.rotation.x=.4;return{g}},[0,1.5,8]);
let sar,tv=0,play=false;
mk('#c2',sc=>{const g=new THREE.Group(),zs=[],ac=[],pp=[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7],[0,0]];
[-1,1].forEach(s=>{const z=new THREE.Mesh(new THREE.BoxGeometry(.18,2.4,2.4),M(0x8a96b0));g.add(z);zs.push(z)});
pp.forEach(p=>{g.add(cyl(.1,2.4,M(0xd6314a),0,p[0],p[1]));for(let k=-1.0;k<=1;k+=.5)if(Math.abs(k)>.2)for(let a=0;a<4;a++){const h=new THREE.Mesh(new THREE.SphereGeometry(.09,10,10),M(0xa51f35));h.position.set(k,p[0]+Math.cos(a*1.57)*.14,p[1]+Math.sin(a*1.57)*.14);g.add(h)}
[-1,1].forEach(s=>{const a=cyl(.055,3,M(0x2f6bff),0,p[0]+.0,p[1]);a.position.y+=0;g.add(a);ac.push([a,s])})});
sc.add(g);g.rotation.x=.25;sar={zs,ac};
return{g,t(){if(play){tv+=.004;if(tv>1)tv=0;$('#sl').value=tv*100}upd()}}},[0,2,9]);
function upd(){const t=+$('#sl').value/100,zx=3.4-t*1.0;sar.zs[0].position.x=-zx;sar.zs[1].position.x=zx;
sar.ac.forEach(([a,s])=>a.position.x=s*(zx-1.5));
const h=Math.max(0,2*(zx-3)).toFixed(1);$('#st').textContent=t<.05?'مسترخية':t>.9?'منقبضة':'تنقبض…';
$('#mt').innerHTML=[['خط Z – Z (القطعة)',(2*zx).toFixed(1),'يقصر','s'],['الشريط I',(zx-1.2).toFixed(1),'يقصر','s'],['منطقة H',h,'تقصر','s'],['الشريط A (الميوسين)','2.4','ثابت','k']].map(r=>`<div><span>${r[0]}: <b>${r[1]}</b></span><i class="${r[3]}">${r[2]}</i></div>`).join('')}
$('#sl').oninput=upd;$('#play').onclick=()=>{play=!play;$('#play').textContent=play?'⏸ إيقاف':'▶ تشغيل'};
(function loop(){requestAnimationFrame(loop);act.forEach(f=>f())})();go(0);
