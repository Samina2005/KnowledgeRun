# 🎮 KnowledgeRun - Kids Quiz Contest Platform

A fun, game-based quiz platform for schools where teachers create quizzes and students play them as animated games with rotating themes, lives, timers, and leaderboards.

## 📁 Project Files

```
KnowledgeRun/
├── QuizPlatform_Teacher.html    ← Teacher Dashboard (create quizzes, view results)
├── KnowledgeRun_Student.html       ← Student Game (play quizzes as games)
├── QuizData.js                  ← Shared data layer (localStorage management)
├── QuizAI.js                    ← Claude AI integration (auto-generate questions)
└── README.md                    ← This file
```

## 🚀 Quick Start

### 1. **Open Teacher Dashboard**
- Open `QuizPlatform_Teacher.html` in a web browser
- Click **"⚙️ Settings"** and add your Claude API key (get one at [console.anthropic.com](https://console.anthropic.com))
- This enables AI-powered question generation

### 2. **Create Your First Quiz**
Go to the **"✏️ Create Quiz"** tab and choose:

#### Option A: Manual Questions
- Fill in quiz title, subject, theme, and time per question
- Click **"+ Add Question"** to manually add each question with 4 options
- Select the correct answer for each question
- Click **"✅ Create Quiz"**

#### Option B: AI-Generated Questions (Recommended!)
- Fill in quiz info as above
- In the **"✨ AI Question Generator"** section:
  - Enter a topic (e.g., "Solar System", "Fractions")
  - Select grade level (1-2, 3-4, 5-6, 7-8)
  - Choose number of questions (5, 10, or 15)
  - Click **"✨ Generate Questions with AI"**
- Review the generated questions
- Click **"✅ Add All AI Questions to Quiz"**
- Click **"✅ Create Quiz"**

### 3. **Share Quiz with Students**
- Go to **"📚 My Quizzes"** tab
- Find your quiz and click **"📋 Share"**
- Copy the link and share via:
  - WhatsApp
  - Email
  - Google Classroom
  - Any messaging platform

### 4. **Students Play the Quiz**
- Students open the shared link
- Enter their name
- Click **"🚀 Let's Play!"**
- Play the game:
  - **Top half**: Running character dodging obstacles
  - **Bottom half**: Quiz question with 4 options
  - **Spacebar/Click**: Jump over obstacles
  - **Click option**: Answer question
  - **Timer**: Counts down per question
  - **Lives**: Lose life for wrong answers or timeouts
- See final score with ⭐ stars when complete

### 5. **View Results**
- Go to **"📊 Results"** tab
- See all student results ranked by score
- Filter by specific quiz
- View scores with color coding (Green ≥80%, Orange ≥50%, Red <50%)

## 🎨 The 4 Game Themes

Each theme has unique colors, characters, and obstacles:

| Theme | Colors | Character | Obstacle | Feel |
|-------|--------|-----------|----------|------|
| 🎨 **Cartoon** | Bright yellow, blue | 🐸 Frog | 🌵 Cactus | Bubbly, fun |
| 🚀 **Space** | Purple, cyan, neon | 👾 Alien | ☄️ Meteor | Epic, sci-fi |
| 🌿 **Jungle** | Deep green, gold | 🐒 Monkey | 🌴 Palm | Wild, tropical |
| 🐱 **Cat** | Navy, orange | 🐱 Cat | 🎃 Pumpkin | Original fun |

**Rotating Mode**: Themes change automatically every ~4 questions to keep kids engaged!

## ⚙️ Settings & Configuration

### Customize Each Quiz:
- **Theme**: Pick one theme or let them rotate automatically
- **Time Per Question**: 10, 15, 20, 30, or 45 seconds
- **Number of Questions**: Any number (manual or AI-generated)

### Student Lives System:
- Start with **3 lives** ❤️❤️❤️
- Lose 1 life for:
  - Wrong answer
  - Timeout (no answer before timer ends)
  - Collision with obstacle
- Game ends when lives reach 0

## 🤖 AI Question Generation (Using Claude)

KnowledgeRun uses **Claude Sonnet 4** from Anthropic to generate high-quality, grade-appropriate questions.

### How It Works:
1. You provide: Topic + Grade Level + Number of Questions
2. Claude instantly generates multiple-choice questions
3. Each question has 4 options with exactly 1 correct answer
4. Questions are age-appropriate and educational
5. Teachers review and can edit before publishing

### Example:
**Input**: Topic: "Water Cycle", Grade: 3-4, Questions: 5
**Output**: 5 questions about evaporation, condensation, precipitation, etc.

### Cost:
- Free tier available for ~3,000 questions/month
- Paid API: ~$0.003 per question generated
- Get API key: [console.anthropic.com](https://console.anthropic.com)

## 💾 Data Storage

Currently uses **localStorage** (same device/browser):
- Quizzes, questions, and results stored locally
- Works offline
- Data persists between sessions

### Future Enhancement:
- Connect to Firebase or Supabase for:
  - Multi-device access
  - Cloud backup
  - Real-time collaboration

## 📊 Features Summary

### Teacher Features ✅
- ✅ Create unlimited quizzes
- ✅ AI auto-generate questions
- ✅ Manually add questions
- ✅ 4 theme options (+ rotating)
- ✅ Customize time per question
- ✅ Share links with students
- ✅ View student results
- ✅ Leaderboard with rankings
- ✅ Dashboard statistics

### Student Features ✅
- ✅ Play quizzes as fun games
- ✅ Running character with jumping
- ✅ Color-coded options (A, B, C, D)
- ✅ Countdown timer per question
- ✅ Lives system (lose on wrong/timeout)
- ✅ Theme rotations every 4 questions
- ✅ Confetti animations on correct answers
- ✅ Final score with ⭐ stars
- ✅ Play again feature

## 🎮 Game Controls

| Action | Key | Touch |
|--------|-----|-------|
| Jump | Spacebar / ↑ | Tap screen |
| Answer | Click option | Tap option |

## 📱 Browser Compatibility

- ✅ Chrome/Edge (desktop)
- ✅ Firefox (desktop)
- ✅ Safari (desktop)
- ✅ Chrome Mobile
- ✅ Safari iOS
- ✅ Firefox Mobile

## 🔧 Troubleshooting

### "Claude API Key not set"
- Go to Settings (⚙️) in Teacher Dashboard
- Add your API key from [console.anthropic.com](https://console.anthropic.com)

### "Quiz not found" when opening student link
- Make sure you're opening the full URL
- Quiz might be deleted or link might be incorrect

### Game canvas not showing
- Refresh the page
- Check browser console for errors
- Ensure JavaScript is enabled

### AI questions don't generate
- Check API key is correct
- Ensure you have API credits (check Anthropic dashboard)
- Topic should be in English
- Try with simpler topic first

## 🚀 Future Features (Planned)

- 👨‍💼 Admin Panel (manage all teachers/quizzes)
- 👨‍👩‍👧 Parent Dashboard (track child's progress)
- 🏆 Live Class Leaderboard (real-time during quiz)
- 🎵 Sound effects & background music
- 🏅 Badges & achievement system
- 📈 Progress tracking over time
- 🌍 Multi-language support
- ☁️ Cloud database integration (Firebase/Supabase)
- 📱 Mobile app (iOS/Android)

## 📞 Support

For issues or feature requests:
1. Check this README
2. Review QuizData.js for data structure
3. Check browser console for errors (F12)

## 📝 Technical Stack

- **Frontend**: HTML5, CSS3, JavaScript
- **Canvas API**: Game rendering & animation
- **LocalStorage**: Data persistence
- **Claude API**: AI question generation
- **Google Fonts**: Fredoka, Nunito

## 📄 License

Educational use only. Modify as needed for your school.

---

**Created**: June 2026  
**Version**: 1.0  
**Project**: KnowledgeRun - Kids Quiz Contest Platform
