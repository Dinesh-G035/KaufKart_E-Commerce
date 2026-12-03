import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import AppRoutes from './routes/AppRoutes';

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <Toaster
              position="bottom-center"
              toastOptions={{
                duration: 2500,
                style: {
                  background: '#212121',
                  color: '#fff',
                  fontSize: '14px',
                  borderRadius: '10px',
                  padding: '12px 20px',
                },
                success: {
                  iconTheme: { primary: '#26a541', secondary: '#fff' },
                },
                error: {
                  iconTheme: { primary: '#e53935', secondary: '#fff' },
                },
              }}
            />
            <AppRoutes />
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
