import { ShoppingCart, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

export default function Header({ cartCount, onCartClick }: HeaderProps) {
  const [location, setLocation] = useLocation();
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-border">
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <span className="text-xl text-primary-foreground font-heading">🍔</span>
          </div>
          <div>
            <h1 className="font-heading text-xl text-foreground">JG Hamburgueria</h1>
            <p className="text-xs text-muted-foreground">Artesanal</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => setLocation('/')}
            className={`text-sm font-medium transition-colors ${
              location === '/' ? 'text-primary' : 'text-foreground hover:text-primary'
            }`}
          >
            Cardápio
          </button>
          <button
            onClick={() => setLocation('/sobre')}
            className={`text-sm font-medium transition-colors ${
              location === '/sobre' ? 'text-primary' : 'text-foreground hover:text-primary'
            }`}
          >
            Sobre
          </button>
          <button
            onClick={() => setLocation('/entrega')}
            className={`text-sm font-medium transition-colors ${
              location === '/entrega' ? 'text-primary' : 'text-foreground hover:text-primary'
            }`}
          >
            Entrega
          </button>
          <button
            onClick={() => setLocation('/contato')}
            className={`text-sm font-medium transition-colors ${
              location === '/contato' ? 'text-primary' : 'text-foreground hover:text-primary'
            }`}
          >
            Contato
          </button>
        </nav>

        {/* Cart Button */}
        <div className="flex items-center gap-4">
          <Button
            size="lg"
            variant="outline"
            className="relative"
            onClick={onCartClick}
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Button>
          <Button
            size="lg"
            variant="ghost"
            className="md:hidden"
            onClick={() => setLocation('/')}
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
