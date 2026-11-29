/**
 * Represents the main menu level (Level 0)
 * Displays buttons for starting the game, viewing credits and sources
 */
class LevelMenu extends Level {

    constructor(game) {
        super(game);
    }

    /** Initializes the menu screen and adds menu buttons*/
    initialize() {
        this.game.addSprite(new BackgroundImage(
            "assets/images/background/backgroundMenu/bg.png"));
        this.game.addSprite(new MenuButton(730, 150,"Start", () => {
            this.game.changeLevel(LEVELS.STORY);
        }));
        this.game.addSprite(new MenuButton(590, 370,"Credits", () => {
            this.game.changeLevel(LEVELS.CREDITS);
        }));
        this.game.addSprite(new MenuButton(890, 370,"Sources", () => {
            this.game.changeLevel(LEVELS.RESOURCES_1);
        }));

        if (this.game.showLevels) {
            this.addLevels();
        }
    }

    // for testing
    addLevels(){
        this.game.addSprite(new MenuButton(430, 570,"Level 1", () => {
            this.game.changeLevel(LEVELS.LEVEL_1);
        }));
        this.game.addSprite(new MenuButton(730, 570,"Level 2", () => {
            this.game.changeLevel(LEVELS.LEVEL_2);
        }));
    }
}