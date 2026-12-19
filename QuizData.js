/**
 * KnowledgeRun - Shared Data Layer
 * v2 — fixed: short links, live results, storage guard
 */

const QuizData = {
  STORAGE_KEY_QUIZZES : 'qq_quizzes',
  STORAGE_KEY_RESULTS : 'qq_results',
  STORAGE_KEY_TEACHERS: 'qq_teachers',
  STORAGE_KEY_DRAFT   : 'qq_draft',

  init() {
    if (!localStorage.getItem(this.STORAGE_KEY_QUIZZES))
      localStorage.setItem(this.STORAGE_KEY_QUIZZES, JSON.stringify({}));
    if (!localStorage.getItem(this.STORAGE_KEY_RESULTS))
      localStorage.setItem(this.STORAGE_KEY_RESULTS, JSON.stringify([]));
    if (!localStorage.getItem(this.STORAGE_KEY_TEACHERS))
      localStorage.setItem(this.STORAGE_KEY_TEACHERS, JSON.stringify({
        default: { id: 'teacher_1', name: 'Teacher', email: '' }
      }));
    this._cleanOldResults(30);
  },

  generateId(prefix = 'qz') {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
  },

  // ── STORAGE HEALTH ───────────────────────────
  // Returns bytes used / quota. Warns if >80%.
  async checkStorage() {
    try {
      if (navigator.storage && navigator.storage.estimate) {
        const { usage, quota } = await navigator.storage.estimate();
        const pct = Math.round((usage / quota) * 100);
        if (pct > 80) {
          console.warn(`Storage at ${pct}% — auto-cleaning old results`);
          this._cleanOldResults(30);
        }
        return { usage, quota, pct };
      }
    } catch(e) {}
    return null;
  },

  _cleanOldResults(keepDays) {
    const cutoff = Date.now() - keepDays * 86400000;
    const results = JSON.parse(localStorage.getItem(this.STORAGE_KEY_RESULTS) || '[]');
    const kept = results.filter(r => new Date(r.completedAt).getTime() > cutoff);
    localStorage.setItem(this.STORAGE_KEY_RESULTS, JSON.stringify(kept));
  },

  // ── QUIZ CRUD ────────────────────────────────
  createQuiz(quizData) {
    const quizzes = JSON.parse(localStorage.getItem(this.STORAGE_KEY_QUIZZES) || '{}');
    const quizId  = this.generateId('qz');
    const newQuiz = {
      id             : quizId,
      teacherId      : quizData.teacherId || 'teacher_1',
      title          : quizData.title,
      subject        : quizData.subject,
      description    : quizData.description || '',
      theme          : quizData.theme || 'rotating',
      timePerQuestion: quizData.timePerQuestion || 20,
      questions      : quizData.questions || [],
      createdAt      : new Date().toISOString(),
      updatedAt      : new Date().toISOString(),
      attempts       : 0,
      published      : false
    };
    quizzes[quizId] = newQuiz;
    localStorage.setItem(this.STORAGE_KEY_QUIZZES, JSON.stringify(quizzes));
    return newQuiz;
  },

  getTeacherQuizzes(teacherId) {
    const quizzes = JSON.parse(localStorage.getItem(this.STORAGE_KEY_QUIZZES) || '{}');
    return Object.values(quizzes)
      .filter(q => q.teacherId === teacherId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  getQuiz(quizId) {
    const quizzes = JSON.parse(localStorage.getItem(this.STORAGE_KEY_QUIZZES) || '{}');
    return quizzes[quizId] || null;
  },

  updateQuiz(quizId, updates) {
    const quizzes = JSON.parse(localStorage.getItem(this.STORAGE_KEY_QUIZZES) || '{}');
    if (!quizzes[quizId]) return null;
    quizzes[quizId] = { ...quizzes[quizId], ...updates, updatedAt: new Date().toISOString() };
    localStorage.setItem(this.STORAGE_KEY_QUIZZES, JSON.stringify(quizzes));
    return quizzes[quizId];
  },

  deleteQuiz(quizId) {
    const quizzes = JSON.parse(localStorage.getItem(this.STORAGE_KEY_QUIZZES) || '{}');
    delete quizzes[quizId];
    localStorage.setItem(this.STORAGE_KEY_QUIZZES, JSON.stringify(quizzes));
    // also remove results for this quiz
    const results = JSON.parse(localStorage.getItem(this.STORAGE_KEY_RESULTS) || '[]');
    localStorage.setItem(this.STORAGE_KEY_RESULTS,
      JSON.stringify(results.filter(r => r.quizId !== quizId)));
  },

  // ── PUBLISH: SHORT LINK (quiz ID only, no blob in URL) ───
  publishQuiz(quizId) {
    const quiz = this.getQuiz(quizId);
    if (!quiz) return null;
    this.updateQuiz(quizId, { published: true });
    // Use only the quiz ID in the URL — student page reads from localStorage first,
    // falls back to a compact encoded payload only if localStorage is empty
    const base = new URL('KnowledgeRun_Student.html', window.location.href);
    base.searchParams.set('quiz', quizId);
    // Include a compact fallback payload (stripped questions, no IDs) so the link
    // works even on a different device/browser that hasn't seen the quiz before.
    const compact = this._compactEncode(this.getQuiz(quizId));
    base.searchParams.set('d', compact);
    return base.href;
  },

  // Compact encode: only the fields the student game needs
  _compactEncode(quiz) {
    const slim = {
      id : quiz.id,
      t  : quiz.title,
      th : quiz.theme,
      tpq: quiz.timePerQuestion,
      q  : quiz.questions.map(q => ({
        t: q.text,
        o: q.options,
        a: q.correctAnswer
      }))
    };
    try {
      const json  = JSON.stringify(slim);
      const bytes = new TextEncoder().encode(json);
      let bin = '';
      bytes.forEach(b => (bin += String.fromCharCode(b)));
      return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
    } catch(e) { return ''; }
  },

  // Decode compact payload → full quiz object
  decodeCompact(encoded) {
    try {
      const pad    = encoded.replace(/-/g,'+').replace(/_/g,'/');
      const padded = pad.padEnd(Math.ceil(pad.length/4)*4,'=');
      const bin    = atob(padded);
      const bytes  = Uint8Array.from(bin, c => c.charCodeAt(0));
      const slim   = JSON.parse(new TextDecoder().decode(bytes));
      return {
        id             : slim.id,
        title          : slim.t,
        theme          : slim.th || 'rotating',
        timePerQuestion: slim.tpq || 20,
        questions      : (slim.q || []).map((q, i) => ({
          id           : 'q_' + i,
          text         : q.t,
          options      : q.o,
          correctAnswer: q.a
        }))
      };
    } catch(e) { return null; }
  },

  // Legacy decode (kept for old share links)
  decodeQuizFromLink(enc) {
    return this.decodeCompact(enc);
  },

  importSharedQuiz(quiz) {
    if (!quiz || !quiz.id || !Array.isArray(quiz.questions)) return null;
    const quizzes = JSON.parse(localStorage.getItem(this.STORAGE_KEY_QUIZZES) || '{}');
    if (!quizzes[quiz.id]) {
      quizzes[quiz.id] = { ...quiz, published: true, importedAt: new Date().toISOString() };
      localStorage.setItem(this.STORAGE_KEY_QUIZZES, JSON.stringify(quizzes));
    }
    return quizzes[quiz.id];
  },

  // ── DRAFT AUTO-SAVE ──────────────────────────
  saveDraft(data) {
    localStorage.setItem(this.STORAGE_KEY_DRAFT, JSON.stringify({ ...data, savedAt: Date.now() }));
  },
  loadDraft() {
    try { return JSON.parse(localStorage.getItem(this.STORAGE_KEY_DRAFT)); } catch(e) { return null; }
  },
  clearDraft() { localStorage.removeItem(this.STORAGE_KEY_DRAFT); },

  // ── RESULTS ──────────────────────────────────
  saveResult(quizId, studentName, score, timeSpent, answers) {
    const results = JSON.parse(localStorage.getItem(this.STORAGE_KEY_RESULTS) || '[]');
    const quiz    = this.getQuiz(quizId);
    const pct     = quiz && quiz.questions.length > 0
      ? Math.round((score / quiz.questions.length) * 100) : 0;
    const result = {
      id         : this.generateId('result'),
      quizId,
      studentName,
      score,
      percentage : pct,
      timeSpent,
      answers    : answers || [],
      completedAt: new Date().toISOString()
    };
    results.push(result);
    localStorage.setItem(this.STORAGE_KEY_RESULTS, JSON.stringify(results));
    if (quiz) this.updateQuiz(quizId, { attempts: (quiz.attempts || 0) + 1 });
    return result;
  },

  getQuizResults(quizId) {
    const results = JSON.parse(localStorage.getItem(this.STORAGE_KEY_RESULTS) || '[]');
    return results.filter(r => r.quizId === quizId)
      .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));
  },

  getAllResults() {
    return JSON.parse(localStorage.getItem(this.STORAGE_KEY_RESULTS) || '[]');
  },

  // ── STATS ─────────────────────────────────────
  getTeacherStats(teacherId) {
    const quizzes  = this.getTeacherQuizzes(teacherId);
    const quizIds  = new Set(quizzes.map(q => q.id));
    const results  = this.getAllResults().filter(r => quizIds.has(r.quizId));
    const students = new Set(results.map(r => r.studentName)).size;
    const avg      = results.length
      ? Math.round(results.reduce((s, r) => s + r.percentage, 0) / results.length) : 0;
    return {
      totalQuizzes : quizzes.length,
      studentsTestd: students,
      quizAttempts : results.length,
      avgScore     : avg
    };
  },

  // ── QUESTION ANALYSIS (per-question pass rate) ──
  getQuestionAnalysis(quizId) {
    const quiz    = this.getQuiz(quizId);
    const results = this.getQuizResults(quizId);
    if (!quiz || !results.length) return [];
    return quiz.questions.map((q, i) => {
      const answered = results.filter(r => r.answers && r.answers[i] !== undefined);
      const correct  = answered.filter(r => r.answers[i] === q.correctAnswer);
      return {
        index     : i,
        text      : q.text,
        passRate  : answered.length ? Math.round((correct.length / answered.length) * 100) : null,
        attempts  : answered.length
      };
    });
  },

  // ── CSV EXPORT ────────────────────────────────
  exportResultsCSV(quizId) {
    const quizzes = quizId ? [this.getQuiz(quizId)].filter(Boolean)
      : this.getAllResults().map(r => this.getQuiz(r.quizId)).filter(Boolean);
    const quizMap = {};
    quizzes.forEach(q => { quizMap[q.id] = q; });

    let results = this.getAllResults();
    if (quizId) results = results.filter(r => r.quizId === quizId);
    results.sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));

    const rows = [['Student Name','Quiz','Score','Percentage','Time (s)','Date']];
    results.forEach(r => {
      const q = quizMap[r.quizId];
      rows.push([
        r.studentName,
        q ? q.title : r.quizId,
        `${r.score}/${q ? q.questions.length : '?'}`,
        `${r.percentage}%`,
        r.timeSpent,
        new Date(r.completedAt).toLocaleString()
      ]);
    });

    const csv  = rows.map(row =>
      row.map(v => `"${String(v).replace(/"/g,'""')}"`).join(',')
    ).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `results_${quizId || 'all'}_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  },

  // ── RESULT SHARING (cross-device) ────────────────────────────────
  // Encodes a result into a compact URL-safe base64 string so students
  // can send a "teacher link" that auto-imports the score on any device.
  encodeResult(result) {
    const slim = {
      qi: result.quizId,
      n : result.studentName,
      s : result.score,
      t : result.timeSpent,
      a : result.answers || [],
      at: result.completedAt,
      p : result.percentage
    };
    try {
      const json  = JSON.stringify(slim);
      const bytes = new TextEncoder().encode(json);
      let bin = '';
      bytes.forEach(b => (bin += String.fromCharCode(b)));
      return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
    } catch(e) { return ''; }
  },

  decodeResult(encoded) {
    try {
      const pad    = encoded.replace(/-/g,'+').replace(/_/g,'/');
      const padded = pad.padEnd(Math.ceil(pad.length/4)*4,'=');
      const bin    = atob(padded);
      const bytes  = Uint8Array.from(bin, c => c.charCodeAt(0));
      const slim   = JSON.parse(new TextDecoder().decode(bytes));
      return {
        quizId     : slim.qi,
        studentName: slim.n,
        score      : slim.s,
        timeSpent  : slim.t,
        answers    : slim.a || [],
        completedAt: slim.at,
        percentage : slim.p
      };
    } catch(e) { return null; }
  },

  importResult(resultData) {
    if (!resultData || !resultData.quizId || !resultData.studentName) return false;
    const results = JSON.parse(localStorage.getItem(this.STORAGE_KEY_RESULTS) || '[]');
    const exists  = results.some(r =>
      r.quizId      === resultData.quizId &&
      r.studentName === resultData.studentName &&
      r.completedAt === resultData.completedAt
    );
    if (exists) return 'duplicate';
    const quiz = this.getQuiz(resultData.quizId);
    const pct  = resultData.percentage !== undefined
      ? resultData.percentage
      : (quiz ? Math.round((resultData.score / quiz.questions.length) * 100) : 0);
    results.push({
      id         : this.generateId('result'),
      quizId     : resultData.quizId,
      studentName: resultData.studentName,
      score      : resultData.score,
      percentage : pct,
      timeSpent  : resultData.timeSpent,
      answers    : resultData.answers || [],
      completedAt: resultData.completedAt || new Date().toISOString()
    });
    localStorage.setItem(this.STORAGE_KEY_RESULTS, JSON.stringify(results));
    if (quiz) this.updateQuiz(resultData.quizId, { attempts: (quiz.attempts || 0) + 1 });
    return true;
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => QuizData.init());
} else {
  QuizData.init();
}
