// 1. Audio and Entrance
const gate = document.getElementById('entrance-gate');
const initBtn = document.getElementById('init-btn');
const music = document.getElementById('bg-music');

initBtn.addEventListener('click', () => {
    music.volume = 0.3;
    music.play();
    gate.classList.add('gate-hidden');
});

// 2. 3D Parallax
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.glass, .winner-box, .stat-card');
    const x = (window.innerWidth / 2 - e.pageX) / 45;
    const y = (window.innerHeight / 2 - e.pageY) / 45;
    cards.forEach(card => {
        card.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
    });
});

// 3. Modal Logic
function openRules() { document.getElementById('rulesModal').style.display = 'block'; }
function closeRules() { document.getElementById('rulesModal').style.display = 'none'; }

// 4. Registration Handler
document.getElementById('regForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('p_firstName').value + " " + document.getElementById('p_lastName').value;
    const konami = document.getElementById('p_konamiID').value;
    const phone = document.getElementById('p_phone').value;
    const regID = "SHR-" + Math.floor(10000 + Math.random() * 90000);

    const adminNum = "212684824056"; 
    const message = `*SHAHERAZZAD 2026 REGISTRATION*%0A*ID:* ${regID}%0A*NAME:* ${name}%0A*KONAMI:* ${konami}%0A*PHONE:* ${phone}%0AREADY FOR BATTLE.`;

    window.open(`https://api.whatsapp.com/send?phone=${adminNum}&text=${message}`, '_blank');

    // Show Thank You State
    document.getElementById('regForm').style.display = 'none';
    document.getElementById('thank-you-content').style.display = 'block';
});