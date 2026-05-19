import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { database } from '../data/database';
import { foodCoordinates } from '../data/coordinates';
import { useStore } from '../store/useStore';
import { speakText } from '../utils/speech';
import { ChevronLeft, Heart, Volume2, MapPin, Star, Share2, ExternalLink } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './FoodDetail.css';

export default function FoodDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Try to get food from router state (for dynamic API data), otherwise fallback to database
  const food = location.state?.food || database.foods.find(f => f.id === id);
  const coords = location.state?.food ? { lat: food.lat, lng: food.lng, city: food.city, cityZh: food.cityZh } : foodCoordinates[id];
  
  const miniMapRef = useRef(null);
  const miniMapInstanceRef = useRef(null);

  const { favorites, toggleFavorite } = useStore();
  const isFavorite = favorites.includes(id);
  const [imgLoaded, setImgLoaded] = useState(false);

  // Mini map for food location
  useEffect(() => {
    if (!coords || !miniMapRef.current || miniMapInstanceRef.current) return;
    const map = L.map(miniMapRef.current, {
      center: [coords.lat, coords.lng],
      zoom: 13,
      zoomControl: false,
      attributionControl: false,
      dragging: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      touchZoom: false,
    });
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      maxZoom: 16,
    }).addTo(map);

    L.circleMarker([coords.lat, coords.lng], {
      radius: 8,
      fillColor: '#E63946',
      color: 'white',
      weight: 3,
      fillOpacity: 1,
    }).addTo(map);

    miniMapInstanceRef.current = map;
    return () => { map.remove(); miniMapInstanceRef.current = null; };
  }, [coords]);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${food.name} (${food.nameZh})`,
          text: food.description,
          url: window.location.href,
        });
      } catch (e) { /* user cancelled */ }
    } else {
      navigator.clipboard?.writeText(window.location.href);
    }
  };

  if (!food) {
    return <div className="p-8 text-center font-serif text-secondary italic">Delicacy not found.</div>;
  }

  return (
    <div className="food-detail">
      <div className="detail-header relative">
        <img
          src={food.image}
          alt={food.name}
          className={`detail-hero-img ${imgLoaded ? 'loaded' : ''}`}
          onLoad={() => setImgLoaded(true)}
        />
        <div className="detail-hero-gradient" />
        <div className="detail-top-bar">
          <button className="detail-icon-btn" onClick={() => navigate(-1)}>
            <ChevronLeft size={22} />
          </button>
          <div className="detail-top-actions">
            <button className="detail-icon-btn" onClick={handleShare}>
              <Share2 size={18} />
            </button>
            <button className="detail-icon-btn" onClick={() => toggleFavorite(id)}>
              <Heart size={20} fill={isFavorite ? "#E63946" : "transparent"} color={isFavorite ? "#E63946" : "white"} />
            </button>
          </div>
        </div>

        {/* Hero info overlay */}
        <div className="detail-hero-info">
          <span className="detail-cat-badge">
            {database.categories.find(c => c.id === food.categoryId)?.name}
          </span>
          <h1 className="detail-hero-name">{food.name}</h1>
          <div className="detail-hero-meta">
            <span className="detail-zh-name">{food.nameZh}</span>
            {food.rating && (
              <span className="detail-rating">
                <Star size={12} fill="currentColor" /> {food.rating}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="detail-content">
        {/* Quick info chips */}
        <div className="detail-chips">
          {coords && (
            <div className="detail-chip">
              <MapPin size={13} />
              <span>{coords.cityZh} {coords.city}</span>
            </div>
          )}
          <button className="detail-chip detail-chip-btn" onClick={() => speakText(food.nameZh)}>
            <Volume2 size={13} />
            <span>Listen: {food.pinyin}</span>
          </button>
        </div>

        {/* Description */}
        <section className="detail-section">
          <div className="detail-quote-block">
            <p className="detail-desc-en">"{food.description}"</p>
            <p className="detail-desc-zh">{food.descriptionZh}</p>
          </div>
        </section>

        {/* Mini Map */}
        {coords && (
          <section className="detail-section">
            <h3 className="detail-section-title">
              <MapPin size={16} /> Location
            </h3>
            <div className="detail-mini-map-wrap">
              <div ref={miniMapRef} className="detail-mini-map" />
              <div className="detail-mini-map-label">
                <MapPin size={12} />
                {coords.cityZh} · {coords.city}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button
                className="detail-map-btn"
                onClick={() => window.open(food.googleMapsUrl || `https://www.google.com/maps/search/${encodeURIComponent(food.nameZh + ' ' + (coords.city || ''))}`, '_blank')}
              >
                <ExternalLink size={14} />
                Open in Google Maps
              </button>
              {food.googleSearchUrl && (
                <button
                  className="detail-map-btn secondary"
                  onClick={() => window.open(food.googleSearchUrl, '_blank')}
                  style={{ marginTop: '8px', background: 'var(--bg-accent)', color: 'var(--text-primary)' }}
                >
                  <Search size={14} />
                  Search Real Menu & Photos
                </button>
              )}
            </div>
          </section>
        )}

        {/* Vocabulary */}
        <section className="detail-section">
          <h3 className="detail-section-title">📚 Key Vocabulary</h3>
          <div className="detail-vocab-grid">
            {food.vocab.map((v, i) => (
              <div key={i} className="detail-vocab-card" onClick={() => speakText(v.zh)}>
                <p className="vocab-card-zh">{v.zh}</p>
                <p className="vocab-card-pinyin">{v.pinyin}</p>
                <p className="vocab-card-en">{v.en}</p>
                <Volume2 size={14} className="vocab-card-speaker" />
              </div>
            ))}
          </div>
        </section>

        {/* Sentences */}
        <section className="detail-section detail-section-last">
          <h3 className="detail-section-title">💬 Useful Sentences</h3>
          {food.sentences.map((s, i) => (
            <div key={i} className="detail-sentence-card">
              <div className="sentence-content">
                <p className="sentence-en">{s.en}</p>
                <p className="sentence-zh">{s.zh}</p>
                <p className="sentence-pinyin">{s.pinyin}</p>
              </div>
              <button className="sentence-speak-btn" onClick={() => speakText(s.zh)}>
                <Volume2 size={18} />
              </button>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
