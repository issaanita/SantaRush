/**
 * Button class: Creates interactive button with click sound and press animation
 */
class Button extends Sprite {
    constructor(x, y, width, height,fontColor,active,pressed, text, onClick) {
        super();
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.fontColor=fontColor;
        this.text = text;
        this.onClick = onClick;
        this.clickSound= new SoundManager("assets/audio/sfx/game-notification.mp3");

        this.defaultImage = new Image();
        this.defaultImage.src = active;
        this.pressImage = new Image();
        this.pressImage.src = pressed;
        this.image = this.defaultImage;
        this.isPressed = false;
        this.isHovered = false;
        this.frame=0;
    }

    /**
     * Updates button hover and click behavior
     */
    update(sprites, keys, mouse) {
        this.isHovered = this.isMouseOver(mouse);
        
        if (this.frame > 0) { // to allow us to see the pressed action instead of it moving fast to the click action
            this.frame--;
            if (this.frame === 0) {
                this.isPressed = false;
                this.onClick();
            }
        }
        this.image = this.isPressed ? this.pressImage : this.defaultImage;

        if (mouse.clicked && this.isHovered && this.frame===0) {
            this.isPressed=true;
            this.frame=17;
            if (this.clickSound.isReady()) {
                this.clickSound.play();
            }
            mouse.clicked = false; // Prevent multiple triggers
        }
    }

    /**
     * Checks if the mouse is hovering over the button
     */
    isMouseOver(mouse) {
        if (mouse == undefined){
            return false;
        }
        return (
            mouse.x >= this.x &&
            mouse.x <= this.x + this.width &&
            mouse.y >= this.y &&
            mouse.y <= this.y + this.height
        );
    }

    /**
     * Draws button image and text
     */
    draw(ctx) {
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
        ctx.fillStyle = this.fontColor;
        ctx.font = "40px 'Mountains of Christmas'";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(this.text, this.x + this.width / 2, this.y + this.height / 2);
    }
}
/**
 * MenuButton class is a simplified main menu button with hover effects.
 */
class MenuButton extends Sprite {
    constructor(x, y, text, onClick) {
        super();
        this.x = x;
        this.y = y;
        this.width = 300;
        this.height = 200;
        this.text = text;
        this.onClick = onClick;
        this.clickSound = new SoundManager("assets/audio/sfx/game-notification.mp3");
        this.hoverSound = new SoundManager("assets/audio/sfx/hover-christmas-chimes.mp3");
        
        this.defaultImage = new Image();
        this.defaultImage.src = "assets/images/UI/buttons/menuButton.png";
        this.hoverImage = new Image();
        this.hoverImage.src = "assets/images/UI/buttons/menuButtonHovered.png";
        this.image = this.defaultImage;
        this.isHovered = false;
        this.wasHovered = false;
    }

    /**
     * Handles hover and click state
     */
    update(sprites, keys, mouse) {
        this.wasHovered = this.isHovered;
        this.isHovered = this.isMouseOver(mouse);

        if (!this.isHovered && this.wasHovered) {
            this.hoverSound.stop();
        }

        this.image = this.isHovered ? this.hoverImage : this.defaultImage;
        
        if (this.isHovered && !this.wasHovered && this.hoverSound.isReady()) {
            this.hoverSound.play();
        }

        if (mouse.clicked && this.isHovered) {
            if (this.clickSound.isReady()) {
                this.clickSound.play();
            }
        
            this.onClick();
            mouse.clicked = false;
        }
    }

    /**
     * Checks mouse hover state
     */
    isMouseOver(mouse) {
        if (mouse == undefined){
            return false;
        }
        return (
            mouse.x >= this.x &&
            mouse.x <= this.x + this.width &&
            mouse.y >= this.y &&
            mouse.y <= this.y + this.height
        );
    }

    /**
     * Draws button and text
     */
    draw(ctx) {
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
        ctx.fillStyle = "white";
        ctx.font = "60px 'Mountains of Christmas'";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(this.text, this.x + this.width / 2, this.y + this.height / 2);
    }
}