document.addEventListener('DOMContentLoaded', () => {
    const card = document.getElementById('birthdayCard');
    const container = document.getElementById('particles-container');

    // 1. Particle System (Confetti/Petals)
    const createParticle = () => {
        const particle = document.createElement('div');
        const size = Math.random() * 10 + 5 + 'px';
        const colors = ['#d4af37', '#ff69b4', '#ffffff', '#ffd700'];
        
        particle.style.position = 'absolute';
        particle.style.width = size;
        particle.style.height = size;
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = '-20px';
        particle.style.opacity = Math.random();
        particle.style.filter = 'blur(1px)';
        particle.style.zIndex = '0';
        
        container.appendChild(particle);

        const animation = particle.animate([
            { transform: `translateY(0) rotate(0deg)`, opacity: particle.style.opacity },
            { transform: `translateY(110vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 3000,
            easing: 'linear'
        });

        animation.onfinish = () => particle.remove();
    };

    // Burst of particles at start
    for(let i = 0; i < 50; i++) {
        setTimeout(createParticle, Math.random() * 2000);
    }
    
    // Continuous particles
    setInterval(createParticle, 200);

    // 2. 3D Tilt Effect
    document.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    });

    // Reset tilt on mouse leave
    document.addEventListener('mouseleave', () => {
        card.style.transform = `rotateY(0deg) rotateX(0deg)`;
    });

    // 3. Click interaction - more particles
    card.addEventListener('click', (e) => {
        for(let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '8px';
            particle.style.height = '8px';
            particle.style.background = '#d4af37';
            particle.style.borderRadius = '50%';
            particle.style.left = e.clientX + 'px';
            particle.style.top = e.clientY + 'px';
            particle.style.zIndex = '100';
            
            document.body.appendChild(particle);

            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 100 + 50;
            const destX = Math.cos(angle) * velocity;
            const destY = Math.sin(angle) * velocity;

            const anim = particle.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${destX}px, ${destY}px) scale(0)`, opacity: 0 }
            ], {
                duration: 800,
                easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)'
            });

            anim.onfinish = () => particle.remove();
        }
    });
});
