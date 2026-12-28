'use strict';
const $=id=>document.getElementById(id), L=Tracker, key='mpb-tracker-v1';
let tasks, editing=null;
function cloneSample(){return L.sample.map(t=>({...t}));}
try{const v=JSON.parse(localStorage.getItem(key));tasks=Array.isArray(v)&&v.every(L.valid)&&new Set(v.map(t=>t.id)).size===v.length?v:cloneSample();}catch{tasks=cloneSample();}
function persist(){try{localStorage.setItem(key,JSON.stringify(tasks));}catch{}}
function cell(row,text){let td=row.insertCell();td.textContent=text;return td;}
function render(){const ks=L.kpis(tasks,$('asof').value);for(const k in ks)$(k).textContent=ks[k];const body=$('rows');body.replaceChildren();const items=L.filtered(tasks,$('query').value,$('filter').value);$('empty').hidden=!!items.length;
for(const t of items){const row=body.insertRow();cell(row,t.id);cell(row,t.project+' — '+t.task);cell(row,t.owner);let due=cell(row,t.due+(L.overdue(t,$('asof').value)?' · OVERDUE':''));if(L.overdue(t,$('asof').value))due.className='alert';cell(row,t.priority);const status=cell(row,'');const select=document.createElement('select');select.setAttribute('aria-label','Status '+t.id);for(const s of L.statuses){const o=new Option(s,s);o.selected=t.status===s;select.append(o);}select.addEventListener('change',()=>{t.status=select.value;persist();render();});status.append(select);cell(row,t.note);let actions=cell(row,'');const e=document.createElement('button');e.textContent='Edit';e.className='secondary compact';e.onclick=()=>startEdit(t);actions.append(e);}}
function startEdit(t){editing=t.id;for(const k of ['project','task','owner','due','priority','status','note'])$('form').elements[k].value=t[k];$('form-title').textContent='Edit '+t.id;$('save').textContent='Save changes';$('cancel').hidden=false;$('form').scrollIntoView({behavior:'smooth',block:'center'});}
function endEdit(){editing=null;$('form').reset();$('form-title').textContent='Add a task';$('save').textContent='Add task';$('cancel').hidden=true;}
$('form').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));const t={id:editing||'T-'+String(Math.max(0,...tasks.map(x=>Number(x.id.slice(2))||0))+1).padStart(3,'0'),...f};if(!L.valid(t)){$('message').textContent='Check the inputs.';return;}if(editing) tasks=tasks.map(x=>x.id===editing?t:x);else tasks.push(t);persist();endEdit();render();$('message').textContent='Task saved.';};
$('cancel').onclick=endEdit;for(const id of ['asof','query','filter'])$(id).addEventListener('input',render);
$('reset').onclick=()=>{if(confirm('Replace your saved records with the fictional sample?')){tasks=cloneSample();endEdit();persist();render();}};
$('download').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify({asOf:$('asof').value,tasks},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='project-tasks.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),500);};render();
