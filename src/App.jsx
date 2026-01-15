import React, { useState, useCallback } from 'react';
import { PlusCircle } from 'lucide-react';

// Import des composants
import Header from './components/Header';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import Analytics from './components/Analytics';
import ProfitAnalysis from './components/ProfitAnalysis';
import CategoryManager from './components/CategoryManager';
import PrintReport from './components/PrintReport'; 
import Footer from './components/Footer';

// Catégories par défaut (en dehors du composant pour éviter les rendus)
const DEFAULT_CATEGORIES = [
  { id: 1, value: 'boissons', label: 'Boissons', color: '#A594F9' },
  { id: 2, value: 'patisseries', label: 'Pâtisseries', color: '#5E548E' },
  { id: 3, value: 'sandwiches', label: 'Sandwiches', color: '#9A8C98' },
  { id: 4, value: 'snacks', label: 'Snacks', color: '#22223B' },
];

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [showAddForm, setShowAddForm] = useState(false);
  const [activeTab, setActiveTab] = useState('products');
  
  // État pour le nouveau produit avec catégorie par défaut
  const [newProduct, setNewProduct] = useState({
    name: '',
    quantity: '',
    purchasePrice: '',
    salePrice: '',
    category: DEFAULT_CATEGORIES[0]?.value || '',
  });

  const handleAddProduct = useCallback((e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.quantity || !newProduct.purchasePrice || !newProduct.salePrice) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    if (!newProduct.category) {
      alert('Veuillez sélectionner une catégorie');
      return;
    }

    const product = {
      id: Date.now(),
      name: newProduct.name.trim(),
      quantity: parseInt(newProduct.quantity),
      purchasePrice: parseFloat(newProduct.purchasePrice),
      salePrice: parseFloat(newProduct.salePrice),
      category: newProduct.category,
      sales: 0,
      addedDate: new Date().toISOString()
    };

    setProducts(prevProducts => [...prevProducts, product]);
    setNewProduct({
      name: '',
      quantity: '',
      purchasePrice: '',
      salePrice: '',
      category: categories[0]?.value || '',
    });
    setShowAddForm(false);
    setActiveTab('products');
  }, [newProduct, categories]);

  const updateProductSales = useCallback((productId, soldQuantity) => {
    setProducts(prevProducts => prevProducts.map(product => {
      if (product.id === productId) {
        const newQuantity = Math.max(0, product.quantity - soldQuantity);
        const newSales = product.sales + soldQuantity;
        return { ...product, quantity: newQuantity, sales: newSales };
      }
      return product;
    }));
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-[#22223B] to-[#5E548E] text-white">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="container mx-auto px-4 py-8">
        {/* Bouton Ajouter Produit */}
        <div className="mb-8">
          <button
            onClick={() => setShowAddForm(true)}
            disabled={categories.length === 0}
            className={`w-full md:w-auto bg-linear-to-r from-[#A594F9] to-[#5E548E] text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center space-x-2 transition-all ${
              categories.length === 0 
                ? 'opacity-50 cursor-not-allowed' 
                : 'hover:from-[#9A8C98] hover:to-[#22223B] hover:scale-105'
            }`}
          >
            <PlusCircle className="w-6 h-6" />
            <span>Ajouter un Nouveau Produit</span>
          </button>
          {categories.length === 0 && (
            <p className="text-yellow-400 text-sm mt-2 text-center">
              Vous devez d'abord créer des catégories avant d'ajouter des produits
            </p>
          )}
        </div>

        {/* Formulaire d'ajout */}
        <ProductForm
          showAddForm={showAddForm}
          setShowAddForm={setShowAddForm}
          newProduct={newProduct}
          setNewProduct={setNewProduct}
          handleAddProduct={handleAddProduct}
          categories={categories}
        />

        {/* Contenu selon l'onglet actif */}
        {activeTab === 'products' && (
          <>
            
            <ProductList
              products={products}
              updateProductSales={updateProductSales}
              setShowAddForm={setShowAddForm}
              categories={categories}
            />
            <PrintReport products={products} categories={categories} />
          </>
        )}

        {activeTab === 'analytics' && (
          <Analytics products={products} categories={categories} />
        )}

        {activeTab === 'profit' && (
          <ProfitAnalysis products={products} />
        )}

        {activeTab === 'categories' && (
          <CategoryManager categories={categories} setCategories={setCategories} />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;