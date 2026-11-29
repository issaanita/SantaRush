/**
 * Score class to track zombie kills and level completion
 */
class Score extends Sprite {
    constructor(x, y, totalZombies) {
        super();
        this.x = x;
        this.y = y;
        this.score = 0;
        this.totalZombies = totalZombies; //how many zombies to kill
        this.completed = false;
    }

    /** Adds a point to the score and checks if the objective is complete */
    addPoint() {
        if (!this.completed) {
            this.score++;
            if (this.score >= this.totalZombies) {
                this.completed = true;
            }
        }
    }

    /**
     * Draws current score display
     */
    draw(ctx) {
        ctx.font = "60px 'Mountains of Christmas'";
        ctx.fillStyle = "white";
        ctx.fillText(`Zombies Defeated: ${this.score} / ${this.totalZombies}`, this.x, this.y);
    }
}