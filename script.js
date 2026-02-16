/* ================================================= */
/* NỘI DUNG THƯ (BẠN SỬA Ở ĐÂY) */
/* ================================================= */

const letterText = `Gửi em bé của anh 

Chào năm mới 2026! Vậy là mình đã cùng nhau đi qua thêm một cái tết nữa rồi ha. Có một chút tiếc nuối rằng ngay tại thời điểm này anh k thể cùng em ngắm pháo hoa đêm giao thừa vì vậy hãy để anh dành tặng em một chút lãng mãn nhỏ nhoi này. Năm mới đến chúc em vẫn luôn xinh đẹp và mạnh khỏe, đặc biệt là có rất rất nhiều xiền và yêu anh thêm nhiều chút nhé. LOVE YOU SO MUCH ❤️

--- Khắn ĐepZaii ---`;

/* ================================================= */

const envelopeWrapper = document.getElementById('envelope-wrapper');
const envelope = document.getElementById('envelope');
const introText = document.getElementById('intro-text');
const whiteFlash = document.getElementById('white-flash');
const letterContainer = document.getElementById('letter-container');
const letterContent = document.getElementById('letter-content');
const canvas = document.getElementById('fireworks-canvas');
const ctx = canvas.getContext('2d');

/* --- 1. MỞ THƯ --- */
envelope.addEventListener('click', () => {
    envelope.classList.add('open');
    setTimeout(() => {
        envelopeWrapper.style.opacity = '0';
        setTimeout(() => {
            envelopeWrapper.style.visibility = 'hidden';
            startSequence(); 
        }, 1000);
    }, 800);
});

/* --- 2. CHUỖI SỰ KIỆN --- */
function startSequence() {
    introText.classList.add('charging');
    setTimeout(() => {
        introText.style.display = 'none';
        explodeTextParticles();
        whiteFlash.classList.add('flash-now');
        setTimeout(() => {
            whiteFlash.classList.remove('flash-now'); 
            startFireworks(); 
            showLetter();     
        }, 200); 
    }, 1900);
}

/* --- 3. HIỆN VÀ GÕ THƯ --- */
function showLetter() {
    letterContainer.style.display = 'block';
    void letterContainer.offsetWidth; 
    letterContainer.style.opacity = '1';

    setTimeout(() => {
        typeWriter(letterText, 0);
    }, 1500);
}

function typeWriter(text, i) {
    if (i < text.length) {
        let char = text.charAt(i);
        if (char === '\n') char = '<br>';
        
        let currentText = text.substring(0, i + 1).replace(/\n/g, '<br>');
        
        // Thêm con trỏ nhấp nháy vào sau chữ
        letterContent.innerHTML = currentText + '<span class="cursor"></span>';
        
        letterContainer.scrollTop = letterContainer.scrollHeight;
        
        i++;
        // Tốc độ nhanh (20ms - 40ms)
        setTimeout(() => typeWriter(text, i), Math.random() * 20 + 20); 
    } else {
        // Viết xong thì giữ nguyên chữ (có thể bỏ cursor hoặc giữ lại tùy ý)
        letterContent.innerHTML = text.replace(/\n/g, '<br>') + '<span class="cursor"></span>';
    }
}

/* --- 4. HỆ THỐNG HẠT & PHÁO HOA --- */
let particles = [];
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor(x, y, hue, isExplosion = false) {
        this.x = x; this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const velocity = isExplosion ? (Math.random() * 15 + 10) : (Math.random() * 6 + 2);
        this.vx = Math.cos(angle) * velocity; this.vy = Math.sin(angle) * velocity;
        this.hue = hue; this.alpha = 1; this.friction = 0.95; this.gravity = 0.05;
        this.decay = Math.random() * 0.015 + 0.005; this.isExplosion = isExplosion;
    }
    update() {
        this.vx *= this.friction; this.vy *= this.friction; this.vy += this.gravity;
        this.x += this.vx; this.y += this.vy; this.alpha -= this.decay;
    }
    draw() {
        ctx.save(); ctx.globalAlpha = this.alpha;
        if (this.isExplosion) {
            ctx.fillStyle = Math.random() > 0.5 ? '#FFD700' : '#FFFFFF';
            ctx.beginPath(); ctx.arc(this.x, this.y, 3, 0, Math.PI * 2); ctx.fill();
        } else {
            ctx.fillStyle = `hsl(${this.hue}, 100%, 60%)`;
            ctx.beginPath(); ctx.arc(this.x, this.y, 2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
    }
}

function explodeTextParticles() {
    const centerX = window.innerWidth / 2; const centerY = window.innerHeight / 2;
    for (let i = 0; i < 300; i++) particles.push(new Particle(centerX, centerY, 50, true));
}
function createFirework(x, y) {
    const hue = Math.random() * 360;
    for (let i = 0; i < 80; i++) particles.push(new Particle(x, y, hue, false));
}
function startFireworks() {
    function animate() {
        ctx.fillStyle = 'rgba(15, 15, 26, 0.2)'; ctx.fillRect(0, 0, canvas.width, canvas.height);
        if (Math.random() < 0.05) createFirework(Math.random() * canvas.width, Math.random() * (canvas.height * 0.6));
        particles.forEach((p, index) => { if (p.alpha > 0) { p.update(); p.draw(); } else { particles.splice(index, 1); } });
        requestAnimationFrame(animate);
    }
    animate();
}