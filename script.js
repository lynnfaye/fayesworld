const meowSound = new Audio('meow.mp3'); 

// 1. CLICK HEARTS + MEOW
document.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') {
        meowSound.currentTime = 0; 
        meowSound.play();
    }

    const heart = document.createElement('div');
    heart.innerHTML = '❤';
    heart.style.position = 'absolute';
    heart.style.left = e.pageX + 'px';
    heart.style.top = e.pageY + 'px';
    heart.style.color = '#f9d8e6';
    heart.style.fontSize = '22px';
    heart.style.pointerEvents = 'none';
    document.body.appendChild(heart);

    heart.animate([
        { transform: 'translateY(0) scale(1)', opacity: 1 },
        { transform: 'translateY(-70px) scale(1.4)', opacity: 0 }
    ], { duration: 900 });

    setTimeout(() => heart.remove(), 900);
});

// 2. FALLING PETALS
function createPetal() {
    const petal = document.createElement('div');
    petal.innerHTML = ['🌸', '๑', '✧', '✦'][Math.floor(Math.random() * 4)];
    petal.style.position = 'fixed';
    petal.style.left = Math.random() * window.innerWidth + 'px';
    petal.style.top = '-20px';
    petal.style.color = '#f2c6d8';
    petal.style.zIndex = '-1'; 
    document.body.appendChild(petal);
    const duration = Math.random() * 4000 + 6000;
    petal.animate([
        { transform: 'translateY(0) rotate(0deg)' },
        { transform: `translate(${Math.random() * 100 - 50}px, ${window.innerHeight + 50}px) rotate(720deg)` }
    ], { duration: duration });
    setTimeout(() => petal.remove(), duration);
}
setInterval(createPetal, 600);

// 3. KITTY CHASER
const kitty = document.createElement('div');
kitty.id = 'cursor-kitty';
kitty.innerHTML = '🐈'; 
document.body.appendChild(kitty);

let mouseX = 0, mouseY = 0, kittyX = 0, kittyY = 0;
document.addEventListener('mousemove', (e) => { mouseX = e.clientX; mouseY = e.clientY; });

function animateKitty() {
    kittyX += (mouseX - kittyX) * 0.05;
    kittyY += (mouseY - kittyY) * 0.05;
    kitty.style.transform = mouseX > kittyX ? 'scaleX(-1)' : 'scaleX(1)';
    kitty.style.left = kittyX + 25 + 'px'; 
    kitty.style.top = kittyY + 25 + 'px';
    requestAnimationFrame(animateKitty);
}
animateKitty();

// 4. IPOD SWITCHER
const images = ['playergif.gif', 'faye.jpg']; 
let currentIdx = 0;

function updateScreen() {
    currentIdx = (currentIdx + 1) % images.length;
    document.getElementById('screen-img').src = images[currentIdx];
    meowSound.currentTime = 0;
    meowSound.play();
}

document.getElementById('next-btn').addEventListener('click', updateScreen);
document.getElementById('prev-btn').addEventListener('click', updateScreen);

// 5. SURPRISE BURST (CONFETTI!)
document.getElementById('surprise-btn').addEventListener('click', () => {
    meowSound.currentTime = 0;
    meowSound.play();
    const symbols = ['🩷', '☁️', '🍪', '🎀', '🍥', '🍰'];
    for (let i = 0; i < 25; i++) {
        const part = document.createElement('div');
        part.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
        part.style.position = 'fixed';
        part.style.left = '50%';
        part.style.top = '55%';
        part.style.fontSize = '30px';
        document.body.appendChild(part);
        part.animate([
            { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
            { transform: `translate(${(Math.random() - 0.5) * 800}px, ${(Math.random() - 0.5) * 800}px) scale(1.5) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], { duration: 1500, easing: 'ease-out' });
        setTimeout(() => part.remove(), 1500);
    }
});