import { Heart, ShoppingCart } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Badge } from "../ui/badge";
import { Product } from "../../types";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { toast } from "sonner@2.0.3";

interface BuyerFavoritesProps {
  favorites: Product[];
  onToggleFavorite: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function BuyerFavorites({
  favorites,
  onToggleFavorite,
  onAddToCart,
}: BuyerFavoritesProps) {
  const handleRemoveFavorite = (product: Product) => {
    onToggleFavorite(product);
    toast.success("Eliminado de favoritos");
  };

  const handleAddToCart = (product: Product) => {
    if (!product.inStock) {
      toast.error("Este producto no está disponible");
      return;
    }
    onAddToCart(product);
    toast.success("Agregado al carrito");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>Productos Favoritos</h2>
        <p className="text-muted-foreground">
          Tus productos guardados ({favorites.length})
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="flex min-h-[400px] items-center justify-center text-center">
          <div>
            <Heart className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
            <p className="text-muted-foreground">
              No tienes productos favoritos
            </p>
            <p className="text-muted-foreground">
              Explora el catálogo y guarda tus favoritos
            </p>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favorites.map((product) => (
            <Card key={product.id} className="overflow-hidden">
              <div className="relative aspect-square overflow-hidden bg-muted">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
                <button
                  onClick={() => handleRemoveFavorite(product)}
                  className="absolute right-2 top-2 rounded-full bg-background/80 p-2 backdrop-blur transition-colors hover:bg-background"
                >
                  <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                </button>
              </div>
              <CardContent className="p-4">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h4 className="line-clamp-1">{product.name}</h4>
                  <Badge variant="secondary">{product.category}</Badge>
                </div>
                <p className="mb-2 line-clamp-2 text-muted-foreground">
                  {product.description}
                </p>
                <div className="mb-2 text-muted-foreground">
                  📍 {product.location}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-primary">
                    ${product.price.toFixed(2)}/{product.unit}
                  </span>
                  {!product.inStock && (
                    <Badge variant="destructive">Agotado</Badge>
                  )}
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button
                  className="w-full"
                  onClick={() => handleAddToCart(product)}
                  disabled={!product.inStock}
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Agregar al Carrito
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
