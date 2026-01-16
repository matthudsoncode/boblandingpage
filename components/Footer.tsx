const outboundLinks = [
    { href: "https://github.com/matthudsoncode", label: "GitHub" },
    { href: "https://www.instagram.com/mattthewhudson/", label: "Instagram" },
];

export default function Footer() {
    return (
        <footer className="w-full py-6 px-4 border-t-2 border-[var(--border-pixel)] mt-12">
            <div className="max-w-7xl mx-auto flex justify-center items-center gap-6 flex-wrap">
                <nav className="flex gap-4 md:gap-6 text-xs md:text-sm">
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
                </nav>
            </div>
        </footer>
    );
}
