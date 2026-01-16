'use client';

import { useEffect, useState, useRef } from 'react';

type AnimationState = 'loading' | 'hammer' | 'break' | 'debris' | 'fade' | 'done';
type BlockState = 'intact' | 'cracked' | 'broken';

interface IntroOverlayProps {
    onHammerHit?: () => void;
    onBlockBreak?: () => void;
}

const SPRITE_SCALE = 4;
const BLOCK_SCALE = 3;

// Animation timing (in ms)
// 
// Dev Notes: To adjust intro duration, modify these constants.
// Current total: HAMMER (1200) + CRACK (200) + BREAK (300) + DEBRIS (800) + FADE (500) = 3000ms (3.0s)
// Target: 2.5-3.5 seconds for snappy feel without being rushed
// - HAMMER_DURATION: Main hammering loop (keep >= 1s for impact)
// - CRACK_DELAY + BREAK_DELAY: Quick block transitions (500ms total is good)
// - DEBRIS_DURATION: Falling particles (adjust for visual satisfaction)
// - FADE_DURATION: Smooth reveal (500ms is standard)
// - REDUCED_MOTION_FADE: Quick fade for accessibility (keep < 500ms)
const TIMING = {
    PRELOAD_TIMEOUT: 2000,
    HAMMER_DURATION: 1200,
    HAMMER_HIT_INTERVAL: 400,
    CRACK_DELAY: 200,
    BREAK_DELAY: 300,
    DEBRIS_DURATION: 800,
    FADE_DURATION: 500,
    REDUCED_MOTION_FADE: 300,
};

// Sprite paths
const SPRITES = {
    HAMMER: '/sprites/bob_hammer.png',
    BLOCK_INTACT: '/sprites/block_intact.png',
    BLOCK_CRACKED: '/sprites/block_cracked.png',
    BLOCK_BROKEN: '/sprites/block_broken.png',
};

export default function IntroOverlay({ onHammerHit, onBlockBreak }: IntroOverlayProps) {
    const [state, setState] = useState<AnimationState>('loading');
    const [blockState, setBlockState] = useState<BlockState>('intact');
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

    const timersRef = useRef<NodeJS.Timeout[]>([]);
    const hitCountRef = useRef(0);

    // Check for reduced motion preference
    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        setPrefersReducedMotion(mediaQuery.matches);

        const handleChange = (e: MediaQueryListEvent) => {
            setPrefersReducedMotion(e.matches);
        };

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    // Preload images
    useEffect(() => {
        const imageSrcs = Object.values(SPRITES);
        let loadedCount = 0;
        const images: HTMLImageElement[] = [];

        const handleImageLoad = () => {
            loadedCount++;
            if (loadedCount === imageSrcs.length) {
                setImagesLoaded(true);
            }
        };

        const handleImageError = () => {
            // Silent fail - proceed anyway
            loadedCount++;
            if (loadedCount === imageSrcs.length) {
                setImagesLoaded(true);
            }
        };

        imageSrcs.forEach((src) => {
            const img = new Image();
            img.onload = handleImageLoad;
            img.onerror = handleImageError;
            img.src = src;
            images.push(img);
        });

        // Fallback timeout - don't wait forever
        const fallbackTimer = setTimeout(() => {
            if (!imagesLoaded) {
                setImagesLoaded(true);
            }
        }, TIMING.PRELOAD_TIMEOUT);

        return () => {
            clearTimeout(fallbackTimer);
            images.forEach((img) => {
                img.onload = null;
                img.onerror = null;
            });
        };
    }, []);

    // State machine
    useEffect(() => {
        // Wait for images before starting
        if (!imagesLoaded) return;

        // Reduced motion path - skip to fade immediately
        if (prefersReducedMotion) {
            setState('fade');
            const timer = setTimeout(() => {
                setState('done');
            }, TIMING.REDUCED_MOTION_FADE);
            timersRef.current.push(timer);
            return;
        }

        // Normal animation sequence
        const createTimer = (callback: () => void, delay: number) => {
            const timer = setTimeout(callback, delay);
            timersRef.current.push(timer);
            return timer;
        };

        if (state === 'loading') {
            setState('hammer');

            // Hammer hits at intervals
            const hitInterval = setInterval(() => {
                hitCountRef.current++;
                onHammerHit?.();
            }, TIMING.HAMMER_HIT_INTERVAL);

            // Transition to break after hammer duration
            createTimer(() => {
                clearInterval(hitInterval);
                setState('break');
            }, TIMING.HAMMER_DURATION);

            return () => clearInterval(hitInterval);
        }

        if (state === 'hammer') {
            // Already handled in loading transition
        }

        if (state === 'break') {
            // Crack the block
            createTimer(() => {
                setBlockState('cracked');
            }, TIMING.CRACK_DELAY);

            // Break the block
            createTimer(() => {
                setBlockState('broken');
                onBlockBreak?.();
            }, TIMING.CRACK_DELAY + TIMING.BREAK_DELAY);

            // Transition to debris
            createTimer(() => {
                setState('debris');
            }, TIMING.CRACK_DELAY + TIMING.BREAK_DELAY + 100);
        }

        if (state === 'debris') {
            createTimer(() => {
                setState('fade');
            }, TIMING.DEBRIS_DURATION);
        }

        if (state === 'fade') {
            createTimer(() => {
                setState('done');
            }, TIMING.FADE_DURATION);
        }
    }, [state, imagesLoaded, prefersReducedMotion, onHammerHit, onBlockBreak]);

    // Cleanup all timers on unmount
    useEffect(() => {
        return () => {
            timersRef.current.forEach(clearTimeout);
            timersRef.current = [];
        };
    }, []);

    // Don't render when done
    if (state === 'done') {
        return null;
    }

    const isVisible = state !== 'fade';
    const showDebris = state === 'debris' || state === 'fade';
    const shouldShake = state === 'break' && blockState === 'broken';

    return (
        <div
            className={`fixed inset-0 z-50 flex items-center justify-center bg-black transition-opacity duration-500 ${state === 'fade' ? 'opacity-0' : 'opacity-100'
                } ${isVisible ? 'pointer-events-all' : 'pointer-events-none'}`}
            style={{
                transitionDuration: state === 'fade'
                    ? prefersReducedMotion
                        ? `${TIMING.REDUCED_MOTION_FADE}ms`
                        : `${TIMING.FADE_DURATION}ms`
                    : '0ms',
            }}
        >
            {/* Scanlines effect */}
            <div className="absolute inset-0 scanlines pointer-events-none" />

            {/* Animation container */}
            <div className={`relative ${shouldShake ? 'screen-shake' : ''}`}>
                {/* Character sprite - only show during hammer phase */}
                {state === 'hammer' && (
                    <div
                        className="absolute pixel-sprite hammer-animate"
                        style={{
                            width: `${64 * SPRITE_SCALE}px`,
                            height: `${64 * SPRITE_SCALE}px`,
                            top: '-80px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                        }}
                    >
                        <div
                            className="w-full h-full pixel-crisp"
                            style={{
                                backgroundImage: `url('${SPRITES.HAMMER}')`,
                                backgroundSize: '800% 100%',
                                backgroundPosition: '0 0',
                                imageRendering: 'pixelated',
                            }}
                        />
                    </div>
                )}

                {/* Block */}
                {blockState !== 'broken' && (
                    <div
                        className="pixel-sprite"
                        style={{
                            width: `${64 * BLOCK_SCALE}px`,
                            height: `${64 * BLOCK_SCALE}px`,
                        }}
                    >
                        <img
                            src={blockState === 'intact' ? SPRITES.BLOCK_INTACT : SPRITES.BLOCK_CRACKED}
                            alt=""
                            className="w-full h-full pixel-crisp"
                            style={{ imageRendering: 'pixelated' }}
                        />
                    </div>
                )}

                {/* Debris particles */}
                {showDebris && (
                    <div className="absolute inset-0">
                        {Array.from({ length: 10 }).map((_, i) => (
                            <div
                                key={i}
                                className="debris-particle absolute bg-gray-600 pixel-crisp"
                                style={{
                                    width: '8px',
                                    height: '8px',
                                    left: `${50 + (i % 5 - 2) * 20}%`,
                                    top: '50%',
                                    animationDelay: `${i * 80}ms`,
                                    animationDuration: `${TIMING.DEBRIS_DURATION}ms`,
                                }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
