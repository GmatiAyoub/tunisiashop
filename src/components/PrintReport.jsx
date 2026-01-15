import React from 'react';
import { Printer } from 'lucide-react';

const PrintReport = ({ products, categories }) => {
  const printReport = () => {
    const totalProducts = products.length;
    const totalStock = products.reduce((sum, p) => sum + p.quantity, 0);
    const totalSales = products.reduce((sum, p) => sum + p.sales, 0);
    const totalInvestment = products.reduce((sum, p) => sum + (p.quantity * p.purchasePrice), 0);
    const totalRevenue = products.reduce((sum, p) => sum + (p.sales * p.salePrice), 0);
    const totalPotentialRevenue = products.reduce((sum, p) => sum + (p.quantity * p.salePrice), 0);
    const totalPotentialProfit = totalPotentialRevenue - totalInvestment;

    const printContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>TunisiaShop Pro - Rapport</title>
        <style>
          @media print {
            @page {
              margin: 15mm;
              size: A4;
            }
            
            body {
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
          }
          
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }
          
          body {
            font-family: 'Segoe UI', 'Arial', sans-serif;
            line-height: 1.6;
            color: #333333;
            background-color: white;
            max-width: 210mm;
            margin: 0 auto;
            padding: 10mm;
          }
          
          .header {
            text-align: center;
            margin-bottom: 25px;
            padding-bottom: 20px;
            border-bottom: 3px solid #A594F9;
          }
          
          .title {
            color: #A594F9;
            font-size: 28px;
            font-weight: bold;
            margin-bottom: 10px;
            letter-spacing: 0.5px;
          }
          
          .subtitle {
            color: #5E548E;
            font-size: 16px;
            margin-bottom: 15px;
            font-weight: 500;
          }
          
          .date {
            color: #666666;
            font-size: 14px;
            font-weight: normal;
            background-color: #f8f9fa;
            padding: 8px 15px;
            border-radius: 5px;
            display: inline-block;
            margin-top: 10px;
          }
          
          .section {
            margin-bottom: 30px;
            page-break-inside: avoid;
          }
          
          .section-title {
            color: #5E548E;
            font-size: 20px;
            font-weight: bold;
            margin-bottom: 15px;
            padding-bottom: 8px;
            border-bottom: 2px solid #9A8C98;
            display: flex;
            align-items: center;
            gap: 10px;
          }
          
          .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 15px;
            margin-bottom: 25px;
          }
          
          .stat-card {
            background: linear-gradient(135deg, #f8f9ff 0%, #f0f2ff 100%);
            border-radius: 10px;
            padding: 20px;
            text-align: center;
            border: 1px solid #E0E0E0;
            box-shadow: 0 3px 6px rgba(0,0,0,0.05);
          }
          
          .stat-value {
            font-size: 32px;
            font-weight: bold;
            color: #A594F9;
            margin-bottom: 5px;
            line-height: 1;
          }
          
          .stat-label {
            font-size: 13px;
            color: #666666;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            font-weight: 600;
          }
          
          .financial-summary {
            background: linear-gradient(135deg, #22223B 0%, #5E548E 100%);
            color: white;
            border-radius: 12px;
            padding: 25px;
            margin: 25px 0;
          }
          
          .financial-title {
            color: white;
            font-size: 18px;
            margin-bottom: 20px;
            text-align: center;
            font-weight: 600;
          }
          
          .financial-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 20px;
          }
          
          .financial-item {
            text-align: center;
          }
          
          .financial-value {
            font-size: 26px;
            font-weight: bold;
            margin-bottom: 5px;
            color: #A594F9;
          }
          
          .financial-label {
            font-size: 13px;
            opacity: 0.9;
            font-weight: 500;
          }
          
          table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            font-size: 13px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.05);
          }
          
          thead {
            background: linear-gradient(135deg, #A594F9 0%, #5E548E 100%);
          }
          
          th {
            color: white;
            padding: 15px 10px;
            text-align: left;
            font-weight: 600;
            font-size: 13px;
            border: none;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
          
          td {
            padding: 14px 10px;
            border-bottom: 1px solid #E0E0E0;
            vertical-align: middle;
          }
          
          tr:nth-child(even) {
            background-color: #f8f9fa;
          }
          
          tr:hover {
            background-color: #f0f2ff;
          }
          
          .category-badge {
            display: inline-block;
            padding: 5px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            letter-spacing: 0.3px;
            background-color: #A594F920;
            color: #5E548E;
            border: 1px solid #A594F940;
          }
          
          .profit-positive {
            color: #27ae60;
            font-weight: bold;
            font-size: 13px;
          }
          
          .profit-negative {
            color: #e74c3c;
            font-weight: bold;
            font-size: 13px;
          }
          
          .price {
            font-weight: 600;
            color: #22223B;
            font-size: 13px;
          }
          
          .no-data {
            text-align: center;
            padding: 40px;
            color: #666666;
            font-style: italic;
            background-color: #f8f9fa;
            border-radius: 8px;
            border: 2px dashed #E0E0E0;
          }
          
          .footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #E0E0E0;
            text-align: center;
            color: #666666;
            font-size: 12px;
            line-height: 1.8;
          }
          
          .footer-title {
            color: #5E548E;
            font-weight: 600;
            margin-bottom: 5px;
          }
          
          .page-break {
            page-break-before: always;
          }
          
          .currency {
            font-size: 11px;
            opacity: 0.8;
          }
          
          .highlight {
            background-color: #fff8e1;
            padding: 15px;
            border-radius: 8px;
            border-left: 4px solid #ffb300;
            margin: 20px 0;
          }
          
          .highlight-title {
            color: #22223B;
            font-weight: 600;
            margin-bottom: 8px;
            font-size: 14px;
          }
          
          .text-center {
            text-align: center;
          }
          
          .text-right {
            text-align: right;
          }
          
          .mb-2 { margin-bottom: 10px; }
          .mb-3 { margin-bottom: 15px; }
          .mb-4 { margin-bottom: 20px; }
          .mt-2 { margin-top: 10px; }
          .mt-3 { margin-top: 15px; }
          .mt-4 { margin-top: 20px; }
          
          @media print {
            .no-print {
              display: none;
            }
            
            .section, table {
              page-break-inside: avoid;
            }
            
            tr {
              page-break-inside: avoid;
              page-break-after: auto;
            }
            
            thead {
              display: table-header-group;
            }
            
            tfoot {
              display: table-footer-group;
            }
          }
        </style>
      </head>
      <body>
        <!-- En-tête -->
        <div class="header">
          <h1 class="title">🏪 TunisiaShop Pro</h1>
          <div class="subtitle">Rapport Complet de Gestion</div>
          <div class="date">📅 ${new Date().toLocaleDateString('fr-FR', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}</div>
        </div>
        
        <!-- Statistiques principales -->
        <div class="section">
          <h2 class="section-title">📊 VUE D'ENSEMBLE</h2>
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-value">${totalProducts}</div>
              <div class="stat-label">Produits</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">${totalStock}</div>
              <div class="stat-label">Stock Total</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">${totalSales}</div>
              <div class="stat-label">Ventes Total</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">${categories.length}</div>
              <div class="stat-label">Catégories</div>
            </div>
          </div>
        </div>
        
        <!-- Résumé financier -->
        <div class="financial-summary">
          <h3 class="financial-title">💰 RÉSUMÉ FINANCIER</h3>
          <div class="financial-grid">
            <div class="financial-item">
              <div class="financial-value">${totalInvestment.toFixed(2)} DT</div>
              <div class="financial-label">Investissement Total</div>
            </div>
            <div class="financial-item">
              <div class="financial-value">${totalRevenue.toFixed(2)} DT</div>
              <div class="financial-label">Revenu Réel</div>
            </div>
            <div class="financial-item">
              <div class="financial-value">${totalPotentialRevenue.toFixed(2)} DT</div>
              <div class="financial-label">Revenu Potentiel</div>
            </div>
            <div class="financial-item">
              <div class="financial-value ${totalPotentialProfit >= 0 ? 'profit-positive' : 'profit-negative'}">${totalPotentialProfit.toFixed(2)} DT</div>
              <div class="financial-label">Profit Potentiel</div>
            </div>
          </div>
        </div>
        
        <!-- Liste des produits -->
        <div class="section">
          <h2 class="section-title">📦 LISTE DES PRODUITS</h2>
          
          ${products.length === 0 
            ? '<div class="no-data">Aucun produit enregistré dans le système</div>'
            : `
              <table>
                <thead>
                  <tr>
                    <th width="25%">Nom du Produit</th>
                    <th width="15%">Catégorie</th>
                    <th width="10%" class="text-center">Stock</th>
                    <th width="10%" class="text-center">Ventes</th>
                    <th width="15%" class="text-right">Prix Achat</th>
                    <th width="15%" class="text-right">Prix Vente</th>
                    <th width="10%" class="text-right">Marge/Unité</th>
                  </tr>
                </thead>
                <tbody>
                  ${products.map(product => {
                    const category = categories.find(c => c.value === product.category);
                    const profitPerUnit = product.salePrice - product.purchasePrice;
                    const totalProfit = profitPerUnit * product.quantity;
                    const categoryColor = category?.color || '#9A8C98';
                    
                    return `
                      <tr>
                        <td>
                          <strong>${product.name}</strong>
                          ${totalProfit > 0 ? '<br><small class="profit-positive">+ ' + totalProfit.toFixed(2) + ' DT profit total</small>' : ''}
                        </td>
                        <td>
                          <span class="category-badge" style="background-color: ${categoryColor}20; color: ${categoryColor};">
                            ${category?.label || 'Non catégorisé'}
                          </span>
                        </td>
                        <td class="text-center">
                          <strong>${product.quantity}</strong>
                        </td>
                        <td class="text-center">
                          ${product.sales > 0 ? `<strong class="profit-positive">${product.sales}</strong>` : product.sales}
                        </td>
                        <td class="text-right price">
                          ${product.purchasePrice.toFixed(2)} <span class="currency">DT</span>
                        </td>
                        <td class="text-right price">
                          ${product.salePrice.toFixed(2)} <span class="currency">DT</span>
                        </td>
                        <td class="text-right ${profitPerUnit >= 0 ? 'profit-positive' : 'profit-negative'}">
                          ${profitPerUnit.toFixed(2)} <span class="currency">DT</span>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
              
              <div class="highlight mt-4">
                <div class="highlight-title">📈 Performance des produits :</div>
                <div>
                  • Produit avec le plus de stock : <strong>${products.reduce((max, p) => p.quantity > max.quantity ? p : max, products[0])?.name || 'Aucun'}</strong><br>
                  • Produit le plus vendu : <strong>${products.reduce((max, p) => p.sales > max.sales ? p : max, products[0])?.name || 'Aucun'}</strong><br>
                  • Marge unitaire moyenne : <strong>${(products.reduce((sum, p) => sum + (p.salePrice - p.purchasePrice), 0) / products.length).toFixed(2)} DT</strong>
                </div>
              </div>
            `
          }
        </div>
        
        <!-- Analyse par catégorie -->
        <div class="section">
          <h2 class="section-title">🏷️ ANALYSE PAR CATÉGORIE</h2>
          
          ${categories.length === 0
            ? '<div class="no-data">Aucune catégorie créée dans le système</div>'
            : `
              <table>
                <thead>
                  <tr>
                    <th width="30%">Catégorie</th>
                    <th width="15%" class="text-center">Produits</th>
                    <th width="15%" class="text-center">% du Total</th>
                    <th width="15%" class="text-center">Ventes</th>
                    <th width="25%" class="text-right">Revenu Total</th>
                  </tr>
                </thead>
                <tbody>
                  ${categories.map(cat => {
                    const catProducts = products.filter(p => p.category === cat.value);
                    const catSales = catProducts.reduce((sum, p) => sum + p.sales, 0);
                    const catRevenue = catProducts.reduce((sum, p) => sum + (p.sales * p.salePrice), 0);
                    const percentage = totalProducts > 0 ? ((catProducts.length / totalProducts) * 100).toFixed(1) : 0;
                    
                    return `
                      <tr>
                        <td>
                          <span class="category-badge" style="background-color: ${cat.color}20; color: ${cat.color};">
                            ${cat.label}
                          </span>
                        </td>
                        <td class="text-center">
                          <strong>${catProducts.length}</strong>
                        </td>
                        <td class="text-center">
                          ${percentage}%
                        </td>
                        <td class="text-center">
                          ${catSales}
                        </td>
                        <td class="text-right price">
                          <strong>${catRevenue.toFixed(2)}</strong> <span class="currency">DT</span>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            `
          }
        </div>
        
        <!-- Recommandations -->
        ${products.length > 0 ? `
          <div class="highlight">
            <div class="highlight-title">💡 Recommandations :</div>
            <div>
              • Stock moyen par produit : <strong>${(totalStock / products.length).toFixed(1)} unités</strong><br>
              • Taux de rotation des stocks : <strong>${totalProducts > 0 ? ((totalSales / totalStock) * 100).toFixed(1) : 0}%</strong><br>
              • Produits sans vente : <strong>${products.filter(p => p.sales === 0).length} sur ${products.length}</strong>
            </div>
          </div>
        ` : ''}
        
        <!-- Pied de page -->
        <div class="footer">
          <div class="footer-title">TunisiaShop Pro</div>
          <div>Application de gestion pour commerçants tunisiens</div>
          <div>Rapport généré automatiquement</div>
          <div class="mt-2">Page 1/1</div>
        </div>
      </body>
      </html>
    `;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(printContent);
    printWindow.document.close();
    
    // Attendre que le contenu soit chargé avant d'imprimer
    printWindow.onload = function() {
      printWindow.focus();
      printWindow.print();
    };
  };

  return (
    <div className="mt-12 pt-8 border-t border-[#A594F9]/20">
      <button
        onClick={printReport}
        className="w-full md:w-auto bg-linear-to-r from-[#22223B] to-[#5E548E] hover:from-[#5E548E] hover:to-[#A594F9] text-white font-medium py-4 px-8 rounded-lg flex items-center justify-center space-x-3 transition-all hover:scale-105 mx-auto shadow-lg hover:shadow-xl"
      >
        <Printer className="w-6 h-6" />
        <span className="font-bold text-lg">Imprimer le Rapport Complet</span>
      </button>
      <p className="text-[#9A8C98] text-sm text-center mt-3 max-w-md mx-auto">
        Génère un rapport professionnel avec toutes vos données produits, statistiques financières et analyses par catégorie
      </p>
    </div>
  );
};

export default PrintReport;