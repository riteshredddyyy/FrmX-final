import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Plus, Eye, Edit, Trash2, ShoppingBag, TrendingUp, MapPin, Award } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

// Mock data for buyers
const mockBuyers = {
  large: [
    {
      id: "buyer-1",
      name: "Metro Supermarket Ltd",
      segment: "large",
      city: "Mumbai",
      state: "Maharashtra",
      email: "contact@metrosupermart.com",
      phone: "+91 98765 43210",
      totalSpend: 2450000,
      orders: 127,
      reliability: 4.8,
      lastOrder: "2 days ago",
      topItems: ["Tomato", "Lettuce", "Carrots"],
      avgOrderValue: 19291,
    },
    {
      id: "buyer-2",
      name: "The Grand Hotel",
      segment: "large",
      city: "Bangalore",
      state: "Karnataka",
      email: "procurement@thegrandhotel.com",
      phone: "+91 87654 32109",
      totalSpend: 1890000,
      orders: 98,
      reliability: 4.6,
      lastOrder: "5 days ago",
      topItems: ["Spinach", "Celery", "Onions"],
      avgOrderValue: 19286,
    },
  ],
  daily: [
    {
      id: "buyer-3",
      name: "Rajesh Patel",
      segment: "daily",
      city: "Pune",
      state: "Maharashtra",
      email: "rajesh@email.com",
      phone: "+91 91234 56789",
      totalSpend: 45000,
      orders: 32,
      reliability: 4.3,
      lastOrder: "1 day ago",
      topItems: ["Tomato", "Onion"],
      avgOrderValue: 1406,
    },
    {
      id: "buyer-4",
      name: "Sneha Singh",
      segment: "daily",
      city: "Delhi",
      state: "Delhi",
      email: "sneha@email.com",
      phone: "+91 92345 67890",
      totalSpend: 38000,
      orders: 28,
      reliability: 4.5,
      lastOrder: "3 days ago",
      topItems: ["Leafy Greens", "Carrots"],
      avgOrderValue: 1357,
    },
  ],
};

type BuyerType = typeof mockBuyers.large[0];

export default function Buyers() {
  const [segment, setSegment] = useState<"large" | "daily">("large");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBuyer, setSelectedBuyer] = useState<BuyerType | null>(null);

  const buyers = segment === "large" ? mockBuyers.large : mockBuyers.daily;
  const filteredBuyers = buyers.filter(
    (buyer) =>
      buyer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      buyer.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getReliabilityColor = (score: number) => {
    if (score >= 4.7) return "text-emerald-600";
    if (score >= 4.3) return "text-blue-600";
    return "text-amber-600";
  };

  const getReliabilityBg = (score: number) => {
    if (score >= 4.7) return "bg-emerald-50";
    if (score >= 4.3) return "bg-blue-50";
    return "bg-amber-50";
  };

  return (
    <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2">Buyers</h1>
              <p className="text-slate-600">Manage wholesale and retail buyers</p>
            </div>
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
              <Plus className="w-4 h-4" />
              Add Buyer
            </Button>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              type="text"
              placeholder="Search by name or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10 bg-white border-slate-200/60"
            />
          </div>
        </div>

        {/* Tabs for Segments */}
        <Tabs
          value={segment}
          onValueChange={(value) => {
            setSegment(value as "large" | "daily");
            setSelectedBuyer(null);
            setSearchQuery("");
          }}
          className="mb-6"
        >
          <TabsList className="bg-slate-100 p-1 inline-flex">
            <TabsTrigger
              value="large"
              className="text-sm font-medium data-[state=active]:bg-white data-[state=active]:shadow-sm"
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Large Buyers ({mockBuyers.large.length})
            </TabsTrigger>
            <TabsTrigger
              value="daily"
              className="text-sm font-medium data-[state=active]:bg-white data-[state=active]:shadow-sm"
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Daily Buyers ({mockBuyers.daily.length})
            </TabsTrigger>
          </TabsList>

          {/* Large Buyers Tab */}
          <TabsContent value="large" className="mt-6">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Buyers List */}
              <div className="lg:col-span-2">
                <div className="space-y-3">
                  {filteredBuyers.map((buyer) => (
                    <Card
                      key={buyer.id}
                      className="p-4 border border-slate-200/60 hover:shadow-md transition-all cursor-pointer bg-white"
                      onClick={() => setSelectedBuyer(buyer)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-slate-900 mb-2">{buyer.name}</h3>
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <div className="flex items-center gap-2 text-slate-600">
                              <MapPin className="w-4 h-4 text-slate-400" />
                              {buyer.city}, {buyer.state}
                            </div>
                            <div className="flex items-center gap-2">
                              <Award className="w-4 h-4 text-slate-400" />
                              <span className={`font-semibold ${getReliabilityColor(buyer.reliability)}`}>
                                {buyer.reliability.toFixed(1)} reliability
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="ml-4 text-right">
                          <p className="text-lg font-bold text-slate-900">
                            ₹{(buyer.totalSpend / 100000).toFixed(1)}L
                          </p>
                          <p className="text-xs text-slate-600">{buyer.orders} orders</p>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 ml-4">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="hover:bg-slate-100"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedBuyer(buyer);
                            }}
                          >
                            <Eye className="w-4 h-4 text-slate-600" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="hover:bg-slate-100"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Edit className="w-4 h-4 text-blue-600" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="hover:bg-red-50"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Detail Panel */}
              <div>
                {selectedBuyer ? (
                  <Card className="p-6 bg-white border border-slate-200/60 sticky top-8">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="font-semibold text-slate-900">Profile</h2>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setSelectedBuyer(null)}
                      >
                        <span className="text-lg">×</span>
                      </Button>
                    </div>

                    {/* Avatar */}
                    <div className="w-full h-32 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                      <span className="text-4xl font-bold text-blue-600">{selectedBuyer.name[0]}</span>
                    </div>

                    {/* Info */}
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                          Buyer Name
                        </p>
                        <p className="font-semibold text-slate-900">{selectedBuyer.name}</p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                          Segment
                        </p>
                        <Badge className="bg-blue-100 text-blue-700 border-0">
                          {selectedBuyer.segment === "large" ? "Large Scale Buyer" : "Daily Buyer"}
                        </Badge>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                          Location
                        </p>
                        <p className="text-slate-700">
                          {selectedBuyer.city}, {selectedBuyer.state}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                          Email
                        </p>
                        <p className="text-sm text-slate-700 break-all">{selectedBuyer.email}</p>
                      </div>

                      {/* Stats Grid */}
                      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200/60">
                        <div className="p-3 bg-slate-50 rounded-lg">
                          <p className="text-xs text-slate-600 mb-1">Total Spend</p>
                          <p className="text-lg font-bold text-slate-900">
                            ₹{(selectedBuyer.totalSpend / 100000).toFixed(1)}L
                          </p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg">
                          <p className="text-xs text-slate-600 mb-1">Orders</p>
                          <p className="text-lg font-bold text-slate-900">{selectedBuyer.orders}</p>
                        </div>
                        <div className={`p-3 ${getReliabilityBg(selectedBuyer.reliability)} rounded-lg`}>
                          <p className="text-xs text-slate-600 mb-1">Reliability</p>
                          <p className={`text-lg font-bold ${getReliabilityColor(selectedBuyer.reliability)}`}>
                            {selectedBuyer.reliability.toFixed(1)}/5
                          </p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg">
                          <p className="text-xs text-slate-600 mb-1">Avg Order</p>
                          <p className="text-lg font-bold text-slate-900">₹{selectedBuyer.avgOrderValue}</p>
                        </div>
                      </div>

                      {/* Top Items */}
                      <div className="pt-4 border-t border-slate-200/60">
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                          Top Items
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {selectedBuyer.topItems.map((item) => (
                            <Badge key={item} variant="secondary" className="bg-slate-100 text-slate-700 border-0">
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200/60">
                        <Button variant="outline" className="border-slate-200/60" size="sm">
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                        <Button variant="destructive" size="sm">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </Card>
                ) : (
                  <Card className="p-6 bg-slate-50 border border-slate-200/60 text-center">
                    <p className="text-slate-600">Select a buyer to view profile</p>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Daily Buyers Tab */}
          <TabsContent value="daily" className="mt-6">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Buyers List */}
              <div className="lg:col-span-2">
                <div className="space-y-3">
                  {filteredBuyers.map((buyer) => (
                    <Card
                      key={buyer.id}
                      className="p-4 border border-slate-200/60 hover:shadow-md transition-all cursor-pointer bg-white"
                      onClick={() => setSelectedBuyer(buyer)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-slate-900 mb-2">{buyer.name}</h3>
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <div className="flex items-center gap-2 text-slate-600">
                              <MapPin className="w-4 h-4 text-slate-400" />
                              {buyer.city}, {buyer.state}
                            </div>
                            <div className="flex items-center gap-2">
                              <Award className="w-4 h-4 text-slate-400" />
                              <span className={`font-semibold ${getReliabilityColor(buyer.reliability)}`}>
                                {buyer.reliability.toFixed(1)} reliability
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="ml-4 text-right">
                          <p className="text-lg font-bold text-slate-900">₹{buyer.totalSpend.toLocaleString()}</p>
                          <p className="text-xs text-slate-600">{buyer.orders} orders</p>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 ml-4">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="hover:bg-slate-100"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedBuyer(buyer);
                            }}
                          >
                            <Eye className="w-4 h-4 text-slate-600" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="hover:bg-slate-100"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Edit className="w-4 h-4 text-blue-600" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="hover:bg-red-50"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Detail Panel */}
              <div>
                {selectedBuyer ? (
                  <Card className="p-6 bg-white border border-slate-200/60 sticky top-8">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="font-semibold text-slate-900">Profile</h2>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setSelectedBuyer(null)}
                      >
                        <span className="text-lg">×</span>
                      </Button>
                    </div>

                    {/* Avatar */}
                    <div className="w-full h-32 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                      <span className="text-4xl font-bold text-purple-600">{selectedBuyer.name[0]}</span>
                    </div>

                    {/* Info */}
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                          Buyer Name
                        </p>
                        <p className="font-semibold text-slate-900">{selectedBuyer.name}</p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                          Location
                        </p>
                        <p className="text-slate-700">
                          {selectedBuyer.city}, {selectedBuyer.state}
                        </p>
                      </div>

                      {/* Stats Grid */}
                      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200/60">
                        <div className="p-3 bg-slate-50 rounded-lg">
                          <p className="text-xs text-slate-600 mb-1">Total Spend</p>
                          <p className="text-lg font-bold text-slate-900">₹{selectedBuyer.totalSpend.toLocaleString()}</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg">
                          <p className="text-xs text-slate-600 mb-1">Orders</p>
                          <p className="text-lg font-bold text-slate-900">{selectedBuyer.orders}</p>
                        </div>
                        <div className={`p-3 ${getReliabilityBg(selectedBuyer.reliability)} rounded-lg`}>
                          <p className="text-xs text-slate-600 mb-1">Reliability</p>
                          <p className={`text-lg font-bold ${getReliabilityColor(selectedBuyer.reliability)}`}>
                            {selectedBuyer.reliability.toFixed(1)}/5
                          </p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg">
                          <p className="text-xs text-slate-600 mb-1">Avg Order</p>
                          <p className="text-lg font-bold text-slate-900">₹{selectedBuyer.avgOrderValue}</p>
                        </div>
                      </div>

                      {/* Top Items */}
                      <div className="pt-4 border-t border-slate-200/60">
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                          Top Items
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {selectedBuyer.topItems.map((item) => (
                            <Badge key={item} variant="secondary" className="bg-slate-100 text-slate-700 border-0">
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200/60">
                        <Button variant="outline" className="border-slate-200/60" size="sm">
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                        <Button variant="destructive" size="sm">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </Card>
                ) : (
                  <Card className="p-6 bg-slate-50 border border-slate-200/60 text-center">
                    <p className="text-slate-600">Select a buyer to view profile</p>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
    </div>
  );
}
