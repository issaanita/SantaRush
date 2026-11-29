
/**
 * Lose class that Displays loss overlay when time expires or player dies
 */
class Lose extends Sprite {
    constructor(message) {
        super();
        this.message=message;
        this.loseSound = new SoundManager("assets/audio/sfx/player-losing.mp3");
        this.played = false;
        this.image = new Image();
        this.image.src = "assets/images/UI/icons/gamePaused.png";
    }

    /** Stops all game sounds and plays losing sound once */
    update(sprites) {
        if (!this.played) {
            sprites.forEach(s => {
                if (s instanceof BackgroundMusic && s.sound){
                    s.sound.stop();
                }else if(s instanceof BackgroundImage){
                    s.speed = 0;
                    s.started = false;
                }
            });
            if(!this.played && this.loseSound.isReady()){
                this.loseSound.play();
                this.played = true;
            }
        }
        return false;
    }    

    /**Draws loss overlay */
    draw(ctx) {
        ctx.drawImage(this.image, 550, 80, 700, 700);
        ctx.fillStyle = "red";
        ctx.font = "100px 'Mountains of Christmas'";
        ctx.textAlign='center';
        ctx.fillText(this.message, 900, 420);
    }
}

/**
 * loss screen used in Level 1 with restart/menu buttons
 */
class Lose1 extends Sprite {
    constructor(message,game) {
        super();
        this.message=message;
        this.loseSound = new SoundManager("assets/audio/sfx/player-losing.mp3");
        this.played = false;
        this.menu=false;
        this.image = new Image();
        this.image.src = "assets/images/UI/icons/gamePaused.png";
        this.game=game;
    }

    /** Freezes game, plays lose sound and shows restart/menu buttons */
    update(sprites) {
        if (!this.played) {
            sprites.forEach(s => {
                if (s instanceof Button) return;
                if (s instanceof BackgroundMusic && s.sound){
                    s.sound.stop();
                }else if(s instanceof BackgroundImage){
                    s.speed = 0;
                    s.started = false;
                }else if(s instanceof Zombie){
                    s.started = false;
                    s.speed = 0;
                    s.isAttacking = false;
                }else if(s instanceof Santa){
                    s.started = false;
                    if (s.walkSound){s.walkSound.stop()};
                    if (s.jumpSound){s.jumpSound.stop()};
                    if (s.hitSound){s.hitSound.stop()};
                    s.canJump=false;
                    s.canShoot=false;
                }else if(s instanceof Rock){
                    s.started = false;
                    s.speed = 0;
                    s.active = false;
                }
            });
            if(!this.played && this.loseSound.isReady()){
                this.loseSound.play();
                this.played = true;
            }
            if (!this.menu) {
                this.menu = true;
                    this.game.addSprite(new Button(700, 480, 200, 70,"white", "assets/images/UI/buttons/buttons-red-active.png",
                        "assets/images/UI/buttons/buttons-red-pressed.png","Restart", () => {
                    this.game.changeLevel(LEVELS.LEVEL_1);
                }));
                this.game.addSprite(new Button(930, 480, 200, 70,"white", "assets/images/UI/buttons/buttons-red-active.png",
                    "assets/images/UI/buttons/buttons-red-pressed.png","Menu", () => {
                    this.game.changeLevel(LEVELS.MENU);
                }));
            }
        }
        return false;
    }

    /** Draws loss screen overlay */
    draw(ctx) {
        ctx.drawImage(this.image, 550, 80, 700, 700);
        ctx.fillStyle = "red";
        ctx.font = "100px 'Mountains of Christmas'";
        ctx.textAlign='center';
        ctx.fillText(this.message, 900, 420);
    }
}