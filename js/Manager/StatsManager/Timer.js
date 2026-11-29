/**
 * Timer Countdown for Level 2
 * Displays time remaining and triggers lose condition on timeout
 */
class Timer extends Sprite {
    constructor(x, y, time, started, game) {
        super();
        this.x = x;
        this.y = y;
        this.time = time*60;//shows how many seconds per frame
        this.color = "limegreen";
        this.started=started;
        this.game=game;
        this.lost=false;
    }

    /**
     * Updates timer countdown and handles color changes and timeout logic
     */
    update(sprites,keys) {
        if (!this.started) return;
        if (this.time > 0) {
            this.time--;
            if(this.time > 30*60) {
                this.color = "limegreen";
            } else if(this.time > 10*60 && this.time <= 30*60) {
                this.color = "gold";
            } else if(this.time <= 10*60) {
                this.color = "red";
            }
        }else{
            this.started = false;
            sprites.push(new Lose("Time's up!"));
            this.started = false;
            if (!this.lost) {
                this.lost = true;
                    this.game.addSprite(new Button(700, 480, 200, 70, "white","assets/images/UI/buttons/buttons-red-active.png",
                        "assets/images/UI/buttons/buttons-red-pressed.png","Restart", () => {
                    this.game.changeLevel(LEVELS.LEVEL_2);
                }));
                this.game.addSprite(new Button(930, 480, 200, 70, "white","assets/images/UI/buttons/buttons-red-active.png",
                    "assets/images/UI/buttons/buttons-red-pressed.png","Menu", () => {
                    this.game.changeLevel(LEVELS.MENU);
                }));
            }
        }
    }

    /**
     * Draws the remaining time on screen
    */
    draw(ctx) {
        ctx.font = "60px 'Mountains of Christmas'";
        ctx.fillStyle = this.color;
        ctx.fillText(`Time Left: ${Math.ceil(this.time/60)}`, this.x+100, this.y);
    }    
}