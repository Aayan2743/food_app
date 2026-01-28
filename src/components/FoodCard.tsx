import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Plus, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { MenuItem } from '@/data/mockData';
import { useApp } from '@/context/AppContext';

interface FoodCardProps {
  item: MenuItem;
}

const FoodCard: React.FC<FoodCardProps> = ({ item }) => {
  const { t } = useTranslation();
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useApp();
  const [isAdding, setIsAdding] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart(item);
    setTimeout(() => setIsAdding(false), 600);
  };

  const handleWishlistToggle = () => {
    if (isInWishlist(item.id)) {
      removeFromWishlist(item.id);
    } else {
      addToWishlist(item);
    }
  };

  const inWishlist = isInWishlist(item.id);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -5 }}
      className="card-premium overflow-hidden group"
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 skeleton-shimmer" />
        )}
        <img
          src={item.image}
          alt={item.name}
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        
        {/* Overlay Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
          {/* Veg/Non-veg Badge */}
          <div className={item.isVeg ? 'badge-veg' : 'badge-nonveg'} />
          
          {/* Popular Badge */}
          {item.isPopular && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="px-2 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-lg"
            >
              Popular
            </motion.span>
          )}
        </div>

        {/* Wishlist Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleWishlistToggle}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
            inWishlist
              ? 'bg-accent text-accent-foreground'
              : 'bg-background/80 backdrop-blur-sm text-foreground hover:bg-accent hover:text-accent-foreground'
          }`}
        >
          <Heart
            className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`}
          />
        </motion.button>

        {/* Flying Animation */}
        <AnimatePresence>
          {isAdding && (
            <motion.div
              initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              animate={{ opacity: 0, scale: 0.5, x: 100, y: -100 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-primary rounded-full flex items-center justify-center"
            >
              <Plus className="w-8 h-8 text-primary-foreground" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title & Rating */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif font-semibold text-lg text-foreground leading-tight">
            {item.name}
          </h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star className="w-4 h-4 fill-primary text-primary" />
            <span className="text-sm font-medium text-foreground">
              {item.rating}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2">
          {item.description}
        </p>

        {/* Price & Add Button */}
        <div className="flex items-center justify-between pt-2">
          <div className="text-xl font-bold text-foreground">
            ₹{item.price}
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            disabled={isAdding}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl font-medium text-sm hover:shadow-warm transition-shadow disabled:opacity-70"
          >
            <Plus className="w-4 h-4" />
            <span>{t('menu.addToCart')}</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default FoodCard;
