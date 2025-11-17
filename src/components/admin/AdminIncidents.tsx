import { Ban, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { MOCK_INCIDENTS } from "../../data/mockData";
import { toast } from "sonner@2.0.3";

export function AdminIncidents() {
  const handleResolve = (incidentId: string) => {
    toast.success("Incidencia marcada como resuelta");
  };

  const handleBlockUser = (userId: string, userName: string) => {
    if (confirm(`¿Estás seguro de que deseas bloquear a ${userName}?`)) {
      toast.success(`Usuario ${userName} bloqueado exitosamente`);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "open":
        return <Badge variant="destructive">Abierta</Badge>;
      case "resolved":
        return <Badge className="bg-green-600">Resuelta</Badge>;
      case "closed":
        return <Badge variant="outline">Cerrada</Badge>;
      default:
        return null;
    }
  };

  const getTypeBadge = (type: string) => {
    const types: Record<string, string> = {
      fraud: "Fraude",
      quality: "Calidad",
      delivery: "Entrega",
      other: "Otro",
    };
    return <Badge variant="secondary">{types[type] || type}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>Gestión de Incidencias</h2>
        <p className="text-muted-foreground">
          Resuelve problemas reportados por los usuarios
        </p>
      </div>

      <div className="grid gap-4">
        {MOCK_INCIDENTS.map((incident) => (
          <Card key={incident.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="mb-2">
                    Incidencia #{incident.id.toUpperCase()}
                  </CardTitle>
                  <p className="text-muted-foreground">
                    Reportado por: {incident.reportedByName}
                  </p>
                </div>
                <div className="flex gap-2">
                  {getTypeBadge(incident.type)}
                  {getStatusBadge(incident.status)}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="mb-2">Descripción</h4>
                  <p className="text-muted-foreground">{incident.description}</p>
                </div>

                <div className="text-muted-foreground">
                  Reportado el:{" "}
                  {new Date(incident.createdAt).toLocaleDateString('es-CO', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>

                {incident.status === "open" && (
                  <div className="flex gap-2 pt-2">
                    <Button
                      className="flex-1 bg-green-600 hover:bg-green-700"
                      onClick={() => handleResolve(incident.id)}
                    >
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Marcar como Resuelta
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() =>
                        handleBlockUser(incident.reportedBy, incident.reportedByName)
                      }
                    >
                      <Ban className="mr-2 h-4 w-4" />
                      Bloquear Usuario
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {MOCK_INCIDENTS.length === 0 && (
        <div className="flex min-h-[400px] items-center justify-center text-muted-foreground">
          No hay incidencias reportadas
        </div>
      )}
    </div>
  );
}
