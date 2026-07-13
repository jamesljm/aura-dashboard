// ==========================================================================
// AURA DASHBOARD: CORE WORKSPACE LOGIC
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initClock();
  initQuotes();
  initPomodoro();
  initNotes();
  initGitHubExplorer();
});

/* ==========================================================================
   1. Live Clock & Dynamic Greetings
   ========================================================================== */
function initClock() {
  const clockTime = document.getElementById('clock-time');
  const clockDate = document.getElementById('clock-date');
  const greetingText = document.getElementById('greeting-text');

  function updateClock() {
    const now = new Date();
    
    // Time
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;
    
    clockTime.textContent = `${hours}:${minutes}:${seconds}`;

    // Date
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    clockDate.textContent = now.toLocaleDateString('en-US', options);

    // Dynamic Greeting based on time
    const currentHour = now.getHours();
    let greeting = 'Welcome';
    if (currentHour < 12) {
      greeting = 'Good morning 🌅';
    } else if (currentHour < 18) {
      greeting = 'Good afternoon ☀️';
    } else if (currentHour < 22) {
      greeting = 'Good evening 🌌';
    } else {
      greeting = 'Working late? 🌙';
    }
    
    greetingText.textContent = `${greeting}, Developer`;
  }

  updateClock();
  setInterval(updateClock, 1000);
}

/* ==========================================================================
   2. Tech & Creator Quotes Widget
   ========================================================================== */
const CREATOR_QUOTES = [
  "\"The best way to predict the future is to invent it.\" — Alan Kay",
  "\"Simplicity is key to excellence.\" — Edsger W. Dijkstra",
  "\"First, solve the problem. Then, write the code.\" — John Johnson",
  "\"Make it work, make it right, make it fast.\" — Kent Beck",
  "\"Before software can be reusable it first has to be usable.\" — Ralph Johnson",
  "\"Code is like humor. When you have to explain it, it’s bad.\" — Cory House",
  "\"Talk is cheap. Show me the code.\" — Linus Torvalds",
  "\"Programming isn't about what you know; it's about what you can figure out.\" — Chris Pine"
];

function initQuotes() {
  const quoteText = document.getElementById('quote-text');
  const randomIndex = Math.floor(Math.random() * CREATOR_QUOTES.length);
  quoteText.textContent = CREATOR_QUOTES[randomIndex];
}

/* ==========================================================================
   3. Pomodoro Focus Timer Widget
   ========================================================================== */
function initPomodoro() {
  const minDisplay = document.getElementById('timer-minutes');
  const secDisplay = document.getElementById('timer-seconds');
  const btnStart = document.getElementById('timer-start');
  const btnReset = document.getElementById('timer-reset');
  const modeFocus = document.getElementById('mode-focus');
  const modeBreak = document.getElementById('mode-break');

  let timerId = null;
  let timeLeft = 25 * 60; // 25 minutes default
  let isRunning = false;
  let currentMode = 'focus'; // 'focus' or 'break'

  const TIMES = {
    focus: 25 * 60,
    break: 5 * 60
  };

  function updateDisplay() {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    minDisplay.textContent = mins < 10 ? '0' + mins : mins;
    secDisplay.textContent = secs < 10 ? '0' + secs : secs;
  }

  function startTimer() {
    if (isRunning) return;
    isRunning = true;
    btnStart.textContent = 'Pause';
    btnStart.classList.add('btn-secondary');
    btnStart.classList.remove('btn-primary');

    timerId = setInterval(() => {
      timeLeft--;
      updateDisplay();

      if (timeLeft <= 0) {
        clearInterval(timerId);
        timerId = null;
        isRunning = false;
        btnStart.textContent = 'Start';
        btnStart.classList.remove('btn-secondary');
        btnStart.classList.add('btn-primary');
        
        // Play subtle sound notification if supported
        try {
          const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          const osc = audioCtx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5 note
          osc.connect(audioCtx.destination);
          osc.start();
          osc.stop(audioCtx.currentTime + 0.15);
        } catch (e) {
          // Audio Context blocked or not supported
        }

        // Toggle Mode automatically
        switchMode(currentMode === 'focus' ? 'break' : 'focus');
      }
    }, 1000);
  }

  function pauseTimer() {
    clearInterval(timerId);
    timerId = null;
    isRunning = false;
    btnStart.textContent = 'Start';
    btnStart.classList.remove('btn-secondary');
    btnStart.classList.add('btn-primary');
  }

  function resetTimer() {
    pauseTimer();
    timeLeft = TIMES[currentMode];
    updateDisplay();
  }

  function switchMode(newMode) {
    pauseTimer();
    currentMode = newMode;
    
    if (currentMode === 'focus') {
      modeFocus.classList.add('active');
      modeBreak.classList.remove('active');
    } else {
      modeBreak.classList.add('active');
      modeFocus.classList.remove('active');
    }
    
    timeLeft = TIMES[currentMode];
    updateDisplay();
  }

  btnStart.addEventListener('click', () => {
    if (isRunning) {
      pauseTimer();
    } else {
      startTimer();
    }
  });

  btnReset.addEventListener('click', resetTimer);

  modeFocus.addEventListener('click', () => switchMode('focus'));
  modeBreak.addEventListener('click', () => switchMode('break'));

  // Initial draw
  updateDisplay();
}

/* ==========================================================================
   4. Scratchpad Widget (localStorage)
   ========================================================================== */
function initNotes() {
  const notesArea = document.getElementById('notes-area');
  const clearBtn = document.getElementById('clear-notes');
  const charCount = document.getElementById('char-count');

  // Load saved notes
  const savedNotes = localStorage.getItem('aura_notes') || '';
  notesArea.value = savedNotes;
  updateCounts();

  function updateCounts() {
    const text = notesArea.value;
    charCount.textContent = `${text.length} characters`;
  }

  notesArea.addEventListener('input', () => {
    localStorage.setItem('aura_notes', notesArea.value);
    updateCounts();
  });

  clearBtn.addEventListener('click', () => {
    if (confirm('Clear scratchpad content?')) {
      notesArea.value = '';
      localStorage.removeItem('aura_notes');
      updateCounts();
    }
  });
}

/* ==========================================================================
   5. GitHub Profile Explorer Widget
   ========================================================================== */
function initGitHubExplorer() {
  const usernameInput = document.getElementById('github-username');
  const searchBtn = document.getElementById('github-search-btn');
  const resultContainer = document.getElementById('github-result');

  async function fetchGitHubProfile(username) {
    if (!username.trim()) return;

    resultContainer.innerHTML = '<div class="spinner"></div>';

    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('User not found');
        } else {
          throw new Error('API limits reached or server error');
        }
      }
      const data = await response.json();
      renderProfile(data);
    } catch (error) {
      resultContainer.innerHTML = `<p class="github-error">Error: ${error.message}</p>`;
    }
  }

  function renderProfile(user) {
    const name = user.name || user.login;
    const bio = user.bio || 'This developer has no bio.';
    const blogLink = user.blog ? `<a href="${user.blog.startsWith('http') ? user.blog : 'https://' + user.blog}" target="_blank" class="github-link">🔗 Website</a>` : '';

    resultContainer.innerHTML = `
      <div class="github-profile">
        <div class="github-profile-header">
          <img src="${user.avatar_url}" alt="${name}" class="github-avatar">
          <div class="github-meta">
            <span class="github-name">${name}</span>
            <span class="github-login">@${user.login}</span>
          </div>
        </div>
        <p class="github-bio">${bio}</p>
        <div class="github-stats">
          <div class="stat-item">
            <span class="stat-val">${user.public_repos}</span>
            <span class="stat-lbl">Repos</span>
          </div>
          <div class="stat-item">
            <span class="stat-val">${user.followers}</span>
            <span class="stat-lbl">Followers</span>
          </div>
          <div class="stat-item">
            <span class="stat-val">${user.following}</span>
            <span class="stat-lbl">Following</span>
          </div>
        </div>
        <div style="display: flex; gap: 15px; align-items: center; margin-top: 5px;">
          <a href="${user.html_url}" target="_blank" class="github-link">🐙 View Profile</a>
          ${blogLink}
        </div>
      </div>
    `;
  }

  searchBtn.addEventListener('click', () => {
    fetchGitHubProfile(usernameInput.value);
  });

  usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      fetchGitHubProfile(usernameInput.value);
    }
  });

  // Initial search load
  if (usernameInput.value) {
    fetchGitHubProfile(usernameInput.value);
  }
}
