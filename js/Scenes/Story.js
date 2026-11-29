class Story extends Level {

    constructor(game) {
        super();
        this.game = game;
    }

    initialize() {
        this.game.addSprite(new BackgroundMusic("assets/audio/backgroundMusic/nastelbom-violin-299793.mp3", { loop: false }, true));

        const paths = [];
        for (let i = 1; i <= 10; i++) {
            paths.push("assets/images/story/" + i + ".png");
        }
        paths.push("assets/images/story/beforevol.png");
        paths.push("assets/images/story/aftervol.png");
        for (let i = 11; i <= 16; i++) {
            paths.push("assets/images/story/" + i + ".png");
        }

        this.game.addSprite(new StorySlide(paths, this.game));
    }
}

class StorySlide extends Sprite {

    constructor(paths, game) {
        super();
        this.game = game;

        // load every image once in order
        this.images = [];
        for (const path of paths) {
            const image = new Image();
            image.src = path;
            this.images.push(image);
        }

        this.index = 0;                 // which image is on screen
        this.beforeVolIndex = 10;       // beforevol is the 11th image
        this.slideTime = 2 * 60;        // each image stays 2 seconds
        this.time = this.slideTime;
        this.buttonAdded = false;
    }

    update(sprites, keys, mouse) {
        const isBeforeVol = this.index === this.beforeVolIndex;
        const isLast = this.index === this.images.length - 1;

        // on beforevol and on the last image: stop and show a button
        if (isBeforeVol || isLast) {
            if (!this.buttonAdded) {
                this.buttonAdded = true;
                this.addButton(isBeforeVol);
            }
            return;
        }

        // otherwise go to the next image after 3secs/when the player clicks
        this.time--;
        if (this.time <= 0 || mouse.clicked) {
            mouse.clicked = false;
            this.index++;
            this.time = this.slideTime;
        }
    }

    addButton(isBeforeVol) {
        if (isBeforeVol) {
            const checkButton = new Button(
                1000, 750, 200, 70, "black",
                "assets/images/UI/buttons/buttons-green-active.png",
                "assets/images/UI/buttons/buttons-green-pressed.png",
                "Check",
                () => {
                    checkButton.update = () => true;   
                    // remove the button after the click
                    this.index++;                      
                    // move to aftervol
                    this.time = this.slideTime;
                    this.buttonAdded = false;
                    this.game.addSprite(new BackgroundMusic(
                        "assets/audio/sfx/glassbreak.mp3", { loop: false }, true));
                }
            );
            this.game.addSprite(checkButton);
        } else {
            this.game.addSprite(new Button(
                700, 300, 200, 70, "black",
                "assets/images/UI/buttons/buttons-green-active.png",
                "assets/images/UI/buttons/buttons-green-pressed.png",
                "I'm in!",
                () => {
                    this.game.changeLevel(LEVELS.TUTORIAL_1);
                    this.game.addSprite(new StopBGMusic());
                }
            ));
        }
    }

    draw(ctx) {
        ctx.drawImage(this.images[this.index], 0, 0, 1800, 857);
    }
}

class SlideShow1 extends Sprite{
    constructor(first,second,third,fourth,fifth,started,game){
        super();
        this.time = 10*60;
        this.x=0;
        this.y=0;
        this.width=1800;
        this.height=857;
        this.firstImage = new Image();
        this.firstImage.src = first;
        this.secondImage = new Image();
        this.secondImage.src = second;
        this.thirdImage = new Image();
        this.thirdImage.src = third;
        this.fourthImage = new Image();
        this.fourthImage.src = fourth;
        this.fifthImage = new Image();
        this.fifthImage.src = fifth;
        this.image = this.firstImage;
        this.started=started;
        this.done=false;
        this.game=game;
    }

    /** Updates slideshow transitions and adds Start button when done*/
    update(){
        if (!this.started) return;
        if (this.time > 0){
            this.time--;
            if (this.time > 8 * 60) {
                this.image = this.firstImage;
            } else if (this.time > 6 * 60) {
                this.image = this.secondImage;
            } else if (this.time > 4 * 60) {
                this.image = this.thirdImage;
            } else if (this.time > 2 * 60) {
                this.image = this.fourthImage;
            } else {
                this.image = this.fifthImage;
            }
        } else {
            this.started=false;
            this.done=true;
            this.game.addSprite(new Button(
                1130, 620, 200, 70,
                "white",
                "assets/images/UI/buttons/buttons-red-active.png",
                "assets/images/UI/buttons/buttons-red-pressed.png",
                "Start",
                () => {
                    this.game.changeLevel(LEVELS.LEVEL_1);
                    this.game.addSprite(new StopBGMusic());
                }
            ));
        }
    }
    draw(ctx){
        if(!this.image) return;
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
    }
}

/**
 * Handles the slideshow of instructions for Level 2
 * Transitions through five instructional images then shows a Start button
 */
class SlideShow2 extends Sprite{
    constructor(first,second,third,fourth,fifth,started,game){
        super();
        this.time = 10*60;
        this.x=0;
        this.y=0;
        this.width=1800;
        this.height=857;
        this.firstImage = new Image();
        this.firstImage.src = first;
        this.secondImage = new Image();
        this.secondImage.src = second;
        this.thirdImage = new Image();
        this.thirdImage.src = third;
        this.fourthImage = new Image();
        this.fourthImage.src = fourth;
        this.fifthImage = new Image();
        this.fifthImage.src = fifth;
        this.image = this.firstImage;
        this.started=started;
        this.done=false;
        this.game=game;
    }

    /** Updates slideshow transitions and adds Start button when done */
    update(){
        if (!this.started) return;
        if (this.time > 0){
            this.time--;
            if (this.time > 8 * 60) {
                this.image = this.firstImage;
            } else if (this.time > 6 * 60) {
                this.image = this.secondImage;
            } else if (this.time > 4 * 60) {
                this.image = this.thirdImage;
            } else if (this.time > 2 * 60) {
                this.image = this.fourthImage;
            } else {
                this.image = this.fifthImage;
            }
        } else {
            this.started=false;
            this.done=true;
            this.game.addSprite(new Button(
                1100, 410, 200, 70,
                "white",
                "assets/images/UI/buttons/buttons-red-active.png",
                "assets/images/UI/buttons/buttons-red-pressed.png",
                "Start",
                () => {
                    this.game.changeLevel(LEVELS.LEVEL_2);
                    this.game.addSprite(new StopBGMusic());
                }
            ));
        }
    }
    draw(ctx){
        if(!this.image) return;
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
    }
}