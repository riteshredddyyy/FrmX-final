import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Edit, Lock, CheckCircle, Search } from "lucide-react";

export default function AdminBatches() {
  const [searchQuery, setSearchQuery] = useState("");

  const batches = [
    { 
      id: "1",
      name: "Tomato Batch A", 
      harvestDate: "Tomorrow 7:00 AM", 
      available: 128, 
      committed: 122,
      total: 250,
      demand: "High Demand", 
      demandColor: "bg-emerald-500",
      farmer: "Green Valley Farms",
      price: "₹22"
    },
    { 
      id: "2",
      name: "Onion Premium", 
      harvestDate: "Today 5:00 PM", 
      available: 245, 
      committed: 55,
      total: 300,
      demand: "Medium Demand", 
      demandColor: "bg-amber-500",
      farmer: "Sunrise Agriculture",
      price: "₹35"
    },
    { 
      id: "3",
      name: "Potato Grade A", 
      harvestDate: "Tomorrow 9:00 AM", 
      available: 12, 
      committed: 108,
      total: 120,
      demand: "Low Stock", 
      demandColor: "bg-red-500",
      farmer: "Highland Harvest",
      price: "₹18"
    },
  ];

  const filteredBatches = batches.filter(
    (batch) =>
      batch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      batch.farmer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8 min-h-screen bg-white">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Active Batches</h1>
        <p className="text-slate-600 mb-6">Monitor and manage harvest batches in real-time</p>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <Input
            type="text"
            placeholder="Search by batch name or farmer..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-11 bg-white border border-slate-200/60 rounded-lg text-slate-900 placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            data-testid="input-search-batches"
          />
        </div>
      </div>

      {/* Batches Table */}
      <Card className="overflow-hidden bg-white border border-slate-200/60 rounded-lg shadow-sm">
        <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200/60 bg-slate-50">
                  <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600">Batch Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600">Harvest Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600">Available (kg)</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600">Committed (kg)</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600">Demand</th>
                  <th className="text-right py-3 px-4 font-semibold text-sm text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBatches.map((batch) => (
                  <tr key={batch.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors" data-testid={`row-batch-${batch.id}`}>
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium text-slate-900" data-testid={`text-batch-name-${batch.id}`}>{batch.name}</p>
                        <p className="text-sm text-slate-600" data-testid={`text-farmer-${batch.id}`}>
                          {batch.farmer}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-slate-700" data-testid={`text-harvest-${batch.id}`}>
                      {batch.harvestDate}
                    </td>
                    <td className="py-4 px-4 font-medium text-slate-900" data-testid={`text-available-${batch.id}`}>
                      {batch.available} kg
                    </td>
                    <td className="py-4 px-4 text-slate-700" data-testid={`text-committed-${batch.id}`}>
                      {batch.committed} kg
                    </td>
                    <td className="py-4 px-4">
                      <Badge className={`${batch.demandColor} text-white border-0 text-xs font-medium`} data-testid={`badge-demand-${batch.id}`}>
                        {batch.demand}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex justify-end gap-1">
                        <Button size="sm" variant="ghost" title="Edit batch" className="hover:bg-slate-100" data-testid={`button-edit-${batch.id}`}>
                          <Edit className="w-4 h-4 text-slate-600" />
                        </Button>
                        <Button size="sm" variant="ghost" title="Freeze batch" className="hover:bg-slate-100" data-testid={`button-freeze-${batch.id}`}>
                          <Lock className="w-4 h-4 text-slate-600" />
                        </Button>
                        <Button size="sm" variant="ghost" title="Mark complete" className="hover:bg-emerald-50" data-testid={`button-complete-${batch.id}`}>
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
    </div>
  );
}
