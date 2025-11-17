import { Sprout, ShoppingCart, Truck, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

interface LandingProps {
  onNavigate: (page: "login" | "register" | "explore") => void;
}

export function Landing({ onNavigate }: LandingProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-background">
      <header className="border-b bg-background/80 backdrop-blur">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Sprout className="h-6 w-6 text-green-600" />
            <span>AgroConnect</span>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => onNavigate("login")}>
              Iniciar sesión
            </Button>
            <Button onClick={() => onNavigate("register")}>
              Registrarse
            </Button>
          </div>
        </div>
      </header>

      <main className="container px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-4">
            Conectamos Agricultores, Compradores y Transportistas
          </h1>
          <p className="mb-8 text-muted-foreground">
            La plataforma de logística que facilita el comercio de productos agrícolas colombianos
          </p>
          <div className="mb-16 flex flex-wrap justify-center gap-4">
            <Button size="lg" onClick={() => onNavigate("register")}>
              Comenzar ahora
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => onNavigate("explore")}>
              Explorar productos
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                    <Sprout className="h-6 w-6 text-green-600" />
                  </div>
                </div>
                <h3 className="mb-2">Para Agricultores</h3>
                <p className="text-muted-foreground">
                  Publica tus productos y recibe ofertas directas de compradores interesados
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                    <ShoppingCart className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <h3 className="mb-2">Para Compradores</h3>
                <p className="text-muted-foreground">
                  Encuentra productos frescos directamente de las fincas colombianas
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100">
                    <Truck className="h-6 w-6 text-orange-600" />
                  </div>
                </div>
                <h3 className="mb-2">Para Transportistas</h3>
                <p className="text-muted-foreground">
                  Recibe asignaciones automáticas y optimiza tus rutas de entrega
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
