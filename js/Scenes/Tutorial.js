/**
 * Displays instructions for playing Level 1
 */
class HowToPlay1 extends Level{

    constructor(game){
        super();
        this.game=game;
        this.started=false;
    }

    /** Initializes and displays the tutorial slideshow for Level 1*/
    initialize(){
        this.started=true;
        this.game.addSprite(new BackgroundImage("assets/images/background/backgroundImages/reijotelaranta-nature-4687676_1280.jpg"));
        this.game.addSprite(new BackgroundMusic("assets/audio/backgroundMusic/starostin-christmas-christmas-music-635309.mp3",
            { loop: true },true));
        this.game.addSprite(new SlideShow1(
            "assets/images/tutorial/explain1.png",
            "assets/images/tutorial/explain1a.png",
            "assets/images/tutorial/explain1b.png",
            "assets/images/tutorial/explain1c.png",
            "assets/images/tutorial/explain1d.png",
            true, this.game
        ));
    }
}

/**
 * Displays instructions for playing Level 2
 */
class HowToPlay2 extends Level{

    constructor(game){
        super();
        this.game=game;
        this.started=false;
    }
    /** Initializes and displays the tutorial slideshow for Level 2*/
    initialize(){
        this.started=true;
        this.game.addSprite(new BackgroundImage("assets/images/background/backgroundImages/attic.png"));
        this.game.addSprite(new BackgroundMusic("assets/audio/backgroundMusic/sub_clair-tension-suspense-634857.mp3", { loop: true },true));
        this.game.addSprite(new SlideShow2(
            "assets/images/tutorial/explain2.png",
            "assets/images/tutorial/explain2a.png",
            "assets/images/tutorial/explain2b.png",
            "assets/images/tutorial/explain2c.png",
            "assets/images/tutorial/explain2d.png",
            true, this.game
        ));
    }
}