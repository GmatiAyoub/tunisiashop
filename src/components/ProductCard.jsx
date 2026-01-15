import React from 'react';

const ProductCard = ({ product, updateProductSales, categories }) => {
  const profitPerUnit = product.salePrice - product.purchasePrice;
  const totalProfit = profitPerUnit * product.quantity;
  const categoryColor = categories.find(c => c.value === product.category)?.color || '#6D6875';

  return (
    <div className="bg-linear-to-br from-[#5E548E]/30 to-[#22223B]/50 rounded-xl p-5 border border-[#9A8C98]/20 hover:border-[#A594F9]/40 transition-all fade-in">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold">{product.name}</h3>
          <div className="flex items-center mt-1">
            <span 
              className="px-2 py-1 rounded-full text-xs font-medium"
              style={{ backgroundColor: `${categoryColor}40`, color: categoryColor }}
            >
              {categories.find(c => c.value === product.category)?.label || 'Non catégorisé'}
            </span>
            <span className="ml-3 text-sm text-[#9A8C98]">
              Ventes: {product.sales}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-[#A594F9]">{product.salePrice} DT</div>
          <div className="text-sm text-[#9A8C98] line-through">{product.purchasePrice} DT</div>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Quantité en stock</span>
            <span className="font-medium">{product.quantity}</span>
          </div>
          <div className="h-2 bg-[#5E548E]/30 rounded-full overflow-hidden">
            <div 
              className="h-full bg-linear-to-r from-[#A594F9] to-[#9A8C98] rounded-full"
              style={{ 
                width: `${Math.min(100, (product.quantity / Math.max(1, product.quantity + product.sales)) * 100)}%` 
              }}
            ></div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-[#5E548E]/20 p-3 rounded-lg">
            <div className="text-[#9A8C98]">Profit/Unité</div>
            <div className="font-bold text-green-400">{profitPerUnit.toFixed(2)} DT</div>
          </div>
          <div className="bg-[#5E548E]/20 p-3 rounded-lg">
            <div className="text-[#9A8C98]">Profit Total</div>
            <div className="font-bold text-green-400">{totalProfit.toFixed(2)} DT</div>
          </div>
        </div>

        <div className="flex space-x-2 mt-4">
          <button
            onClick={() => {
              const sold = prompt(`Combien de "${product.name}" vendus ?`, "1");
              if (sold && parseInt(sold) > 0 && parseInt(sold) <= product.quantity) {
                updateProductSales(product.id, parseInt(sold));
              } else if (sold && parseInt(sold) > product.quantity) {
                alert(`Stock insuffisant ! Stock disponible : ${product.quantity}`);
              }
            }}
            className="flex-1 bg-linear-to-r from-[#A594F9] to-[#5E548E] hover:opacity-90 py-2 rounded-lg text-sm transition-all"
          >
            Marquer comme vendu
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;