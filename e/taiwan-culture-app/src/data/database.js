export const database = {
  "categories": [
    {
      "id": "night-market",
      "name": "Night Market",
      "nameZh": "夜市小吃",
      "icon": "tent"
    },
    {
      "id": "street-food",
      "name": "Street Food",
      "nameZh": "街頭小吃",
      "icon": "utensils"
    },
    {
      "id": "restaurant",
      "name": "Restaurant",
      "nameZh": "精緻餐廳",
      "icon": "store"
    },
    {
      "id": "dessert",
      "name": "Desserts & Drinks",
      "nameZh": "甜點與飲料",
      "icon": "cup-soda"
    }
  ],
  "dailyQuote": {
    "zh": "民以食為天，台灣以美食聞名世界。",
    "en": "Food is the people's heaven, and Taiwan is world-famous for its delicacies."
  },
  "foods": [
    {
      "id": "f1",
      "categoryId": "night-market",
      "name": "Stinky Tofu",
      "nameZh": "臭豆腐",
      "pinyin": "Chòu Dòu Fu",
      "description": "Fermented tofu that is deep-fried to a golden crisp. Served with pickled cabbage and spicy sauce. It's an iconic staple of Taiwan's night market culture.",
      "descriptionZh": "發酵過的豆腐油炸至金黃酥脆，搭配特製台式泡菜與辣椒醬，是台灣夜市最具代表性的在地美味。",
      "image": "/images/stinky_tofu.png",
      "rating": "4.9",
      "featured": true,
      "vocab": [
        { "en": "Fermented", "zh": "發酵", "pinyin": "fā xiào" },
        { "en": "Crispy", "zh": "酥脆", "pinyin": "sū cuì" },
        { "en": "Pickles", "zh": "泡菜", "pinyin": "pào cài" }
      ],
      "sentences": [
        { "en": "One order of stinky tofu, please.", "zh": "請給我一份臭豆腐。", "pinyin": "Qǐng gěi wǒ yī fèn chòu dòu fu." },
        { "en": "I love the smell of stinky tofu!", "zh": "我好喜歡臭豆腐的味道！", "pinyin": "Wǒ hǎo xǐ huān chòu dòu fu de wèi dào!" }
      ]
    },
    {
      "id": "f2",
      "categoryId": "street-food",
      "name": "Braised Pork Rice",
      "nameZh": "滷肉飯",
      "pinyin": "Lǔ Ròu Fàn",
      "description": "Slow-cooked minced pork belly in a savory soy-based sauce, served over a bowl of steaming white rice. Known as Taiwan's national comfort food.",
      "descriptionZh": "選用豬五花肉切碎，加入多種香料與醬油慢火熬煮，淋在白飯上，是台灣最受歡迎的國民美食。",
      "image": "/images/braised_pork_rice.png",
      "rating": "4.8",
      "featured": true,
      "vocab": [
        { "en": "Savory", "zh": "鹹香", "pinyin": "xián xiāng" },
        { "en": "Minced meat", "zh": "肉燥", "pinyin": "ròu zào" },
        { "en": "Comfort food", "zh": "家常菜", "pinyin": "jiā cháng cài" }
      ],
      "sentences": [
        { "en": "This braised pork rice is classic.", "zh": "這碗滷肉飯味道很道地。", "pinyin": "Zhè wǎn lǔ ròu fàn wèi dào hěn dào dì." },
        { "en": "Can I have an extra bowl?", "zh": "可以再給我一碗嗎？", "pinyin": "Kě yǐ zài gěi wǒ yī wǎn ma?" }
      ]
    },
    {
      "id": "f3",
      "categoryId": "dessert",
      "name": "Bubble Milk Tea",
      "nameZh": "珍珠奶茶",
      "pinyin": "Zhēn Zhū Nǎi Chá",
      "description": "Originally from Taichung, this world-famous drink combines creamy milk tea with chewy tapioca pearls (boba).",
      "descriptionZh": "起源於台中，將香醇奶茶與Q彈的珍珠（粉圓）結合，現已成為風靡全球的台灣飲品代表。",
      "image": "/images/bubble_milk_tea.png",
      "rating": "5.0",
      "featured": true,
      "vocab": [
        { "en": "Tapioca pearls", "zh": "粉圓", "pinyin": "fěn yuán" },
        { "en": "Chewy", "zh": "Q彈", "pinyin": "Q-tán" },
        { "en": "Milk tea", "zh": "奶茶", "pinyin": "nǎi chá" }
      ],
      "sentences": [
        { "en": "Half sugar and light ice, please.", "zh": "我要半糖微冰。", "pinyin": "Wǒ yào bàn táng wēi bīng." },
        { "en": "The boba is very chewy.", "zh": "這珍珠很Q。", "pinyin": "Zhè zhēn zhū hěn Q." }
      ]
    },
    {
      "id": "f4",
      "categoryId": "restaurant",
      "name": "Beef Noodle Soup",
      "nameZh": "牛肉麵",
      "pinyin": "Niú Ròu Miàn",
      "description": "A deep, rich broth simmered with tender beef chunks and noodles. It's often enhanced with pickled mustard greens.",
      "descriptionZh": "以牛大骨與中藥材熬製而成的醇厚湯底，搭配燉煮至軟嫩的牛肉塊與麵條，是台灣人最引以為傲的料理之一。",
      "image": "/images/beef_noodle_soup.png",
      "rating": "4.9",
      "featured": true,
      "vocab": [
        { "en": "Broth", "zh": "高湯", "pinyin": "gāo tāng" },
        { "en": "Tender", "zh": "軟嫩", "pinyin": "ruǎn nèn" },
        { "en": "Beef shank", "zh": "牛腱", "pinyin": "niú jiàn" }
      ],
      "sentences": [
        { "en": "I prefer the braised beef noodles.", "zh": "我比較喜歡紅燒牛肉麵。", "pinyin": "Wǒ bǐ jiào xǐ huān hóng shāo niú ròu miàn." },
        { "en": "The beef melts in your mouth.", "zh": "這牛肉入口即化。", "pinyin": "Zhè niú ròu rù kǒu jí huà." }
      ]
    },
    {
      "id": "f5",
      "categoryId": "night-market",
      "name": "Oyster Omelet",
      "nameZh": "蚵仔煎",
      "pinyin": "É Á Jiān",
      "description": "Fresh oysters mixed with starch, eggs, and leafy greens, fried together and drizzled with a sweet and savory red sauce.",
      "descriptionZh": "新鮮鮮蚵與地瓜粉漿、雞蛋、蔬菜拌勻後煎至軟糯帶酥，淋上特製甜辣醬，口感豐富。",
      "image": "/images/oyster_omelet.png",
      "rating": "4.7",
      "featured": false,
      "vocab": [
        { "en": "Oyster", "zh": "蚵仔", "pinyin": "é á" },
        { "en": "Starch", "zh": "粉漿", "pinyin": "fěn jiāng" },
        { "en": "Sweet and savory", "zh": "甜鹹", "pinyin": "tián xián" }
      ],
      "sentences": [
        { "en": "Don't add too much sauce.", "zh": "醬不要加太多。", "pinyin": "Jiàng bù yào jiā tài duō." },
        { "en": "These oysters are very fresh.", "zh": "這些鮮蚵很新鮮。", "pinyin": "Zhè xiē xiān é hěn xīn xiān." }
      ]
    },
    {
      "id": "f9",
      "categoryId": "restaurant",
      "name": "Xiao Long Bao",
      "nameZh": "小籠包",
      "pinyin": "Xiǎo Lóng Bāo",
      "description": "Delicate steamed dumplings filled with juicy pork and hot soup. A masterpiece of precision and flavor.",
      "descriptionZh": "皮薄透亮、內餡鮮美多汁的蒸餃，咬開後濃郁的高湯溢出，是台灣聞名國際的精緻麵點。",
      "image": "/images/xiao_long_bao.png",
      "rating": "5.0",
      "featured": true,
      "vocab": [
        { "en": "Steam", "zh": "蒸", "pinyin": "zhēng" },
        { "en": "Juicy", "zh": "多汁", "pinyin": "duō zhī" },
        { "en": "Dumpling skin", "zh": "麵皮", "pinyin": "miàn pí" }
      ],
      "sentences": [
        { "en": "Watch out, it's hot inside!", "zh": "小心，裡面很燙！", "pinyin": "Xiǎo xīn, lǐ miàn hěn tàng!" },
        { "en": "Dip it in ginger and vinegar.", "zh": "沾一點薑絲和醋。", "pinyin": "Zhān yī diǎn jiāng sī hé cù." }
      ]
    },
    {
      "id": "f10",
      "categoryId": "dessert",
      "name": "50 Lan (Bubble Tea)",
      "nameZh": "50嵐",
      "pinyin": "50 Lán",
      "description": "One of Taiwan's most iconic and beloved bubble tea chains.",
      "descriptionZh": "台灣最知名、分店最密集的連鎖手搖飲料店之一，以品質穩定深受在地人喜愛。",
      "image": "https://lh3.googleusercontent.com/gps-cs-s/APNQkAG1qT40lNVpNrQX7Iff2gn8m3G2JVan7BgPqwwRXQ4gE_n5YdvLcrXrQwJKfF6ISiNi28N1HaJHvI_ruIi2Zz9oOhVjzu2PRcsuSrHjFNQopVUkAY02e9emlMDNMZU1yxkxuwEtLA=s1360-w1360-h1020-rw",
      "rating": "4.5",
      "featured": false,
      "vocab": [
        { "en": "Boba", "zh": "波霸", "pinyin": "bō bà" },
        { "en": "Macchiato", "zh": "瑪奇朵", "pinyin": "mǎ qí duǒ" },
        { "en": "Oolong Tea", "zh": "烏龍茶", "pinyin": "wū lóng chá" }
      ],
      "sentences": [
        { "en": "I would like a bubble milk tea.", "zh": "我要一杯珍珠奶茶。", "pinyin": "Wǒ yào yī bēi zhēn zhū nǎi chá." },
        { "en": "Half sugar, light ice.", "zh": "半糖微冰。", "pinyin": "Bàn táng wēi bīng." }
      ]
    }
  ]
}
