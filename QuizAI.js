/**
 * KnowledgeRun - AI Question Generator
 * API keys live in .env on the server — never in the browser.
 * All calls go through the local /api/generate proxy.
 */

const QuizAI = {

  // Populated once on page load from /api/status
  _status: null,

  async getStatus() {
    if (this._status) return this._status;
    try {
      const r = await fetch('/api/status');
      this._status = await r.json();
    } catch {
      this._status = { claude: false, gemini: false };
    }
    return this._status;
  },

  async hasAnyKey() {
    const s = await this.getStatus();
    return s.claude || s.gemini;
  },

  async generateQuestions(topic, gradeLevel, count, onProgress) {
    const prompt = this.buildPrompt(topic, gradeLevel, count);

    onProgress?.({ status: '🤖 Generating questions with AI…' });

    const r = await fetch('/api/generate', {
      method : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body   : JSON.stringify({ prompt })
    });

    if (!r.ok) {
      const e = await r.json().catch(() => ({}));
      throw new Error(e.error || `Server error ${r.status}`);
    }

    const { result } = await r.json();
    onProgress?.({ status: '✅ Done!' });
    return this.validateQuestions(this._extractJSON(result));
  },

  _extractJSON(text) {
    const clean = text.replace(/```json|```/gi, '').trim();
    const m     = clean.match(/\[\s*\{[\s\S]*\}\s*\]/);
    if (!m) throw new Error('AI returned unexpected format. Try again.');
    return JSON.parse(m[0]);
  },

  buildPrompt(topic, gradeLevel, count) {
    const grades = {
      '1-2': 'Grade 1-2 (Ages 6-8, very simple)',
      '3-4': 'Grade 3-4 (Ages 8-10)',
      '5-6': 'Grade 5-6 (Ages 10-12)',
      '7-8': 'Grade 7-8 (Ages 12-14)'
    };
    return `You are an expert kids' quiz creator. Generate exactly ${count} fun, engaging multiple-choice questions about "${topic}" for ${grades[gradeLevel] || gradeLevel} students.

Rules:
- Age-appropriate language, fun and encouraging
- Each question has exactly 4 distinct options
- Only ONE correct answer per question
- Vary difficulty slightly across questions
- Return ONLY a valid JSON array, no markdown fences, no extra text

Required format (correctAnswerIndex is 0–3):
[{"text":"Question?","options":["A text","B text","C text","D text"],"correctAnswerIndex":0,"difficulty":"easy"}]

Generate ${count} questions about "${topic}" now:`;
  },

  validateQuestions(qs) {
    if (!Array.isArray(qs) || qs.length === 0)
      throw new Error('AI returned no questions. Try a different topic.');
    return qs.map((q, i) => {
      if (!q.text || typeof q.text !== 'string')
        throw new Error(`Question ${i+1} is missing text.`);
      if (!Array.isArray(q.options) || q.options.length !== 4)
        throw new Error(`Question ${i+1} must have exactly 4 options.`);
      const ci = q.correctAnswerIndex ?? q.correctAnswer ?? 0;
      if (typeof ci !== 'number' || ci < 0 || ci > 3)
        throw new Error(`Question ${i+1} has an invalid correct answer index.`);
      return {
        text         : String(q.text).trim(),
        options      : q.options.map(o => String(o).trim()),
        correctAnswer: ci,
        difficulty   : q.difficulty || 'medium'
      };
    });
  }
};
