import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Package, Calendar, DollarSign } from "lucide-react";

const MOCK_PURCHASES = [
  {
    id: "pur1",
    date: "2025-11-10",
    products: ["Tomates Frescos - 50kg", "Plátanos Verdes - 30kg"],
    total: 325.50,
    status: "delivered",
    farmer: "Juan Rodríguez",
  },
  {
    id: "pur2",
    date: "2025-11-05",
    products: ["Café Premium - 100kg"],
    total: 1500.00,
    status: "in_transit",
    farmer: "Carlos Mejía",
  },
  {
    id: "pur3",
    date: "2025-10-28",
    products: ["Papas Colombianas - 200kg"],
    total: 498.00,
    status: "delivered",
    farmer: "María González",
  },
];

export function BuyerPurchaseHistory() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "delivered":
        return <Badge className="bg-green-600">Entregado</Badge>;
      case "in_transit":
        return <Badge variant="outline">En tránsito</Badge>;
      case "processing":
        return <Badge>Procesando</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>Historial de Compras</h2>
        <p className="text-muted-foreground">
          Revisa tus compras anteriores
        </p>
      </div>

      <div className="grid gap-4">
        {MOCK_PURCHASES.map((purchase) => (
          <Card key={purchase.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Pedido #{purchase.id.toUpperCase()}
                </CardTitle>
                {getStatusBadge(purchase.status)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="mb-2">Productos:</h4>
                  <ul className="space-y-1">
                    {purchase.products.map((product, idx) => (
                      <li key={idx} className="text-muted-foreground">
                        • {product}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="grid gap-2">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {new Date(purchase.date).toLocaleDateString('es-CO', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <DollarSign className="h-4 w-4" />
                    Agricultor: {purchase.farmer}
                  </div>
                </div>

                <div className="flex justify-between border-t pt-4">
                  <span>Total pagado:</span>
                  <span className="text-primary">
                    ${purchase.total.toFixed(2)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {MOCK_PURCHASES.length === 0 && (
        <div className="flex min-h-[400px] items-center justify-center text-muted-foreground">
          No tienes compras registradas
        </div>
      )}
    </div>
  );
}
