const LEVELS = {
    MENU: 0,
    STORY: 1,
    TUTORIAL_1: 2,
    LEVEL_1: 3,
    TUTORIAL_2: 4,
    LEVEL_2: 5,
    CREDITS: 6,
    RESOURCES_1: 7,
    RESOURCES_2: 8
};

const game = new Game();

game.addLevel(new LevelMenu(game));
game.addLevel(new Story(game));
game.addLevel(new HowToPlay1(game));
game.addLevel(new Level1(game));
game.addLevel(new HowToPlay2(game));
game.addLevel(new Level2(game));
game.addLevel(new Credits(game));
game.addLevel(new Resources1(game));
game.addLevel(new Resources2(game));

document.fonts.load("60px 'Mountains of Christmas'")
    .finally(() => game.animate());