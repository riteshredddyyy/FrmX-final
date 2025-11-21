import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FileText, Send } from "lucide-react";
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
import { useToast } from "@/hooks/use-toast";

interface RFQButtonProps {
  productId: string;
  productName: string;
}

export function RFQButton({ productId, productName }: RFQButtonProps) {
  const [open, setOpen] = useState(false);
  const [quantity, setQuantity] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [specifications, setSpecifications] = useState("");
  const { toast } = useToast();

  const handleSubmit = () => {
    // In production, send RFQ to API
    console.log("RFQ submitted:", {
      productId,
      quantity,
      deliveryDate,
      specifications,
    });
    
    toast({
      title: "RFQ Submitted Successfully",
      description: `Your quote request for ${productName} has been sent. We'll respond within 24 hours.`,
    });
    
    // Reset form
    setQuantity("");
    setDeliveryDate("");
    setSpecifications("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="border-slate-300 hover:bg-slate-50 text-slate-900 font-medium">
          <FileText className="h-4 w-4 mr-2" />
          Request Quote
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-white border-slate-200 text-slate-900">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">Request for Quote (RFQ)</DialogTitle>
          <DialogDescription className="text-slate-600">
            Submit a formal quote request for {productName}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div>
            <label className="text-sm font-medium mb-2 block text-slate-900">Quantity (kg)</label>
            <Input
              type="number"
              placeholder="Enter required quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block text-slate-900">Required Delivery Date</label>
            <Input
              type="date"
              value={deliveryDate}
              onChange={(e) => setDeliveryDate(e.target.value)}
              className="bg-white border-slate-300 text-slate-900 focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block text-slate-900">Specifications</label>
            <Textarea
              placeholder="Quality requirements, packaging, certifications needed..."
              value={specifications}
              onChange={(e) => setSpecifications(e.target.value)}
              className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 min-h-[120px] focus:border-emerald-500"
            />
          </div>
          <Button 
            onClick={handleSubmit} 
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
            disabled={!quantity || !deliveryDate}
          >
            <Send className="h-4 w-4 mr-2" />
            Submit RFQ
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
