import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Wallet, Smartphone, Loader2, ArrowLeft, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartSidebar from '@/components/CartSidebar';
import LoginModal from '@/components/LoginModal';
import OrderSuccessModal from '@/components/OrderSuccessModal';
import { useApp } from '@/context/AppContext';

const CheckoutPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const paymentMethods = [
    { id: 'upi', name: t('checkout.upi'), icon: Smartphone, description: 'Google Pay, PhonePe, Paytm' },
    { id: 'card', name: t('checkout.card'), icon: CreditCard, description: 'Credit or Debit Card' },
    { id: 'wallet', name: t('checkout.wallet'), icon: Wallet, description: 'Paytm, Amazon Pay' },
  ];

  const {
    cart,
    cartTotal,
    clearCart,
    setShowOrderSuccess,
    setLastOrderId,
    addOrder,
    isLoggedIn,
  } = useApp();

  const [selectedPayment, setSelectedPayment] = useState('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [address, setAddress] = useState({
    name: 'John Doe',
    phone: '+91 98765 43210',
    address: '123 Main Street, MG Road, Bangalore, Karnataka 560001',
  });

  const tax = Math.round(cartTotal * 0.05);
  const deliveryFee = cartTotal > 500 ? 0 : 40;
  const total = cartTotal + tax + deliveryFee;

  const handlePayment = () => {
    setIsProcessing(true);
    
    setTimeout(() => {
      const orderId = `ORD-${Date.now().toString().slice(-8)}`;
      
      addOrder({
        id: orderId,
        items: cart,
        total: total,
        status: 'preparing',
        date: new Date().toISOString().split('T')[0],
      });

      clearCart();
      setLastOrderId(orderId);
      setIsProcessing(false);
      setShowOrderSuccess(true);
      navigate('/');
    }, 2000);
  };

  if (!isLoggedIn) {
    navigate('/');
    return null;
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 pb-16">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-md mx-auto text-center py-16"
            >
              <div className="text-6xl mb-4">🛒</div>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
                {t('cart.empty')}
              </h2>
              <p className="text-muted-foreground mb-6">
                {t('cart.emptyDesc')}
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/')}
                className="btn-primary"
              >
                {t('nav.menu')}
              </motion.button>
            </motion.div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CartSidebar />
      <LoginModal />
      <OrderSuccessModal />

      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Back Button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ x: -5 }}
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>{t('nav.menu')}</span>
          </motion.button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Delivery & Payment */}
            <div className="lg:col-span-2 space-y-6">
              {/* Delivery Address */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card-premium p-6"
              >
                <h2 className="font-serif text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  {t('checkout.deliveryAddress')}
                </h2>
                <div className="bg-muted/50 rounded-xl p-4">
                  <p className="font-medium text-foreground">{address.name}</p>
                  <p className="text-sm text-muted-foreground mt-1">{address.phone}</p>
                  <p className="text-sm text-muted-foreground mt-1">{address.address}</p>
                </div>
              </motion.div>

              {/* Payment Methods */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="card-premium p-6"
              >
                <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
                  {t('checkout.paymentMethod')}
                </h2>
                <div className="space-y-3">
                  {paymentMethods.map((method) => (
                    <motion.button
                      key={method.id}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => setSelectedPayment(method.id)}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-colors ${
                        selectedPayment === method.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/30'
                      }`}
                    >
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          selectedPayment === method.id
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        <method.icon className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                        <p className="font-medium text-foreground">{method.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {method.description}
                        </p>
                      </div>
                      <div
                        className={`ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          selectedPayment === method.id
                            ? 'border-primary'
                            : 'border-muted-foreground'
                        }`}
                      >
                        {selectedPayment === method.id && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-2.5 h-2.5 rounded-full bg-primary"
                          />
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="card-premium p-6 sticky top-24"
              >
                <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
                  {t('checkout.orderSummary')}
                </h2>

                {/* Items */}
                <div className="space-y-3 mb-6">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-foreground">
                        {item.name} x{item.quantity}
                      </span>
                      <span className="font-medium">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Divider */}
                <div className="border-t border-border pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{t('cart.subtotal')}</span>
                    <span>₹{cartTotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{t('cart.tax')}</span>
                    <span>₹{tax}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery</span>
                    <span className={deliveryFee === 0 ? 'text-green-600' : ''}>
                      {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                    </span>
                  </div>
                  {cartTotal < 500 && (
                    <p className="text-xs text-primary">
                      Add ₹{500 - cartTotal} more for free delivery
                    </p>
                  )}
                </div>

                {/* Total */}
                <div className="border-t border-border mt-4 pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>{t('cart.total')}</span>
                    <span className="text-primary">₹{total}</span>
                  </div>
                </div>

                {/* Pay Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="w-full btn-primary mt-6 py-4 flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>{t('checkout.processing')}</span>
                    </>
                  ) : (
                    <span>{t('checkout.placeOrder')} ₹{total}</span>
                  )}
                </motion.button>

                <p className="text-xs text-center text-muted-foreground mt-4">
                  🔒 Secure payment powered by industry-standard encryption
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CheckoutPage;
