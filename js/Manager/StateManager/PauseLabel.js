/**
 * PauseLabel to Display a “Paused” overlay when the game is paused
 */
class PauseLabel extends Sprite {
    constructor(x,y,width,height,path) {
        super();
        this.paused = false;
        this.x=x;
        this.y=y;
        this.width=width;
        this.height=height;
        this.image = new Image();
        this.image.src = path;
    }

    /**
     * Toggles pause label based on key input
     */
    update(sprites, keys) {
        if ((keys['p'] || keys['P']) && !this.paused) {
            this.paused = true;
            sprites.forEach(s => {
                if (s instanceof BackgroundMusic) s.sound.pause();
                if (s instanceof Santa) s.walkSound.pause();
            });
        } else if ((keys['c'] || keys['C']) && this.paused) {
            this.paused = false;
            sprites.forEach(s => {
                if (s instanceof BackgroundMusic) s.sound.resume();
                if (s instanceof Santa) s.walkSound.resume();
            });
        }
        return false;
    }

    /**
     * Draws pause overlay and instructions
     */
    draw(ctx) {
        if (!this.paused){
            return;
        }
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
        ctx.font = "100px 'Mountains of Christmas'";
        ctx.fillStyle = "blue";
        ctx.textAlign = "center";
        ctx.fillText("PAUSED", ctx.canvas.width/2, 400);
        ctx.font = "40px 'Mountains of Christmas'";
        ctx.fillStyle = "black";
        ctx.fillText("Press C to Continue", ctx.canvas.width/2, 500);
    }
}