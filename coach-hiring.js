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
    badge: 'Rook Endgame Mastery · 3 of 5',
    title: 'White to move in this classic Lucena position. What is the winning first move, and what is this method called?',
    empathy: 'Black threatens endless vertical Rook checks once White\'s King steps off e8. How do you guide an aspiring tournament student to victory here?',
    board: {
      caption: 'White to Move · Ke8, Pawn e7, Rf1 vs Kg7, Ra2',
      pieces: { e8: 'K', e7: 'P', f1: 'R', g7: 'k', a2: 'r' }
    },
    options: [
      '1. Kd7 — "The Umbrella Shield"',
      '1. Rf4! — "Building a Bridge"',
      '1. Rg1+ — "Philidor\'s Cut-Off"',
      '1. Rf8 — "Distant Triangulation"'
    ],
    correctIndex: 1,
    explanation: '1. Rf4! places White\'s Rook on the 4th rank ("Building a Bridge"). White\'s King then steps out via d7–c6–c5 and shields itself from vertical Rook checks with Rc4.'
  },
  {
    id: 'q4',
    badge: 'Concrete Tactical Vision · 4 of 5',
    title: 'White to move. Find the forced Mate in 3 sequence that traps the Black King:',
    empathy: 'Walk through every forcing check carefully—check legal king escapes before locking your answer.',
    board: {
      caption: 'White to Move · Forced Mate in 3',
      pieces: {
        g1: 'K', b3: 'Q', f7: 'N', a2: 'P', b2: 'P', f2: 'P', g2: 'P', h2: 'P',
        g8: 'k', e7: 'q', f8: 'r', b8: 'n', a7: 'p', b7: 'p', g7: 'p', h7: 'p'
      }
    },
    options: [
      '1. Ng5+ Kh8 2. Nf7+ Kg8 3. Nh6#',
      '1. Nxd8+ Rf7 2. Qxf7+ Kh8 3. Qf8#',
      '1. Nh6++ Kh8 2. Qg8+ Rxg8 3. Nf7#',
      '1. Qxb7 Qd7 2. Nh6+ gxh6 3. Qxd7#'
    ],
    correctIndex: 2,
    explanation: '1. Nh6++ is a double check (by Knight and Queen on b3), forcing 1...Kh8. Then 2. Qg8+! attracts the Rook onto g8 (2...Rxg8, as Nxg8/Kxg8 is illegal), culminating in 3. Nf7# Smothered Mate (Philidor\'s Legacy).'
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

const PIECE_UNICODE = {
  K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟',
  k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟'
};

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
        const isWhite = piece === piece.toUpperCase();
        const glyph = PIECE_UNICODE[piece];
        const pFill = isWhite ? '#ffffff' : '#0f172a';
        const pStroke = isWhite ? '#0f172a' : '#fef3c7';
        const sWidth = isWhite ? '1.8' : '0.8';
        cells += `<text x="${x + sq / 2}" y="${y + sq / 2 + 10}" text-anchor="middle" font-size="29" font-family="serif" fill="${pFill}" stroke="${pStroke}" stroke-width="${sWidth}" paint-order="stroke">${glyph}</text>`;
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
              <div style="display:flex;gap:0.5rem;">
                <select id="h-cc" class="hire-select" style="width:110px;flex-shrink:0;">
                  <option value="+91" ${state.countryCode === '+91' ? 'selected' : ''}>&#x1F1EE;&#x1F1F3; +91</option>
                  <option value="+1" ${state.countryCode === '+1' ? 'selected' : ''}>&#x1F1FA;&#x1F1F8; +1</option>
                  <option value="+44" ${state.countryCode === '+44' ? 'selected' : ''}>&#x1F1EC;&#x1F1E7; +44</option>
                  <option value="+971" ${state.countryCode === '+971' ? 'selected' : ''}>&#x1F1E6;&#x1F1EA; +971</option>
                  <option value="+65" ${state.countryCode === '+65' ? 'selected' : ''}>&#x1F1F8;&#x1F1EC; +65</option>
                  <option value="Other" ${state.countryCode === 'Other' ? 'selected' : ''}>Other</option>
                </select>
                <input id="h-wa" type="tel" class="hire-input" placeholder="98765 43210" value="${escapeHtml(state.whatsapp)}" />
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
                ? `You solved <strong>${score} out of 5</strong> coaching &amp; tactical questions cleanly. Your application and exam results have been sent to our Head Coach team — <strong>you will be informed about your interview schedule soon</strong> on WhatsApp (${escapeHtml(state.countryCode)} ${escapeHtml(state.whatsapp)}) and Email.`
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
      'WhatsApp Number': `${state.countryCode} ${state.whatsapp}`,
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
        `CONTACT: ${state.countryCode} ${state.whatsapp} | ${state.email}`,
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
      const wa = document.getElementById('h-wa')?.value.trim() || '';
      const em = document.getElementById('h-email')?.value.trim() || '';
      if (wa.replace(/\D/g, '').length < 7) return showErr('Please enter a valid WhatsApp number for interview scheduling.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) return showErr('Please enter a valid email address.');
      state.countryCode = cc;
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
