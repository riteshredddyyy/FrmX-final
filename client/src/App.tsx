import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { BuyerProvider } from "@/context/BuyerContext";
import { CartProvider } from "@/context/CartContext";
import { BulkCartProvider } from "@/context/BulkCartContext";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { RequireGuest } from "@/components/RequireGuest";
import { RequireBulk } from "@/components/RequireBulk";
import { PublicLayout, BuyerLayout } from "@/components/layouts/RoleLayouts";
import { AdminLayout } from "@/components/layouts/AdminLayout";
import { FarmerLayout } from "@/components/layouts/FarmerLayout";
import { BulkLayout } from "@/components/bulk/BulkLayout";
import { ROUTES } from "@/lib/routes";

// Public pages
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import SignInPage from "@/pages/auth/SignInPage";
import GetStartedPage from "@/pages/auth/GetStartedPage";

// Buyer pages
import Listings from "@/pages/Listings";
import ProductDetailRouter from "@/pages/product/ProductDetailRouter";
import Cart from "@/pages/Cart";
import CartNew from "@/pages/CartNew";
import Checkout from "@/pages/Checkout";
import CheckoutNew from "@/pages/CheckoutNew";
import OrderTracking from "@/pages/OrderTracking";
import OrderTrackingNew from "@/pages/OrderTrackingNew";

// Bulk Buyer pages
import BulkHome from "@/pages/bulk/BulkHome";
import BulkMarketplace from "@/pages/bulk/BulkMarketplace";
import BulkProductDetail from "@/pages/bulk/BulkProductDetail";
import BulkCart from "@/pages/bulk/BulkCart";
import BulkCheckout from "@/pages/bulk/BulkCheckout";
import BulkDashboard from "@/pages/bulk/BulkDashboard";

// Farmer pages
import FarmerDashboard from "@/pages/farmer/FarmerDashboard";
import MyListings from "@/pages/farmer/MyListings";
import CreateListing from "@/pages/farmer/CreateListing";
import FarmerOrders from "@/pages/farmer/Orders";
import Payouts from "@/pages/farmer/Payouts";
import Messages from "@/pages/farmer/Messages";
import Settings from "@/pages/farmer/Settings";

// Admin pages
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminOrders from "@/pages/admin/Orders";
import AdminBatches from "@/pages/admin/Batches";
import Farmers from "@/pages/admin/Farmers";
import Buyers from "@/pages/admin/Buyers";
import QualityChecks from "@/pages/admin/QualityChecks";
import InventoryAlerts from "@/pages/admin/InventoryAlerts";
import AdminSettings from "@/pages/admin/Settings";

/**
 * Unified Router for FrmX
 * 
 * Organization:
 * - Public routes: /, /login, /signup (no auth required)
 * - Buyer routes: /marketplace, /cart, /checkout, /orders
 * - Farmer routes: /farmer/* (protected, farmer role only)
 * - Admin routes: /admin/* (protected, admin role only)
 * 
 * Routing is role-based with automatic redirects for unauthorized access.
 */
function Router() {
  return (
    <Switch>
      {/* ===========================================
          PUBLIC ROUTES - No authentication required
         =========================================== */}
      <Route path={ROUTES.PUBLIC.HOME}>
        {() => (
          <RequireGuest>
            <PublicLayout>
              <Home />
            </PublicLayout>
          </RequireGuest>
        )}
      </Route>

      <Route path={ROUTES.PUBLIC.LOGIN}>
        <SignInPage />
      </Route>

      <Route path={ROUTES.PUBLIC.SIGNUP}>
        <GetStartedPage />
      </Route>

      {/* Legacy auth route redirects */}
      <Route path={ROUTES.PUBLIC.OLD_LOGIN}>
        <SignInPage />
      </Route>

      <Route path={ROUTES.PUBLIC.OLD_SIGNUP}>
        <GetStartedPage />
      </Route>

      {/* ===========================================
          BUYER ROUTES - Buyer role required
         =========================================== */}
      <Route path={ROUTES.MARKETPLACE}>
        {() => (
          <ProtectedRoute role="buyer">
            <BuyerLayout>
              <Listings />
            </BuyerLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.MARKETPLACE_LISTINGS}>
        {() => (
          <ProtectedRoute role="buyer">
            <BuyerLayout>
              <Listings />
            </BuyerLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path="/produce/:id">
        {() => (
          <ProtectedRoute role="buyer">
            <ProductDetailRouter />
          </ProtectedRoute>
        )}
      </Route>

      <Route path="/product/:id">
        {() => (
          <ProtectedRoute role="buyer">
            <ProductDetailRouter />
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.CART}>
        {() => (
          <ProtectedRoute role="buyer">
            <CartNew />
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.CHECKOUT}>
        {() => (
          <ProtectedRoute role="buyer">
            <CheckoutNew />
          </ProtectedRoute>
        )}
      </Route>

      <Route path="/orders/:id">
        {() => (
          <ProtectedRoute role="buyer">
            <OrderTrackingNew />
          </ProtectedRoute>
        )}
      </Route>

      <Route path="/order/:id">
        {() => (
          <ProtectedRoute role="buyer">
            <OrderTrackingNew />
          </ProtectedRoute>
        )}
      </Route>

      {/* /home route - redirects to marketplace for retail buyers */}
      <Route path="/home">
        {() => (
          <ProtectedRoute role="buyer">
            <BuyerLayout>
              <Listings />
            </BuyerLayout>
          </ProtectedRoute>
        )}
      </Route>

      {/* ===========================================
          BULK BUYER ROUTES - Bulk buyer only
         =========================================== */}
      <Route path="/bulk">
        {() => (
          <ProtectedRoute role="buyer" requireBulk>
            <BulkLayout>
              <BulkHome />
            </BulkLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.BULK_MARKET}>
        {() => (
          <ProtectedRoute role="buyer" requireBulk>
            <BulkLayout>
              <BulkMarketplace />
            </BulkLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path="/bulk/product/:id">
        {() => (
          <ProtectedRoute role="buyer" requireBulk>
            <BulkLayout>
              <BulkProductDetail />
            </BulkLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.BULK_CART}>
        {() => (
          <ProtectedRoute role="buyer" requireBulk>
            <BulkLayout>
              <BulkCart />
            </BulkLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.BULK_CHECKOUT}>
        {() => (
          <ProtectedRoute role="buyer" requireBulk>
            <BulkLayout>
              <BulkCheckout />
            </BulkLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.BULK_DASHBOARD}>
        {() => (
          <ProtectedRoute role="buyer" requireBulk>
            <BulkLayout>
              <BulkDashboard />
            </BulkLayout>
          </ProtectedRoute>
        )}
      </Route>

      {/* ===========================================
          FARMER ROUTES - Farmer role required
         =========================================== */}
      <Route path={ROUTES.FARMER_HOME}>
        {(params) => (
          <ProtectedRoute role="farmer">
            <FarmerLayout>
              <FarmerDashboard {...params} />
            </FarmerLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.FARMER_LISTINGS}>
        {(params) => (
          <ProtectedRoute role="farmer">
            <FarmerLayout>
              <MyListings {...params} />
            </FarmerLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.FARMER_ADD_LISTING}>
        {(params) => (
          <ProtectedRoute role="farmer">
            <FarmerLayout>
              <CreateListing {...params} />
            </FarmerLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.FARMER_ORDERS}>
        {(params) => (
          <ProtectedRoute role="farmer">
            <FarmerLayout>
              <FarmerOrders {...params} />
            </FarmerLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.FARMER_PAYOUTS}>
        {(params) => (
          <ProtectedRoute role="farmer">
            <FarmerLayout>
              <Payouts {...params} />
            </FarmerLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.FARMER_MESSAGES}>
        {(params) => (
          <ProtectedRoute role="farmer">
            <FarmerLayout>
              <Messages {...params} />
            </FarmerLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.FARMER_SETTINGS}>
        {(params) => (
          <ProtectedRoute role="farmer">
            <FarmerLayout>
              <Settings {...params} />
            </FarmerLayout>
          </ProtectedRoute>
        )}
      </Route>

      {/* ===========================================
          ADMIN ROUTES - Admin role required
         =========================================== */}
      <Route path={ROUTES.ADMIN_HOME}>
        {(params) => (
          <ProtectedRoute role="admin">
            <AdminLayout>
              <AdminDashboard {...params} />
            </AdminLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.ADMIN_ORDERS}>
        {(params) => (
          <ProtectedRoute role="admin">
            <AdminLayout>
              <AdminOrders {...params} />
            </AdminLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.ADMIN_BATCHES}>
        {(params) => (
          <ProtectedRoute role="admin">
            <AdminLayout>
              <AdminBatches {...params} />
            </AdminLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.ADMIN_FARMERS}>
        {(params) => (
          <ProtectedRoute role="admin">
            <AdminLayout>
              <Farmers {...params} />
            </AdminLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.ADMIN_BUYERS}>
        {(params) => (
          <ProtectedRoute role="admin">
            <AdminLayout>
              <Buyers {...params} />
            </AdminLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.ADMIN_QUALITY}>
        {(params) => (
          <ProtectedRoute role="admin">
            <AdminLayout>
              <QualityChecks {...params} />
            </AdminLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.ADMIN_ALERTS}>
        {(params) => (
          <ProtectedRoute role="admin">
            <AdminLayout>
              <InventoryAlerts {...params} />
            </AdminLayout>
          </ProtectedRoute>
        )}
      </Route>

      <Route path={ROUTES.ADMIN_SETTINGS}>
        {(params) => (
          <ProtectedRoute role="admin">
            <AdminLayout>
              <AdminSettings {...params} />
            </AdminLayout>
          </ProtectedRoute>
        )}
      </Route>

      {/* 404 - Must be last */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BuyerProvider>
        <CartProvider>
          <BulkCartProvider>
            <TooltipProvider>
              <Toaster />
              <Router />
            </TooltipProvider>
          </BulkCartProvider>
        </CartProvider>
      </BuyerProvider>
    </QueryClientProvider>
  );
}

export default App;
