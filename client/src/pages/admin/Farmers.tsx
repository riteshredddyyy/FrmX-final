import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Search, Plus, Eye, Edit, Trash2, TrendingUp, MapPin, Star, Package, Mail, Phone, BarChart3, X } from "lucide-react";
import type { Farm } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";

// Validation schema for farmer form
const FarmerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Invalid phone number"),
  location: z.string().min(2, "Location is required"),
});

type FarmerFormData = z.infer<typeof FarmerSchema>;

interface FarmerWithAnalytics extends Farm {
  email: string;
  phone: string;
  activeBatches: number;
  totalRevenue: number;
  fulfillmentRate: number;
  recentBatches: { id: string; name: string; status: string; quantity: number }[];
}

// Mock extended farm data with analytics
const mockFarmersWithAnalytics: FarmerWithAnalytics[] = [
  {
    id: "farm-1",
    name: "Green Valley Farms",
    location: "Pune, Maharashtra",
    rating: "4.8",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=greenvalley",
    email: "contact@greenvalley.com",
    phone: "+91 9876543210",
    activeBatches: 5,
    totalRevenue: 125000,
    fulfillmentRate: 98,
    recentBatches: [
      { id: "b1", name: "Tomato Batch A", status: "Active", quantity: 245 },
      { id: "b2", name: "Tomato Batch B", status: "Completed", quantity: 180 },
      { id: "b3", name: "Bell Pepper", status: "Active", quantity: 120 },
    ],
  },
  {
    id: "farm-2",
    name: "Sunrise Agriculture",
    location: "Nashik, Maharashtra",
    rating: "4.5",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sunrise",
    email: "info@sunrise-agri.com",
    phone: "+91 9876543211",
    activeBatches: 3,
    totalRevenue: 98000,
    fulfillmentRate: 95,
    recentBatches: [
      { id: "b4", name: "Onion Premium", status: "Active", quantity: 500 },
      { id: "b5", name: "Onion Regular", status: "Active", quantity: 400 },
    ],
  },
  {
    id: "farm-3",
    name: "Highland Harvest",
    location: "Indore, Madhya Pradesh",
    rating: "4.3",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=highland",
    email: "hello@highland.com",
    phone: "+91 9876543212",
    activeBatches: 2,
    totalRevenue: 75000,
    fulfillmentRate: 92,
    recentBatches: [
      { id: "b6", name: "Potato Grade A", status: "Active", quantity: 1200 },
      { id: "b7", name: "Potato Grade B", status: "Active", quantity: 800 },
    ],
  },
  {
    id: "farm-4",
    name: "Organic Paradise",
    location: "Belgaum, Karnataka",
    rating: "4.7",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=organic",
    email: "sales@organicparadise.com",
    phone: "+91 9876543213",
    activeBatches: 4,
    totalRevenue: 110000,
    fulfillmentRate: 97,
    recentBatches: [
      { id: "b8", name: "Carrot Organic", status: "Active", quantity: 350 },
      { id: "b9", name: "Leafy Mix", status: "Active", quantity: 200 },
    ],
  },
];

export default function Farmers() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFarmer, setSelectedFarmer] = useState<FarmerWithAnalytics | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingFarmer, setEditingFarmer] = useState<FarmerWithAnalytics | null>(null);

  const { data: farms = [], isLoading } = useQuery<Farm[]>({
    queryKey: ["/api/farms"],
  });

  // Use mock data if real data is empty
  const farmersData: FarmerWithAnalytics[] = farms.length > 0 
    ? (farms as unknown as FarmerWithAnalytics[]) 
    : mockFarmersWithAnalytics;

  const filteredFarmers = farmersData.filter(
    (farm) =>
      farm.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      farm.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const form = useForm<FarmerFormData>({
    resolver: zodResolver(FarmerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      location: "",
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (farmerId: string) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return farmerId;
    },
    onSuccess: () => {
      toast({ title: "Success", description: "Farmer deleted successfully" });
      setSelectedFarmer(null);
      queryClient.invalidateQueries({ queryKey: ["/api/farms"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete farmer", variant: "destructive" });
    },
  });

  const handleAddFarmer = () => {
    setEditingFarmer(null);
    form.reset();
    setIsFormOpen(true);
  };

  const handleEditFarmer = (farmer: FarmerWithAnalytics) => {
    setEditingFarmer(farmer);
    form.reset({
      name: farmer.name,
      email: farmer.email,
      phone: farmer.phone,
      location: farmer.location,
    });
    setIsFormOpen(true);
  };

  const handleDeleteFarmer = (farmerId: string) => {
    if (confirm("Are you sure you want to delete this farmer?")) {
      deleteMutation.mutate(farmerId);
    }
  };

  const onSubmit = (data: FarmerFormData) => {
    if (editingFarmer) {
      toast({ title: "Success", description: "Farmer updated successfully" });
    } else {
      toast({ title: "Success", description: "Farmer added successfully" });
    }
    setIsFormOpen(false);
    queryClient.invalidateQueries({ queryKey: ["/api/farms"] });
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 4.5) return { bg: "bg-emerald-50", text: "text-emerald-700", badge: "bg-emerald-100" };
    if (rating >= 4) return { bg: "bg-blue-50", text: "text-blue-700", badge: "bg-blue-100" };
    if (rating >= 3.5) return { bg: "bg-amber-50", text: "text-amber-700", badge: "bg-amber-100" };
    return { bg: "bg-red-50", text: "text-red-700", badge: "bg-red-100" };
  };

  const getRatingLabel = (rating: number) => {
    if (rating >= 4.5) return "Excellent";
    if (rating >= 4) return "Very Good";
    if (rating >= 3.5) return "Good";
    return "Needs Attention";
  };

  const colors = getRatingColor(selectedFarmer ? parseFloat(selectedFarmer.rating) : 0);

  return (
    <div className="p-8 min-h-screen bg-white">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2">Farmers</h1>
              <p className="text-slate-600">Manage all registered farmers and their agricultural operations</p>
            </div>
            <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
              <DialogTrigger asChild>
                <Button
                  onClick={handleAddFarmer}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Farmer
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md bg-white rounded-lg shadow-lg border border-slate-200/60">
                <DialogHeader>
                  <DialogTitle className="text-slate-900">
                    {editingFarmer ? "Edit Farmer" : "Add New Farmer"}
                  </DialogTitle>
                </DialogHeader>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <Label className="block text-sm font-medium text-slate-900 mb-1">Farm Name</Label>
                    <Input
                      {...form.register("name")}
                      className="w-full px-3 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                      placeholder="Farm name"
                    />
                    {form.formState.errors.name && (
                      <p className="text-sm text-red-600 mt-1">{form.formState.errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <Label className="block text-sm font-medium text-slate-900 mb-1">Email</Label>
                    <Input
                      {...form.register("email")}
                      type="email"
                      className="w-full px-3 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                      placeholder="email@farm.com"
                    />
                    {form.formState.errors.email && (
                      <p className="text-sm text-red-600 mt-1">{form.formState.errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <Label className="block text-sm font-medium text-slate-900 mb-1">Phone</Label>
                    <Input
                      {...form.register("phone")}
                      className="w-full px-3 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                      placeholder="+91 XXXXXXXXXX"
                    />
                    {form.formState.errors.phone && (
                      <p className="text-sm text-red-600 mt-1">{form.formState.errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <Label className="block text-sm font-medium text-slate-900 mb-1">Location</Label>
                    <Input
                      {...form.register("location")}
                      className="w-full px-3 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                      placeholder="City, State"
                    />
                    {form.formState.errors.location && (
                      <p className="text-sm text-red-600 mt-1">{form.formState.errors.location.message}</p>
                    )}
                  </div>

                  <div className="flex gap-2 justify-end pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsFormOpen(false)}
                      className="px-4 py-2 border border-slate-200/60 rounded-lg text-slate-900 hover:bg-slate-50"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-4 py-2 rounded-lg transition-colors"
                    >
                      {editingFarmer ? "Update Farmer" : "Add Farmer"}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              type="text"
              placeholder="Search by name or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-11 bg-white border border-slate-200/60 rounded-lg text-slate-900 placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Main Content */}
        {filteredFarmers.length === 0 ? (
          // Empty State
          <Card className="p-16 text-center bg-white border border-slate-200/60 rounded-lg shadow-sm">
            <div className="flex flex-col items-center justify-center">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <Package className="w-10 h-10 text-slate-400" />
              </div>
              <h2 className="text-xl font-semibold text-slate-900 mb-2">No Farmers Found</h2>
              <p className="text-slate-600 mb-6">Start by adding your first farmer to the platform</p>
              <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                <DialogTrigger asChild>
                  <Button
                    onClick={handleAddFarmer}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-2 rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Your First Farmer
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md bg-white rounded-lg shadow-lg border border-slate-200/60">
                  <DialogHeader>
                    <DialogTitle className="text-slate-900">Add New Farmer</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                      <Label className="block text-sm font-medium text-slate-900 mb-1">Farm Name</Label>
                      <Input
                        {...form.register("name")}
                        className="w-full px-3 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                        placeholder="Farm name"
                      />
                      {form.formState.errors.name && (
                        <p className="text-sm text-red-600 mt-1">{form.formState.errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <Label className="block text-sm font-medium text-slate-900 mb-1">Email</Label>
                      <Input
                        {...form.register("email")}
                        type="email"
                        className="w-full px-3 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                        placeholder="email@farm.com"
                      />
                      {form.formState.errors.email && (
                        <p className="text-sm text-red-600 mt-1">{form.formState.errors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <Label className="block text-sm font-medium text-slate-900 mb-1">Phone</Label>
                      <Input
                        {...form.register("phone")}
                        className="w-full px-3 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                        placeholder="+91 XXXXXXXXXX"
                      />
                      {form.formState.errors.phone && (
                        <p className="text-sm text-red-600 mt-1">{form.formState.errors.phone.message}</p>
                      )}
                    </div>

                    <div>
                      <Label className="block text-sm font-medium text-slate-900 mb-1">Location</Label>
                      <Input
                        {...form.register("location")}
                        className="w-full px-3 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                        placeholder="City, State"
                      />
                      {form.formState.errors.location && (
                        <p className="text-sm text-red-600 mt-1">{form.formState.errors.location.message}</p>
                      )}
                    </div>

                    <div className="flex gap-2 justify-end pt-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsFormOpen(false)}
                        className="px-4 py-2 border border-slate-200/60 rounded-lg text-slate-900 hover:bg-slate-50"
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-4 py-2 rounded-lg transition-colors"
                      >
                        Add Farmer
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </Card>
        ) : (
          // Two-Panel Layout
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Panel: Table */}
            <div className="lg:col-span-2">
              {isLoading ? (
                <div className="space-y-3">
                  {[...Array(5)].map((_, i) => (
                    <Skeleton key={i} className="h-20 w-full rounded-lg" />
                  ))}
                </div>
              ) : (
                <Card className="overflow-hidden bg-white border border-slate-200/60 rounded-lg shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-200/60 bg-slate-50">
                          <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600">Farm Name</th>
                          <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600">Phone</th>
                          <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600">Location</th>
                          <th className="text-center py-3 px-4 font-semibold text-sm text-slate-600">Batches</th>
                          <th className="text-center py-3 px-4 font-semibold text-sm text-slate-600">Rating</th>
                          <th className="text-right py-3 px-4 font-semibold text-sm text-slate-600">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredFarmers.map((farmer) => {
                          const ratingColors = getRatingColor(parseFloat(farmer.rating));
                          return (
                            <tr
                              key={farmer.id}
                              onClick={() => setSelectedFarmer(farmer)}
                              className={`border-b border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer ${
                                selectedFarmer?.id === farmer.id ? "bg-emerald-50" : ""
                              }`}
                            >
                              <td className="py-4 px-4">
                                <p className="font-semibold text-slate-900">{farmer.name}</p>
                              </td>
                              <td className="py-4 px-4 text-slate-600 text-sm">{farmer.phone}</td>
                              <td className="py-4 px-4 text-slate-600 text-sm">{farmer.location}</td>
                              <td className="py-4 px-4 text-center">
                                <Badge className="bg-slate-100 text-slate-700 border-0">
                                  {farmer.activeBatches}
                                </Badge>
                              </td>
                              <td className="py-4 px-4 text-center">
                                <Badge className={`${ratingColors.badge} ${ratingColors.text} border-0 font-medium`}>
                                  {Number(farmer?.rating ?? 0).toFixed(1)} ★
                                </Badge>
                              </td>
                              <td className="py-4 px-4 text-right">
                                <div className="flex justify-end gap-1">
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedFarmer(farmer);
                                    }}
                                    className="hover:bg-slate-100"
                                  >
                                    <Eye className="w-4 h-4 text-slate-600" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleEditFarmer(farmer);
                                    }}
                                    className="hover:bg-blue-50"
                                  >
                                    <Edit className="w-4 h-4 text-blue-600" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleDeleteFarmer(farmer.id);
                                    }}
                                    className="hover:bg-red-50"
                                    disabled={deleteMutation.isPending}
                                  >
                                    <Trash2 className="w-4 h-4 text-red-600" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </Card>
              )}
            </div>

            {/* Right Panel: Detail View */}
            <div className="lg:col-span-1">
              {selectedFarmer ? (
                <Card className="bg-white border border-slate-200/60 rounded-lg shadow-sm sticky top-8 max-h-[calc(100vh-100px)] overflow-y-auto">
                  <div className="p-6 space-y-6">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-slate-900">Details</h2>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setSelectedFarmer(null)}
                        className="hover:bg-slate-100"
                      >
                        <X className="w-5 h-5 text-slate-600" />
                      </Button>
                    </div>

                    {/* Avatar */}
                    <div className={`w-full h-24 ${getRatingColor(parseFloat(selectedFarmer.rating)).bg} rounded-lg flex items-center justify-center border border-slate-200/60`}>
                      <span className={`text-3xl font-bold ${getRatingColor(parseFloat(selectedFarmer.rating)).text}`}>
                        {selectedFarmer.name[0]}
                      </span>
                    </div>

                    {/* Farmer Info */}
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Farm Name</p>
                      <p className="text-lg font-semibold text-slate-900">{selectedFarmer.name}</p>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-slate-400" />
                        <div>
                          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-0.5">Email</p>
                          <p className="text-sm text-slate-900">{selectedFarmer.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-slate-400" />
                        <div>
                          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-0.5">Phone</p>
                          <p className="text-sm text-slate-900">{selectedFarmer.phone}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <div>
                          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-0.5">Location</p>
                          <p className="text-sm text-slate-900">{selectedFarmer.location}</p>
                        </div>
                      </div>
                    </div>

                    {/* Rating */}
                    <div className={`p-3 ${getRatingColor(parseFloat(selectedFarmer.rating)).bg} rounded-lg border border-slate-200/60`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-0.5">Rating</p>
                          <p className={`text-lg font-bold ${getRatingColor(parseFloat(selectedFarmer.rating)).text}`}>
                            {Number(selectedFarmer?.rating ?? 0).toFixed(1)} / 5.0
                          </p>
                        </div>
                        <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                      </div>
                      <p className={`text-xs font-medium mt-2 ${getRatingColor(parseFloat(selectedFarmer.rating)).text}`}>
                        {getRatingLabel(parseFloat(selectedFarmer.rating))}
                      </p>
                    </div>

                    {/* Analytics Grid */}
                    <div className="border-t border-slate-200/60 pt-6">
                      <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
                        <BarChart3 className="w-4 h-4 text-slate-400" />
                        Analytics
                      </h3>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/60">
                          <p className="text-xs text-slate-600 font-semibold uppercase mb-1">Active Batches</p>
                          <p className="text-2xl font-bold text-emerald-600">{selectedFarmer.activeBatches}</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/60">
                          <p className="text-xs text-slate-600 font-semibold uppercase mb-1">Total Revenue</p>
                          <p className="text-lg font-bold text-slate-900">₹{(selectedFarmer.totalRevenue / 1000).toFixed(0)}K</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/60">
                          <p className="text-xs text-slate-600 font-semibold uppercase mb-1">Fulfillment</p>
                          <p className="text-2xl font-bold text-blue-600">{selectedFarmer.fulfillmentRate}%</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/60">
                          <p className="text-xs text-slate-600 font-semibold uppercase mb-1">Avg. Batch Size</p>
                          <p className="text-lg font-bold text-slate-900">
                            {Math.round(selectedFarmer.recentBatches.reduce((sum, b) => sum + b.quantity, 0) / selectedFarmer.recentBatches.length)} kg
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Recent Batches */}
                    <div className="border-t border-slate-200/60 pt-6">
                      <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
                        <Package className="w-4 h-4 text-slate-400" />
                        Recent Batches
                      </h3>
                      <div className="space-y-2">
                        {selectedFarmer.recentBatches.map((batch) => (
                          <div key={batch.id} className="p-2 bg-slate-50 rounded-lg border border-slate-200/60">
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-medium text-slate-900">{batch.name}</p>
                              <Badge
                                className={`text-xs border-0 ${
                                  batch.status === "Active"
                                    ? "bg-emerald-100 text-emerald-700"
                                    : "bg-slate-200 text-slate-700"
                                }`}
                              >
                                {batch.status}
                              </Badge>
                            </div>
                            <p className="text-xs text-slate-600 mt-1">{batch.quantity} kg</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-2 gap-3 border-t border-slate-200/60 pt-6">
                      <Button
                        onClick={() => handleEditFarmer(selectedFarmer)}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                      >
                        <Edit className="w-4 h-4" />
                        Edit
                      </Button>
                      <Button
                        onClick={() => handleDeleteFarmer(selectedFarmer.id)}
                        disabled={deleteMutation.isPending}
                        className="bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </Card>
              ) : (
                <Card className="p-8 bg-white border border-slate-200/60 rounded-lg shadow-sm text-center sticky top-8">
                  <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-600 font-medium">Select a farmer from the list to view details</p>
                </Card>
              )}
            </div>
          </div>
        )}
    </div>
  );
}
