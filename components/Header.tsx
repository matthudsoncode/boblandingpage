import Link from "next/link";
import SoundToggle from "./SoundToggle";

const outboundLinks = [
    { href: "https://github.com/matthudsoncode", label: "GitHub" },
    { href: "https://www.instagram.com/mattthewhudson/", label: "Instagram" },
];

interface HeaderProps {
    muted: boolean;
    onSoundToggle: () => void;
}

export default function Header({ muted, onSoundToggle }: HeaderProps) {
    return (
        <header className="w-full py-6 px-4 border-b-2 border-[var(--border-pixel)]">
            <div className="max-w-7xl mx-auto flex justify-between items-center gap-4 flex-wrap">
                <Link href="/" className="text-sm md:text-base hover:opacity-70 transition-opacity">
                    Bob.The.Buildas
                </Link>
                <nav className="flex gap-4 md:gap-6 text-xs md:text-sm items-center">
                    {outboundLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:opacity-70 transition-opacity"
                        >
                            {link.label}
                        </a>
                    ))}
                    <SoundToggle muted={muted} onToggle={onSoundToggle} />
                </nav>
            </div>
        </header>
    );
}
