// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      // Close mobile menu
      document.getElementById('mobileMenu').classList.remove('open');
    }
  });
});
// Navbar scroll effect
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
});
// Mobile menu toggle
document.getElementById('mobileToggle').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});
// Close mobile menu on link click
document.querySelectorAll('.mobile-menu a').forEach(a => {
  a.addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.remove('open');
  });
});
// Intersection Observer for fade-up animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '-50px' });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
// LEADERSHIP DATA
const leaders = [
  {
    name: "Sarah Johnson",
    role: "Chief Executive Officer",
    bio: "Sarah brings over 20 years of experience in international development and strategic management. She has led numerous large-scale projects across East Africa, focusing on sustainable growth and organizational capacity building. Her visionary leadership drives Smect's mission to empower institutions.",
    img: "assets/tab.png" // Placeholder
  },
  {
    name: "David Ochieng",
    role: "Head of Operations",
    bio: "David is an operations expert with a deep understanding of the regional landscape. He ensures the seamless execution of our consultancy services, optimizing processes for maximum efficiency and impact. His background in logistics and project management is invaluable to our team.",
    img: "assets/tab.png" // Placeholder
  },
  {
    name: "Dr. Amina Patel",
    role: "Senior Consultant",
    bio: "Dr. Patel specializes in social research and policy advocacy. With a PhD in Development Studies, she leads our research initiatives, providing evidence-based insights that inform policy and program design. She is a published author and a respected voice in the development sector.",
    img: "assets/tab.png" // Placeholder
  }
];

const leadersGrid = document.getElementById('leadersGrid');
leaders.forEach((leader, index) => {
  const card = document.createElement('div');
  card.className = 'leader-card fade-up';
  card.style.transitionDelay = (index * 0.1) + 's';
  card.innerHTML = `
        <div class="leader-img-wrapper">
          <img src="${leader.img}" alt="${leader.name}" class="leader-img">
          <div class="leader-overlay">
            <span class="btn-primary" style="padding: 0.5rem 1rem; font-size: 0.8rem;">View Profile</span>
          </div>
        </div>
        <div class="leader-info">
          <h3 class="leader-name">${leader.name}</h3>
          <p class="leader-role">${leader.role}</p>
        </div>
      `;

  card.addEventListener('click', () => openModal(leader));
  leadersGrid.appendChild(card);
  observer.observe(card);
});

// MODAL LOGIC
const modal = document.getElementById('leaderModal');
const modalClose = document.querySelector('.modal-close');
const modalImg = document.getElementById('modalImg');
const modalName = document.getElementById('modalName');
const modalRole = document.getElementById('modalRole');
const modalBio = document.getElementById('modalBio');

function openModal(leader) {
  modalImg.src = leader.img;
  modalName.textContent = leader.name;
  modalRole.textContent = leader.role;
  modalBio.textContent = leader.bio;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

// Contact form
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const btn = this.querySelector('.submit-btn');
  btn.textContent = 'Submitted!';
  setTimeout(() => { btn.textContent = 'Submit Inquiry →'; }, 3000);
});
