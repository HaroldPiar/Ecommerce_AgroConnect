import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { MOCK_OFFERS } from "../../data/mockData";
import { Clock, CheckCircle, XCircle } from "lucide-react";

export function BuyerOffers() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline"><Clock className="mr-1 h-3 w-3" />Pendiente</Badge>;
      case "accepted":
        return <Badge className="bg-green-600"><CheckCircle className="mr-1 h-3 w-3" />Aceptada</Badge>;
      case "rejected":
        return <Badge variant="destructive"><XCircle className="mr-1 h-3 w-3" />Rechazada</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>Mis Ofertas</h2>
        <p className="text-muted-foreground">
          Seguimiento del estado de tus ofertas enviadas
        </p>
      </div>

      <div className="grid gap-4">
        {MOCK_OFFERS.map((offer) => (
          <Card key={offer.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="mb-2">{offer.productName}</CardTitle>
                  <p className="text-muted-foreground">
                    Agricultor: {MOCK_OFFERS.find(o => o.id === offer.id)?.farmerId}
                  </p>
                </div>
                {getStatusBadge(offer.status)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cantidad:</span>
                  <span>{offer.quantity} kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Precio ofertado:</span>
                  <span className="text-primary">${offer.offerPrice.toFixed(2)}/kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total:</span>
                  <span>${(offer.quantity * offer.offerPrice).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Fecha:</span>
                  <span>{new Date(offer.createdAt).toLocaleDateString()}</span>
                </div>
                {offer.message && (
                  <div className="mt-2 rounded-lg bg-muted p-3">
                    <p className="text-muted-foreground">Mensaje: {offer.message}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {MOCK_OFFERS.length === 0 && (
        <div className="flex min-h-[400px] items-center justify-center text-muted-foreground">
          No has realizado ofertas aún
        </div>
      )}
    </div>
  );
}
