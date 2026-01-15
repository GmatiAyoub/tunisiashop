import React from 'react';
import { AlertCircle } from 'lucide-react';

const CategoryStats = ({ products, categories }) => {
  const getProductsByCategory = () => {
    const categoryMap = {};
    
    // Initialiser toutes les catégories
    categories.forEach(cat => {
      categoryMap[cat.value] = {
        products: [],
        totalSales: 0,
        totalRevenue: 0,
        info: cat
      };
    });
    
    // Ajouter les produits non catégorisés
    categoryMap['non-categorise'] = {
      products: [],
      totalSales: 0,
      totalRevenue: 0,
      info: { value: 'non-categorise', label: 'Non catégorisé', color: '#9A8C98' }
    };
    
    // Compter les produits par catégorie
    products.forEach(product => {
      const category = categories.find(c => c.value === product.category) ? 
        product.category : 'non-categorise';
      
      categoryMap[category].products.push(product);
      categoryMap[category].totalSales += product.sales;
      categoryMap[category].totalRevenue += (product.sales * product.salePrice);
    });
    
    return categoryMap;
  };

  const categoryData = getProductsByCategory();
  const hasData = Object.values(categoryData).some(data => data.products.length > 0);

  return (
    <div className="bg-[#22223B]/50 backdrop-blur-sm rounded-xl border border-[#A594F9]/20 p-6">
      <h2 className="text-2xl font-bold mb-6">Statistiques par Catégorie</h2>
      
      {!hasData ? (
        <div className="text-center py-8">
          <AlertCircle className="w-12 h-12 mx-auto mb-4 text-[#9A8C98] opacity-50" />
          <p className="text-[#9A8C98]">Aucun produit avec catégorie pour le moment.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(categoryData).map(([categoryKey, data]) => {
            if (data.products.length === 0) return null;
            
            const categoryInfo = data.info;

            return (
              <div 
                key={categoryKey}
                className="bg-linear-to-br from-[#5E548E]/30 to-[#22223B]/50 p-5 rounded-xl border border-[#9A8C98]/20"
              >
                <div className="flex items-center mb-4">
                  <div 
                    className="w-3 h-3 rounded-full mr-3"
                    style={{ backgroundColor: categoryInfo.color }}
                  ></div>
                  <h3 className="text-lg font-bold">{categoryInfo.label}</h3>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="text-sm text-[#9A8C98]">Nombre de produits</div>
                    <div className="text-2xl font-bold">{data.products.length}</div>
                  </div>
                  
                  <div>
                    <div className="text-sm text-[#9A8C98]">Total des ventes</div>
                    <div className="text-xl font-bold text-[#A594F9]">{data.totalSales}</div>
                  </div>
                  
                  <div>
                    <div className="text-sm text-[#9A8C98]">Revenu total</div>
                    <div className="text-xl font-bold text-green-400">{data.totalRevenue.toFixed(2)} DT</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CategoryStats;