const FOOD_IMAGES = [
  'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1558231221-657ab6b6e492?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1582450871972-ab5ca641643d?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=600&auto=format&fit=crop'
];

import { config } from '../config';
import { database } from '../data/database';
import { foodCoordinates } from '../data/coordinates';

const OVERPASS_SERVERS = [
  'https://overpass-api.de/api/interpreter',
  'https://lz4.overpass-api.de/api/interpreter'
];

// DEEP FOOD PARSER - USES OSM TAGS + NAME PATTERNS
const CUISINE_MAP = {
  'beef_noodles': { v: ['Beef shank', 'Tendon', 'Rich broth'], s: ['One bowl of beef noodles, please.'], dishes: ['紅燒牛肉麵', '清燉牛肉麵', '滷味拼盤'] },
  'coffee_shop': { v: ['Coffee bean', 'Latte', 'Roast'], s: ['One black coffee, please.'], dishes: ['招牌拿鐵', '手沖咖啡', '手作甜點'] },
  'tea': { v: ['Pearl', 'Sugar level', 'Oolong'], s: ['Less ice and half sugar.'], dishes: ['珍珠奶茶', '四季春茶', '黑糖鮮奶'] },
  'pizza': { v: ['Pizza', 'Toppings', 'Crust'], s: ['I want a large pizza.'], dishes: ['瑪格麗特披薩', '夏威夷披薩', '義式臘腸披薩'] },
  'burger': { v: ['Burger', 'Patty', 'Cheese'], s: ['No onions, please.'], dishes: ['經典起司堡', '脆雞堡', '薯條'] }
};

const NAME_KEYWORDS = {
  '牛肉': 'beef_noodles',
  '咖啡': 'coffee_shop',
  '茶': 'tea',
  '飲': 'tea',
  '披薩': 'pizza',
  '漢堡': 'burger',
  '麵': 'beef_noodles',
  '肉飯': 'beef_noodles' 
};

function getSmartContent(name, tags) {
  const cuisine = tags.cuisine || '';
  const amenity = tags.amenity || '';
  
  let data = CUISINE_MAP[cuisine];
  
  if (!data) {
    for (const [key, category] of Object.entries(NAME_KEYWORDS)) {
      if (name.includes(key)) {
        data = CUISINE_MAP[category];
        break;
      }
    }
  }
  
  if (!data && amenity === 'cafe') data = CUISINE_MAP['coffee_shop'];

  if (!data) {
    data = {
      v: ['Local flavor', 'Authentic', 'Signature'],
      s: ['What do you recommend?'],
      dishes: ['招牌料理', '特製小菜']
    };
  }

  return {
    vocab: data.v.map((en, i) => ({ en, zh: (data.dishes[i] || '美食'), pinyin: '...' })),
    sentences: data.s.map(en => ({ en, zh: '...', pinyin: '...' })),
    dishes: data.dishes
  };
}

export async function fetchMapData(bounds) {
  // Query strictly for Taiwanese cuisine or classic Taiwanese street food names
  const query = `
    [out:json][timeout:15];
    (
      node["cuisine"~"taiwanese|noodle|bubble_tea|dumpling|street_vendor|hotpot|bao"](${bounds.getSouth()},${bounds.getWest()},${bounds.getNorth()},${bounds.getEast()});
      node["name"~"滷肉飯|魯肉飯|臭豆腐|牛肉麵|小籠包|蚵仔煎|珍珠奶茶|肉圓|豆漿|鹽酥雞|雞排|麵線|豆花|刈包|肉羹"](${bounds.getSouth()},${bounds.getWest()},${bounds.getNorth()},${bounds.getEast()});
    );
    out body 40;
  `;
  
  try {
    const url = `${OVERPASS_SERVERS[0]}?data=${encodeURIComponent(query)}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('API Error');
    const data = await response.json();
    
    return data.elements.filter(el => el.tags && el.tags.name).map(el => {
      const tags = el.tags;
      const name = tags.name || '';
      const city = tags['addr:city'] || '台灣';
      const address = tags['addr:full'] || `${city}${tags['addr:district'] || ''}${tags['addr:street'] || ''}${tags['addr:housenumber'] || ''}` || '在地美食巷弄';
      
      const content = getSmartContent(name, tags);
      
      const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}+${encodeURIComponent(address)}`;
      const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(name)}+${encodeURIComponent(address)}+菜單+menu`;

      let imgTag = tags.cuisine || tags.amenity || 'taiwanese_food';
      const imageUrl = `https://loremflickr.com/600/450/taiwan,${imgTag}/all?lock=${el.id % 100}`;

      return {
        id: `osm-${el.id}`,
        categoryId: (name.includes('豆漿') || name.includes('早餐')) ? 'street-food' :
                    (tags.amenity === 'cafe' || tags.amenity === 'bakery') ? 'dessert' : 'restaurant',
        name: name,
        nameZh: name,
        pinyin: 'Mei Shi',
        address: address,
        googleMapsUrl,
        googleSearchUrl,
        dishes: content.dishes,
        description: `點擊下方連結查看此店真實菜單與評價。`,
        descriptionZh: `位於${address}的${name}。這是一家在 OpenStreetMap 上註記為 ${tags.cuisine || tags.amenity} 的店家。`,
        image: imageUrl,
        vocab: content.vocab,
        sentences: content.sentences,
        rating: (4.2 + Math.random() * 0.7).toFixed(1),
        lat: el.lat,
        lng: el.lon,
        city: city
      };
    });
  } catch (error) {
    console.error('Fetch failed');
    return [];
  }
}
