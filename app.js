const $=s=>document.querySelector(s)
const film=$('video'), panel=$('dialog'), chapters=[...document.querySelectorAll('[data-t]')]
function route(){
  const hash=location.hash
  if(!/^#t=\d+$/.test(hash)&&hash!=='#film'){panel.close();return}
  const start=hash==='#film'?0:Math.min(492,Number(hash.slice(3)))
  if(!panel.open) panel.showModal()
  film.currentTime=start
  film.play().catch(()=>{})
}
film.ontimeupdate=()=>{
  const chapter=chapters.filter(a=>Number(a.dataset.t)<=film.currentTime).pop()
  $('#caption').textContent=chapter.querySelector('strong').textContent
}
panel.querySelector('button').onclick=()=>panel.close()
panel.onclose=()=>{
  film.pause()
  if(/^#(film|t=)/.test(location.hash)) history.replaceState(null,'',location.pathname+location.search)
}
window.onhashchange=route
route()

const original=[1,1,0,0,1,1,0]
let bits=original.slice()
function syndrome(data){
  return data.reduce((n,b,i)=>b?n^(i+1):n,0)
}
function update(){
  const s=syndrome(bits), count=bits.filter((b,i)=>b!==original[i]).length
  const rows=[4,2,1].map((mask,i)=>'甲乙丙'[i]+(s&mask?'奇':'偶')).join('　')
  let result='三排全偶，未发现异常。'
  if(count===1)result='第 '+s+' 把读反了。再点一次即可纠正。'
  if(count>1)result=s?'校验指向第 '+s+' 把，但已有多位出错，按此纠正会误判。':'多位错误逃过了校验，三排仍为偶数。'
  $('#answer').textContent=rows+'　｜　'+result
  bits.forEach((b,i)=>{
    const btn=$('#fans').children[i]
    btn.dataset.bit=b
    btn.setAttribute('aria-pressed',b!==original[i])
    btn.setAttribute('aria-label','第'+(i+1)+'把，'+(b?'红扇':'白扇'))
  })
}
bits.forEach((_,i)=>{
  const btn=document.createElement('button')
  btn.innerHTML='<i></i>'+(i+1)
  btn.onclick=()=>{bits[i]^=1;update()}
  $('#fans').append(btn)
})
$('#reset').onclick=()=>{bits=original.slice();update()}
update()

