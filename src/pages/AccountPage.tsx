import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Package,
  Heart,
  ArrowLeft,
  ShoppingCart,
  Trash2,
  Clock,
  CheckCircle,
  ChefHat,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartSidebar from '@/components/CartSidebar';
import LoginModal from '@/components/LoginModal';
import { useApp } from '@/context/AppContext';

type AccountTab = 'orders' | 'wishlist';

const AccountPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const {
    orders,
    wishlist,
    removeFromWishlist,
    addToCart,
    isLoggedIn,
    setIsLoggedIn,
  } = useApp();
  const [activeTab, setActiveTab] = useState<AccountTab>('orders');

  const statusConfig = {
    preparing: { label: t('account.orderStatus.preparing'), icon: ChefHat, color: 'text-orange-500 bg-orange-50' },
    ready: { label: t('account.orderStatus.onTheWay'), icon: Clock, color: 'text-blue-500 bg-blue-50' },
    delivered: { label: t('account.orderStatus.delivered'), icon: CheckCircle, color: 'text-green-500 bg-green-50' },
  };

  if (!isLoggedIn) {
    navigate('/');
    return null;
  }

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CartSidebar />
      <LoginModal />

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

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="card-premium p-6 sticky top-24">
                {/* User Info */}
                <div className="text-center mb-6 pb-6 border-b border-border">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <span className="text-3xl">👤</span>
                  </div>
                  <h2 className="font-serif text-lg font-semibold text-foreground">
                    {t('login.title')}
                  </h2>
                  <p className="text-sm text-muted-foreground">+91 98765 43210</p>
                </div>

                {/* Navigation */}
                <div className="space-y-2">
                  <motion.button
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveTab('orders')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                      activeTab === 'orders'
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-muted text-foreground'
                    }`}
                  >
                    <Package className="w-5 h-5" />
                    <span className="font-medium">{t('account.orders')}</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveTab('wishlist')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                      activeTab === 'wishlist'
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-muted text-foreground'
                    }`}
                  >
                    <Heart className="w-5 h-5" />
                    <span className="font-medium">{t('account.wishlist')}</span>
                    {wishlist.length > 0 && (
                      <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${
                        activeTab === 'wishlist'
                          ? 'bg-primary-foreground/20'
                          : 'bg-primary/10 text-primary'
                      }`}>
                        {wishlist.length}
                      </span>
                    )}
                  </motion.button>
                </div>

                {/* Logout */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleLogout}
                  className="w-full mt-6 py-3 text-destructive border border-destructive/20 rounded-xl hover:bg-destructive/10 transition-colors font-medium"
                >
                  {t('account.logout')}
                </motion.button>
              </div>
            </motion.div>

            {/* Content Area */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-3"
            >
              <AnimatePresence mode="wait">
                {/* Orders Tab */}
                {activeTab === 'orders' && (
                  <motion.div
                    key="orders"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                      {t('account.orders')}
                    </h2>

                    {orders.length === 0 ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="card-premium p-12 text-center"
                      >
                        <motion.div
                          animate={{ y: [0, -10, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="text-6xl mb-4"
                        >
                          📦
                        </motion.div>
                        <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                          {t('account.ordersEmpty')}
                        </h3>
                        <p className="text-muted-foreground mb-6">
                          {t('account.ordersEmptyDesc')}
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
                    ) : (
                      <div className="space-y-4">
                        {orders.map((order, index) => {
                          const status = statusConfig[order.status];
                          return (
                            <motion.div
                              key={order.id}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="card-premium p-6"
                            >
                              {/* Header */}
                              <div className="flex flex-wrap items-center justify-between gap-4 mb-4 pb-4 border-b border-border">
                                <div>
                                  <p className="font-mono font-semibold text-foreground">
                                    {order.id}
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    {order.date}
                                  </p>
                                </div>
                                <div
                                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${status.color}`}
                                >
                                  <status.icon className="w-4 h-4" />
                                  <span className="text-sm font-medium">
                                    {status.label}
                                  </span>
                                </div>
                              </div>

                              {/* Items */}
                              <div className="space-y-3 mb-4">
                                {order.items.map((item) => (
                                  <div
                                    key={item.id}
                                    className="flex items-center gap-4"
                                  >
                                    <img
                                      src={item.image}
                                      alt={item.name}
                                      className="w-14 h-14 rounded-lg object-cover"
                                    />
                                    <div className="flex-1">
                                      <p className="font-medium text-foreground">
                                        {item.name}
                                      </p>
                                      <p className="text-sm text-muted-foreground">
                                        Qty: {item.quantity} × ₹{item.price}
                                      </p>
                                    </div>
                                    <p className="font-medium text-foreground">
                                      ₹{item.price * item.quantity}
                                    </p>
                                  </div>
                                ))}
                              </div>

                              {/* Total */}
                              <div className="flex items-center justify-between pt-4 border-t border-border">
                                <span className="text-muted-foreground">{t('cart.total')}</span>
                                <span className="text-xl font-bold text-primary">
                                  ₹{order.total}
                                </span>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* Wishlist Tab */}
                {activeTab === 'wishlist' && (
                  <motion.div
                    key="wishlist"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                      {t('account.wishlist')}
                    </h2>

                    {wishlist.length === 0 ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="card-premium p-12 text-center"
                      >
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="text-6xl mb-4"
                        >
                          💝
                        </motion.div>
                        <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                          {t('account.wishlistEmpty')}
                        </h3>
                        <p className="text-muted-foreground mb-6">
                          {t('account.wishlistEmptyDesc')}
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
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <AnimatePresence>
                          {wishlist.map((item, index) => (
                            <motion.div
                              key={item.id}
                              layout
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.9, height: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className="card-premium p-4 flex gap-4"
                            >
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-24 h-24 rounded-xl object-cover"
                              />
                              <div className="flex-1">
                                <div className="flex items-start justify-between gap-2">
                                  <h4 className="font-serif font-semibold text-foreground">
                                    {item.name}
                                  </h4>
                                  <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => removeFromWishlist(item.id)}
                                    className="p-1.5 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </motion.button>
                                </div>
                                <p className="text-lg font-bold text-primary mt-1">
                                  ₹{item.price}
                                </p>
                                <motion.button
                                  whileHover={{ scale: 1.02 }}
                                  whileTap={{ scale: 0.98 }}
                                  onClick={() => addToCart(item)}
                                  className="flex items-center gap-2 mt-2 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium"
                                >
                                  <ShoppingCart className="w-4 h-4" />
                                  <span>{t('menu.addToCart')}</span>
                                </motion.button>
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AccountPage;
