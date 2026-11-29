/**
 * Scoreboard class to display the stats of the level either after losing the level or completion
 */
class Scoreboard extends Sprite {
    constructor(stats) {
        super();
        this.stats = stats;
        this.displayed = false;
        this.image = new Image();
        this.image.src = "assets/images/UI/icons/gamePaused.png"; // reuse the pause screen background
    }

    update(sprites) {
        if (!this.displayed) {
            // Stop all active sounds and movement when scoreboard appears
            sprites.forEach(s => {
                if (s instanceof BackgroundMusic && s.sound) s.sound.stop();
                if (s instanceof BackgroundImage) s.started = false;
                if (s instanceof Zombie) s.started = false;
                if (s instanceof Santa) s.started = false;
                if (s instanceof Rock) s.started = false;
            });
            this.displayed = true;
        }
        return false;
    }

    draw(ctx) {
        ctx.drawImage(this.image, 550, 80, 700, 700);
        ctx.fillStyle = "white";
        ctx.textAlign = "center";

        ctx.font = "100px 'Mountains of Christmas'";
        ctx.fillText("Level Complete!", ctx.canvas.width / 2, 250);

        ctx.font = "50px 'Mountains of Christmas'";
        ctx.fillText(`Zombies Defeated: ${this.stats.kills} / ${this.stats.totalKills}`, ctx.canvas.width / 2, 380);
        ctx.fillText(`Time Taken: ${this.stats.timeTaken}seconds`, ctx.canvas.width / 2, 460);
        ctx.fillText(`Final Score: ${this.stats.finalScore}`, ctx.canvas.width / 2, 540);

        ctx.font = "40px 'Mountains of Christmas'";
        ctx.fillStyle = "yellow";
        ctx.fillText("Press C to Continue", ctx.canvas.width / 2, 650);
    }
}