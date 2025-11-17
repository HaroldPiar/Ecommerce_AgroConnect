import { TransporterAssignments } from "./TransporterAssignments";
import { Truck } from "lucide-react";

interface TransporterDashboardProps {
  user: { name: string; email: string };
  onLogout: () => void;
}

export function TransporterDashboard({ user, onLogout }: TransporterDashboardProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Truck className="h-5 w-5" />
            <h2>Panel de Transportista</h2>
          </div>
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
          <h1>Bienvenido, {user.name.split(' ')[0]}</h1>
          <p className="text-muted-foreground">
            Gestiona tus asignaciones de entrega
          </p>
        </div>

        <TransporterAssignments />
      </main>
    </div>
  );
}
