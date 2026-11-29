/**
 * Zombie class is the Enemy class that walks toward Santa and attacks
 */
class Zombie extends Sprite {
    constructor(x, started) {
        super();

        this.defaultImage = new Image();
        this.defaultImage.src = "assets/images/sprites/zombiesprites/frames/SpriteMale/Walk.png";
        this.image=this.defaultImage;
        this.attackImage=new Image();
        this.attackImage.src="assets/images/sprites/zombiesprites/frames/SpriteMale/Attack.png";
        this.width = 430;
        this.height = 519;
        this.speed = 7;
        this.current = 0;
        this.animCounter = 0;
        this.x = x;
        this.y = 600;
        this.scale = 0.3;
        this.started = false;
        this.count = 10;
        this.started=started;
        this.collided=false;
        this.visible=true;
        this.isAttacking=false;
        this.attackCount = 8;
        this.isDead = false;
    }

    /**
     * Updates zombie movement and animation
     */
    update(sprites) {
        
        if (!this.started ) return false;
        if (this.isDead) return true;
        //if the zombie is attacking display the attacking image otherwise display the walking iamge
        this.image=this.isAttacking?this.attackImage:this.defaultImage;
        
        const santa = sprites.find(s => s instanceof Santa);

        // Movement animation
        if (this.started && !this.isAttacking) {
            this.x -= this.speed * 0.5;
            if (this.x + this.collisionWidth < 0) this.x = 1800 + Math.random() * 600;
            this.animCounter++;
            if (this.animCounter >= this.speed) {
                this.current = (this.current + 1) % this.count;
                this.animCounter = 0;
            }
            // if the zombie collides with santa, change the animation from walking animation to attacking animation
            if (santa && this.isCollidingWith(santa)) {
                this.isAttacking = true;
                this.current = 0;
                this.animCounter = 0;
            }
        }
        
        // Attack animation
        if (this.started && this.isAttacking) {
            this.animCounter++;
            if (this.animCounter >= this.speed) {
                this.current = (this.current + 1) % this.attackCount;
                this.animCounter = 0;
            }
        }
    }

    /**
     * Draws the zombie on the canvas
    */
    draw(ctx) {
        if (this.isDead || !this.visible) return;
        const frameCount = this.isAttacking? this.attackCount:this.count;
        const frameX = (frameCount - 1 - this.current) * this.width;
        
        ctx.drawImage(this.image,frameX,0,this.width,this.height,this.x,this.y,
            this.width * this.scale,this.height * this.scale);
    }
}