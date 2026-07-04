import { useState } from 'react';
import Navbar from '../components/Navbar';
import CategoryMenu from '../components/CategoryMenu';
import HeroBanners from '../components/HeroBanners';
import OfferBanners from '../components/OfferBanners';
import ProductList from '../components/ProductList';
import FashionTab from '../components/FashionTab';
import MobilesTab from '../components/MobilesTab';
import BeautyTab from '../components/BeautyTab';
import ElectronicsTab from '../components/ElectronicsTab';
import HomeTab from '../components/HomeTab';
import AppliancesTab from '../components/AppliancesTab';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState(1);
  const [activeCategoryName, setActiveCategoryName] = useState('For You');

  const renderContent = () => {
    switch (activeCategoryName.toLowerCase()) {
      case 'fashion':
        return <FashionTab />;
      case 'mobiles':
        return <MobilesTab />;
      case 'beauty':
        return <BeautyTab />;
      case 'electronics':
        return <ElectronicsTab />;
      case 'home':
        return <HomeTab />;
      case 'appliances':
        return <AppliancesTab />;
      default:
        return (
          <>
            <HeroBanners />
            <OfferBanners />
            <ProductList onViewAll={(name) => {
              setActiveCategoryName(name);
              const ids: Record<string, number> = {
                'Fashion': 2,
                'Mobiles': 3,
                'Beauty': 4,
                'Electronics': 5,
                'Home': 6,
                'Appliances': 7
              };
              setActiveCategory(ids[name] || 1);
            }} />
          </>
        );
    }
  };

  return (
    <div>
      <Navbar />
      <CategoryMenu 
        activeCategory={activeCategory} 
        setActiveCategory={setActiveCategory}
        setActiveCategoryName={setActiveCategoryName}
      />
      {renderContent()}
    </div>
  );
}
