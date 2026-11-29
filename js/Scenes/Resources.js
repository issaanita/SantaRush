/**
 * Displays resource references (page 1)
 */
class Resources1 extends Level {

    constructor(game) {
        super();
        this.game = game;
        this.started = false;
    }

    /** Initializes the first resources page with navigation buttons*/
    initialize() {
        this.started = true;
        this.game.addSprite(new BackgroundImage("assets/images/background/backgroundMenu/resources1.png"));
        this.game.addSprite(new Button(650, 680, 200, 70,"white","assets/images/UI/buttons/buttons-red-active.png",
            "assets/images/UI/buttons/buttons-red-pressed.png","Menu", () => {
            this.game.changeLevel(LEVELS.MENU);
        }));
        this.game.addSprite(new Button(900, 680, 200, 70,"white","assets/images/UI/buttons/buttons-red-active.png",
            "assets/images/UI/buttons/buttons-red-pressed.png","Next", () => {
            this.game.changeLevel(LEVELS.RESOURCES_2);
        }));
    }
}

/**
 * Displays resource references (page 2)
 */
class Resources2 extends Level {

    constructor(game) {
        super();
        this.game = game;
        this.started = false;
    }

    /** Initializes the first resources page with navigation buttons*/
    initialize() {
        this.started = true;
        this.game.addSprite(new BackgroundImage("assets/images/background/backgroundMenu/resources2.png"));
        this.game.addSprite(new Button(800, 680, 200, 70,"white","assets/images/UI/buttons/buttons-red-active.png",
            "assets/images/UI/buttons/buttons-red-pressed.png","Previous", () => {
            this.game.changeLevel(LEVELS.RESOURCES_1);
        }));
    }
}
