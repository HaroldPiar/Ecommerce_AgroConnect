import { useState } from "react";
import { Edit, Trash2, MoreVertical } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { MOCK_PRODUCTS } from "../../data/mockData";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { EditProductModal } from "./EditProductModal";
import { toast } from "sonner@2.0.3";

export function FarmerProducts() {
  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  
  // Filter products for current farmer (in real app, filter by farmerId)
  const myProducts = MOCK_PRODUCTS.filter((p) => p.farmerId === "farmer1");

  const handleDelete = (productId: string) => {
    if (confirm("¿Estás seguro de que deseas eliminar este producto?")) {
      toast.success("Producto eliminado exitosamente");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>Mis Productos</h2>
        <p className="text-muted-foreground">
          Gestiona tu catálogo de productos ({myProducts.length})
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {myProducts.map((product) => (
          <Card key={product.id} className="overflow-hidden">
            <div className="aspect-square overflow-hidden bg-muted">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>
            <CardContent className="p-4">
              <div className="mb-2 flex items-start justify-between gap-2">
                <h4 className="line-clamp-1">{product.name}</h4>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => setEditingProduct(product)}>
                      <Edit className="mr-2 h-4 w-4" />
                      Editar
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-destructive"
                      onClick={() => handleDelete(product.id)}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Eliminar
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="mb-2 flex items-center gap-2">
                <Badge variant="secondary">{product.category}</Badge>
                <Badge variant={product.inStock ? "default" : "destructive"}>
                  {product.inStock ? "Disponible" : "Agotado"}
                </Badge>
              </div>

              <p className="mb-2 line-clamp-2 text-muted-foreground">
                {product.description}
              </p>

              <div className="space-y-1 text-muted-foreground">
                <div>📍 {product.location}</div>
                <div>
                  Disponible: {product.quantity} {product.unit}
                </div>
                <div className="text-primary">
                  ${product.price.toFixed(2)}/{product.unit}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {myProducts.length === 0 && (
        <div className="flex min-h-[400px] items-center justify-center text-muted-foreground">
          No tienes productos publicados. ¡Publica tu primer producto!
        </div>
      )}

      <EditProductModal
        product={editingProduct}
        isOpen={!!editingProduct}
        onClose={() => setEditingProduct(null)}
      />
    </div>
  );
}
