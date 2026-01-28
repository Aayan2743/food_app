import React from 'react';
import { motion } from 'framer-motion';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 lg:py-24 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="space-y-4"
              >
                <img
                  src="https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=300&fit=crop"
                  alt="Traditional cooking"
                  className="rounded-2xl w-full h-48 object-cover shadow-soft"
                />
                <img
                  src="https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=400&fit=crop"
                  alt="Fresh ingredients"
                  className="rounded-2xl w-full h-56 object-cover shadow-soft"
                />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="space-y-4 pt-8"
              >
                <img
                  src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&h=400&fit=crop"
                  alt="Idli sambar"
                  className="rounded-2xl w-full h-56 object-cover shadow-soft"
                />
                <img
                  src="https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=400&h=300&fit=crop"
                  alt="Filter coffee"
                  className="rounded-2xl w-full h-48 object-cover shadow-soft"
                />
              </motion.div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 rounded-full blur-3xl" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:pl-8"
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4"
            >
              Our Story
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight"
            >
              A Legacy of <span className="text-primary">Authentic</span> Flavors
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground leading-relaxed mb-6"
            >
              Founded in 2010, SpiceGarden began as a small family kitchen with 
              a big dream – to bring the authentic taste of South India to every 
              home. Our recipes have been passed down through three generations, 
              each dish telling a story of tradition, love, and the vibrant 
              culture of South India.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="text-muted-foreground leading-relaxed mb-8"
            >
              From the crispy dosas of Tamil Nadu to the aromatic fish curries 
              of Kerala, we bring you the best of South Indian cuisine, prepared 
              with fresh ingredients and authentic spices sourced directly from 
              the spice gardens of the Western Ghats.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-6"
            >
              {[
                { value: '15+', label: 'Years of Excellence' },
                { value: '100+', label: 'Traditional Recipes' },
                { value: '50K+', label: 'Happy Customers' },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-primary font-serif">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
