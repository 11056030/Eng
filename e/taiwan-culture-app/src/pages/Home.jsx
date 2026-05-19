import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { database } from '../data/database';
import { foodCoordinates } from '../data/coordinates';
import { fetchMapData } from '../services/api';
import TopBar from '../components/TopBar';
import { ChevronRight, Star, Flame, Sparkles, MapPin, BookOpen, Map as MapIcon } from 'lucide-react';
import './Home.css';

const CATEGORY_EMOJI = {
  'night-market': '🏮',
  'street-food': '🥡',
  'restaurant': '🍜',
  'dessert': '🧋',
};

export default function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [liveFoods, setLiveFoods] = useState([]);
  const [isLoadingLive, setIsLoadingLive] = useState(false);

  useEffect(() => {
    // Fetch some real restaurants in Taipei for the home page
    const fetchHomeData = async () => {
      setIsLoadingLive(true);
      const mockBounds = {
        getSouth: () => 25.02,
        getWest: () => 121.49,
        getNorth: () => 25.06,
        getEast: () => 121.53
      };
      const data = await fetchMapData(mockBounds);
      setLiveFoods(data.slice(0, 10)); // Just show top 10
      setIsLoadingLive(false);
    };
    fetchHomeData();
  }, []);

  const categories = database.categories;

  const handleFoodClick = (id, foodData) => {
    if (foodData) {
      navigate(`/food/${id}`, { state: { food: foodData } });
    } else {
      navigate(`/food/${id}`);
    }
  };

  const featuredFoods = database.foods.filter(f =>
    f.featured && (selectedCategory === 'all' || f.categoryId === selectedCategory)
  );

  const allFiltered = database.foods.filter(food => {
    const q = searchQuery.toLowerCase();
    const matchSearch = !q ||
      food.name.toLowerCase().includes(q) ||
      food.nameZh.includes(searchQuery) ||
      food.pinyin?.toLowerCase().includes(q);
    const matchCat = selectedCategory === 'all' || food.categoryId === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="home-page">
      <TopBar title="TAIWAN" onSearchClick={() => { setIsSearching(v => !v); setSearchQuery(''); }} />

      {/* Search bar */}
      {isSearching && (
        <div className="search-bar-wrap page-content">
          <input
            className="search-input"
            type="text"
            placeholder="Search dish, 食物名, or pinyin…"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            autoFocus
          />
        </div>
      )}

      {/* Search results */}
      {searchQuery ? (
        <div className="search-results page-content pb-nav">
          <p className="label-xs mb-3">{allFiltered.length} results</p>
          {allFiltered.map(food => (
            <div key={food.id} className="search-row" onClick={() => handleFoodClick(food.id)}>
              <img src={food.image} alt={food.name} className="search-row-img" />
              <div className="search-row-info">
                <p className="search-row-name">{food.name}</p>
                <p className="search-row-zh">{food.nameZh} · {food.pinyin}</p>
              </div>
              <ChevronRight size={16} color="var(--text-accent)" />
            </div>
          ))}
          {allFiltered.length === 0 && (
            <div className="empty-state">
              <p className="empty-icon">🔍</p>
              <p>Nothing found for "{searchQuery}"</p>
            </div>
          )}
        </div>
      ) : (
        <>
          {/* ─── HERO BANNER ─── */}
          <section className="hero-banner">
            <div className="hero-overlay" />
            <div className="hero-body page-content">
              <p className="hero-eyebrow">
                <Flame size={11} />
                Explore Taiwan
              </p>
              <h1 className="hero-title">Taste the<br />Culture</h1>
              <p className="hero-sub">
                Explore thousands of local eateries and learn the language of food.
              </p>

              <div className="hero-actions">
                <button className="hero-btn-primary" onClick={() => navigate('/map')}>
                  <MapPin size={14} /> Explore Map
                </button>
                <button className="hero-btn-ghost" onClick={() => navigate('/learning')}>
                  <BookOpen size={14} /> Learn
                </button>
              </div>
            </div>

            <div className="hero-quote page-content">
              <span className="quote-zh">{database.dailyQuote.zh}</span>
              <span className="quote-sep"> · </span>
              <span className="quote-en">{database.dailyQuote.en}</span>
            </div>
          </section>

          {/* ─── LIVE DISCOVERY ─── */}
          <section className="featured-section">
            <div className="section-header page-content">
              <h2 className="section-title">
                <span className="live-pulse"></span> Nearby Discoveries
              </h2>
              <button className="view-all" onClick={() => navigate('/map')}>
                Explore on Map <ChevronRight size={12} />
              </button>
            </div>
            
            <div className="featured-scroll hide-scrollbar page-content">
              {isLoadingLive ? (
                [1, 2, 3].map(i => (
                  <div key={i} className="feat-card skeleton" style={{ width: '220px', height: '140px', background: '#eee', borderRadius: '16px' }} />
                ))
              ) : (
                liveFoods.map(food => (
                  <article key={food.id} className="feat-card" onClick={() => handleFoodClick(food.id, food)}>
                    <div className="feat-img-wrap">
                      <img src={food.image} alt={food.name} className="feat-img" />
                      <div className="feat-overlay" />
                      <div className="feat-labels">
                        <span className="feat-badge">
                          <MapIcon size={10} /> {food.cityZh}
                        </span>
                        <h3 className="feat-name">{food.name}</h3>
                        <p className="feat-zh">{food.nameZh}</p>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>

          {/* ─── CATEGORIES ─── */}
          <section className="cats-section">
            <div className="cats-scroll hide-scrollbar page-content">
              <button
                className={`cat-pill ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('all')}
              >
                🍽️ All
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  className={`cat-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {CATEGORY_EMOJI[cat.id] || '🌟'} {cat.name}
                </button>
              ))}
            </div>
          </section>

          {/* ─── FEATURED PICKS ─── */}
          {featuredFoods.length > 0 && (
            <section className="featured-section">
              <div className="section-header page-content">
                <h2 className="section-title">Curated Classics</h2>
              </div>

              <div className="featured-scroll hide-scrollbar page-content">
                {featuredFoods.map(food => (
                  <article key={food.id} className="feat-card" onClick={() => handleFoodClick(food.id)}>
                    <div className="feat-img-wrap">
                      <img src={food.image} alt={food.name} className="feat-img" />
                      <div className="feat-overlay" />
                      <div className="feat-labels">
                        <span className="feat-badge">
                          {CATEGORY_EMOJI[food.categoryId]} {database.categories.find(c => c.id === food.categoryId)?.name}
                        </span>
                        <h3 className="feat-name">{food.name}</h3>
                        <p className="feat-zh">{food.nameZh}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* ─── DISCOVER GRID ─── */}
          <section className="discover-section page-content pb-nav">
            <div className="section-header">
              <h2 className="section-title">
                {selectedCategory === 'all' ? 'Discover All' : categories.find(c => c.id === selectedCategory)?.name}
              </h2>
              <span className="count-tag">{allFiltered.length}</span>
            </div>

            <div className="food-grid">
              {allFiltered.map(food => (
                <article key={food.id} className="grid-card" onClick={() => handleFoodClick(food.id)}>
                  <div className="grid-img-wrap">
                    <img src={food.image} alt={food.name} className="grid-img" />
                    <div className="grid-overlay" />
                    {food.rating && (
                      <span className="grid-rating">
                        <Star size={9} fill="currentColor" /> {food.rating}
                      </span>
                    )}
                  </div>
                  <div className="grid-info">
                    <h3 className="grid-name">{food.name}</h3>
                    <p className="grid-zh">{food.nameZh}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
