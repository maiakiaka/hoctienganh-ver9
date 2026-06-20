// ==================== HỆ THỐNG THEO DÕI TIẾN TRÌNH HỌC TẬP ====================
// Lưu trữ localStorage theo từng nhân vật (character)
// Theo dõi: bài đã học, điểm, streak, lịch sử hàng ngày

const ProgressTracker = {

  // Lấy key localStorage cho nhân vật hiện tại
  _getKey() {
    const charId = (typeof appState !== 'undefined' && appState.characterId) ? appState.characterId : 'default';
    return 'progress_' + charId;
  },

  // Đọc toàn bộ progress data
  load() {
    try {
      const raw = localStorage.getItem(this._getKey());
      if (raw) return JSON.parse(raw);
    } catch (e) { console.error('ProgressTracker load error:', e); }
    return this._createDefault();
  },

  // Lưu progress data
  save(data) {
    try {
      localStorage.setItem(this._getKey(), JSON.stringify(data));
    } catch (e) { console.error('ProgressTracker save error:', e); }
  },

  // Tạo dữ liệu mặc định cho nhân vật mới
  _createDefault() {
    return {
      lessons: {},       // { "0.1": { completed, score, bestScore, attempts, lastDate } }
      daily: {},         // { "2026-06-20": { lessonsCompleted, wordsLearned, quizScore, timeSpent } }
      totalStars: 0,
      currentStage: 0,   // Giai đoạn hiện tại (0-3)
      streak: 0,
      lastActiveDate: null,
      wordsLearned: 0
    };
  },

  // Lấy ngày hiện tại dạng "YYYY-MM-DD"
  _today() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  },

  // Tính ngày hôm qua
  _yesterday() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  },

  // Cập nhật streak khi bé hoàn thành 1 bài/quiz trong ngày
  _updateStreak(data) {
    const today = this._today();
    const yesterday = this._yesterday();

    if (data.lastActiveDate === today) {
      // Đã học hôm nay rồi, giữ nguyên streak
      return;
    } else if (data.lastActiveDate === yesterday) {
      // Học liên tiếp từ hôm qua → tăng streak
      data.streak = (data.streak || 0) + 1;
    } else {
      // Nghỉ hơn 1 ngày → reset streak
      data.streak = 1;
    }
    data.lastActiveDate = today;
  },

  // Ghi nhận hoàn thành 1 bài học
  completeLesson(lessonId, score, wordsCount) {
    const data = this.load();
    const today = this._today();

    // Cập nhật lesson progress
    if (!data.lessons[lessonId]) {
      data.lessons[lessonId] = { completed: false, score: 0, bestScore: 0, attempts: 0, lastDate: null };
    }
    const lesson = data.lessons[lessonId];
    lesson.attempts++;
    lesson.score = score;
    lesson.bestScore = Math.max(lesson.bestScore, score);
    lesson.lastDate = today;
    if (score >= 60) {
      lesson.completed = true;
    }

    // Cập nhật daily stats
    if (!data.daily[today]) {
      data.daily[today] = { lessonsCompleted: 0, wordsLearned: 0, quizScore: 0, quizCount: 0 };
    }
    const daily = data.daily[today];
    if (score >= 60) daily.lessonsCompleted++;
    daily.wordsLearned += (wordsCount || 0);
    daily.quizScore += score;
    daily.quizCount++;

    // Cập nhật tổng
    data.wordsLearned = Object.keys(data.lessons).filter(k => data.lessons[k].completed).length * 5; // Ước tính 5 từ/bài
    data.totalStars = this._calcStars(data);

    // Cập nhật streak
    this._updateStreak(data);

    // Cập nhật stage hiện tại
    data.currentStage = this._calcCurrentStage(data);

    this.save(data);
    return data;
  },

  // Tính tổng sao
  _calcStars(data) {
    let stars = 0;
    for (const id in data.lessons) {
      const l = data.lessons[id];
      if (l.bestScore >= 100) stars += 3;
      else if (l.bestScore >= 80) stars += 2;
      else if (l.bestScore >= 60) stars += 1;
    }
    return stars;
  },

  // Xác định stage hiện tại dựa trên bài đã hoàn thành
  _calcCurrentStage(data) {
    if (typeof LEARNING_ROADMAP === 'undefined') return 0;
    for (let s = LEARNING_ROADMAP.length - 1; s >= 0; s--) {
      const stage = LEARNING_ROADMAP[s];
      const anyCompleted = stage.lessons.some(l => data.lessons[l.id] && data.lessons[l.id].completed);
      if (anyCompleted) return s;
    }
    return 0;
  },

  // Kiểm tra bài học có được mở khóa không
  isLessonUnlocked(lessonId) {
    // Admin mode: mở khóa tất cả
    if (localStorage.getItem('admin_unlock') === 'true') return true;
    
    if (typeof LEARNING_ROADMAP === 'undefined') return true;
    const data = this.load();

    // Bài đầu tiên luôn mở
    let allLessons = [];
    LEARNING_ROADMAP.forEach(stage => {
      stage.lessons.forEach(l => allLessons.push(l.id));
    });

    const index = allLessons.indexOf(lessonId);
    if (index <= 0) return true; // Bài đầu tiên hoặc không tìm thấy

    // Bài trước phải đạt ≥60%
    const prevId = allLessons[index - 1];
    const prev = data.lessons[prevId];
    return prev && prev.completed;
  },

  // Lấy trạng thái hiển thị của 1 bài
  getLessonStatus(lessonId) {
    const data = this.load();
    const lesson = data.lessons[lessonId];
    const unlocked = this.isLessonUnlocked(lessonId);

    if (!unlocked) return { status: 'locked', icon: '🔒', stars: 0 };
    if (!lesson || !lesson.completed) return { status: 'available', icon: '▶️', stars: 0 };

    let stars = 0;
    if (lesson.bestScore >= 100) stars = 3;
    else if (lesson.bestScore >= 80) stars = 2;
    else if (lesson.bestScore >= 60) stars = 1;

    return { status: 'completed', icon: '✅', stars: stars, bestScore: lesson.bestScore };
  },

  // Lấy thống kê tuần này
  getWeeklyStats() {
    const data = this.load();
    const stats = { daysActive: 0, totalLessons: 0, totalWords: 0, avgScore: 0, scores: [] };
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      const day = data.daily[key];
      if (day && day.lessonsCompleted > 0) {
        stats.daysActive++;
        stats.totalLessons += day.lessonsCompleted;
        stats.totalWords += day.wordsLearned;
        if (day.quizCount > 0) stats.scores.push(Math.round(day.quizScore / day.quizCount));
      }
    }
    if (stats.scores.length > 0) {
      stats.avgScore = Math.round(stats.scores.reduce((a, b) => a + b, 0) / stats.scores.length);
    }
    return stats;
  },

  // Lấy lịch học 30 ngày gần nhất (cho calendar view)
  getMonthlyCalendar() {
    const data = this.load();
    const calendar = [];
    const today = new Date();

    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      const day = data.daily[key];
      calendar.push({
        date: key,
        dayOfWeek: d.getDay(),
        dayNum: d.getDate(),
        active: day && day.lessonsCompleted > 0,
        lessons: day ? day.lessonsCompleted : 0
      });
    }
    return calendar;
  },

  // Lấy streak hiện tại
  getStreak() {
    const data = this.load();
    const today = this._today();
    // Nếu hôm nay hoặc hôm qua có học thì streak còn hiệu lực
    if (data.lastActiveDate === today || data.lastActiveDate === this._yesterday()) {
      return data.streak || 0;
    }
    return 0;
  },

  // Tổng số bài đã hoàn thành
  getCompletedCount() {
    const data = this.load();
    return Object.values(data.lessons).filter(l => l.completed).length;
  },

  // Tổng số bài trong roadmap
  getTotalLessons() {
    if (typeof LEARNING_ROADMAP === 'undefined') return 0;
    let total = 0;
    LEARNING_ROADMAP.forEach(stage => { total += stage.lessons.length; });
    return total;
  }
};
