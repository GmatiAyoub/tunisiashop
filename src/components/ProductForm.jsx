import React from 'react';
import { X } from 'lucide-react';

const ProductForm = ({ showAddForm, setShowAddForm, newProduct, setNewProduct, handleAddProduct, categories }) => {
  if (!showAddForm) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-[#22223B] rounded-xl p-6 max-w-md w-full border border-[#A594F9]/30">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Ajouter un Nouveau Produit</h2>
          <button
            onClick={() => setShowAddForm(false)}
            className="p-1 hover:bg-[#5E548E]/30 rounded-lg"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <form onSubmit={handleAddProduct}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Nom du Produit *</label>
              <input
                type="text"
                value={newProduct.name}
                onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                className="w-full bg-[#5E548E]/30 border border-[#9A8C98]/50 rounded-lg px-4 py-2 focus:outline-none focus:border-[#A594F9]"
                placeholder="Ex: Café Espresso"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Quantité Achetée *</label>
              <input
                type="number"
                value={newProduct.quantity}
                onChange={(e) => setNewProduct({...newProduct, quantity: e.target.value})}
                className="w-full bg-[#5E548E]/30 border border-[#9A8C98]/50 rounded-lg px-4 py-2 focus:outline-none focus:border-[#A594F9]"
                placeholder="Ex: 100"
                min="1"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Prix d'Achat * (DT)</label>
                <input
                  type="number"
                  step="0.01"
                  value={newProduct.purchasePrice}
                  onChange={(e) => setNewProduct({...newProduct, purchasePrice: e.target.value})}
                  className="w-full bg-[#5E548E]/30 border border-[#9A8C98]/50 rounded-lg px-4 py-2 focus:outline-none focus:border-[#A594F9]"
                  placeholder="Ex: 0.50"
                  min="0"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Prix de Vente * (DT)</label>
                <input
                  type="number"
                  step="0.01"
                  value={newProduct.salePrice}
                  onChange={(e) => setNewProduct({...newProduct, salePrice: e.target.value})}
                  className="w-full bg-[#5E548E]/30 border border-[#9A8C98]/50 rounded-lg px-4 py-2 focus:outline-none focus:border-[#A594F9]"
                  placeholder="Ex: 2.50"
                  min="0"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Catégorie</label>
              {categories.length === 0 ? (
                <div className="text-yellow-400 text-sm mb-2">
                  Aucune catégorie disponible. Veuillez d'abord créer une catégorie.
                </div>
              ) : (
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                  className="w-full bg-[#5E548E]/30 border border-[#9A8C98]/50 rounded-lg px-4 py-2 focus:outline-none focus:border-[#A594F9]"
                >
                  {categories.map(cat => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
              )}
            </div>
          </div>

          <div className="flex justify-end space-x-3 mt-6">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 rounded-lg bg-[#9A8C98]/20 hover:bg-[#9A8C98]/40 transition-all"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={categories.length === 0}
              className={`px-4 py-2 rounded-lg transition-all ${
                categories.length === 0 
                  ? 'bg-gray-600 cursor-not-allowed' 
                  : 'bg-linear-to-r from-[#A594F9] to-[#5E548E] hover:opacity-90'
              }`}
            >
              Ajouter Produit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;