import { useState } from 'react';
import { useTextSize } from '@/contexts/TextSizeContext';
import { Button } from '@/components/ui/button';
import { Menu, X, Volume2 } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { textSize, setTextSize } = useTextSize();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleTextSizeChange = (size: 'normal' | 'large' | 'extra-large') => {
    setTextSize(size);
  };

  return (
    <header className="bg-blue-900 text-white sticky top-0 z-50 shadow-lg">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:bg-blue-700 focus:p-2 focus:rounded">
        Skip to main content
      </a>

      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo/Title */}
          <div className="flex items-center gap-2">
            <Volume2 className="w-8 h-8" aria-hidden="true" />
            <h1 className="text-xl font-bold">
              <a href="/" className="hover:text-blue-200 transition-colors">
                Delta Production
              </a>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
            <a href="#about" className="hover:text-blue-200 transition-colors">
              About Us
            </a>
            <a href="#games" className="hover:text-blue-200 transition-colors">
              Our Games
            </a>
            <a href="#news" className="hover:text-blue-200 transition-colors">
              News
            </a>
            <a href="#donate" className="hover:text-blue-200 transition-colors">
              Donate
            </a>
            <a href="#contact" className="hover:text-blue-200 transition-colors">
              Contact
            </a>
          </nav>

          {/* Text Size Controls */}
          <div className="flex items-center gap-2" role="group" aria-label="Text size controls">
            <span className="text-sm font-semibold hidden sm:inline">Text Size:</span>
            <Button
              variant={textSize === 'normal' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleTextSizeChange('normal')}
              aria-pressed={textSize === 'normal'}
              className="text-xs"
            >
              A
            </Button>
            <Button
              variant={textSize === 'large' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleTextSizeChange('large')}
              aria-pressed={textSize === 'large'}
              className="text-sm font-bold"
            >
              A
            </Button>
            <Button
              variant={textSize === 'extra-large' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleTextSizeChange('extra-large')}
              aria-pressed={textSize === 'extra-large'}
              className="text-lg font-bold"
            >
              A
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-blue-800 rounded transition-colors"
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav
            id="mobile-menu"
            className="md:hidden mt-4 pb-4 border-t border-blue-800"
            aria-label="Mobile navigation"
          >
            <a
              href="#about"
              className="block py-2 hover:text-blue-200 transition-colors"
              onClick={closeMenu}
            >
              About Us
            </a>
            <a
              href="#games"
              className="block py-2 hover:text-blue-200 transition-colors"
              onClick={closeMenu}
            >
              Our Games
            </a>
            <a
              href="#news"
              className="block py-2 hover:text-blue-200 transition-colors"
              onClick={closeMenu}
            >
              News
            </a>
            <a
              href="#donate"
              className="block py-2 hover:text-blue-200 transition-colors"
              onClick={closeMenu}
            >
              Donate
            </a>
            <a
              href="#contact"
              className="block py-2 hover:text-blue-200 transition-colors"
              onClick={closeMenu}
            >
              Contact
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
