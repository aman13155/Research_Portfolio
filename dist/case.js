const stages=Array.from(document.querySelectorAll('.flowx button'))
stages.forEach((b,i)=>b.onclick=()=>{
 stages.forEach(e=>e.setAttribute('aria-pressed',String(e===b)))
 document.getElementById('explain').textContent=b.dataset.info
})
const demo=document.getElementById('demo')
if(demo)demo.onsubmit=e=>{
 e.preventDefault()
 const words=document.getElementById('query').value.toLowerCase().match(/[a-z]{3,}/g)||[]
 const pages=['A queue serves items in first-in, first-out order.','A stack removes the most recently added item first.','Binary search repeatedly halves a sorted range.']
 const scores=pages.map(p=>words.filter(w=>p.toLowerCase().split(/[^a-z]+/).includes(w)).length)
 const n=scores.indexOf(Math.max(...scores))
 document.getElementById('passage').textContent=scores[n]?'Page '+(n+1)+' · '+pages[n]:'No matching passage. Try queue, stack or binary search.'
}
