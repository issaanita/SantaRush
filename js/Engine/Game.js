class Game {
    constructor() {
        this.canvas = document.getElementById('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.sprites = [];
        this.keys = {};
        this.currentLevelIndex = 0;
        this.pendingLevelIndex = null;
        this.levels = [];
        this.showLevels = CONFIG.showLevels;
        this.mouse = {
            x: 0,
            y: 0,
            down: false,
            clicked: false,
        };
        this.bindKeyboardEvents();
        this.bindMouseEvents();
    }

    addSprite(sprite) {
        this.sprites.push(sprite);
    }

    update() {
        const updatedSprites = [];
    
        const p = this.sprites.find(s => s instanceof PauseLabel);
    
        for (const sprite of this.sprites) {
    
            if (sprite !== p && p && p.paused) {
                updatedSprites.push(sprite);
                continue;
            }
    
            if (!sprite.update(this.sprites, this.keys, this.mouse)) {
                updatedSprites.push(sprite);
            }
        }
    
        this.sprites = updatedSprites;
    
        if (this.pendingLevelIndex !== null) {
            this.setLevel(this.pendingLevelIndex);
            this.pendingLevelIndex = null;
        }
    
        this.mouse.clicked = false;
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.sprites.forEach(s => {
            this.ctx.save();
            s.draw(this.ctx);
            this.ctx.restore();
        });
    }

    animate(now = performance.now()) {
        requestAnimationFrame(t => this.animate(t));
        this.last ??= now;
        this.acc = (this.acc ?? 0) + Math.min(now - this.last, 250);
        this.last = now;
        while (this.acc >= 1000 / 60) {
            this.update();
            this.acc -= 1000 / 60;
        }
        this.draw();
    }

    addLevel(level) {
        this.levels.push(level);

        if (this.levels.length === 1) {
            this.setLevel(0);
        }
    }

    setLevel(index) {
        if (index >= 0 && index < this.levels.length) {
            this.sprites = [];
            this.currentLevelIndex = index;
            this.levels[index].initialize();
        }
    }
    changeLevel(index) {
        this.pendingLevelIndex = index;  
    }

    nextLevel() {
        this.setLevel(this.currentLevelIndex + 1);
    }

    previousLevel() {
        this.setLevel(this.currentLevelIndex - 1);
    }

    bindKeyboardEvents() {
        window.addEventListener('keydown', (e) => {
            if (e.key === ' ' || e.key === 'ArrowUp') { 
                e.preventDefault();
            }
            this.keys[e.key] = true;
        });

        window.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });
        window.addEventListener('blur', () => {
            this.keys = {};
        });
    }
    bindMouseEvents() {
        this.canvas.addEventListener("mousemove", (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouse.x = (e.clientX - rect.left) * (this.canvas.width / rect.width);
            this.mouse.y = (e.clientY - rect.top) * (this.canvas.height / rect.height);
        });

        this.canvas.addEventListener("mousedown", () => {
            this.mouse.down = true;
            this.mouse.clicked = true;
        });

        this.canvas.addEventListener("mouseup", () => {
            this.mouse.down = false;
        });

        this.canvas.addEventListener("mouseleave", () => {
            this.mouse.down = false;
        });
    }
}