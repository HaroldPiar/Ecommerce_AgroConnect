import { useState, useMemo } from "react";
import { Search, Heart, ShoppingCart as ShoppingCartIcon, Filter } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import { Product, CartItem } from "../../types";
import { MOCK_PRODUCTS } from "../../data/mockData";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { ProductDetailModal } from "./ProductDetailModal";
import { ShoppingCart } from "./ShoppingCart";
import { MakeOfferModal } from "./MakeOfferModal";
import { toast } from "sonner@2.0.3";

interface BuyerCatalogProps {
  onAddToCart: (product: Product) => void;
  onToggleFavorite: (product: Product) => void;
  favorites: Product[];
  cartItems: CartItem[];
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
}

export function BuyerCatalog({ onAddToCart, onToggleFavorite, favorites, cartItems, setCartItems }: BuyerCatalogProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [offerProduct, setOfferProduct] = useState<Product | null>(null);

  const categories = ["All", ...Array.from(new Set(MOCK_PRODUCTS.map(p => p.category)))];
  const locations = ["All", ...Array.from(new Set(MOCK_PRODUCTS.map(p => p.location)))];

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === "All" || product.category === categoryFilter;
      const matchesLocation = locationFilter === "All" || product.location === locationFilter;
      return matchesSearch && matchesCategory && matchesLocation;
    });
  }, [searchQuery, categoryFilter, locationFilter]);

  const isFavorite = (productId: string) => {
    return favorites.some((p) => p.id === productId);
  };

  const handleAddToCart = (product: Product) => {
    if (!product.inStock) {
      toast.error("Este producto no está disponible");
      return;
    }
    onAddToCart(product);
    toast.success("Agregado al carrito");
  };

  const handleToggleFavorite = (product: Product) => {
    onToggleFavorite(product);
    toast.success(isFavorite(product.id) ? "Eliminado de favoritos" : "Agregado a favoritos");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2>Catálogo de Productos</h2>
        <Button onClick={() => setIsCartOpen(true)} variant="outline" className="gap-2">
          <ShoppingCartIcon className="h-4 w-4" />
          Carrito ({cartItems.length})
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_auto_auto]">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar productos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-[180px]">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat === "All" ? "Todas las categorías" : cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={locationFilter} onValueChange={setLocationFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {locations.map((loc) => (
              <SelectItem key={loc} value={loc}>
                {loc === "All" ? "Todas las ubicaciones" : loc}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <Card key={product.id} className="overflow-hidden">
            <div
              className="cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="relative aspect-square overflow-hidden bg-muted">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform hover:scale-105"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleFavorite(product);
                  }}
                  className="absolute right-2 top-2 rounded-full bg-background/80 p-2 backdrop-blur transition-colors hover:bg-background"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      isFavorite(product.id) ? "fill-red-500 text-red-500" : ""
                    }`}
                  />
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
                  <span className="text-primary">${product.price.toFixed(2)}/{product.unit}</span>
                  {!product.inStock && (
                    <Badge variant="destructive">Agotado</Badge>
                  )}
                </div>
                <div className="mt-1 text-muted-foreground">
                  Por: {product.farmerName}
                </div>
              </CardContent>
            </div>
            <CardFooter className="flex gap-2 p-4 pt-0">
              <Button
                className="flex-1"
                onClick={() => handleAddToCart(product)}
                disabled={!product.inStock}
              >
                <ShoppingCartIcon className="mr-2 h-4 w-4" />
                Agregar
              </Button>
              <Button
                variant="outline"
                onClick={() => setOfferProduct(product)}
                disabled={!product.inStock}
              >
                Ofertar
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="flex min-h-[400px] items-center justify-center text-muted-foreground">
          No se encontraron productos. Intenta ajustar los filtros.
        </div>
      )}

      <ProductDetailModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleFavorite={handleToggleFavorite}
        isFavorite={selectedProduct ? isFavorite(selectedProduct.id) : false}
        onMakeOffer={() => {
          if (selectedProduct) {
            setOfferProduct(selectedProduct);
            setSelectedProduct(null);
          }
        }}
      />

      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        setItems={setCartItems}
      />

      <MakeOfferModal
        product={offerProduct}
        isOpen={!!offerProduct}
        onClose={() => setOfferProduct(null)}
      />
    </div>
  );
}
