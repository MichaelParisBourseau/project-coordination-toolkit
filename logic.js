(function (root) {
  'use strict';
  const statuses=['Not started','In progress','Blocked','Complete'];
  const priorities=['Low','Normal','High'];
  const sample = [
    {id:'T-001',project:'Workplace pilot',task:'Confirm site access requirements',owner:'Project coordinator',due:'2027-01-06',priority:'High',status:'In progress',note:'Waiting for access checklist'},
    {id:'T-002',project:'Workplace pilot',task:'Circulate meeting notes',owner:'Project coordinator',due:'2027-01-04',priority:'Normal',status:'Complete',note:'Distributed to attendees'},
    {id:'T-003',project:'Space review',task:'Obtain utilization data',owner:'Data liaison',due:'2027-01-05',priority:'High',status:'Blocked',note:'Escalate missing source file to project manager'},
    {id:'T-004',project:'Space review',task:'Update milestone register',owner:'Project coordinator',due:'2027-01-08',priority:'Normal',status:'Not started',note:'Pending schedule confirmation'}
  ];
  function dateOK(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false; const d=new Date(s+'T00:00:00Z');return !isNaN(d)&&d.toISOString().slice(0,10)===s;}
  function valid(t){return t&&['id','project','task','owner','note'].every(k=>typeof t[k]==='string')&&['id','project','task','owner'].every(k=>t[k].trim())&&dateOK(t.due)&&statuses.includes(t.status)&&priorities.includes(t.priority);}
  function overdue(t,asOf){return t.status!=='Complete'&&dateOK(asOf)&&dateOK(t.due)&&t.due<asOf;}
  function kpis(tasks,asOf){return {total:tasks.length,open:tasks.filter(t=>t.status!=='Complete').length,blocked:tasks.filter(t=>t.status==='Blocked').length,overdue:tasks.filter(t=>overdue(t,asOf)).length}}
  function filtered(tasks,q,status){let query=q.trim().toLowerCase();return tasks.filter(t=>(status==='All'||t.status===status)&&Object.values(t).some(v=>String(v).toLowerCase().includes(query))).sort((a,b)=>a.due.localeCompare(b.due)||a.id.localeCompare(b.id));}
  const api={statuses,priorities,sample,dateOK,valid,overdue,kpis,filtered};if(typeof module!=='undefined')module.exports=api;root.Tracker=api;
})(typeof window!=='undefined'?window:globalThis);
