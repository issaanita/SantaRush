/**
 * Win class that Displays level win overlay and stops all gameplay sounds
 */
class Win extends Sprite {
    constructor(message) {
        super();
        this.message=message;
        this.image = new Image();
        this.image.src = "assets/images/UI/icons/gamePaused.png";
        this.winSound = new SoundManager("assets/audio/sfx/level-completed.mp3");
        this.played = false;
    }

    /** Freezes all gameplay and plays win sound once     */
    update(sprites) {
        sprites.forEach(s => {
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
        if(!this.played && this.winSound.isReady()){
            this.winSound.play();
            this.played=true;
        }
        return false;
    }
    /**     Draws win overlay     */
    draw(ctx) {
        ctx.drawImage(this.image, 550, 90, 700, 700);
        ctx.fillStyle = "blue";
        ctx.font = "100px 'Mountains of Christmas'";
        ctx.textAlign='center';
        ctx.fillText(this.message, 900, 450);
    }
}