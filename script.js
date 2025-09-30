const slides = document.querySelectorAll('.slide');
let current = 0;

const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');

function showSlide(index) {
  slides.forEach((s, i) => {
    s.classList.remove('active');
    if (i === index) s.classList.add('active');
  });
}

nextBtn.addEventListener('click', () => {
  current = (current + 1) % slides.length;
  showSlide(current);
});

prevBtn.addEventListener('click', () => {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
});

// Auto slide tiap 7 detik
setInterval(() => {
  current = (current + 1) % slides.length;
  showSlide(current);
}, 7000);

// Autoplay musik (mobile butuh interaksi user dulu)
document.body.addEventListener('click', () => {
  const music = document.getElementById('bg-music');
  music.play();
});

// 🎔 Efek hearts jatuh
const canvas = document.getElementById('hearts');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let hearts = [];
function Heart(x, y, size, speed) {
  this.x = x;
  this.y = y;
  this.size = size;
  this.speed = speed;
}
function drawHeart(h) {
  ctx.beginPath();
  ctx.moveTo(h.x, h.y);
  ctx.bezierCurveTo(h.x - h.size/2, h.y - h.size/2, h.x - h.size, h.y + h.size/3, h.x, h.y + h.size);
  ctx.bezierCurveTo(h.x + h.size, h.y + h.size/3, h.x + h.size/2, h.y - h.size/2, h.x, h.y);
  ctx.fillStyle = "rgba(255,0,100,0.6)";
  ctx.fill();
}
function updateHearts() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  if (Math.random() < 0.05) {
    hearts.push(new Heart(Math.random()*canvas.width, -10, 10+Math.random()*15, 1+Math.random()*2));
  }
  hearts.forEach((h,i) => {
    h.y += h.speed;
    drawHeart(h);
    if (h.y > canvas.height + 20) hearts.splice(i,1);
  });
  requestAnimationFrame(updateHearts);
}
updateHearts();

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
