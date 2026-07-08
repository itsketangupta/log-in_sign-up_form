const svg = document.getElementById('s');
const eyes = [...document.querySelectorAll('.e')];
eyes.forEach(e => e.setAttribute('transform', `translate(${e.dataset.x},${e.dataset.y})`));

function move(mx, my) {
    const r = svg.getBoundingClientRect();
    const sx = (mx - r.left) * (610 / r.width);
    const sy = (my - r.top) * (800 / r.height);
    eyes.forEach(e => {
        const ex = +e.dataset.x, ey = +e.dataset.y;
        const dx = sx - ex, dy = sy - ey;
        const t = Math.min(Math.hypot(dx, dy), 9) / (Math.hypot(dx, dy) || 1);
        e.querySelector('.p').setAttribute('cx', dx * t);
        e.querySelector('.p').setAttribute('cy', dy * t);
        e.querySelector('.g').setAttribute('cx', dx * t - 3);
        e.querySelector('.g').setAttribute('cy', dy * t - 3);
    });
}

document.addEventListener('mousemove', e => move(e.clientX, e.clientY));
document.addEventListener('touchmove', e => move(e.touches[0].clientX, e.touches[0].clientY), { passive: true });

const button = document.getElementById('sign_up');
const box = document.getElementById('s');

button.addEventListener('click', function () {

    if (box.style.right === '0px') {
        box.style.right = 'auto';
        box.style.left = '0';
    } else {
        box.style.left = 'auto';
        box.style.right = '0';
    }
});

const loginBtn = document.getElementById('log_in');

loginBtn.addEventListener('click', function () {

    if (box.style.left === '0px') {
        box.style.left = 'auto';
        box.style.right = '0';
    } else {
        box.style.right = 'auto';
        box.style.left = '0';
    }

});

function flashClass(shake, cartoon) {
    const element = document.querySelector(cartoon); 
    
    if (element) {
        element.classList.add(shake); 

        setTimeout(() => {
            element.classList.remove(shake); 
        }, 400);
    }
}