/**
 * SoundManager to manage Audio and play/stop control
 */
class SoundManager {
    constructor(url, { loop = false } = {}) {
        this.audio = new Audio(url);
        this.audio.loop = loop;
        this.isPlaying = false;
        this.wasPlaying = false;
    }

    /**
     * Checks if audio is loaded and ready to play
     */
    isReady() {
        return this.audio.readyState >= 2;
    }

    /** Starts audio playback*/
    play() {
        this.audio.play().catch(() => {});
        this.isPlaying = true;
    }

    /** Stops audio playback*/
    pause() {
        if (this.isPlaying) {
            this.wasPlaying = true;
            this.audio.pause();
            this.isPlaying = false;
        }
    }

    /** Resumes audio playback*/
    resume() { 
        if (this.wasPlaying) { 
            this.audio.play().catch(() => {});
            this.isPlaying = true; this.wasPlaying = false;
        }
    }

    /** Stops and resets audio playback*/
    stop() {
        this.pause();
        this.wasPlaying = false;
        this.audio.currentTime = 0;
    }
}

/**
 * StopBGMusic class: A Utility class that stops all background music when changing levels
 */
class StopBGMusic extends Sprite {
    constructor() {
        super();
    }
    update(sprites) {
        sprites.forEach(s => {
            if (s instanceof BackgroundMusic && s.sound){
                s.sound.stop();
            }
        });
        return false;
    }    
    draw(ctx) {
    }
}