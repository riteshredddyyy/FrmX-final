import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, Lock, User } from "lucide-react";

export default function Settings() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8 max-w-2xl"
    >
      <div>
        <h1 className="text-3xl font-bold text-[#0A1A2F]">Settings</h1>
        <p className="text-[#0A1A2F]/60 mt-2">Manage your account and preferences</p>
      </div>

      {/* Profile Settings */}
      <Card className="border border-slate-100/80 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100/60 bg-gradient-to-r from-slate-50/50 to-slate-50/30 flex items-center gap-3">
          <User className="w-5 h-5 text-[#0A1A2F]" />
          <h3 className="font-semibold text-[#0A1A2F]">Profile Information</h3>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-[#0A1A2F] mb-2">Full Name</label>
              <input type="text" defaultValue="Rajesh Kumar Singh" className="w-full px-4 py-2 border border-slate-200/80 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2DB14C]/30" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0A1A2F] mb-2">Email</label>
              <input type="email" defaultValue="rajesh@farm.com" className="w-full px-4 py-2 border border-slate-200/80 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2DB14C]/30" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0A1A2F] mb-2">Phone</label>
              <input type="tel" defaultValue="+91 98765 43210" className="w-full px-4 py-2 border border-slate-200/80 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2DB14C]/30" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0A1A2F] mb-2">Location</label>
              <input type="text" defaultValue="Punjab, India" className="w-full px-4 py-2 border border-slate-200/80 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2DB14C]/30" />
            </div>
          </div>
          <div className="flex justify-end pt-4">
            <Button className="bg-gradient-to-r from-[#2DB14C] to-[#25a043] hover:from-[#25a043] hover:to-[#1e8035] text-white font-semibold">
              Save Changes
            </Button>
          </div>
        </div>
      </Card>

      {/* Notification Settings */}
      <Card className="border border-slate-100/80 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100/60 bg-gradient-to-r from-slate-50/50 to-slate-50/30 flex items-center gap-3">
          <Bell className="w-5 h-5 text-[#0A1A2F]" />
          <h3 className="font-semibold text-[#0A1A2F]">Notifications</h3>
        </div>
        <div className="p-6 space-y-4">
          {[
            { label: "Order Updates", desc: "Get notified when you receive new orders" },
            { label: "Messages", desc: "Notifications for new buyer messages" },
            { label: "Price Alerts", desc: "Be notified of market price changes" },
            { label: "Weekly Summary", desc: "Receive weekly performance reports" },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-slate-50/60 rounded-lg">
              <div>
                <p className="font-medium text-[#0A1A2F]">{item.label}</p>
                <p className="text-xs text-[#0A1A2F]/60">{item.desc}</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-300" />
            </div>
          ))}
        </div>
      </Card>

      {/* Security Settings */}
      <Card className="border border-slate-100/80 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100/60 bg-gradient-to-r from-slate-50/50 to-slate-50/30 flex items-center gap-3">
          <Lock className="w-5 h-5 text-[#0A1A2F]" />
          <h3 className="font-semibold text-[#0A1A2F]">Security</h3>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-[#0A1A2F]">Password</p>
              <p className="text-xs text-[#0A1A2F]/60">Last changed 3 months ago</p>
            </div>
            <Button variant="outline" className="border-slate-300">Change Password</Button>
          </div>
          <div className="flex items-center justify-between pt-4 border-t border-slate-100/60">
            <div>
              <p className="font-medium text-[#0A1A2F]">Two-Factor Authentication</p>
              <p className="text-xs text-[#0A1A2F]/60">Secure your account with 2FA</p>
            </div>
            <input type="checkbox" className="w-5 h-5 rounded border-slate-300" />
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
