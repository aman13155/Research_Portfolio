(()=>{
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
const el=(tag,str)=>{const e=document.createElement(tag);e.textContent=str;return e}
const link=(label,url)=>{const e=el('a',label);e.href=url;return e}
const request=async url=>{const res=await fetch(url,{credentials:'omit',signal:AbortSignal.timeout(8500)});if(!res.ok)throw Error();return res.json()}
function plot(){
 const i=$('#metric').selectedIndex,values=[[.7158,.4955],[.8461,.7391],[.3349,.4427]][i],box=$('#bars')
 box.replaceChildren()
 values.forEach((n,k)=>{const line=el('div','');line.className='barline';const track=el('div',''),fill=el('div','');fill.style.width=n*100+'%';track.append(fill);line.append(el('span',k?'GEARS':'Attention MLP'),track,el('b',n.toFixed(4)));box.append(line)})
 box.append(el('p',(i===2?'Lower':'Higher')+' is better. The attention MLP scored '+Math.abs(values[0]-values[1]).toFixed(4)+(i===2?' lower':' higher')+' in this evaluation.'))
}
$('#metric').onchange=plot;plot()
async function github(){
 const button=$('#refresh');if(button.disabled)return;button.disabled=true;$('#ghinfo').textContent='Checking public repositories…'
 try{
 const root='https://api.github.com/users/aman13155'
 const repos=await request(root+'/repos?per_page=100&sort=pushed')
 if(!Array.isArray(repos)||!repos.length)throw Error()
 const langs={},box=$('#ghdata');let stars=0
 for(const r of repos){stars+=r.stargazers_count;if(r.language)langs[r.language]=(langs[r.language]||0)+1}
 box.replaceChildren(el('h4','Primary languages'),el('p',Object.entries(langs).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k,n])=>k+' · '+n).join('   /   ')),el('h4','Recently updated'))
 repos.slice(0,4).forEach(r=>box.append(link(r.name+' · '+new Date(r.pushed_at).toLocaleDateString('en-IN'),'https://github.com/aman13155/'+encodeURIComponent(r.name))))
 $('#ghinfo').textContent=repos.length+' public repositories'+(repos.length===100?' shown':'')+' · '+stars+' stars · Updated '+new Date().toLocaleTimeString()
 if(repos.length<100)$('.stats [data-count="30"]').textContent=repos.length
 try{const events=await request(root+'/events/public?per_page=100');box.append(el('p',events.filter(e=>e.type==='PushEvent').length+' pushes in the latest '+events.length+' public events.'))}catch{}
 }catch{$('#ghinfo').textContent='Live GitHub data unavailable. The saved list below contains 30 repositories from 25 Dec 2026.';$('#ghdata').replaceChildren()}
 finally{button.disabled=false}
}
$('#refresh').onclick=github
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();github()}});observer.observe($('#github'))}
$('#citations').onclick=async()=>{
 const b=$('#citations');b.disabled=true;$('#citeinfo').textContent='Looking up each DOI…'
 const results=await Promise.all(all('.pubs .doi').map(async a=>{
 let badge=a.parentNode.querySelector('.countx');if(!badge){badge=el('span','');badge.className='countx';a.parentNode.querySelector('.meta').append(badge)}
 try{const data=await request('https://api.openalex.org/works/'+a.href);if(!Number.isInteger(data.cited_by_count))throw Error();badge.textContent=' · '+data.cited_by_count+' citations';return 1}
 catch{badge.textContent=' · Count unavailable';return 0}
 }))
 $('#citeinfo').textContent='OpenAlex returned counts for '+results.reduce((a,b)=>a+b,0)+' of '+results.length+' preprints. Missing counts are unknown.';b.disabled=false
}
const data=[
 ['Job search','Fresher job role hiring available open work location contact email openings position looking for first full time', 'Aman is a University of Mysore MCA graduate based in Karnataka, India. He is seeking his first full-time AI/ML role.','#contact'],
 ['Internships','experience intern employment professional industry','Aman completed data analytics and IoT internships at Unified Mentor and Innovant IT Solutions in 2024.','#experience'],
 ['Education','degrees college graduation qualifications background university','Aman completed a BCA at Kuvempu University and an MCA at the University of Mysore.','#education'],
 ['Skills','stack tools languages frameworks','Aman works with Python, PyTorch, TensorFlow, FastAPI, React and retrieval-augmented generation.','#skills'],
 ['Research','papers publications results preprints metrics','Three preprints cover medical imaging, gene expression prediction and wireless sensor networks.','#publications'],
 ['Resume','cv download','Download Aman’s resume as a PDF.','Aman_Tarikere_Resume.pdf'],
 ['Certifications','certificates credentials training','The portfolio lists 43 credentials, including IBM, Cisco, Oracle and Google.','#certs'],
 ...all('.project-card').map(e=>[e.querySelector('h3').innerText,e.querySelector('.repo-tech')?.innerText||'',e.querySelector('.project-description').innerText,e.querySelector('h3 a').href])]
const words=s=>[...new Set(s.toLowerCase().match(/[a-z0-9]+/g)||[])].filter(w=>w.length>1&&!('what which projects project show me about you your are does do the use using my can for is how with and who').split(' ').includes(w))
const docs=data.map(d=>words(d.slice(0,3).join(' ')))
function ask(){
 const q=words($('#question').value),box=$('#answer');box.replaceChildren()
 const best=docs.map((doc,i)=>({i,score:q.reduce((n,w)=>n+(doc.includes(w)?Math.log(1+docs.length/docs.filter(d=>d.includes(w)).length)*(words(data[i][0]).includes(w)?1.5:1):0),0)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score)
 if(!best.length){box.append(el('p','I couldn’t find a match. Try “Python”, “RAG” or “internships”.'));return}
 best.filter(x=>x.score>=best[0].score*.6).slice(0,4).forEach(({i})=>{const [title,,text,url]=data[i];box.append(link(title,url),el('p',text))})
}
$('#ask').onsubmit=e=>{e.preventDefault();ask()}
all('.prompts button').forEach(b=>b.onclick=()=>{$('#question').value=b.textContent;ask()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){$('.menu').click();$('.menu').focus()}})
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();const b=$('#install');b.hidden=false;b.onclick=async()=>{await event.prompt();b.hidden=true}})
})()
