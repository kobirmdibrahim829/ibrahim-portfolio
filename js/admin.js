let projects = JSON.parse(localStorage.getItem('projects')) || [];
let blogs = JSON.parse(localStorage.getItem('blogs')) || [];

function saveData() {
  localStorage.setItem('projects', JSON.stringify(projects));
  localStorage.setItem('blogs', JSON.stringify(blogs));
}

function loadAdminProjects() {
  const container = document.getElementById('projects-list');
  container.innerHTML = '';
  projects.forEach((p, index) => {
    container.innerHTML += `
      <div class="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
        <h3 class="font-semibold">${p.title}</h3>
        <p class="text-sm text-gray-500 mt-2">${p.desc}</p>
        <button onclick="deleteProject(${index})" class="mt-4 text-red-600 text-sm">ডিলিট করুন</button>
      </div>
    `;
  });
}

function loadAdminBlogs() {
  const container = document.getElementById('blogs-list');
  container.innerHTML = '';
  blogs.forEach((b, index) => {
    container.innerHTML += `
      <div class="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
        <h3 class="font-semibold">${b.title}</h3>
        <p class="text-sm text-gray-500 mt-2 line-clamp-3">${b.content}</p>
        <button onclick="deleteBlog(${index})" class="mt-4 text-red-600 text-sm">ডিলিট করুন</button>
      </div>
    `;
  });
}

// Delete functions
function deleteProject(index) {
  projects.splice(index, 1);
  saveData();
  loadAdminProjects();
}

function deleteBlog(index) {
  blogs.splice(index, 1);
  saveData();
  loadAdminBlogs();
}

// Forms
document.getElementById('project-form').addEventListener('submit', (e) => {
  e.preventDefault();
  projects.push({
    title: document.getElementById('p-title').value,
    desc: document.getElementById('p-desc').value,
    image: document.getElementById('p-image').value || 'https://picsum.photos/400/300'
  });
  saveData();
  loadAdminProjects();
  e.target.reset();
  alert('প্রজেক্ট যোগ হয়েছে!');
});

document.getElementById('blog-form').addEventListener('submit', (e) => {
  e.preventDefault();
  blogs.push({
    title: document.getElementById('b-title').value,
    content: document.getElementById('b-content').value
  });
  saveData();
  loadAdminBlogs();
  e.target.reset();
  alert('ব্লগ যোগ হয়েছে!');
});

function showTab(tab) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
  document.getElementById(tab + '-tab').classList.remove('hidden');
  
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
}

// Initial Load
loadAdminProjects();
loadAdminBlogs();