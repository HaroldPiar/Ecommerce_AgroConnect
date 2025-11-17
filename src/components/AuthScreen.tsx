import { useState } from "react";
import { Sprout, ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Alert, AlertDescription } from "./ui/alert";
import { UserRole } from "../types";

interface AuthScreenProps {
  mode: "login" | "register";
  onBack: () => void;
  onSuccess: (email: string, role: UserRole) => void;
}

export function AuthScreen({ mode, onBack, onSuccess }: AuthScreenProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "buyer" as UserRole,
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation
    if (mode === "register" && !formData.name) {
      setError("Por favor ingresa tu nombre");
      return;
    }
    if (!formData.email || !formData.email.includes("@")) {
      setError("Por favor ingresa un correo válido");
      return;
    }
    if (!formData.password || formData.password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    // Simulate email already exists for demo
    if (mode === "register" && formData.email === "test@test.com") {
      setError("Este correo ya está registrado");
      return;
    }

    if (mode === "register") {
      setSuccess(true);
      setTimeout(() => {
        onSuccess(formData.email, formData.role);
      }, 2000);
    } else {
      // Login - use role from select or default to buyer
      onSuccess(formData.email, formData.role);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-background">
      <header className="border-b bg-background/80 backdrop-blur">
        <div className="container flex h-16 items-center px-4">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="ml-4 flex items-center gap-2">
            <Sprout className="h-6 w-6 text-green-600" />
            <span>AgroConnect</span>
          </div>
        </div>
      </header>

      <main className="container flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-8">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>
              {mode === "login" ? "Iniciar sesión" : "Crear cuenta"}
            </CardTitle>
            <CardDescription>
              {mode === "login"
                ? "Ingresa tus credenciales para acceder"
                : "Completa el formulario para registrarte"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {success ? (
              <Alert>
                <AlertDescription>
                  ¡Cuenta creada exitosamente! Se ha enviado un correo de verificación a {formData.email}
                </AlertDescription>
              </Alert>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                {mode === "register" && (
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre completo</Label>
                    <Input
                      id="name"
                      placeholder="Juan Pérez"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email">Correo electrónico</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="correo@ejemplo.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Contraseña</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role">Rol</Label>
                  <Select
                    value={formData.role}
                    onValueChange={(value: UserRole) =>
                      setFormData({ ...formData, role: value })
                    }
                  >
                    <SelectTrigger id="role">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="buyer">Comprador</SelectItem>
                      <SelectItem value="farmer">Agricultor</SelectItem>
                      <SelectItem value="transporter">Transportista</SelectItem>
                      <SelectItem value="admin">Administrador</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" className="w-full">
                  {mode === "login" ? "Iniciar sesión" : "Crear cuenta"}
                </Button>

                <p className="text-center text-muted-foreground">
                  {mode === "login" ? (
                    <>
                      ¿No tienes cuenta?{" "}
                      <button
                        type="button"
                        className="text-primary hover:underline"
                        onClick={onBack}
                      >
                        Regístrate
                      </button>
                    </>
                  ) : (
                    <>
                      ¿Ya tienes cuenta?{" "}
                      <button
                        type="button"
                        className="text-primary hover:underline"
                        onClick={onBack}
                      >
                        Inicia sesión
                      </button>
                    </>
                  )}
                </p>
              </form>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
