import { MenuItem } from '@/data/menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Star, X, ShoppingCart } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ProductModalProps {
  product: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: MenuItem) => void;
}

export default function ProductModal({ product, isOpen, onClose, onAddToCart }: ProductModalProps) {
  if (!product) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden p-0">
        <div className="flex flex-col h-full">
          {/* Header */}
          <DialogHeader className="flex flex-row items-center justify-between p-6 border-b border-border">
            <DialogTitle className="text-2xl font-heading">{product.name}</DialogTitle>
            <button
              onClick={onClose}
              className="rounded-full p-1 hover:bg-secondary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </DialogHeader>

          {/* Content */}
          <ScrollArea className="flex-1">
            <div className="p-6 space-y-6">
              {/* Image */}
              <div className="rounded-lg overflow-hidden h-64 bg-secondary">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Description */}
              <div>
                <h3 className="font-heading text-lg mb-2">Descrição</h3>
                <p className="text-foreground text-sm leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Rating */}
              <div className="bg-secondary rounded-lg p-4">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 fill-primary text-primary" />
                    <span className="text-2xl font-heading text-foreground">
                      {product.rating}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {product.reviews} avaliações
                    </p>
                  </div>
                </div>
              </div>

              {/* Comments */}
              <div>
                <h3 className="font-heading text-lg mb-4">Avaliações dos Clientes</h3>
                <div className="space-y-4">
                  {product.comments.map((comment, idx) => (
                    <div
                      key={idx}
                      className="border border-border rounded-lg p-4 hover:bg-secondary transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold text-foreground">{comment.author}</p>
                        <span className="text-xs text-muted-foreground">{comment.date}</span>
                      </div>
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < comment.rating
                                ? 'fill-primary text-primary'
                                : 'text-border'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-foreground">{comment.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price and Action */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="text-3xl font-heading text-primary">
                  R$ {product.price.toFixed(2)}
                </span>
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
                  onClick={() => {
                    onAddToCart(product);
                    onClose();
                  }}
                >
                  <ShoppingCart className="w-5 h-5" />
                  Adicionar ao Carrinho
                </Button>
              </div>
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}
