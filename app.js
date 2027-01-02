(()=>{
const $=s=>document.querySelector(s)
const shapes={
 moon:'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5',
 pen:'M14 5l5 5M4 20l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15l-1 5zM13 21h8',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 missed:'M6 3h12a2 2 0 0 1 2 2v16l-8-5-8 5V5a2 2 0 0 1 2-2zM12 7v3m0 3h.01',
 paper:'M6 2h8l5 5v15H5V2zM14 2v6h5M9 12h6m-6 4h6',
 filter:'M3 6h18M6 12h12M9 18h6',
 down:'M6 9l6 6 6-6',left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 random:'M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2q3 0 5-3m4-6q2-3 5-3h2m-3-3 3 3-3 3',
 reset:'M3 4v6h6M3.3 10a9 9 0 1 1 1.8 8',
 yes:'M4 12l5 5L20 6',no:'M6 6l12 12M6 18 18 6'
}
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+shapes[k]+'"/></svg>'
const themeButton=$('#theme')
function renderTheme(){
 applyTheme()
 const dark=document.documentElement.dataset.theme==='dark'
 const label=dark?'切换到日间模式':'切换到夜间模式'
 themeButton.title=label
 themeButton.setAttribute('aria-label',label)
 themeButton.innerHTML=icon(dark?'sun':'moon')
}
themeButton.addEventListener('click',()=>{
 manualTheme=document.documentElement.dataset.theme==='dark'?'light':'dark'
 try{localStorage.setItem('practice.theme',manualTheme)}catch{}
 renderTheme()
})
themePreference.addEventListener?.('change',renderTheme)
window.addEventListener('storage',e=>{
 if(e.key==='practice.theme'||e.key===null){manualTheme=e.newValue;renderTheme()}
})
renderTheme()
function draw(){
 let art='<defs><linearGradient id="violet" x1="0" y1="0" x2="0.9" y2="0.4"><stop stop-color="#b3aaff"/><stop offset=".5" stop-color="#6852ee"/><stop offset="1" stop-color="#9780fc"/></linearGradient><linearGradient id="fade"><stop stop-color="white" stop-opacity="0"/><stop offset=".25" stop-color="white"/><stop offset=".9" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity=".3"/></linearGradient><mask id="edge"><rect width="100%" height="100%" fill="url(#fade)"/></mask></defs>'
 art+='<g fill="none" stroke="#8672e4" opacity=".6"><path d="M72 121H535M318 145V10m-4 6 4-6 4 6M528 118l7 3-7 3"/><path stroke-dasharray="3 4" d="M152 121V78H318M408 121V25H318M520 121V70"/></g>'
 art+='<g mask="url(#edge)">'
 const point=(u,v)=>{
   const x=60+u*439+v*92,y=94+64*v-76*Math.exp(-Math.pow((u-.61+.11*v)/.175,2)-1.55*v*v)+31*Math.sin(7.5*u+v*2-1.4)+6*Math.cos(15*u-v)
   return x.toFixed(2)+' '+y.toFixed(2)
 }
 const line=(j,rev=false)=>Array.from({length:101},(_,i)=>point((rev?100-i:i)/100,j/26)).join(' L')
 for(let j=0;j<26;j++)art+='<path d="M'+line(j)+' L'+line(j+1,true)+'Z" fill="#a293ff" fill-opacity=".135"/>'
 art+='<g fill="none" stroke="url(#violet)" stroke-width=".92">'
 for(let j=0;j<=26;j++)art+='<path opacity="'+(.55+j*.014)+'" d="M'+line(j)+'"/>'
 for(let j=0;j<=56;j++)art+='<path opacity=".68" d="M'+Array.from({length:27},(_,i)=>point(j/56,i/26)).join(' L')+'"/>'
 art+='</g></g><g fill="#8671ee"><circle cx="152" cy="78" r="3.2"/><circle cx="408" cy="25" r="4"/><circle cx="520" cy="70" r="3"/><circle cx="92" cy="121" r="3"/></g>'
 art+='<g fill="#7660d7" opacity=".88" font-style="italic" font-family="Georgia,serif"><text x="442" y="54" font-size="22">f (x)</text><text x="103" y="49" font-size="35">∫</text><text x="118" y="33" font-size="14">b</text><text x="113" y="57" font-size="14">a</text><text x="134" y="47" font-size="20">f (x) dx</text></g>'
 $('#art').innerHTML=art
}
const letters='ABCD',size=36
let key,bank,reading,papers,course,retryId,historyMap,mode,source,type,index,page,items,chosen,review,session,lastQuiz
function selectCourse(n){
 if(n===course)return
 course=n
 const selected=courses[n]
 key=selected.key;bank=selected.bank;reading=selected.reading;papers=selected.papers
 let saved={}
 try{saved=JSON.parse(localStorage.getItem(key))||{};localStorage.setItem('practice.course',String(n))}catch{}
 fillEntries=saved.fillEntries||{}
 historyMap=saved.answers||{};mode=0;source=saved.source??'';type=saved.type||'';index=saved.index||0
 items=[];review=[];session={};lastQuiz={};retryId=null;chosen=''
 document.title=selected.name+' · 期末题库'
 document.querySelectorAll('.subjects button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===n)))
 if(n)$('#art').innerHTML=n===2?databaseArt():regressionArt()
 else draw()
 filter(false,n===0?realExam.resumeId(saved):null);window.scrollTo(0,0)
}
function storeState(){
 if(!mode)lastQuiz={index,source,type,...(course===0?{questionId:items[index]?.id}:{})}
 try{localStorage.setItem(key,JSON.stringify({...lastQuiz,answers:historyMap,...(course===0?{fillEntries}:{})}))}catch{}
}
const missed=()=>bank.filter(r=>historyMap[r.id]&&historyMap[r.id]!==r.answer)
const escapeText=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;')
const fmt=s=>s.split('$').map((x,i)=>i%2?'<span class="math">'+katex.renderToString(x)+'</span>':escapeText(x)).join('')
const btn=(act,label,cls='',disabled=false,extra='')=>'<button data-act="'+act+'" class="'+cls+'" '+(disabled?'disabled ':'')+extra+'>'+label+'</button>'
const answerOf=r=>r.id===retryId?null:mode===2?session[r.id]:historyMap[r.id]
function dropdown(key,values,selected,title,symbol){
 const option=([v,t])=>'<option value="'+v+'" '+(String(v)===String(selected)?'selected':'')+'>'+t+'</option>'
 const options=values.map(entry=>Array.isArray(entry)?option(entry):
  '<optgroup label="'+entry.label+'">'+entry.rows.map(option).join('')+'</optgroup>').join('')
 return '<label>'+icon(symbol)+'<select aria-label="'+title+'" id="'+key+'">'+options+'</select>'+icon('down')+'</label>'
}
function filter(reset=true,resumeId=null){
 const all=[bank,reading,review][mode]
 const inSource=r=>String(r.p)===String(source)||(r.chapter&&source==='ch'+r.chapter)
 if(!all.some(inSource))source=''
 const subset=all.filter(r=>source===''||inSource(r))
 const types=[...new Set(subset.map(r=>r.type))]
 if(!types.includes(type))type=''
 items=subset.filter(r=>!type||r.type===type)
 const available=papers.map((t,i)=>[i,t]).filter(([i])=>all.some(r=>r.p===i))
 const sources=course===0?[
  ['','全部考题'],
  {label:'按章节',rows:realExam.chapters.map((t,i)=>['ch'+(i+1),t]).filter((_,i)=>all.some(r=>r.chapter===i+1))},
  {label:'按试卷',rows:available}
 ]:[['',course===2?'全部考点':'全部试卷'],...available]
 $('.filters').innerHTML=dropdown('source',sources,source,['选择章节或试卷','选择试卷','选择考点'][course],'paper')+
 dropdown('type',[['','全部题型'],...types.map(t=>[t,t])],type,'选择题型','filter')
 $('.filters').hidden=!all.length
 if(resumeId)index=Math.max(0,items.findIndex(r=>r.id===resumeId))
 go(reset?0:index,false)
}
function go(n,scroll=true,retry=false){activeBlank=0;retryId=retry?items[n].id:null
 index=items[n]?n:0;page=Math.floor(index/size)
 chosen=items.length?answerOf(items[index])||'':''
 render();storeState()
 if(scroll&&window.scrollY>120)window.scrollTo(0,Math.max(0,$('article').getBoundingClientRect().top+scrollY-14))
}
function switchMode(m){
 if(m===mode)return
 mode=m
 if(mode===2){review=missed();session={}}
 source=mode?'':lastQuiz.source;type=mode?'':lastQuiz.type;index=mode?0:lastQuiz.index
 filter(false);window.scrollTo(0,0)
}
// Keep typed answers separate from the existing per-question result codes.
let fillEntries={},activeBlank=0
function normalizeFill(value){
 return String(value).normalize('NFKC').replace(/[\s$。]/g,'').replace(/[′’]/g,"'")
  .replace(/[−–]/g,'-').replace(/≧/g,'≥').replace(/≦/g,'≤')
  .replace(/\\(?:left|right|,)/g,'')
  .replace(/(?:\\delta|delta)/gi,'δ').replace(/(?:\\sigma|sigma)/gi,'σ')
  .replace(/(?:\\pi|pi)/gi,'π').replace(/(?:a\.?e\.?)/gi,'a.e.')
  .replace(/lebesgue/gi,'勒贝格').replace(/型集$/,'集')
}
function matchesFill(v,answers){
 const a=normalizeFill(v)
 return a!==''&&answers.some(x=>normalizeFill(x)===a)
}
const fields=()=>Array.from(document.querySelectorAll('.fillInput'))
function fillStem(r,ans){
 return r.q.split('#').map((part,i)=>{
  if(!i)return fmt(part)
  const v=fillEntries[r.id]?.[i-1]||''
  const ok=ans==='ok'||matchesFill(v,r.blanks[i-1])
  const mark=ans?(ok?' good':' bad'):''
  const label='第 '+i+' 空'
  const element=ans?'<span class="fillResult'+mark+'">'+(v?escapeText(v):'未填')+icon(ok?'yes':'no')+'</span>':
   '<input class="fillInput" data-pos="'+(i-1)+'" maxlength="120" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="'+label+'" placeholder="'+(r.blanks.length>1?label:'填写答案')+'">'
  return element+fmt(part)
 }).join('')
}
function fillPanel(r,ans,correct){
 if(!ans){
  const symbols=['=','≠','<','>','≤','≥','∅','⊆','∉','∩','π','δ','σ']
  return '<div class="fillTools"><div role="group" aria-label="常用符号">'+symbols.map((c,i)=>btn('symbol',escapeText(c),'',false,'data-i="'+i+'"')).join('')+'</div>'+
   btn('reveal','不会，查看答案并记错','text')+'</div>'
 }
 const answer=r.blanks.map((answers,i)=>(r.blanks.length>1?'第 '+(i+1)+' 空　':'')+fmt(answers[0])).join('<br>')
 return '<div class="note"><h2 class="'+(correct?'':'no')+'">'+icon(correct?'yes':'no')+(correct?'回答正确':'请核对答案')+'</h2><p class="point">'+fmt(r.topic)+'</p><p><b>参考答案　</b>'+answer+'</p><p><b>解析　</b>'+fmt(r.why)+'</p>'+
  (!correct&&fillEntries[r.id]?.every(s=>s.trim())?btn('equivalent','我的答案等价，计为正确','text equivalent'):'')+'</div>'
}
function updateFill(){
 const submit=$('[data-act=submit]')
 if(submit)submit.disabled=!fields().every(el=>el.value.trim())
}
document.addEventListener('input',e=>{
 if(e.target.matches('.fillInput'))updateFill()
})
document.addEventListener('focusin',e=>{
 if(e.target.matches('.fillInput'))activeBlank=+e.target.dataset.pos
})
document.addEventListener('keydown',e=>{
 if(e.key!=='Enter'||e.isComposing||!e.target.matches('.fillInput'))return
 e.preventDefault()
 const missing=fields().find(el=>!el.value.trim())
 if(missing)missing.focus()
 else $('[data-act=submit]').click()
})
function symbolInput(button){
 const inputs=fields(),el=inputs[activeBlank]||inputs[0]
 if(!el)return
 const token=button.textContent
 el.focus()
 if(['=','≠','<','>','≤','≥','∅','⊆','∉'].includes(token)&&(!el.value||/^[=≠<>≤≥∅⊆∉]$/.test(el.value))){
  el.value=token
  const next=inputs[activeBlank+1]
  if(next&&!next.value)next.focus()
 }else if(el.value.length<el.maxLength)el.setRangeText(token,el.selectionStart,el.selectionEnd,'end')
 updateFill()
}


function solution(r){
 return r.why.split('@').map(part=>{
  if(r.ref&&part.startsWith('#'))return '<pre><code>'+fmt(part.slice(1))+'</code></pre>'
  if(r.ref&&part.startsWith('!'))return erDiagram(part.slice(1))
  return '<p>'+fmt(part)+'</p>'
 }).join('')
}
function render(){
 $('nav').innerHTML=['刷题练习',course===2?'考点问答':'主观题','错题本'].map((t,i)=>btn('mode',icon(['pen','book','missed'][i])+t+(i===2&&missed().length?'<b>'+missed().length+'</b>':''),i===mode?'active':'',false,'data-i="'+i+'" '+(i===mode?'aria-current="page"':''))).join('')
 $('h1').textContent=course===0?['考纲练习','考纲主观题','错题本'][mode]:['客观题练习',course===2?'考点问答':'主观题阅读','错题本'][mode]
 const r=items[index],a=$('article')
 $('aside').hidden=!r;a.classList.toggle('empty',!r)
 if(!r){a.innerHTML='<h2>暂无错题</h2><p>答错的题会收在这里，重做答对后自动移出。</p>'+btn('back','返回练习','primary');return}
 const read=mode===1,ans=answerOf(r),multi=r.type==='多选题',correct=ans===r.answer
 let html='<div class="row"><div class="meta"><span class="tag">'+r.type+'</span>'+papers[r.p]+(r.blanks?' · '+r.no:'')+'</div>'+btn('random',icon('random')+'随机一题','text',items.length<2)+'</div>'
 html+='<div class="stem"><b>'+(index+1)+'.</b>'+(r.blanks?fillStem(r,ans):fmt(r.q))+'</div>'+illustration(r)
 if(read){
  if(r.chapter)html+='<div class="topic">'+fmt(r.topic)+'</div>'
  if(r.ref)html+='<div class="topic">'+fmt(r.topic)+'<small>《数据库系统概论》第 6 版 · '+r.ref+'</small></div>'
  html+='<details><summary>'+icon('down')+'参考解答</summary>'+solution(r)+'</details>'
 }
 else if(r.blanks)html+=fillPanel(r,ans,correct)
 else{
 const imgs=course?chartImages[r.fig]:null
 html+='<div class="options '+(imgs?'charts ':'')+(multi?'multiple':'')+'">'+r.options.map((o,i)=>{
   const k=letters[i],sel=chosen.includes(k),right=r.answer.includes(k)
   const content=imgs?'<img src="fig/'+imgs[i]+'" alt="图 '+k+'">':'<span>'+fmt(o)+'</span>'
   return btn('pick','<i>'+k+'</i>'+content+(ans&&(right||sel)?icon(right?'yes':'no'):''),'choice '+(ans?(right?'good':sel?'bad':''):sel?'selected':''),!!ans,'data-i="'+i+'" aria-pressed="'+sel+'"')
 }).join('')+'</div>'
 if(ans){
 const label=s=>r.type==='判断题'?r.options[letters.indexOf(s)]:s.split('').join('、')
 html+='<div class="note"><h2 class="'+(correct?'':'no')+'">'+icon(correct?'yes':'no')+(correct?'回答正确':'回答错误')+'<strong>正确答案为 '+label(r.answer)+'</strong></h2>'+(r.topic?'<p class="point">知识点 · '+fmt(r.topic)+'</p>':'')+'<p><b>解析　</b>'+fmt(r.why)+'</p></div>'
 }
 }
 const next=items.findIndex(t=>!answerOf(t))
 const last=index===items.length-1
 html+='<div class="actions"><div class="buttons">'+btn('prev','上一题','',!index)
 if(!read&&!ans)html+=btn('next','下一题','',last)
 html+='</div>'
 if(read)html+=btn(last?'first':'next',last?'回到首题':'下一题','primary')
 else if(!ans)html+=btn('submit','提交答案','primary',!chosen)
 else{
 html+=btn('retry','重做本题','text')
 if(!last)html+=btn('next','下一题','primary')
 else if(next>=0)html+=btn('pending','继续未答题','primary')
 else html+=mode===2?btn('back','返回练习','primary'):btn('again','重新练习','primary')
 }
 a.innerHTML=html+'</div>'
 renderGrid()
}
function renderGrid(){
 const read=mode===1,count=items.filter(answerOf).length,good=items.filter(q=>answerOf(q)===q.answer).length
 const total=items.length,num=read?index+1:count,pages=Math.ceil(total/size)
 let html='<div class="row"><h2>'+icon('grid')+(read?'题目目录':'答题卡')+'</h2><div class="numbers">'+(read?'当前':'已答')+' <b>'+num+'</b> / '+total+'</div></div><div class="track"><div style="width:'+num*100/total+'%"></div></div>'
 if(!read)html+='<div class="legend"><span><i></i>正确 '+good+'</span><span><i></i>错误 '+(count-good)+'</span><span><i></i>未答 '+(total-count)+'</span></div>'
 if(course===2&&read){
  $('aside').innerHTML=html+'<div class="topicList">'+items.map((r,n)=>btn('jump','<span>'+(n+1)+'</span>'+fmt(r.topic),n===index?'current':'',false,'data-i="'+n+'" '+(n===index?'aria-current="step"':''))).join('')+'</div>'
  return
 }
 html+='<div class="grid">'
 for(let n=page*size;n<Math.min((page+1)*size,total);n++){
 const r=items[n],ans=answerOf(r),state=read||!ans?'':ans===r.answer?'good':'bad'
 html+=btn('jump',n+1,state+(n===index?' current':''),false,'data-i="'+n+'" aria-label="第 '+(n+1)+' 题 '+r.type+' '+(read?'':state==='good'?'正确':state?'错误':'未答')+'" '+(n===index?'aria-current="step"':''))
 }
 html+='</div>'
 if(pages>1)html+='<div class="pager">'+btn('before',icon('left'),'',page===0,'aria-label="上一页"')+(page+1)+' / '+pages+btn('after',icon('right'),'',page===pages-1,'aria-label="下一页"')+'</div>'
 if(!mode)html+='<div class="asideFoot">'+btn('again',icon('reset')+'重新练习','text',!count)+'</div>'
 $('aside').innerHTML=html
}
document.addEventListener('change',e=>{
 if(e.target.id==='source'){source=e.target.value;type=''}
 else if(e.target.id==='type')type=e.target.value
 else return
 filter()
})
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return
 const act=b.dataset.act,i=+b.dataset.i,r=items[index]
 switch(act){
 case 'course':selectCourse(i);break
 case 'mode':switchMode(i);break
 case 'back':switchMode(0);break
 case 'prev':go(index-1);break
 case 'next':go(index+1);break
 case 'first':go(0);break
 case 'pending':go(items.findIndex(t=>!answerOf(t)));break
 case 'random':go((index+1+Math.floor(Math.random()*(items.length-1)))%items.length);break
 case 'jump':go(i);break
 case 'before':case 'after':page+=act==='before'?-1:1;renderGrid();break
 case 'pick':{
 const k=letters[i]
 chosen=r.type==='多选题'?(chosen.includes(k)?chosen.replace(k,''):(chosen+k).split('').sort().join('')):k
 document.querySelectorAll('.choice').forEach((el,j)=>{const selected=chosen.includes(letters[j]);el.classList.toggle('selected',selected);el.setAttribute('aria-pressed',selected)})
 $('[data-act=submit]').disabled=!chosen
 break}
 case 'symbol':symbolInput(b);break
 case 'submit':case 'reveal':case 'equivalent':
 if(r.blanks){
  if(act==='equivalent'){
   if(answerOf(r)!=='miss')return
   chosen='ok'
  }else{
   if(answerOf(r))return
   const values=fields().map(el=>el.value.trim())
   if(values.length!==r.blanks.length||act==='submit'&&values.some(v=>!v))return
   fillEntries[r.id]=values
   chosen=act==='submit'&&values.every((v,j)=>matchesFill(v,r.blanks[j]))?'ok':'miss'
  }
 }else if(!chosen||answerOf(r))return
 retryId=null;historyMap[r.id]=chosen;if(mode===2)session[r.id]=chosen
 storeState();render()
 if($('.note').getBoundingClientRect().bottom>innerHeight)$('.note').scrollIntoView({block:'center',behavior:'smooth'})
 break
 case 'retry':
 go(index,true,true);break
 case 'again':$('dialog p').textContent='将清除当前筛选范围内 '+items.length+' 道题的答题记录和对应错题。';$('dialog').showModal();break
 case 'cancel':$('dialog').close();break
 case 'reset':$('dialog').close();items.forEach(t=>{delete historyMap[t.id];delete fillEntries[t.id]});go(0);break
 }
})
let initial=0
try{initial=Math.max(0,courses.findIndex((_,i)=>String(i)===localStorage.getItem('practice.course')))}catch{}
selectCourse(initial)
})()
