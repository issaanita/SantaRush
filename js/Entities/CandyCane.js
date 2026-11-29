/**
 * CandyCane class is a Projectile fired by Santa to kill zombies
*/
class CandyCane extends Sprite {
    constructor(x, y, speed, started, game) {
        super(game);

        this.image = new Image();
        this.image.src = "assets/images/objects/candycane.png";

        this.x = x;
        this.y = y;

        this.startX = x;
        this.maxRange = 500;

        this.width = 50;
        this.height = 100;

        this.scale = 1;

        this.speed = speed;
        this.started = started;

        this.active = true;
        this.canShoot=false;
    }

    /**
     * Moves the candy cane projectile and checks for zombie collisions
     */
    update(sprites) {
        if (!this.active) return true;
    
        this.x += this.speed;
    
        if (this.x > this.game.canvas.width || this.x - this.startX >= this.maxRange) {
            this.active = false;
            return true;
        }
    
        sprites.forEach(sprite => {
            if (sprite instanceof Zombie && sprite.visible && !sprite.isDead
                && this.isCollidingWith(sprite)) {
                    this.active = false;
                    sprite.visible = false;
                    sprite.isDead = true;
        
                    const score = sprites.find(s => s instanceof Score);
                    if (score) {
                        score.addPoint();
                    }
            }
        });
    }

    /**
     * Draws the candy cane projectile
     */
    draw(ctx) {
        if (!this.active) return;
        ctx.drawImage(this.image,this.x,this.y,this.width * this.scale,this.height * this.scale);
    }
}