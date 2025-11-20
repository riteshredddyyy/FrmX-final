import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Upload, CheckCircle, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function QualityChecks() {
  const { toast } = useToast();
  const [selectedBatch, setSelectedBatch] = useState<string | null>(null);
  const [notes, setNotes] = useState("");

  const batches = [
    { id: "1", name: "Tomato Batch A", farmer: "Green Valley Farms", harvestDate: "Tomorrow 7:00 AM", status: "Pending", statusColor: "bg-amber-500" },
    { id: "2", name: "Onion Premium", farmer: "Sunrise Agriculture", harvestDate: "Today 5:00 PM", status: "Approved", statusColor: "bg-emerald-500" },
    { id: "3", name: "Carrot Organic", farmer: "Fresh Fields", harvestDate: "Tomorrow 9:00 AM", status: "Rejected", statusColor: "bg-red-500" },
  ];

  const handleApprove = () => {
    if (!selectedBatch) return;
    toast({ title: "Success", description: "Batch approved successfully" });
    setNotes("");
    setSelectedBatch(null);
  };

  const handleReject = () => {
    if (!selectedBatch) return;
    if (!notes.trim()) {
      toast({ title: "Error", description: "Please add rejection notes", variant: "destructive" });
      return;
    }
    toast({ title: "Success", description: "Batch rejected with notes" });
    setNotes("");
    setSelectedBatch(null);
  };

  return (
    <div className="p-8 min-h-screen bg-white">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Quality Checks</h1>
        <p className="text-slate-600">Review and approve harvest batches for market readiness</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Batches List */}
          <div className="lg:col-span-2">
            <Card className="bg-white border border-slate-200/60 rounded-lg shadow-sm">
              <div className="p-6 border-b border-slate-200/60">
                <h2 className="text-lg font-semibold text-slate-900">Batches Pending QC</h2>
              </div>
              <div className="divide-y divide-slate-200/60">
                {batches.map((batch) => (
                  <div
                    key={batch.id}
                    onClick={() => setSelectedBatch(batch.id)}
                    className={`p-4 hover:bg-slate-50 transition-colors cursor-pointer ${
                      selectedBatch === batch.id ? "bg-emerald-50" : ""
                    }`}
                    data-testid={`card-qc-batch-${batch.id}`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-slate-900" data-testid={`text-qc-batch-name-${batch.id}`}>
                          {batch.name}
                        </h3>
                        <p className="text-sm text-slate-600 mt-1" data-testid={`text-qc-farmer-${batch.id}`}>
                          {batch.farmer} • {batch.harvestDate}
                        </p>
                      </div>
                      <Badge className={`${batch.statusColor} text-white border-0 text-xs font-medium`} data-testid={`badge-qc-status-${batch.id}`}>
                        {batch.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* QC Form */}
          <div>
            {selectedBatch ? (
              <Card className="bg-white border border-slate-200/60 rounded-lg shadow-sm sticky top-8">
                <div className="p-6 space-y-4">
                  <h2 className="text-lg font-semibold text-slate-900">Quality Review</h2>

                  {/* Photo Upload */}
                  <div>
                    <Label className="block text-sm font-medium text-slate-900 mb-2">Upload Photos</Label>
                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-emerald-500 transition-colors cursor-pointer" data-testid="dropzone-qc-photos">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-slate-400" />
                      <p className="text-sm text-slate-600">
                        Click to upload quality check photos
                      </p>
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <Label htmlFor="qc-notes" className="block text-sm font-medium text-slate-900 mb-2">
                      Notes
                    </Label>
                    <Textarea
                      id="qc-notes"
                      placeholder="Add quality check notes..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="min-h-[100px] border border-slate-200/60 rounded-lg text-slate-900 placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      data-testid="input-qc-notes"
                    />
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-4 border-t border-slate-200/60">
                    <Button
                      onClick={handleApprove}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                      data-testid="button-approve"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Approve
                    </Button>
                    <Button
                      onClick={handleReject}
                      className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                      data-testid="button-reject"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </Button>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="p-8 bg-white border border-slate-200/60 rounded-lg shadow-sm text-center">
                <p className="text-slate-600 font-medium">Select a batch to review</p>
              </Card>
            )}
          </div>
        </div>
    </div>
  );
}
