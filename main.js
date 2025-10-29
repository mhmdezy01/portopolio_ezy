
// DARK MODE TOGGLE + SAVE MODE
if (
  localStorage.theme === 'dark' ||
  (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
) {
  document.documentElement.classList.add('dark');
} else {
  document.documentElement.classList.remove('dark');
}
// Tambahkan tombol toggle mode
const nav = document.querySelector('nav');
const toggleBtn = document.createElement('button');
toggleBtn.innerHTML = '🌓';
toggleBtn.className = 'text-2xl ml-4 hover:scale-110 transition';
nav.querySelector('.flex').appendChild(toggleBtn);

// Fungsi ubah mode
toggleBtn.addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
  localStorage.theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
});

// SMOOTH SCROLL UNTUK NAVIGASI
// (Scroll halus sudah aktif lewat CSS, tapi kode ini pastikan offset-nya pas dengan navbar)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offsetTop = target.offsetTop - 70; // supaya tidak ketutup navbar
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// NAVBAR SHADOW SAAT SCROLL
// ===============================
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('nav');
  if (window.scrollY > 50) {
    navbar.classList.add('shadow-lg', 'bg-white/90', 'dark:bg-gray-800/90');
  } else {
    navbar.classList.remove('shadow-lg', 'bg-white/90', 'dark:bg-gray-800/90');
  }
});
