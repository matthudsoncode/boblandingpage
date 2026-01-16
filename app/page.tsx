'use client';

import { useRef, useCallback, useState, useEffect } from 'react';
import IntroOverlay from "@/components/IntroOverlay";
import ProjectsGrid from "@/components/ProjectsGrid";
import Header from "@/components/Header";
import { projects } from "@/data/projects";
import { SoundController } from "@/lib/sound/SoundController";

const SOUND_PATHS = {
    hammer: '/sfx/hammer.wav',
    break: '/sfx/break.wav',
};

export default function HomePage() {
    const [muted, setMuted] = useState(true);
    const soundControllerRef = useRef<SoundController | null>(null);

    // Initialize SoundController on mount
    useEffect(() => {
        soundControllerRef.current = new SoundController(SOUND_PATHS);

        return () => {
            soundControllerRef.current?.stopAll();
        };
    }, []);

    // Sound toggle handler
    const handleSoundToggle = useCallback(() => {
        const newMuted = !muted;
        setMuted(newMuted);
        soundControllerRef.current?.setMuted(newMuted);

        // If enabling sound, play test sound to verify it works
        // This is called from user interaction, so autoplay policy allows it
        if (!newMuted) {
            soundControllerRef.current?.play('hammer');
        }
    }, [muted]);

    // Callbacks for IntroOverlay
    const handleHammerHit = useCallback(() => {
        soundControllerRef.current?.play('hammer');
    }, []);

    const handleBlockBreak = useCallback(() => {
        soundControllerRef.current?.play('break');
    }, []);

    return (
        <>
            <Header muted={muted} onSoundToggle={handleSoundToggle} />

            <IntroOverlay
                onHammerHit={handleHammerHit}
                onBlockBreak={handleBlockBreak}
            />

            <div className="max-w-7xl mx-auto px-4 py-12">
                {/* Hero Section */}
                <section className="text-center py-16 md:py-24">
                    <h1 className="text-3xl md:text-5xl lg:text-6xl mb-6 leading-relaxed">
                        Bob.The.Buildas
                    </h1>
                    <p className="text-xs md:text-sm text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
                        Building fun projects, one pixel at a time
                    </p>
                </section>

                {/* Projects Section */}
                <section className="py-12">
                    <h2 className="text-2xl md:text-3xl mb-8 text-center">Projects</h2>
                    <ProjectsGrid projects={projects} />
                </section>
            </div>
        </>
    );
}
