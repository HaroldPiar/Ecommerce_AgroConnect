import { ShoppingCart, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Product } from "./ProductCard";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProductDetailProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export function ProductDetail({ product, isOpen, onClose, onAddToCart }: ProductDetailProps) {
  if (!product) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>{product.name}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="aspect-square overflow-hidden rounded-lg border bg-muted">
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-4">
            <div>
              <Badge>{product.category}</Badge>
              <div className="mt-2 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground"
                    }`}
                  />
                ))}
                <span className="ml-2 text-muted-foreground">
                  {product.rating.toFixed(1)}
                </span>
              </div>
            </div>

            <div>
              <p className="text-primary">${product.price.toFixed(2)}</p>
              {!product.inStock && (
                <Badge variant="destructive" className="mt-2">
                  Out of Stock
                </Badge>
              )}
            </div>

            <div>
              <h4>Description</h4>
              <p className="text-muted-foreground">{product.description}</p>
            </div>

            <div className="space-y-2">
              <h4>Features</h4>
              <ul className="list-inside list-disc space-y-1 text-muted-foreground">
                <li>Premium quality materials</li>
                <li>30-day money back guarantee</li>
                <li>Free shipping on orders over $50</li>
                <li>1-year warranty included</li>
              </ul>
            </div>

            <Button
              className="mt-auto"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              disabled={!product.inStock}
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add to Cart
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
