import React from 'react';
import { Package, BarChart3, TrendingUp, Layers, FileText } from 'lucide-react';

const Header = ({ activeTab, setActiveTab }) => {
  return (
    <header className="bg-[#22223B]/90 backdrop-blur-sm border-b border-[#A594F9]/20">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
            <div className="p-2 bg-[#A594F9] rounded-lg">
              <Package className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">TunisiaShop Pro</h1>
              <p className="text-[#9A8C98]">Gestion Commerciale Simplifiée</p>
            </div>
          </div>
          
          <nav className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'products' ? 'bg-[#A594F9]' : 'bg-[#22223B] hover:bg-[#5E548E]'}`}
            >
              <Package className="inline mr-2 w-5 h-5" />
              Produits
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'analytics' ? 'bg-[#A594F9]' : 'bg-[#22223B] hover:bg-[#5E548E]'}`}
            >
              <BarChart3 className="inline mr-2 w-5 h-5" />
              Statistiques
            </button>
            <button
              onClick={() => setActiveTab('profit')}
              className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'profit' ? 'bg-[#A594F9]' : 'bg-[#22223B] hover:bg-[#5E548E]'}`}
            >
              <TrendingUp className="inline mr-2 w-5 h-5" />
              Rentabilité
            </button>
            <button
              onClick={() => setActiveTab('categories')}
              className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'categories' ? 'bg-[#A594F9]' : 'bg-[#22223B] hover:bg-[#5E548E]'}`}
            >
              <Layers className="inline mr-2 w-5 h-5" />
              Catégories
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;