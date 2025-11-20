import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { EmptyListings } from "@/components/design-system";
import { useLocation } from "wouter";

export default function MyListings() {
  const [, setLocation] = useLocation();
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-3xl font-bold text-[#0A1A2F]">My Listings</h1>
        <p className="text-[#0A1A2F]/60 mt-2">View and manage all your product listings</p>
      </div>

      <EmptyListings onCreate={() => setLocation('/farmer/create-listing')} />
    </motion.div>
  );
}
