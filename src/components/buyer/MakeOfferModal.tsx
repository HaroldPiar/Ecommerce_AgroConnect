import { useState } from "react";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Product } from "../../types";
import { toast } from "sonner@2.0.3";

interface MakeOfferModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function MakeOfferModal({ product, isOpen, onClose }: MakeOfferModalProps) {
  const [quantity, setQuantity] = useState("");
  const [offerPrice, setOfferPrice] = useState("");
  const [message, setMessage] = useState("");

  if (!product) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Oferta enviada exitosamente");
    setQuantity("");
    setOfferPrice("");
    setMessage("");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Realizar Oferta - {product.name}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Precio actual</Label>
            <p className="text-muted-foreground">
              ${product.price.toFixed(2)} / {product.unit}
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quantity">Cantidad ({product.unit})</Label>
            <Input
              id="quantity"
              type="number"
              min="1"
              max={product.quantity}
              required
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder={`Máximo: ${product.quantity}`}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="offerPrice">Tu oferta (por {product.unit})</Label>
            <Input
              id="offerPrice"
              type="number"
              step="0.01"
              min="0.01"
              required
              value={offerPrice}
              onChange={(e) => setOfferPrice(e.target.value)}
              placeholder="$0.00"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Mensaje al agricultor (opcional)</Label>
            <Textarea
              id="message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ej: Necesito entrega en..."
            />
          </div>

          {quantity && offerPrice && (
            <div className="rounded-lg bg-muted p-3">
              <div className="flex justify-between">
                <span>Total estimado:</span>
                <span>
                  ${(parseFloat(quantity) * parseFloat(offerPrice)).toFixed(2)}
                </span>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit">Enviar Oferta</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
