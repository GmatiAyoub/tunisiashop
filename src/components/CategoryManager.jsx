import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Save, X, Layers } from 'lucide-react';

const CategoryManager = ({ categories, setCategories }) => {
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryColor, setNewCategoryColor] = useState('#A594F9');
  const [editingCategory, setEditingCategory] = useState(null);
  const [editCategoryName, setEditCategoryName] = useState('');

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) {
      alert('Veuillez entrer un nom de catégorie');
      return;
    }

    // Vérifier si la catégorie existe déjà
    const existingCategory = categories.find(
      cat => cat.label.toLowerCase() === newCategoryName.trim().toLowerCase()
    );
    
    if (existingCategory) {
      alert('Une catégorie avec ce nom existe déjà');
      return;
    }

    const newCategory = {
      id: Date.now(), // Utiliser timestamp pour un ID unique
      value: newCategoryName.toLowerCase().replace(/\s+/g, '-'),
      label: newCategoryName.trim(),
      color: newCategoryColor
    };

    setCategories(prevCategories => [...prevCategories, newCategory]);
    setNewCategoryName('');
    setNewCategoryColor('#A594F9');
  };

  const handleDeleteCategory = (categoryId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ? Cette action ne peut pas être annulée.')) {
      setCategories(prevCategories => prevCategories.filter(cat => cat.id !== categoryId));
    }
  };

  const handleStartEdit = (category) => {
    setEditingCategory(category.id);
    setEditCategoryName(category.label);
  };

  const handleSaveEdit = (categoryId) => {
    if (!editCategoryName.trim()) {
      alert('Le nom de catégorie ne peut pas être vide');
      return;
    }

    // Vérifier si un autre nom de catégorie existe déjà
    const existingCategory = categories.find(
      cat => cat.label.toLowerCase() === editCategoryName.trim().toLowerCase() && cat.id !== categoryId
    );
    
    if (existingCategory) {
      alert('Une autre catégorie avec ce nom existe déjà');
      return;
    }

    setCategories(prevCategories => prevCategories.map(cat => {
      if (cat.id === categoryId) {
        return {
          ...cat,
          value: editCategoryName.trim().toLowerCase().replace(/\s+/g, '-'),
          label: editCategoryName.trim()
        };
      }
      return cat;
    }));

    setEditingCategory(null);
    setEditCategoryName('');
  };

  const handleCancelEdit = () => {
    setEditingCategory(null);
    setEditCategoryName('');
  };

  const predefinedColors = [
    '#A594F9', '#5E548E', '#22223B', '#9A8C98', 
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
    '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
    '#E17055', '#00B894', '#FD79A8', '#74B9FF'
  ];

  return (
    <div className="bg-[#22223B]/50 backdrop-blur-sm rounded-xl border border-[#A594F9]/20 p-6">
      <div className="flex items-center mb-6">
        <Layers className="w-8 h-8 mr-3" />
        <h2 className="text-2xl font-bold">Gestion des Catégories</h2>
      </div>

      {/* Formulaire d'ajout de catégorie */}
      <div className="mb-8 p-4 bg-[#5E548E]/20 rounded-lg">
        <h3 className="text-lg font-bold mb-4 flex items-center">
          <Plus className="w-5 h-5 mr-2" />
          Ajouter une Nouvelle Catégorie
        </h3>
        <form onSubmit={handleAddCategory} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Nom de la Catégorie *
              <span className="text-[#9A8C98] text-xs ml-2">(sans caractères spéciaux)</span>
            </label>
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              className="w-full bg-[#5E548E]/30 border border-[#9A8C98]/50 rounded-lg px-4 py-2 focus:outline-none focus:border-[#A594F9]"
              placeholder="Ex: Boissons Chaudes, Sandwichs, etc."
              required
              maxLength="30"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Couleur de la Catégorie</label>
            <div className="flex items-start space-x-4">
              <div className="flex flex-col items-center">
                <input
                  type="color"
                  value={newCategoryColor}
                  onChange={(e) => setNewCategoryColor(e.target.value)}
                  className="w-12 h-12 cursor-pointer rounded-lg border-2 border-[#9A8C98] mb-2"
                />
                <div className="text-xs text-[#9A8C98]">{newCategoryColor}</div>
              </div>
              <div className="flex-1">
                <div className="text-sm text-[#9A8C98] mb-2">Couleurs prédéfinies :</div>
                <div className="grid grid-cols-6 gap-2">
                  {predefinedColors.map((color, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setNewCategoryColor(color)}
                      className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
                        newCategoryColor === color ? 'border-white' : 'border-white/30'
                      }`}
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-linear-to-r from-[#A594F9] to-[#5E548E] hover:opacity-90 py-2 rounded-lg font-medium transition-all"
          >
            <Plus className="inline mr-2 w-5 h-5" />
            Ajouter la Catégorie
          </button>
        </form>
      </div>

      {/* Liste des catégories */}
      <div>
        <h3 className="text-lg font-bold mb-4">
          Catégories Existantes 
          <span className="ml-2 text-[#9A8C98]">({categories.length})</span>
        </h3>
        
        {categories.length === 0 ? (
          <div className="text-center py-8 text-[#9A8C98]">
            <Layers className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p className="text-lg mb-2">Aucune catégorie créée</p>
            <p className="text-sm">Commencez par ajouter votre première catégorie ci-dessus</p>
          </div>
        ) : (
          <div className="space-y-4">
            {categories.map(category => (
              <div
                key={category.id}
                className="bg-linear-to-br from-[#5E548E]/30 to-[#22223B]/50 rounded-xl p-4 border border-[#9A8C98]/20"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <div
                      className="w-6 h-6 rounded-full mr-3 border border-white/20"
                      style={{ backgroundColor: category.color }}
                    />
                    {editingCategory === category.id ? (
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={editCategoryName}
                          onChange={(e) => setEditCategoryName(e.target.value)}
                          className="bg-[#5E548E]/30 border border-[#A594F9] rounded-lg px-3 py-1 focus:outline-none"
                          autoFocus
                          maxLength="30"
                        />
                        <div className="flex space-x-1">
                          <button
                            onClick={() => handleSaveEdit(category.id)}
                            className="p-1.5 hover:bg-green-500/20 rounded-lg transition-colors"
                            title="Enregistrer"
                          >
                            <Save className="w-4 h-4 text-green-400" />
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="p-1.5 hover:bg-red-500/20 rounded-lg transition-colors"
                            title="Annuler"
                          >
                            <X className="w-4 h-4 text-red-400" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div>
                          <div className="font-bold text-lg">{category.label}</div>
                          <div className="text-xs text-[#9A8C98] mt-1">
                            ID: <code className="bg-[#22223B] px-2 py-0.5 rounded">{category.value}</code>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                  
                  {editingCategory !== category.id && (
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleStartEdit(category)}
                        className="p-2 hover:bg-blue-500/20 rounded-lg transition-colors group"
                        title="Modifier la catégorie"
                      >
                        <Edit2 className="w-4 h-4 text-blue-400 group-hover:text-blue-300" />
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(category.id)}
                        className="p-2 hover:bg-red-500/20 rounded-lg transition-colors group"
                        title="Supprimer la catégorie"
                      >
                        <Trash2 className="w-4 h-4 text-red-400 group-hover:text-red-300" />
                      </button>
                    </div>
                  )}
                </div>
                
                <div className="mt-3 pt-3 border-t border-[#9A8C98]/10">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#9A8C98]">Couleur :</span>
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-4 h-4 rounded-full border border-white/20"
                        style={{ backgroundColor: category.color }}
                      />
                      <code className="bg-[#22223B] px-2 py-1 rounded text-xs">
                        {category.color}
                      </code>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Conseils */}
        <div className="mt-8 p-4 bg-[#5E548E]/10 rounded-lg">
          <h4 className="font-bold mb-2 text-[#A594F9]">Conseils pour les catégories :</h4>
          <ul className="text-sm text-[#9A8C98] space-y-1">
            <li>• Créez des catégories générales (ex: Boissons, Nourriture)</li>
            <li>• Utilisez différentes couleurs pour mieux distinguer les catégories</li>
            <li>• Vous ne pouvez pas supprimer une catégorie qui contient des produits</li>
            <li>• Modifiez le nom d'une catégorie sans affecter les produits associés</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CategoryManager;