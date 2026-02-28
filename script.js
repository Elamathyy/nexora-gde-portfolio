document.addEventListener('DOMContentLoaded', () => {
    // 1. Update Current Year in Footer
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // 2. Intersection Observer for fade-in animations
    const faders = document.querySelectorAll('.fade-in');
    
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // 3. Form submission handling (prevent default and show alert)
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real app, you would send this to a backend
            const submitBtn = contactForm.querySelector('.submit-btn span');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Sending...';
            contactForm.querySelector('.submit-btn').disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                submitBtn.textContent = 'Message Sent!';
                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.textContent = originalText;
                    contactForm.querySelector('.submit-btn').disabled = false;
                }, 3000);
            }, 1000);
        });
    }

    // 4. Particle Background Animation
    initParticles();
});

function initParticles() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    let particlesArray;
    let width = window.innerWidth;
    let height = window.innerHeight;
    
    canvas.width = width;
    canvas.height = height;
    
    // Handle resizing
    window.addEventListener('resize', function() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        init();
    });

    // Particle object
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            // Very slow movement for subtle effect
            this.directionX = (Math.random() - 0.5) * 0.5;
            this.directionY = (Math.random() - 0.5) * 0.5;
            this.size = Math.random() * 2 + 0.5;
            this.color = (Math.random() > 0.5) ? 'rgba(79, 172, 254, 0.2)' : 'rgba(155, 81, 224, 0.2)';
        }
        
        // Render particle
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
        
        // Update position
        update() {
            if (this.x > width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > height || this.y < 0) {
                this.directionY = -this.directionY;
            }
            
            this.x += this.directionX;
            this.y += this.directionY;
            this.draw();
        }
    }

    // Create array of particles
    function init() {
        particlesArray = [];
        let numberOfParticles = (width * height) / 10000; // density based on screen size
        // Cap the number of particles to avoid performance issues
        if(numberOfParticles > 150) numberOfParticles = 150;
        
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, width, height);
        
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
    }
    
    init();
    animate();
}
