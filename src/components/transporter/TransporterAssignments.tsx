import { MapPin, Calendar, DollarSign, Check, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { MOCK_ASSIGNMENTS } from "../../data/mockData";
import { toast } from "sonner@2.0.3";

export function TransporterAssignments() {
  const handleAccept = (assignmentId: string) => {
    toast.success("Asignación aceptada exitosamente");
  };

  const handleReject = (assignmentId: string) => {
    toast.success("Asignación rechazada");
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline">Pendiente</Badge>;
      case "accepted":
        return <Badge className="bg-blue-600">Aceptada</Badge>;
      case "rejected":
        return <Badge variant="destructive">Rechazada</Badge>;
      case "in_transit":
        return <Badge className="bg-orange-600">En tránsito</Badge>;
      case "delivered":
        return <Badge className="bg-green-600">Entregada</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>Asignaciones Automáticas</h2>
        <p className="text-muted-foreground">
          Revisa y acepta tus asignaciones de entrega
        </p>
      </div>

      <div className="grid gap-4">
        {MOCK_ASSIGNMENTS.map((assignment) => (
          <Card key={assignment.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="flex items-center gap-2">
                  Orden #{assignment.orderId.toUpperCase()}
                </CardTitle>
                {getStatusBadge(assignment.status)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="mb-2">Producto</h4>
                  <p className="text-muted-foreground">{assignment.product}</p>
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-4 w-4 text-green-600" />
                    <div className="flex-1">
                      <p className="text-muted-foreground">Punto de recogida</p>
                      <p>{assignment.pickupLocation}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-4 w-4 text-red-600" />
                    <div className="flex-1">
                      <p className="text-muted-foreground">Punto de entrega</p>
                      <p>{assignment.deliveryLocation}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="mt-1 h-4 w-4 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="text-muted-foreground">Fecha programada</p>
                      <p>
                        {new Date(assignment.scheduledDate).toLocaleDateString('es-CO', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <DollarSign className="mt-1 h-4 w-4 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="text-muted-foreground">Pago por servicio</p>
                      <p className="text-primary">${assignment.payment.toFixed(2)}</p>
                    </div>
                  </div>
                </div>

                {assignment.status === "pending" && (
                  <div className="flex gap-2 pt-4">
                    <Button
                      className="flex-1 bg-green-600 hover:bg-green-700"
                      onClick={() => handleAccept(assignment.id)}
                    >
                      <Check className="mr-2 h-4 w-4" />
                      Aceptar Asignación
                    </Button>
                    <Button
                      variant="destructive"
                      className="flex-1"
                      onClick={() => handleReject(assignment.id)}
                    >
                      <X className="mr-2 h-4 w-4" />
                      Rechazar
                    </Button>
                  </div>
                )}

                {assignment.status === "accepted" && (
                  <Button className="w-full">
                    Iniciar Entrega
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {MOCK_ASSIGNMENTS.length === 0 && (
        <div className="flex min-h-[400px] items-center justify-center text-muted-foreground">
          No tienes asignaciones en este momento
        </div>
      )}
    </div>
  );
}
