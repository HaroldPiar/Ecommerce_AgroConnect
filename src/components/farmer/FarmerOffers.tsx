import { Check, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { MOCK_OFFERS } from "../../data/mockData";
import { toast } from "sonner@2.0.3";

export function FarmerOffers() {
  // Filter offers for current farmer
  const myOffers = MOCK_OFFERS.filter((o) => o.farmerId === "farmer1" || o.farmerId === "farmer3");

  const handleAcceptOffer = (offerId: string) => {
    toast.success("Oferta aceptada exitosamente");
  };

  const handleRejectOffer = (offerId: string) => {
    toast.success("Oferta rechazada");
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline">Pendiente</Badge>;
      case "accepted":
        return <Badge className="bg-green-600">Aceptada</Badge>;
      case "rejected":
        return <Badge variant="destructive">Rechazada</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>Ofertas Recibidas</h2>
        <p className="text-muted-foreground">
          Revisa y gestiona las ofertas de los compradores
        </p>
      </div>

      <div className="grid gap-4">
        {myOffers.map((offer) => (
          <Card key={offer.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="mb-2">{offer.productName}</CardTitle>
                  <p className="text-muted-foreground">
                    Comprador: {offer.buyerName}
                  </p>
                </div>
                {getStatusBadge(offer.status)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Cantidad solicitada:</span>
                    <span>{offer.quantity} kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Precio ofertado:</span>
                    <span className="text-primary">${offer.offerPrice.toFixed(2)}/kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total de la oferta:</span>
                    <span>${(offer.quantity * offer.offerPrice).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Fecha:</span>
                    <span>{new Date(offer.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                {offer.message && (
                  <div className="rounded-lg bg-muted p-3">
                    <p className="text-muted-foreground">
                      <strong>Mensaje del comprador:</strong><br />
                      {offer.message}
                    </p>
                  </div>
                )}

                {offer.status === "pending" && (
                  <div className="flex gap-2">
                    <Button
                      className="flex-1 bg-green-600 hover:bg-green-700"
                      onClick={() => handleAcceptOffer(offer.id)}
                    >
                      <Check className="mr-2 h-4 w-4" />
                      Aceptar Oferta
                    </Button>
                    <Button
                      variant="destructive"
                      className="flex-1"
                      onClick={() => handleRejectOffer(offer.id)}
                    >
                      <X className="mr-2 h-4 w-4" />
                      Rechazar
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {myOffers.length === 0 && (
        <div className="flex min-h-[400px] items-center justify-center text-muted-foreground">
          No has recibido ofertas todavía
        </div>
      )}
    </div>
  );
}
