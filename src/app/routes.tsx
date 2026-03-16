import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { Shop } from "./components/Shop";
import { ProductDetail } from "./components/ProductDetail";
import { Cart } from "./components/Cart";
import { Login } from "./components/Login";
import { Signup } from "./components/Signup";
import { Account } from "./components/Account";
import { AdminDashboard } from "./components/admin/AdminDashboard";
import { AdminProducts } from "./components/admin/AdminProducts";
import { AdminOrders } from "./components/admin/AdminOrders";
import { AdminHomepage } from "./components/admin/AdminHomepage";
import { AdminCategories } from "./components/admin/AdminCategories";
import { AdminClients } from "./components/admin/AdminClients";
import { AdminPayments } from "./components/admin/AdminPayments";
import { AdminShipping } from "./components/admin/AdminShipping";
import { AdminCoupons } from "./components/admin/AdminCoupons";
import { AdminReports } from "./components/admin/AdminReports";
import { AdminSettings } from "./components/admin/AdminSettings";
import { AdminSecurity } from "./components/admin/AdminSecurity";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "shop", Component: Shop },
      { path: "product/:id", Component: ProductDetail },
      { path: "cart", Component: Cart },
      { path: "login", Component: Login },
      { path: "signup", Component: Signup },
      { path: "account", Component: Account },
      { path: "admin", Component: AdminDashboard },
      { path: "admin/products", Component: AdminProducts },
      { path: "admin/categories", Component: AdminCategories },
      { path: "admin/orders", Component: AdminOrders },
      { path: "admin/clients", Component: AdminClients },
      { path: "admin/payments", Component: AdminPayments },
      { path: "admin/shipping", Component: AdminShipping },
      { path: "admin/coupons", Component: AdminCoupons },
      { path: "admin/homepage", Component: AdminHomepage },
      { path: "admin/reports", Component: AdminReports },
      { path: "admin/settings", Component: AdminSettings },
      { path: "admin/security", Component: AdminSecurity },
      { path: "*", Component: NotFound },
    ],
  },
]);