import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { database } from '../data/database';
import { foodCoordinates, regions } from '../data/coordinates';
import { fetchMapData } from '../services/api';
import { X, Navigation, MapPin, Star, Search, Layers, ChevronRight, RefreshCw } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './Map.css';

// Fix Leaflet default icon URLs
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const CATEGORY_COLORS = {
  'night-market': '#E63946',
  'street-food': '#F4A261',
  'restaurant': '#2A9D8F',
  'dessert': '#E76F51',
};

const CATEGORY_EMOJI = {
  'night-market': '🏮',
  'street-food': '🥡',
  'restaurant': '🍜',
  'dessert': '🧋',
};

const TILE_LAYERS = {
  voyager: {
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    label: 'Standard',
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    label: 'Satellite',
  },
  dark: {
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    label: 'Dark',
  },
};

const createFoodIcon = (food, isActive) => {
  const size = isActive ? 16 : 12;
  const color = CATEGORY_COLORS[food.categoryId] || '#E63946';
  
  return L.divIcon({
    html: `
      <div class="real-marker-wrap ${isActive ? 'active' : ''}">
        <div class="real-marker-dot" style="background: ${color}; width: ${size}px; height: ${size}px;"></div>
        <div class="real-marker-label">${food.nameZh || food.name}</div>
      </div>
    `,
    className: 'real-food-marker',
    iconSize: [120, 40],
    iconAnchor: [60, 20],
  });
};

import { realInitialData } from '../data/realData';

export default function MapPage() {
  const navigate = useNavigate();
  const mapRef = useRef(null);
  const leafletMapRef = useRef(null);
  const markersRef = useRef({});
  const tileLayerRef = useRef(null);
  const [selectedFood, setSelectedFood] = useState(null);
  const [sheetVisible, setSheetVisible] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [tileStyle, setTileStyle] = useState('voyager');
  const [showLayerPicker, setShowLayerPicker] = useState(false);
  
  // Real API Data
  const [liveData, setLiveData] = useState([]);
  const [isFetching, setIsFetching] = useState(false);

  // Filter curated + live foods
  const filteredFoods = useMemo(() => {
    // Deduplicate by name to prioritize realInitialData over liveData
    const curatedNames = new Set(realInitialData.map(f => f.nameZh));
    const uniqueLiveData = liveData.filter(f => !curatedNames.has(f.nameZh));
    
    const allFoods = [...realInitialData, ...uniqueLiveData];
    
    return allFoods.filter(food => {
      // Category filter
      if (selectedCategory !== 'all' && food.categoryId !== selectedCategory) return false;
      
      // Region filter
      if (selectedRegion !== 'all') {
        const region = regions.find(r => r.id === selectedRegion);
        if (region && food.city) {
          const isMatch = region.cities.some(c => 
            food.city.toLowerCase().includes(c.toLowerCase()) || 
            (food.cityZh && food.cityZh.includes(region.nameZh.substring(0, 2)))
          );
          if (!isMatch) return false;
        }
      }

      // Search filter
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (food.name || '').toLowerCase().includes(q)
          || (food.nameZh || '').includes(searchQuery);
      }
      return true;
    });
  }, [selectedRegion, selectedCategory, searchQuery, liveData]);

  // Handle map movement to fetch live data
  const handleMapMove = async () => {
    const map = leafletMapRef.current;
    if (!map) return;
    
    setIsFetching(true);
    try {
      const bounds = map.getBounds();
      const newPlaces = await fetchMapData(bounds);
      
      if (newPlaces.length > 0) {
        setLiveData(prev => {
          const existingIds = new Set(prev.map(p => p.id));
          const filteredNew = newPlaces.filter(p => !existingIds.has(p.id));
          return [...prev, ...filteredNew];
        });
      }
    } catch (e) {
      console.error("Fetch Error:", e);
    } finally {
      setIsFetching(false);
    }
  };

  const handleResetFilters = () => {
    setSelectedRegion('all');
    setSelectedCategory('all');
    setSearchQuery('');
    // Fly to Taiwan center and force refresh
    leafletMapRef.current?.flyTo([23.6, 121.0], 8, { animate: true });
    setTimeout(handleMapMove, 1000);
  };

  const handleManualRefresh = () => {
    setLiveData([]); // Clear and refetch
    handleMapMove();
  };

  // Initialize map
  useEffect(() => {
    if (leafletMapRef.current || !mapRef.current) return;

    const map = L.map(mapRef.current, {
      center: [25.04, 121.51],
      zoom: 13,
      zoomControl: false,
      attributionControl: false,
      maxBounds: [[21.5, 118.5], [26.5, 123.0]],
      minZoom: 8,
      maxZoom: 18,
    });

    L.control.zoom({ position: 'topright' }).addTo(map);

    tileLayerRef.current = L.tileLayer(TILE_LAYERS.voyager.url, {
      maxZoom: 18,
    }).addTo(map);

    map.on('moveend', handleMapMove);
    leafletMapRef.current = map;
    
    // Initial fetch with small delay to ensure bounds are ready
    setTimeout(() => {
      setMapLoaded(true);
      handleMapMove();
    }, 1000);

    return () => {
      map.off('moveend', handleMapMove);
      map.remove();
      leafletMapRef.current = null;
    };
  }, []);

  // Update markers when filter changes or new data arrives
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map) return;

    // Remove old markers
    Object.values(markersRef.current).forEach(m => map.removeLayer(m));
    markersRef.current = {};

    // Add filtered markers
    filteredFoods.forEach(food => {
      if (!food.lat || !food.lng) return;
      
      const marker = L.marker([food.lat, food.lng], {
        icon: createFoodIcon(food, selectedFood?.id === food.id),
      }).addTo(map);

      marker.on('click', () => {
        setSelectedFood(food);
        setSheetVisible(true);
        // Update all marker icons
        Object.entries(markersRef.current).forEach(([id, m]) => {
          const f = filteredFoods.find(f2 => f2.id === id);
          if (f) m.setIcon(createFoodIcon(f, id === food.id));
        });
        map.flyTo([food.lat, food.lng], Math.max(map.getZoom(), 15), {
          animate: true,
          duration: 0.6,
        });
      });

      markersRef.current[food.id] = marker;
    });
  }, [filteredFoods, selectedFood?.id]);

  // Switch tile layer
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map || !tileLayerRef.current) return;
    map.removeLayer(tileLayerRef.current);
    tileLayerRef.current = L.tileLayer(TILE_LAYERS[tileStyle].url, { maxZoom: 18 }).addTo(map);
  }, [tileStyle]);

  const handleClose = () => {
    setSheetVisible(false);
    // Reset all marker icons to non-active state
    Object.entries(markersRef.current).forEach(([id, m]) => {
      const f = filteredFoods.find(f2 => f2.id === id);
      if (f) m.setIcon(createFoodIcon(f, false));
    });
    setTimeout(() => setSelectedFood(null), 300);
  };

  const getCategoryName = (catId) =>
    database.categories.find(c => c.id === catId)?.name || '';

  return (
    <div className="map-page-full">
      {/* ─── Top Controls ─── */}
      <div className="map-top-controls">
        <div className="map-floating-header glass">
          <div className="map-header-content">
            <div>
              <p className="map-header-label">Discovery Map</p>
              <h1 className="map-header-title">美食探索地圖</h1>
            </div>
            <div className="map-header-actions">
              <button className={`map-action-btn ${isFetching ? 'spinning' : ''}`} onClick={handleManualRefresh} title="重新整理資料">
                <RefreshCw size={16} />
              </button>
              <button className="map-action-btn" onClick={() => { setShowSearch(v => !v); setShowLayerPicker(false); }}>
                <Search size={16} />
              </button>
              <button className="map-action-btn" onClick={() => { setShowLayerPicker(v => !v); setShowSearch(false); }}>
                <Layers size={16} />
              </button>
              <div className="map-header-badge">
                <Navigation size={12} />
                <span>{filteredFoods.length} 家店</span>
              </div>
            </div>
          </div>

          {/* Search bar */}
          {showSearch && (
            <div className="map-search-bar">
              <Search size={14} className="map-search-icon" />
              <input
                type="text"
                placeholder="Search by name, city, or Chinese..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                autoFocus
                className="map-search-input"
              />
              {searchQuery && (
                <button className="map-search-clear" onClick={() => setSearchQuery('')}>
                  <X size={14} />
                </button>
              )}
            </div>
          )}

          {/* Layer picker */}
          {showLayerPicker && (
            <div className="map-layer-picker">
              {Object.entries(TILE_LAYERS).map(([key, layer]) => (
                <button
                  key={key}
                  className={`layer-option ${tileStyle === key ? 'active' : ''}`}
                  onClick={() => { setTileStyle(key); setShowLayerPicker(false); }}
                >
                  {layer.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Region filter pills */}
        <div className="map-region-row hide-scrollbar">
          {regions.map(r => (
            <button
              key={r.id}
              className={`region-pill ${selectedRegion === r.id ? 'active' : ''}`}
              onClick={() => { setSelectedRegion(r.id); setSelectedFood(null); setSheetVisible(false); }}
            >
              <span>{r.emoji}</span> {r.nameZh}
            </button>
          ))}
        </div>

        {/* Category filter */}
        <div className="map-cat-row hide-scrollbar">
          <button
            className={`map-cat-pill ${selectedCategory === 'all' ? 'active' : ''}`}
            onClick={() => { setSelectedCategory('all'); setSelectedFood(null); setSheetVisible(false); }}
          >
            🍽️ All
          </button>
          {database.categories.map(cat => (
            <button
              key={cat.id}
              className={`map-cat-pill ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => { setSelectedCategory(cat.id); setSelectedFood(null); setSheetVisible(false); }}
              style={selectedCategory === cat.id ? { borderColor: CATEGORY_COLORS[cat.id], color: CATEGORY_COLORS[cat.id] } : {}}
            >
              {CATEGORY_EMOJI[cat.id]} {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* ─── Fullscreen Leaflet Map ─── */}
      <div
        ref={mapRef}
        className="map-leaflet-container"
        style={{ opacity: mapLoaded ? 1 : 0, transition: 'opacity 0.6s ease' }}
      />

      {/* Loading */}
      {!mapLoaded && (
        <div className="map-loading">
          <div className="map-loading-spinner" />
          <p>Loading real map data…</p>
        </div>
      )}

      {/* Loading state */}
      {isFetching && (
        <div className="map-loading-overlay">
          <div className="map-loading-spinner"></div>
          <span>正在探索附近店家...</span>
        </div>
      )}

      {/* No results */}
      {mapLoaded && !isFetching && filteredFoods.length === 0 && (
        <div className="map-empty-state">
          <p className="empty-icon">📍</p>
          <h3>找不到店家</h3>
          <p>
            {leafletMapRef.current?.getZoom() < 12 
              ? "請放大地圖以查看細部店家資訊" 
              : "目前範圍內沒有符合條件的店家，請嘗試移動地圖或重設過濾器"}
          </p>
          <div className="flex gap-2 mt-2">
            <button className="empty-btn" onClick={handleResetFilters}>
              重設過濾器
            </button>
            {leafletMapRef.current?.getZoom() < 12 && (
              <button className="empty-btn primary" onClick={() => leafletMapRef.current?.setZoom(13)}>
                放大地圖
              </button>
            )}
          </div>
        </div>
      )}

      {/* ─── Bottom Sheet ─── */}
      {selectedFood && (
        <div className={`map-bottom-sheet ${sheetVisible ? 'visible' : ''}`}>
          <div className="sheet-handle" />
          <button className="sheet-close-btn" onClick={handleClose}>
            <X size={18} />
          </button>

          <div className="sheet-body">
            <div className="sheet-img-wrap">
              <img src={selectedFood.image} alt={selectedFood.name} className="sheet-food-img" />
              <div className="sheet-img-overlay" />
              <span className="sheet-category-badge" style={{ background: CATEGORY_COLORS[selectedFood.categoryId] }}>
                {CATEGORY_EMOJI[selectedFood.categoryId]} {getCategoryName(selectedFood.categoryId)}
              </span>
            </div>

            <div className="sheet-info">
              <div>
                <h2 className="sheet-food-name">{selectedFood.name}</h2>
                <p className="sheet-food-zh">{selectedFood.nameZh}</p>
                <div className="sheet-food-meta">
                  <span className="sheet-meta-item">
                    <MapPin size={11} />
                    {selectedFood.address || selectedFood.cityZh || selectedFood.city}
                  </span>
                  {selectedFood.rating && (
                    <span className="sheet-meta-item sheet-meta-rating">
                      <Star size={11} fill="currentColor" /> {selectedFood.rating}
                    </span>
                  )}
                </div>
                <p className="sheet-food-desc">{selectedFood.description}</p>
              </div>
              <button
                className="sheet-cta-btn"
                onClick={() => navigate(`/food/${selectedFood.id}`, { state: { food: selectedFood } })}
              >
                View Details <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
