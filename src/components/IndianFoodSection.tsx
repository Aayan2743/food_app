import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const IndianFoodSection: React.FC = () => {
  const { t } = useTranslation();

  const indianFoodFacts = [
    {
      titleKey: 'indianFood.spices.title',
      descriptionKey: 'indianFood.spices.description',
      image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&h=400&fit=crop',
    },
    {
      titleKey: 'indianFood.fermentation.title',
      descriptionKey: 'indianFood.fermentation.description',
      image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&h=400&fit=crop',
    },
    {
      titleKey: 'indianFood.coconut.title',
      descriptionKey: 'indianFood.coconut.description',
      image: 'https://images.unsplash.com/photo-1560707303-4e980ce876ad?w=600&h=400&fit=crop',
    },
  ];

  return (
    <section id="indian-food" className="py-16 lg:py-24 bg-coffee text-cream">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block text-4xl mb-4"
          >
            🌿
          </motion.span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            {t('indianFood.title')}
          </h2>
          <p className="text-cream/70 max-w-2xl mx-auto">
            {t('indianFood.subtitle')}
          </p>
        </motion.div>

        <div className="space-y-12">
          {indianFoodFacts.map((fact, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } gap-8 items-center`}
            >
              {/* Image */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="w-full lg:w-1/2"
              >
                <img
                  src={fact.image}
                  alt={t(fact.titleKey)}
                  className="w-full h-64 lg:h-80 object-cover rounded-2xl shadow-elevated"
                />
              </motion.div>

              {/* Content */}
              <div className="w-full lg:w-1/2 lg:px-8">
                <h3 className="font-serif text-2xl md:text-3xl font-bold mb-4 text-primary">
                  {t(fact.titleKey)}
                </h3>
                <p className="text-cream/80 leading-relaxed text-lg">
                  {t(fact.descriptionKey)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndianFoodSection;
