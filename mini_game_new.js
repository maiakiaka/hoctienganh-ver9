// ==================== MINI GAME LOGIC (REDESIGNED) ====================
// Thiết kế lại cho trẻ mất gốc: từ đơn giản, có emoji trực quan
let currentGameLevel = 1;
let currentQuestion = null;
let questionsPlayed = 0;
const MAX_QUESTIONS = 5; // Giảm từ 10 xuống 5 để phù hợp trẻ nhỏ

function loadGameScore() {
  if (!appState.characterId) return;
  const key = 'score_' + appState.characterId;
  const saved = localStorage.getItem(key) || '0';
  
  const scoreEl = document.getElementById('mini-game-current-score');
  if (scoreEl) scoreEl.innerText = saved;
  
  // Sync game panel with selected character
  const panelScore = document.getElementById('game-panel-score');
  if (panelScore) panelScore.innerText = saved;
  
  const panelName = document.getElementById('game-panel-name');
  if (panelName) panelName.innerText = appState.characterName || 'Bé Yêu';
  
  const panelAvatar = document.getElementById('game-panel-avatar');
  if (panelAvatar) {
    panelAvatar.src = appState.characterId === 'mascot' ? 'mascot.png' : 'icons/avatar_' + appState.characterId + '.png';
  }
}

function addScore(points) {
  if (!appState.characterId) return;
  const key = 'score_' + appState.characterId;
  let current = parseInt(localStorage.getItem(key) || '0', 10);
  current += points;
  localStorage.setItem(key, current);
  const scoreEl = document.getElementById('mini-game-current-score');
  if (scoreEl) scoreEl.innerText = current;
  const panelScore = document.getElementById('game-panel-score');
  if (panelScore) panelScore.innerText = current;
}

// Lấy pool từ vựng theo level (kế thừa từ level thấp)
function getGamePool(level) {
  if (typeof MINI_GAME_POOLS === 'undefined') return [];
  if (level === 1) return [...MINI_GAME_POOLS.level_1];
  if (level === 2) return [...MINI_GAME_POOLS.level_1, ...MINI_GAME_POOLS.level_2];
  return [...MINI_GAME_POOLS.level_1, ...MINI_GAME_POOLS.level_2, ...MINI_GAME_POOLS.level_3];
}

// Tra cứu phiên âm IPA từ DICTIONARY_DATA
function getIPA(word) {
  if (typeof DICTIONARY_DATA === 'undefined') return '';
  const found = DICTIONARY_DATA.find(d => d.word.toLowerCase() === word.toLowerCase());
  return found ? found.ipa : '';
}

function startMiniGame(level) {
  if (!appState.characterId) {
    alert('Vui lòng quay lại Trạm Lựa Chọn để chọn nhân vật trước nhé!');
    return;
  }
  currentGameLevel = level;
  questionsPlayed = 0;
  const levels = {
    1: '🌱 Nhìn hình đoán từ',
    2: '🌟 Nghe và chọn hình',
    3: '🔥 Đọc từ chọn nghĩa'
  };
  document.getElementById('mini-game-title').innerText = levels[level] || 'Mini Game';
  const overlay = document.getElementById('mini-game-overlay');
  overlay.style.display = 'flex';
  overlay.classList.add('active');
  overlay.style.opacity = 1;
  overlay.style.pointerEvents = 'auto';
  loadGameScore();
  nextQuestion();
}

function closeMiniGame() {
  const overlay = document.getElementById('mini-game-overlay');
  overlay.classList.remove('active');
  overlay.style.opacity = 0;
  overlay.style.pointerEvents = 'none';
}

function nextQuestion() {
  const container = document.getElementById('mini-game-content');
  container.innerHTML = '';

  if (questionsPlayed >= MAX_QUESTIONS) {
    showMiniGameComplete(container);
    return;
  }
  questionsPlayed++;

  const pool = getGamePool(currentGameLevel);
  if (pool.length < 4) {
    container.innerHTML = '<p>Cần thêm dữ liệu từ vựng để chơi!</p>';
    return;
  }

  const shuffled = [...pool].sort(() => 0.5 - Math.random());
  const optionsCount = currentGameLevel === 1 ? 2 : (currentGameLevel === 2 ? 3 : 4);
  const options = shuffled.slice(0, optionsCount);
  const answerIndex = Math.floor(Math.random() * options.length);
  currentQuestion = options[answerIndex];

  // Counter
  const counter = document.createElement('div');
  counter.style.cssText = 'text-align:right;color:#888;font-size:16px;margin-bottom:10px;width:100%;';
  counter.innerText = `Câu ${questionsPlayed} / ${MAX_QUESTIONS}`;
  container.appendChild(counter);

  if (currentGameLevel === 1) renderLevel1(container, options);
  else if (currentGameLevel === 2) renderLevel2(container, options);
  else renderLevel3(container, options);
}

// ===== LEVEL 1: Nhìn emoji + nghĩa TV → chọn 1/2 từ tiếng Anh =====
function renderLevel1(container, options) {
  const title = document.createElement('h3');
  title.style.cssText = 'font-family:var(--font-child);font-size:22px;color:#333;margin-bottom:10px;text-align:center;';
  title.textContent = 'Từ này tiếng Anh là gì?';

  const emojiBox = document.createElement('div');
  emojiBox.style.cssText = 'font-size:90px;text-align:center;margin:10px 0;animation:bounce 2s infinite ease-in-out;';
  emojiBox.textContent = currentQuestion.emoji;

  const meaningBox = document.createElement('div');
  meaningBox.style.cssText = 'font-size:24px;font-weight:bold;color:var(--secondary-color);text-align:center;margin-bottom:25px;font-family:var(--font-child);';
  meaningBox.textContent = currentQuestion.translation;

  const optionsDiv = document.createElement('div');
  optionsDiv.style.cssText = 'display:flex;gap:16px;justify-content:center;width:100%;';

  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'game-opt-btn';
    btn.style.cssText = 'background:white;border:3px solid #eee;border-radius:20px;padding:20px 16px;font-size:28px;cursor:pointer;flex:1;min-width:120px;box-shadow:0 5px 0 #e0e0e0;transition:all 0.15s;font-weight:bold;color:var(--primary-color);font-family:var(--font-child);text-transform:capitalize;';
    btn.textContent = opt.word;
    btn.onmousedown = () => { btn.style.transform='translateY(4px)'; btn.style.boxShadow='0 1px 0 #e0e0e0'; };
    btn.onmouseup = () => { btn.style.transform='translateY(0)'; btn.style.boxShadow='0 5px 0 #e0e0e0'; };
    btn.onclick = () => checkMiniGameAnswer(opt.word === currentQuestion.word, btn);
    optionsDiv.appendChild(btn);
  });

  container.appendChild(title);
  container.appendChild(emojiBox);
  container.appendChild(meaningBox);
  container.appendChild(optionsDiv);
}

// ===== LEVEL 2: Nghe phát âm → chọn 1/3 thẻ emoji + nghĩa TV =====
function renderLevel2(container, options) {
  setTimeout(() => { if(typeof speak==='function') speak(currentQuestion.word, 0.9); }, 500);

  const title = document.createElement('h3');
  title.style.cssText = 'font-family:var(--font-child);font-size:22px;color:#333;margin-bottom:15px;text-align:center;';
  title.textContent = 'Nghe và chọn hình đúng:';

  const playBtn = document.createElement('button');
  playBtn.style.cssText = 'background:var(--primary-color);color:white;border:none;border-radius:50%;width:80px;height:80px;font-size:36px;margin-bottom:25px;box-shadow:0 6px 0 #008ece;cursor:pointer;transition:transform 0.1s;display:flex;align-items:center;justify-content:center;';
  playBtn.innerHTML = '🔊';
  playBtn.onmousedown = () => playBtn.style.transform='translateY(4px)';
  playBtn.onmouseup = () => playBtn.style.transform='translateY(0)';
  playBtn.onclick = () => { if(typeof speak==='function') speak(currentQuestion.word, 0.9); };

  const optionsDiv = document.createElement('div');
  optionsDiv.style.cssText = 'display:flex;flex-direction:column;gap:12px;width:100%;max-width:300px;';

  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'game-opt-btn';
    btn.style.cssText = 'background:white;border:3px solid #eee;border-radius:18px;padding:14px 18px;cursor:pointer;box-shadow:0 4px 0 #e0e0e0;transition:all 0.15s;display:flex;align-items:center;gap:14px;';
    btn.innerHTML = `<span style="font-size:40px;">${opt.emoji}</span><span style="font-size:20px;font-weight:bold;color:#333;font-family:var(--font-child);">${opt.translation}</span>`;
    btn.onmousedown = () => { btn.style.transform='translateY(3px)'; btn.style.boxShadow='0 1px 0 #e0e0e0'; };
    btn.onmouseup = () => { btn.style.transform='translateY(0)'; btn.style.boxShadow='0 4px 0 #e0e0e0'; };
    btn.onclick = () => checkMiniGameAnswer(opt.word === currentQuestion.word, btn);
    optionsDiv.appendChild(btn);
  });

  container.appendChild(title);
  container.appendChild(playBtn);
  container.appendChild(optionsDiv);
}

// ===== LEVEL 3: Đọc từ EN + phát âm → chọn 1/4 nghĩa TV có emoji =====
function renderLevel3(container, options) {
  setTimeout(() => { if(typeof speak==='function') speak(currentQuestion.word, 0.9); }, 500);

  const title = document.createElement('h3');
  title.style.cssText = 'font-family:var(--font-child);font-size:20px;color:#333;margin-bottom:8px;text-align:center;';
  title.textContent = 'Từ này nghĩa là gì?';

  const wordBox = document.createElement('div');
  wordBox.style.cssText = 'font-size:36px;font-weight:bold;color:var(--primary-color);text-align:center;margin-bottom:5px;font-family:var(--font-child);text-transform:capitalize;cursor:pointer;';
  wordBox.textContent = currentQuestion.word;
  wordBox.onclick = () => { if(typeof speak==='function') speak(currentQuestion.word, 0.9); };

  const speakerHint = document.createElement('div');
  speakerHint.style.cssText = 'text-align:center;font-size:14px;color:var(--text-muted);margin-bottom:20px;';
  speakerHint.textContent = '🔊 Bấm vào từ để nghe đọc';

  const optionsDiv = document.createElement('div');
  optionsDiv.style.cssText = 'display:flex;flex-direction:column;gap:10px;width:100%;max-width:300px;';

  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'game-opt-btn';
    btn.style.cssText = 'background:white;border:2px solid #ddd;border-radius:15px;padding:12px 16px;font-size:17px;font-weight:bold;cursor:pointer;box-shadow:0 4px 0 #ccc;color:#444;transition:transform 0.1s;display:flex;align-items:center;gap:10px;';
    btn.innerHTML = `<span style="font-size:28px;">${opt.emoji}</span><span>${opt.translation}</span>`;
    btn.onmousedown = () => btn.style.transform='translateY(3px)';
    btn.onmouseup = () => btn.style.transform='translateY(0)';
    btn.onclick = () => checkMiniGameAnswer(opt.word === currentQuestion.word, btn);
    optionsDiv.appendChild(btn);
  });

  container.appendChild(title);
  container.appendChild(wordBox);
  container.appendChild(speakerHint);
  container.appendChild(optionsDiv);
}

// ===== Kiểm tra đáp án =====
function checkMiniGameAnswer(isCorrect, btn) {
  const allBtns = document.getElementById('mini-game-content').querySelectorAll('.game-opt-btn');
  allBtns.forEach(b => b.style.pointerEvents = 'none');

  const feedbackDiv = document.createElement('div');
  feedbackDiv.style.cssText = 'margin-top:18px;padding:14px;border-radius:15px;font-size:17px;text-align:center;font-weight:bold;width:100%;max-width:300px;animation:fadeIn 0.3s;';

  if (isCorrect) {
    btn.style.borderColor = '#4CAF50';
    btn.style.backgroundColor = '#e8f5e9';
    addScore(10);
    if(window.Sound && window.Sound.playSuccess) window.Sound.playSuccess();

    const confetti = document.createElement('div');
    confetti.textContent = '🎉';
    confetti.style.cssText = 'position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:100px;animation:floatUp 1s ease-out forwards;pointer-events:none;z-index:100;';
    document.getElementById('mini-game-content').appendChild(confetti);

    feedbackDiv.style.backgroundColor = '#e8f5e9';
    feedbackDiv.style.color = '#2e7d32';
    feedbackDiv.style.border = '2px solid #4CAF50';
    const ipa = getIPA(currentQuestion.word);
    const ipaText = ipa ? `<br><span style="font-size:16px;color:#666;font-style:italic;">🔤 Phát âm: ${ipa}</span>` : '';
    feedbackDiv.innerHTML = `Giỏi lắm! ✅<br><span style="font-size:20px;">${currentQuestion.emoji} ${currentQuestion.word}</span> = ${currentQuestion.translation}${ipaText}`;

    // Phát âm từ đúng
    setTimeout(() => { if(typeof speak==='function') speak(currentQuestion.word, 0.85); }, 400);
  } else {
    btn.style.borderColor = '#f44336';
    btn.style.backgroundColor = '#ffebee';
    btn.style.animation = 'shake 0.4s';
    if(window.Sound && window.Sound.playError) window.Sound.playError();

    // Highlight đáp án đúng
    allBtns.forEach(b => {
      const txt = b.innerText;
      if (txt.includes(currentQuestion.translation) || txt.includes(currentQuestion.word)) {
        b.style.borderColor = '#4CAF50';
        b.style.backgroundColor = '#e8f5e9';
      }
    });

    feedbackDiv.style.backgroundColor = '#ffebee';
    feedbackDiv.style.color = '#c62828';
    feedbackDiv.style.border = '2px solid #f44336';
    const ipa2 = getIPA(currentQuestion.word);
    const ipaText2 = ipa2 ? `<br><span style="font-size:16px;color:#666;font-style:italic;">🔤 Phát âm: ${ipa2}</span>` : '';
    feedbackDiv.innerHTML = `Chưa đúng rồi!<br>Đáp án: <span style="font-size:20px;color:var(--primary-color);">${currentQuestion.emoji} ${currentQuestion.word}</span> = ${currentQuestion.translation}${ipaText2}`;

    setTimeout(() => { if(typeof speak==='function') speak(currentQuestion.word, 0.85); }, 400);
  }

  document.getElementById('mini-game-content').appendChild(feedbackDiv);
  setTimeout(() => nextQuestion(), isCorrect ? 2000 : 3000);
}

// ===== Màn hình hoàn thành =====
function showMiniGameComplete(container) {
  if(window.Sound && window.Sound.playCongrats) window.Sound.playCongrats();
  container.innerHTML = `
    <h2 style="font-family:var(--font-child);font-size:32px;color:#ff9800;text-align:center;margin-bottom:20px;">Hoàn thành xuất sắc! 🎉</h2>
    <p style="text-align:center;font-size:20px;color:#555;margin-bottom:30px;">Bé đã vượt qua ${MAX_QUESTIONS} câu hỏi!</p>
    <div style="display:flex;gap:15px;justify-content:center;">
      <button onclick="startMiniGame(${currentGameLevel})" style="background:var(--primary-color);color:white;border:none;padding:15px 30px;font-size:18px;border-radius:20px;cursor:pointer;box-shadow:0 4px 0 #008ece;font-weight:bold;flex:1;">Chơi lại</button>
      <button onclick="closeMiniGame()" style="background:#e0e0e0;color:#333;border:none;padding:15px 30px;font-size:18px;border-radius:20px;cursor:pointer;box-shadow:0 4px 0 #bdbdbd;font-weight:bold;flex:1;">Thoát</button>
    </div>`;
}

// Hook into the tab switcher
const oldSwitchHomeTab = window.switchHomeTab;
if (oldSwitchHomeTab) {
  window.switchHomeTab = function(tabId) {
    oldSwitchHomeTab(tabId);
    if (tabId === 'home-game-panel') loadGameScore();
  };
}

setTimeout(() => loadGameScore(), 1000);
