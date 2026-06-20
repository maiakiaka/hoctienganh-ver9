// Logic lập trình cho ứng dụng Global Success Companion
// Nhà phát triển: Antigravity AI
// Vai trò: Lập trình viên & Giáo viên tiếng Anh

// Admin unlock toggle — modal nhập mật khẩu trong app
function toggleAdminUnlock() {
  const isOn = localStorage.getItem('admin_unlock') === 'true';
  
  // Luôn yêu cầu password cho cả khóa lẫn mở khóa
  let overlay = document.getElementById('admin-pw-overlay');
  if (overlay) { overlay.remove(); }
  overlay = document.createElement('div');
  overlay.id = 'admin-pw-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;z-index:99999;';
  overlay.innerHTML = `
    <div style="background:white;border-radius:20px;padding:24px;width:280px;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,0.3);">
      <div style="font-size:36px;margin-bottom:10px;">${isOn ? '🔓' : '🔐'}</div>
      <div style="font-size:16px;font-weight:bold;margin-bottom:6px;color:#333;">${isOn ? 'Khóa lại bài học?' : 'Mở khóa tất cả?'}</div>
      <div style="font-size:12px;color:#888;margin-bottom:14px;">Nhập mật khẩu Admin để ${isOn ? 'khóa' : 'mở'}</div>
      <input type="password" id="admin-pw-input" placeholder="Mật khẩu..." style="width:100%;padding:12px;border:2px solid #ddd;border-radius:12px;font-size:16px;text-align:center;box-sizing:border-box;margin-bottom:12px;outline:none;" autofocus>
      <div style="display:flex;gap:10px;">
        <button onclick="document.getElementById('admin-pw-overlay').remove();" style="flex:1;padding:10px;border:none;border-radius:12px;background:#e0e0e0;font-size:14px;cursor:pointer;font-weight:bold;">Hủy</button>
        <button onclick="checkAdminPw()" style="flex:1;padding:10px;border:none;border-radius:12px;background:#4CAF50;color:white;font-size:14px;cursor:pointer;font-weight:bold;">Xác nhận</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  setTimeout(() => document.getElementById('admin-pw-input').focus(), 100);
  // Enter key
  document.getElementById('admin-pw-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') checkAdminPw();
  });
}

function checkAdminPw() {
  const input = document.getElementById('admin-pw-input');
  if (!input) return;
  if (input.value === 'Hungb@1191') {
    const isOn = localStorage.getItem('admin_unlock') === 'true';
    document.getElementById('admin-pw-overlay').remove();
    if (isOn) {
      localStorage.removeItem('admin_unlock');
      alert('🔒 Đã KHÓA lại. Bé phải đi theo lộ trình.');
    } else {
      localStorage.setItem('admin_unlock', 'true');
      alert('🔓 Đã MỞ KHÓA tất cả bài học để test!');
    }
    if (typeof renderLearningPath === 'function') renderLearningPath();
  } else {
    input.style.borderColor = '#f44336';
    input.value = '';
    input.placeholder = 'Sai mật khẩu! Thử lại...';
    input.focus();
  }
}

// Đăng ký Service Worker để chạy offline PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .then(reg => console.log('Service Worker registered successfully!', reg.scope))
      .catch(err => console.error('Service Worker registration failed:', err));
  });
}

// Trạng thái ứng dụng
let appState = {
  currentGrade: 'grade_4',
  currentUnit: null,
  stars: parseInt(localStorage.getItem('g4_stars') || '0'),
  characterId: localStorage.getItem('g4_character_id') || 'mascot',
  characterName: localStorage.getItem('g4_character_name') || 'bé yêu',
  activeTab: 'tab-vocab',
  mediaRecorder: null,
  audioChunks: [],
  recordedAudioUrl: null,
  game: {
    type: null,
    score: 0,
    wordsList: [],
    currentIndex: 0,
    currentWord: null,
    selectedOption: null,
    isAnswered: false,
    spellingInput: []
  }
};

// Khởi chạy hệ thống tạo âm thanh (Web Audio API) cho Sound Effects offline
const Sound = {
  ctx: null,
  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  },
  playSuccess() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    // Tiếng bíp vui tai (C5 -> E5 -> G5)
    const now = this.ctx.currentTime;
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.setValueAtTime(659.25, now + 0.1); // E5
    osc.frequency.setValueAtTime(783.99, now + 0.2); // G5
    
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
    
    osc.start(now);
    osc.stop(now + 0.35);
  },
  playError() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    // Tiếng bíp trầm báo lỗi (F2 -> D2)
    const now = this.ctx.currentTime;
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(174.61, now); // F2
    osc.frequency.setValueAtTime(146.83, now + 0.12); // D2
    
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
    
    osc.start(now);
    osc.stop(now + 0.25);
  },
  playCongrats() {
    this.init();
    if (!this.ctx) return;
    // Nhạc chiến thắng ngắn
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    const durations = [0.1, 0.1, 0.1, 0.3];
    let time = this.ctx.currentTime;
    
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.15, time);
      gain.gain.exponentialRampToValueAtTime(0.01, time + durations[idx]);
      
      osc.start(time);
      osc.stop(time + durations[idx]);
      time += durations[idx] - 0.02;
    });
  }
};

// --- HÀM TỔNG HỢP GIỌNG PHÁT ÂM (TTS - Text-to-Speech) ---
// Bảng tên phát âm chữ cái để TTS đọc đúng (tránh đọc ký tự thô)
const LETTER_NAMES = {
  'A':'ay','B':'bee','C':'see','D':'dee','E':'ee','F':'ef','G':'jee',
  'H':'aitch','I':'eye','J':'jay','K':'kay','L':'el','M':'em','N':'en',
  'O':'oh','P':'pee','Q':'cue','R':'ar','S':'ess','T':'tee','U':'you',
  'V':'vee','W':'double you','X':'ex','Y':'why','Z':'zee'
};

function speak(text, rate = 1) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();

    // Nếu là 1 chữ cái đơn → dùng tên chữ cái để TTS đọc đúng
    let speakText = text;
    if (text.length === 1 && LETTER_NAMES[text.toUpperCase()]) {
      speakText = LETTER_NAMES[text.toUpperCase()];
    }

    const utterance = new SpeechSynthesisUtterance(speakText);
    utterance.lang = 'en-US';
    utterance.rate = rate;

    // Ưu tiên giọng NỮ tiếng Anh (bé thích giọng nữ hơn)
    const voices = window.speechSynthesis.getVoices();
    const femaleVoice = voices.find(v =>
      v.lang.startsWith('en') && (v.name.includes('Female') || v.name.includes('Zira') || v.name.includes('Samantha') || v.name.includes('Google UK English Female') || v.name.includes('Google US English'))
    ) || voices.find(v =>
      v.lang.startsWith('en') && v.name.toLowerCase().includes('female')
    ) || voices.find(v => v.lang.startsWith('en'));
    
    if (femaleVoice) utterance.voice = femaleVoice;

    window.speechSynthesis.speak(utterance);
  }
}

// --- HÀM THU ÂM & ĐÁNH GIÁ PHÁT ÂM (Speech Recognition) ---
function startPronunciationCheck(expectedWord) {
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    alert('Trình duyệt chưa hỗ trợ nhận diện giọng nói. Hãy dùng Chrome nhé!');
    return;
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;

  // Cập nhật UI: đang nghe
  const micBtn = document.getElementById('mic-btn');
  const micResult = document.getElementById('mic-result');
  if (micBtn) { micBtn.innerHTML = '🔴'; micBtn.style.background = '#f44336'; micBtn.style.animation = 'pulse 1s infinite'; }
  if (micResult) micResult.innerHTML = '<span style="color:#888;">🎤 Đang nghe bé nói...</span>';

  recognition.onresult = function(event) {
    const results = event.results[0];
    const spoken = results[0].transcript.toLowerCase().trim();
    const expected = expectedWord.toLowerCase().trim();
    const confidence = results[0].confidence;

    // So khớp: kiểm tra từ nói có chứa từ mong đợi không
    let score = 0;
    if (spoken === expected) score = 100;
    else if (spoken.includes(expected) || expected.includes(spoken)) score = 80;
    else if (confidence > 0.7 && spoken.split(' ').some(w => w === expected)) score = 70;
    else score = Math.round(confidence * 40);

    // Hiển thị kết quả
    let emoji, msg, color;
    if (score >= 80) { emoji = '⭐'; msg = 'Giỏi lắm!'; color = '#4CAF50'; if(window.Sound) Sound.playSuccess(); }
    else if (score >= 50) { emoji = '👍'; msg = 'Khá tốt!'; color = '#ff9800'; }
    else { emoji = '🔄'; msg = 'Thử lại nhé!'; color = '#f44336'; }

    if (micResult) {
      micResult.innerHTML = `<div style="text-align:center;">
        <span style="font-size:32px;">${emoji}</span>
        <div style="font-weight:bold;color:${color};font-size:16px;margin:4px 0;">${msg}</div>
        <div style="font-size:13px;color:#888;">Bé nói: "${spoken}"</div>
      </div>`;
    }
    if (micBtn) { micBtn.innerHTML = '🎤'; micBtn.style.background = '#9C27B0'; micBtn.style.animation = 'none'; }
  };

  recognition.onerror = function() {
    if (micResult) micResult.innerHTML = '<span style="color:#f44336;">Không nghe rõ, bé thử lại nhé!</span>';
    if (micBtn) { micBtn.innerHTML = '🎤'; micBtn.style.background = '#9C27B0'; micBtn.style.animation = 'none'; }
  };

  recognition.onend = function() {
    if (micBtn) { micBtn.innerHTML = '🎤'; micBtn.style.background = '#9C27B0'; micBtn.style.animation = 'none'; }
  };

  recognition.start();
}

// Gọi giọng đọc một lần để khởi tạo danh sách giọng nói trên nền web
if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
}

// --- KHỞI ĐỘNG ỨNG DỤNG ---
document.addEventListener("DOMContentLoaded", () => {
  // Cập nhật giao diện header nếu đã có nhân vật
  updateCharacterUI();

  // Lắng nghe sự kiện click nút bắt đầu
  const startBtn = document.getElementById('start-learning-btn');
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      Sound.playSuccess();
      switchScreen('character-select-screen');
    });
  }

  // Đăng ký các sự kiện cơ bản
  initEvents();
  // Vẽ Bản đồ Hành trình Gamification
  renderLearningPath();
  // Vẽ danh sách từ điển trang chủ từ A-Z
  renderAllDictionaryWords();
  // Cập nhật streak và sao từ progress
  updateStreakDisplay();
  updateStarsDisplay();
});

function selectCharacter(id, name) {
  Sound.playSuccess();
  appState.characterId = id;
  appState.characterName = name;
  localStorage.setItem('g4_character_id', id);
  localStorage.setItem('g4_character_name', name);
  
  updateCharacterUI();
  
  switchScreen('home-screen');
  // Re-render với progress của nhân vật mới
  renderLearningPath();
  updateStarsDisplay();
  updateStreakDisplay();
}

function updateCharacterUI() {
  const mascotImg = document.querySelector('.mascot-avatar');
  const greetingSpan = document.querySelector('.greeting');
  
  if (mascotImg) {
    if (appState.characterId === 'mascot') {
      mascotImg.src = 'mascot.png';
    } else {
      mascotImg.src = `icons/avatar_${appState.characterId}.png`;
    }
  }
  
  if (greetingSpan) {
    greetingSpan.innerText = `Chào ${appState.characterName}!`;
  }
}

// --- QUẢN LÝ MÀN HÌNH & CHUYỂN TRANG ---
// Vẽ danh sách toàn bộ từ vựng A-Z trong Tab Từ điển của Trang chủ
function renderAllDictionaryWords() {
  const container = document.getElementById('dict-all-words-container');
  if (!container) return;
  container.innerHTML = '';

  // Collect learned words from progress
  const learnedWords = new Set();
  if (typeof ProgressTracker !== 'undefined') {
    const data = ProgressTracker.load();
    if (data.lessons) {
      Object.keys(data.lessons).forEach(id => {
        if (data.lessons[id].completed) learnedWords.add(id);
      });
    }
  }
  // Also check VOCAB_POOLS keys that user completed quizzes for
  const learnedVocab = new Set();
  if (typeof VOCAB_POOLS !== 'undefined') {
    Object.keys(VOCAB_POOLS).forEach(key => {
      VOCAB_POOLS[key].forEach(w => learnedVocab.add(w.word.toLowerCase()));
    });
  }

  // Topic groups from VOCAB_POOLS
  const topicLabels = {
    animals: { title: '🐱 Con vật quen thuộc', color: '#4CAF50' },
    fruits: { title: '🍎 Trái cây', color: '#ff9800' },
    colors: { title: '🌈 Sắc màu', color: '#9c27b0' },
    family: { title: '👨‍👩‍👧‍👦 Gia đình', color: '#e91e63' },
    body: { title: '🧒 Cơ thể', color: '#00bcd4' },
    food: { title: '🍚 Đồ ăn thức uống', color: '#ff5722' },
    school: { title: '📚 Đồ dùng học tập', color: '#3f51b5' },
    wild_animals: { title: '🦁 Động vật hoang dã', color: '#795548' },
    clothes: { title: '👕 Quần áo', color: '#607d8b' },
    transport: { title: '🚗 Phương tiện', color: '#2196f3' },
    nature: { title: '🌳 Thiên nhiên', color: '#4caf50' },
    house: { title: '🏠 Nhà cửa', color: '#ff9800' }
  };

  const label = document.getElementById('dict-total-words-label');
  let totalWords = 0;

  if (typeof VOCAB_POOLS !== 'undefined') {
    Object.keys(topicLabels).forEach(key => {
      if (!VOCAB_POOLS[key]) return;
      const words = VOCAB_POOLS[key];
      totalWords += words.length;
      const info = topicLabels[key];

      // Check how many words learned in this topic
      const progressData = typeof ProgressTracker !== 'undefined' ? ProgressTracker.load() : { lessons: {} };
      const learnLessonIds = Object.keys(progressData.lessons || {}).filter(id => {
        const lesson = progressData.lessons[id];
        return lesson && lesson.completed;
      });

      const section = document.createElement('div');
      section.style.cssText = 'margin-bottom:12px;';
      section.innerHTML = `
        <div onclick="this.nextElementSibling.style.display=this.nextElementSibling.style.display==='none'?'grid':'none'; this.querySelector('.chevron').textContent=this.nextElementSibling.style.display==='none'?'▶':'▼';" 
             style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:linear-gradient(135deg, ${info.color}15, ${info.color}08);border-radius:14px;cursor:pointer;border:1px solid ${info.color}30;">
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="font-size:16px;font-weight:bold;color:${info.color};font-family:var(--font-child);">${info.title}</span>
            <span style="font-size:12px;color:#888;background:#f0f0f0;padding:2px 8px;border-radius:10px;">${words.length} từ</span>
          </div>
          <span class="chevron" style="color:${info.color};font-size:12px;">▶</span>
        </div>
        <div class="vocab-grid" style="display:none;margin-top:8px;"></div>
      `;

      const grid = section.querySelector('.vocab-grid');
      words.forEach(item => {
        const isLearned = progressData.lessons && Object.keys(progressData.lessons).some(lid => {
          return progressData.lessons[lid].completed && lid.includes(key.charAt(0));
        });
        const card = document.createElement('div');
        card.className = 'vocab-card';
        card.innerHTML = `
          <div class="vocab-card-main">
            <span class="vocab-word"><span style="font-size:20px;margin-right:6px;">${item.emoji || "📖"}</span>${item.word}${isLearned ? ' <span style="font-size:11px;color:#4CAF50;">✅</span>' : ''}</span>
            <div class="vocab-meta">
              <span class="vocab-ipa">${item.ipa}</span>
            </div>
            <span class="vocab-meaning">${item.translation}</span>
          </div>
          <span class="vocab-card-btn">🔊</span>
        `;
        card.addEventListener('click', (e) => {
          if (e.target.className === 'vocab-card-btn') {
            speak(item.word);
          } else {
            openBottomSheet({ word: item.word, ipa: item.ipa, translation: item.translation, emoji: item.emoji, type: 'noun' });
          }
        });
        grid.appendChild(card);
      });

      container.appendChild(section);
    });
  }

  // Also add DICTIONARY_DATA words not in VOCAB_POOLS
  if (typeof DICTIONARY_DATA !== 'undefined') {
    const poolWords = new Set();
    if (typeof VOCAB_POOLS !== 'undefined') {
      Object.values(VOCAB_POOLS).forEach(arr => arr.forEach(w => poolWords.add(w.word.toLowerCase())));
    }
    const extraWords = DICTIONARY_DATA.filter(w => !poolWords.has(w.word.toLowerCase())).sort((a, b) => a.word.localeCompare(b.word));
    
    if (extraWords.length > 0) {
      totalWords += extraWords.length;
      const section = document.createElement('div');
      section.style.cssText = 'margin-bottom:12px;';
      section.innerHTML = `
        <div onclick="this.nextElementSibling.style.display=this.nextElementSibling.style.display==='none'?'grid':'none'; this.querySelector('.chevron').textContent=this.nextElementSibling.style.display==='none'?'▶':'▼';" 
             style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:linear-gradient(135deg, #9e9e9e15, #9e9e9e08);border-radius:14px;cursor:pointer;border:1px solid #9e9e9e30;">
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="font-size:16px;font-weight:bold;color:#555;font-family:var(--font-child);">📖 Từ vựng SGK</span>
            <span style="font-size:12px;color:#888;background:#f0f0f0;padding:2px 8px;border-radius:10px;">${extraWords.length} từ</span>
          </div>
          <span class="chevron" style="color:#888;font-size:12px;">▶</span>
        </div>
        <div class="vocab-grid" style="display:none;margin-top:8px;"></div>
      `;
      const grid = section.querySelector('.vocab-grid');
      extraWords.forEach(item => {
        const card = document.createElement('div');
        card.className = 'vocab-card';
        card.innerHTML = `
          <div class="vocab-card-main">
            <span class="vocab-word"><span style="font-size:20px;margin-right:6px;">${item.emoji || "📖"}</span>${item.word}</span>
            <div class="vocab-meta">
              <span class="vocab-type">${item.type}</span>
              <span class="vocab-ipa">${item.ipa}</span>
            </div>
            <span class="vocab-meaning">${item.translation}</span>
          </div>
          <span class="vocab-card-btn">🔊</span>
        `;
        card.addEventListener('click', (e) => {
          if (e.target.className === 'vocab-card-btn') {
            speak(item.word);
          } else {
            openBottomSheet(item);
          }
        });
        grid.appendChild(card);
      });
      container.appendChild(section);
    }
  }

  if (label) {
    label.innerText = `Bé có ${totalWords} từ vựng phân theo chủ đề!`;
  }
}

// Hàm hỗ trợ đọc âm tiết IPA thành chuỗi chữ cái tiếng Anh gần đúng nhất để Text-to-Speech (TTS) có thể đọc được
function getPhonemeText(ipa) {
  const map = {
    "/iː/": "ee", "/ɪ/": "ih", "/ʊ/": "uh", "/uː/": "oo", "/e/": "eh",
    "/ə/": "uh", "/ɜː/": "er", "/ɔː/": "or", "/æ/": "aah", "/ʌ/": "uh",
    "/ɑː/": "ah", "/ɒ/": "o", "/ɪə/": "ear", "/eɪ/": "ay", "/ʊə/": "oor",
    "/ɔɪ/": "oy", "/əʊ/": "oh", "/eə/": "air", "/aɪ/": "eye", "/aʊ/": "ow",
    "/p/": "puh", "/b/": "buh", "/t/": "tuh", "/d/": "duh", "/k/": "kuh", "/g/": "guh",
    "/f/": "fuh", "/v/": "vuh", "/θ/": "th", "/ð/": "th", "/s/": "s", "/z/": "z",
    "/ʃ/": "sh", "/ʒ/": "zh", "/h/": "huh", "/m/": "mmm", "/n/": "nnn", "/ŋ/": "ng",
    "/l/": "lll", "/r/": "rrr", "/j/": "yuh", "/w/": "wuh", "/tʃ/": "ch", "/dʒ/": "juh"
  };
  return map[ipa] || ipa.replace(/\//g, '');
}

// Hàm render Bản đồ Hành trình (Learning Path) — Dùng LEARNING_ROADMAP
function renderLearningPath() {
  const container = document.getElementById('learning-path-map');
  if (!container) return;
  container.innerHTML = '';
  if (typeof LEARNING_ROADMAP === 'undefined') return;

  let html = '';

  LEARNING_ROADMAP.forEach(stage => {
    html += `<div class="path-section">
      <div class="path-section-header" style="background:${stage.color};color:white;">
        ${stage.title}
        <span style="display:block;font-size:12px;font-weight:normal;opacity:0.9;">${stage.subtitle}</span>
      </div>
      <div class="path-nodes">`;

    stage.lessons.forEach(lesson => {
      const status = (typeof ProgressTracker !== 'undefined') ? ProgressTracker.getLessonStatus(lesson.id) : { status: 'available', icon: '▶️', stars: 0 };
      const isLocked = status.status === 'locked';
      const starsHtml = status.stars > 0 ? '<div style="font-size:12px;color:#ff9800;">' + '⭐'.repeat(status.stars) + '</div>' : '';

      html += `
      <div class="path-node-wrapper">
        <div class="path-node ${isLocked ? 'locked' : ''}" data-lesson-id="${lesson.id}" 
          style="background:${isLocked ? '#ccc' : stage.color}; display:flex; align-items:center; justify-content:center; font-size:28px; cursor:${isLocked ? 'not-allowed' : 'pointer'}; opacity:${isLocked ? '0.5' : '1'}; border:4px solid ${status.status === 'completed' ? '#4CAF50' : 'white'};">
          ${isLocked ? '🔒' : (status.status === 'completed' ? '✅' : lesson.icon)}
        </div>
        <span class="path-node-label">${lesson.title}</span>
        ${starsHtml}
      </div>`;
    });

    html += `</div></div>`;
  });

  container.innerHTML = html;

  // Gắn sự kiện click cho tất cả lesson nodes
  container.querySelectorAll('.path-node[data-lesson-id]').forEach(node => {
    node.addEventListener('click', () => {
      const lessonId = node.getAttribute('data-lesson-id');
      handleLessonClick(lessonId);
    });
  });
}

// Xử lý click vào 1 bài học trên Learning Path
function handleLessonClick(lessonId) {
  // Kiểm tra unlock
  if (typeof ProgressTracker !== 'undefined' && !ProgressTracker.isLessonUnlocked(lessonId)) {
    alert('🔒 Bé cần hoàn thành bài trước đó trước nhé!');
    return;
  }

  // Tìm lesson trong LEARNING_ROADMAP
  let lesson = null;
  LEARNING_ROADMAP.forEach(stage => {
    stage.lessons.forEach(l => { if (l.id === lessonId) lesson = l; });
  });
  if (!lesson) return;

  Sound.playSuccess();

  if (lesson.type === 'basic') {
    // Mở bài flashcard carousel
    openBasicLesson(lesson.basicType, lesson.vocabKey, lesson);
  } else if (lesson.type === 'vocab_quiz') {
    // Quiz lấy ngẫu nhiên từ VOCAB_POOLS
    if (typeof VOCAB_POOLS !== 'undefined' && VOCAB_POOLS[lesson.vocabKey]) {
      const pool = [...VOCAB_POOLS[lesson.vocabKey]];
      const shuffled = pool.sort(() => Math.random() - 0.5).slice(0, lesson.quizCount || 5);
      openLessonQuiz({ ...lesson, type: 'quiz', wordPool: shuffled });
    }
  } else if (lesson.type === 'stage_quiz_dynamic') {
    // Quiz tổng hợp lấy ngẫu nhiên từ nhiều pool
    if (typeof VOCAB_POOLS !== 'undefined' && lesson.stageVocabKeys) {
      let allWords = [];
      lesson.stageVocabKeys.forEach(key => {
        if (VOCAB_POOLS[key]) allWords = allWords.concat(VOCAB_POOLS[key]);
      });
      const shuffled = allWords.sort(() => Math.random() - 0.5).slice(0, lesson.quizCount || 10);
      openLessonQuiz({ ...lesson, type: 'stage_quiz', wordPool: shuffled });
    }
  } else if (lesson.type === 'quiz' || lesson.type === 'stage_quiz') {
    openLessonQuiz(lesson);
  } else if (lesson.type === 'unit') {
    const gradeData = ACADEMIC_DATA['grade_4'];
    if (gradeData) {
      const unit = gradeData.units.find(u => u.id === lesson.unitId);
      if (unit) openUnit(unit);
    }
  }
}

// ===== QUIZ BÀI HỌC TƯƠNG TÁC =====
let lessonQuizState = { lesson: null, pool: [], index: 0, correct: 0, total: 5 };

function openLessonQuiz(lesson) {
  lessonQuizState.lesson = lesson;
  lessonQuizState.pool = [...lesson.wordPool].sort(() => 0.5 - Math.random());
  lessonQuizState.index = 0;
  lessonQuizState.correct = 0;
  lessonQuizState.total = Math.min(5, lesson.wordPool.length);

  document.getElementById('mini-game-title').innerText = lesson.icon + ' ' + lesson.title;
  const overlay = document.getElementById('mini-game-overlay');
  overlay.style.display = 'flex';
  overlay.classList.add('active');
  overlay.style.opacity = 1;
  overlay.style.pointerEvents = 'auto';

  renderLessonQuizQuestion();
}

function renderLessonQuizQuestion() {
  const container = document.getElementById('mini-game-content');
  container.innerHTML = '';
  const state = lessonQuizState;

  if (state.index >= state.total) {
    // Kết quả
    const score = Math.round((state.correct / state.total) * 100);
    const passed = score >= 60;
    if (typeof ProgressTracker !== 'undefined') {
      ProgressTracker.completeLesson(state.lesson.id, score, state.total);
      updateStarsDisplay();
      updateStreakDisplay();
    }
    if (passed && window.Sound) Sound.playCongrats();

    container.innerHTML = `
      <div style="text-align:center;padding:20px;">
        <div style="font-size:80px;margin-bottom:15px;">${passed ? '🎉' : '😊'}</div>
        <h2 style="font-family:var(--font-child);color:${passed ? '#4CAF50' : '#ff9800'};font-size:28px;">
          ${passed ? 'Giỏi lắm!' : 'Cố gắng thêm nhé!'}
        </h2>
        <div style="font-size:48px;font-weight:bold;color:var(--primary-color);margin:15px 0;">${score}%</div>
        <p style="color:#666;font-size:16px;">Đúng ${state.correct}/${state.total} câu</p>
        <p style="color:#888;font-size:14px;margin-bottom:20px;">${passed ? '✅ Đã mở khóa bài tiếp theo!' : '❗ Cần đạt ≥60% để mở bài tiếp'}</p>
        <div style="display:flex;gap:12px;justify-content:center;">
          <button onclick="openLessonQuiz(lessonQuizState.lesson)" style="background:var(--primary-color);color:white;border:none;padding:14px 24px;font-size:17px;border-radius:18px;cursor:pointer;box-shadow:0 4px 0 #008ece;font-weight:bold;">Làm lại</button>
          <button onclick="closeMiniGame();renderLearningPath();" style="background:#e0e0e0;color:#333;border:none;padding:14px 24px;font-size:17px;border-radius:18px;cursor:pointer;box-shadow:0 4px 0 #bdbdbd;font-weight:bold;">Quay lại</button>
        </div>
      </div>`;
    return;
  }

  state.index++;
  const allWords = state.pool;
  const answer = allWords[(state.index - 1) % allWords.length];
  const wrongPool = allWords.filter(w => w.word !== answer.word);
  const wrongs = wrongPool.sort(() => 0.5 - Math.random()).slice(0, 2);
  const options = [answer, ...wrongs].sort(() => 0.5 - Math.random());

  // Counter
  const counter = document.createElement('div');
  counter.style.cssText = 'text-align:right;color:#888;font-size:15px;margin-bottom:8px;width:100%;';
  counter.innerText = `Câu ${state.index} / ${state.total}`;
  container.appendChild(counter);

  // Câu hỏi: Nhìn emoji → chọn từ EN
  const qDiv = document.createElement('div');
  qDiv.style.cssText = 'text-align:center;';
  qDiv.innerHTML = `
    <h3 style="font-family:var(--font-child);font-size:20px;color:#333;margin-bottom:8px;">Từ này tiếng Anh là gì?</h3>
    <div style="font-size:80px;margin:10px 0;">${answer.emoji}</div>
    <div style="font-size:22px;font-weight:bold;color:var(--secondary-color);margin-bottom:20px;font-family:var(--font-child);">${answer.translation}</div>`;
  container.appendChild(qDiv);

  // Nút chọn
  const optDiv = document.createElement('div');
  optDiv.style.cssText = 'display:flex;flex-direction:column;gap:10px;width:100%;max-width:300px;';
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'game-opt-btn';
    btn.style.cssText = 'background:white;border:3px solid #eee;border-radius:16px;padding:14px;font-size:22px;font-weight:bold;cursor:pointer;box-shadow:0 4px 0 #e0e0e0;color:var(--primary-color);font-family:var(--font-child);text-transform:capitalize;transition:transform 0.1s;';
    btn.textContent = opt.word;
    btn.onclick = () => {
      const allBtns = container.querySelectorAll('.game-opt-btn');
      allBtns.forEach(b => b.style.pointerEvents = 'none');
      const isCorrect = opt.word === answer.word;
      if (isCorrect) {
        state.correct++;
        btn.style.borderColor = '#4CAF50';
        btn.style.backgroundColor = '#e8f5e9';
        if (window.Sound) Sound.playSuccess();
      } else {
        btn.style.borderColor = '#f44336';
        btn.style.backgroundColor = '#ffebee';
        allBtns.forEach(b => { if (b.textContent === answer.word) { b.style.borderColor = '#4CAF50'; b.style.backgroundColor = '#e8f5e9'; } });
        if (window.Sound) Sound.playError();
      }
      // Hiện phiên âm
      const ipa = (typeof getIPA === 'function') ? getIPA(answer.word) : '';
      const fb = document.createElement('div');
      fb.style.cssText = 'margin-top:12px;padding:10px;border-radius:12px;font-size:15px;text-align:center;font-weight:bold;width:100%;max-width:300px;';
      fb.style.backgroundColor = isCorrect ? '#e8f5e9' : '#ffebee';
      fb.style.color = isCorrect ? '#2e7d32' : '#c62828';
      fb.innerHTML = `${isCorrect ? '✅ Đúng!' : '❌ Sai!'} ${answer.emoji} <b>${answer.word}</b> = ${answer.translation}${ipa ? '<br>🔤 ' + ipa : ''}`;
      container.appendChild(fb);
      setTimeout(() => { if (typeof speak === 'function') speak(answer.word, 0.85); }, 300);
      setTimeout(() => renderLessonQuizQuestion(), isCorrect ? 1800 : 2500);
    };
    optDiv.appendChild(btn);
  });
  container.appendChild(optDiv);
}

// Cập nhật hiển thị streak trên header
function updateStreakDisplay() {
  const streakEl = document.querySelector('.stat-badge[title="Chuỗi học"] span:last-child');
  if (streakEl && typeof ProgressTracker !== 'undefined') {
    streakEl.innerText = ProgressTracker.getStreak();
  }
}

// Cập nhật hiển thị sao
function updateStarsDisplay() {
  const el = document.getElementById('star-count');
  if (el && typeof ProgressTracker !== 'undefined') {
    const data = ProgressTracker.load();
    el.innerText = data.totalStars || 0;
  }
}

// Mở một bài học cơ bản dạng Flashcard Carousel
function openBasicLesson(type, vocabKey, lesson) {
  appState.currentBasicLesson = lesson || null;
  const container = document.getElementById('basics-lesson-container');
  const titleDisplay = document.getElementById('basics-title-display');
  const topicDisplay = document.getElementById('basics-topic-display');
  
  if (typeof BASIC_LESSONS_DATA === 'undefined') {
    if (container) container.innerHTML = '<div class="info-banner">Không tải được dữ liệu.</div>';
    return;
  }

  appState.carouselItems = [];
  appState.carouselIndex = 0;
  
  if (type === 'alphabet') {
    titleDisplay.innerText = "Bảng chữ cái";
    topicDisplay.innerText = "🔤 Trạm Alphabet";
    appState.carouselItems = BASIC_LESSONS_DATA.alphabet.map(item => ({
      ...item,
      type: 'alphabet',
      onClick: `speak('${item.letter[0]}', 0.8); setTimeout(()=>speak('${item.word}', 1), 1200);`
    }));
  } else if (type === 'phonics') {
    titleDisplay.innerText = "Ghép vần (Phonics)";
    topicDisplay.innerText = "🧩 Trạm Phonics";
    appState.carouselItems = BASIC_LESSONS_DATA.phonics.map(item => ({
      ...item,
      type: 'phonics',
      onClick: `speak('${item.word}')`
    }));
  } else if (type === 'ipa') {
    titleDisplay.innerText = "Ký hiệu phiên âm";
    topicDisplay.innerText = "🗣️ Trạm IPA";
    
    const vowels = BASIC_LESSONS_DATA.ipa.vowels.map(item => ({
      ...item,
      type: 'ipa',
      category: 'Nguyên âm (Vowels)',
      onClick: `speak(getPhonemeText('${item.sound}'), 0.8); setTimeout(()=>speak('${item.word}', 1), 1000);`
    }));
    const diphthongs = BASIC_LESSONS_DATA.ipa.diphthongs.map(item => ({
      ...item,
      type: 'ipa',
      category: 'Nguyên âm đôi (Diphthongs)',
      onClick: `speak(getPhonemeText('${item.sound}'), 0.8); setTimeout(()=>speak('${item.word}', 1), 1000);`
    }));
    const consonants = BASIC_LESSONS_DATA.ipa.consonants.map(item => ({
      ...item,
      type: 'ipa',
      category: 'Phụ âm (Consonants)',
      onClick: `speak(getPhonemeText('${item.sound}'), 0.8); setTimeout(()=>speak('${item.word}', 1), 1000);`
    }));
    appState.carouselItems = [...vowels, ...diphthongs, ...consonants];
  } else if (type === 'numbers') {
    titleDisplay.innerText = "Số đếm 1-50";
    topicDisplay.innerText = "🔢 Trạm Số Đếm";
    appState.carouselItems = BASIC_LESSONS_DATA.numbers.map(item => ({
      ...item,
      type: 'number',
      onClick: `speak('${item.word}', 0.85)`
    }));
  } else if (type === 'vocab' && vocabKey && typeof VOCAB_POOLS !== 'undefined' && VOCAB_POOLS[vocabKey]) {
    const keyTitles = {animals:'Con vật',fruits:'Trái cây',colors:'Sắc màu',family:'Gia đình',body:'Cơ thể',food:'Đồ ăn',school:'Đồ dùng học tập',wild_animals:'ĐV hoang dã',clothes:'Quần áo',transport:'Phương tiện',nature:'Thiên nhiên',house:'Nhà cửa'};
    titleDisplay.innerText = keyTitles[vocabKey] || vocabKey;
    topicDisplay.innerText = '📖 Học từ vựng';
    appState.carouselItems = VOCAB_POOLS[vocabKey].map(item => ({
      ...item,
      type: 'vocab_card',
      onClick: `speak('${item.word}', 0.85)`
    }));
  } else if (type === 'starter') {
    titleDisplay.innerText = "Từ vỡ lòng";
    topicDisplay.innerText = "🌱 Trạm Starter";
    appState.carouselItems = BASIC_LESSONS_DATA.starter.map(item => ({
      ...item,
      type: 'starter',
      onClick: `speak('${item.word}')`
    }));
  }
  
  renderCarouselSlide();
  switchScreen('basics-screen');
}

function renderCarouselSlide() {
  const container = document.getElementById('basics-lesson-container');
  if (!container || !appState.carouselItems || appState.carouselItems.length === 0) return;

  const item = appState.carouselItems[appState.carouselIndex];
  const total = appState.carouselItems.length;
  
  let contentHtml = '';
  
  // Xác định từ cần đọc cho mic
  const speakWord = item.word || '';

  if (item.type === 'alphabet') {
    const wIpa = item.wordIpa || '';
    contentHtml = `
      <div style="text-align:center; padding: 20px;">
        <div onclick="speak('${item.letter[0]}', 0.8)" style="cursor:pointer;" title="Bấm để nghe">
          <span style="font-size:90px; color:var(--primary-color); font-weight:bold; font-family:var(--font-child); display:block; margin-bottom:0; line-height:1;">${item.letter}</span>
          <div style="color:var(--text-muted); font-size: 26px; margin-bottom:12px;">${item.ipa} <span style='font-size:20px;'>🔊</span></div>
        </div>
        <div style="font-size:70px; margin: 8px 0;">${item.emoji}</div>
        <div onclick="speak('${item.word}', 0.85)" style="cursor:pointer;" title="Bấm để nghe">
          <div style="font-size:36px; font-weight:bold; color:var(--text-main);">${item.word} <span style='font-size:20px;'>🔊</span></div>
          ${wIpa ? '<div style="font-size:18px; color:#d35400; margin-top:4px;">' + wIpa + '</div>' : ''}
          <div style="font-size:16px; color:var(--text-muted); margin-top:4px;">${item.translation}</div>
        </div>
      </div>
    `;
  } else if (item.type === 'phonics') {
    const pIpa = item.wordIpa || '';
    contentHtml = `
      <div style="text-align:center; padding: 20px;">
        <div style="font-size:70px; margin-bottom:15px;">${item.emoji}</div>
        <div style="font-size:28px; font-weight:bold; color:var(--secondary-color); margin-bottom:12px;">${item.rule}</div>
        <div onclick="speak('${item.word}', 0.85)" style="cursor:pointer;" title="Bấm để nghe">
          <div style="color:var(--text-main); font-size:30px; font-family:var(--font-child); font-weight:bold;">${item.example} <span style='font-size:18px;'>🔊</span></div>
          ${pIpa ? '<div style="font-size:17px; color:#d35400; margin-top:5px;">' + pIpa + '</div>' : ''}
        </div>
      </div>
    `;
  } else if (item.type === 'ipa') {
    const iIpa = item.wordIpa || '';
    contentHtml = `
      <div style="text-align:center; padding: 20px;">
        <div style="font-size:16px; color:var(--text-muted); margin-bottom:12px; font-weight:bold;">${item.category}</div>
        <div onclick="speak(getPhonemeText('${item.sound}'), 0.8)" style="cursor:pointer;" title="Bấm để nghe">
          <div style="font-size:64px; color:#d35400; font-weight:bold; font-family:var(--font-child); background:rgba(211,84,0,0.1); padding:16px; border-radius:20px; display:inline-block; margin-bottom:15px;">
            ${item.sound} <span style='font-size:22px;'>🔊</span>
          </div>
        </div>
        <div onclick="speak('${item.word}', 0.9)" style="cursor:pointer;" title="Bấm để nghe">
          <div style="font-size:32px; font-weight:bold; color:var(--text-main);">${item.word} <span style='font-size:18px;'>🔊</span></div>
          ${iIpa ? '<div style="font-size:17px; color:#d35400; margin-top:4px;">' + iIpa + '</div>' : ''}
          <div style="font-size:15px; color:var(--text-muted); margin-top:4px;">${item.translation}</div>
        </div>
      </div>
    `;
  } else if (item.type === 'number') {
    contentHtml = `
      <div style="text-align:center; padding: 20px;">
        <div style="font-size:90px; font-weight:bold; color:var(--primary-color); font-family:var(--font-child); line-height:1; margin-bottom:10px;">${item.num}</div>
        <div onclick="speak('${item.word}', 0.85)" style="cursor:pointer;" title="Bấm để nghe">
          <div style="font-size:36px; font-weight:bold; color:var(--success-color); font-family:var(--font-child); text-transform:capitalize;">${item.word} <span style='font-size:20px;'>🔊</span></div>
          <div style="font-size:18px; color:#d35400; margin-top:5px;">${item.ipa}</div>
          <div style="font-size:16px; color:var(--text-muted); margin-top:5px;">${item.translation}</div>
        </div>
      </div>
    `;
  } else if (item.type === 'vocab_card') {
    contentHtml = `
      <div style="text-align:center; padding: 20px;">
        <div style="font-size:80px; margin-bottom:12px;">${item.emoji}</div>
        <div onclick="speak('${item.word}', 0.85)" style="cursor:pointer;" title="Bấm để nghe">
          <div style="font-size:36px; font-weight:bold; color:var(--text-main); font-family:var(--font-child); text-transform:capitalize;">${item.word} <span style='font-size:20px;'>🔊</span></div>
          <div style="font-size:18px; color:#d35400; margin-top:5px;">${item.ipa}</div>
          <div style="font-size:16px; color:var(--text-muted); margin-top:5px;">${item.translation}</div>
        </div>
      </div>
    `;
  } else if (item.type === 'starter') {
    const dictEntry = (typeof DICTIONARY_DATA !== 'undefined') ? DICTIONARY_DATA.find(d => d.word.toLowerCase() === item.word.toLowerCase()) : null;
    const starterIpa = item.ipa || (dictEntry ? dictEntry.ipa : '');
    contentHtml = `
      <div style="text-align:center; padding: 20px;">
        <div style="font-size:90px; margin-bottom:15px;">${item.emoji}</div>
        <div onclick="speak('${item.word}', 0.85)" style="cursor:pointer;" title="Bấm để nghe">
          <div style="font-size:40px; font-weight:bold; color:var(--success-color); font-family:var(--font-child); margin-bottom:3px;">${item.word} <span style='font-size:20px;'>🔊</span></div>
          ${starterIpa ? '<div style="font-size:20px; color:var(--primary-dark); margin-bottom:8px;">' + starterIpa + '</div>' : ''}
        </div>
        <div style="color:var(--text-muted); font-size:22px;">${item.translation}</div>
      </div>
    `;
  }

  // Nút mic thu âm
  const micHtml = `
    <div style="display:flex; align-items:center; justify-content:center; gap:12px; margin-top:15px; width:100%; max-width:340px;">
      <button id="mic-btn" onclick="startPronunciationCheck('${speakWord}')" style="background:#9C27B0;color:white;border:none;border-radius:50%;width:52px;height:52px;font-size:24px;cursor:pointer;box-shadow:0 4px 0 #7B1FA2;transition:transform 0.1s;flex-shrink:0;" onmousedown="this.style.transform='translateY(3px)'" onmouseup="this.style.transform='translateY(0)'">🎤</button>
      <div id="mic-result" style="font-size:14px;color:#888;flex:1;min-height:24px;">Bấm 🎤 để đọc theo</div>
    </div>`;

  container.innerHTML = `
    <div class="carousel-container" style="display:flex; flex-direction:column; align-items:center; width:100%; animation: fadeIn 0.3s ease;">
      <div class="carousel-card" style="width: 100%; max-width: 340px; background: white; border-radius: 24px; box-shadow: 0 8px 0 #e5e5e5, 0 15px 25px rgba(0,0,0,0.1); min-height: 380px; display:flex; justify-content:center; align-items:center; user-select:none; transition: transform 0.1s;">
        ${contentHtml}
      </div>
      ${micHtml}
      <div class="carousel-controls" style="display:flex; justify-content:space-between; width:100%; max-width: 340px; margin-top: 25px; align-items:center;">
        <img src="icons/prev.png" onclick="prevCarousel()" style="width:70px; height:70px; border-radius:50%; object-fit:cover; mix-blend-mode: multiply; cursor:pointer; box-shadow: 0 4px 10px rgba(0,0,0,0.1); transition: transform 0.1s; ${appState.carouselIndex === 0 ? 'opacity:0.4; pointer-events:none;' : ''}" onmousedown="this.style.transform='scale(0.95)'" onmouseup="this.style.transform='scale(1)'">
        
        <div style="font-weight:bold; font-size: 20px; color:var(--text-muted); background: white; padding: 10px 20px; border-radius: 20px; box-shadow: 0 4px 0 #e5e5e5;">${appState.carouselIndex + 1} / ${total}</div>
        
        ${appState.carouselIndex === total - 1 
          ? '<button onclick="completeCarouselLesson()" style="background:#4CAF50;color:white;border:none;padding:14px 22px;font-size:17px;border-radius:18px;cursor:pointer;box-shadow:0 4px 0 #388E3C;font-weight:bold;font-family:var(--font-child);animation:pulse 1.5s infinite;">✅ Hoàn thành</button>'
          : '<img src="icons/next.png" onclick="nextCarousel()" style="width:70px; height:70px; border-radius:50%; object-fit:cover; mix-blend-mode: multiply; cursor:pointer; box-shadow: 0 4px 10px rgba(0,0,0,0.1); transition: transform 0.1s;" onmousedown="this.style.transform=\'scale(0.95)\'" onmouseup="this.style.transform=\'scale(1)\'">'
        }
      </div>
    </div>
  `;
  
  // KHÔNG phát âm tự động — bé phải tự bấm vào từ/chữ để nghe
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function prevCarousel() {
  if (appState.carouselIndex > 0) {
    appState.carouselIndex--;
    renderCarouselSlide();
  }
}

function nextCarousel() {
  if (appState.carouselIndex < appState.carouselItems.length - 1) {
    appState.carouselIndex++;
    renderCarouselSlide();
  }
}

// Hoàn thành bài carousel (khi bé lướt đến cuối)
function completeCarouselLesson() {
  const lesson = appState.currentBasicLesson;
  if (!lesson) return;
  if (typeof ProgressTracker !== 'undefined') {
    ProgressTracker.completeLesson(lesson.id, 100, appState.carouselItems.length);
    updateStarsDisplay();
    updateStreakDisplay();
  }
  if (window.Sound) Sound.playCongrats();
  // Hiển thị thông báo hoàn thành
  const container = document.getElementById('basics-lesson-container');
  if (container) {
    container.innerHTML = `
      <div style="text-align:center;padding:30px;">
        <div style="font-size:80px;margin-bottom:15px;">🎉</div>
        <h2 style="font-family:var(--font-child);color:#4CAF50;font-size:28px;">Giỏi lắm!</h2>
        <p style="color:#666;font-size:16px;margin:10px 0;">Bé đã hoàn thành bài học này!</p>
        <p style="color:#ff9800;font-size:18px;font-weight:bold;">⭐⭐⭐ +3 sao</p>
        <button onclick="switchScreen('home-screen');renderLearningPath();" style="margin-top:20px;background:var(--primary-color);color:white;border:none;padding:14px 30px;font-size:18px;border-radius:18px;cursor:pointer;box-shadow:0 4px 0 #008ece;font-weight:bold;font-family:var(--font-child);">✅ Quay lại</button>
      </div>`;
  }
}

// Chuyển đổi tab Bottom Nav
function switchHomeTab(tabId) {
  document.querySelectorAll('.bottom-nav-btn').forEach(btn => {
    if (btn.getAttribute('data-home-tab') === tabId) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  document.querySelectorAll('.home-tab-pane').forEach(pane => {
    if (pane.id === tabId) {
      pane.classList.add('active');
    } else {
      pane.classList.remove('active');
    }
  });

  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }

  // Render progress panel khi mở tab Tiến trình
  if (tabId === 'home-progress-panel') {
    renderProgressPanel();
  }
}

// ===== TRANG TIẾN TRÌNH CHO PHỤ HUYNH =====
function renderProgressPanel() {
  const container = document.getElementById('progress-stats-container');
  if (!container || typeof ProgressTracker === 'undefined') return;

  const data = ProgressTracker.load();
  const weekly = ProgressTracker.getWeeklyStats();
  const calendar = ProgressTracker.getMonthlyCalendar();
  const completed = ProgressTracker.getCompletedCount();
  const total = ProgressTracker.getTotalLessons();
  const streak = ProgressTracker.getStreak();
  const charName = appState.characterName || 'Bé yêu';

  let html = '';

  // Thẻ tổng quan
  html += `
  <div style="background:white;border-radius:20px;padding:18px;margin-bottom:16px;box-shadow:0 4px 12px rgba(0,0,0,0.06);">
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:15px;">
      <img src="${appState.characterId === 'mascot' ? 'mascot.png' : 'icons/avatar_' + appState.characterId + '.png'}" style="width:50px;height:50px;border-radius:50%;object-fit:cover;" alt="">
      <div>
        <div style="font-weight:bold;font-size:18px;font-family:var(--font-child);color:#333;">${charName}</div>
        <div style="font-size:13px;color:#888;">Giai đoạn: ${data.currentStage >= 0 && typeof LEARNING_ROADMAP !== 'undefined' ? LEARNING_ROADMAP[data.currentStage].title : '🌱 Vỡ Lòng'}</div>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
      <div style="background:#fff3e0;padding:12px;border-radius:14px;text-align:center;">
        <div style="font-size:28px;font-weight:bold;color:#ff9800;">🔥 ${streak}</div>
        <div style="font-size:12px;color:#888;">Chuỗi ngày</div>
      </div>
      <div style="background:#e8f5e9;padding:12px;border-radius:14px;text-align:center;">
        <div style="font-size:28px;font-weight:bold;color:#4CAF50;">✅ ${completed}</div>
        <div style="font-size:12px;color:#888;">Bài hoàn thành</div>
      </div>
      <div style="background:#e3f2fd;padding:12px;border-radius:14px;text-align:center;">
        <div style="font-size:28px;font-weight:bold;color:#2196F3;">⭐ ${data.totalStars}</div>
        <div style="font-size:12px;color:#888;">Tổng sao</div>
      </div>
      <div style="background:#fce4ec;padding:12px;border-radius:14px;text-align:center;">
        <div style="font-size:28px;font-weight:bold;color:#e91e63;">${total > 0 ? Math.round((completed/total)*100) : 0}%</div>
        <div style="font-size:12px;color:#888;">Hoàn thành</div>
      </div>
    </div>
  </div>`;

  // Thanh tiến trình
  const pct = total > 0 ? Math.round((completed/total)*100) : 0;
  html += `
  <div style="background:white;border-radius:20px;padding:18px;margin-bottom:16px;box-shadow:0 4px 12px rgba(0,0,0,0.06);">
    <h3 style="font-family:var(--font-child);font-size:16px;color:#333;margin-bottom:10px;">📈 Lộ trình tổng thể</h3>
    <div style="background:#eee;border-radius:10px;height:20px;overflow:hidden;">
      <div style="background:linear-gradient(90deg,#4CAF50,#8BC34A);height:100%;width:${pct}%;border-radius:10px;transition:width 0.5s;"></div>
    </div>
    <div style="text-align:center;font-size:13px;color:#888;margin-top:6px;">${completed} / ${total} bài</div>
  </div>`;

  // Tuần này
  const dayNames = ['CN','T2','T3','T4','T5','T6','T7'];
  html += `
  <div style="background:white;border-radius:20px;padding:18px;margin-bottom:16px;box-shadow:0 4px 12px rgba(0,0,0,0.06);">
    <h3 style="font-family:var(--font-child);font-size:16px;color:#333;margin-bottom:12px;">📅 Tuần này</h3>
    <div style="display:flex;justify-content:space-between;text-align:center;">`;
  for (let i = 0; i < 7; i++) {
    const calDay = calendar.find(c => c.dayOfWeek === i && calendar.indexOf(c) >= calendar.length - 7);
    const active = calDay && calDay.active;
    html += `<div style="flex:1;">
      <div style="font-size:11px;color:#888;margin-bottom:4px;">${dayNames[i]}</div>
      <div style="width:32px;height:32px;border-radius:50%;background:${active ? '#4CAF50' : '#eee'};color:${active ? 'white' : '#ccc'};display:flex;align-items:center;justify-content:center;margin:0 auto;font-size:14px;font-weight:bold;">
        ${active ? '✓' : '·'}
      </div>
    </div>`;
  }
  html += `</div>
    <div style="margin-top:12px;font-size:13px;color:#666;text-align:center;">
      ${weekly.daysActive} ngày học • ${weekly.totalLessons} bài • Điểm TB: ${weekly.avgScore || '—'}%
    </div>
  </div>`;

  // Chi tiết từng giai đoạn
  if (typeof LEARNING_ROADMAP !== 'undefined') {
    LEARNING_ROADMAP.forEach(stage => {
      const sc = stage.lessons.filter(l => data.lessons[l.id] && data.lessons[l.id].completed).length;
      const st = stage.lessons.length;
      const sp = Math.round((sc/st)*100);
      html += `
      <div style="background:white;border-radius:20px;padding:16px;margin-bottom:12px;box-shadow:0 4px 12px rgba(0,0,0,0.06);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span style="font-family:var(--font-child);font-size:15px;color:#333;">${stage.title}</span>
          <span style="font-size:13px;color:${stage.color};font-weight:bold;">${sc}/${st}</span>
        </div>
        <div style="background:#eee;border-radius:8px;height:10px;overflow:hidden;">
          <div style="background:${stage.color};height:100%;width:${sp}%;border-radius:8px;"></div>
        </div>
      </div>`;
    });
  }

  container.innerHTML = html;
}

// Chuyển màn hình
function switchScreen(screenId) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });
  const targetScreen = document.getElementById(screenId);
  if (targetScreen) {
    targetScreen.classList.add('active');
  }
  // Dọn dẹp ghi âm khi chuyển màn hình
  stopRecording();
}

// Cập nhật sao hiển thị
function updateStarsDisplay() {
  document.getElementById('star-count').innerText = appState.stars;
  document.querySelectorAll('.game-star-count').forEach(el => {
    el.innerText = appState.stars;
  });
  localStorage.setItem('g4_stars', appState.stars.toString());
}

function addStars(count) {
  appState.stars += count;
  updateStarsDisplay();
}

// --- VẼ GIAO DIỆN ---

// Vẽ danh sách Units ở màn hình Home
function renderUnits() {
  const container = document.getElementById('units-list-container');
  container.innerHTML = '';

  const gradeData = ACADEMIC_DATA[appState.currentGrade];
  if (!gradeData) return;

  gradeData.units.forEach(unit => {
    const unitItem = document.createElement('div');
    unitItem.className = 'unit-item';
    unitItem.innerHTML = `
      <div class="unit-item-info">
        <span class="unit-item-number">Unit ${unit.id}</span>
        <h3 class="unit-item-title">${unit.title.split(': ')[1] || unit.title}</h3>
        <span class="unit-item-topic">📂 Chủ đề: ${unit.topic}</span>
      </div>
      <div class="unit-play-btn">▶️</div>
    `;
    unitItem.addEventListener('click', () => {
      openUnit(unit);
    });
    container.appendChild(unitItem);
  });
}

// Mở một bài học cụ thể
function openUnit(unit) {
  appState.currentUnit = unit;
  document.getElementById('unit-title-display').innerText = `Unit ${unit.id}: ${unit.title.split(': ')[1] || unit.title}`;
  document.getElementById('unit-topic-display').innerText = `Chủ đề: ${unit.topic}`;
  
  // Reset tab và mở Tab Từ vựng mặc định
  switchTab('tab-vocab');
  
  // Render dữ liệu từ vựng
  renderVocabTab(unit.vocabulary);
  
  // Render hội thoại hội thoại
  renderDialogueTab(unit.conversation);

  switchScreen('unit-screen');
}

// Chuyển đổi tab điều hướng
function switchTab(tabId) {
  appState.activeTab = tabId;
  document.querySelectorAll('.tab-btn').forEach(btn => {
    if (btn.getAttribute('data-tab') === tabId) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  document.querySelectorAll('.tab-pane').forEach(pane => {
    if (pane.id === tabId) {
      pane.classList.add('active');
    } else {
      pane.classList.remove('active');
    }
  });
  
  // Dừng âm thanh khi chuyển Tab
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

// Render nội dung từ vựng
function renderVocabTab(vocabList) {
  const container = document.getElementById('vocab-list-container');
  container.innerHTML = '';

  vocabList.forEach(item => {
    const card = document.createElement('div');
    card.className = 'vocab-card';
    card.innerHTML = `
      <div class="vocab-card-main">
        <span class="vocab-word">${item.word}</span>
        <div class="vocab-meta">
          <span class="vocab-type">${item.type}</span>
          <span class="vocab-ipa">${item.ipa}</span>
        </div>
        <span class="vocab-meaning">${item.translation}</span>
      </div>
      <span class="vocab-card-btn">🔊</span>
    `;
    card.addEventListener('click', (e) => {
      // Nếu click trực tiếp vào loa, chỉ phát âm
      if (e.target.className === 'vocab-card-btn') {
        speak(item.word);
      } else {
        openBottomSheet(item);
      }
    });
    container.appendChild(card);
  });
}

// Phân tích và render đoạn hội thoại với tính năng bấm từng từ để tra
function renderDialogueTab(conversation) {
  const container = document.getElementById('dialogue-list-container');
  container.innerHTML = '';

  if (!conversation || conversation.length === 0) {
    container.innerHTML = '<div class="info-banner">Bài học này chưa có hội thoại mẫu.</div>';
    return;
  }

  conversation.forEach(line => {
    const bubble = document.createElement('div');
    bubble.className = 'dialogue-bubble';
    
    // Tách dòng chữ thành các từ riêng lẻ để gắn tính năng click
    const parsedTextHTML = parseDialogueText(line.text);

    bubble.innerHTML = `
      <div class="dialogue-speaker">
        <span>👤 ${line.speaker}</span>
        <span class="bubble-audio-btn" style="cursor:pointer;" onclick="speak('${line.text.replace(/'/g, "\\'")}')">🔊 Nghe cả dòng</span>
      </div>
      <div class="dialogue-bubble-text">${parsedTextHTML}</div>
    `;
    
    container.appendChild(bubble);
  });
}

// Chuyển chuỗi văn bản thành danh sách từ có thể nhấn vào để tra cứu
function parseDialogueText(text) {
  const words = text.split(' ');
  return words.map(rawWord => {
    // Làm sạch từ (loại bỏ dấu phẩy, chấm, hỏi chấm, chấm than ở đuôi)
    const cleanWord = rawWord.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "");
    
    if (cleanWord.length > 0) {
      return `<span class="clickable-word" onclick="lookupAndShowWord('${cleanWord}')">${rawWord}</span>`;
    } else {
      return rawWord;
    }
  }).join(' ');
}

// --- LOGIC TRA CỨU TỪ VỰNG ---

// Tra từ và mở Bottom Sheet (dành cho khi bấm vào từ trong hội thoại hoặc ô tìm kiếm)
async function lookupAndShowWord(wordText) {
  const cleanWordText = wordText.trim().toLowerCase();
  if (!cleanWordText) return;
  
  // 1. Tìm trong từ vựng chính của Unit hiện tại trước (nếu có đang chọn bài học)
  let foundWord = null;
  if (appState.currentUnit) {
    foundWord = appState.currentUnit.vocabulary.find(v => v.word.toLowerCase() === cleanWordText);
  }
  
  // 2. Nếu không thấy, tìm kiếm trong Từ điển 500+ từ mở rộng của bé (DICTIONARY_DATA)
  if (!foundWord && typeof DICTIONARY_DATA !== 'undefined') {
    foundWord = DICTIONARY_DATA.find(v => v.word.toLowerCase() === cleanWordText);
  }
  
  // 3. Nếu vẫn không thấy, tìm kiếm trong toàn bộ từ vựng sách giáo khoa Lớp 4 (các bài khác)
  if (!foundWord) {
    const allUnits = ACADEMIC_DATA[appState.currentGrade].units;
    for (let u of allUnits) {
      foundWord = u.vocabulary.find(v => v.word.toLowerCase() === cleanWordText);
      if (foundWord) break;
    }
  }

  // 4. Nếu vẫn không thấy, thử tìm dạng gốc của từ (Lemmatization đơn giản cho trẻ em)
  if (!foundWord) {
    let baseForm = cleanWordText;
    if (cleanWordText.endsWith('s') && cleanWordText.length > 3) baseForm = cleanWordText.slice(0, -1);
    else if (cleanWordText.endsWith('es') && cleanWordText.length > 4) baseForm = cleanWordText.slice(0, -2);
    else if (cleanWordText.endsWith('ing') && cleanWordText.length > 5) baseForm = cleanWordText.slice(0, -3);
    else if (cleanWordText.endsWith('ed') && cleanWordText.length > 4) baseForm = cleanWordText.slice(0, -2);
    
    if (appState.currentUnit) {
      foundWord = appState.currentUnit.vocabulary.find(v => v.word.toLowerCase() === baseForm || v.word.toLowerCase().startsWith(baseForm));
    }
    if (!foundWord && typeof DICTIONARY_DATA !== 'undefined') {
      foundWord = DICTIONARY_DATA.find(v => v.word.toLowerCase() === baseForm || v.word.toLowerCase().startsWith(baseForm));
    }
    if (!foundWord) {
      const allUnits = ACADEMIC_DATA[appState.currentGrade].units;
      for (let u of allUnits) {
        foundWord = u.vocabulary.find(v => v.word.toLowerCase() === baseForm || v.word.toLowerCase().startsWith(baseForm));
        if (foundWord) break;
      }
    }
  }

  // 5. Nếu tìm thấy thì hiển thị trực tiếp
  if (foundWord) {
    openBottomSheet(foundWord);
    return;
  }

  // 6. Nếu không tìm thấy, và có mạng thì kết nối API từ điển trực tuyến Free Dictionary
  if (navigator.onLine) {
    // Hiển thị trạng thái chờ trong Bottom Sheet
    document.getElementById('sheet-word').innerText = wordText;
    document.getElementById('sheet-emoji').innerText = "🌐";
    document.getElementById('sheet-type').innerText = "Từ điển Online";
    document.getElementById('sheet-ipa').innerText = "/.../";
    document.getElementById('sheet-translation').innerText = "Đang tra cứu từ điển...";
    document.getElementById('sheet-usage').innerText = "Tìm kiếm từ vựng trên internet...";
    document.getElementById('sheet-examples-list').innerHTML = "<div class='example-item'><div class='example-en'>Searching...</div><div class='example-vi'>Ứng dụng đang lấy cách đọc và câu ví dụ của từ...</div></div>";
    
    // Mở Bottom Sheet để bé thấy tiến trình
    const sheet = document.getElementById('bottom-sheet');
    sheet.classList.add('open');
    resetAudioRecorder();

    try {
      const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${cleanWordText}`);
      if (response.ok) {
        const data = await response.json();
        const entry = data[0];
        const word = entry.word;
        const partOfSpeech = entry.meanings[0].partOfSpeech;
        const phonetic = entry.phonetic || (entry.phonetics && entry.phonetics[0] ? entry.phonetics[0].text : "") || "/-/";
        const definition = entry.meanings[0].definitions[0].definition;
        const example = entry.meanings[0].definitions[0].example || "No example sentence found.";
        
        // Tạo đối tượng từ vựng trực tuyến kết quả
        const onlineWord = {
          word: word,
          type: translatePartOfSpeech(partOfSpeech),
          ipa: phonetic,
          emoji: "🌐",
          translation: `Định nghĩa: ${definition}`,
          usage: `Từ loại: ${partOfSpeech}. Tra cứu trực tuyến.`,
          examples: [{ en: example, vi: "Ví dụ lấy từ câu điển trực tuyến tiếng Anh." }]
        };
        openBottomSheet(onlineWord);
      } else {
        throw new Error("Word not found online");
      }
    } catch (error) {
      console.warn("Lỗi tra cứu trực tuyến:", error);
      showFallbackSheet(wordText);
    }
  } else {
    showFallbackSheet(wordText);
  }
}

// Dịch từ loại sang Tiếng Việt
function translatePartOfSpeech(pos) {
  const map = {
    "noun": "Danh từ",
    "verb": "Động từ",
    "adjective": "Tính từ",
    "adverb": "Trạng từ",
    "pronoun": "Đại từ",
    "preposition": "Giới từ",
    "conjunction": "Liên từ",
    "interjection": "Thán từ"
  };
  return map[pos.toLowerCase()] || pos;
}

// Hiển thị từ dự phòng khi hoàn toàn offline hoặc không tìm thấy từ
function showFallbackSheet(wordText) {
  const fallbackWord = {
    word: wordText,
    type: "Từ tự do",
    ipa: "/-/",
    emoji: "📖",
    translation: "(Chưa có nghĩa tiếng Việt)",
    usage: "Từ này nằm ngoài cơ sở dữ liệu có sẵn. Bé hãy nghe đọc chuẩn nhé!",
    examples: [{ en: `How do you read this word: ${wordText}?`, vi: `Từ này phát âm như thế nào nhỉ: ${wordText}?` }]
  };
  openBottomSheet(fallbackWord);
}

// Mở Bottom Sheet chi tiết từ
function openBottomSheet(wordObj) {
  // Cập nhật thông tin lên giao diện Bottom Sheet
  document.getElementById('sheet-word').innerText = wordObj.word;
  document.getElementById('sheet-type').innerText = wordObj.type;
  document.getElementById('sheet-ipa').innerText = wordObj.ipa;
  document.getElementById('sheet-translation').innerText = wordObj.translation;
  document.getElementById('sheet-usage').innerText = wordObj.usage;
  
  // Hiển thị Emoji minh họa
  const emoji = wordObj.emoji || "📖";
  document.getElementById('sheet-emoji').innerText = emoji;
  
  // Hiển thị danh sách ví dụ
  const examplesContainer = document.getElementById('sheet-examples-list');
  examplesContainer.innerHTML = '';
  wordObj.examples.forEach(ex => {
    const item = document.createElement('div');
    item.className = 'example-item';
    item.innerHTML = `
      <div class="example-en">🗣️ ${ex.en}</div>
      <div class="example-vi">🇻🇳 ${ex.vi}</div>
    `;
    examplesContainer.appendChild(item);
  });

  // Reset tính năng ghi âm cho từ mới
  resetAudioRecorder();

  // Đổi nút phát âm
  const speakBtn = document.getElementById('sheet-speak-btn');
  const speakSlowBtn = document.getElementById('sheet-speak-slow-btn');
  
  // Gán sự kiện phát âm
  speakBtn.onclick = () => speak(wordObj.word, 1);
  speakSlowBtn.onclick = () => speak(wordObj.word, 0.65);

  // Hiển thị Bottom Sheet
  const sheet = document.getElementById('bottom-sheet');
  sheet.classList.add('open');

  // Phát âm từ ngay khi mở
  speak(wordObj.word, 1);
}

// Đóng Bottom Sheet
function closeBottomSheet() {
  const sheet = document.getElementById('bottom-sheet');
  sheet.classList.remove('open');
  // Dừng phát âm
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  stopRecording();
}

// --- TÍNH NĂNG GHI ÂM & PHÁT LẠI GIỌNG BÉ ---

function resetAudioRecorder() {
  // Disable nút nghe giọng và reset text
  const playBtn = document.getElementById('play-record-btn');
  playBtn.disabled = true;
  
  const recBtn = document.getElementById('record-btn');
  recBtn.classList.remove('recording');
  document.getElementById('record-btn-text').innerText = "Bấm để ghi âm";
  document.getElementById('recorder-status').innerText = "Bấm nút Mic màu đỏ, đọc to từ vựng để thu âm nhé!";
  
  if (appState.recordedAudioUrl) {
    URL.revokeObjectURL(appState.recordedAudioUrl);
    appState.recordedAudioUrl = null;
  }
  appState.audioChunks = [];
}

async function startRecording() {
  appState.audioChunks = [];
  
  if (appState.recordedAudioUrl) {
    URL.revokeObjectURL(appState.recordedAudioUrl);
    appState.recordedAudioUrl = null;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    appState.mediaRecorder = new MediaRecorder(stream);
    
    appState.mediaRecorder.ondataavailable = event => {
      appState.audioChunks.push(event.data);
    };

    appState.mediaRecorder.onstop = () => {
      const audioBlob = new Blob(appState.audioChunks, { type: 'audio/wav' });
      appState.recordedAudioUrl = URL.createObjectURL(audioBlob);
      
      // Kích hoạt nút nghe lại
      const playBtn = document.getElementById('play-record-btn');
      playBtn.disabled = false;
      
      document.getElementById('recorder-status').innerText = "Thu âm thành công! Bé hãy bấm nút 'Nghe giọng con' để nghe lại nhé! 🎉";
    };

    appState.mediaRecorder.start();
    
    const recBtn = document.getElementById('record-btn');
    recBtn.classList.add('recording');
    document.getElementById('record-btn-text').innerText = "Đang thu âm...";
    document.getElementById('recorder-status').innerText = "🔴 Đang ghi âm giọng đọc của bé... Nói xong bấm lại nút này để dừng.";
  } catch (err) {
    console.error("Lỗi truy cập Microphone:", err);
    document.getElementById('recorder-status').innerText = "Không thể kết nối mic. Bé hãy kiểm tra quyền truy cập microphone của trình duyệt nhé!";
  }
}

function stopRecording() {
  if (appState.mediaRecorder && appState.mediaRecorder.state === "recording") {
    appState.mediaRecorder.stop();
    // Tắt các luồng thu âm của mic để tiết kiệm pin
    appState.mediaRecorder.stream.getTracks().forEach(track => track.stop());
    
    const recBtn = document.getElementById('record-btn');
    recBtn.classList.remove('recording');
    document.getElementById('record-btn-text').innerText = "Bấm để ghi âm";
  }
}

function playRecording() {
  if (appState.recordedAudioUrl) {
    const audio = new Audio(appState.recordedAudioUrl);
    audio.play();
  }
}

// --- HỆ THỐNG TRÒ CHƠI ÔN TẬP (GAMES) ---

// Khởi tạo và mở giao diện Game Overlay
function openGameOverlay(gameType) {
  appState.game.type = gameType;
  appState.game.score = 0;
  appState.game.currentIndex = 0;
  appState.game.isAnswered = false;
  
  // Trộn danh sách từ vựng của bài để chơi game
  appState.game.wordsList = [...appState.currentUnit.vocabulary].sort(() => 0.5 - Math.random());
  
  // Giới hạn tối đa 5 câu hỏi mỗi lượt chơi
  if (appState.game.wordsList.length > 5) {
    appState.game.wordsList = appState.game.wordsList.slice(0, 5);
  }

  document.getElementById('game-score-count').innerText = appState.game.score;
  updateGameProgressBar();
  
  // Hiển thị Overlay
  const overlay = document.getElementById('mini-game-overlay');
  overlay.classList.add('open');

  loadGameQuestion();
}

function updateGameProgressBar() {
  const total = appState.game.wordsList.length;
  const current = appState.game.currentIndex;
  const pct = total > 0 ? (current / total) * 100 : 0;
  document.getElementById('game-progress-fill').style.width = `${pct}%`;
}

// Tải câu hỏi game hiện tại
function loadGameQuestion() {
  if (appState.game.currentIndex >= appState.game.wordsList.length) {
    showGameCongratsScreen();
    return;
  }

  appState.game.isAnswered = false;
  appState.game.currentWord = appState.game.wordsList[appState.game.currentIndex];
  
  const body = document.getElementById('game-body-content');
  const footer = document.getElementById('game-footer-actions');
  body.innerHTML = '';
  footer.innerHTML = '';

  updateGameProgressBar();

  if (appState.game.type === 'flashcard') {
    loadFlashcardGame(body, footer);
  } else if (appState.game.type === 'spelling') {
    loadSpellingGame(body, footer);
  } else if (appState.game.type === 'quiz') {
    loadQuizGame(body, footer);
  }
}

// 1. GAME FLASHCARD TƯƠNG TÁC
function loadFlashcardGame(body, footer) {
  const word = appState.game.currentWord;
  
  const area = document.createElement('div');
  area.className = 'flashcard-area';
  area.innerHTML = `
    <div class="flashcard-box" id="flashcard-box">
      <div class="flashcard-inner">
        <!-- Mặt trước: Tiếng Anh -->
        <div class="flashcard-front">
          <div class="fc-speaker-icon" onclick="event.stopPropagation(); speak('${word.word}')">🔊</div>
          <div class="fc-word">${word.word}</div>
          <div class="fc-ipa">${word.ipa}</div>
          <div class="fc-hint">Chạm để xem nghĩa 🔄</div>
        </div>
        <!-- Mặt sau: Tiếng Việt -->
        <div class="flashcard-back">
          <div class="fc-translation">${word.translation}</div>
          <div class="fc-example">
            <b>Ví dụ:</b><br>
            ${word.examples[0].en}<br>
            <span style="color:var(--text-muted);font-size:12px;">(${word.examples[0].vi})</span>
          </div>
          <div class="fc-hint" style="color:var(--success-color)">Chạm để quay lại 🔄</div>
        </div>
      </div>
    </div>
  `;
  
  body.appendChild(area);

  // Sự kiện lật thẻ
  const box = document.getElementById('flashcard-box');
  box.addEventListener('click', () => {
    box.classList.toggle('flipped');
  });

  // Tự động phát âm khi mở card
  speak(word.word);

  // Footer: Nút tiếp theo
  footer.innerHTML = `
    <button class="game-action-btn" id="next-fc-btn">Tiếp theo (+1 ⭐) ➡️</button>
  `;
  
  document.getElementById('next-fc-btn').onclick = () => {
    addStars(1);
    appState.game.currentIndex++;
    loadGameQuestion();
  };
}

// 2. GAME LUYỆN VIẾT (SPELLING)
function loadSpellingGame(body, footer) {
  const word = appState.game.currentWord.word.toLowerCase();
  const translation = appState.game.currentWord.translation;
  
  appState.game.spellingInput = [];

  const box = document.createElement('div');
  box.className = 'spelling-box';
  box.innerHTML = `
    <div class="spelling-translation">"${translation}" tiếng Anh viết là gì nhỉ?</div>
    <button class="spelling-audio-btn" id="spelling-play-audio">🔊 Nghe</button>
    <div class="spelling-input-container" id="spelling-slots">
      <!-- Các ô chữ cái cần điền -->
    </div>
    <div class="letter-pool" id="spelling-pool">
      <!-- Các mảnh chữ cái để bấm chọn -->
    </div>
  `;
  body.appendChild(box);

  // Tạo ô điền
  const slotsContainer = document.getElementById('spelling-slots');
  const cleanWordLetters = word.replace(/\s+/g, '').split(''); // Loại bỏ khoảng trắng khi sắp xếp chữ cái
  
  cleanWordLetters.forEach(() => {
    const slot = document.createElement('div');
    slot.className = 'letter-slot';
    slotsContainer.appendChild(slot);
  });

  // Trộn các chữ cái để làm mảnh bấm
  const shuffledLetters = [...cleanWordLetters].sort(() => 0.5 - Math.random());
  const poolContainer = document.getElementById('spelling-pool');

  shuffledLetters.forEach((letter, index) => {
    const tile = document.createElement('button');
    tile.className = 'letter-tile';
    tile.innerText = letter;
    tile.setAttribute('data-index', index);
    
    tile.onclick = () => {
      if (tile.classList.contains('used')) return;
      
      // Thêm chữ cái vào hàng điền
      appState.game.spellingInput.push({ letter, tileIndex: index });
      tile.classList.add('used');
      updateSpellingSlots();
    };
    
    poolContainer.appendChild(tile);
  });

  // Cập nhật hiển thị ô chữ điền
  function updateSpellingSlots() {
    const slots = slotsContainer.querySelectorAll('.letter-slot');
    slots.forEach((slot, idx) => {
      if (idx < appState.game.spellingInput.length) {
        slot.innerText = appState.game.spellingInput[idx].letter;
        slot.classList.add('filled');
      } else {
        slot.innerText = '';
        slot.classList.remove('filled');
      }
    });
  }

  // Bấm vào ô điền để hoàn tác chữ cái vừa điền
  slotsContainer.onclick = () => {
    if (appState.game.spellingInput.length === 0) return;
    const removed = appState.game.spellingInput.pop();
    
    // Tìm tile tương ứng để bật lại
    const tile = poolContainer.querySelector(`.letter-tile[data-index="${removed.tileIndex}"]`);
    if (tile) tile.classList.remove('used');
    
    updateSpellingSlots();
  };

  // Nút nghe âm thanh
  document.getElementById('spelling-play-audio').onclick = () => speak(appState.game.currentWord.word);
  speak(appState.game.currentWord.word);

  // Footer: Nút kiểm tra kết quả
  footer.innerHTML = `
    <button class="game-action-btn" id="spelling-check-btn" disabled>Kiểm tra kết quả 🔍</button>
  `;
  
  const checkBtn = document.getElementById('spelling-check-btn');

  // Lắng nghe thay đổi của input để kích hoạt nút Kiểm tra
  const checkInterval = setInterval(() => {
    if (!document.getElementById('spelling-check-btn')) {
      clearInterval(checkInterval);
      return;
    }
    if (appState.game.spellingInput.length === cleanWordLetters.length) {
      checkBtn.removeAttribute('disabled');
    } else {
      checkBtn.setAttribute('disabled', 'true');
    }
  }, 150);

  checkBtn.onclick = () => {
    if (appState.game.isAnswered) return;
    appState.game.isAnswered = true;
    clearInterval(checkInterval);

    const userAns = appState.game.spellingInput.map(item => item.letter).join('');
    const correctAns = cleanWordLetters.join('');

    if (userAns === correctAns) {
      Sound.playSuccess();
      checkBtn.innerText = "Đúng rồi! Cực giỏi! 🎉 (+5 ⭐)";
      checkBtn.className = "game-action-btn correct";
      addStars(5);
      appState.game.score += 5;
    } else {
      Sound.playError();
      checkBtn.innerText = `Chưa đúng rồi! Từ đúng là: ${appState.game.currentWord.word.toUpperCase()} 😢`;
      checkBtn.className = "game-action-btn incorrect";
    }

    // Đợi 2.5 giây rồi tự chuyển sang câu tiếp theo
    setTimeout(() => {
      appState.game.currentIndex++;
      loadGameQuestion();
    }, 2800);
  };
}

// 3. GAME TRẮC NGHIỆM (QUIZ)
function loadQuizGame(body, footer) {
  const currentWord = appState.game.currentWord;
  
  // Tạo câu hỏi: Chọn nghĩa tiếng Việt của từ
  const box = document.createElement('div');
  box.className = 'quiz-box';
  box.innerHTML = `
    <div class="quiz-question">Từ này có nghĩa là gì bé nhỉ?</div>
    <div class="quiz-word-box" id="quiz-word-speak">🔊 ${currentWord.word}</div>
    <div class="quiz-options-list" id="quiz-options">
      <!-- 4 Đáp án -->
    </div>
  `;
  body.appendChild(box);

  // Phát âm khi bắt đầu
  document.getElementById('quiz-word-speak').onclick = () => speak(currentWord.word);
  speak(currentWord.word);

  // Tạo 4 đáp án (1 đúng, 3 nhiễu từ các bài học khác)
  const options = [currentWord.translation];
  
  // Lấy danh sách toàn bộ từ vựng để tạo đáp án nhiễu
  let allWords = [];
  ACADEMIC_DATA[appState.currentGrade].units.forEach(u => {
    u.vocabulary.forEach(v => {
      if (v.translation !== currentWord.translation) {
        allWords.push(v.translation);
      }
    });
  });

  // Trộn và lấy 3 đáp án nhiễu ngẫu nhiên
  allWords = [...new Set(allWords)].sort(() => 0.5 - Math.random());
  for (let i = 0; i < Math.min(3, allWords.length); i++) {
    options.push(allWords[i]);
  }

  // Trộn lại lần nữa để đáp án đúng không luôn đứng đầu
  options.sort(() => 0.5 - Math.random());

  const optionsContainer = document.getElementById('quiz-options');
  const letters = ['A', 'B', 'C', 'D'];

  options.forEach((optText, index) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.innerHTML = `
      <span class="option-letter">${letters[index]}</span>
      <span class="option-text">${optText}</span>
    `;
    
    btn.onclick = () => {
      if (appState.game.isAnswered) return;
      selectQuizOption(btn, optText === currentWord.translation);
    };
    
    optionsContainer.appendChild(btn);
  });

  // Xử lý chọn đáp án
  function selectQuizOption(selectedBtn, isCorrect) {
    appState.game.isAnswered = true;
    
    // Đánh dấu tất cả đáp án
    const allButtons = optionsContainer.querySelectorAll('.quiz-option');
    allButtons.forEach(btn => {
      const text = btn.querySelector('.option-text').innerText;
      if (text === currentWord.translation) {
        btn.classList.add('correct'); // Hiện màu xanh cho đáp án đúng
      }
    });

    if (isCorrect) {
      Sound.playSuccess();
      selectedBtn.classList.add('correct');
      addStars(2);
      appState.game.score += 2;
    } else {
      Sound.playError();
      selectedBtn.classList.add('incorrect'); // Hiện đỏ đáp án bé chọn sai
    }

    // Tự động chuyển câu sau 2 giây
    setTimeout(() => {
      appState.game.currentIndex++;
      loadGameQuestion();
    }, 2000);
  }
}

// Hiển thị màn hình Chúc mừng khi hoàn thành vòng chơi
function showGameCongratsScreen() {
  updateGameProgressBar();
  const body = document.getElementById('game-body-content');
  const footer = document.getElementById('game-footer-actions');
  body.innerHTML = '';
  footer.innerHTML = '';

  Sound.playCongrats();

  const box = document.createElement('div');
  box.className = 'congrats-box';
  box.innerHTML = `
    <div class="congrats-trophy">🏆</div>
    <h2>Xuất sắc quá bé ơi!</h2>
    <p>Bé đã hoàn thành lượt ôn tập từ vựng của bài học.</p>
    <div class="congrats-stars">⭐ Nhận được +${appState.game.score} Sao</div>
    <p style="font-size:12px;color:var(--text-muted);">Tổng số sao tích lũy của bé: ${appState.stars}</p>
  `;
  body.appendChild(box);

  footer.innerHTML = `
    <button class="game-action-btn" id="finish-game-btn" style="background-color: var(--success-color); box-shadow: 0 4px 12px rgba(46, 213, 115, 0.3);">Quay lại bài học</button>
  `;

  document.getElementById('finish-game-btn').onclick = () => {
    const overlay = document.getElementById('mini-game-overlay');
    overlay.classList.remove('open');
    updateStarsDisplay();
  };
}

// --- TÍNH NĂNG TÌM KIẾM TỪ ĐIỂN TÁI SỬ DỤNG ---
function setupSearch(inputId, clearId, suggestionsId) {
  const searchInput = document.getElementById(inputId);
  const searchClear = document.getElementById(clearId);
  const suggestionsBox = document.getElementById(suggestionsId);
  if (!searchInput || !searchClear || !suggestionsBox) return;

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
      suggestionsBox.style.display = 'none';
      searchClear.style.display = 'none';
      return;
    }

    searchClear.style.display = 'block';

    // Gom tất cả từ vựng sách giáo khoa và từ vựng từ điển để tìm kiếm
    let allSearchWords = [];
    const seen = new Set();

    // 1. Thêm từ vựng lớp 4 sách giáo khoa
    if (typeof ACADEMIC_DATA !== 'undefined' && ACADEMIC_DATA[appState.currentGrade]) {
      ACADEMIC_DATA[appState.currentGrade].units.forEach(u => {
        u.vocabulary.forEach(v => {
          const norm = v.word.toLowerCase();
          if (!seen.has(norm)) {
            seen.add(norm);
            allSearchWords.push({
              word: v.word,
              ipa: v.ipa,
              translation: v.translation,
              emoji: v.emoji || "📖"
            });
          }
        });
      });
    }

    // 2. Thêm từ vựng từ điển mở rộng 500+ từ
    if (typeof DICTIONARY_DATA !== 'undefined') {
      DICTIONARY_DATA.forEach(v => {
        const norm = v.word.toLowerCase();
        if (!seen.has(norm)) {
          seen.add(norm);
          allSearchWords.push({
            word: v.word,
            ipa: v.ipa,
            translation: v.translation,
            emoji: v.emoji || "📖"
          });
        }
      });
    }

    // Lọc các từ khớp
    const matches = allSearchWords.filter(item => item.word.toLowerCase().includes(query));

    // Sắp xếp: Từ bắt đầu bằng query trước
    matches.sort((a, b) => {
      const aStart = a.word.toLowerCase().startsWith(query);
      const bStart = b.word.toLowerCase().startsWith(query);
      if (aStart && !bStart) return -1;
      if (!aStart && bStart) return 1;
      return a.word.localeCompare(b.word);
    });

    const topMatches = matches.slice(0, 6);

    if (topMatches.length > 0) {
      suggestionsBox.innerHTML = '';
      topMatches.forEach(item => {
        const div = document.createElement('div');
        div.className = 'suggestion-item';
        div.innerHTML = `
          <div class="sugg-word-group">
            <span class="sugg-emoji">${item.emoji}</span>
            <span class="sugg-word">${item.word}</span>
            <span class="sugg-ipa">${item.ipa}</span>
          </div>
          <span class="sugg-meaning">${item.translation}</span>
        `;
        div.addEventListener('click', () => {
          lookupAndShowWord(item.word);
          searchInput.value = '';
          suggestionsBox.style.display = 'none';
          searchClear.style.display = 'none';
          // Đóng overlay tìm kiếm toàn cục nếu có
          const globalOverlay = document.getElementById('global-search-overlay');
          if (globalOverlay) {
            globalOverlay.classList.remove('open');
          }
        });
        suggestionsBox.appendChild(div);
      });
      suggestionsBox.style.display = 'block';
    } else {
      suggestionsBox.innerHTML = '';
      const div = document.createElement('div');
      div.className = 'suggestion-item';
      div.style.color = 'var(--primary-color)';
      div.style.fontWeight = '600';
      div.innerHTML = `
        <div class="sugg-word-group">
          <span class="sugg-emoji">🌐</span>
          <span class="sugg-word">Tra từ '${searchInput.value}' online...</span>
        </div>
      `;
      div.onclick = () => {
        lookupAndShowWord(searchInput.value);
        searchInput.value = '';
        suggestionsBox.style.display = 'none';
        searchClear.style.display = 'none';
        const globalOverlay = document.getElementById('global-search-overlay');
        if (globalOverlay) {
          globalOverlay.classList.remove('open');
        }
      };
      suggestionsBox.appendChild(div);
      suggestionsBox.style.display = 'block';
    }
  });

  // Sự kiện khi nhấn Enter trong ô tìm kiếm
  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const val = searchInput.value.trim();
      if (val) {
        lookupAndShowWord(val);
        searchInput.value = '';
        suggestionsBox.style.display = 'none';
        searchClear.style.display = 'none';
        const globalOverlay = document.getElementById('global-search-overlay');
        if (globalOverlay) {
          globalOverlay.classList.remove('open');
        }
      }
    }
  });

  searchClear.onclick = () => {
    searchInput.value = '';
    suggestionsBox.style.display = 'none';
    searchClear.style.display = 'none';
    searchInput.focus();
  };

  document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
      suggestionsBox.style.display = 'none';
    }
  });
}

// --- KHỞI TẠO SỰ KIỆN GIAO DIỆN ---
function initEvents() {
  // Nút quay lại từ màn hình bài học
  document.getElementById('unit-back-btn').onclick = () => {
    switchScreen('home-screen');
  };

  // Nút quay lại từ màn hình bài học cơ bản
  document.getElementById('basics-back-btn').onclick = () => {
    switchScreen('home-screen');
  };

  // Nút quay lại/thoát game
  document.getElementById('close-game-btn').onclick = () => {
    document.getElementById('mini-game-overlay').classList.remove('open');
    updateStarsDisplay();
  };

  // Điều hướng tabs chi tiết bài học
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.onclick = () => {
      const tabId = btn.getAttribute('data-tab');
      switchTab(tabId);
    };
  });

  // Sự kiện nút đóng Bottom Sheet
  document.getElementById('close-sheet-btn').onclick = closeBottomSheet;
  document.getElementById('sheet-backdrop').onclick = closeBottomSheet;

  // Bắt đầu game Flashcard
  document.getElementById('btn-start-flashcard').onclick = () => {
    openGameOverlay('flashcard');
  };

  // Bắt đầu game Luyện viết
  document.getElementById('btn-start-spelling').onclick = () => {
    openGameOverlay('spelling');
  };

  // Bắt đầu game Trắc nghiệm
  document.getElementById('btn-start-quiz').onclick = () => {
    openGameOverlay('quiz');
  };

  // Logic Ghi âm thu giọng đọc
  const recBtn = document.getElementById('record-btn');
  recBtn.onclick = () => {
    if (recBtn.classList.contains('recording')) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  // Logic phát âm giọng bé
  document.getElementById('play-record-btn').onclick = playRecording;

  // Điều hướng tabs trang chủ
  document.querySelectorAll('.home-tab-btn').forEach(btn => {
    btn.onclick = () => {
      const tabId = btn.getAttribute('data-home-tab');
      switchHomeTab(tabId);
    };
  });

  // Trình kích hoạt tìm kiếm toàn cục (Global FAB) — đã thay bằng tab Tiến trình
  const searchTrigger = document.getElementById('global-search-trigger');
  if (searchTrigger) {
    searchTrigger.onclick = () => {
      const overlay = document.getElementById('global-search-overlay');
      if (overlay) {
        overlay.classList.add('open');
        setTimeout(() => {
          const inp = document.getElementById('global-search-input');
          if (inp) inp.focus();
        }, 100);
      }
    };
  }

  // Nút đóng overlay tìm kiếm toàn cục
  document.getElementById('close-global-search-btn').onclick = () => {
    const overlay = document.getElementById('global-search-overlay');
    if (overlay) {
      overlay.classList.remove('open');
      const inp = document.getElementById('global-search-input');
      const suggestions = document.getElementById('global-search-suggestions');
      const clearBtn = document.getElementById('global-search-clear');
      if (inp) inp.value = '';
      if (suggestions) suggestions.style.display = 'none';
      if (clearBtn) clearBtn.style.display = 'none';
    }
  };

  // Thiết lập tính năng tìm kiếm cho cả 2 ô tìm kiếm (Tab Từ điển & Overlay Toàn cục)
  setupSearch('dict-tab-search-input', 'dict-tab-search-clear', 'dict-tab-search-suggestions');
  setupSearch('global-search-input', 'global-search-clear', 'global-search-suggestions');
}


// ==================== MINI GAME LOGIC ====================
// Logic mini game đã được chuyển sang file mini_game_new.js
// để dễ bảo trì và thiết kế lại cho trẻ mất gốc tiếng Anh
