let voicesCache = [];

const loadVoices = () => {
  if ('speechSynthesis' in window) {
    voicesCache = window.speechSynthesis.getVoices();
  }
};

// Initialize voices
loadVoices();
if ('speechSynthesis' in window && window.speechSynthesis.onvoiceschanged !== undefined) {
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

export const speakText = (text, lang = 'zh-TW') => {
  if (!('speechSynthesis' in window)) {
    console.warn('Speech synthesis not supported');
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 1.0; // Restored to normal speed

  if (voicesCache.length === 0) {
    loadVoices();
  }

  if (voicesCache.length > 0) {
    let selectedVoice = null;
    
    if (lang.includes('zh')) {
      // Prioritize neural/natural voices first
      const premiumZhVoices = [
        'HsiaoChen Online (Natural)', // Edge Neural Voice
        'Yating Online (Natural)',    // Edge Neural Voice
        'Google 國語（臺灣）',          // Chrome Voice
        'Microsoft HsiaoChen',        // Windows Local
        'Microsoft Yating',
        'Microsoft Hanhan'
      ];

      for (const pref of premiumZhVoices) {
        const found = voicesCache.find(v => v.name.includes(pref));
        if (found) {
          selectedVoice = found;
          break;
        }
      }
      
      if (!selectedVoice) selectedVoice = voicesCache.find(v => v.lang === 'zh-TW');
      if (!selectedVoice) selectedVoice = voicesCache.find(v => v.lang.includes('zh'));
    } else {
      const premiumEnVoices = ['Online (Natural)', 'Google US English'];
      selectedVoice = voicesCache.find(v => premiumEnVoices.some(p => v.name.includes(p))) 
                   || voicesCache.find(v => v.lang === 'en-US');
    }

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }
  }
  
  window.speechSynthesis.speak(utterance);
};
