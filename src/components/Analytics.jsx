import React from 'react';
import { TrendingUp, AlertCircle } from 'lucide-react';
import CategoryStats from './CategoryStats';

const Analytics = ({ products, categories }) => {
  const getMostSoldProducts = () => {
    const productsWithSales = products.filter(p => p.sales > 0);
    return [...productsWithSales]
      .sort((a, b) => b.sales - a.sales)
      .slice(0, 5);
  };

  const mostSoldProducts = getMostSoldProducts();

  return (
    <div className="space-y-8">
      {/* Produits les plus vendus */}
      <div className="bg-[#22223B]/50 backdrop-blur-sm rounded-xl border border-[#A594F9]/20 p-6">
        <h2 className="text-2xl font-bold mb-6 flex items-center">
          <TrendingUp className="mr-3" />
          Top 5 des Produits les Plus Vendus
        </h2>
        
        {mostSoldProducts.length === 0 ? (
          <div className="text-center py-8">
            <AlertCircle className="w-12 h-12 mx-auto mb-4 text-[#9A8C98] opacity-50" />
            <p className="text-[#9A8C98]">Aucune vente enregistrée pour le moment.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {mostSoldProducts.map((product, index) => {
              const categoryInfo = categories.find(c => c.value === product.category);
              return (
                <div key={product.id} className="flex items-center bg-[#5E548E]/20 p-4 rounded-lg">
                  <div className="w-8 h-8 flex items-center justify-center bg-[#A594F9] rounded-full mr-4 font-bold">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <h3 className="font-medium">{product.name}</h3>
                      <span className="font-bold text-[#A594F9]">{product.sales} ventes</span>
                    </div>
                    <div className="flex justify-between text-sm text-[#9A8C98]">
                      <span>Catégorie: {categoryInfo?.label || 'Non catégorisé'}</span>
                      <span>Stock restant: {product.quantity}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Statistiques par catégorie */}
      <CategoryStats products={products} categories={categories} />
    </div>
  );
};

export default Analytics;