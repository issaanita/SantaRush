class Sprite {
    constructor(game = null) {
        this.game = game;
    }

    get collisionWidth() {
        return this.width * (this.scale ?? 1);
    }

    get collisionHeight() {
        return this.height * (this.scale ?? 1);
    }

    isCollidingWith(sprite) {
        return (
            this.x < sprite.x + sprite.collisionWidth &&
            this.x + this.collisionWidth > sprite.x &&
            this.y < sprite.y + sprite.collisionHeight &&
            this.y + this.collisionHeight > sprite.y
        );
    }

    isMouseOver(mouse) {
        return (
            mouse.x >= this.x &&
            mouse.x <= this.x + this.width &&
            mouse.y >= this.y &&
            mouse.y <= this.y + this.height
        );
    }

    update() {
        return false;
    }

    draw(ctx) {}
}