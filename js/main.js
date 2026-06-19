// Theme Toggle
const toggle = document.getElementById('theme-toggle');
toggle.addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
  toggle.innerHTML = document.documentElement.classList.contains('dark') 
    ? '<i class="fas fa-sun"></i>' 
    : '<i class="fas fa-moon"></i>';
});

// Sample Data
let projects = [
  { title: "E-commerce Website", desc: "Full stack অনলাইন শপিং প্ল্যাটফর্ম", image: "https://picsum.photos/id/20/400/300" },
  { title: "School Management", desc: "স্কুল ম্যানেজমেন্ট সিস্টেম", image: "https://picsum.photos/id/201/400/300" },
  { title: "Personal Portfolio", desc: "আধুনিক পোর্টফোলিও ওয়েবসাইট", image: "https://picsum.photos/id/1015/400/300" }
];

let blogs = [
  { title: "ওয়েব ডেভেলপমেন্ট ২০২৬", content: "এই বছর কোন টেকনোলজি সবচেয়ে বেশি চাহিদায় থাকবে..." },
  { title: "Tailwind CSS Best Practices", content: "দ্রুত এবং সুন্দর ডিজাইন করার সেরা উপায়..." }
];

function loadProjects() {
  const grid = document.getElementById('projects-grid');
  grid.innerHTML = projects.map(p => `
    <div class="project-card bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow">
      <img src="${p.image}" class="w-full h-52 object-cover">
      <div class="p-6">
        <h3 class="font-semibold text-xl mb-2">${p.title}</h3>
        <p class="text-gray-600 dark:text-gray-400">${p.desc}</p>
      </div>
    </div>
  `).join('');
}

function loadBlogs() {
  const grid = document.getElementById('blogs-grid');
  grid.innerHTML = blogs.map(b => `
    <div class="blog-card bg-white dark:bg-gray-800 rounded-2xl p-6 shadow">
      <h3 class="font-semibold text-xl mb-3">${b.title}</h3>
      <p class="text-gray-600 dark:text-gray-400">${b.content}</p>
    </div>
  `).join('');
}

document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert("✅ মেসেজ সফলভাবে পাঠানো হয়েছে!");
  e.target.reset();
});

loadProjects();
loadBlogs();