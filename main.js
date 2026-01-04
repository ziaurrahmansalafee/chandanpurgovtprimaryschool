// ===== Toggle Menu =====
function toggleMenu(){
    const navMenu = document.getElementById('navMenu');
    if(navMenu.style.display === 'flex'){
        navMenu.style.display = 'none';
    } else {
        navMenu.style.display = 'flex';
        navMenu.style.flexDirection = 'column';
    }
}

// ===== Hero Slider =====
let slides = document.querySelectorAll('.hero-slider .slide');
let current = 0;

function showSlide(index){
    slides.forEach((slide,i)=>{
        slide.classList.remove('active');
    });
    slides[index].classList.add('active');
}

function nextSlide(){
    current = (current + 1) % slides.length;
    showSlide(current);
}

setInterval(nextSlide, 4000); // 4 sec