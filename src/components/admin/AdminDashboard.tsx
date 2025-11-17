import { AdminTransactions } from "./AdminTransactions";
import { AdminIncidents } from "./AdminIncidents";
import { BarChart3, AlertCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Card, CardContent } from "../ui/card";

interface AdminDashboardProps {
  user: { name: string; email: string };
  onLogout: () => void;
}

export function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between px-4">
          <h2>Panel de Administrador</h2>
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
        <div className="mb-6">
          <h1>Panel de Control</h1>
          <p className="text-muted-foreground">
            Monitorea transacciones e incidencias de la plataforma
          </p>
        </div>

        <div className="mb-6 grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-muted-foreground">Total Transacciones</p>
                <p className="text-primary">156</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-muted-foreground">Volumen Mensual</p>
                <p className="text-primary">$45,320.00</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-muted-foreground">Incidencias Abiertas</p>
                <p className="text-destructive">3</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="transactions" className="space-y-6">
          <TabsList>
            <TabsTrigger value="transactions" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              Transacciones
            </TabsTrigger>
            <TabsTrigger value="incidents" className="gap-2">
              <AlertCircle className="h-4 w-4" />
              Incidencias
            </TabsTrigger>
          </TabsList>

          <TabsContent value="transactions">
            <AdminTransactions />
          </TabsContent>

          <TabsContent value="incidents">
            <AdminIncidents />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
