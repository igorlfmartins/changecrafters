import Link from 'next/link';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tighter hover:text-gray-300 transition-colors">
          Changecrafters<span className="text-green-500">.</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="#manifesto" className="hover:text-green-400 transition-colors">
            Manifesto
          </Link>
          <Link href="#insights" className="hover:text-green-400 transition-colors">
            Insights & Podcast
          </Link>
          <Link href="#about" className="hover:text-green-400 transition-colors">
            About
          </Link>
          <Link href="#contact" className="px-5 py-2.5 bg-white text-black rounded-full hover:bg-gray-200 transition-colors font-semibold">
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  );
}
