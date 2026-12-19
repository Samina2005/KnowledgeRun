/**
 * KnowledgeRun - Configuration & Feature Documentation
 * All customizable options and their defaults
 */

const KnowledgeRunConfig = {
  // ==================== GAME SETTINGS ====================
  GAME: {
    // Lives system
    DEFAULT_LIVES: 3,
    
    // Timer settings
    DEFAULT_TIME_PER_QUESTION: 20,
    TIME_OPTIONS: [10, 15, 20, 30, 45], // seconds
    
    // Difficulty levels
    DIFFICULTIES: ['easy', 'medium', 'hard'],
    
    // Game themes
    THEMES: {
      jungle  : { name: '🌿 Jungle Quest',   colors: { primary: '#00e676', secondary: '#1a5c24' } },
      city    : { name: '🏙️ City Rush',      colors: { primary: '#ff9f1c', secondary: '#252c38' } },
      space   : { name: '🚀 Space Galaxy',   colors: { primary: '#d500f9', secondary: '#1a0d38' } },
      ocean   : { name: '🌊 Ocean Deep',     colors: { primary: '#00d9ff', secondary: '#043d60' } },
      snow    : { name: '❄️ Snow World',     colors: { primary: '#8bd3ff', secondary: '#b0cfe0' } },
      volcano : { name: '🔥 Volcano Run',    colors: { primary: '#ff4d00', secondary: '#3c1500' } },
      castle  : { name: '🏰 Castle Quest',   colors: { primary: '#a020ff', secondary: '#2a1f42' } },
      haunted : { name: '👻 Haunted House',  colors: { primary: '#7cff00', secondary: '#152818' } },
      sakura  : { name: '🌸 Sakura Garden', colors: { primary: '#ff8fb8', secondary: '#5c2540' } },
      rotating: { name: '🌈 All Themes (Rotating)', description: 'Themes change every 4 questions' }
    },

    // Physics (uniform across all themes)
    GRAVITY: 0.55,
    JUMP_POWER: 12,
    OBSTACLE_SPEED: 4.5, // base speed; increases by 0.12 per question answered
    THEME_CHANGE_INTERVAL: 4, // Change theme every N questions
  },

  // ==================== TEACHER SETTINGS ====================
  TEACHER: {
    // Quiz creation
    MIN_QUESTIONS: 1,
    MAX_QUESTIONS: 50,
    MIN_TITLE_LENGTH: 3,
    MAX_TITLE_LENGTH: 100,
    
    // AI Generation
    AI_BATCH_SIZE: 5,
    AI_MAX_QUESTIONS_PER_REQUEST: 15,
    AI_MIN_TOPIC_LENGTH: 3,
    AI_SUPPORTED_GRADES: ['1-2', '3-4', '5-6', '7-8'],
    
    // Results
    HIGH_SCORE_THRESHOLD: 80, // Green badge
    MID_SCORE_THRESHOLD: 50,  // Orange badge
  },

  // ==================== SCORING & STARS ====================
  SCORING: {
    STAR_THRESHOLDS: [
      { min: 90, stars: 3, message: '⭐⭐⭐ Excellent!' },
      { min: 70, stars: 2, message: '⭐⭐ Good Job!' },
      { min: 50, stars: 1, message: '⭐ Nice Try!' },
      { min: 0, stars: 0, message: 'Keep Practicing!' }
    ],
    
    // Points per action
    CORRECT_ANSWER: 1,
    WRONG_ANSWER: 0,
    TIMEOUT_PENALTY: 0,
    COLLISION_PENALTY: 0,
  },

  // ==================== UI SETTINGS ====================
  UI: {
    // Colors
    PRIMARY_COLOR: '#FF6B6B',
    SECONDARY_COLOR: '#4ECDC4',
    SUCCESS_COLOR: '#95E1D3',
    WARNING_COLOR: '#FFE66D',
    DANGER_COLOR: '#FF6B6B',
    
    // Animations
    ANIMATION_SPEED: 0.3, // seconds
    CONFETTI_DURATION: 2000, // milliseconds
    CONFETTI_COUNT: 10,
    
    // Fonts
    TITLE_FONT: 'Fredoka',
    BODY_FONT: 'Nunito',
  },

  // ==================== STORAGE ====================
  STORAGE: {
    QUIZ_KEY: 'qq_quizzes',
    RESULTS_KEY: 'qq_results',
    TEACHER_KEY: 'qq_teachers',
    TEACHER_NAME_KEY: 'qq_teacher_name',
    CLAUDE_KEY: 'qq_claude_key',
    
    // Cleanup (auto-delete old results after N days)
    AUTO_CLEANUP_DAYS: 30,
  },

  // ==================== CLASSROOM FEATURES ====================
  CLASSROOM: {
    // Leaderboard
    SHOW_LEADERBOARD: true,
    TOP_STUDENTS_SHOWN: 10,
    MEDAL_POSITIONS: [1, 2, 3],
    
    // Time limits
    MIN_TIME_PER_QUESTION: 5, // seconds
    MAX_TIME_PER_QUESTION: 120, // seconds
  },

  // ==================== ANALYTICS ====================
  ANALYTICS: {
    TRACK_TIME_PER_QUESTION: true,
    TRACK_DIFFICULTY: true,
    TRACK_THEME_PERFORMANCE: true,
    TRACK_STUDENT_IMPROVEMENT: true,
  },

  // ==================== ACCESSIBILITY ====================
  ACCESSIBILITY: {
    KEYBOARD_CONTROLS: true,
    TOUCH_CONTROLS: true,
    LARGE_TEXT_MODE: false,
    HIGH_CONTRAST_MODE: false,
    SCREEN_READER_SUPPORT: false, // Future
  },

  // ==================== API SETTINGS ====================
  API: {
    CLAUDE_MODEL: 'claude-sonnet-4-20250514',
    CLAUDE_MAX_TOKENS: 4000,
    CLAUDE_ENDPOINT: 'https://api.anthropic.com/v1/messages',
    
    // Rate limiting
    RATE_LIMIT_REQUESTS_PER_MINUTE: 60,
    RATE_LIMIT_QUESTIONS_PER_HOUR: 300,
  },

  // ==================== VALIDATION ====================
  VALIDATION: {
    // Question validation
    MIN_QUESTION_LENGTH: 5,
    MAX_QUESTION_LENGTH: 500,
    MIN_OPTION_LENGTH: 1,
    MAX_OPTION_LENGTH: 200,
    
    // Student name validation
    MIN_NAME_LENGTH: 1,
    MAX_NAME_LENGTH: 50,
    ALLOW_SPECIAL_CHARS: false,
  },

  // ==================== BADGES & REWARDS ====================
  BADGES: {
    PERFECT_SCORE: { name: '🏅 Perfect Score', condition: 'percentage >= 100' },
    SPEED_DEMON: { name: '⚡ Speed Demon', condition: 'timeSpent <= 60' },
    ACCURACY: { name: '🎯 Accuracy', condition: 'allCorrect' },
    COMEBACK: { name: '💪 Comeback', condition: 'wonLastRound' },
    STREAK: { name: '🔥 On Fire', condition: 'correctStreak >= 5' },
  },

  // ==================== DEMO MODE ====================
  DEMO: {
    ENABLED: true,
    DEMO_QUESTIONS: [
      {
        text: 'What is the capital of France?',
        options: ['London', 'Paris', 'Berlin', 'Madrid'],
        correctAnswer: 1,
        difficulty: 'easy'
      },
      {
        text: 'What is 5 + 3?',
        options: ['8', '7', '9', '6'],
        correctAnswer: 0,
        difficulty: 'easy'
      },
      {
        text: 'Which planet is closest to the Sun?',
        options: ['Venus', 'Mercury', 'Earth', 'Mars'],
        correctAnswer: 1,
        difficulty: 'easy'
      }
    ]
  }
};

// ==================== HELPER FUNCTIONS ====================

/**
 * Get configuration value safely
 */
function getConfig(path, defaultValue) {
  const keys = path.split('.');
  let value = KnowledgeRunConfig;
  
  for (let key of keys) {
    if (value && typeof value === 'object' && key in value) {
      value = value[key];
    } else {
      return defaultValue;
    }
  }
  
  return value;
}

/**
 * Validate question object
 */
function validateQuestion(question) {
  const errors = [];
  
  if (!question.text || question.text.length < getConfig('VALIDATION.MIN_QUESTION_LENGTH', 5)) {
    errors.push('Question text too short');
  }
  if (!Array.isArray(question.options) || question.options.length !== 4) {
    errors.push('Question must have exactly 4 options');
  }
  if (typeof question.correctAnswer !== 'number' || question.correctAnswer < 0 || question.correctAnswer > 3) {
    errors.push('Invalid correct answer index');
  }
  if (question.options.some(opt => !opt || opt.length < 1)) {
    errors.push('All options must have text');
  }
  
  return {
    valid: errors.length === 0,
    errors: errors
  };
}

/**
 * Calculate star rating
 */
function calculateStars(percentage) {
  const thresholds = getConfig('SCORING.STAR_THRESHOLDS', []);
  for (let threshold of thresholds) {
    if (percentage >= threshold.min) {
      return threshold;
    }
  }
  return thresholds[thresholds.length - 1];
}

/**
 * Format time display
 */
function formatTimeSpent(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return minutes > 0 
    ? `${minutes}m ${secs}s` 
    : `${secs}s`;
}

/**
 * Get score color class
 */
function getScoreColorClass(percentage) {
  const high = getConfig('TEACHER.HIGH_SCORE_THRESHOLD', 80);
  const mid = getConfig('TEACHER.MID_SCORE_THRESHOLD', 50);
  
  if (percentage >= high) return 'score-high';
  if (percentage >= mid) return 'score-mid';
  return 'score-low';
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = KnowledgeRunConfig;
}
