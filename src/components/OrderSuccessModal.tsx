import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useApp } from '@/context/AppContext';

const OrderSuccessModal: React.FC = () => {
  const { t } = useTranslation();
  const { showOrderSuccess, setShowOrderSuccess, lastOrderId } = useApp();

  const confettiColors = ['#F59E0B', '#EF4444', '#10B981', '#3B82F6', '#8B5CF6'];

  useEffect(() => {
    if (showOrderSuccess) {
      const timer = setTimeout(() => {
        setShowOrderSuccess(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showOrderSuccess, setShowOrderSuccess]);

  const copyOrderId = () => {
    navigator.clipboard.writeText(lastOrderId);
  };

  return (
    <AnimatePresence>
      {showOrderSuccess && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-foreground/60 backdrop-blur-sm z-50"
          />

          {/* Confetti */}
          <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: '50vw',
                  y: '-10vh',
                  opacity: 1,
                  scale: Math.random() * 0.5 + 0.5,
                }}
                animate={{
                  x: `${Math.random() * 100}vw`,
                  y: '110vh',
                  rotate: Math.random() * 720,
                }}
                transition={{
                  duration: Math.random() * 2 + 2,
                  delay: Math.random() * 0.5,
                  ease: 'linear',
                }}
                style={{
                  position: 'absolute',
                  width: '10px',
                  height: '10px',
                  borderRadius: Math.random() > 0.5 ? '50%' : '2px',
                  backgroundColor: confettiColors[Math.floor(Math.random() * confettiColors.length)],
                }}
              />
            ))}
          </div>

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 50 }}
            transition={{ type: 'spring', damping: 15, stiffness: 200 }}
            className="modal-center w-[90%] max-w-md bg-background rounded-3xl shadow-elevated overflow-hidden z-50"
          >
            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowOrderSuccess(false)}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-muted transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </motion.button>

            {/* Content */}
            <div className="p-8 text-center">
              {/* Success Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2, stiffness: 200 }}
                className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-100 mb-6"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.4, stiffness: 200 }}
                  className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center"
                >
                  <motion.div
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  >
                    <Check className="w-8 h-8 text-white" strokeWidth={3} />
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Title */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2"
              >
                {t('orderSuccess.title')}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-muted-foreground mb-6"
              >
                {t('orderSuccess.subtitle')}
              </motion.p>

              {/* Order ID */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-muted rounded-xl p-4 mb-6"
              >
                <p className="text-sm text-muted-foreground mb-1">{t('orderSuccess.orderId')}</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="font-mono font-bold text-lg text-foreground">
                    {lastOrderId}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={copyOrderId}
                    className="p-1.5 rounded-lg hover:bg-background transition-colors"
                  >
                    <Copy className="w-4 h-4 text-muted-foreground" />
                  </motion.button>
                </div>
              </motion.div>

              {/* Coupon */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-primary/10 border border-primary/20 rounded-xl p-4 mb-6"
              >
                <p className="text-sm text-primary font-medium mb-1">
                  🎁 You've earned a coupon!
                </p>
                <p className="font-mono font-bold text-lg text-primary">
                  SPICE20
                </p>
                <p className="text-xs text-primary/70 mt-1">
                  20% off on your next order
                </p>
              </motion.div>

              {/* Close Button */}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowOrderSuccess(false)}
                className="w-full btn-primary py-4"
              >
                {t('orderSuccess.continueShopping')}
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default OrderSuccessModal;
