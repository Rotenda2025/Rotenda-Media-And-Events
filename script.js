// Navbar mobile toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', ()=> navLinks.classList.toggle('active'));

// Fade in sections
const faders = document.querySelectorAll('.fade-in');
const appearOptions = {threshold:0.2, rootMargin:"0px 0px -50px 0px"};
const appearOnScroll = new IntersectionObserver((entries, observer)=>{
    entries.forEach(entry=>{
        if(!entry.isIntersecting) return;
        entry.target.style.opacity=1;
        entry.target.style.transform="translateY(0)";
        observer.unobserve(entry.target);
    });
}, appearOptions);
faders.forEach(fader=>appearOnScroll.observe(fader));

// Back to top
const topBtn = document.getElementById('topBtn');
window.onscroll = ()=> topBtn.style.display = (document.body.scrollTop>200 || document.documentElement.scrollTop>200) ? "block":"none";
topBtn.addEventListener('click', ()=> document.body.scrollTop=0, document.documentElement.scrollTop=0);

// Floating contact modal
const floatingBtn = document.getElementById('floatingContact');
const contactModal = document.getElementById('contactModal');
const closeModal = document.querySelector('.modal .close');
floatingBtn.onclick = ()=> contactModal.style.display='flex';
closeModal.onclick = ()=> contactModal.style.display='none';
window.onclick = e=> {if(e.target===contactModal) contactModal.style.display='none';};

// Portfolio filter
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
filterBtns.forEach(btn=>{
    btn.addEventListener('click', ()=>{
        filterBtns.forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        galleryItems.forEach(item=> item.style.display = (filter==='all'||item.dataset.category===filter)?'block':'none');
    });
});

// Lightbox
const portfolioImages = document.querySelectorAll('.portfolio-img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeBtn = document.querySelector('.lightbox-close');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
let currentIndex=0;

portfolioImages.forEach((img,index)=>{
    img.addEventListener('click', ()=>{
        lightbox.style.display='flex';
        lightboxImg.src=img.src;
        lightboxCaption.textContent=img.dataset.caption;
        currentIndex=index;
    });
});
closeBtn.addEventListener('click', ()=>lightbox.style.display='none');
prevBtn.addEventListener('click', ()=>{
    currentIndex=(currentIndex-1+portfolioImages.length)%portfolioImages.length;
    lightboxImg.src=portfolioImages[currentIndex].src;
    lightboxCaption.textContent=portfolioImages[currentIndex].dataset.caption;
});
nextBtn.addEventListener('click', ()=>{
    currentIndex=(currentIndex+1)%portfolioImages.length;
    lightboxImg.src=portfolioImages[currentIndex].src;
    lightboxCaption.textContent=portfolioImages[currentIndex].dataset.caption;
});
lightbox.addEventListener('click', e=> {if(e.target===lightbox) lightbox.style.display='none';});
