/* CRICSCORE PRO - APPLICATION ENGINE */

// Application State
let state = {
  teams: {
    team1: { name: "Titans", players: [] },
    team2: { name: "Warriors", players: [] }
  },
  toss: {
    winner: null,      // 'team1' | 'team2'
    decision: null     // 'bat' | 'bowl'
  },
  innings: [
    // Innings 1 and Innings 2 will be initialized here
  ],
  currentInningsIndex: 0,
  status: 'setup',     // 'setup' | 'toss' | 'active' | 'completed'
  history: []          // History stack for Undo
};

// DOM Elements
const elements = {
  // Theme Toggle
  themeToggle: document.getElementById('theme-toggle'),
  resetMatchBtn: document.getElementById('reset-match-btn'),

  // Screens
  setupScreen: document.getElementById('setup-screen'),
  tossScreen: document.getElementById('toss-screen'),
  matchScreen: document.getElementById('match-screen'),
  summaryScreen: document.getElementById('summary-screen'),

  // Setup Form
  setupForm: document.getElementById('setup-form'),
  team1NameInput: document.getElementById('team1-name'),
  team2NameInput: document.getElementById('team2-name'),
  team1PlayersInputs: document.getElementById('team1-players-inputs'),
  team2PlayersInputs: document.getElementById('team2-players-inputs'),
  startTossBtn: document.getElementById('start-toss-btn'),

  // Toss Screen Elements
  tossTeam1Label: document.getElementById('toss-team1-label'),
  tossTeam2Label: document.getElementById('toss-team2-label'),
  tossTeam1Card: document.getElementById('toss-team1'),
  tossTeam2Card: document.getElementById('toss-team2'),
  autoTossBtn: document.getElementById('auto-toss-btn'),
  tossAnimation: document.getElementById('toss-animation'),
  tossResultText: document.getElementById('toss-result-text'),
  tossDecisionContainer: document.getElementById('toss-decision-container'),
  tossDecisionStatement: document.getElementById('toss-decision-statement'),
  startMatchAction: document.getElementById('start-match-action'),
  startMatchBtn: document.getElementById('start-match-btn'),

  // Match Screen Dashboard
  superOverBanner: document.getElementById('super-over-banner'),
  liveBattingTeam: document.getElementById('live-batting-team'),
  liveInningsNum: document.getElementById('live-innings-num'),
  liveScore: document.getElementById('live-score'),
  liveOvers: document.getElementById('live-overs'),
  liveCrr: document.getElementById('live-crr'),
  liveRrr: document.getElementById('live-rrr'),
  liveRrrContainer: document.getElementById('live-rrr-container'),
  liveTarget: document.getElementById('live-target'),
  liveTargetContainer: document.getElementById('live-target-container'),
  liveRunsNeeded: document.getElementById('live-runs-needed'),

  // Batsman Table
  strikerRow: document.getElementById('striker-row'),
  strikerName: document.getElementById('striker-name'),
  strikerRuns: document.getElementById('striker-runs'),
  strikerBalls: document.getElementById('striker-balls'),
  striker4s: document.getElementById('striker-4s'),
  striker6s: document.getElementById('striker-6s'),
  strikerSr: document.getElementById('striker-sr'),

  nonstrikerRow: document.getElementById('nonstriker-row'),
  nonstrikerName: document.getElementById('nonstriker-name'),
  nonstrikerRuns: document.getElementById('nonstriker-runs'),
  nonstrikerBalls: document.getElementById('nonstriker-balls'),
  nonstriker4s: document.getElementById('nonstriker-4s'),
  nonstriker6s: document.getElementById('nonstriker-6s'),
  nonstrikerSr: document.getElementById('nonstriker-sr'),
  livePartnershipRuns: document.getElementById('live-partnership-runs'),
  livePartnershipBalls: document.getElementById('live-partnership-balls'),

  // Bowler Table
  bowlerName: document.getElementById('bowler-name'),
  bowlerOvers: document.getElementById('bowler-overs'),
  bowlerMaidens: document.getElementById('bowler-maidens'),
  bowlerRuns: document.getElementById('bowler-runs'),
  bowlerWickets: document.getElementById('bowler-wickets'),
  bowlerEcon: document.getElementById('bowler-econ'),
  liveExtrasTotal: document.getElementById('live-extras-total'),
  liveExtrasWides: document.getElementById('live-extras-wides'),
  liveExtrasNoballs: document.getElementById('live-extras-noballs'),

  // Timeline
  ballsTimelineList: document.getElementById('balls-timeline-list'),

  // Scoring controls
  scoreButtons: document.querySelectorAll('.btn-score'),
  wideBtn: document.getElementById('wide-btn'),
  noballBtn: document.getElementById('noball-btn'),
  wicketBtn: document.getElementById('wicket-btn'),
  undoBtn: document.getElementById('undo-btn'),
  endInningsEarlyBtn: document.getElementById('end-innings-early-btn'),

  // Scorecard Preview
  innings1PreviewCard: document.getElementById('innings1-preview-card'),
  toggleI1Preview: document.getElementById('toggle-i1-preview'),
  i1PreviewContent: document.getElementById('i1-preview-content'),

  // Modals
  wicketModal: document.getElementById('wicket-modal'),
  wicketForm: document.getElementById('wicket-form'),
  wicketTypeSelect: document.getElementById('wicket-type'),
  wicketBatsmanSelect: document.getElementById('wicket-batsman'),
  wicketFielderInput: document.getElementById('wicket-fielder'),
  fielderGroup: document.getElementById('fielder-group'),
  confirmWicketBtn: document.getElementById('confirm-wicket-btn'),

  noballModal: document.getElementById('noball-modal'),

  batsmanModal: document.getElementById('batsman-modal'),
  incomingBatsmenList: document.getElementById('incoming-batsmen-list'),

  bowlerModal: document.getElementById('bowler-modal'),
  nextBowlerList: document.getElementById('next-bowler-list'),

  // Summary Screen Elements
  winnerHeadline: document.getElementById('winner-headline'),
  winnerDetail: document.getElementById('winner-detail'),
  motmName: document.getElementById('motm-name'),
  motmStats: document.getElementById('motm-stats'),
  downloadScorecardBtn: document.getElementById('download-scorecard-btn'),
  shareSummaryBtn: document.getElementById('share-summary-btn'),
  newMatchBtn: document.getElementById('new-match-btn'),

  summaryI1Team: document.getElementById('summary-i1-team'),
  summaryI1Score: document.getElementById('summary-i1-score'),
  summaryI1Batting: document.getElementById('summary-i1-batting').querySelector('tbody'),
  summaryI1Extras: document.getElementById('summary-i1-extras'),
  summaryI1Total: document.getElementById('summary-i1-total'),
  summaryI1Fow: document.getElementById('summary-i1-fow'),
  summaryI1Bowling: document.getElementById('summary-i1-bowling').querySelector('tbody'),

  summaryI2Team: document.getElementById('summary-i2-team'),
  summaryI2Score: document.getElementById('summary-i2-score'),
  summaryI2Batting: document.getElementById('summary-i2-batting').querySelector('tbody'),
  summaryI2Extras: document.getElementById('summary-i2-extras'),
  summaryI2Total: document.getElementById('summary-i2-total'),
  summaryI2Fow: document.getElementById('summary-i2-fow'),
  summaryI2Bowling: document.getElementById('summary-i2-bowling').querySelector('tbody'),

  toastContainer: document.getElementById('toast-container')
};

// Constant configurations
const TOTAL_PLAYERS = 11;
const MATCH_OVERS = 10;

// Initialize app when DOM is ready
window.addEventListener('DOMContentLoaded', () => {
  initTheme();
  generatePlayerInputs();
  loadMatchState();
  setupEventListeners();
});

// Theme Management
function initTheme() {
  const savedTheme = localStorage.getItem('cricscore_theme') || 'dark';
  setTheme(savedTheme);

  elements.themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });
}

function setTheme(theme) {
  if (theme === 'dark') {
    document.body.classList.remove('light-theme');
    document.body.classList.add('dark-theme');
  } else {
    document.body.classList.remove('dark-theme');
    document.body.classList.add('light-theme');
  }
  localStorage.setItem('cricscore_theme', theme);
}

// Toast notification
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerText = message;
  
  // Icon
  let icon = '📢';
  if (type === 'error') icon = '❌';
  if (type === 'info') icon = 'ℹ️';
  if (type === 'warning') icon = '⚠️';
  toast.innerHTML = `<span style="font-size: 1.1rem;">${icon}</span> <span>${message}</span>`;

  elements.toastContainer.appendChild(toast);

  // Auto-remove toast after animation finishes
  setTimeout(() => {
    toast.remove();
  }, 3500);
}

// Generate Player Inputs in Setup Form
function generatePlayerInputs() {
  elements.team1PlayersInputs.innerHTML = '';
  elements.team2PlayersInputs.innerHTML = '';

  const defaultTeam1Players = [
    "A. Finch", "D. Warner", "S. Smith", "G. Maxwell", "M. Stoinis", 
    "M. Wade", "A. Agar", "P. Cummins", "M. Starc", "A. Zampa", "J. Hazlewood"
  ];
  
  const defaultTeam2Players = [
    "J. Buttler", "J. Roy", "D. Malan", "J. Bairstow", "E. Morgan", 
    "L. Livingstone", "M. Ali", "C. Woakes", "C. Jordan", "A. Rashid", "M. Wood"
  ];

  for (let i = 1; i <= TOTAL_PLAYERS; i++) {
    // Team 1 input
    const row1 = document.createElement('div');
    row1.className = 'player-input-row';
    row1.innerHTML = `
      <span class="player-num">${i}.</span>
      <input type="text" id="t1-p${i}" value="${defaultTeam1Players[i-1]}" required placeholder="Player ${i} Name">
    `;
    elements.team1PlayersInputs.appendChild(row1);

    // Team 2 input
    const row2 = document.createElement('div');
    row2.className = 'player-input-row';
    row2.innerHTML = `
      <span class="player-num">${i}.</span>
      <input type="text" id="t2-p${i}" value="${defaultTeam2Players[i-1]}" required placeholder="Player ${i} Name">
    `;
    elements.team2PlayersInputs.appendChild(row2);
  }
}

// Push current state to undo history stack
function pushHistory() {
  // Deep clone state (excluding history stack to avoid circular references and huge size)
  const clone = JSON.parse(JSON.stringify({
    teams: state.teams,
    toss: state.toss,
    innings: state.innings,
    currentInningsIndex: state.currentInningsIndex,
    status: state.status
  }));
  
  state.history.push(clone);
  
  // Cap history at 15 items
  if (state.history.length > 15) {
    state.history.shift();
  }
}

// Save state to Local Storage
function saveMatchState() {
  const serialized = JSON.stringify({
    teams: state.teams,
    toss: state.toss,
    innings: state.innings,
    currentInningsIndex: state.currentInningsIndex,
    status: state.status
  });
  localStorage.setItem('cricscore_match_state', serialized);
}

// Load state from Local Storage
function loadMatchState() {
  const saved = localStorage.getItem('cricscore_match_state');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      state.teams = parsed.teams;
      state.toss = parsed.toss;
      state.innings = parsed.innings;
      state.currentInningsIndex = parsed.currentInningsIndex;
      state.status = parsed.status;
      state.history = []; // Reset history on load

      showToast("Restored match from local storage", "info");
      renderScreen();
      if (state.status !== 'setup') {
        elements.resetMatchBtn.style.display = 'block';
      }
    } catch (e) {
      console.error("Error loading match state", e);
      resetState();
    }
  } else {
    resetState();
  }
}

// Reset state
function resetState() {
  state = {
    teams: {
      team1: { name: "Titans", players: [] },
      team2: { name: "Warriors", players: [] }
    },
    toss: { winner: null, decision: null },
    innings: [],
    currentInningsIndex: 0,
    status: 'setup',
    history: []
  };
  localStorage.removeItem('cricscore_match_state');
  elements.resetMatchBtn.style.display = 'none';
  renderScreen();
}

// Helper: Get decimal representation of overs
function getOversDecimal(balls) {
  return `${Math.floor(balls / 6)}.${balls % 6}`;
}

// Helper: Format decimal overs for math (e.g. 1.2 overs -> 1 + 2/6 = 1.333 overs)
function getOversForCalculation(balls) {
  return Math.floor(balls / 6) + (balls % 6) / 6;
}

// Helper: Calculate economy
function calculateEconomy(runs, balls) {
  const overs = getOversForCalculation(balls);
  if (overs === 0) return "0.00";
  return (runs / overs).toFixed(2);
}

// Helper: Calculate strike rate
function calculateStrikeRate(runs, balls) {
  if (balls === 0) return "0.00";
  return ((runs / balls) * 100).toFixed(2);
}

// Check if Super Over Mode (5th Over) is currently active
// Active if legal balls in current innings >= 24 and < 30
function checkSuperOverActive() {
  if (state.status !== 'active') return false;
  const currentInnings = state.innings[state.currentInningsIndex];
  return currentInnings && currentInnings.balls >= 24 && currentInnings.balls < 30;
}

// Initialize Innings
function initInnings(inningsIdx) {
  let battingTeam, bowlingTeam;
  
  if (inningsIdx === 0) {
    // Innings 1 batting team based on toss
    const tossWinner = state.toss.winner;
    const tossDecision = state.toss.decision;
    
    if (tossWinner === 'team1') {
      if (tossDecision === 'bat') {
        battingTeam = 'team1';
        bowlingTeam = 'team2';
      } else {
        battingTeam = 'team2';
        bowlingTeam = 'team1';
      }
    } else {
      if (tossDecision === 'bat') {
        battingTeam = 'team2';
        bowlingTeam = 'team1';
      } else {
        battingTeam = 'team1';
        bowlingTeam = 'team2';
      }
    }
  } else {
    // Innings 2 is reverse of Innings 1
    battingTeam = state.innings[0].bowlingTeam;
    bowlingTeam = state.innings[0].battingTeam;
  }

  // Initialize player stats structures
  const battingPlayers = state.teams[battingTeam].players.map(name => ({
    name: name,
    bat: { runs: 0, balls: 0, fours: 0, sixes: 0, status: 'dnb', howOut: '' },
    bowl: { balls: 0, maidens: 0, runs: 0, wickets: 0, currentOverRuns: 0 },
    field: { catches: 0, stumpings: 0, runouts: 0 }
  }));

  const bowlingPlayers = state.teams[bowlingTeam].players.map(name => ({
    name: name,
    bat: { runs: 0, balls: 0, fours: 0, sixes: 0, status: 'dnb', howOut: '' },
    bowl: { balls: 0, maidens: 0, runs: 0, wickets: 0, currentOverRuns: 0 },
    field: { catches: 0, stumpings: 0, runouts: 0 }
  }));

  // Create innings record
  state.innings[inningsIdx] = {
    battingTeam: battingTeam,
    bowlingTeam: bowlingTeam,
    score: 0,
    wickets: 0,
    balls: 0, // legal balls bowled
    extras: { wides: 0, noballs: 0, penalty: 0 }, // penalty tracks negative wicket scores
    battingPlayers: battingPlayers,
    bowlingPlayers: bowlingPlayers,
    strikerIdx: 0,
    nonStrikerIdx: 1,
    bowlerIdx: 0, // Default opening bowler is first player of bowling team
    ballByBall: [], // array of objects { text, runs, isLegal, isWicket }
    oversHistory: [],
    fallOfWickets: [],
    currentPartnership: { runs: 0, balls: 0, bat1Idx: 0, bat2Idx: 1 },
    currentOverLegalBalls: 0,
    currentOverRuns: 0
  };

  // Set initial batsmen status
  state.innings[inningsIdx].battingPlayers[0].bat.status = 'batting';
  state.innings[inningsIdx].battingPlayers[1].bat.status = 'batting';
}

// Transition match screens based on state.status
function renderScreen() {
  // Hide all screens first
  elements.setupScreen.classList.add('hidden');
  elements.tossScreen.classList.add('hidden');
  elements.matchScreen.classList.add('hidden');
  elements.summaryScreen.classList.add('hidden');

  if (state.status === 'setup') {
    elements.setupScreen.classList.remove('hidden');
    elements.resetMatchBtn.style.display = 'none';
  } else if (state.status === 'toss') {
    elements.tossScreen.classList.remove('hidden');
    elements.resetMatchBtn.style.display = 'block';
    renderTossScreen();
  } else if (state.status === 'active') {
    elements.matchScreen.classList.remove('hidden');
    elements.resetMatchBtn.style.display = 'block';
    renderDashboard();
  } else if (state.status === 'completed') {
    elements.summaryScreen.classList.remove('hidden');
    elements.resetMatchBtn.style.display = 'block';
    renderSummaryScreen();
  }
}

// RENDER TOSS SCREEN
function renderTossScreen() {
  elements.tossTeam1Label.innerText = state.teams.team1.name;
  elements.tossTeam2Label.innerText = state.teams.team2.name;

  elements.tossTeam1Card.classList.remove('striker-highlight');
  elements.tossTeam2Card.classList.remove('striker-highlight');
  elements.tossDecisionContainer.classList.add('hidden');
  elements.startMatchAction.classList.add('hidden');
  elements.tossResultText.classList.add('hidden');

  if (state.toss.winner) {
    const winnerTeam = state.toss.winner;
    const winnerLabel = state.teams[winnerTeam].name;
    
    if (winnerTeam === 'team1') {
      elements.tossTeam1Card.classList.add('striker-highlight');
    } else {
      elements.tossTeam2Card.classList.add('striker-highlight');
    }
    
    elements.tossResultText.innerText = `🎉 ${winnerLabel} won the Toss!`;
    elements.tossResultText.classList.remove('hidden');
    
    elements.tossDecisionStatement.innerText = `${winnerLabel} won the toss. Choose their decision:`;
    elements.tossDecisionContainer.classList.remove('hidden');

    if (state.toss.decision) {
      elements.tossDecisionStatement.innerText = `${winnerLabel} won the toss and elected to ${state.toss.decision.toUpperCase()} first.`;
      elements.startMatchAction.classList.remove('hidden');
    }
  }
}

// RENDER LIVE DASHBOARD
function renderDashboard() {
  const currentInnings = state.innings[state.currentInningsIndex];
  if (!currentInnings) return;

  const isSuperOver = checkSuperOverActive();

  // Super Over Banner
  if (isSuperOver) {
    elements.superOverBanner.classList.remove('hidden');
  } else {
    elements.superOverBanner.classList.add('hidden');
  }

  // Header Team & Score
  const battingTeamName = state.teams[currentInnings.battingTeam].name;
  elements.liveBattingTeam.innerText = battingTeamName;
  elements.liveInningsNum.innerText = `Innings ${state.currentInningsIndex + 1}`;
  elements.liveScore.innerText = `${currentInnings.score}/${currentInnings.wickets}`;
  elements.liveOvers.innerText = `(${getOversDecimal(currentInnings.balls)} / 10.0 Overs)`;

  // Run Rates
  const crr = calculateEconomy(currentInnings.score, currentInnings.balls);
  elements.liveCrr.innerText = crr;

  // Innings 2 specifics (Target & RRR)
  if (state.currentInningsIndex === 1) {
    const target = state.innings[0].score + 1;
    elements.liveTargetContainer.classList.remove('hidden');
    elements.liveTarget.innerText = target;
    elements.liveRrrContainer.classList.remove('hidden');

    const runsNeeded = target - currentInnings.score;
    const ballsRemaining = 60 - currentInnings.balls;
    
    if (ballsRemaining > 0) {
      const rrr = ((runsNeeded / ballsRemaining) * 6).toFixed(2);
      elements.liveRrr.innerText = rrr;
      elements.liveRunsNeeded.innerText = `Need ${runsNeeded} runs off ${ballsRemaining} balls`;
      elements.liveRunsNeeded.classList.remove('hidden');
    } else {
      elements.liveRrr.innerText = "N/A";
      elements.liveRunsNeeded.innerText = "";
      elements.liveRunsNeeded.classList.add('hidden');
    }
  } else {
    elements.liveTargetContainer.classList.add('hidden');
    elements.liveRrrContainer.classList.add('hidden');
  }

  // Striker & Non-Striker
  const striker = currentInnings.battingPlayers[currentInnings.strikerIdx];
  const nonStriker = currentInnings.battingPlayers[currentInnings.nonStrikerIdx];

  if (striker) {
    elements.strikerName.innerText = striker.name;
    elements.strikerRuns.innerText = striker.bat.runs;
    elements.strikerBalls.innerText = striker.bat.balls;
    elements.striker4s.innerText = striker.bat.fours;
    elements.striker6s.innerText = striker.bat.sixes;
    elements.strikerSr.innerText = calculateStrikeRate(striker.bat.runs, striker.bat.balls);
  }

  if (nonStriker) {
    elements.nonnonstrikerLabel = nonStriker.name; // prevent override issue
    elements.nonstrikerName.innerText = nonStriker.name;
    elements.nonstrikerRuns.innerText = nonStriker.bat.runs;
    elements.nonstrikerBalls.innerText = nonStriker.bat.balls;
    elements.nonstriker4s.innerText = nonStriker.bat.fours;
    elements.nonstriker6s.innerText = nonStriker.bat.sixes;
    elements.nonstrikerSr.innerText = calculateStrikeRate(nonStriker.bat.runs, nonStriker.bat.balls);
  }

  // Partnership
  elements.livePartnershipRuns.innerText = currentInnings.currentPartnership.runs;
  elements.livePartnershipBalls.innerText = currentInnings.currentPartnership.balls;

  // Bowler
  const bowler = currentInnings.bowlingPlayers[currentInnings.bowlerIdx];
  if (bowler) {
    elements.bowlerName.innerText = bowler.name;
    elements.bowlerOvers.innerText = getOversDecimal(bowler.bowl.balls);
    elements.bowlerMaidens.innerText = bowler.bowl.maidens;
    elements.bowlerRuns.innerText = bowler.bowl.runs;
    elements.bowlerWickets.innerText = bowler.bowl.wickets;
    elements.bowlerEcon.innerText = calculateEconomy(bowler.bowl.runs, bowler.bowl.balls);
  }

  // Extras
  const totalExtras = currentInnings.extras.wides + currentInnings.extras.noballs;
  elements.liveExtrasTotal.innerText = totalExtras;
  elements.liveExtrasWides.innerText = currentInnings.extras.wides;
  elements.liveExtrasNoballs.innerText = currentInnings.extras.noballs;

  // Over timeline
  renderTimelineList(currentInnings.ballByBall);

  // Innings 1 Scorecard summary during Innings 2
  if (state.currentInningsIndex === 1) {
    elements.innings1PreviewCard.classList.remove('hidden');
    renderInnings1Preview();
  } else {
    elements.innings1PreviewCard.classList.add('hidden');
  }

  // Disable keypad buttons if match over or not setup properly
  const isMatchComplete = state.status === 'completed';
  elements.scoreButtons.forEach(btn => btn.disabled = isMatchComplete);
  elements.wideBtn.disabled = isMatchComplete;
  elements.noballBtn.disabled = isMatchComplete;
  elements.wicketBtn.disabled = isMatchComplete;
}

// RENDER TIMELINE OF THE CURRENT OVER
function renderTimelineList(deliveries) {
  elements.timelineGroup = elements.ballsTimelineList;
  elements.timelineGroup.innerHTML = '';
  
  // Slice deliveries for the current over
  // A bowler's over ends when currentOverLegalBalls reaches 6. 
  // We can track deliveries since the last over break
  const currentInnings = state.innings[state.currentInningsIndex];
  const lastOverIndex = currentInnings.oversHistory.length * 6; // approximate legal ball marker
  
  // Find all deliveries in the current over
  // We scan the ballByBall array backwards until we hit the balls belonging to previous completed overs
  let currentOverDeliveries = [];
  let legalBallsCount = 0;
  for (let i = deliveries.length - 1; i >= 0; i--) {
    const delivery = deliveries[i];
    currentOverDeliveries.unshift(delivery);
    if (delivery.isLegal) {
      legalBallsCount++;
    }
    if (legalBallsCount === currentInnings.currentOverLegalBalls && delivery.isLegal) {
      // We found the start of the current over, but wait, there could be illegal balls before the first legal ball of the over.
      // So we scan backwards from this index to grab any starting illegal deliveries of the current over
      let scanIdx = i - 1;
      while (scanIdx >= 0 && !deliveries[scanIdx].isLegal) {
        currentOverDeliveries.unshift(deliveries[scanIdx]);
        scanIdx--;
      }
      break;
    }
  }

  if (currentOverDeliveries.length === 0) {
    const placeholder = document.createElement('span');
    placeholder.innerText = 'Start of over';
    placeholder.style.color = 'var(--color-text-muted)';
    placeholder.style.fontSize = '0.85rem';
    elements.timelineGroup.appendChild(placeholder);
    return;
  }

  currentOverDeliveries.forEach(del => {
    const ballCircle = document.createElement('div');
    let runClass = '';
    
    if (del.isWicket) {
      runClass = 'wicket-fell';
    } else if (del.text.includes('Wd')) {
      runClass = 'extra-wd';
    } else if (del.text.includes('Nb')) {
      runClass = 'extra-nb';
    } else {
      // Standard runs. We parse base run or doubled run
      const runVal = del.runs;
      if (runVal === 0) runClass = 'run-0';
      else if (runVal <= 3) runClass = 'run-1';
      else if (runVal === 4 || runVal === 8) runClass = 'run-4';
      else if (runVal === 6 || runVal === 12) runClass = 'run-6';
    }
    
    ballCircle.className = `ball-circle ${runClass}`;
    ballCircle.innerText = del.text;
    elements.timelineGroup.appendChild(ballCircle);
  });
}

// INNINGS 1 PREVIEW ACCORDION
function renderInnings1Preview() {
  const i1 = state.innings[0];
  const i1Team = state.teams[i1.battingTeam].name;
  
  let html = `
    <div style="display:flex; justify-content:space-between; margin-bottom:1rem; border-bottom:1px dashed var(--color-border); padding-bottom:0.5rem;">
      <strong>${i1Team} Scorecard</strong>
      <strong style="color:var(--color-primary)">${i1.score}/${i1.wickets} (${getOversDecimal(i1.balls)} overs)</strong>
    </div>
    <table class="report-table">
      <thead>
        <tr>
          <th>Batsman</th>
          <th>Out</th>
          <th class="centered">Runs</th>
          <th class="centered">Balls</th>
        </tr>
      </thead>
      <tbody>
  `;

  i1.battingPlayers.forEach(p => {
    if (p.bat.status !== 'dnb') {
      const outText = p.bat.status === 'batting' ? 'not out' : p.bat.howOut;
      html += `
        <tr>
          <td>${p.name}</td>
          <td style="color:var(--color-text-muted); font-size:0.75rem;">${outText}</td>
          <td class="centered">${p.bat.runs}</td>
          <td class="centered">${p.bat.balls}</td>
        </tr>
      `;
    }
  });

  html += `
      </tbody>
    </table>
  `;
  
  elements.i1PreviewContent.innerHTML = html;
}

// RENDER SUMMARY / SCORECARD REPORT
function renderSummaryScreen() {
  const i1 = state.innings[0];
  const i2 = state.innings[1];
  if (!i1 || !i2) return;

  const i1TeamName = state.teams[i1.battingTeam].name;
  const i2TeamName = state.teams[i2.battingTeam].name;

  // Headline & Details
  elements.summaryI1Team.innerText = `${i1TeamName} Innings`;
  elements.summaryI1Score.innerText = `${i1.score}/${i1.wickets} (${getOversDecimal(i1.balls)} Overs)`;
  elements.summaryI1Total.innerText = `${i1.score}/${i1.wickets} (${getOversDecimal(i1.balls)} Overs)`;

  elements.summaryI2Team.innerText = `${i2TeamName} Innings`;
  elements.summaryI2Score.innerText = `${i2.score}/${i2.wickets} (${getOversDecimal(i2.balls)} Overs)`;
  elements.summaryI2Total.innerText = `${i2.score}/${i2.wickets} (${getOversDecimal(i2.balls)} Overs)`;

  // Match Result winner text
  let winnerText = "";
  let detailText = "";
  if (i2.score > i1.score) {
    const margin = 10 - i2.wickets;
    winnerText = `${i2TeamName} Won the Match!`;
    detailText = `${i2TeamName} won by ${margin} wicket${margin > 1 ? 's' : ''}`;
  } else if (i1.score > i2.score) {
    const margin = i1.score - i2.score;
    winnerText = `${i1TeamName} Won the Match!`;
    detailText = `${i1TeamName} won by ${margin} run${margin > 1 ? 's' : ''}`;
  } else {
    winnerText = "Match Tied!";
    detailText = `Both teams scored ${i1.score} runs.`;
  }

  elements.winnerHeadline.innerText = winnerText;
  elements.winnerDetail.innerText = detailText;

  // Render player performance score for Man of the Match
  let bestPlayer = null;
  let bestScore = -999;
  let bestStatsText = "";

  // Helper to evaluate points
  function evaluatePlayerPoints(p) {
    const battingPoints = p.bat.runs * 1 + p.bat.fours * 1 + p.bat.sixes * 2;
    const bowlingPoints = p.bowl.wickets * 25 + p.bowl.maidens * 15 - p.bowl.runs * 0.25;
    const fieldingPoints = p.field.catches * 10 + p.field.stumpings * 15 + p.field.runouts * 10;
    return battingPoints + bowlingPoints + fieldingPoints;
  }

  // Scan Team 1
  i1.battingPlayers.forEach(p => {
    const score = evaluatePlayerPoints(p);
    if (score > bestScore) {
      bestScore = score;
      bestPlayer = p.name;
      const batStr = p.bat.balls > 0 ? `${p.bat.runs} runs (${p.bat.balls}b)` : "";
      const bowlStr = p.bowl.balls > 0 ? `${p.bowl.wickets} wkts (${getOversDecimal(p.bowl.balls)}ov)` : "";
      const fieldStr = (p.field.catches + p.field.stumpings + p.field.runouts) > 0 ? `${p.field.catches}c / ${p.field.stumpings}st` : "";
      bestStatsText = [batStr, bowlStr, fieldStr].filter(Boolean).join(" & ");
    }
  });

  // Scan Team 2
  i2.battingPlayers.forEach(p => {
    const score = evaluatePlayerPoints(p);
    if (score > bestScore) {
      bestScore = score;
      bestPlayer = p.name;
      const batStr = p.bat.balls > 0 ? `${p.bat.runs} runs (${p.bat.balls}b)` : "";
      const bowlStr = p.bowl.balls > 0 ? `${p.bowl.wickets} wkts (${getOversDecimal(p.bowl.balls)}ov)` : "";
      const fieldStr = (p.field.catches + p.field.stumpings + p.field.runouts) > 0 ? `${p.field.catches}c / ${p.field.stumpings}st` : "";
      bestStatsText = [batStr, bowlStr, fieldStr].filter(Boolean).join(" & ");
    }
  });

  elements.motmName.innerText = bestPlayer || "N/A";
  elements.motmStats.innerText = bestStatsText || "Great overall team effort";

  // Build Innings Tables
  buildScorecardTables(i1, elements.summaryI1Batting, elements.summaryI1Bowling, elements.summaryI1Extras, elements.summaryI1Fow);
  buildScorecardTables(i2, elements.summaryI2Batting, elements.summaryI2Bowling, elements.summaryI2Extras, elements.summaryI2Fow);
}

// BUILD INDIVIDUAL TABLES FOR SCORECARD SUMMARY
function buildScorecardTables(innings, batTbody, bowlTbody, extrasContainer, fowContainer) {
  // Batting table
  batTbody.innerHTML = '';
  innings.battingPlayers.forEach(p => {
    if (p.bat.status !== 'dnb') {
      const row = document.createElement('tr');
      const outDesc = p.bat.status === 'batting' ? '<strong>not out</strong>' : p.bat.howOut;
      row.innerHTML = `
        <td><strong>${p.name}</strong></td>
        <td style="color:var(--color-text-secondary); font-size:0.8rem;">${outDesc}</td>
        <td class="centered"><strong>${p.bat.runs}</strong></td>
        <td class="centered">${p.bat.balls}</td>
        <td class="centered">${p.bat.fours}</td>
        <td class="centered">${p.bat.sixes}</td>
        <td class="centered">${calculateStrikeRate(p.bat.runs, p.bat.balls)}</td>
      `;
      batTbody.appendChild(row);
    }
  });

  // Did not bat list
  const dnbList = innings.battingPlayers.filter(p => p.bat.status === 'dnb').map(p => p.name);
  if (dnbList.length > 0) {
    const dnbRow = document.createElement('tr');
    dnbRow.innerHTML = `
      <td colspan="7" style="color:var(--color-text-muted); font-size:0.8rem; padding:0.5rem 0.25rem;">
        <strong>Did Not Bat:</strong> ${dnbList.join(', ')}
      </td>
    `;
    batTbody.appendChild(dnbRow);
  }

  // Extras
  const extrasTotal = innings.extras.wides + innings.extras.noballs;
  extrasContainer.innerHTML = `<strong>${extrasTotal}</strong> (Wd: ${innings.extras.wides}, Nb: ${innings.extras.noballs})`;

  // Fall of wickets
  if (innings.fallOfWickets.length > 0) {
    fowContainer.innerText = innings.fallOfWickets.map(w => `${w.wicketNum}-${w.score} (${w.batsmanOut}, ${w.overs} ov)`).join(', ');
  } else {
    fowContainer.innerText = 'None';
  }

  // Bowling table
  bowlTbody.innerHTML = '';
  innings.bowlingPlayers.forEach(p => {
    if (p.bowl.balls > 0) {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td><strong>${p.name}</strong></td>
        <td class="centered">${getOversDecimal(p.bowl.balls)}</td>
        <td class="centered">${p.bowl.maidens}</td>
        <td class="centered">${p.bowl.runs}</td>
        <td class="centered"><strong>${p.bowl.wickets}</strong></td>
        <td class="centered">${calculateEconomy(p.bowl.runs, p.bowl.balls)}</td>
      `;
      bowlTbody.appendChild(row);
    }
  });
}

// EVENT LISTENERS REGISTER
function setupEventListeners() {
  
  // RESET MATCH
  elements.resetMatchBtn.addEventListener('click', () => {
    if (confirm("Are you sure you want to reset the current match? All score progress will be lost.")) {
      resetState();
      showToast("Match has been reset successfully", "info");
    }
  });

  // SETUP FORM SUBMISSION
  elements.setupForm.addEventListener('submit', () => {
    pushHistory();
    state.teams.team1.name = elements.team1NameInput.value.trim() || "Team 1";
    state.teams.team2.name = elements.team2NameInput.value.trim() || "Team 2";

    state.teams.team1.players = [];
    state.teams.team2.players = [];

    for (let i = 1; i <= TOTAL_PLAYERS; i++) {
      const p1 = document.getElementById(`t1-p${i}`).value.trim() || `T1 Player ${i}`;
      const p2 = document.getElementById(`t2-p${i}`).value.trim() || `T2 Player ${i}`;
      state.teams.team1.players.push(p1);
      state.teams.team2.players.push(p2);
    }

    state.status = 'toss';
    saveMatchState();
    renderScreen();
    showToast("Rosters registered! Proceeding to Toss selection.");
  });

  // SELECT TOSS WINNER
  document.querySelectorAll('.select-toss-winner-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      pushHistory();
      const teamKey = e.target.getAttribute('data-team');
      state.toss.winner = teamKey;
      state.toss.decision = null; // Reset decision on new toss winner
      saveMatchState();
      renderScreen();
      showToast(`${state.teams[teamKey].name} selected as Toss Winner.`);
    });
  });

  // AUTO TOSS SELECTOR
  elements.autoTossBtn.addEventListener('click', () => {
    pushHistory();
    elements.autoTossBtn.disabled = true;
    elements.tossAnimation.classList.remove('hidden');
    elements.tossResultText.classList.add('hidden');
    elements.tossDecisionContainer.classList.add('hidden');
    
    // Simulate coin flip
    setTimeout(() => {
      const winner = Math.random() < 0.5 ? 'team1' : 'team2';
      state.toss.winner = winner;
      state.toss.decision = null;
      elements.autoTossBtn.disabled = false;
      elements.tossAnimation.classList.add('hidden');
      
      saveMatchState();
      renderScreen();
      showToast(`Coin flipped! Winner is ${state.teams[winner].name}`);
    }, 1200);
  });

  // TOSS DECISION
  document.querySelectorAll('.select-decision-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      pushHistory();
      const decision = e.target.getAttribute('data-decision');
      state.toss.decision = decision;
      saveMatchState();
      renderScreen();
      showToast(`${state.teams[state.toss.winner].name} decided to ${decision.toUpperCase()} first.`);
    });
  });

  // START MATCH INNINGS 1
  elements.startMatchBtn.addEventListener('click', () => {
    pushHistory();
    state.status = 'active';
    state.currentInningsIndex = 0;
    initInnings(0);
    saveMatchState();
    renderScreen();
    showToast("Match started! Innings 1 is LIVE.");
  });

  // STANDARD RUN KEYPAD ACTIONS
  elements.scoreButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const runsVal = parseInt(e.target.getAttribute('data-value'));
      handleStandardRuns(runsVal);
    });
  });

  // EXTRAS - WIDE
  elements.wideBtn.addEventListener('click', () => {
    handleWideBall();
  });

  // EXTRAS - NO BALL
  elements.noballBtn.addEventListener('click', () => {
    // Open No ball modal to choose bat runs
    elements.noballModal.classList.remove('hidden');
  });

  // NO BALL RUNS CONFIRMATION
  document.querySelectorAll('.noball-run-select').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const batRuns = parseInt(e.target.getAttribute('data-runs'));
      elements.noballModal.classList.add('hidden');
      handleNoBall(batRuns);
    });
  });

  // DISMISSAL - WICKET
  elements.wicketBtn.addEventListener('click', () => {
    // Populate batsmen drop down with active striker/nonstriker
    const currentInnings = state.innings[state.currentInningsIndex];
    const striker = currentInnings.battingPlayers[currentInnings.strikerIdx];
    const nonStriker = currentInnings.battingPlayers[currentInnings.nonStrikerIdx];
    
    elements.wicketBatsmanSelect.innerHTML = `
      <option value="${currentInnings.strikerIdx}">${striker.name} (Striker)</option>
      <option value="${currentInnings.nonStrikerIdx}">${nonStriker.name} (Non-Striker)</option>
    `;
    
    elements.wicketFielderInput.value = '';
    elements.wicketModal.classList.remove('hidden');
  });

  // TOGGLE FIELDER INPUT DYNAMICALLY IN WICKET MODAL
  elements.wicketTypeSelect.addEventListener('change', (e) => {
    const val = e.target.value;
    if (val === 'caught' || val === 'runout' || val === 'stumped') {
      elements.fielderGroup.classList.remove('hidden');
    } else {
      elements.fielderGroup.classList.add('hidden');
    }
  });

  // CONFIRM WICKET
  elements.wicketForm.addEventListener('submit', () => {
    const wicketType = elements.wicketTypeSelect.value;
    const batsmanIdx = parseInt(elements.wicketBatsmanSelect.value);
    const fielderName = elements.wicketFielderInput.value.trim();

    elements.wicketModal.classList.add('hidden');
    handleWicket(wicketType, batsmanIdx, fielderName);
  });

  // CLOSE MODALS BUTTON
  document.querySelectorAll('.closeModalBtn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Find parent modal
      const modal = e.target.closest('.modal');
      if (modal) {
        modal.classList.add('hidden');
      }
    });
  });

  // UNDO LAST ACTION
  elements.undoBtn.addEventListener('click', () => {
    if (state.history.length > 0) {
      const previousState = state.history.pop();
      state.teams = previousState.teams;
      state.toss = previousState.toss;
      state.innings = previousState.innings;
      state.currentInningsIndex = previousState.currentInningsIndex;
      state.status = previousState.status;

      saveMatchState();
      renderScreen();
      showToast("Undid last scoring event", "info");
    } else {
      showToast("Nothing to undo", "warning");
    }
  });

  // END INNINGS EARLY (DECLARE)
  elements.endInningsEarlyBtn.addEventListener('click', () => {
    if (confirm("Are you sure you want to end this innings early?")) {
      endInnings();
    }
  });

  // COLLAPSIBLE PREVIEW CARD
  elements.toggleI1Preview.addEventListener('click', () => {
    const icon = elements.toggleI1Preview.querySelector('.collapse-icon');
    elements.i1PreviewContent.classList.toggle('hidden');
    icon.classList.toggle('collapsed');
  });

  // PRINT / DOWNLOAD
  elements.downloadScorecardBtn.addEventListener('click', () => {
    showToast("Tip: Select 'Save as PDF' to download the scorecard.", "info");
    window.print();
  });

  // SHARE SUMMARY
  elements.shareSummaryBtn.addEventListener('click', () => {
    const i1 = state.innings[0];
    const i2 = state.innings[1];
    const i1Team = state.teams[i1.battingTeam].name;
    const i2Team = state.teams[i2.battingTeam].name;

    let result = "";
    if (i2.score > i1.score) {
      result = `${i2Team} won by ${10 - i2.wickets} wickets`;
    } else if (i1.score > i2.score) {
      result = `${i1Team} won by ${i1.score - i2.score} runs`;
    } else {
      result = "Match Tied!";
    }

    const shareText = `🏏 CricScore Pro Match Summary 🏏\n${i1Team} vs ${i2Team} (10-Overs Super Over Match)\n\n` +
      `First Innings: ${i1Team} - ${i1.score}/${i1.wickets} (${getOversDecimal(i1.balls)} ov)\n` +
      `Second Innings: ${i2Team} - ${i2.score}/${i2.wickets} (${getOversDecimal(i2.balls)} ov)\n\n` +
      `Result: ${result}\n🏆 MOTM: ${elements.motmName.innerText} (${elements.motmStats.innerText})\n\nScored on CricScore Pro.`;

    navigator.clipboard.writeText(shareText).then(() => {
      showToast("Summary copied to clipboard! Share it with your friends.", "success");
    }).catch(err => {
      showToast("Could not copy summary to clipboard", "error");
    });
  });

  // NEW MATCH
  elements.newMatchBtn.addEventListener('click', () => {
    resetState();
  });
}

// SCORING LOGIC - STANDARD RUNS
function handleStandardRuns(baseRuns) {
  pushHistory();
  const currentInnings = state.innings[state.currentInningsIndex];
  const isSuperOver = checkSuperOverActive();

  // Run Calculations
  const scoreRuns = isSuperOver ? baseRuns * 2 : baseRuns;

  const striker = currentInnings.battingPlayers[currentInnings.strikerIdx];
  const bowler = currentInnings.bowlingPlayers[currentInnings.bowlerIdx];

  // 1. Update Batsman runs & balls faced
  striker.bat.runs += scoreRuns;
  striker.bat.balls += 1;
  if (baseRuns === 4) striker.bat.fours += 1;
  if (baseRuns === 6) striker.bat.sixes += 1;

  // 2. Update Bowler runs conceded & balls bowled
  bowler.bowl.runs += scoreRuns;
  bowler.bowl.balls += 1;
  currentInnings.currentOverRuns += scoreRuns;

  // 3. Update Partnership
  currentInnings.currentPartnership.runs += scoreRuns;
  currentInnings.currentPartnership.balls += 1;

  // 4. Update Team Score & total legal balls
  currentInnings.score += scoreRuns;
  currentInnings.balls += 1;
  currentInnings.currentOverLegalBalls += 1;

  // Timeline representation
  currentInnings.ballByBall.push({
    text: scoreRuns.toString(),
    runs: scoreRuns,
    isLegal: true,
    isWicket: false
  });

  // Strike Rotation: odd physical runs swap ends
  if (baseRuns === 1 || baseRuns === 3) {
    swapStrike();
  }

  // Check Innings/Match Complete first, then Check Over Completion
  if (checkMatchEndCondition()) {
    return;
  }

  checkOverCompletion();
}

// SCORING LOGIC - WIDE BALL
function handleWideBall() {
  pushHistory();
  const currentInnings = state.innings[state.currentInningsIndex];
  const isSuperOver = checkSuperOverActive();

  const extraRuns = isSuperOver ? 2 : 1;
  const bowler = currentInnings.bowlingPlayers[currentInnings.bowlerIdx];

  // 1. Update extras
  currentInnings.extras.wides += extraRuns;

  // 2. Update Bowler
  bowler.bowl.runs += extraRuns;
  currentInnings.currentOverRuns += extraRuns;

  // 3. Update Partnership
  currentInnings.currentPartnership.runs += extraRuns;

  // 4. Update Team Score (but NOT legal ball count)
  currentInnings.score += extraRuns;

  // Timeline
  currentInnings.ballByBall.push({
    text: `Wd${extraRuns > 1 ? '+' + extraRuns : ''}`,
    runs: extraRuns,
    isLegal: false,
    isWicket: false
  });

  if (checkMatchEndCondition()) return;

  saveMatchState();
  renderDashboard();
}

// SCORING LOGIC - NO BALL
function handleNoBall(runsOffBat) {
  pushHistory();
  const currentInnings = state.innings[state.currentInningsIndex];
  const isSuperOver = checkSuperOverActive();

  const nbExtra = isSuperOver ? 2 : 1;
  const batRuns = isSuperOver ? runsOffBat * 2 : runsOffBat;
  const totalRuns = nbExtra + batRuns;

  const striker = currentInnings.battingPlayers[currentInnings.strikerIdx];
  const bowler = currentInnings.bowlingPlayers[currentInnings.bowlerIdx];

  // 1. Update Batsman
  striker.bat.runs += batRuns;
  striker.bat.balls += 1;
  if (runsOffBat === 4) striker.bat.fours += 1;
  if (runsOffBat === 6) striker.bat.sixes += 1;

  // 2. Update extras
  currentInnings.extras.noballs += nbExtra;

  // 3. Update Bowler
  bowler.bowl.runs += totalRuns;
  currentInnings.currentOverRuns += totalRuns;

  // 4. Update Partnership
  currentInnings.currentPartnership.runs += totalRuns;
  currentInnings.currentPartnership.balls += 1;

  // 5. Update Team Score (but NOT legal ball count)
  currentInnings.score += totalRuns;

  // Timeline representation
  const timelineText = `Nb${batRuns > 0 ? '+' + batRuns : ''}`;
  currentInnings.ballByBall.push({
    text: timelineText,
    runs: totalRuns,
    isLegal: false,
    isWicket: false
  });

  // Strike Rotation based on physical runs ran
  if (runsOffBat === 1 || runsOffBat === 3) {
    swapStrike();
  }

  if (checkMatchEndCondition()) return;

  saveMatchState();
  renderDashboard();
}

// SCORING LOGIC - WICKET / DISMISSAL
function handleWicket(wicketType, batsmanIdx, fielderName) {
  pushHistory();
  const currentInnings = state.innings[state.currentInningsIndex];
  const isSuperOver = checkSuperOverActive();

  const striker = currentInnings.battingPlayers[currentInnings.strikerIdx];
  const nonStriker = currentInnings.battingPlayers[currentInnings.nonStrikerIdx];
  const bowler = currentInnings.bowlingPlayers[currentInnings.bowlerIdx];

  const outBatsman = currentInnings.battingPlayers[batsmanIdx];

  // 1. Apply Super Over score penalty
  if (isSuperOver) {
    currentInnings.score -= 10;
    currentInnings.extras.penalty -= 10;
  }

  // 2. Update Wickets
  currentInnings.wickets += 1;

  // 3. Mark Out Batsman status
  outBatsman.bat.status = 'out';

  // 4. Update Bowler Wickets
  if (wicketType !== 'runout') {
    bowler.bowl.wickets += 1;
  }

  // 5. Credit Fielder
  if (fielderName) {
    const fielderObj = currentInnings.bowlingPlayers.find(p => p.name.toLowerCase() === fielderName.toLowerCase());
    if (fielderObj) {
      if (wicketType === 'caught') fielderObj.field.catches += 1;
      if (wicketType === 'stumped') fielderObj.field.stumpings += 1;
      if (wicketType === 'runout') fielderObj.field.runouts += 1;
    }
  }

  // 6. Construct dismissal text
  let howOut = "";
  const fldText = fielderName ? ` ${fielderName}` : " fielder";
  if (wicketType === 'bowled') {
    howOut = `b ${bowler.name}`;
  } else if (wicketType === 'caught') {
    if (fielderName.toLowerCase() === bowler.name.toLowerCase()) {
      howOut = `c & b ${bowler.name}`;
    } else {
      howOut = `c${fldText} b ${bowler.name}`;
    }
  } else if (wicketType === 'lbw') {
    howOut = `lbw b ${bowler.name}`;
  } else if (wicketType === 'stumped') {
    howOut = `st${fldText} b ${bowler.name}`;
  } else if (wicketType === 'hitwicket') {
    howOut = `hit wicket b ${bowler.name}`;
  } else if (wicketType === 'runout') {
    howOut = `run out (${fielderName || 'direct'})`;
  }
  outBatsman.bat.howOut = howOut;

  // 7. Update Fall of Wickets
  currentInnings.fallOfWickets.push({
    wicketNum: currentInnings.wickets,
    score: currentInnings.score,
    overs: getOversDecimal(currentInnings.balls + 1), // represent approximate over index
    batsmanOut: outBatsman.name
  });

  // 8. Wickets count as legal ball bowled, striker faced the delivery
  striker.bat.balls += 1;
  bowler.bowl.balls += 1;
  currentInnings.balls += 1;
  currentInnings.currentOverLegalBalls += 1;

  // Save current partnership to list, start new empty partnership
  // We can track history of partnerships in a list if needed (already saved in scorecard details FOW)
  currentInnings.currentPartnership.balls += 1;
  
  // Timeline entry
  currentInnings.ballByBall.push({
    text: isSuperOver ? 'W (-10)' : 'W',
    runs: isSuperOver ? -10 : 0,
    isLegal: true,
    isWicket: true
  });

  // Check Innings End Condition (10 wickets down)
  if (currentInnings.wickets === 10) {
    endInnings();
    return;
  }

  // Check Match End Condition (during 2nd innings)
  if (checkMatchEndCondition()) return;

  // If match continues, prompt to select new batsman
  promptNewBatsman(batsmanIdx);
}

// TRIGGER BATSMAN MODAL SELECTOR
function promptNewBatsman(batsmanOutIdx) {
  const currentInnings = state.innings[state.currentInningsIndex];
  elements.incomingBatsmenList.innerHTML = '';

  // Get players who have not batted yet
  const dnbPlayers = currentInnings.battingPlayers
    .map((p, idx) => ({ ...p, originalIdx: idx }))
    .filter(p => p.bat.status === 'dnb');

  if (dnbPlayers.length === 0) {
    // Should theoretically not happen as 10 wickets ends the innings, leaving 1 batsman, but safety check
    endInnings();
    return;
  }

  dnbPlayers.forEach(p => {
    const item = document.createElement('div');
    item.className = 'player-select-item';
    item.innerHTML = `
      <span class="player-select-item-name">${p.name}</span>
      <span class="player-select-item-stats">DNB</span>
    `;
    item.addEventListener('click', () => {
      // Set new batsman
      elements.batsmanModal.classList.add('hidden');
      setNewBatsman(batsmanOutIdx, p.originalIdx);
    });
    elements.incomingBatsmenList.appendChild(item);
  });

  elements.batsmanModal.classList.remove('hidden');
}

function setNewBatsman(batsmanOutIdx, incomingIdx) {
  const currentInnings = state.innings[state.currentInningsIndex];
  
  // Set incoming batsman status
  currentInnings.battingPlayers[incomingIdx].bat.status = 'batting';

  // Replace out batsman slot
  if (currentInnings.strikerIdx === batsmanOutIdx) {
    currentInnings.strikerIdx = incomingIdx;
  } else {
    currentInnings.nonStrikerIdx = incomingIdx;
  }

  // Reset partnership
  currentInnings.currentPartnership = {
    runs: 0,
    balls: 0,
    bat1Idx: currentInnings.strikerIdx,
    bat2Idx: currentInnings.nonStrikerIdx
  };

  showToast(`Batsman ${currentInnings.battingPlayers[incomingIdx].name} is now on strike`);

  // After batsman enters, check if over completes
  checkOverCompletion();
}

// CHECK OVER COMPLETION
function checkOverCompletion() {
  const currentInnings = state.innings[state.currentInningsIndex];
  if (!currentInnings) return;

  // An over ends when currentOverLegalBalls reaches 6
  if (currentInnings.currentOverLegalBalls === 6) {
    const bowler = currentInnings.bowlingPlayers[currentInnings.bowlerIdx];
    
    // Check if Maiden Over
    // Maiden: 0 runs conceded in current over
    let isMaiden = currentInnings.currentOverRuns === 0;
    if (isMaiden) {
      bowler.bowl.maidens += 1;
      showToast(`⭐ Maiden Over bowled by ${bowler.name}!`, "info");
    }

    // Save over history details
    currentInnings.oversHistory.push({
      overNumber: currentInnings.oversHistory.length + 1,
      bowlerName: bowler.name,
      runs: currentInnings.currentOverRuns,
      isMaiden: isMaiden
    });

    // Reset current over run tracker
    currentInnings.currentOverRuns = 0;
    currentInnings.currentOverLegalBalls = 0;

    // Rotate strike at end of over
    swapStrike();

    // Check if match/innings ends (10 overs complete)
    if (currentInnings.balls >= 60) {
      endInnings();
      return;
    }

    // Prompt to select new bowler
    promptNewBowler();
  } else {
    saveMatchState();
    renderDashboard();
  }
}

// TRIGGER BOWLER MODAL SELECTOR
function promptNewBowler() {
  const currentInnings = state.innings[state.currentInningsIndex];
  elements.nextBowlerList.innerHTML = '';

  const bowlersList = currentInnings.bowlingPlayers
    .map((p, idx) => ({ ...p, originalIdx: idx }));

  bowlersList.forEach(p => {
    // Current bowler cannot bowl consecutive overs
    if (p.originalIdx === currentInnings.bowlerIdx) return;

    const item = document.createElement('div');
    item.className = 'player-select-item';
    item.innerHTML = `
      <span class="player-select-item-name">${p.name}</span>
      <span class="player-select-item-stats">Econ: ${calculateEconomy(p.bowl.runs, p.bowl.balls)} | Wkts: ${p.bowl.wickets}</span>
    `;
    item.addEventListener('click', () => {
      elements.bowlerModal.classList.add('hidden');
      setNewBowler(p.originalIdx);
    });
    elements.nextBowlerList.appendChild(item);
  });

  elements.bowlerModal.classList.remove('hidden');
}

function setNewBowler(bowlerIdx) {
  const currentInnings = state.innings[state.currentInningsIndex];
  currentInnings.bowlerIdx = bowlerIdx;
  
  const bowlerName = currentInnings.bowlingPlayers[bowlerIdx].name;
  showToast(`${bowlerName} is ready to bowl the new over.`);

  saveMatchState();
  renderDashboard();
}

// UTILITIES SCORING FUNCTIONS
function swapStrike() {
  const currentInnings = state.innings[state.currentInningsIndex];
  const temp = currentInnings.strikerIdx;
  currentInnings.strikerIdx = currentInnings.nonStrikerIdx;
  currentInnings.nonStrikerIdx = temp;
}

// CHECK INNINGS 2 MATCH WIN CONDITION
function checkMatchEndCondition() {
  if (state.status !== 'active') return false;
  if (state.currentInningsIndex !== 1) return false; // Only checks during Innings 2

  const i1 = state.innings[0];
  const i2 = state.innings[1];
  const target = i1.score + 1;

  if (i2.score >= target) {
    // Innings 2 score exceeds target, batting team second wins!
    endMatch();
    return true;
  }
  return false;
}

// END INNINGS
function endInnings() {
  const currentInnings = state.innings[state.currentInningsIndex];
  showToast(`Innings ${state.currentInningsIndex + 1} completed! Total Score: ${currentInnings.score}/${currentInnings.wickets}`);

  if (state.currentInningsIndex === 0) {
    // Transition to Innings 2
    state.currentInningsIndex = 1;
    initInnings(1);
    saveMatchState();
    renderDashboard();
    
    const target = state.innings[0].score + 1;
    alert(`Innings 1 Complete!\n${state.teams[state.innings[0].battingTeam].name} scored ${state.innings[0].score} runs.\n${state.teams[state.innings[1].battingTeam].name} needs ${target} runs from 10 overs to win.`);
  } else {
    // Innings 2 complete, end match
    endMatch();
  }
}

// END MATCH
function endMatch() {
  state.status = 'completed';
  saveMatchState();
  renderScreen();
  showToast("Match completed! View summary report below.", "info");
}
