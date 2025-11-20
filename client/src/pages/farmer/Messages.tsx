import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";

export default function Messages() {
  const conversations = [
    { id: 1, name: "Rajesh Patel", role: "Bulk Buyer", lastMessage: "Can you deliver by tomorrow?", unread: 2, avatar: "RP" },
    { id: 2, name: "Priya Sharma", role: "Restaurant Owner", lastMessage: "Perfect quality! Ordering again", unread: 0, avatar: "PS" },
    { id: 3, name: "Amit Kumar", role: "Wholesaler", lastMessage: "What's your best price for 500kg?", unread: 1, avatar: "AK" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-3xl font-bold text-[#0A1A2F]">Messages</h1>
        <p className="text-[#0A1A2F]/60 mt-2">Communicate with buyers and manage inquiries</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Conversation List */}
        <Card className="lg:col-span-1 border border-slate-100/80 rounded-2xl overflow-hidden">
          <div className="divide-y divide-slate-100/60">
            {conversations.map((conv, index) => (
              <motion.div
                key={conv.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-4 hover:bg-slate-50/60 cursor-pointer transition-colors group"
              >
                <div className="flex gap-3 items-center">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2DB14C] to-[#25a043] flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                    {conv.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[#0A1A2F] truncate">{conv.name}</p>
                    <p className="text-xs text-[#0A1A2F]/60">{conv.role}</p>
                  </div>
                  {conv.unread > 0 && (
                    <div className="w-5 h-5 bg-[#2DB14C] rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                      {conv.unread}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Chat Area */}
        <Card className="lg:col-span-2 border border-slate-100/80 rounded-2xl overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-slate-100/60 bg-gradient-to-r from-slate-50/50 to-slate-50/30">
            <h3 className="font-semibold text-[#0A1A2F]">Select a conversation</h3>
            <p className="text-xs text-[#0A1A2F]/60 mt-1">Click on a message to view and reply</p>
          </div>
          
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-100/60 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-[#0A1A2F]/40" />
              </div>
              <p className="text-[#0A1A2F]/60">No conversation selected</p>
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
