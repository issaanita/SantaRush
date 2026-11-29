/**
 * Second playable level of the game
 */
class Level2 extends Level { // game level 2

    constructor(game) {
        super(game);
        this.started = false;
    }

    /** Initializes the environment, objects and timer for Level 2*/
    initialize() {
        this.started = true;
        this.game.addSprite(new BGLevelSecond(
            "assets/images/background/backgroundImages/attic.png", this.game));
        this.game.addSprite(new BackgroundMusic(
            "assets/audio/backgroundMusic/sub_clair-tension-suspense-634857.mp3", { loop: true },true));
            
        this.game.addSprite(new Objects(1450, 540, 170, 130, "assets/images/objects/box1.png"));
        this.game.addSprite(new Objects(250, 595, 110, 20, "assets/images/objects/screwdriver.png"));
        this.game.addSprite(new Objects(650, 555, 60, 20, "assets/images/objects/ruler.png"));
        this.game.addSprite(new Objects(381, 623, 130, 120, "assets/images/objects/box4.png"));
        this.game.addSprite(new Objects(708, 450, 30, 60, "assets/images/objects/bottleopener.png"));
        this.game.addSprite(new Objects(270, 494, 30, 40, "assets/images/objects/wrench.png"));
        
        this.game.addSprite(new Timer(100, 100, 40,true, this.game));
        this.game.addSprite(new PauseLabel(
            0,0,1800,900,"assets/images/UI/icons/timePaused.png"));
    }
}