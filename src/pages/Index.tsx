import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import PopularDishes from '@/components/PopularDishes';
import MenuSection from '@/components/MenuSection';
import FeaturesSection from '@/components/FeaturesSection';
import AboutSection from '@/components/AboutSection';
import IndianFoodSection from '@/components/IndianFoodSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import Footer from '@/components/Footer';
import CartSidebar from '@/components/CartSidebar';
import LoginModal from '@/components/LoginModal';
import OrderSuccessModal from '@/components/OrderSuccessModal';

const Index: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CartSidebar />
      <LoginModal />
      <OrderSuccessModal />

      <main>
        <HeroSection />
        <PopularDishes />
        <MenuSection />
        <FeaturesSection />
        <AboutSection />
        <IndianFoodSection />
        <TestimonialsSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
