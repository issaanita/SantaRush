/**
 * BackgroundMusic Handles looping background music and pause/resume controls
 */
class BackgroundMusic extends Sprite {
    constructor(path, { loop = false } = {}, started) {
        super();
        this.sound = new SoundManager(path, { loop });
        this.started = started;
        this.isPlaying = false;
    }

    /**
     * Controls background music playback
     */
    update(sprites,keys) {
        if (this.sound.isReady() && !this.isPlaying) {
            this.sound.play();
            this.isPlaying = true;
            this.started = true;
        }
        return false;
    }

    /**
     * Stops playback completely
     */
    stop() {
        this.sound.stop();
        this.isPlaying = false;
        this.started=false;
        return false;
    }
    draw(ctx) { }
}