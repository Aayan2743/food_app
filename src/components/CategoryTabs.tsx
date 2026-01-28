import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { categories } from '@/data/mockData';

interface CategoryTabsProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const CategoryTabs: React.FC<CategoryTabsProps> = ({
  activeCategory,
  onCategoryChange,
}) => {
  const { t } = useTranslation();

  const getCategoryName = (id: string) => {
    const categoryKeys: Record<string, string> = {
      breakfast: 'categories.breakfast',
      meals: 'categories.meals',
      snacks: 'categories.snacks',
      beverages: 'categories.beverages',
    };
    return t(categoryKeys[id] || id);
  };

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((category) => (
        <motion.button
          key={category.id}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onCategoryChange(category.id)}
          className={`relative flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm whitespace-nowrap transition-colors ${
            activeCategory === category.id
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground hover:bg-muted/80'
          }`}
        >
          <span className="text-lg">{category.icon}</span>
          <span>{getCategoryName(category.id)}</span>
          {activeCategory === category.id && (
            <motion.div
              layoutId="activeTab"
              className="absolute inset-0 bg-primary rounded-xl -z-10"
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          )}
        </motion.button>
      ))}
    </div>
  );
};

export default CategoryTabs;
