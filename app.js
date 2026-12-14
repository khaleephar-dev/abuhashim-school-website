const keys=['students','staff','attendance','fees','exams','admissions','announcements'];
const get=k=>JSON.parse(localStorage.getItem('aih_'+k)||'[]'),set=(k,v)=>localStorage.setItem('aih_'+k,JSON.stringify(v));
const el=id=>document.getElementById(id),money=n=>'₦'+Number(n||0).toLocaleString('en-NG');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(s){el('toast').textContent=s;el('toast').classList.add('show');setTimeout(()=>el('toast').classList.remove('show'),2200)}
function page(name){document.querySelectorAll('.page').forEach(x=>x.classList.toggle('show',x.id===name));document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('active',x.dataset.page===name));el('heading').textContent=document.querySelector(`[data-page="${name}"]`).textContent.trim();el('sidebar').classList.remove('open')}
document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>page(b.dataset.page));
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>page(b.dataset.go));
el('menu').onclick=()=>el('sidebar').classList.toggle('open');
function table(key,id,fields){const a=get(key);el(id).innerHTML=a.map((r,i)=>'<tr>'+fields.map(f=>'<td>'+esc(f(r))+'</td>').join('')+`<td><button data-del="${key}" data-i="${i}">Delete</button></td></tr>`).join('');document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{let x=get(b.dataset.del);x.splice(+b.dataset.i,1);set(b.dataset.del,x);render();toast('Record deleted')})}
function form(id,key,convert=x=>x){el(id).onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target));let a=get(key);a.push(convert(d));set(key,a);e.target.reset();render();toast('Saved successfully')}}
form('studentForm','students');form('staffForm','staff');form('attendanceForm','attendance');form('feeForm','fees',d=>({...d,amount:+d.amount}));form('examForm','exams');form('admissionForm','admissions');form('announcementForm','announcements',d=>({...d,date:new Date().toLocaleDateString()}));
function render(){let s=get('students'),t=get('staff'),a=get('attendance'),f=get('fees'),sum=f.reduce((n,x)=>n+(+x.amount||0),0);
el('studentCount').textContent=s.length;el('staffCount').textContent=t.length;el('attendanceCount').textContent=a.length;el('feeTotal').textContent=money(sum);el('feeSum').textContent='Total: '+money(sum);
table('students','studentsTable',r=>[r.admission,r.name,r.className,r.phone||'—']);table('staff','staffTable',r=>[r.staffId||'—',r.name,r.role,r.phone||'—']);table('attendance','attendanceTable',r=>[r.date,r.studentName,r.className,r.status]);table('fees','feesTable',r=>[r.date,r.studentName,r.className,r.purpose,money(r.amount)]);table('exams','examsTable',r=>[r.studentName,r.className,r.subject,r.term,r.score+'/100']);table('admissions','admissionsTable',r=>[r.name,r.guardian,r.phone,r.className]);
el('announcementList').innerHTML=get('announcements').slice().reverse().map(r=>`<article class="announcement"><b>${esc(r.title)}</b><p>${esc(r.message)}</p><small>${esc(r.date||'')}</small></article>`).join('')||'<div class="panel">No announcements yet.</div>'}
el('studentSearch').oninput=e=>document.querySelectorAll('#studentsTable tr').forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(e.target.value.toLowerCase()));
el('clearData').onclick=()=>{if(confirm('Delete all demo records in this browser?')){keys.forEach(k=>localStorage.removeItem('aih_'+k));render();toast('Demo data cleared')}};
el('settingsForm').onsubmit=e=>{e.preventDefault();localStorage.setItem('aih_settings',JSON.stringify(Object.fromEntries(new FormData(e.target))));toast('Settings saved in this browser')};
el('year').textContent=new Date().getFullYear();render();