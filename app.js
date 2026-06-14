const API_BASE = (window.location.origin) ;

async function fetchJSON(url, opts){
  const res = await fetch(url, opts);
  return res.json();
}

// theme toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', ()=>{
  document.documentElement.classList.toggle('dark');
  themeToggle.textContent = document.documentElement.classList.contains('dark') ? 'Light' : 'Dark';
});

// Smooth scroll for nav links
document.querySelectorAll('a.nav-link').forEach(a=>{
  a.addEventListener('click', e=>{
    e.preventDefault();
    document.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth'});
  })
});

// Load projects
async function loadProjects(){
  const data = await fetchJSON(API_BASE + '/api/projects');
  const grid = document.getElementById('projectsGrid');
  grid.innerHTML = '';
  data.forEach(p=>{
    const col = document.createElement('div'); col.className='col-md-6 col-lg-4';
    col.innerHTML = `
      <div class="card card-hover h-100">
        ${p.imageUrl?`<img src="${p.imageUrl}" class="card-img-top" alt="${p.title}">`:''}
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${p.title}</h5>
          <p class="card-text">${p.description || ''}</p>
          <p class="mt-auto small">${(p.tech||[]).join(', ')}</p>
          <div class="mt-2">
            ${p.githubUrl?`<a href="${p.githubUrl}" target="_blank" class="btn btn-sm btn-outline-dark me-2">GitHub</a>`:''}
            ${p.demoUrl?`<a href="${p.demoUrl}" target="_blank" class="btn btn-sm btn-primary">Demo</a>`:''}
          </div>
        </div>
      </div>`;
    grid.appendChild(col);
  })
}

// Load certifications
async function loadCerts(){
  const data = await fetchJSON(API_BASE + '/api/certifications');
  const list = document.getElementById('certsList');
  list.innerHTML='';
  data.forEach(c=>{
    const col = document.createElement('div'); col.className='col-md-6 col-lg-4';
    col.innerHTML = `
      <div class="card p-3">
        <h5>${c.title}</h5>
        <p class="small">${c.issuer} • ${new Date(c.issueDate||c.createdAt).toLocaleDateString()}</p>
        ${c.credentialUrl?`<a href="${c.credentialUrl}" target="_blank">View Credential</a>`:''}
      </div>`;
    list.appendChild(col);
  })
}

// Contact form submit
document.getElementById('contactForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const form = e.target;
  const data = { name: form.name.value, email: form.email.value, message: form.message.value };
  const res = await fetch(API_BASE + '/api/messages', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) });
  const json = await res.json();
  alert(json.msg || 'Sent');
  form.reset();
});

// initial load
loadProjects();
loadCerts();
