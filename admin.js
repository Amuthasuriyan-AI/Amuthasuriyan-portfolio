const API = window.location.origin;

const loginForm = document.getElementById('loginForm');
const loginBox = document.getElementById('loginBox');
const dashboard = document.getElementById('dashboard');

function authHeaders(){
  const token = localStorage.getItem('token');
  return { 'Content-Type':'application/json', 'Authorization': token ? `Bearer ${token}` : '' };
}

loginForm.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const fd = new FormData(loginForm);
  const body = { email: fd.get('email'), password: fd.get('password') };
  const res = await fetch(API + '/api/auth/login', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)});
  const json = await res.json();
  if (json.token){ localStorage.setItem('token', json.token); showDashboard(); }
  else alert(json.msg || 'Login failed');
});

document.getElementById('logoutBtn').addEventListener('click', ()=>{ localStorage.removeItem('token'); hideDashboard(); });

function hideDashboard(){ dashboard.style.display='none'; loginBox.style.display='block'; }
function showDashboard(){ dashboard.style.display='block'; loginBox.style.display='none'; loadAdmin(); }

async function loadAdmin(){
  // projects
  const pRes = await fetch(API + '/api/projects', { headers: authHeaders() });
  const projects = await pRes.json();
  const projectAdmin = document.getElementById('projectAdmin');
  projectAdmin.innerHTML = `<button id="addProj" class="btn btn-sm btn-success mb-2">Add Project</button>`;
  projects.forEach(p=>{
    const div = document.createElement('div'); div.className='card p-2 mb-2';
    div.innerHTML = `<strong>${p.title}</strong> <div class="mt-1">${p.tech||[]}</div>
      <div class="mt-2">
        <button class="btn btn-sm btn-primary edit" data-id="${p._id}">Edit</button>
        <button class="btn btn-sm btn-danger del" data-id="${p._id}">Delete</button>
      </div>`;
    projectAdmin.appendChild(div);
  });
  document.getElementById('addProj').addEventListener('click', addProjectFlow);
  projectAdmin.querySelectorAll('.del').forEach(b=>b.addEventListener('click', async (e)=>{
    const id = e.target.dataset.id; if(!confirm('Delete?')) return; await fetch(API + '/api/projects/'+id, { method:'DELETE', headers: authHeaders()}); loadAdmin();
  }));

  // certifications
  const cRes = await fetch(API + '/api/certifications', { headers: authHeaders() });
  const certs = await cRes.json();
  const certAdmin = document.getElementById('certAdmin'); certAdmin.innerHTML='';
  certs.forEach(c=>{ const d=document.createElement('div'); d.className='card p-2 mb-2'; d.innerHTML=`<strong>${c.title}</strong> <div><button class="btn btn-sm btn-danger delcert" data-id="${c._id}">Delete</button></div>`; certAdmin.appendChild(d); });
  certAdmin.querySelectorAll('.delcert').forEach(b=>b.addEventListener('click', async (e)=>{ const id=e.target.dataset.id; if(!confirm('Delete?')) return; await fetch(API + '/api/certifications/'+id, { method:'DELETE', headers: authHeaders() }); loadAdmin(); }));

  // messages
  const mRes = await fetch(API + '/api/messages', { headers: authHeaders() });
  const msgs = await mRes.json();
  const msgAdmin = document.getElementById('msgAdmin'); msgAdmin.innerHTML='';
  msgs.forEach(m=>{ const d=document.createElement('div'); d.className='card p-2 mb-2'; d.innerHTML=`<strong>${m.name}</strong> <div class="small">${m.email}</div><p>${m.message}</p><button class="btn btn-sm btn-danger delmsg" data-id="${m._id}">Delete</button>`; msgAdmin.appendChild(d); });
  msgAdmin.querySelectorAll('.delmsg').forEach(b=>b.addEventListener('click', async (e)=>{ const id=e.target.dataset.id; if(!confirm('Delete?')) return; await fetch(API + '/api/messages/'+id, { method:'DELETE', headers: authHeaders() }); loadAdmin(); }));
}

async function addProjectFlow(){
  const title = prompt('Project title'); if(!title) return;
  const body = { title, description: prompt('Description')||'', tech: (prompt('Tech comma separated')||'').split(',').map(s=>s.trim()), imageUrl: prompt('Image URL')||'', githubUrl: prompt('GitHub URL')||'', demoUrl: prompt('Demo URL')||'' };
  await fetch(API + '/api/projects', { method:'POST', headers: authHeaders(), body: JSON.stringify(body) }); loadAdmin();
}

// auto show if token exists
if (localStorage.getItem('token')) showDashboard();
