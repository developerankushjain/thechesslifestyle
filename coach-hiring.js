const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xvzjjenb';
const PASS_THRESHOLD = 2;

const EXAM_QUESTIONS = [
  {
    id: 'q1',
    badge: 'Terminology Challenge · 1 of 5',
    title: 'A student asks: "Coach, what is the exact difference between Deflection and Attraction?"',
    empathy: 'Great 1600+ coaches don\'t just spot tactics — they name them cleanly so kids remember the pattern. Which definition is technically accurate?',
    options: [
      'Deflection involves sacrificing a pawn; Attraction involves sacrificing a minor piece or Queen.',
      'Deflection forces an overloaded defender AWAY from a vital duty; Attraction lures an opponent\'s piece ONTO an unfavorable square.',
      'Deflection only applies in the middlegame; Attraction only applies in pawn endgames.',
      'Both terms refer to inserting a piece to block a ray between an enemy attacker and its target.'
    ],
    correctIndex: 1,
    explanation: 'Deflection pulls a defender away from what it protects (e.g., pulling a Queen off back-rank defense), whereas Attraction (Decoy) lures a piece—often the King—onto a square vulnerable to a fork, skewer, or mate.'
  },
  {
    id: 'q2',
    badge: 'Endgame Opposition · 2 of 5',
    title: 'Study this exact King & Pawn endgame. Under accurate play from both sides, what is the true evaluation?',
    empathy: 'Teaching endgames separates real coaches from blitz streamers. Take a slow breath and verify the key squares.',
    board: {
      caption: 'White: Ke4, Pawn e3 · Black: Ke6',
      pieces: { e4: 'K', e3: 'P', e6: 'k' }
    },
    options: [
      'White wins regardless of whose turn it is, because White\'s King is already ahead of the pawn.',
      'It is a theoretical draw regardless of whose turn it is, because Black occupies the e-file.',
      'It is a draw if White is to move, and a win for White if Black is to move.',
      'Black wins if White is to move by seizing either d5 or f5.'
    ],
    correctIndex: 2,
    explanation: 'Because White\'s King blocks e4, White has no spare pawn tempo. With White to move (1. Kf4 Kf6), Black holds direct opposition and draws. With Black to move (1...Kf6 2. Kd5!), White outflanks to reach the key squares and wins.'
  },
  {
    id: 'q3',
    badge: 'Tactical Combination · 3 of 5',
    title: 'White to move. Find the forced Mate in 3 sequence (Anastasia\'s Mate):',
    empathy: 'Classic tournament calculation: find the forcing Knight check that cuts off escape before opening the h-file.',
    board: {
      caption: 'White to Move · Forced Mate in 3',
      pieces: {
        g1: 'K', e3: 'Q', h4: 'R', f5: 'N', a2: 'P', b2: 'P', f2: 'P', g2: 'P', h2: 'P',
        g8: 'k', b8: 'q', f8: 'r', a6: 'n', a7: 'p', b7: 'p', f7: 'p', g7: 'p', h7: 'p'
      }
    },
    options: [
      '1. Rxh7+ Kxh7 2. Qh3+ Kg6 3. Qxh6+',
      '1. Ne7+ Kh8 2. Rxh7+ Kxh7 3. Qh3#',
      '1. Qg3 g6 2. Nh6+ Kh8 3. Qh4',
      '1. Qh6 gxh6 2. Nxh6+ Kg7'
    ],
    correctIndex: 1,
    explanation: '1. Ne7+ forces 1...Kh8 (as f7 and f8 are occupied). Then 2. Rxh7+! Kxh7 forces the King to h7, and 3. Qh3# seals Anastasia\'s Mate with the Knight guarding g8 and g6.'
  },
  {
    id: 'q4',
    badge: 'Overloading & Back-Rank · 4 of 5',
    title: 'White to move. Avoid the back-rank trap and find the winning move:',
    empathy: 'Black\'s Queen on d7 is defending both Rc8 and Nd5. Calculate carefully before grabbing material!',
    board: {
      caption: 'White to Move · Find the Winning Move',
      pieces: {
        g1: 'K', d3: 'Q', c1: 'R', g2: 'B', a2: 'P', b2: 'P', f2: 'P', h2: 'P',
        g8: 'k', d7: 'q', c8: 'r', d5: 'n', a7: 'p', b7: 'p', f7: 'p', g7: 'p', h7: 'p'
      }
    },
    options: [
      '1. Bxd5? — immediately winning the Knight',
      '1. Qxd5? — trading Queens and Knights favorably',
      '1. Rxc8+! — deflecting the overloaded Queen before taking on d5',
      '1. Qh7+ — forcing the Black King out into the open'
    ],
    correctIndex: 2,
    explanation: '1. Bxd5?? blunders into 1...Rxc1+! winning White\'s Rook/game, and 1. Qxd5?? simply drops the Queen. Playing 1. Rxc8+! forces 1...Qxc8 (deflecting the overloaded Queen off d5), after which 2. Bxd5 wins a full Knight cleanly.'
  },
  {
    id: 'q5',
    badge: 'Tactical Vocabulary · 5 of 5',
    title: 'Your Bishop is completely trapped and guaranteed to fall next turn. Before losing it, you play Bxh7+ (sacrificing it into a guarded pawn) to wreck the enemy King safety before it dies. What is this motif called?',
    empathy: 'Last question! Almost at the finish line—trust your tournament instincts.',
    options: [
      'Prophylaxis',
      'Clearance Sacrifice',
      'Triangulation',
      'Desperado'
    ],
    correctIndex: 3,
    explanation: 'A Desperado is a doomed piece that "sells its life as dearly as possible" by capturing material or damaging the opponent\'s structure before being captured.'
  }
];

function drawVectorPiece(piece, x, y, sq) {
  const type = piece.toUpperCase();
  const isWhite = piece === type;
  const fill = isWhite ? '#ffffff' : '#111827';
  const stroke = isWhite ? '#0f172a' : '#f8fafc';
  const detail = isWhite ? '#0f172a' : '#e2e8f0';
  const scale = sq / 45;
  const tx = x;
  const ty = y;
  let paths = '';

  if (type === 'P') {
    paths = `<path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>`;
  } else if (type === 'R') {
    paths = `
      <g fill="${fill}" stroke="${stroke}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/>
        <path d="M34 14l-3 3H14l-3-3"/>
        <path d="M31 17v12.5H14V17"/>
        <path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/>
        <path d="M11 14h23" fill="none" stroke="${detail}"/>
      </g>`;
  } else if (type === 'N') {
    paths = `
      <g fill="${fill}" stroke="${stroke}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/>
        <path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/>
        <circle cx="15" cy="15.5" r="1.2" fill="${detail}" stroke="none"/>
      </g>`;
  } else if (type === 'B') {
    paths = `
      <g fill="${fill}" stroke="${stroke}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/>
        <path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/>
        <circle cx="22.5" cy="8" r="2.3"/>
        <path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" fill="none" stroke="${detail}"/>
      </g>`;
  } else if (type === 'Q') {
    paths = `
      <g fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="6" cy="12" r="2.2"/><circle cx="14" cy="9" r="2.2"/><circle cx="22.5" cy="8" r="2.2"/><circle cx="31" cy="9" r="2.2"/><circle cx="39" cy="12" r="2.2"/>
        <path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z"/>
        <path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/>
      </g>`;
  } else if (type === 'K') {
    paths = `
      <g fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22.5 11.63V6M20 8h5" fill="none" stroke="${stroke}" stroke-width="1.8"/>
        <path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/>
        <path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/>
        <path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" fill="none" stroke="${detail}"/>
      </g>`;
  }

  return `<g transform="translate(${tx}, ${ty}) scale(${scale})">${paths}</g>`;
}

function renderBoardSVG(board) {
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const sq = 40;
  const pad = 16;
  const size = sq * 8 + pad * 2;
  let cells = '';

  for (let r = 0; r < 8; r++) {
    const rankNum = 8 - r;
    for (let f = 0; f < 8; f++) {
      const coord = files[f] + rankNum;
      const isLight = (r + f) % 2 === 0;
      const x = pad + f * sq;
      const y = pad + r * sq;
      const fill = isLight ? '#fef3c7' : '#d97706';
      cells += `<rect x="${x}" y="${y}" width="${sq}" height="${sq}" fill="${fill}"/>`;

      const piece = board.pieces[coord];
      if (piece) {
        cells += drawVectorPiece(piece, x, y, sq);
      }
    }
    cells += `<text x="7" y="${pad + r * sq + 24}" font-size="10" font-weight="700" fill="#94a3b8" font-family="Inter,sans-serif">${rankNum}</text>`;
  }

  for (let f = 0; f < 8; f++) {
    cells += `<text x="${pad + f * sq + sq / 2}" y="${size - 4}" text-anchor="middle" font-size="10" font-weight="700" fill="#94a3b8" font-family="Inter,sans-serif">${files[f]}</text>`;
  }

  return `
    <div class="hire-board-box">
      <svg viewBox="0 0 ${size} ${size}" width="100%" style="display:block;border-radius:10px;background:#0f172a;" role="img" aria-label="${board.caption}">
        ${cells}
      </svg>
      <div class="hire-board-caption">${board.caption}</div>
    </div>
  `;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function initCoachHiring() {
  const root = document.getElementById('coach-hiring-app');
  if (!root) return;

  const state = {
    step: 0, // 0 = Welcome, 1..6 = Profile, 7..11 = 5 Exam Qs, 12 = Result
    fullName: '',
    hometown: '',
    qualificationLevel: '',
    qualificationDetail: '',
    platform: 'Chess.com',
    rating: '',
    profileHandle: '',
    experienceLevel: '',
    teachingNote: '',
    countryCode: '+91',
    customCountryCode: '',
    whatsapp: '',
    email: '',
    answers: {}, // { q1: idx, ... }
    submitting: false,
    submitError: '',
    submissionOk: false
  };

  const totalSteps = 11;

  function render() {
    const progressPct = state.step === 0 ? 0 : state.step >= 12 ? 100 : Math.round((state.step / totalSteps) * 100);
    const stageText = state.step === 0
      ? 'Part-Time Coach Assessment'
      : state.step <= 6
        ? 'Part 1 of 2 · Getting to Know You'
        : state.step <= 11
          ? 'Part 2 of 2 · Chess Knowledge Exam'
          : 'Assessment Complete';
    const counterText = state.step === 0
      ? 'Takes ~4 minutes'
      : state.step <= 11
        ? `Question ${state.step} of ${totalSteps}`
        : 'Submitted';

    let bodyHtml = '';

    if (state.step === 0) {
      bodyHtml = `
        <div class="hire-step-anim">
          <span class="hire-q-num">Warm Welcome &bull; Part-Time Opportunity</span>
          <h3 class="hire-q-title">Teach Chess Online for 10 Hrs/Week &amp; Earn &#x20B9;10,000 &ndash; &#x20B9;15,000/Month</h3>
          <p class="hire-empathy">Hey Coach! We built this short 2-part conversation because we value real chess understanding over formal resumes. Tell us a little about yourself in 6 quick steps, then answer <strong>5 challenging chess terminology &amp; tactics questions</strong>. Score <strong>2 or more</strong> and you'll immediately qualify for a 1-on-1 interview call.</p>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0.85rem;margin-bottom:1.5rem;">
            <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:1rem;">
              <strong style="color:#0f172a;display:block;margin-bottom:0.2rem;">1. Your Story (~90 sec)</strong>
              <span style="font-size:0.85rem;color:#64748b;">Hometown, studies, coaching background &amp; your 1600+ Chess.com / Lichess profile.</span>
            </div>
            <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:1rem;">
              <strong style="color:#0f172a;display:block;margin-bottom:0.2rem;">2. 5 Chess Challenges</strong>
              <span style="font-size:0.85rem;color:#64748b;">5 tough terminology &amp; tactical positions. Get at least 2/5 right for our interview shortlist!</span>
            </div>
          </div>
          <div class="hire-actions" style="border-top:none;padding-top:0;">
            <button type="button" class="hire-btn-next" id="hire-start-btn" style="margin-left:0;">Start 4-Min Application &rarr;</button>
          </div>
        </div>
      `;
    } else if (state.step === 1) {
      bodyHtml = `
        <div class="hire-step-anim">
          <span class="hire-q-num">Question 1 of 11 &middot; Profile</span>
          <h3 class="hire-q-title">First things first &mdash; what is your full name?</h3>
          <p class="hire-empathy">We address every mentor in our academy personally by name, never as a number.</p>
          <label class="hire-field-label" for="h-name">Full Name *</label>
          <input id="h-name" type="text" class="hire-input" placeholder="e.g., Aarav Sharma" value="${escapeHtml(state.fullName)}" autocomplete="name" />
          <div id="hire-step-err"></div>
          <div class="hire-actions">
            <button type="button" class="hire-btn-back" id="hire-back-btn">&larr; Back</button>
            <button type="button" class="hire-btn-next" id="hire-next-btn">Continue &rarr;</button>
          </div>
        </div>
      `;
    } else if (state.step === 2) {
      const firstName = state.fullName.trim().split(' ')[0] || 'Coach';
      bodyHtml = `
        <div class="hire-step-anim">
          <span class="hire-q-num">Question 2 of 11 &middot; Location</span>
          <h3 class="hire-q-title">Nice to meet you, ${escapeHtml(firstName)}! Where is your hometown / current city?</h3>
          <p class="hire-empathy">Whether you teach from a hostel room, a quiet hometown, or a metro city, all classes happen 100% online on flexible evening or weekend slots.</p>
          <label class="hire-field-label" for="h-hometown">Hometown &amp; Current City / State *</label>
          <input id="h-hometown" type="text" class="hire-input" placeholder="e.g., Jaipur, Rajasthan" value="${escapeHtml(state.hometown)}" />
          <div id="hire-step-err"></div>
          <div class="hire-actions">
            <button type="button" class="hire-btn-back" id="hire-back-btn">&larr; Back</button>
            <button type="button" class="hire-btn-next" id="hire-next-btn">Continue &rarr;</button>
          </div>
        </div>
      `;
    } else if (state.step === 3) {
      const qualChoices = [
        'Pursuing Bachelor\'s (College)',
        'Graduate (Bachelor\'s)',
        'Postgraduate / Master\'s',
        'Full-Time Chess Coach',
        'Other'
      ];
      bodyHtml = `
        <div class="hire-step-anim">
          <span class="hire-q-num">Question 3 of 11 &middot; Education</span>
          <h3 class="hire-q-title">What are you currently studying, or what is your highest qualification?</h3>
          <p class="hire-empathy">Many of our finest coaches balance engineering, commerce, or arts degrees alongside just 10 hours/week of teaching.</p>
          <div class="hire-chip-row">
            ${qualChoices.map(c => `<button type="button" class="hire-chip ${state.qualificationLevel === c ? 'selected' : ''}" data-qual="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}
          </div>
          <label class="hire-field-label" for="h-qual-detail">Degree / Stream / Institution *</label>
          <input id="h-qual-detail" type="text" class="hire-input" placeholder="e.g., B.Tech CSE 3rd Year, NIT Jaipur / B.Com Graduate" value="${escapeHtml(state.qualificationDetail)}" />
          <div id="hire-step-err"></div>
          <div class="hire-actions">
            <button type="button" class="hire-btn-back" id="hire-back-btn">&larr; Back</button>
            <button type="button" class="hire-btn-next" id="hire-next-btn">Continue &rarr;</button>
          </div>
        </div>
      `;
    } else if (state.step === 4) {
      const numR = parseInt(state.rating, 10);
      const hintClass = !state.rating ? '' : (!isNaN(numR) && numR >= 1600 ? 'good' : 'warn');
      const hintText = !state.rating ? '' : (!isNaN(numR) && numR >= 1600
        ? 'Awesome! Your rating clears our 1600+ coach benchmark. Kids love learning from strong online players.'
        : 'Heads up: we primarily shortlist coaches rated 1600+ on Chess.com or Lichess (Rapid/Blitz). Double-check your highest rating — you\'re still welcome to complete the challenge!');
      bodyHtml = `
        <div class="hire-step-anim">
          <span class="hire-q-num">Question 4 of 11 &middot; Rating (1600+ Target)</span>
          <h3 class="hire-q-title">What is your chess rating &amp; Chess.com / Lichess profile?</h3>
          <p class="hire-empathy">We look for passionate players rated <strong>1600+</strong> on Chess.com or Lichess.com. An official FIDE rating is wonderful, though never mandatory.</p>
          <div class="hire-field-grid">
            <div>
              <label class="hire-field-label" for="h-platform">Primary Platform *</label>
              <select id="h-platform" class="hire-select">
                <option value="Chess.com" ${state.platform === 'Chess.com' ? 'selected' : ''}>Chess.com</option>
                <option value="Lichess.com" ${state.platform === 'Lichess.com' ? 'selected' : ''}>Lichess.com</option>
                <option value="Both (Chess.com & Lichess)" ${state.platform === 'Both (Chess.com & Lichess)' ? 'selected' : ''}>Both (Chess.com &amp; Lichess)</option>
                <option value="FIDE + Online (1600+)" ${state.platform === 'FIDE + Online (1600+)' ? 'selected' : ''}>FIDE + Online (1600+)</option>
              </select>
            </div>
            <div>
              <label class="hire-field-label" for="h-rating">Current / Peak Rating *</label>
              <input id="h-rating" type="number" min="400" max="3500" class="hire-input" placeholder="e.g., 1750" value="${escapeHtml(state.rating)}" />
            </div>
          </div>
          <label class="hire-field-label" for="h-handle">Chess.com / Lichess Username or Profile URL *</label>
          <input id="h-handle" type="text" class="hire-input" placeholder="e.g., https://www.chess.com/member/yourname or lichess.org/@/yourname" value="${escapeHtml(state.profileHandle)}" />
          <div id="h-rating-hint" class="hire-rating-hint ${hintClass}">${hintText}</div>
          <div id="hire-step-err"></div>
          <div class="hire-actions">
            <button type="button" class="hire-btn-back" id="hire-back-btn">&larr; Back</button>
            <button type="button" class="hire-btn-next" id="hire-next-btn">Continue &rarr;</button>
          </div>
        </div>
      `;
    } else if (state.step === 5) {
      const expChoices = [
        'No formal coaching yet (eager to learn!)',
        'Helped friends / school club (< 1 year)',
        'Part-time / private coaching (1–2 years)',
        'Experienced academy coach (2+ years)'
      ];
      bodyHtml = `
        <div class="hire-step-anim">
          <span class="hire-q-num">Question 5 of 11 &middot; Coaching Journey</span>
          <h3 class="hire-q-title">Tell us about your chess coaching experience</h3>
          <p class="hire-empathy">Empathy &amp; patience with children matter more than years on paper. If you haven't taught formally yet, we mentor you on our proven Level 0&ndash;3 curriculum.</p>
          <div class="hire-chip-row">
            ${expChoices.map(e => `<button type="button" class="hire-chip ${state.experienceLevel === e ? 'selected' : ''}" data-exp="${escapeHtml(e)}">${escapeHtml(e)}</button>`).join('')}
          </div>
          <label class="hire-field-label" for="h-teach-note">Briefly share any coaching experience &mdash; OR how you'd explain a Knight move to a 6-year-old *</label>
          <textarea id="h-teach-note" rows="3" class="hire-textarea" placeholder="Write 1–2 thoughtful lines here...">${escapeHtml(state.teachingNote)}</textarea>
          <div id="hire-step-err"></div>
          <div class="hire-actions">
            <button type="button" class="hire-btn-back" id="hire-back-btn">&larr; Back</button>
            <button type="button" class="hire-btn-next" id="hire-next-btn">Continue &rarr;</button>
          </div>
        </div>
      `;
    } else if (state.step === 6) {
      bodyHtml = `
        <div class="hire-step-anim">
          <span class="hire-q-num">Question 6 of 11 &middot; Interview Contact</span>
          <h3 class="hire-q-title">Where should we reach you for the interview call?</h3>
          <p class="hire-empathy">Right after this step, you'll unlock the 5-question Chess Assessment. Score <strong>2/5 or higher</strong> and our team will contact you soon on WhatsApp &amp; Email.</p>
          <div class="hire-field-grid">
            <div>
              <label class="hire-field-label" for="h-wa">WhatsApp Number (with country code) *</label>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                <select id="h-cc" class="hire-select" style="width:110px;flex-shrink:0;">
                  <option value="+91" ${state.countryCode === '+91' ? 'selected' : ''}>&#x1F1EE;&#x1F1F3; +91</option>
                  <option value="+1" ${state.countryCode === '+1' ? 'selected' : ''}>&#x1F1FA;&#x1F1F8; +1</option>
                  <option value="+44" ${state.countryCode === '+44' ? 'selected' : ''}>&#x1F1EC;&#x1F1E7; +44</option>
                  <option value="+971" ${state.countryCode === '+971' ? 'selected' : ''}>&#x1F1E6;&#x1F1EA; +971</option>
                  <option value="+65" ${state.countryCode === '+65' ? 'selected' : ''}>&#x1F1F8;&#x1F1EC; +65</option>
                  <option value="Other" ${state.countryCode === 'Other' ? 'selected' : ''}>Other</option>
                </select>
                <input id="h-wa" type="tel" class="hire-input" style="flex:1;min-width:140px;" placeholder="98765 43210" value="${escapeHtml(state.whatsapp)}" />
                <input id="h-custom-cc" type="text" class="hire-input" style="display:${state.countryCode === 'Other' ? 'block' : 'none'};flex-basis:100%;margin-top:0.35rem;border-color:#f59e0b;background:#fffbeb;" placeholder="Enter Exact Country Code (e.g. +60, +49) *" value="${escapeHtml(state.customCountryCode)}" maxlength="12" />
              </div>
            </div>
            <div>
              <label class="hire-field-label" for="h-email">Email Address *</label>
              <input id="h-email" type="email" class="hire-input" placeholder="coach@example.com" value="${escapeHtml(state.email)}" autocomplete="email" />
            </div>
          </div>
          <div id="hire-step-err"></div>
          <div class="hire-actions">
            <button type="button" class="hire-btn-back" id="hire-back-btn">&larr; Back</button>
            <button type="button" class="hire-btn-next" id="hire-next-btn">Enter Chess Assessment &rarr;</button>
          </div>
        </div>
      `;
    } else if (state.step >= 7 && state.step <= 11) {
      const qIdx = state.step - 7;
      const q = EXAM_QUESTIONS[qIdx];
      const keys = ['A', 'B', 'C', 'D'];
      const chosen = state.answers[q.id];
      const isLast = state.step === 11;

      bodyHtml = `
        <div class="hire-step-anim">
          <span class="hire-q-num">Question ${state.step} of 11 &middot; ${q.badge}</span>
          <h3 class="hire-q-title">${escapeHtml(q.title)}</h3>
          <p class="hire-empathy">${escapeHtml(q.empathy)}</p>
          <div class="hire-exam-grid ${q.board ? 'with-board' : ''}">
            ${q.board ? renderBoardSVG(q.board) : ''}
            <div class="hire-options">
              ${q.options.map((opt, idx) => `
                <button type="button" class="hire-opt-btn ${chosen === idx ? 'selected' : ''}" data-opt="${idx}">
                  <span class="hire-opt-key">${keys[idx]}</span>
                  <span>${escapeHtml(opt)}</span>
                </button>
              `).join('')}
            </div>
          </div>
          <div id="hire-step-err"></div>
          <div class="hire-actions">
            <button type="button" class="hire-btn-back" id="hire-back-btn">&larr; Back</button>
            <button type="button" class="hire-btn-next" id="hire-next-btn" ${state.submitting ? 'disabled' : ''}>
              ${state.submitting ? 'Submitting & Evaluating...' : (isLast ? 'Submit Assessment & See Result →' : 'Next Question →')}
            </button>
          </div>
        </div>
      `;
    } else if (state.step === 12) {
      const score = EXAM_QUESTIONS.reduce((acc, q) => acc + (state.answers[q.id] === q.correctIndex ? 1 : 0), 0);
      const passed = score >= PASS_THRESHOLD;
      const firstName = state.fullName.trim().split(' ')[0] || 'Coach';

      const effectiveCode = state.countryCode === 'Other' ? (state.customCountryCode || 'Other') : state.countryCode;

      bodyHtml = `
        <div class="hire-step-anim">
          <div class="hire-result-banner ${passed ? 'passed' : 'failed'}">
            <div class="hire-score-pill">
              ${passed ? `Qualified for Interview · Score: ${score} / 5` : `Score: ${score} / 5 · Threshold: ${PASS_THRESHOLD} / 5`}
            </div>
            <h3>
              ${passed
                ? `Congratulations, ${escapeHtml(firstName)}! You Are Selected for Our Interview Call`
                : `Thank You for Taking the Assessment, ${escapeHtml(firstName)}`}
            </h3>
            <p>
              ${passed
                ? `You solved <strong>${score} out of 5</strong> coaching &amp; tactical questions cleanly. Your application and exam results have been sent to our Head Coach team — <strong>you will be informed about your interview schedule soon</strong> on WhatsApp (${escapeHtml(effectiveCode)} ${escapeHtml(state.whatsapp)}) and Email.`
                : `You answered <strong>${score} out of 5</strong> correctly (our interview shortlist requires at least <strong>2 / 5</strong>). We genuinely appreciate your time and passion for chess! Your attempt has been recorded, and we encourage you to review the explanations below and reapply once these tactical &amp; endgame concepts click.`}
            </p>
          </div>

          ${state.submitError ? `<div class="hire-error" style="margin-bottom:1.25rem;">${escapeHtml(state.submitError)}</div>` : ''}

          <h4 style="font-family:'Outfit',sans-serif;font-size:1.08rem;color:#0f172a;margin-bottom:0.85rem;">Your Question-by-Question Review</h4>
          <div class="hire-review-list">
            ${EXAM_QUESTIONS.map((q, idx) => {
              const userIdx = state.answers[q.id];
              const ok = userIdx === q.correctIndex;
              return `
                <div class="hire-review-item ${ok ? 'ok' : 'bad'}">
                  <div style="font-weight:700;color:#0f172a;margin-bottom:0.25rem;">
                    ${ok ? '&#x2705;' : '&#x274C;'} Q${idx + 1}: ${escapeHtml(q.title)}
                  </div>
                  <div><strong>Your Answer:</strong> ${escapeHtml(q.options[userIdx] || 'None')}</div>
                  ${!ok ? `<div style="color:#166534;"><strong>Correct Answer:</strong> ${escapeHtml(q.options[q.correctIndex])}</div>` : ''}
                  <div style="color:#64748b;margin-top:0.3rem;font-size:0.83rem;"><em>Coach Takeaway:</em> ${escapeHtml(q.explanation)}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="hire-card">
        <div class="hire-progress-bar-wrap">
          <div class="hire-stage-label">&#x265A; ${stageText}</div>
          <div class="hire-step-counter">${counterText}</div>
        </div>
        <div class="hire-track"><div class="hire-track-fill" style="width:${progressPct}%"></div></div>
        <div class="hire-body">${bodyHtml}</div>
      </div>
    `;

    bindEvents();
  }

  function showErr(msg) {
    const el = document.getElementById('hire-step-err');
    if (el) el.innerHTML = `<div class="hire-error">${escapeHtml(msg)}</div>`;
  }

  async function submitApplication() {
    state.submitting = true;
    state.submitError = '';
    render();

    const keys = ['A', 'B', 'C', 'D'];
    let score = 0;
    const examLines = [];
    const examFields = {};

    EXAM_QUESTIONS.forEach((q, i) => {
      const chosenIdx = state.answers[q.id];
      const ok = chosenIdx === q.correctIndex;
      if (ok) score += 1;
      const chosenText = chosenIdx !== undefined ? `${keys[chosenIdx]}) ${q.options[chosenIdx]}` : 'No answer';
      const correctText = `${keys[q.correctIndex]}) ${q.options[q.correctIndex]}`;
      const statusLabel = ok ? 'CORRECT' : 'INCORRECT';
      examFields[`Exam Q${i + 1} (${q.badge})`] = `[${statusLabel}] Answered: ${chosenText} | Correct: ${correctText}`;
      examLines.push(`Q${i + 1} [${statusLabel}]: ${chosenText}`);
    });

    const passed = score >= PASS_THRESHOLD;
    const resultStatus = passed
      ? 'PASSED - Selected for Interview Call'
      : 'FAILED - Below 2/5 Threshold';
    const numRating = parseInt(state.rating, 10);
    const meets1600 = !isNaN(numRating) && numRating >= 1600 ? 'Yes (1600+)' : `Below 1600 (${state.rating})`;

    const effectiveCC = state.countryCode === 'Other' ? state.customCountryCode : state.countryCode;

    const payload = {
      _subject: `[Coach Hiring - ${passed ? 'PASSED' : 'FAILED'} (${score}/5)] ${state.fullName} (${state.rating} ${state.platform})`,
      _replyto: state.email,
      _captcha: 'false',
      'Application Type': 'Part-Time Coach Application (₹10k–₹15k/mo, 10 hrs/wk)',
      'Exam Result': resultStatus,
      'Passed / Failed': passed ? 'PASSED' : 'FAILED',
      'Exam Score': `${score} / 5 (Pass >= 2)`,
      'Candidate Name': state.fullName,
      'Hometown / Location': state.hometown,
      'Qualification Category': state.qualificationLevel,
      'Studies / Qualification Details': state.qualificationDetail,
      'Chess Platform': state.platform,
      'Chess Rating': state.rating,
      'Meets 1600+ Benchmark': meets1600,
      'Chess Profile Handle / URL': state.profileHandle,
      'Coaching Experience Level': state.experienceLevel,
      'Coaching / Teaching Response': state.teachingNote,
      'Country Code': effectiveCC,
      'WhatsApp Number': `${effectiveCC} ${state.whatsapp}`,
      'Email': state.email,
      ...examFields,
      'Complete Summary': [
        `STATUS: ${resultStatus} (${score}/5)`,
        `NAME: ${state.fullName}`,
        `HOMETOWN: ${state.hometown}`,
        `STUDIES: ${state.qualificationLevel} — ${state.qualificationDetail}`,
        `RATING: ${state.rating} on ${state.platform} (${state.profileHandle})`,
        `EXPERIENCE: ${state.experienceLevel}`,
        `TEACHING NOTE: ${state.teachingNote}`,
        `CONTACT: ${effectiveCC} ${state.whatsapp} | ${state.email}`,
        '--- EXAM RESPONSES ---',
        ...examLines
      ].join('\n')
    };

    try {
      const formBody = new URLSearchParams();
      for (const [k, v] of Object.entries(payload)) {
        formBody.append(k, v);
      }

      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: formBody.toString()
      });

      if (!res.ok) {
        throw new Error(`Formspree responded ${res.status}`);
      }

      state.submissionOk = true;
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'coach_application_submit', {
          event_category: 'Coach Hiring',
          event_label: passed ? 'PASSED' : 'FAILED',
          value: score
        });
      }
    } catch (err) {
      console.error('Coach application email error:', err);
      state.submitError = 'Your result is shown below, though automatic email delivery hit a network hiccup. Please WhatsApp your score screenshot directly if needed.';
    } finally {
      state.submitting = false;
      state.step = 12;
      render();
      root.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function handleNext() {
    if (state.step === 1) {
      const val = document.getElementById('h-name')?.value.trim() || '';
      if (val.length < 2) return showErr('Please enter your full name so we know how to address you.');
      state.fullName = val;
      state.step = 2;
      render();
    } else if (state.step === 2) {
      const val = document.getElementById('h-hometown')?.value.trim() || '';
      if (val.length < 2) return showErr('Please enter your hometown or current city.');
      state.hometown = val;
      state.step = 3;
      render();
    } else if (state.step === 3) {
      const det = document.getElementById('h-qual-detail')?.value.trim() || '';
      if (!state.qualificationLevel) return showErr('Please pick a qualification option above.');
      if (det.length < 2) return showErr('Please share your degree, stream, or qualification details.');
      state.qualificationDetail = det;
      state.step = 4;
      render();
    } else if (state.step === 4) {
      const plat = document.getElementById('h-platform')?.value || 'Chess.com';
      const rat = document.getElementById('h-rating')?.value.trim() || '';
      const handle = document.getElementById('h-handle')?.value.trim() || '';
      const numR = parseInt(rat, 10);
      if (isNaN(numR) || numR < 400 || numR > 3500) return showErr('Please enter a valid numeric chess rating (e.g., 1680).');
      if (handle.length < 2) return showErr('Please enter your Chess.com or Lichess username / profile link.');
      state.platform = plat;
      state.rating = rat;
      state.profileHandle = handle;
      state.step = 5;
      render();
    } else if (state.step === 5) {
      const note = document.getElementById('h-teach-note')?.value.trim() || '';
      if (!state.experienceLevel) return showErr('Please select your coaching experience level above.');
      if (note.length < 5) return showErr('Please write a short 1–2 line note about your teaching experience or approach.');
      state.teachingNote = note;
      state.step = 6;
      render();
    } else if (state.step === 6) {
      const cc = document.getElementById('h-cc')?.value || '+91';
      const customCc = document.getElementById('h-custom-cc')?.value.trim() || '';
      const wa = document.getElementById('h-wa')?.value.trim() || '';
      const em = document.getElementById('h-email')?.value.trim() || '';
      if (cc === 'Other' && customCc.length < 1) return showErr('Please enter your exact country code (e.g., +60, +49).');
      if (wa.replace(/\D/g, '').length < 7) return showErr('Please enter a valid WhatsApp number for interview scheduling.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) return showErr('Please enter a valid email address.');
      state.countryCode = cc;
      state.customCountryCode = cc === 'Other' ? customCc : '';
      state.whatsapp = wa;
      state.email = em;
      state.step = 7;
      render();
    } else if (state.step >= 7 && state.step <= 11) {
      const q = EXAM_QUESTIONS[state.step - 7];
      if (state.answers[q.id] === undefined) {
        return showErr('Select an answer choice above before continuing.');
      }
      if (state.step < 11) {
        state.step += 1;
        render();
      } else {
        submitApplication();
      }
    }
  }

  function bindEvents() {
    document.getElementById('hire-start-btn')?.addEventListener('click', () => {
      state.step = 1;
      render();
    });

    document.getElementById('hire-back-btn')?.addEventListener('click', () => {
      if (state.step > 0 && !state.submitting) {
        state.step -= 1;
        render();
      }
    });

    document.getElementById('hire-next-btn')?.addEventListener('click', handleNext);

    root.querySelectorAll('[data-qual]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.qualificationLevel = btn.getAttribute('data-qual');
        root.querySelectorAll('[data-qual]').forEach(b => b.classList.toggle('selected', b === btn));
        document.getElementById('h-qual-detail')?.focus({ preventScroll: true });
      });
    });

    root.querySelectorAll('[data-exp]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.experienceLevel = btn.getAttribute('data-exp');
        root.querySelectorAll('[data-exp]').forEach(b => b.classList.toggle('selected', b === btn));
        document.getElementById('h-teach-note')?.focus({ preventScroll: true });
      });
    });

    const ratingInput = document.getElementById('h-rating');
    if (ratingInput) {
      ratingInput.addEventListener('input', () => {
        const val = parseInt(ratingInput.value, 10);
        const hint = document.getElementById('h-rating-hint');
        if (!hint) return;
        if (!ratingInput.value) {
          hint.className = 'hire-rating-hint';
          hint.textContent = '';
        } else if (!isNaN(val) && val >= 1600) {
          hint.className = 'hire-rating-hint good';
          hint.textContent = 'Awesome! Your rating clears our 1600+ coach benchmark. Kids love learning from strong online players.';
        } else {
          hint.className = 'hire-rating-hint warn';
          hint.textContent = 'Heads up: we primarily shortlist coaches rated 1600+ on Chess.com or Lichess (Rapid/Blitz). Double-check your highest rating — you\'re still welcome to complete the challenge!';
        }
      });
    }

    root.querySelectorAll('[data-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const q = EXAM_QUESTIONS[state.step - 7];
        state.answers[q.id] = parseInt(btn.getAttribute('data-opt'), 10);
        root.querySelectorAll('[data-opt]').forEach(b => b.classList.toggle('selected', b === btn));
      });
    });

    const ccSelect = document.getElementById('h-cc');
    if (ccSelect) {
      ccSelect.addEventListener('change', () => {
        state.countryCode = ccSelect.value;
        const customInp = document.getElementById('h-custom-cc');
        if (customInp) {
          const isOther = ccSelect.value === 'Other';
          customInp.style.display = isOther ? 'block' : 'none';
          if (isOther) {
            customInp.focus({ preventScroll: true });
          } else {
            customInp.value = '';
            state.customCountryCode = '';
          }
        }
      });
    }

    root.querySelectorAll('.hire-input').forEach(inp => {
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleNext();
        }
      });
    });
  }

  render();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCoachHiring);
} else {
  initCoachHiring();
}
