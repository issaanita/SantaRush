/**
 * BackgroundImage Handles background display
 */
class BackgroundImage extends Sprite {
    constructor(imagePath) {
        super();
        this.image = new Image();
        this.image.src = imagePath;
        this.dx = 0;
    }

    /**
     * Draws the background
     */
    draw(ctx) {
        ctx.drawImage(this.image, this.dx, 0, ctx.canvas.width, ctx.canvas.height);
    }
}

/**
 * BGLevelFirst Handles background movement specific to the first level of the game
 * Continuously scrolls the background image horizontally
 */
class BGLevelFirst extends Sprite {
    constructor(imagePath, speed, canvas) {
        super();
        this.image = new Image();
        this.image.src = imagePath;
        this.dx = 0;
        this.speed = speed;
        this.canvas = canvas;
    }

    /**
     * Updates scrolling and handles pause/continue input
     */
    update(sprites,keys) {
        
        for (const santa of sprites) {
            if (santa instanceof Santa) {
                if (!santa.started || santa.win) {
                    return false;
                }
            }
        }

        this.dx -= this.speed;

        return false;
    }

    /**
     * Draws the scrolling background
     */
    draw(ctx) {
        ctx.drawImage(this.image, this.dx, 0);
    }
}

/**
 * BGLevelSecond handles the background and interactive key
 */
class BGLevelSecond extends Sprite {

    constructor(imagePath, game) {
        super();

        this.image = new Image();
        this.image.src = imagePath;

        this.keyImage = new Image();
        this.keyImage.src = "assets/images/objects/key.png";

        this.x = 1530;
        this.y = 400;
        this.width = 40;
        this.height = 90;

        this.game = game;
        this.started = true;

        this.wrongSound = new SoundManager(
            "assets/audio/sfx/lesiakower-error-mistake-sound-effect-incorrect-answer-437420.mp3"
        );

        this.correctSound = new SoundManager(
            "assets/audio/sfx/u_a5z4rtk6yn-sonido-correcto-331225.mp3"
        );
    }

    /**
     * Handles mouse clicks on the background and key
     */
    update(sprites, keys, mouse) {

        const timer = sprites.find(s => s instanceof Timer);

        // Only allow interaction while the game is active
        if (!timer || !timer.started || !this.started || !mouse.clicked) {
            return false;
        }

        const clickedKey = this.isMouseOver(mouse);
        const clickedDecoy = sprites.some(s => s instanceof Objects && s.isMouseOver(mouse));
        if (!clickedKey && !clickedDecoy) {
            return false;
        }

        // Prevent the same click from being processed by other sprites
        mouse.clicked = false;

        if (!clickedKey) {
            if (this.wrongSound.isReady()) this.wrongSound.play();
            return false;
        }

        // Player found the key
        if (this.correctSound.isReady()) this.correctSound.play();
        this.started = false;
        sprites.push(new Win("Found the key!"));

        // Stop background music and timer
        sprites.forEach(s => {
            if (s instanceof BackgroundMusic) s.sound.stop();
            else if (s instanceof Timer) s.started = false;
        });

        this.game.addSprite(new Button(
            930, 520, 200, 70, "white",
            "assets/images/UI/buttons/buttons-red-active.png",
            "assets/images/UI/buttons/buttons-red-pressed.png",
            "Home",
            () => {
                this.game.changeLevel(LEVELS.MENU);
                this.game.addSprite(new StopBGMusic());
            }
        ));
        return false;
    }

    /**
     * Draws the background and key
     */
    draw(ctx) {

        // Draw background
        ctx.drawImage(
            this.image, 0, 0, ctx.canvas.width, ctx.canvas.height
        );

        // Draw key
        ctx.drawImage(this.keyImage, this.x, this.y, this.width, this.height
        );
    }
}