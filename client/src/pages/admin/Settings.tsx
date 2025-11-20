import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Plus, Edit, Trash2, Eye, EyeOff, Download, RefreshCw, Zap, Archive } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Zod Schemas
const GeneralSettingsSchema = z.object({
  platformName: z.string().min(1, "Platform name is required"),
  supportEmail: z.string().email("Invalid email"),
  supportPhone: z.string().min(10, "Invalid phone number"),
  platformUrl: z.string().url("Invalid URL"),
  primaryColor: z.string().regex(/^#[0-9A-F]{6}$/i, "Invalid color hex"),
});

const AdminUserSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
  role: z.enum(["super-admin", "ops-admin", "qc-admin", "finance-admin", "farmer-manager", "buyer-manager"]),
});

const PricingSchema = z.object({
  deliveryFeeFlat: z.number().min(0, "Must be positive"),
  freeDeliveryThreshold: z.number().min(0, "Must be positive"),
  platformFeePercent: z.number().min(0).max(100, "Must be 0-100"),
  cancellationFee: z.number().min(0, "Must be positive"),
  refundPolicy: z.string().min(10, "Policy must be at least 10 characters"),
});

type GeneralSettings = z.infer<typeof GeneralSettingsSchema>;
type AdminUser = z.infer<typeof AdminUserSchema>;
type PricingSettings = z.infer<typeof PricingSchema>;

interface AdminUserWithId extends AdminUser {
  id: string;
  createdAt: string;
}

interface Settings {
  general: GeneralSettings;
  pricing: PricingSettings;
  notifications: Record<string, boolean>;
  integrations: Record<string, string>;
}

const roles = [
  { value: "super-admin", label: "Super Admin", permissions: ["All"] },
  { value: "ops-admin", label: "Ops Admin", permissions: ["Manage farmers", "Manage buyers", "Manage batches"] },
  { value: "qc-admin", label: "QC Admin", permissions: ["Manage QC", "View revenue"] },
  { value: "finance-admin", label: "Finance Admin", permissions: ["View revenue", "Manage pricing"] },
  { value: "farmer-manager", label: "Farmer Manager", permissions: ["Manage farmers"] },
  { value: "buyer-manager", label: "Buyer Manager", permissions: ["Manage buyers"] },
];

const notificationSettings = [
  { id: "low-stock", label: "Low Stock Alerts" },
  { id: "qc-pending", label: "QC Pending Alerts" },
  { id: "farmer-signup", label: "New Farmer Signup" },
  { id: "buyer-signup", label: "New Buyer Signup" },
  { id: "delivery-delay", label: "Delivery Delays" },
  { id: "order-issue", label: "Order Issues" },
];

export default function AdminSettings() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("general");
  const [adminUsers, setAdminUsers] = useState<AdminUserWithId[]>([
    { id: "1", name: "Rajesh Kumar", email: "rajesh@frmx.com", role: "super-admin", createdAt: "2024-01-15" },
    { id: "2", name: "Priya Singh", email: "priya@frmx.com", role: "ops-admin", createdAt: "2024-02-20" },
    { id: "3", name: "Amit Patel", email: "amit@frmx.com", role: "qc-admin", createdAt: "2024-03-10" },
  ]);
  const [selectedUser, setSelectedUser] = useState<AdminUserWithId | null>(null);
  const [isUserDialogOpen, setIsUserDialogOpen] = useState(false);
  const [notifications, setNotifications] = useState<Record<string, boolean>>({
    "low-stock": true,
    "qc-pending": true,
    "farmer-signup": true,
    "buyer-signup": false,
    "delivery-delay": true,
    "order-issue": true,
  });
  const [integrations, setIntegrations] = useState<Record<string, { value: string; revealed: boolean }>>({
    paymentGateway: { value: "sk_live_1234567890", revealed: false },
    smsProvider: { value: "twilio_token_xyz", revealed: false },
    emailProvider: { value: "sendgrid_key_abc", revealed: false },
    mapsApi: { value: "google_maps_key_123", revealed: false },
    analyticsId: { value: "UA-1234567-89", revealed: false },
  });

  // Mock general settings
  const generalSettings: GeneralSettings = {
    platformName: "FrmX",
    supportEmail: "support@frmx.com",
    supportPhone: "+91 9876543210",
    platformUrl: "https://frmx.com",
    primaryColor: "#10b981",
  };

  // Mock pricing settings
  const pricingSettings: PricingSettings = {
    deliveryFeeFlat: 50,
    freeDeliveryThreshold: 500,
    platformFeePercent: 5,
    cancellationFee: 25,
    refundPolicy: "Refunds are processed within 5-7 business days. Items must be unopened and in original packaging.",
  };

  // Forms setup
  const generalForm = useForm<GeneralSettings>({
    resolver: zodResolver(GeneralSettingsSchema),
    defaultValues: generalSettings,
  });

  const pricingForm = useForm<PricingSettings>({
    resolver: zodResolver(PricingSchema),
    defaultValues: pricingSettings,
  });

  const userForm = useForm<AdminUser>({
    resolver: zodResolver(AdminUserSchema),
    defaultValues: selectedUser || { name: "", email: "", role: "ops-admin" },
  });

  // Mutations
  const updateGeneralMutation = useMutation({
    mutationFn: async (data: GeneralSettings) => {
      // API call would go here
      await new Promise((resolve) => setTimeout(resolve, 500));
      return data;
    },
    onSuccess: () => {
      toast({ title: "Success", description: "General settings updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update settings", variant: "destructive" });
    },
  });

  const updatePricingMutation = useMutation({
    mutationFn: async (data: PricingSettings) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return data;
    },
    onSuccess: () => {
      toast({ title: "Success", description: "Pricing settings updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update settings", variant: "destructive" });
    },
  });

  const handleGeneralSubmit = (data: GeneralSettings) => {
    updateGeneralMutation.mutate(data);
  };

  const handlePricingSubmit = (data: PricingSettings) => {
    updatePricingMutation.mutate(data);
  };

  const handleAddUser = () => {
    setSelectedUser(null);
    userForm.reset({ name: "", email: "", role: "ops-admin" });
    setIsUserDialogOpen(true);
  };

  const handleEditUser = (user: AdminUserWithId) => {
    setSelectedUser(user);
    userForm.reset(user);
    setIsUserDialogOpen(true);
  };

  const handleDeleteUser = (userId: string) => {
    setAdminUsers((prev) => prev.filter((u) => u.id !== userId));
    toast({ title: "Success", description: "Admin user deleted" });
  };

  const handleSaveUser = (data: AdminUser) => {
    if (selectedUser) {
      setAdminUsers((prev) =>
        prev.map((u) => (u.id === selectedUser.id ? { ...u, ...data } : u))
      );
      toast({ title: "Success", description: "Admin user updated" });
    } else {
      const newUser: AdminUserWithId = {
        ...data,
        id: String(Math.random()),
        createdAt: new Date().toISOString().split("T")[0],
      };
      setAdminUsers((prev) => [...prev, newUser]);
      toast({ title: "Success", description: "Admin user created" });
    }
    setIsUserDialogOpen(false);
  };

  const handleNotificationToggle = (id: string) => {
    setNotifications((prev) => ({ ...prev, [id]: !prev[id] }));
    toast({ title: "Success", description: "Notification preference updated" });
  };

  const toggleIntegrationReveal = (key: string) => {
    setIntegrations((prev) => ({
      ...prev,
      [key]: { ...prev[key], revealed: !prev[key].revealed },
    }));
  };

  const handleSystemAction = (action: string) => {
    toast({ title: "Processing", description: `${action} initiated...` });
    setTimeout(() => {
      toast({ title: "Success", description: `${action} completed` });
    }, 1500);
  };

  return (
    <div className="p-8 min-h-screen bg-white">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 text-slate-900">Settings</h1>
        <p className="text-slate-600">Configure platform settings, access control, and integrations</p>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 mb-8 bg-white border border-slate-200/60 rounded-lg shadow-sm p-1">
            <TabsTrigger value="general" className="text-sm font-medium data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700">
              General
            </TabsTrigger>
            <TabsTrigger value="access" className="text-sm font-medium data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700">
              Access
            </TabsTrigger>
            <TabsTrigger value="pricing" className="text-sm font-medium data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700">
              Pricing
            </TabsTrigger>
            <TabsTrigger value="notifications" className="text-sm font-medium data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700">
              Notifications
            </TabsTrigger>
            <TabsTrigger value="integrations" className="text-sm font-medium data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700">
              Integrations
            </TabsTrigger>
            <TabsTrigger value="system" className="text-sm font-medium data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700">
              System
            </TabsTrigger>
          </TabsList>

          {/* General Settings Tab */}
          <TabsContent value="general" className="space-y-6">
            <Card className="p-6 rounded-lg shadow-sm border border-slate-200/60 bg-white">
              <h2 className="text-lg font-semibold mb-6 text-slate-900">Platform Settings</h2>
              <form onSubmit={generalForm.handleSubmit(handleGeneralSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="block text-sm font-medium text-slate-900 mb-2">Platform Name</Label>
                    <Input
                      {...generalForm.register("platformName")}
                      className="w-full px-4 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                      placeholder="FrmX"
                    />
                    {generalForm.formState.errors.platformName && (
                      <p className="text-sm text-red-600 mt-1">{generalForm.formState.errors.platformName.message}</p>
                    )}
                  </div>

                  <div>
                    <Label className="block text-sm font-medium text-slate-900 mb-2">Support Email</Label>
                    <Input
                      {...generalForm.register("supportEmail")}
                      type="email"
                      className="w-full px-4 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                      placeholder="support@frmx.com"
                    />
                    {generalForm.formState.errors.supportEmail && (
                      <p className="text-sm text-red-600 mt-1">{generalForm.formState.errors.supportEmail.message}</p>
                    )}
                  </div>

                  <div>
                    <Label className="block text-sm font-medium text-slate-900 mb-2">Support Phone</Label>
                    <Input
                      {...generalForm.register("supportPhone")}
                      className="w-full px-4 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                      placeholder="+91 9876543210"
                    />
                    {generalForm.formState.errors.supportPhone && (
                      <p className="text-sm text-red-600 mt-1">{generalForm.formState.errors.supportPhone.message}</p>
                    )}
                  </div>

                  <div>
                    <Label className="block text-sm font-medium text-slate-900 mb-2">Platform URL</Label>
                    <Input
                      {...generalForm.register("platformUrl")}
                      type="url"
                      className="w-full px-4 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                      placeholder="https://frmx.com"
                    />
                    {generalForm.formState.errors.platformUrl && (
                      <p className="text-sm text-red-600 mt-1">{generalForm.formState.errors.platformUrl.message}</p>
                    )}
                  </div>

                  <div>
                    <Label className="block text-sm font-medium text-slate-900 mb-2">Primary Brand Color</Label>
                    <div className="flex gap-2">
                      <Input
                        {...generalForm.register("primaryColor")}
                        type="text"
                        className="w-full px-4 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                        placeholder="#10b981"
                      />
                      <div
                        className="w-12 h-10 rounded-lg border-2 border-slate-200/60"
                        style={{ backgroundColor: generalForm.watch("primaryColor") || "#10b981" }}
                      />
                    </div>
                    {generalForm.formState.errors.primaryColor && (
                      <p className="text-sm text-red-600 mt-1">{generalForm.formState.errors.primaryColor.message}</p>
                    )}
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={updateGeneralMutation.isPending}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-2 rounded-lg transition-colors"
                >
                  {updateGeneralMutation.isPending ? "Saving..." : "Save Changes"}
                </Button>
              </form>
            </Card>
          </TabsContent>

          {/* Access Control Tab */}
          <TabsContent value="access" className="space-y-6">
            <Card className="p-6 rounded-lg shadow-sm border border-slate-200/60 bg-white">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-slate-900">Admin Users</h2>
                <Dialog open={isUserDialogOpen} onOpenChange={setIsUserDialogOpen}>
                  <DialogTrigger asChild>
                    <Button
                      onClick={handleAddUser}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      Add User
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md bg-white rounded-lg shadow-lg border border-slate-200/60">
                    <DialogHeader>
                      <DialogTitle className="text-slate-900">
                        {selectedUser ? "Edit Admin User" : "Add New Admin User"}
                      </DialogTitle>
                    </DialogHeader>
                    <form onSubmit={userForm.handleSubmit(handleSaveUser)} className="space-y-4">
                      <div>
                        <Label className="block text-sm font-medium text-slate-900 mb-1">Name</Label>
                        <Input
                          {...userForm.register("name")}
                          className="w-full px-3 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                          placeholder="Admin Name"
                        />
                        {userForm.formState.errors.name && (
                          <p className="text-sm text-red-600 mt-1">{userForm.formState.errors.name.message}</p>
                        )}
                      </div>

                      <div>
                        <Label className="block text-sm font-medium text-slate-900 mb-1">Email</Label>
                        <Input
                          {...userForm.register("email")}
                          type="email"
                          className="w-full px-3 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                          placeholder="admin@frmx.com"
                        />
                        {userForm.formState.errors.email && (
                          <p className="text-sm text-red-600 mt-1">{userForm.formState.errors.email.message}</p>
                        )}
                      </div>

                      <div>
                        <Label className="block text-sm font-medium text-slate-900 mb-1">Role</Label>
                        <Select
                          value={userForm.watch("role")}
                          onValueChange={(value) =>
                            userForm.setValue("role", value as AdminUser["role"])
                          }
                        >
                          <SelectTrigger className="w-full px-3 py-2 border border-slate-200/60 rounded-lg text-slate-900">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border border-slate-200/60 rounded-lg">
                            {roles.map((role) => (
                              <SelectItem key={role.value} value={role.value}>
                                {role.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {userForm.formState.errors.role && (
                          <p className="text-sm text-red-600 mt-1">{userForm.formState.errors.role.message}</p>
                        )}
                      </div>

                      <div className="flex gap-2 justify-end pt-4">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setIsUserDialogOpen(false)}
                          className="px-4 py-2 border border-slate-200/60 rounded-lg text-slate-900 hover:bg-slate-50"
                        >
                          Cancel
                        </Button>
                        <Button
                          type="submit"
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-4 py-2 rounded-lg transition-colors"
                        >
                          Save User
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="space-y-3">
                {adminUsers.map((user) => {
                  const role = roles.find((r) => r.value === user.role);
                  return (
                    <div
                      key={user.id}
                      className="flex items-center justify-between p-4 border border-slate-200/60 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-slate-900">{user.name}</p>
                        <p className="text-sm text-slate-600">{user.email}</p>
                        <div className="flex gap-2 mt-2">
                          <Badge className="bg-emerald-100 text-emerald-700 border-0">
                            {role?.label}
                          </Badge>
                          <span className="text-xs text-slate-500">{user.createdAt}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleEditUser(user)}
                          className="hover:bg-slate-100"
                        >
                          <Edit className="w-4 h-4 text-slate-600" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDeleteUser(user.id)}
                          className="hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200/60">
                <h3 className="text-base font-semibold mb-4 text-slate-900">Role Permissions</h3>
                <div className="space-y-3">
                  {roles.map((role) => (
                    <div key={role.value} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium text-slate-900 text-sm">{role.label}</p>
                        <p className="text-xs text-slate-600 mt-1">
                          {role.permissions.join(" • ")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Pricing & Fee Rules Tab */}
          <TabsContent value="pricing" className="space-y-6">
            <Card className="p-6 rounded-lg shadow-sm border border-slate-200/60 bg-white">
              <h2 className="text-lg font-semibold mb-6 text-slate-900">Pricing & Fee Configuration</h2>
              <form onSubmit={pricingForm.handleSubmit(handlePricingSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="block text-sm font-medium text-slate-900 mb-2">Flat Delivery Fee (₹)</Label>
                    <Input
                      {...pricingForm.register("deliveryFeeFlat", { valueAsNumber: true })}
                      type="number"
                      step="0.01"
                      className="w-full px-4 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                      placeholder="50"
                    />
                    {pricingForm.formState.errors.deliveryFeeFlat && (
                      <p className="text-sm text-red-600 mt-1">{pricingForm.formState.errors.deliveryFeeFlat.message}</p>
                    )}
                  </div>

                  <div>
                    <Label className="block text-sm font-medium text-slate-900 mb-2">Free Delivery Threshold (₹)</Label>
                    <Input
                      {...pricingForm.register("freeDeliveryThreshold", { valueAsNumber: true })}
                      type="number"
                      step="0.01"
                      className="w-full px-4 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                      placeholder="500"
                    />
                    {pricingForm.formState.errors.freeDeliveryThreshold && (
                      <p className="text-sm text-red-600 mt-1">{pricingForm.formState.errors.freeDeliveryThreshold.message}</p>
                    )}
                  </div>

                  <div>
                    <Label className="block text-sm font-medium text-slate-900 mb-2">Platform Fee (%)</Label>
                    <Input
                      {...pricingForm.register("platformFeePercent", { valueAsNumber: true })}
                      type="number"
                      step="0.1"
                      min="0"
                      max="100"
                      className="w-full px-4 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                      placeholder="5"
                    />
                    {pricingForm.formState.errors.platformFeePercent && (
                      <p className="text-sm text-red-600 mt-1">{pricingForm.formState.errors.platformFeePercent.message}</p>
                    )}
                  </div>

                  <div>
                    <Label className="block text-sm font-medium text-slate-900 mb-2">Cancellation Fee (₹)</Label>
                    <Input
                      {...pricingForm.register("cancellationFee", { valueAsNumber: true })}
                      type="number"
                      step="0.01"
                      className="w-full px-4 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                      placeholder="25"
                    />
                    {pricingForm.formState.errors.cancellationFee && (
                      <p className="text-sm text-red-600 mt-1">{pricingForm.formState.errors.cancellationFee.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <Label className="block text-sm font-medium text-slate-900 mb-2">Refund Policy</Label>
                  <Textarea
                    {...pricingForm.register("refundPolicy")}
                    rows={5}
                    className="w-full px-4 py-2 border border-slate-200/60 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                    placeholder="Enter refund policy details..."
                  />
                  {pricingForm.formState.errors.refundPolicy && (
                    <p className="text-sm text-red-600 mt-1">{pricingForm.formState.errors.refundPolicy.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={updatePricingMutation.isPending}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-2 rounded-lg transition-colors"
                >
                  {updatePricingMutation.isPending ? "Saving..." : "Save Changes"}
                </Button>
              </form>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <Card className="p-6 rounded-lg shadow-sm border border-slate-200/60 bg-white">
              <h2 className="text-lg font-semibold mb-6 text-slate-900">Notification Preferences</h2>
              <div className="space-y-4">
                {notificationSettings.map((setting) => (
                  <div key={setting.id} className="flex items-center justify-between p-4 border border-slate-200/60 rounded-lg hover:bg-slate-50 transition-colors">
                    <div>
                      <p className="font-medium text-slate-900">{setting.label}</p>
                      <p className="text-sm text-slate-600">Enable {setting.label.toLowerCase()}</p>
                    </div>
                    <Switch
                      checked={notifications[setting.id] || false}
                      onCheckedChange={() => handleNotificationToggle(setting.id)}
                      className="data-[state=checked]:bg-emerald-600"
                    />
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Integrations Tab */}
          <TabsContent value="integrations" className="space-y-6">
            <Card className="p-6 rounded-lg shadow-sm border border-slate-200/60 bg-white">
              <h2 className="text-lg font-semibold mb-6 text-slate-900">API Keys & Integrations</h2>
              <div className="space-y-4">
                {[
                  { key: "paymentGateway", label: "Payment Gateway Key" },
                  { key: "smsProvider", label: "SMS Provider Key" },
                  { key: "emailProvider", label: "Email Provider Key" },
                  { key: "mapsApi", label: "Maps API Key" },
                  { key: "analyticsId", label: "Analytics ID" },
                ].map(({ key, label }) => (
                  <div key={key} className="p-4 border border-slate-200/60 rounded-lg">
                    <Label className="block text-sm font-medium text-slate-900 mb-2">{label}</Label>
                    <div className="flex gap-2">
                      <Input
                        type={integrations[key]?.revealed ? "text" : "password"}
                        value={
                          integrations[key]?.revealed
                            ? integrations[key].value
                            : "•".repeat(integrations[key]?.value.length || 0)
                        }
                        readOnly
                        className="flex-1 px-4 py-2 border border-slate-200/60 rounded-lg bg-slate-50 text-slate-900"
                      />
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => toggleIntegrationReveal(key)}
                        className="hover:bg-slate-100"
                      >
                        {integrations[key]?.revealed ? (
                          <EyeOff className="w-4 h-4 text-slate-600" />
                        ) : (
                          <Eye className="w-4 h-4 text-slate-600" />
                        )}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="mt-6 bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-2 rounded-lg transition-colors">
                Update All Keys
              </Button>
            </Card>
          </TabsContent>

          {/* System Tools Tab */}
          <TabsContent value="system" className="space-y-6">
            <Card className="p-6 rounded-lg shadow-sm border border-slate-200/60 bg-white">
              <h2 className="text-lg font-semibold mb-6 text-slate-900">System Maintenance</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button
                  onClick={() => handleSystemAction("Cache cleared")}
                  variant="outline"
                  className="w-full px-4 py-3 border border-slate-200/60 rounded-lg text-slate-900 hover:bg-slate-50 font-medium flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Clear Cache
                </Button>

                <Button
                  onClick={() => handleSystemAction("Search index rebuilt")}
                  variant="outline"
                  className="w-full px-4 py-3 border border-slate-200/60 rounded-lg text-slate-900 hover:bg-slate-50 font-medium flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4" />
                  Rebuild Search Index
                </Button>

                <Button
                  onClick={() => handleSystemAction("Pricing cache refreshed")}
                  variant="outline"
                  className="w-full px-4 py-3 border border-slate-200/60 rounded-lg text-slate-900 hover:bg-slate-50 font-medium flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Refresh Pricing Cache
                </Button>

                <Button
                  onClick={() => handleSystemAction("Database snapshot exported")}
                  variant="outline"
                  className="w-full px-4 py-3 border border-slate-200/60 rounded-lg text-slate-900 hover:bg-slate-50 font-medium flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Export Database
                </Button>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200/60">
                <h3 className="text-base font-semibold mb-4 text-slate-900">Dangerous Actions</h3>
                <Button
                  onClick={() => handleSystemAction("Database archived")}
                  className="w-full px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Archive className="w-4 h-4" />
                  Archive Database
                </Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
    </div>
  );
}
