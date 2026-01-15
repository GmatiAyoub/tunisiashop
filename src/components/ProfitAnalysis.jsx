import React from 'react';
import { DollarSign, TrendingUp, Percent, AlertCircle } from 'lucide-react';

const ProfitAnalysis = ({ products }) => {
  const calculateTotalInvestment = () => {
    return products.reduce((total, product) => {
      return total + (product.quantity * product.purchasePrice);
    }, 0);
  };

  const calculatePotentialRevenue = () => {
    return products.reduce((total, product) => {
      return total + (product.quantity * product.salePrice);
    }, 0);
  };

  const calculatePotentialProfit = () => {
    return calculatePotentialRevenue() - calculateTotalInvestment();
  };

  const calculateProfitPercentage = () => {
    const investment = calculateTotalInvestment();
    if (investment === 0) return 0;
    return (calculatePotentialProfit() / investment) * 100;
  };

  const calculateActualRevenue = () => {
    return products.reduce((total, product) => {
      return total + (product.sales * product.salePrice);
    }, 0);
  };

  const calculateActualProfit = () => {
    const actualRevenue = calculateActualRevenue();
    const actualInvestment = products.reduce((total, product) => {
      return total + (product.sales * product.purchasePrice);
    }, 0);
    return actualRevenue - actualInvestment;
  };

  const totalInvestment = calculateTotalInvestment();
  const potentialRevenue = calculatePotentialRevenue();
  const potentialProfit = calculatePotentialProfit();
  const profitPercentage = calculateProfitPercentage();
  const actualRevenue = calculateActualRevenue();
  const actualProfit = calculateActualProfit();

  return (
    <div className="space-y-8">
      {/* Cartes de synthèse */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-linear-to-br from-[#A594F9] to-[#5E548E] p-6 rounded-xl">
          <div className="flex items-center">
            <DollarSign className="w-8 h-8 mr-4" />
            <div>
              <div className="text-sm opacity-90">Investissement Total</div>
              <div className="text-2xl font-bold">{totalInvestment.toFixed(2)} DT</div>
            </div>
          </div>
        </div>

        <div className="bg-linear-to-br from-[#5E548E] to-[#22223B] p-6 rounded-xl">
          <div className="flex items-center">
            <TrendingUp className="w-8 h-8 mr-4" />
            <div>
              <div className="text-sm opacity-90">Revenu Potentiel</div>
              <div className="text-2xl font-bold text-green-400">{potentialRevenue.toFixed(2)} DT</div>
            </div>
          </div>
        </div>

        <div className="bg-linear-to-br from-[#9A8C98] to-[#22223B] p-6 rounded-xl">
          <div className="flex items-center">
            <DollarSign className="w-8 h-8 mr-4" />
            <div>
              <div className="text-sm opacity-90">Profit Potentiel</div>
              <div className="text-2xl font-bold text-green-400">{potentialProfit.toFixed(2)} DT</div>
            </div>
          </div>
        </div>

        <div className="bg-linear-to-br from-[#22223B] to-[#5E548E] p-6 rounded-xl">
          <div className="flex items-center">
            <Percent className="w-8 h-8 mr-4" />
            <div>
              <div className="text-sm opacity-90">Rendement Potentiel</div>
              <div className="text-2xl font-bold text-green-400">{profitPercentage.toFixed(1)}%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistiques réelles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#22223B]/50 backdrop-blur-sm rounded-xl border border-[#A594F9]/20 p-6">
          <h3 className="text-xl font-bold mb-4">Statistiques Réelles</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-[#5E548E]/20 rounded-lg">
              <span>Revenu Réel :</span>
              <span className="font-bold text-green-400">{actualRevenue.toFixed(2)} DT</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-[#5E548E]/20 rounded-lg">
              <span>Profit Réel :</span>
              <span className="font-bold text-green-400">{actualProfit.toFixed(2)} DT</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-[#5E548E]/20 rounded-lg">
              <span>Produits Vendus :</span>
              <span className="font-bold text-[#A594F9]">
                {products.reduce((total, p) => total + p.sales, 0)}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-[#22223B]/50 backdrop-blur-sm rounded-xl border border-[#A594F9]/20 p-6">
          <h3 className="text-xl font-bold mb-4">Taux de Vente</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-[#5E548E]/20 rounded-lg">
              <span>Stock Total :</span>
              <span className="font-bold">
                {products.reduce((total, p) => total + p.quantity, 0)}
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-[#5E548E]/20 rounded-lg">
              <span>Ventes Totales :</span>
              <span className="font-bold text-[#A594F9]">
                {products.reduce((total, p) => total + p.sales, 0)}
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-[#5E548E]/20 rounded-lg">
              <span>Taux de Rotation :</span>
              <span className="font-bold text-green-400">
                {products.length > 0 ? 
                  ((products.reduce((total, p) => total + p.sales, 0) / 
                    Math.max(1, products.reduce((total, p) => total + p.quantity + p.sales, 0))) * 100).toFixed(1) 
                  : 0}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Détails de rentabilité */}
      <div className="bg-[#22223B]/50 backdrop-blur-sm rounded-xl border border-[#A594F9]/20 p-6">
        <h2 className="text-2xl font-bold mb-6">Analyse de Rentabilité par Produit</h2>
        
        {products.length === 0 ? (
          <div className="text-center py-8">
            <AlertCircle className="w-12 h-12 mx-auto mb-4 text-[#9A8C98] opacity-50" />
            <p className="text-[#9A8C98]">Aucun produit à analyser.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#9A8C98]/30">
                  <th className="text-left py-3 px-4">Produit</th>
                  <th className="text-left py-3 px-4">Marge/Unité</th>
                  <th className="text-left py-3 px-4">Marge Totale</th>
                  <th className="text-left py-3 px-4">Rendement %</th>
                  <th className="text-left py-3 px-4">Statut</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => {
                  const profitPerUnit = product.salePrice - product.purchasePrice;
                  const totalProfit = profitPerUnit * product.quantity;
                  const roi = product.purchasePrice > 0 ? (profitPerUnit / product.purchasePrice) * 100 : 0;
                  
                  return (
                    <tr key={product.id} className="border-b border-[#9A8C98]/10 hover:bg-[#5E548E]/20">
                      <td className="py-3 px-4">
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-[#9A8C98]">Stock: {product.quantity}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className={`font-bold ${profitPerUnit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {profitPerUnit.toFixed(2)} DT
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className={`font-bold ${totalProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {totalProfit.toFixed(2)} DT
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className={`font-bold ${roi >= 50 ? 'text-green-400' : roi >= 20 ? 'text-yellow-400' : 'text-orange-400'}`}>
                          {roi.toFixed(1)}%
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        {roi >= 100 ? (
                          <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">Excellent</span>
                        ) : roi >= 50 ? (
                          <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">Bon</span>
                        ) : roi >= 20 ? (
                          <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm">Moyen</span>
                        ) : (
                          <span className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm">Faible</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfitAnalysis;