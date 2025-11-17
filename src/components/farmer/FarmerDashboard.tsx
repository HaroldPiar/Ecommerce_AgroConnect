import { useState } from "react";
import { FarmerProducts } from "./FarmerProducts";
import { FarmerOffers } from "./FarmerOffers";
import { Package, Inbox, PlusCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Button } from "../ui/button";
import { PublishProductModal } from "./PublishProductModal";

interface FarmerDashboardProps {
  user: { name: string; email: string };
  onLogout: () => void;
}

export function FarmerDashboard({ user, onLogout }: FarmerDashboardProps) {
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between px-4">
          <h2>Panel de Agricultor</h2>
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
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1>Bienvenido, {user.name.split(' ')[0]}</h1>
            <p className="text-muted-foreground">
              Gestiona tus productos y ofertas
            </p>
          </div>
          <Button onClick={() => setIsPublishModalOpen(true)} className="gap-2">
            <PlusCircle className="h-4 w-4" />
            Publicar Producto
          </Button>
        </div>

        <Tabs defaultValue="products" className="space-y-6">
          <TabsList>
            <TabsTrigger value="products" className="gap-2">
              <Package className="h-4 w-4" />
              Mis Productos
            </TabsTrigger>
            <TabsTrigger value="offers" className="gap-2">
              <Inbox className="h-4 w-4" />
              Ofertas Recibidas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="products">
            <FarmerProducts />
          </TabsContent>

          <TabsContent value="offers">
            <FarmerOffers />
          </TabsContent>
        </Tabs>
      </main>

      <PublishProductModal
        isOpen={isPublishModalOpen}
        onClose={() => setIsPublishModalOpen(false)}
      />
    </div>
  );
}
