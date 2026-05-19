// Real Taiwan geographic coordinates for each food item
// Maps food ID to { lat, lng, city, cityZh }
export const foodCoordinates = {
  f1:  { lat: 25.0478, lng: 121.5170, city: 'Taipei', cityZh: '台北' },       // Stinky Tofu - Shilin Night Market
  f2:  { lat: 25.0330, lng: 121.5654, city: 'Taipei', cityZh: '台北' },       // Braised Pork Rice
  f3:  { lat: 24.1477, lng: 120.6736, city: 'Taichung', cityZh: '台中' },     // Bubble Tea - origin
  f4:  { lat: 25.0375, lng: 121.5637, city: 'Taipei', cityZh: '台北' },       // Beef Noodle Soup
  f5:  { lat: 25.0560, lng: 121.5100, city: 'Taipei', cityZh: '台北' },       // Oyster Omelet - Shilin
  f6:  { lat: 22.9908, lng: 120.2133, city: 'Tainan', cityZh: '台南' },       // Mango Shaved Ice
  f7:  { lat: 22.6273, lng: 120.3014, city: 'Kaohsiung', cityZh: '高雄' },    // Gua Bao
  f8:  { lat: 25.0478, lng: 121.5319, city: 'Taipei', cityZh: '台北' },       // Pineapple Cake
  f9:  { lat: 25.0339, lng: 121.5236, city: 'Taipei', cityZh: '台北' },       // Soup Dumplings - Din Tai Fung
  f10: { lat: 25.0418, lng: 121.5085, city: 'Taipei', cityZh: '台北' },       // Fried Chicken - Shida
  f11: { lat: 24.8066, lng: 120.9686, city: 'Hsinchu', cityZh: '新竹' },      // Scallion Pancake
  f12: { lat: 24.0818, lng: 120.5394, city: 'Changhua', cityZh: '彰化' },     // Ba Wan
  f13: { lat: 25.1647, lng: 121.4417, city: 'Tamsui', cityZh: '淡水' },       // Iron Egg
  f14: { lat: 25.0560, lng: 121.5100, city: 'Taipei', cityZh: '台北' },       // Pig's Blood Cake
  f15: { lat: 25.0255, lng: 121.5574, city: 'Taipei', cityZh: '台北' },       // Lu Wei
  f16: { lat: 23.4791, lng: 120.4493, city: 'Chiayi', cityZh: '嘉義' },       // Aiyu Jelly
  f17: { lat: 22.6273, lng: 120.3014, city: 'Kaohsiung', cityZh: '高雄' },    // Sausage
  f18: { lat: 25.0478, lng: 121.5170, city: 'Taipei', cityZh: '台北' },       // Oyster Vermicelli
  f19: { lat: 24.1477, lng: 120.6736, city: 'Taichung', cityZh: '台中' },     // Shaved Snow
  f20: { lat: 24.1477, lng: 120.6836, city: 'Taichung', cityZh: '台中' },     // Three Cup Chicken
  f21: { lat: 22.9908, lng: 120.2133, city: 'Tainan', cityZh: '台南' },       // Dan Dan Noodles - Tainan origin
  f22: { lat: 22.9908, lng: 120.2233, city: 'Tainan', cityZh: '台南' },       // Tube Rice Pudding
  f23: { lat: 24.8066, lng: 120.9686, city: 'Hsinchu', cityZh: '新竹' },      // Grass Jelly
  f24: { lat: 22.6273, lng: 120.3114, city: 'Kaohsiung', cityZh: '高雄' },    // Papaya Milk
  f25: { lat: 25.0330, lng: 121.5554, city: 'Taipei', cityZh: '台北' },       // Wheel Cake
  f26: { lat: 25.0478, lng: 121.5270, city: 'Taipei', cityZh: '台北' },       // Fried Dough Stick
  f27: { lat: 25.0330, lng: 121.5454, city: 'Taipei', cityZh: '台北' },       // Soy Milk
  f28: { lat: 22.9918, lng: 120.2033, city: 'Tainan', cityZh: '台南' },       // Coffin Bread - Tainan specialty
  f29: { lat: 24.7571, lng: 121.7533, city: 'Yilan', cityZh: '宜蘭' },        // Peanut Ice Cream Roll
  f30: { lat: 25.0375, lng: 121.5137, city: 'Taipei', cityZh: '台北' },       // Pepper Bun - Raohe
  f31: { lat: 24.8066, lng: 120.9786, city: 'Hsinchu', cityZh: '新竹' },      // Meatballs - Hsinchu
  f32: { lat: 23.9770, lng: 121.6044, city: 'Hualien', cityZh: '花蓮' },      // Mochi - Hualien
  f33: { lat: 23.4791, lng: 120.4393, city: 'Chiayi', cityZh: '嘉義' },       // Chicken Rice - Chiayi
  f34: { lat: 25.0560, lng: 121.5200, city: 'Taipei', cityZh: '台北' },       // Sweet Potato Balls
  f35: { lat: 24.0818, lng: 120.5494, city: 'Changhua', cityZh: '彰化' },     // Pork Belly Bun
  f36: { lat: 25.1647, lng: 121.4517, city: 'Tamsui', cityZh: '淡水' },       // Fish Ball Soup - Tamsui
  f37: { lat: 25.0478, lng: 121.5070, city: 'Taipei', cityZh: '台北' },       // Cold Noodles
};

// Region groupings for map filter
export const regions = [
  { id: 'all', name: 'All Taiwan', nameZh: '全台灣', emoji: '🇹🇼' },
  { id: 'north', name: 'North', nameZh: '北部', emoji: '🏙️', cities: ['Taipei', 'Tamsui', 'Hsinchu'] },
  { id: 'central', name: 'Central', nameZh: '中部', emoji: '🌾', cities: ['Taichung', 'Changhua', 'Chiayi'] },
  { id: 'south', name: 'South', nameZh: '南部', emoji: '☀️', cities: ['Tainan', 'Kaohsiung'] },
  { id: 'east', name: 'East', nameZh: '東部', emoji: '🏔️', cities: ['Hualien', 'Yilan'] },
];
