import { Outlet } from 'react-router';
import { Header } from './Header';
import { Footer } from './Footer';
import { CartProvider } from '../context/CartContext';
import { AuthProvider } from '../context/AuthContext';
import { OrderProvider } from '../context/OrderContext';
import { ProductProvider } from '../context/ProductContext';
import { HomepageProvider } from '../context/HomepageContext';
import { SiteSettingsProvider } from '../context/SiteSettingsContext';
import { Toaster } from './ui/sonner';

export function Root() {
  return (
    <SiteSettingsProvider>
      <AuthProvider>
        <ProductProvider>
          <OrderProvider>
            <HomepageProvider>
              <CartProvider>
                <div className="min-h-screen flex flex-col">
                  <Header />
                  <main className="flex-1">
                    <Outlet />
                  </main>
                  <Footer />
                  <Toaster />
                </div>
              </CartProvider>
            </HomepageProvider>
          </OrderProvider>
        </ProductProvider>
      </AuthProvider>
    </SiteSettingsProvider>
  );
}