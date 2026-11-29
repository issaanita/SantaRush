/**
 * Displays the game credits and special thanks
 */
class Credits extends Level {

    constructor(game) {
        super();
        this.game = game;
        this.started = false;
    }

    /** Initializes the credits screen and adds a “Menu” button*/
    initialize() {
        this.started = true;
        this.game.addSprite(new BackgroundImage("assets/images/background/backgroundMenu/credits.png"));
        this.game.addSprite(new Button(1100, 770, 200, 70,"white","assets/images/UI/buttons/buttons-red-active.png",
            "assets/images/UI/buttons/buttons-red-pressed.png","Menu", () => {
            this.game.changeLevel(LEVELS.MENU);
        }));
    }
}