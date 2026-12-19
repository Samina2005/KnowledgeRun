require('dotenv').config();
const express = require('express');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

const CLAUDE_URL   = 'https://api.anthropic.com/v1/messages';
const CLAUDE_MODEL = 'claude-sonnet-4-20250514';
const GEMINI_URL   = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'game_fixed')));

// Which providers are available (checked at startup, exposed to the client)
app.get('/api/status', (req, res) => {
  res.json({
    claude: !!process.env.ANTHROPIC_API_KEY,
    gemini: !!process.env.GEMINI_API_KEY
  });
});

// Proxy endpoint — receives { prompt } and routes to whichever key is set
app.post('/api/generate', async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ error: 'prompt is required' });

  // Try Claude first
  if (process.env.ANTHROPIC_API_KEY) {
    try {
      const result = await callClaude(prompt);
      return res.json({ result });
    } catch (e) {
      console.warn('Claude failed:', e.message);
      if (!process.env.GEMINI_API_KEY)
        return res.status(502).json({ error: 'Claude error: ' + e.message });
    }
  }

  // Fallback to Gemini
  if (process.env.GEMINI_API_KEY) {
    try {
      const result = await callGemini(prompt);
      return res.json({ result });
    } catch (e) {
      return res.status(502).json({ error: 'Gemini error: ' + e.message });
    }
  }

  res.status(500).json({
    error: 'No API key configured. Add ANTHROPIC_API_KEY or GEMINI_API_KEY to .env'
  });
});

async function callClaude(prompt) {
  const r = await fetch(CLAUDE_URL, {
    method : 'POST',
    headers: {
      'Content-Type'     : 'application/json',
      'x-api-key'        : process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model     : CLAUDE_MODEL,
      max_tokens: 4000,
      messages  : [{ role: 'user', content: prompt }]
    })
  });
  if (!r.ok) {
    const e = await r.json().catch(() => ({}));
    throw new Error(e.error?.message || `Claude HTTP ${r.status}`);
  }
  const data = await r.json();
  return data.content[0].text;
}

async function callGemini(prompt) {
  const r = await fetch(`${GEMINI_URL}?key=${process.env.GEMINI_API_KEY}`, {
    method : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body   : JSON.stringify({
      contents        : [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.7, maxOutputTokens: 4000 }
    })
  });
  if (!r.ok) {
    const e = await r.json().catch(() => ({}));
    throw new Error(e.error?.message || `Gemini HTTP ${r.status}`);
  }
  const data = await r.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
}

app.listen(PORT, () => {
  const hasKey = process.env.ANTHROPIC_API_KEY || process.env.GEMINI_API_KEY;
  console.log(`\nKnowledgeRun running at http://localhost:${PORT}`);
  console.log(`Teacher dashboard: http://localhost:${PORT}/QuizPlatform_Teacher.html`);
  console.log(`Student game:      http://localhost:${PORT}/KnowledgeRun_Student.html`);
  if (!hasKey) {
    console.warn('\n⚠️  No API key found in .env — AI generation will be disabled.');
    console.warn('   Add ANTHROPIC_API_KEY=sk-ant-... to game_v5_fixed/.env\n');
  }
});
