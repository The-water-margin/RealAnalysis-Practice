const courses=[
 {name:'实变函数',key:'real-analysis.v1',bank,reading,papers},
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
