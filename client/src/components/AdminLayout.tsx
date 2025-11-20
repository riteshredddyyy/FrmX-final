import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  ShoppingBag, 
  ShoppingCart,
  ClipboardCheck,
  Settings,
  Menu,
  X,
  ChevronRight,
  LogOut
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/BrandLogo";

interface AdminLayoutProps {
  children: React.ReactNode;
}

const adminMenuItems = [
  { path: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/admin/farmers", label: "Farmers", icon: Users },
  { path: "/admin/buyers", label: "Buyers", icon: ShoppingBag },
  { path: "/admin/batches", label: "Batches", icon: Package },
  { path: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { path: "/admin/quality", label: "Quality Checks", icon: ClipboardCheck },
  { path: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminLayout({ children }: AdminLayoutProps) {
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar - Light Gray Background */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-[#F7F8F9] border-r border-[#E4E4E7] transition-all duration-300 flex flex-col`}>
        
        {/* Logo Section */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-[#E4E4E7]">
          {sidebarOpen && (
            <Link href="/admin/dashboard">
              <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
                <div className="w-8 h-8 bg-frmx-green rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">FX</span>
                </div>
                <div className="flex flex-col leading-tight">
                  <BrandLogo size="md" />
                  <span className="text-xs text-slate-600 font-medium">Admin</span>
                </div>
              </div>
            </Link>
          )}
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="ml-auto hover:bg-slate-100"
            data-testid="button-toggle-sidebar"
          >
            {sidebarOpen ? (
              <X className="w-5 h-5 text-slate-600" />
            ) : (
              <Menu className="w-5 h-5 text-slate-600" />
            )}
          </Button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-3 py-6 overflow-y-auto">
          <ul className="space-y-1">
            {adminMenuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.path;
              
              return (
                <li key={item.path}>
                  <Link href={item.path}>
                    <div
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all text-sm font-semibold ${
                        isActive
                          ? 'bg-[#10B981] text-white shadow-sm'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                      data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      {sidebarOpen && <span>{item.label}</span>}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className={`border-t border-[#E4E4E7] p-3 ${!sidebarOpen ? 'flex justify-center' : ''}`}>
          <Link href="/">
            <Button
              variant="ghost"
              size={sidebarOpen ? "sm" : "icon"}
              className="w-full justify-start text-slate-600 hover:text-[#10B981] hover:bg-slate-100"
              data-testid="link-back-market"
            >
              {sidebarOpen ? (
                <>
                  <ChevronRight className="w-4 h-4 mr-2" />
                  Back to Market
                </>
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content - White Background */}
      <main className="flex-1 overflow-auto bg-white">
        {children}
      </main>
    </div>
  );
}
