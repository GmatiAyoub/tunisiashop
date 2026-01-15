import React from 'react';
import { Package, PlusCircle } from 'lucide-react';
import ProductCard from './ProductCard';

const ProductList = ({ 
  products, 
  updateProductSales, 
  setShowAddForm,
  categories 
}) => {
  return (
    <div className="bg-[#22223B]/50 backdrop-blur-sm rounded-xl border border-[#A594F9]/20 p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold flex items-center">
          <Package className="mr-3" />
          Liste des Produits ({products.length})
        </h2>
        <div className="flex flex-col sm:flex-row gap-2">
          {categories.length === 0 && (
            <div className="text-yellow-400 text-sm mb-2 sm:mb-0 sm:mr-2">
              Créez d'abord une catégorie avant d'ajouter des produits
            </div>
          )}
          <button
            onClick={() => setShowAddForm(true)}
            disabled={categories.length === 0}
            className={`bg-linear-to-r from-[#A594F9] to-[#5E548E] text-white font-bold py-2 px-4 rounded-lg flex items-center space-x-2 transition-all ${
              categories.length === 0 
                ? 'opacity-50 cursor-not-allowed' 
                : 'hover:from-[#9A8C98] hover:to-[#22223B] hover:scale-105'
            }`}
          >
            <PlusCircle className="w-5 h-5" />
            <span>Ajouter un Produit</span>
          </button>
        </div>
      </div>
      
      {products.length === 0 ? (
        <div className="text-center py-12">
          <Package className="w-16 h-16 mx-auto mb-4 text-[#9A8C98] opacity-50" />
          <h3 className="text-xl font-bold mb-2">Aucun produit</h3>
          <p className="text-[#9A8C98]">
            Commencez par créer des catégories, puis ajoutez vos produits.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              updateProductSales={updateProductSales}
              categories={categories}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;