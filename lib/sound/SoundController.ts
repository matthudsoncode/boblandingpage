/**
 * SoundController - Thin wrapper around HTMLAudioElement
 * Handles auto-try, silent failures, and retry logic for sound playback.
 * 
 * Features:
 * - Safe construction (SSR-safe)
 * - Auto-try with silent failure on autoplay block
 * - Retry on user interaction (toggle)
 * - Mute state management (session-only)
 * - Volume control
 */

type SoundMap = Record<string, string>;

const DEFAULT_VOLUME = 0.4;

export class SoundController {
    private sounds: Map<string, HTMLAudioElement | null> = new Map();
    private muted: boolean = true;
    private initialized: boolean = false;

    constructor(private soundPaths: SoundMap) {
        // SSR-safe: only initialize in browser
        if (typeof window === 'undefined') {
            return;
        }
        this.initialize();
    }

    private initialize(): void {
        if (this.initialized) return;

        try {
            // Preload all audio elements
            Object.entries(this.soundPaths).forEach(([name, path]) => {
                try {
                    const audio = new Audio(path);
                    audio.volume = DEFAULT_VOLUME;
                    audio.preload = 'auto';

                    // Silent error handling for missing files
                    audio.addEventListener('error', () => {
                        this.sounds.set(name, null);
                    });

                    this.sounds.set(name, audio);
                } catch (error) {
                    // Silent fail for individual sounds
                    this.sounds.set(name, null);
                }
            });

            this.initialized = true;
        } catch (error) {
            // Silent fail for entire initialization
            this.initialized = false;
        }
    }

    /**
     * Try to auto-play a sound (usually fails due to autoplay policy)
     * Returns true if successful, false if blocked
     */
    async tryAutoPlay(soundName: string): Promise<boolean> {
        if (this.muted) return false;

        const audio = this.sounds.get(soundName);
        if (!audio) return false;

        try {
            audio.currentTime = 0;
            await audio.play();
            return true;
        } catch (error) {
            // Autoplay blocked (expected in most browsers)
            return false;
        }
    }

    /**
     * Play a sound (no-op if muted or sound missing)
     */
    play(soundName: string): void {
        if (this.muted) return;

        const audio = this.sounds.get(soundName);
        if (!audio) return;

        try {
            audio.currentTime = 0;
            audio.play().catch(() => {
                // Silent fail if playback fails
            });
        } catch (error) {
            // Silent fail
        }
    }

    /**
     * Set mute state
     */
    setMuted(muted: boolean): void {
        this.muted = muted;

        // If unmuting, try to play a test sound to verify it works
        // (This is called from user interaction, so autoplay policy allows it)
    }

    /**
     * Get current mute state
     */
    isMuted(): boolean {
        return this.muted;
    }

    /**
     * Stop all currently playing sounds
     */
    stopAll(): void {
        this.sounds.forEach((audio) => {
            if (audio) {
                try {
                    audio.pause();
                    audio.currentTime = 0;
                } catch (error) {
                    // Silent fail
                }
            }
        });
    }

    /**
     * Set volume for all sounds (0.0 to 1.0)
     */
    setVolume(volume: number): void {
        const clampedVolume = Math.max(0, Math.min(1, volume));
        this.sounds.forEach((audio) => {
            if (audio) {
                audio.volume = clampedVolume;
            }
        });
    }
}
