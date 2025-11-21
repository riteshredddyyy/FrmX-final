import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { FileText, Save } from "lucide-react";

interface ProcurementNotesProps {
  productId: string;
}

export function ProcurementNotes({ productId }: ProcurementNotesProps) {
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // In production, save to API/localStorage
    console.log("Saving notes for product:", productId, notes);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <Card className="bg-neutral-900 border-neutral-800 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold flex items-center gap-2">
          <FileText className="h-4 w-4 text-emerald-500" />
          Procurement Notes
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleSave}
          disabled={!notes}
        >
          <Save className="h-4 w-4 mr-1" />
          {saved ? "Saved" : "Save"}
        </Button>
      </div>
      <Textarea
        placeholder="Add internal notes, budget constraints, approval status..."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="bg-neutral-800 border-neutral-700 min-h-[120px] text-sm"
      />
    </Card>
  );
}
