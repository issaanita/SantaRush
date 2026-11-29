/**
 * First playable level of the game
 */
class Level1 extends Level { // game level 1

    constructor(game) {
        super(game);
        this.started = false;
    }

    /** Initializes the environment, enemies, and player for Level 1*/
    initialize() {
        this.started = true;
        this.game.addSprite(new BGLevelFirst(
            "assets/images/background/backgroundImages/snowyVillage.png",
            7, this.game.canvas));
        this.game.addSprite(new BackgroundMusic(
            "assets/audio/backgroundMusic/tunetank-christmas-347469.mp3",
            { loop: true },true));
        this.game.addSprite(new Rock(
            "assets/images/objects/smallrock.png",1400, 630, true));
        this.game.addSprite(new Rock(
            "assets/images/objects/rock.png",2200, 660, true));
        this.game.addSprite(new Rock(
            "assets/images/objects/smallrock.png", 3000, 630, true));
        /* 
         * only require 5 zombies to kill but generate 10 more
         * five additional zombies in case some were missed
        */
        this.game.addSprite(new Zombie(1800, true));
        this.game.addSprite(new Zombie(2050, true));
        this.game.addSprite(new Zombie(2150, true));
        this.game.addSprite(new Zombie(2500, true));
        this.game.addSprite(new Zombie(2650, true));
        this.game.addSprite(new Zombie(3100, true));
        this.game.addSprite(new Zombie(3200, true));
        this.game.addSprite(new Zombie(3700, true));
        this.game.addSprite(new Zombie(3900, true));
        this.game.addSprite(new Zombie(4300, true));
        this.game.addSprite(new Santa({
            path: "assets/images/sprites/santasprites/SpriteSheet/Run2.png",
            x: 50,
            y: 500,
            width: 450,
            height: 580,
            count: 11,
            speed: 5, 
            started: true, 
            game: this.game
        }));
        this.game.addSprite(new Lives(100, 100,5));
        this.game.addSprite(new Score(500, 100, 5));
        this.game.addSprite(new PauseLabel(600,100,600,600,
            "assets/images/UI/icons/gamePaused.png"));
    }
}