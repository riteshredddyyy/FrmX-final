import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function CreateListing() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      <div className="flex items-center gap-4">
        <Link href="/farmer/listings">
          <button className="p-2 hover:bg-slate-100/60 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-[#0A1A2F]" />
          </button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-[#0A1A2F]">Add New Listing</h1>
          <p className="text-[#0A1A2F]/60 mt-1">Create and publish a new product listing</p>
        </div>
      </div>

      <Card className="p-8 border border-slate-100/80 rounded-2xl space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Product Name */}
          <div>
            <label className="block text-sm font-semibold text-[#0A1A2F] mb-2">Product Name</label>
            <input
              type="text"
              placeholder="e.g., Fresh Organic Tomatoes"
              className="w-full px-4 py-3 border border-slate-200/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2DB14C]/30 focus:border-[#2DB14C]"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-[#0A1A2F] mb-2">Category</label>
            <select className="w-full px-4 py-3 border border-slate-200/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2DB14C]/30 focus:border-[#2DB14C]">
              <option>Select category</option>
              <option>Vegetables</option>
              <option>Fruits</option>
              <option>Grains</option>
              <option>Dairy</option>
            </select>
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-sm font-semibold text-[#0A1A2F] mb-2">Quantity (kg)</label>
            <input type="number" placeholder="500" className="w-full px-4 py-3 border border-slate-200/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2DB14C]/30 focus:border-[#2DB14C]" />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-semibold text-[#0A1A2F] mb-2">Price per kg (₹)</label>
            <input type="number" placeholder="50" className="w-full px-4 py-3 border border-slate-200/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2DB14C]/30 focus:border-[#2DB14C]" />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-[#0A1A2F] mb-2">Description</label>
          <textarea
            placeholder="Describe your product, quality, origin, certifications, etc."
            rows={4}
            className="w-full px-4 py-3 border border-slate-200/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2DB14C]/30 focus:border-[#2DB14C] resize-none"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-4 pt-4">
          <Button variant="outline" className="flex-1 border-slate-300">Cancel</Button>
          <Button className="flex-1 bg-gradient-to-r from-[#2DB14C] to-[#25a043] hover:from-[#25a043] hover:to-[#1e8035] text-white font-semibold">
            Publish Listing
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
