import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { MOCK_TRANSACTIONS } from "../../data/mockData";

export function AdminTransactions() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-600">Completada</Badge>;
      case "pending":
        return <Badge variant="outline">Pendiente</Badge>;
      case "cancelled":
        return <Badge variant="destructive">Cancelada</Badge>;
      default:
        return null;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "purchase":
        return <Badge variant="secondary">Compra</Badge>;
      case "sale":
        return <Badge variant="secondary">Venta</Badge>;
      case "transport":
        return <Badge variant="secondary">Transporte</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>Gestión de Transacciones</h2>
        <p className="text-muted-foreground">
          Monitorea todas las transacciones de la plataforma
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead>Usuario</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Monto</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_TRANSACTIONS.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-mono">
                    {transaction.id.toUpperCase()}
                  </TableCell>
                  <TableCell>
                    {new Date(transaction.date).toLocaleDateString('es-CO')}
                  </TableCell>
                  <TableCell>{transaction.userName}</TableCell>
                  <TableCell>{getTypeBadge(transaction.type)}</TableCell>
                  <TableCell className="text-primary">
                    ${transaction.amount.toFixed(2)}
                  </TableCell>
                  <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="rounded-lg border p-4">
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <p className="text-muted-foreground">Total Transacciones</p>
            <p className="text-primary">{MOCK_TRANSACTIONS.length}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Total Monto</p>
            <p className="text-primary">
              $
              {MOCK_TRANSACTIONS.reduce(
                (sum, t) => sum + t.amount,
                0
              ).toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Promedio por Transacción</p>
            <p className="text-primary">
              $
              {(
                MOCK_TRANSACTIONS.reduce((sum, t) => sum + t.amount, 0) /
                MOCK_TRANSACTIONS.length
              ).toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
