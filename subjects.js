// Only explicitly mapped questions enter practice, reading, random picks or reviews.
// Each topic lists ordinary quiz IDs, fill IDs (without "fill-"), then reading IDs.
// Reading and quiz IDs are separate namespaces. The archive in bank.js stays intact.
const realExam=(()=>{
 const chapters=['第一章 集合与点集','第二章 测度','第三章 可测函数','第四章 积分']
 const topics=[
  [1,'集合的关系和运算','0-1 1-1 2-1 3-12 4-2 5-1','0-1 1-1 2-1 3-1 3-2 4-1','0-6 1-6 2-6 3-11 3-12 6-1 7-1'],
  [1,'上限集和下限集','','6-1','10-1'],
  [1,'集合与基数','0-12 1-12 2-3 2-12 3-11 3-18 3-23 3-24 4-9 5-5','0-4 1-4 2-4 3-7 3-8 4-4 6-2 7-1','6-2'],
  [1,'闭集和开集','0-2 0-11 1-2 1-4 1-11 3-14 3-21 3-22 4-3 4-8 6-3 6-4 7-1','0-2 1-2 3-3 3-4 4-2 6-4 7-2 7-3','0-1 1-1 3-1 3-2'],
  [1,'内点、聚点、孤立点与边界点','0-6 1-6 2-2 2-7 3-1 3-2 4-4 6-2 8-4','2-7 6-3 6-8','10-2'],
  [1,'距离函数的应用','','','7-2'],
  [1,'三分 Cantor 集','0-3 2-6','3-14',''],
  [2,'集合的外测度','0-7 3-4 3-13','0-7',''],
  [2,'外测度的性质','1-7 3-3 4-5 5-2 6-5','1-7 3-13 8-2','4-6'],
  [2,'可测集的定义和判断','','8-3','1-7 3-14 6-3 10-3'],
  [2,'可测集和测度的性质','1-3 2-13 6-1 8-1 8-3','0-5 1-5 2-5 3-9 3-10 4-5 4-7 6-6 8-1 8-4','0-7 2-1 2-7 3-13 8-1 8-2 8-3'],
  [2,'可测集与 Borel 集','0-13 1-13 3-25 3-26 4-10 5-4 8-2','','2-2'],
  [2,'Steinhaus 定理','','','9-3'],
  [3,'可测函数的定义和判断','0-14 1-14 2-4 2-14 3-27 3-28 4-11 5-3 9-1','0-6 1-6 2-6 3-11 3-12 4-6 9-2','1-8 3-16 9-1'],
  [3,'特征函数与简单函数','0-4 0-8 2-8 3-6 3-15 4-1','','2-8'],
  [3,'简单函数逼近定理','','','0-2 3-3'],
  [3,'可测函数列的收敛及相互关系','1-8 3-5 4-6 9-2','0-8 1-8 2-8 3-15 3-16 4-8 6-7 6-9 6-10 9-1','4-1 9-2 10-5 10-9'],
  [3,'可测函数与连续函数','','9-3','0-8 1-2 2-3 3-4 3-15 4-2 4-7 5-1 5-2 10-6'],
  [4,'Lebesgue 积分的定义和性质','0-5 0-9 0-15 1-5 1-9 1-15 2-5 2-9 2-15 3-7 3-8 3-17 3-29 3-30 4-7','0-9 1-9 2-9 3-18','0-4 0-9 1-4 1-9 2-4 3-7 3-8 3-17 3-18 4-4 6-4 6-5'],
  [4,'三大收敛定理','','5-3','0-5 0-10 1-5 1-10 1-11 2-5 3-9 3-10 3-19 4-5 5-3 6-6 10-7 10-8 10-10'],
  [4,'可积函数与连续函数、L¹ 收敛','','','2-9 2-10 3-20 4-8 4-9'],
 ]
 const quizTopics=new Map(),readTopics=new Map()
 for(const [chapter,name,quiz,fill,read] of topics){
  const info={chapter,topic:chapters[chapter-1].split(' ')[0]+' · '+name}
  for(const [ids,prefix,map] of [[quiz,'',quizTopics],[fill,'fill-',quizTopics],[read,'',readTopics]]){
   if(!ids)continue
   for(const id of ids.split(' ')){
    if(map.has(prefix+id))throw Error('Duplicate exam ID '+prefix+id)
    map.set(prefix+id,info)
   }
  }
 }
 // This proof only needs dominated convergence. Keep the original solution in the archive.
 readTopics.set('5-3',{...readTopics.get('5-3'),why:String.raw`记被积函数为 $f_n$。各 $f_n$ 连续，因而可测。由 $2nx\le 1+n^2x^2$ 得 $|f_n(x)|\le e\,nx/(1+n^2x^2)\le e/2$，且常数 $e/2$ 在 $[0,1]$ 上可积。对固定的 $x>0$，有 $e\,nx/(1+n^2x^2)$ 趋于 $0$，而 $f_n(0)=0$。由控制收敛定理，积分的极限为 $0$。`})
 const select=(rows,map)=>rows.filter(r=>map.has(r.id)).map(r=>({...r,...map.get(r.id)}))
 // Older versions stored the position within the selected paper and question type.
 function resumeId(saved){
  if(saved.questionId)return saved.questionId
  const rows=bank.filter(r=>(saved.source==null||saved.source===''||r.p==saved.source)&&(!saved.type||r.type===saved.type))
  const pos=saved.index||0
  return (rows.slice(pos).find(r=>quizTopics.has(r.id))||rows.slice(0,pos).reverse().find(r=>quizTopics.has(r.id)))?.id
 }
 return {chapters,resumeId,bank:select(bank,quizTopics),reading:select(reading,readTopics)}
})()


const courses=[
 {name:'实变函数',key:'real-analysis.v1',bank:realExam.bank,reading:realExam.reading,papers},
 {name:'回归分析',key:'regression.v1',...regression},
 {name:'数据库',key:'database.v1',...database}
]
const chartImages={ridge:['3.png','4.png','5.png','6.png'],errors:['0.png','alternate.svg','1.png','2.png']}
function illustration(r){
 if(!r.fig||chartImages[r.fig])return ''
 if(r.fig==='scatter')return '<figure class="plot wide"><img src="fig/scatter.jpg" alt="四组散点图及标注的相关系数"></figure>'
 const data=regression.tables[r.fig]
 const caption={aic:'数字代表自变量下标',adj1:'数字代表自变量下标',adj2:'数字代表自变量下标',multi:['似然比检验','参数估计值'],ad:['方差分析表','回归系数估计']}
 return (Array.isArray(data)?data:[data]).map((t,i)=>{
 const title=Array.isArray(caption[r.fig])?caption[r.fig][i]:caption[r.fig]
 return '<div class="datasheet" tabindex="0"><table>'+(title?'<caption>'+title+'</caption>':'')+t.split(';').map((l,j)=>'<tr>'+l.split('|').map(v=>j?'<td>'+v+'</td>':'<th>'+v+'</th>').join('')+'</tr>').join('')+'</table></div>'
 }).join('')
}
function regressionArt(){
 const offsets=[11,-17,25,7,2,-19,-5,13,-30,20,0,9,-13,18,-24,-10,22,-4,-17,14,-23,1,24,7,-17,4,16,-6,-21,3,10,-10]
 return '<g stroke="#7772dc" stroke-width="1.3" fill="none"><path d="M155 17V130H524"/><path d="M171 120L505 32" stroke="#7254eb" stroke-width="2.8"/>'+
 offsets.map((v,i)=>{const x=176+i*10.3,y=120-(x-171)*88/334;return '<path stroke-dasharray="3 3" opacity=".55" d="M'+x+' '+y+'v'+v+'"/><circle cx="'+x+'" cy="'+(y+v)+'" r="3.4" fill="#8265eb" stroke="none"/>'}).join('')+
 '</g><text x="178" y="43" font-family="Georgia,serif" fill="#7056ce" font-size="21" font-style="italic">ŷ = b₀ + b₁x</text>'
}
