import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MessageSquare } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Produce, Farm } from "@shared/schema";

interface BulkNegotiationButtonProps {
  product: Produce;
  quantity: number;
  farm: Farm | undefined;
}

export function BulkNegotiationButton({
  product,
  quantity,
  farm,
}: BulkNegotiationButtonProps) {
  const [open, setOpen] = useState(false);
  const [targetPrice, setTargetPrice] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = () => {
    // In production, send negotiation request to API
    console.log("Negotiation request:", {
      productId: product.id,
      quantity,
      targetPrice,
      notes,
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full bg-emerald-600 hover:bg-emerald-700" size="lg">
          <MessageSquare className="h-5 w-5 mr-2" />
          Negotiate Price
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-neutral-900 border-neutral-800 text-white">
        <DialogHeader>
          <DialogTitle>Price Negotiation</DialogTitle>
          <DialogDescription className="text-neutral-400">
            Submit your offer to {farm?.name} for {quantity} kg of {product.name}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Target Price (per kg)</label>
            <Input
              type="number"
              placeholder="Enter your target price"
              value={targetPrice}
              onChange={(e) => setTargetPrice(e.target.value)}
              className="bg-neutral-800 border-neutral-700"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Additional Notes</label>
            <Textarea
              placeholder="Include delivery timeline, payment terms, etc."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="bg-neutral-800 border-neutral-700 min-h-[100px]"
            />
          </div>
          <Button onClick={handleSubmit} className="w-full bg-emerald-600 hover:bg-emerald-700">
            Submit Offer
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
