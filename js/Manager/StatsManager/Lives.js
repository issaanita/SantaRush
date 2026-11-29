/**
 * Lives class: Manages player's remaining lives
 */
class Lives extends Sprite {
    constructor(x, y, totalLives) {
        super();
        this.x = x;
        this.y = y;
        this.lives = totalLives;
        this.gameOver = false;
    }

    /** Decrements life count and sets game over flag if no lives remain */
    remove() {
        if (this.lives > 0) {
            this.lives--;
        }
        if (this.lives <= 0) {
            this.gameOver = true;
        }
    }
    /**Draws remaining lives counter */
    draw(ctx) {
        ctx.font = "60px 'Mountains of Christmas'";
        ctx.fillStyle = "red";
        ctx.fillText(`Lives: ${this.lives}`, this.x, this.y);
    }
}