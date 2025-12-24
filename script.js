// Music play button
const music = document.getElementById('bgMusic');
const btn = document.getElementById('playMusic');
btn.addEventListener('click', ()=>{
  music.play();
  btn.style.display='none';
});

// Slide system with smooth fade
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

// Slide durations in milliseconds
const slideTimings = [6000, 14000, 9000, 12000];

function showSlide(index){
  slides.forEach((slide,i)=>{
    if(i === index){
      slide.classList.add('active');
      slide.style.opacity = 1;
    } else {
      slide.classList.remove('active');
      slide.style.opacity = 0;
    }
  });
}

function nextSlide(){
  currentSlide++;
  if(currentSlide >= slides.length) return;
  showSlide(currentSlide);
  if(currentSlide < slides.length-1) setTimeout(nextSlide, slideTimings[currentSlide]);
}

// Start slideshow
showSlide(0);
setTimeout(nextSlide, slideTimings[0]);
