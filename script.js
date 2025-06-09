class RobeOfManyColors {
    constructor() {
        this.robe = document.querySelector('.robe-path');
        this.colorStops = document.querySelectorAll('[class*="color-stop-"]');
        this.particleContainer = document.querySelector('.color-particles');
        this.colors = [
            ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'],
            ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6'],
            ['#ff7675', '#74b9ff', '#00b894', '#fdcb6e', '#a29bfe'],
            ['#fd79a8', '#6c5ce7', '#00cec9', '#55a3ff', '#ffeaa7'],
            ['#ff3838', '#0984e3', '#00b894', '#e17055', '#a29bfe']
        ];
        this.currentColorSet = 0;
        this.isAnimating = false;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.createInitialParticles();
    }
    
    bindEvents() {
        document.getElementById('changeColors').addEventListener('click', () => this.changeColors());
        document.getElementById('addParticles').addEventListener('click', () => this.addMagicParticles());
        document.getElementById('resetRobe').addEventListener('click', () => this.resetRobe());
        
        // Touch/click interaction with the robe
        this.robe.addEventListener('click', (e) => this.handleRobeClick(e));
        this.robe.addEventListener('touchstart', (e) => this.handleRobeClick(e));
    }
    
    changeColors() {
        if (this.isAnimating) return;
        
        this.isAnimating = true;
        this.currentColorSet = (this.currentColorSet + 1) % this.colors.length;
        const newColors = this.colors[this.currentColorSet];
        
        // Add shimmer animation
        this.robe.classList.add('robe-animated');
        
        // Change colors with delay for smooth transition
        this.colorStops.forEach((stop, index) => {
            setTimeout(() => {
                stop.style.stopColor = newColors[index];
            }, index * 100);
        });
        
        setTimeout(() => {
            this.robe.classList.remove('robe-animated');
            this.isAnimating = false;
        }, 2000);
    }
    
    handleRobeClick(e) {
        const rect = this.robe.getBoundingClientRect();
        const x = (e.clientX || e.touches[0].clientX) - rect.left;
        const y = (e.clientY || e.touches[0].clientY) - rect.top;
        
        this.createClickParticles(x, y);
        this.addRandomColorBurst();
    }
    
    createClickParticles(x, y) {
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#e74c3c', '#3498db'];
        
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            particle.style.animationDelay = Math.random() * 0.5 + 's';
            particle.style.transform = `translate(${(Math.random() - 0.5) * 100}px, ${(Math.random() - 0.5) * 100}px)`;
            
            this.particleContainer.appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 3000);
        }
    }
    
    addMagicParticles() {
        const colors = ['#ffd700', '#ff69b4', '#00ffff', '#ff4500', '#9400d3', '#00ff00'];
        
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = '100%';
                particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                particle.style.animationDuration = (2 + Math.random() * 2) + 's';
                
                this.particleContainer.appendChild(particle);
                
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 4000);
            }, i * 100);
        }
    }
    
    addRandomColorBurst() {
        const randomColors = [
            `hsl(${Math.random() * 360}, 70%, 60%)`,
            `hsl(${Math.random() * 360}, 80%, 50%)`,
            `hsl(${Math.random() * 360}, 90%, 65%)`
        ];
        
        this.colorStops.forEach((stop, index) => {
            const originalColor = stop.style.stopColor;
            stop.style.stopColor = randomColors[Math.floor(Math.random() * randomColors.length)];
            
            setTimeout(() => {
                stop.style.stopColor = originalColor || this.colors[this.currentColorSet][index];
            }, 500);
        });
    }
    
    createInitialParticles() {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                this.addMagicParticles();
            }, i * 2000);
        }
    }
    
    resetRobe() {
        this.currentColorSet = 0;
        const originalColors = this.colors[0];
        
        this.colorStops.forEach((stop, index) => {
            stop.style.stopColor = originalColors[index];
        });
        
        // Clear particles
        this.particleContainer.innerHTML = '';
        
        // Add reset animation
        this.robe.style.transform = 'scale(0.8)';
        setTimeout(() => {
            this.robe.style.transform = 'scale(1)';
        }, 200);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new RobeOfManyColors();
    
    // Add some ambient animations
    setInterval(() => {
        const dots = document.querySelectorAll('.pattern-dot');
        const randomDot = dots[Math.floor(Math.random() * dots.length)];
        randomDot.style.fill = `hsl(${Math.random() * 360}, 70%, 60%)`;
        
        setTimeout(() => {
            randomDot.style.fill = 'rgba(255, 255, 255, 0.6)';
        }, 1000);
    }, 3000);
});

