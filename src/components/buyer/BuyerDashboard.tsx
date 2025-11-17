import { useState } from "react";
import { BuyerCatalog } from "./BuyerCatalog";
import { BuyerOffers } from "./BuyerOffers";
import { BuyerPurchaseHistory } from "./BuyerPurchaseHistory";
import { BuyerFavorites } from "./BuyerFavorites";
import { ShoppingCart, Heart, FileText, PackageSearch } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Product, CartItem as CartItemType } from "../../types";

interface BuyerDashboardProps {
  user: { name: string; email: string };
  onLogout: () => void;
}

export function BuyerDashboard({ user, onLogout }: BuyerDashboardProps) {
  const [cartItems, setCartItems] = useState<CartItemType[]>([]);
  const [favorites, setFavorites] = useState<Product[]>([]);

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
          farmerId: product.farmerId,
          farmerName: product.farmerName,
        },
      ];
    });
  };

  const handleToggleFavorite = (product: Product) => {
    setFavorites((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between px-4">
          <h2>Panel de Comprador</h2>
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground">{user.name}</span>
            <button
              onClick={onLogout}
              className="text-primary hover:underline"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      <main className="container px-4 py-6">
        <Tabs defaultValue="catalog" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4">
            <TabsTrigger value="catalog" className="gap-2">
              <PackageSearch className="h-4 w-4" />
              Catálogo
            </TabsTrigger>
            <TabsTrigger value="favorites" className="gap-2">
              <Heart className="h-4 w-4" />
              Favoritos
            </TabsTrigger>
            <TabsTrigger value="offers" className="gap-2">
              <ShoppingCart className="h-4 w-4" />
              Mis Ofertas
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2">
              <FileText className="h-4 w-4" />
              Historial
            </TabsTrigger>
          </TabsList>

          <TabsContent value="catalog" className="space-y-4">
            <BuyerCatalog
              onAddToCart={handleAddToCart}
              onToggleFavorite={handleToggleFavorite}
              favorites={favorites}
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          </TabsContent>

          <TabsContent value="favorites">
            <BuyerFavorites
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={handleAddToCart}
            />
          </TabsContent>

          <TabsContent value="offers">
            <BuyerOffers />
          </TabsContent>

          <TabsContent value="history">
            <BuyerPurchaseHistory />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
