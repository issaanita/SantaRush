/**
 * Objects class displays Interactive objects in Level 2: only one is correct, others are decoys
*/
class Objects extends Sprite {
    constructor(x, y, width, height, path) {
        super();
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.image = new Image();
        this.image.src = path;
    }

    /**
     * Draws the object
    */
    draw(ctx) {
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
    }
}