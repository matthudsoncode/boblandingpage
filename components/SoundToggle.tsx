interface SoundToggleProps {
    muted: boolean;
    onToggle: () => void;
}

export default function SoundToggle({ muted, onToggle }: SoundToggleProps) {
    return (
        <button
            onClick={onToggle}
            className="text-xs md:text-sm hover:opacity-70 transition-opacity px-2 py-1"
            aria-label={muted ? 'Enable sound' : 'Disable sound'}
            type="button"
        >
            {muted ? '🔇' : '🔊'}
        </button>
    );
}
