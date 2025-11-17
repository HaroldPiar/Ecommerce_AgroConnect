import { Star, Heart, ShoppingCart, MapPin } from "lucide-react";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Product } from "../../types";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onToggleFavorite: (product: Product) => void;
  isFavorite: boolean;
  onMakeOffer: () => void;
}

export function ProductDetailModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
  onToggleFavorite,
  isFavorite,
  onMakeOffer,
}: ProductDetailModalProps) {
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
              <div className="mb-2 flex items-baseline gap-2">
                <span className="text-primary">${product.price.toFixed(2)}</span>
                <span className="text-muted-foreground">/ {product.unit}</span>
              </div>
              <div className="text-muted-foreground">
                Disponible: {product.quantity} {product.unit}
              </div>
              {!product.inStock && (
                <Badge variant="destructive" className="mt-2">
                  Agotado
                </Badge>
              )}
            </div>

            <Separator />

            <div>
              <h4 className="mb-2">Descripción</h4>
              <p className="text-muted-foreground">{product.description}</p>
            </div>

            <div>
              <h4 className="mb-2">Información del Agricultor</h4>
              <div className="space-y-1 text-muted-foreground">
                <div>👨‍🌾 {product.farmerName}</div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {product.location}
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <h4>Características</h4>
              <ul className="list-inside list-disc space-y-1 text-muted-foreground">
                <li>Producto 100% colombiano</li>
                <li>Cosecha reciente</li>
                <li>Envío disponible</li>
                <li>Calidad garantizada</li>
              </ul>
            </div>

            <div className="mt-auto flex gap-2">
              <Button
                className="flex-1"
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                disabled={!product.inStock}
              >
                <ShoppingCart className="mr-2 h-4 w-4" />
                Agregar al Carrito
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => onToggleFavorite(product)}
              >
                <Heart
                  className={`h-4 w-4 ${
                    isFavorite ? "fill-red-500 text-red-500" : ""
                  }`}
                />
              </Button>
            </div>
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => {
                onMakeOffer();
                onClose();
              }}
              disabled={!product.inStock}
            >
              Realizar Oferta
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
