/**
 * Santa is the main playable character
 * Santa class handles movement, jumping, shooting, collision, lives and win/loss logic
*/
class Santa extends Sprite {
    constructor({ path, x, y, width, height, count, speed, started, game }) {
        super(game);

        //Image
        this.image = new Image();
        this.image.src = path;

        //Animation
        this.current = 0;
        this.animCounter = 0;

        //Coordinates
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.count = count;

        this.scale = 0.4;
        
        //Physics
        this.dy = 0;
        this.gravity = 1;
        this.started = started;
        this.jumpForce = -25;
        this.jumpSpeed = 4;
        this.groundX = x;
        this.groundY = y;
        this.knockback = x;

        //State
        this.canJump=true;
        this.collided=false;
        this.invincibleCooldown=0;
        this.visible=true;
        this.canShoot = true;
        this.win=false;
        this.lost=false;

        this.animationSpeed = speed;
        this.winWalkSpeed = speed;

        //Sounds
        this.walkSound = new SoundManager("assets/audio/sfx/spinopel-running-in-wet-snow-290830.mp3", {loop: true});
        this.jumpSound = new SoundManager("assets/audio/sfx/bestuploadsever67aryan-jump-sound-531048.mp3");
        this.hitSound = new SoundManager("assets/audio/sfx/homemade_sfx-ouch-oof-hurt-sound-effect-262616.mp3");
    }

    /**
     * Updates Santa’s position, handles inputs, collisions and shooting logic
     */
    update(sprites, keys) {

        if (!this.started || this.lost) return false;

        if (this.win) {
            this.updateWinSequence(sprites);
            return false;
        }

        if (!keys[' ']) this.canShoot = true;
        if (this.y === this.groundY) {   // looping footsteps only on the ground
            if (!this.walkSound.isPlaying && this.walkSound.isReady()) this.walkSound.play();
        } else {
            this.walkSound.stop();
        }

        this.checkLives(sprites);
        if (this.lost) return false;
        this.handleJump(keys);
        this.applyGravity();
        this.updateAnimation();
        this.handleCollisions(sprites);
        if (this.lost) return false;
        this.updateInvincibility();
        this.handleShooting(sprites, keys);
        this.handleWin(sprites);        
    }

    /**
     * Handles defeat when Santa runs out of lives.
     */
    handleLose(sprites) {
        if (this.lost) return;

        this.lost = true;
        this.started = false;
        this.walkSound.stop();

        sprites.push(new Lose1("Santa died!", this.game));
    }

    /**
     * Checks whether Santa has run out of lives.
     */
    checkLives(sprites) {
        const life = sprites.find(s => s instanceof Lives);
    
        if (life && life.lives <= 0) {
            this.handleLose(sprites);
        }
    }

    handleJump(keys) {
        if (keys['ArrowUp'] && this.y >= this.groundY && this.canJump) {
            this.dy = this.jumpForce;
            this.walkSound.stop();
            this.canJump = false;
    
            if (this.jumpSound.isReady()) {
                this.jumpSound.play();
            }
        }
    
        if (!this.canJump && this.y < this.groundY) {
            this.x += this.jumpSpeed;
        }
    }

    applyGravity() {
        this.dy += this.gravity;
        this.y += this.dy;
    
        if (this.y >= this.groundY) {
            this.y = this.groundY;
            this.dy = 0;
    
            if (this.x > this.groundX) {
                this.x -= this.jumpSpeed;
    
                if (this.x <= this.groundX) {
                    this.x = this.groundX;
                    this.canJump = true;
                }
            } else {
                this.canJump = true;
            }
        }
    }

    updateAnimation() {
        if (this.y === this.groundY) {
            this.animCounter++;
            if (this.animCounter >= this.animationSpeed) {
                this.current = (this.current + 1) % this.count;
                this.animCounter = 0;
            }
        }
    }

    handleCollisions(sprites){
        const life = sprites.find(s => s instanceof Lives);
        const score = sprites.find(s => s instanceof Score);
        if (!(score && score.completed)) {
            sprites.forEach(s => {

                //zombie collision
                if (s instanceof Zombie && this.isCollidingWith(s)) {
                    if (life && !this.collided){
                        if (this.hitSound.isReady()){
                            this.hitSound.play();
                        }
                        this.collided = true;
                        this.invincibleCooldown = 90;
                        life.remove();

                        //for santa's knockback effect
                        if (this.y === this.groundY) {
                            this.knockback = this.x;
                            this.x -= 20;
                        }

                        if (life.lives <= 0) {
                            this.handleLose(sprites);
                            return;
                        }
                    }
                }

                //rock collision
                if (s instanceof Rock && this.isCollidingWith(s)) {
                    if (this.invincibleCooldown === 0) {
                        if (this.hitSound.isReady()){
                            this.hitSound.play();
                        }
                        if (life && !this.collided) {
                            this.collided = true;
                            this.invincibleCooldown = 60;
                            life.remove();
                            
                            //for santa's knockback effect
                            if (this.y === this.groundY) {
                                this.knockback = this.x;
                                this.x -= 20;
                            }

                            if (life.lives <= 0) {
                                this.handleLose(sprites);
                                return;
                            }
                        }
                    }
                }
            });
        }
    }

    updateInvincibility(){
        //when santa is hit by one enemy/obstacle do not allow the same enemy/obstacle to deal damage again
        if (this.invincibleCooldown > 0) {
            this.invincibleCooldown--;
            
            // Flicker Santa while invincible
            this.visible = this.invincibleCooldown % 18 < 9;

            if (this.invincibleCooldown === 0) {
                this.x = this.knockback;
                this.visible = true;
            }
        } else {
            this.collided = false;
            this.visible = true;
        }
    }

    handleShooting(sprites, keys){
        //shooting logic by pressing space and pushing a new CandyCane instance to the array of sprites
        if(this.started&&keys[' '] && this.canShoot) {
            sprites.push(
                new CandyCane(this.x + this.collisionWidth/2,this.y 
                    + this.collisionHeight / 2,15,this.started,this.game)
            );
            this.canShoot = false;
        }
    }

    handleWin(sprites) {
        const score = sprites.find(s => s instanceof Score);
    
        if (score && score.completed && !this.win) {
            this.win = true;
            this.invincibleCooldown = 0;
            this.collided = false;
    
            this.walkSound.stop();
    
            sprites.forEach(s => {
                if (s instanceof Zombie || s instanceof Rock) {
                    s.visible = false;
                }
            });
    
            sprites.push(new Win("Level Cleared"));
        }
    }

    updateWinSequence() {
        this.x += this.winWalkSpeed;
    
        this.animCounter++;
    
        if (this.animCounter >= this.animationSpeed) {
            this.current = (this.current + 1) % this.count;
            this.animCounter = 0;
        }
        //when the game is won, move santa 200 after the canva width to simulate santa walking to the next level
        if (this.x > this.game.canvas.width + 200) {
            this.walkSound.stop();
            this.game.changeLevel(LEVELS.TUTORIAL_2);
        }
    }

    /**
     * Draws Santa on the canvas
     */
    draw(ctx) {
        if (!this.visible) return;
    
        ctx.drawImage(this.image,
            (this.current * this.width), 0,
            this.width, this.height,
            this.x, this.y,
            this.width * this.scale,
            this.height * this.scale
        );
    }
}