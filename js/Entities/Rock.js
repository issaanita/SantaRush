/**
 * Rock class is an Obstacle that moves horizontally and damages Santa upon collision
*/
class Rock extends Sprite {
    constructor(path, x, y, started) {
        super();

        this.worldX = x;
        this.x = x;
        this.y = y;

        this.width = 100;
        this.height = 80;

        this.scale = 1.3;
        this.started = started;
        this.active=true;
        this.visible = true;

        this.image = new Image();
        this.image.src = path;
    }

    /**
     * Updates the rock’s position and makes it reappear
    */
    update(sprites, keys) {

        if (!this.started) return false;
    
        const background = sprites.find(s => s instanceof BGLevelFirst);

        if (background) {
            this.x = this.worldX + background.dx;

            if (this.x + this.width * this.scale < 0) {
                this.worldX += 1900;
                this.x = this.worldX + background.dx;
            }
        }
    
        return false;
    }

    /**
     * Draws the rock
     */
    draw(ctx) {
        if (!this.visible) return;
		ctx.drawImage(this.image,this.x,this.y,this.width * this.scale,this.height * this.scale);
	}
}