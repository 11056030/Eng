import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopBar from '../components/TopBar';
import { useStore } from '../store/useStore';
import { database } from '../data/database';
import { Plus, Trash2, Bookmark } from 'lucide-react';
import './Favorites.css';

export default function Favorites() {
  const navigate = useNavigate();
  const { favorites, customList, addCustomItem, removeCustomItem } = useStore();
  const [newItemEn, setNewItemEn] = useState('');
  const [newItemZh, setNewItemZh] = useState('');
  const [activeTab, setActiveTab] = useState('foods'); // 'foods' or 'custom'

  const favoriteFoods = database.foods.filter(f => favorites.includes(f.id));

  const handleAddCustom = (e) => {
    e.preventDefault();
    if (newItemEn.trim() && newItemZh.trim()) {
      addCustomItem({ en: newItemEn, zh: newItemZh });
      setNewItemEn('');
      setNewItemZh('');
    }
  };

  return (
    <div className="favorites-page">
      <TopBar title="Collections" />

      <div className="px-6 py-6">
        <div className="tabs mb-8 border-b border-gray-100 flex">
          <button 
            className={`tab ${activeTab === 'foods' ? 'active' : ''}`}
            onClick={() => setActiveTab('foods')}
          >
            Saved Foods
          </button>
          <button 
            className={`tab ${activeTab === 'custom' ? 'active' : ''}`}
            onClick={() => setActiveTab('custom')}
          >
            Learning List
          </button>
        </div>

        {activeTab === 'foods' ? (
          <div className="saved-foods">
            {favoriteFoods.length > 0 ? (
              favoriteFoods.map(food => (
                <div key={food.id} className="fav-card flex items-center mb-6" onClick={() => navigate(`/food/${food.id}`)}>
                  <img src={food.image} alt={food.name} className="fav-img shrink-0" />
                  <div className="ml-4">
                    <h3 className="h3 mb-1">{food.name}</h3>
                    <p className="text-sm text-accent font-serif italic">{food.nameZh}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state flex flex-col items-center justify-center py-16 opacity-50">
                <Bookmark size={32} className="mb-4 text-secondary" strokeWidth={1} />
                <p className="font-serif italic text-lg">Your collection is empty.</p>
              </div>
            )}
          </div>
        ) : (
          <div className="custom-list">
            <form onSubmit={handleAddCustom} className="glass-card p-6 mb-8">
              <h3 className="text-sm tracking-widest uppercase text-secondary mb-4">Add Vocabulary</h3>
              <div className="flex flex-col gap-4 mb-6">
                <input 
                  type="text" 
                  placeholder="English (e.g. Pineapple Cake)" 
                  className="input-field"
                  value={newItemEn}
                  onChange={(e) => setNewItemEn(e.target.value)}
                />
                <input 
                  type="text" 
                  placeholder="Chinese (e.g. 鳳梨酥)" 
                  className="input-field"
                  value={newItemZh}
                  onChange={(e) => setNewItemZh(e.target.value)}
                />
              </div>
              <button type="submit" className="primary-button w-full flex justify-center items-center gap-2">
                <Plus size={16} /> Add to List
              </button>
            </form>

            <div className="custom-items">
              {customList.map(item => (
                <div key={item.id} className="flex justify-between items-center py-4 border-b border-gray-100">
                  <div>
                    <h3 className="text-lg font-medium">{item.en}</h3>
                    <p className="text-accent font-serif text-lg">{item.zh}</p>
                  </div>
                  <button className="icon-button-light" onClick={() => removeCustomItem(item.id)}>
                    <Trash2 size={18} color="var(--text-secondary)" />
                  </button>
                </div>
              ))}
              {customList.length === 0 && (
                <p className="text-center font-serif italic text-secondary py-8 opacity-50">Your learning list is empty.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
