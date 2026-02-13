function loadPlayerSummary() {
    const summaryEl = document.getElementById('player-summary');
    if (!summaryEl) return;

    try {
        const raw = localStorage.getItem('mathperePlayer');
        if (!raw) {
            summaryEl.textContent = notesTranslations[getCurrentLanguageForNotes()].headerFallback;
            return;
        }
        const data = JSON.parse(raw);
        const username = data.username || 'Player';
        const lang = getCurrentLanguageForNotes();
        const t = notesTranslations[lang];
        const language =
            data.language === 'filipino'
                ? (lang === 'filipino' ? 'Filipino' : 'Filipino')
                : (lang === 'filipino' ? 'Ingles' : 'English');

        summaryEl.innerHTML = `
            ${t.headerPlayingAs} <strong>${escapeHtml(username)}</strong>
            <span style="opacity:0.7;">•</span>
            ${t.headerLanguage}: <strong>${escapeHtml(language)}</strong>
        `;
    } catch (e) {
        summaryEl.textContent = notesTranslations[getCurrentLanguageForNotes()].headerFallback;
    }
}

function escapeHtml(str) {
    return String(str)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

function normalizeText(text) {
    return text
        .replace(/\s+/g, ' ')
        .replace(/[^\w\s%().,+\-\/]/g, ' ')
        .trim();
}

function extractKeywords(notes, maxKeywords = 8) {
    const stopWords = new Set([
        'the','a','an','and','or','but','if','then','than','to','of','in','on','at','by','for','from',
        'is','are','was','were','be','been','being','it','its','this','that','these','those','as','with',
        'you','your','we','they','their','our','can','could','should','would','will','may','might','must',
        'also','not','no','yes','very','more','most','less','least','some','any','all','each','every',
        'use','using','used','example','examples','formula','formulas','definition','definitions'
    ]);

    const words = normalizeText(notes)
        .toLowerCase()
        .split(' ')
        .map(w => w.trim())
        .filter(Boolean)
        .filter(w => w.length >= 4)
        .filter(w => !stopWords.has(w));

    const freq = new Map();
    for (const w of words) {
        freq.set(w, (freq.get(w) || 0) + 1);
    }

    const ranked = [...freq.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(([w]) => w);

    // Always add some probability/statistics anchor terms if the notes are about that area
    const anchors = ['probability', 'statistics', 'mean', 'median', 'mode', 'variance', 'sampling', 'random'];
    for (const a of anchors) {
        if (ranked.length >= maxKeywords) break;
        if (notes.toLowerCase().includes(a) && !ranked.includes(a)) ranked.push(a);
    }

    return ranked.slice(0, maxKeywords);
}

// ---------- Content banks for generated games (probability & statistics) ----------
const TERM_DEFINITIONS = [
    { term: 'Probability', def: 'Measure of how likely an event is to occur (0 to 1)' },
    { term: 'Mean', def: 'Average of a set of numbers; sum divided by count' },
    { term: 'Median', def: 'Middle value when data are sorted' },
    { term: 'Mode', def: 'Value that appears most often' },
    { term: 'Variance', def: 'Measure of spread; average of squared deviations from mean' },
    { term: 'Sampling', def: 'Selecting a subset from a population to study' },
    { term: 'Random variable', def: 'Variable whose values are outcomes of a random process' },
    { term: 'Hypothesis test', def: 'Method to decide between two claims using sample data' },
    { term: 'p-value', def: 'Probability of seeing the observed result if the null hypothesis is true' },
    { term: 'Confidence interval', def: 'Range of values that likely contains the true parameter' },
    { term: 'Normal distribution', def: 'Bell-shaped distribution; mean = median = mode' },
    { term: 'Standard deviation', def: 'Square root of variance; measures spread' }
];

const MCQ_POOL = [
    { q: 'The mean of 2, 4, 6, 8, 10 is:', choices: ['4', '5', '6', '7'], correct: 2 },
    { q: 'Which measure is most affected by outliers?', choices: ['Median', 'Mode', 'Mean', 'Range'], correct: 2 },
    { q: 'A probability of 1 means:', choices: ['Impossible', 'Uncertain', 'Certain', 'Rare'], correct: 2 },
    { q: 'Random sampling helps reduce:', choices: ['Sample size', 'Selection bias', 'Variance', 'Mean'], correct: 1 },
    { q: 'In a normal distribution, about 68% of data lie within:', choices: ['1 SD of mean', '2 SD of mean', '3 SD of mean', 'The median'], correct: 0 },
    { q: 'The null hypothesis (H₀) is usually:', choices: ['What we want to prove', 'The status quo / no effect', 'The sample mean', 'Always false'], correct: 1 },
    { q: 'If p-value ≤ α, we:', choices: ['Accept H₀', 'Reject H₀', 'Increase sample size', 'Do nothing'], correct: 1 },
    { q: 'Which is a measure of center?', choices: ['Variance', 'Standard deviation', 'Median', 'Range'], correct: 2 }
];

const FILL_BLANK_POOL = [
    { sentence: 'The ___ is the average of all values in a data set.', answer: 'mean' },
    { sentence: '___ is the likelihood of an event, from 0 to 1.', answer: 'probability' },
    { sentence: 'The ___ is the middle value when data are ordered.', answer: 'median' },
    { sentence: '___ sampling gives each member of the population an equal chance.', answer: 'random' },
    { sentence: 'A ___ distribution is bell-shaped and symmetric.', answer: 'normal' },
    { sentence: 'The ___ hypothesis (H₀) represents no change or no effect.', answer: 'null' },
    { sentence: '___ deviation measures spread around the mean.', answer: 'standard' }
];

const TRUE_FALSE_POOL = [
    { statement: 'The mean is always equal to the median.', isTrue: false },
    { statement: 'Probability values are between 0 and 1 inclusive.', isTrue: true },
    { statement: 'Random sampling eliminates all bias.', isTrue: false },
    { statement: 'A small p-value suggests evidence against the null hypothesis.', isTrue: true },
    { statement: 'Variance is the square of standard deviation.', isTrue: true },
    { statement: 'The mode can be used for continuous data only.', isTrue: false },
    { statement: 'A 95% confidence interval means 95% probability the parameter is in the interval.', isTrue: false },
    { statement: 'Type I error is rejecting a true null hypothesis.', isTrue: true }
];

const ORDER_STEPS_POOL = [
    { steps: ['State null and alternative hypotheses', 'Choose significance level α', 'Compute test statistic', 'Compare p-value to α and decide'], correctOrder: [0, 1, 2, 3] },
    { steps: ['Collect sample data', 'Identify the population', 'Choose a sampling method', 'Calculate sample statistics'], correctOrder: [1, 2, 0, 3] },
    { steps: ['Define the sample space', 'Identify the event', 'Count favorable outcomes', 'Divide by total outcomes'], correctOrder: [0, 1, 2, 3] }
];

const LOGIC_GRID_POOL = [
    { q: 'Which are measures of center?', options: ['Mean', 'Median', 'Mode', 'Variance', 'Standard deviation'], correct: [0, 1, 2] },
    { q: 'Which are used in hypothesis testing?', options: ['p-value', 'α (alpha)', 'Sample mean', 'Confidence level'], correct: [0, 1] },
    { q: 'Which describe spread or variability?', options: ['Mean', 'Variance', 'Standard deviation', 'Range', 'Median'], correct: [1, 2, 3] }
];

function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// Parse user notes into term-definitions, MCQs, fill-blank, true/false, and order steps
function parseNotesContent(notes) {
    const text = normalizeText(notes);
    const termDefinitions = [];
    const seenTerms = new Set();

    // Split into lines and sentences for flexible parsing
    const lines = notes.split(/\n+/).map(l => l.trim()).filter(Boolean);
    const sentenceEnd = /[.!?]\s+/g;
    const sentences = notes.split(sentenceEnd).map(s => s.replace(/\s+/g, ' ').trim()).filter(Boolean);

    // Pattern 1: "X is Y", "X - Y", "X: Y", "X means Y", "X refers to Y", "X = Y"
    const defPatterns = [
        /^([A-Za-z][A-Za-z0-9\s]{1,40}?)\s+is\s+(?:the\s+|a\s+|an\s+)?(.+?)\.?$/i,
        /^([A-Za-z][A-Za-z0-9\s]{1,40}?)\s+[-–—]\s+(.+?)\.?$/,
        /^([A-Za-z][A-Za-z0-9\s]{1,40}?)\s*:\s*(.+?)\.?$/,
        /^([A-Za-z][A-Za-z0-9\s]{1,40}?)\s+means\s+(.+?)\.?$/i,
        /^([A-Za-z][A-Za-z0-9\s]{1,40}?)\s+refers to\s+(.+?)\.?$/i,
        /^([A-Za-z][A-Za-z0-9\s]{1,40}?)\s+=\s+(.+?)\.?$/,
        /^([A-Za-z][A-Za-z0-9\s]{1,40}?)\s+are\s+(.+?)\.?$/i,
        /^([A-Za-z][A-Za-z0-9\s]{1,40}?)\s+can be\s+(.+?)\.?$/i,
        /^([A-Za-z][A-Za-z0-9\s]{1,40}?)\s+represents?\s+(.+?)\.?$/i
    ];

    // Check sentences for definition patterns
    for (const sent of sentences) {
        if (termDefinitions.length >= 16) break;
        for (const re of defPatterns) {
            const m = sent.match(re);
            if (m) {
                const term = m[1].trim();
                const def = m[2].trim();
                if (term.length >= 2 && def.length >= 5 && !seenTerms.has(term.toLowerCase())) {
                    seenTerms.add(term.toLowerCase());
                    termDefinitions.push({ term, def });
                }
                break;
            }
        }
    }

    // Pattern 2: Bullet points "• Term - definition" or "- Term: definition"
    const bulletPattern = /^[\•\-\*]\s*([A-Za-z][A-Za-z0-9\s]{1,40}?)\s*[-:–—]\s*(.+?)$/;
    for (const line of lines) {
        if (termDefinitions.length >= 16) break;
        const m = line.match(bulletPattern);
        if (m) {
            const term = m[1].trim();
            const def = m[2].trim();
            if (term.length >= 2 && def.length >= 5 && !seenTerms.has(term.toLowerCase())) {
                seenTerms.add(term.toLowerCase());
                termDefinitions.push({ term, def });
            }
        }
    }

    // Pattern 3: Numbered list items as potential definitions
    const numberedPattern = /^\d+[.)]\s*([A-Za-z][A-Za-z0-9\s]{1,40}?)\s*[-:–—]\s*(.+?)$/;
    for (const line of lines) {
        if (termDefinitions.length >= 16) break;
        const m = line.match(numberedPattern);
        if (m) {
            const term = m[1].trim();
            const def = m[2].trim();
            if (term.length >= 2 && def.length >= 5 && !seenTerms.has(term.toLowerCase())) {
                seenTerms.add(term.toLowerCase());
                termDefinitions.push({ term, def });
            }
        }
    }

    // Extract keywords from the notes
    const keywords = extractKeywords(notes, 15);

    // If we couldn't extract term definitions, create some from keywords and sentences
    if (termDefinitions.length < 3 && keywords.length >= 2) {
        // Find sentences containing each keyword and use as definitions
        for (const kw of keywords) {
            if (termDefinitions.length >= 10) break;
            if (seenTerms.has(kw.toLowerCase())) continue;
            const containingSent = sentences.find(s => 
                s.toLowerCase().includes(kw.toLowerCase()) && s.length > kw.length + 10
            );
            if (containingSent) {
                seenTerms.add(kw.toLowerCase());
                termDefinitions.push({ term: kw, def: containingSent });
            }
        }
    }

    // Generate MCQ pool from term definitions
    const mcqPool = [];
    if (termDefinitions.length >= 2) {
        termDefinitions.forEach(({ term, def }) => {
            const others = termDefinitions.filter(t => t.term !== term).map(t => t.def);
            if (others.length >= 1) {
                const wrong = shuffle(others).slice(0, 3);
                // Pad with generic wrong answers if needed
                while (wrong.length < 3 && termDefinitions.length > 1) {
                    const generic = ['Not applicable', 'None of the above', 'All of the above', 'Cannot be determined'];
                    wrong.push(generic[wrong.length % generic.length]);
                }
                const choices = shuffle([def, ...wrong.slice(0, 3)]);
                const correctIndex = choices.indexOf(def);
                mcqPool.push({ q: 'What is ' + term + '?', choices, correct: correctIndex });
            }
        });
        // Also generate "Which term means..." questions
        termDefinitions.slice(0, 6).forEach(({ term, def }) => {
            const others = termDefinitions.filter(t => t.term !== term).map(t => t.term);
            if (others.length >= 1) {
                const wrong = shuffle(others).slice(0, 3);
                while (wrong.length < 3) {
                    wrong.push('Unknown term');
                }
                const choices = shuffle([term, ...wrong.slice(0, 3)]);
                const correctIndex = choices.indexOf(term);
                const shortDef = def.length > 80 ? def.slice(0, 77) + '...' : def;
                mcqPool.push({ q: 'Which term means: "' + shortDef + '"?', choices, correct: correctIndex });
            }
        });
    }

    // Generate fill-blank pool
    const fillBlankPool = [];
    termDefinitions.forEach(({ term, def }) => {
        fillBlankPool.push({ sentence: '___ is ' + def.replace(/\.$/, '') + '.', answer: term });
        // Also create blanks within definitions
        if (def.toLowerCase().includes(term.toLowerCase())) {
            const blanked = def.replace(new RegExp(term, 'gi'), '___');
            fillBlankPool.push({ sentence: blanked, answer: term });
        }
    });

    // Generate true/false pool
    const trueFalsePool = [];
    termDefinitions.forEach(({ term, def }) => {
        trueFalsePool.push({ statement: term + ' is ' + def.replace(/\.$/, '') + '.', isTrue: true });
        // Create false statements by swapping definitions
        const other = termDefinitions.find(t => t.term !== term);
        if (other) {
            trueFalsePool.push({ statement: term + ' is ' + other.def.replace(/\.$/, '') + '.', isTrue: false });
        }
    });

    // Generate order steps from numbered lists
    const orderStepsPool = [];
    const numbered = notes.match(/\n\s*\d+[.)]\s*(.+?)(?=\n\s*\d+[.)]|\n\n|$)/gs);
    if (numbered && numbered.length >= 3) {
        const steps = numbered.slice(0, 6).map(s => s.replace(/^\s*\d+[.)]\s*/, '').replace(/\s+/g, ' ').trim()).filter(Boolean);
        if (steps.length >= 3) orderStepsPool.push({ steps, correctOrder: steps.map((_, i) => i) });
    }
    // Also try to find step-by-step instructions
    const stepKeywords = ['first', 'second', 'third', 'then', 'next', 'finally', 'lastly', 'after that'];
    const stepsFromText = [];
    for (const sent of sentences) {
        const lower = sent.toLowerCase();
        if (stepKeywords.some(kw => lower.startsWith(kw) || lower.includes(', ' + kw))) {
            stepsFromText.push(sent);
        }
    }
    if (stepsFromText.length >= 3 && orderStepsPool.length === 0) {
        orderStepsPool.push({ steps: stepsFromText.slice(0, 5), correctOrder: stepsFromText.slice(0, 5).map((_, i) => i) });
    }

    // Generate logic grid (multiselect) questions from notes
    const logicGridPool = [];
    if (termDefinitions.length >= 4) {
        // Create "Select all that apply" questions
        const halfIdx = Math.floor(termDefinitions.length / 2);
        const group1 = termDefinitions.slice(0, halfIdx);
        const group2 = termDefinitions.slice(halfIdx);
        if (group1.length >= 2) {
            const allTerms = termDefinitions.map(t => t.term);
            const correctTerms = group1.map(t => t.term);
            const prompt = 'Select all terms that are defined in your notes about: ' + group1.map(t => t.term).join(', ').slice(0, 50);
            logicGridPool.push({
                q: prompt,
                options: shuffle(allTerms).slice(0, 5),
                correct: shuffle(allTerms).slice(0, 5).map((opt, i) => correctTerms.includes(opt) ? i : -1).filter(i => i >= 0)
            });
        }
    }

    // Return parsed content - DON'T fall back to defaults, use what we extracted
    return {
        termDefinitions: termDefinitions,
        mcqPool: mcqPool,
        fillBlankPool: fillBlankPool,
        trueFalsePool: trueFalsePool,
        orderStepsPool: orderStepsPool,
        logicGridPool: logicGridPool,
        keywords,
        hasContent: termDefinitions.length > 0 || keywords.length > 0
    };
}

function getQuestionsForGame(gameType, keywords, parsed) {
    const use = parsed || {};
    // Use ONLY the content from user notes - no fallback to defaults
    const termDefs = (use.termDefinitions && use.termDefinitions.length) ? use.termDefinitions : [];
    const mcqPool = (use.mcqPool && use.mcqPool.length) ? use.mcqPool : [];
    const fillPool = (use.fillBlankPool && use.fillBlankPool.length) ? use.fillBlankPool : [];
    const tfPool = (use.trueFalsePool && use.trueFalsePool.length) ? use.trueFalsePool : [];
    const orderPool = (use.orderStepsPool && use.orderStepsPool.length) ? use.orderStepsPool : [];
    const logicPool = (use.logicGridPool && use.logicGridPool.length) ? use.logicGridPool : [];
    const kws = keywords && keywords.length ? keywords : (use.keywords || []);

    const take = (arr, n) => shuffle(arr).slice(0, Math.min(n, arr.length));

    // Helper to generate questions from keywords if no other content
    function generateFromKeywords(kws, count) {
        if (!kws || kws.length < 2) return [];
        const questions = [];
        for (let i = 0; i < Math.min(count, kws.length); i++) {
            const kw = kws[i];
            const others = kws.filter((_, idx) => idx !== i).slice(0, 3);
            while (others.length < 3) others.push('Unknown');
            const choices = shuffle([kw, ...others]);
            questions.push({
                type: 'mcq',
                prompt: 'Which of these is a key concept from your notes?',
                choices,
                correctIndex: choices.indexOf(kw)
            });
        }
        return questions;
    }

    switch (gameType) {
        case 'speed_drill':
        case 'quick_quiz': {
            if (mcqPool.length > 0) {
                return take(mcqPool, 7).map((m) => ({ type: 'mcq', prompt: m.q, choices: m.choices, correctIndex: m.correct }));
            }
            // Generate from keywords if no MCQ content
            return generateFromKeywords(kws, 7);
        }
        case 'keyword_match': {
            if (termDefs.length >= 2) {
                return [{ type: 'match', pairs: shuffle(termDefs).slice(0, 6).map(p => ({ left: p.term, right: p.def })) }];
            }
            // Create match pairs from keywords
            if (kws.length >= 4) {
                const pairs = kws.slice(0, 6).map(kw => ({ left: kw, right: 'Definition of ' + kw }));
                return [{ type: 'match', pairs }];
            }
            return [{ type: 'match', pairs: [] }];
        }
        case 'fill_blank': {
            if (fillPool.length > 0) {
                return take(fillPool, 7).map(f => ({ type: 'fill', sentence: f.sentence, answer: f.answer }));
            }
            // Generate fill-blanks from keywords
            if (kws.length >= 1) {
                return kws.slice(0, 5).map(kw => ({
                    type: 'fill',
                    sentence: 'The concept ___ is mentioned in your notes.',
                    answer: kw
                }));
            }
            return [];
        }
        case 'concept_order': {
            if (orderPool.length > 0) {
                return take(orderPool, 2).map(o => ({ type: 'order', steps: o.steps, correctOrder: o.correctOrder }));
            }
            // Create order from keywords if available
            if (kws.length >= 3) {
                const steps = kws.slice(0, 4).map(kw => 'Learn about ' + kw);
                return [{ type: 'order', steps, correctOrder: steps.map((_, i) => i) }];
            }
            return [];
        }
        case 'true_false_rush': {
            if (tfPool.length > 0) {
                return take(tfPool, 7).map(t => ({ type: 'tf', statement: t.statement, isTrue: t.isTrue }));
            }
            // Generate T/F from keywords
            if (kws.length >= 2) {
                const questions = [];
                kws.slice(0, 4).forEach(kw => {
                    questions.push({ type: 'tf', statement: kw + ' is a concept from your notes.', isTrue: true });
                    questions.push({ type: 'tf', statement: 'Random_' + Math.random().toString(36).slice(2, 6) + ' is a concept from your notes.', isTrue: false });
                });
                return take(questions, 7);
            }
            return [];
        }
        case 'logic_grid': {
            if (logicPool.length > 0) {
                return take(logicPool, 3).map(l => ({ type: 'multiselect', prompt: l.q, options: l.options, correctIndices: l.correct }));
            }
            // Generate multiselect from term definitions
            if (termDefs.length >= 3) {
                const correctTerms = termDefs.slice(0, 2).map(t => t.term);
                const allOptions = shuffle([...correctTerms, ...termDefs.slice(2).map(t => t.term)]).slice(0, 5);
                const correctIndices = allOptions.map((opt, i) => correctTerms.includes(opt) ? i : -1).filter(i => i >= 0);
                return [{
                    type: 'multiselect',
                    prompt: 'Select all that match: ' + correctTerms.join(' & '),
                    options: allOptions,
                    correctIndices
                }];
            }
            return [];
        }
        case 'hangman_stats': {
            if (termDefs.length > 0) {
                const words = termDefs.slice(0, 7).map(p => ({
                    type: 'hangman',
                    word: p.term.toUpperCase().replace(/\s+/g, ' '),
                    hint: p.def.length > 100 ? p.def.slice(0, 97) + '...' : p.def,
                    explain: ''
                }));
                return words;
            }
            // Use keywords for hangman
            if (kws.length > 0) {
                return kws.slice(0, 5).map(kw => ({
                    type: 'hangman',
                    word: kw.toUpperCase(),
                    hint: 'A key concept from your notes',
                    explain: ''
                }));
            }
            return [];
        }
        case 'memory_match': {
            if (termDefs.length >= 2) {
                const pairs = shuffle(termDefs).slice(0, 6).map(p => ({
                    left: { en: p.term, fil: p.term },
                    right: { en: p.def.length > 60 ? p.def.slice(0, 57) + '...' : p.def, fil: p.def.length > 60 ? p.def.slice(0, 57) + '...' : p.def }
                }));
                return [{ type: 'memory_cards', pairs }];
            }
            // Use keywords for memory match
            if (kws.length >= 3) {
                const pairs = kws.slice(0, 6).map(kw => ({
                    left: { en: kw, fil: kw },
                    right: { en: 'Match: ' + kw, fil: 'Match: ' + kw }
                }));
                return [{ type: 'memory_cards', pairs }];
            }
            return [{ type: 'memory_cards', pairs: [] }];
        }
        default: {
            if (mcqPool.length > 0) {
                return take(mcqPool, 5).map((m) => ({ type: 'mcq', prompt: m.q, choices: m.choices, correctIndex: m.correct }));
            }
            return generateFromKeywords(kws, 5);
        }
    }
}

// Build content for the 5 full-page games (Truth Runner, Hangman, Bomb Disposal, Memory Match, Balloon Pop) from parsed notes
function buildNotesContentForFullPageGames(parsed) {
    const take = (arr, n) => shuffle(arr).slice(0, Math.min(n, arr.length));
    const termDefs = (parsed && parsed.termDefinitions && parsed.termDefinitions.length) ? parsed.termDefinitions : [];
    const mcqPool = (parsed && parsed.mcqPool && parsed.mcqPool.length) ? parsed.mcqPool : [];
    const tfPool = (parsed && parsed.trueFalsePool && parsed.trueFalsePool.length) ? parsed.trueFalsePool : [];
    const kws = (parsed && parsed.keywords && parsed.keywords.length) ? parsed.keywords : [];

    // Truth Runner: { q: string, answer: boolean } (only from true/false pool)
    const truthRunner = [];
    if (tfPool.length > 0) {
        truthRunner.push(...take(tfPool, 20).map(t => ({ q: t.statement, answer: t.isTrue })));
    }

    // Hangman: { word: string, hint: string }
    const hangman = termDefs.length > 0
        ? take(termDefs, 15).map(p => ({
            word: p.term.toUpperCase().replace(/\s+/g, ' ').replace(/[^A-Z0-9]/g, ''),
            hint: p.def.length > 100 ? p.def.slice(0, 97) + '...' : p.def
        })).filter(p => p.word.length >= 2)
        : kws.slice(0, 10).map(kw => ({ word: kw.toUpperCase().replace(/\s+/g, ''), hint: 'A key concept from your notes' }));

    // Bomb Disposal: { q: string, a: string[], c: number }
    const bombDisposal = mcqPool.length > 0
        ? take(mcqPool, 15).map(m => {
            const choices = m.choices.slice();
            const correctIdx = m.correct;
            return { q: m.q, a: choices, c: correctIdx };
        })
        : [];

    // Memory Match: { term: string, def: string }
    const memoryMatch = termDefs.length >= 2
        ? take(termDefs, 15).map(p => ({
            term: p.term.length > 20 ? p.term.slice(0, 17) + '...' : p.term,
            def: p.def.length > 60 ? p.def.slice(0, 57) + '...' : p.def
        }))
        : kws.length >= 3 ? kws.slice(0, 10).map(kw => ({ term: kw, def: 'From your notes' })) : [];

    // Balloon Pop: { prompt: string, choices: string[], correctIndex: number, explain: string }
    const balloonPop = mcqPool.length > 0
        ? take(mcqPool, 15).map(m => ({
            prompt: m.q,
            choices: m.choices.slice(),
            correctIndex: m.correct,
            explain: 'From your notes.'
        }))
        : [];

    return { truthRunner, hangman, bombDisposal, memoryMatch, balloonPop };
}

function buildGamesFromNotes(notes) {
    const parsed = parseNotesContent(notes);
    const keywords = parsed.keywords || extractKeywords(notes, 8);
    const topicLine = keywords.length ? keywords.slice(0, 4).join(', ') : 'your topic';

    // Exactly 5 full-page games: Truth Runner, Hangman, Bomb Disposal, Memory Match, Balloon Pop Quiz
    const games = [
        { id: 'truth-runner', href: 'truth-runner.html?from=notes', title: 'Truth Runner', desc: 'Answer True/False questions from your notes. Full-page runner game!', icon: '🏃' },
        { id: 'hangman', href: 'hangman-stats.html?from=notes', title: 'Hangman', desc: 'Guess the word from your notes—letter by letter. Same engaging full-page game.', icon: '🔤' },
        { id: 'bomb-disposal', href: 'bomb-defusal.html?from=notes', title: 'Bomb Disposal', desc: 'Defuse the bomb by answering questions from your notes. Full-page challenge!', icon: '💣' },
        { id: 'memory-match', href: 'memory-match.html?from=notes', title: 'Memory Match', desc: 'Flip cards to match terms and definitions from your notes. No popups!', icon: '🃏' },
        { id: 'balloon-pop', href: 'balloon-pop-quiz.html?from=notes', title: 'Balloon Pop Quiz', desc: 'Pop the balloon with the correct answer from your notes. Archer Ace style!', icon: '🎈' }
    ];
    return { games, keywords, parsed };
}

const notesTranslations = {
    english: {
        brand: "Mathpere",
        headerFallback: "Welcome player!",
        headerPlayingAs: "Playing as",
        headerLanguage: "Language",

        goGames: "Go to Games",
        backHome: "Back to Home",
        pageTitle: "Input Your Own Notes",
        pageSubtitle:
            "Paste your topic/notes below. When you click Submit, you get five full-page games—Truth Runner, Hangman, Bomb Disposal, Memory Match, and Balloon Pop Quiz—with questions based on your notes.",
        notesTitle: "Your Notes",
        counterSuffix: "characters",
        submitBtn: "Submit",
        clearBtn: "Clear",
        hint: "Tip: The more detailed your notes are, the better the generated games will match your topic.",
        generatedTitle: "Generated Games",
        detectedKeywordsPrefix: "Detected keywords:",
        generatedFromNotes: "Generated from your notes.",
        generatedHint: "Play full-page games—no popups. Questions are based on your notes.",

        modalGameTitle: "Game",
        modalClose: "Close",
        startBtn: "Start",
        nextBtn: "Next",
        backBtn: "Back",
        scoreLabel: "Score",
        questionLabel: "Q",
        timerLabel: "Time",
        right: "Right",
        wrong: "Wrong",
        correctAnswer: "Correct answer:",
        playAgain: "Play Again",
        backToGames: "Back to Games",
        submitAnswer: "Submit",
        dropHere: "Drop here",
        instrSpeedDrill: "Answer as many multiple-choice questions as you can in 60 seconds. Click an answer to submit.",
        instrKeywordMatch: "Drag each term (left) to its correct definition (right). Then click Next.",
        instrFillBlank: "Type the missing word in the blank. Submit to check.",
        instrConceptOrder: "Drag the steps into the correct order (top to bottom). Then click Next.",
        instrQuickQuiz: "Answer each multiple-choice question. Click Next after answering.",
        instrTrueFalseRush: "Decide if each statement is True or False. You have 45 seconds total.",
        instrLogicGrid: "Select all options that correctly answer the question. Then click Next.",
        instrHangmanStats: "Guess the word letter by letter. Use the hint to help. Same as Hangman Stats on Games!",
        instrMemoryMatch: "Flip two cards to find matching term and definition pairs. Same as Memory Match on Games!"
    },
    filipino: {
        brand: "Mathpere",
        headerFallback: "Maligayang pagdating, player!",
        headerPlayingAs: "Naglalaro bilang",
        headerLanguage: "Wika",

        goGames: "Pumunta sa Mga Laro",
        backHome: "Bumalik sa Home",
        pageTitle: "Maglagay ng Sariling Notes",
        pageSubtitle:
            "I-paste ang iyong paksa o notes sa ibaba. Kapag pinindot mo ang Submit, makakakuha ka ng limang full-page na laro—Truth Runner, Hangman, Bomb Disposal, Memory Match, at Balloon Pop Quiz—na ang mga tanong ay batay sa iyong notes.",
        notesTitle: "Iyong Mga Notes",
        counterSuffix: "mga karakter",
        submitBtn: "Submit",
        clearBtn: "I-clear",
        hint: "Tip: Mas detalyado ang iyong notes, mas babagay ang mga nabubuong laro sa iyong paksa.",
        generatedTitle: "Mga Nabuo na Laro",
        detectedKeywordsPrefix: "Nadetect na keywords:",
        generatedFromNotes: "Nabuo batay sa iyong notes.",
        generatedHint: "Maglaro ng full-page games—walang popup. Ang mga tanong ay batay sa iyong notes.",

        modalGameTitle: "Laro",
        modalClose: "Isara",
        startBtn: "Simulan",
        nextBtn: "Sunod",
        backBtn: "Bumalik",
        scoreLabel: "Score",
        questionLabel: "Q",
        timerLabel: "Oras",
        right: "Tama",
        wrong: "Mali",
        correctAnswer: "Tamang sagot:",
        playAgain: "Maglaro Muli",
        backToGames: "Bumalik sa Mga Laro",
        submitAnswer: "Isumite",
        dropHere: "I-drop dito",
        instrSpeedDrill: "Sagutin ang mas maraming multiple-choice sa loob ng 60 segundo. I-click ang sagot.",
        instrKeywordMatch: "I-drag ang bawat termino (kaliwa) sa tamang depinisyon (kanan). Pagkatapos i-click ang Next.",
        instrFillBlank: "Ilagay ang nawawalang salita sa patlang. I-Submit para suriin.",
        instrConceptOrder: "I-drag ang mga hakbang sa tamang order (itaas pababa). Pagkatapos i-click ang Next.",
        instrQuickQuiz: "Sagutin ang bawat multiple-choice. I-click ang Next pagkatapos sumagot.",
        instrTrueFalseRush: "Desidihin kung Tama o Mali ang bawat pahayag. May 45 segundo ka.",
        instrLogicGrid: "Piliin ang lahat ng tamang opsyon. Pagkatapos i-click ang Next.",
        instrHangmanStats: "Hulaan ang salita sa bawat letra. Gamitin ang hint. Parang Hangman Stats sa Games!",
        instrMemoryMatch: "I-flip ang dalawang card para hanapin ang magkaparehong term at depinisyon. Parang Memory Match sa Games!"
    }
};

function getCurrentLanguageForNotes() {
    try {
        const stored = localStorage.getItem('mathpereLanguage');
        if (stored === 'filipino' || stored === 'english') return stored;
        const playerRaw = localStorage.getItem('mathperePlayer');
        if (playerRaw) {
            const p = JSON.parse(playerRaw);
            if (p.language === 'filipino' || p.language === 'english') return p.language;
        }
    } catch {}
    return 'english';
}

// ---------- Notes game engine state ----------
let notesGameState = {
    game: null,
    keywords: [],
    questions: [],
    currentIndex: 0,
    score: 0,
    timerInterval: null,
    timeLeft: 0,
    answered: false,
    matchPlaced: null,   // Map targetIdx -> leftIdx for keyword_match
    orderIndices: null,  // current order for concept_order
    multiselectChecked: null  // Set or array for logic_grid
};

function getNotesGameInstructions(gameType) {
    const lang = getCurrentLanguageForNotes();
    const t = notesTranslations[lang] || notesTranslations.english;
    const key = 'instr' + gameType.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('');
    if (t[key]) return t[key];
    if (gameType === 'hangman_stats') return t.instrHangmanStats;
    if (gameType === 'memory_match') return t.instrMemoryMatch;
    return t.instrQuickQuiz;
}

function openNotesGame(game) {
    let keywords = [];
    let parsed = null;
    try {
        const raw = localStorage.getItem('mathpereGeneratedGames');
        if (raw) {
            const data = JSON.parse(raw);
            keywords = data.keywords || [];
            parsed = data.parsed || null;
        }
    } catch (_) {}
    notesGameState.game = game;
    notesGameState.keywords = keywords;
    notesGameState.questions = getQuestionsForGame(game.type, keywords, parsed);
    notesGameState.currentIndex = 0;
    notesGameState.score = 0;
    notesGameState.answered = false;
    notesGameState.matchPlaced = null;
    notesGameState.orderIndices = null;
    notesGameState.multiselectChecked = null;
    if (notesGameState.timerInterval) {
        clearInterval(notesGameState.timerInterval);
        notesGameState.timerInterval = null;
    }

    const modal = document.getElementById('game-modal');
    const startScreen = document.getElementById('notes-start-screen');
    const questionScreen = document.getElementById('notes-question-screen');
    const resultScreen = document.getElementById('notes-result-screen');
    const modalTitle = document.getElementById('game-modal-title');
    const modalSubtitle = document.getElementById('game-modal-subtitle');
    const instructions = document.getElementById('game-instructions');
    const startBtn = document.getElementById('game-start-btn');

    if (!modal || !startScreen || !questionScreen || !resultScreen) return;

    modalTitle.textContent = game.title;
    if (modalSubtitle) modalSubtitle.textContent = game.desc || '';

    // Check if we have enough content for this game
    const questions = notesGameState.questions;
    const hasValidContent = questions && questions.length > 0 && 
        (questions[0].type !== 'match' || (questions[0].pairs && questions[0].pairs.length >= 2)) &&
        (questions[0].type !== 'memory_cards' || (questions[0].pairs && questions[0].pairs.length >= 2));

    if (!hasValidContent) {
        // Show message that there's not enough content
        const lang = localStorage.getItem('mathpereLanguage') || 'english';
        const insufficientMsg = lang === 'filipino' 
            ? 'Hindi sapat ang iyong notes para sa larong ito. Magdagdag ng higit pang nilalaman tulad ng:\n• Term - Definition\n• Listahang may numero (1. Una 2. Pangalawa)\n• Mga pangungusap na may "is", "means", "refers to"'
            : 'Your notes don\'t have enough content for this game. Add more content like:\n• Term - Definition\n• Numbered lists (1. First step 2. Second step)\n• Sentences with "is", "means", "refers to"';
        
        instructions.textContent = insufficientMsg;
        instructions.style.color = '#ff6b6b';
        instructions.style.whiteSpace = 'pre-line';
        startBtn.style.display = 'none';
    } else {
        instructions.textContent = getNotesGameInstructions(game.type);
        instructions.style.color = '';
        instructions.style.whiteSpace = '';
        startBtn.style.display = '';
    }

    startScreen.classList.remove('hidden');
    questionScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    modal.classList.remove('hidden');

    startBtn.onclick = () => notesGameEngineStart();
}

function notesGameEngineStart() {
    const state = notesGameState;
    if (!state.game || !state.questions.length) return;

    const startScreen = document.getElementById('notes-start-screen');
    const questionScreen = document.getElementById('notes-question-screen');
    const timerEl = document.getElementById('game-timer');
    if (startScreen) startScreen.classList.add('hidden');
    if (questionScreen) questionScreen.classList.remove('hidden');

    state.currentIndex = 0;
    state.score = 0;
    state.answered = false;

    if (state.game.type === 'speed_drill' && state.game.timerSeconds) {
        state.timeLeft = state.game.timerSeconds;
        if (timerEl) {
            timerEl.classList.remove('hidden');
            timerEl.textContent = formatTime(state.timeLeft);
        }
        if (state.timerInterval) clearInterval(state.timerInterval);
        state.timerInterval = setInterval(() => {
            state.timeLeft--;
            if (timerEl) timerEl.textContent = formatTime(state.timeLeft);
            if (state.timeLeft <= 0) {
                if (state.timerInterval) clearInterval(state.timerInterval);
                state.timerInterval = null;
                showNotesResult();
            }
        }, 1000);
    } else if (state.game.type === 'true_false_rush' && state.game.timerSeconds) {
        state.timeLeft = state.game.timerSeconds;
        if (timerEl) {
            timerEl.classList.remove('hidden');
            timerEl.textContent = formatTime(state.timeLeft);
        }
        if (state.timerInterval) clearInterval(state.timerInterval);
        state.timerInterval = setInterval(() => {
            state.timeLeft--;
            if (timerEl) timerEl.textContent = formatTime(state.timeLeft);
            if (state.timeLeft <= 0) {
                if (state.timerInterval) clearInterval(state.timerInterval);
                state.timerInterval = null;
                showNotesResult();
            }
        }, 1000);
    } else {
        if (timerEl) timerEl.classList.add('hidden');
    }

    renderNotesQuestion();
}

function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
}

function showNotesResult() {
    const state = notesGameState;
    if (state.timerInterval) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
    }

    const questionScreen = document.getElementById('notes-question-screen');
    const resultScreen = document.getElementById('notes-result-screen');
    const resultScoreEl = document.getElementById('result-score');
    const timerEl = document.getElementById('game-timer');
    if (timerEl) timerEl.classList.add('hidden');
    if (questionScreen) questionScreen.classList.add('hidden');
    if (resultScreen) resultScreen.classList.remove('hidden');

    const lang = getCurrentLanguageForNotes();
    const t = notesTranslations[lang] || notesTranslations.english;
    const total = state.questions.length;
    resultScoreEl.textContent = `${t.scoreLabel}: ${state.score} / ${total}`;
}

function hideNotesFeedback() {
    const ind = document.getElementById('feedback-indicator');
    const fb = document.getElementById('answer-feedback');
    if (ind) { ind.classList.add('hidden'); ind.className = 'feedback-indicator'; ind.textContent = ''; }
    if (fb) { fb.classList.add('hidden'); fb.textContent = ''; }
}

function showNotesFeedback(correct, correctText, explanation) {
    const lang = getCurrentLanguageForNotes();
    const t = notesTranslations[lang] || notesTranslations.english;
    const ind = document.getElementById('feedback-indicator');
    const fb = document.getElementById('answer-feedback');
    if (ind) {
        ind.classList.remove('hidden');
        ind.textContent = correct ? t.right : t.wrong;
        ind.className = 'feedback-indicator ' + (correct ? 'correct' : 'wrong');
    }
    if (fb) {
        fb.classList.remove('hidden');
        let msg = '';
        if (!correct && correctText) msg = t.correctAnswer + ' ' + correctText;
        if (explanation) msg += (msg ? '\n' : '') + explanation;
        fb.textContent = msg;
    }
}

function renderNotesQuestion() {
    const state = notesGameState;
    const qIndex = state.currentIndex;
    const questions = state.questions;
    if (qIndex >= questions.length) {
        showNotesResult();
        return;
    }

    const q = questions[qIndex];
    const lang = getCurrentLanguageForNotes();
    const t = notesTranslations[lang] || notesTranslations.english;

    const progressEl = document.getElementById('game-progress');
    const scoreEl = document.getElementById('game-score-live');
    const promptEl = document.getElementById('question-prompt');
    const choicesGrid = document.getElementById('choices-grid');
    const matchArea = document.getElementById('match-area');
    const matchLeft = document.getElementById('match-left');
    const matchRight = document.getElementById('match-right');
    const customArea = document.getElementById('custom-area');
    const numericArea = document.getElementById('numeric-area');
    const numericInput = document.getElementById('numeric-input');
    const numericSubmitBtn = document.getElementById('numeric-submit-btn');
    const nextBtn = document.getElementById('game-next-btn');
    const backBtn = document.getElementById('game-back-btn');

    if (progressEl) progressEl.textContent = t.questionLabel + ' ' + (qIndex + 1) + '/' + questions.length;
    if (scoreEl) scoreEl.textContent = t.scoreLabel + ': ' + state.score;
    nextBtn.disabled = true;
    hideNotesFeedback();

    choicesGrid.classList.add('hidden');
    choicesGrid.classList.remove('tf-grid'); // Clear T/F grid class
    if (matchArea) matchArea.classList.add('hidden');
    if (customArea) customArea.classList.add('hidden');
    if (numericArea) numericArea.classList.add('hidden');
    choicesGrid.innerHTML = '';
    if (matchLeft) matchLeft.innerHTML = '';
    if (matchRight) matchRight.innerHTML = '';
    if (customArea) customArea.innerHTML = '';
    // Reset numeric input styles
    if (numericInput) {
        numericInput.style.borderColor = '';
        numericInput.style.background = '';
        numericInput.onkeydown = null;
    }

    if (q.type === 'mcq') {
        promptEl.innerHTML = '<strong>📝 ' + escapeHtml(q.prompt) + '</strong>';
        choicesGrid.classList.remove('hidden');
        const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
        (q.choices || []).forEach((choice, i) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'choice-btn';
            btn.dataset.index = String(i);
            // Letter badge
            const letterSpan = document.createElement('span');
            letterSpan.className = 'choice-letter';
            letterSpan.textContent = letters[i] || String(i + 1);
            btn.appendChild(letterSpan);
            // Choice text
            const textSpan = document.createElement('span');
            textSpan.className = 'choice-text';
            textSpan.textContent = choice;
            btn.appendChild(textSpan);
            btn.addEventListener('click', () => {
                if (state.answered) return;
                state.answered = true;
                const correct = i === q.correctIndex;
                if (correct) state.score++;
                btn.classList.add(correct ? 'correct' : 'wrong');
                // Highlight correct answer if wrong
                if (!correct) {
                    const correctBtn = choicesGrid.querySelectorAll('.choice-btn')[q.correctIndex];
                    if (correctBtn) correctBtn.classList.add('correct');
                }
                showNotesFeedback(correct, q.choices[q.correctIndex], '');
                nextBtn.disabled = false;
                if (state.game.type === 'speed_drill' && state.timeLeft > 0) {
                    setTimeout(() => {
                        state.currentIndex++;
                        state.answered = false;
                        renderNotesQuestion();
                    }, 800);
                }
            });
            choicesGrid.appendChild(btn);
        });
    } else if (q.type === 'match' && q.pairs) {
        promptEl.innerHTML = '<strong>📊 Match each term to its definition</strong><br><span style="color:var(--text-muted);font-size:0.9rem;">Drag terms from the left and drop onto definitions on the right.</span>';
        matchArea.classList.remove('hidden');
        state.matchPlaced = new Map();
        const leftItems = shuffle(q.pairs.map((p, idx) => ({ idx, text: p.left })));
        const rightItems = q.pairs.map((p, idx) => ({ idx, text: p.right }));

        leftItems.forEach(item => {
            const card = document.createElement('div');
            card.className = 'match-card';
            card.draggable = true;
            card.innerHTML = '<span style="padding-left:12px;">' + escapeHtml(item.text) + '</span>';
            card.dataset.leftIdx = String(item.idx);
            card.addEventListener('dragstart', (e) => {
                if (state.answered) return;
                card.classList.add('dragging');
                e.dataTransfer.setData('text/plain', card.dataset.leftIdx);
                e.dataTransfer.effectAllowed = 'move';
            });
            card.addEventListener('dragend', () => {
                card.classList.remove('dragging');
            });
            matchLeft.appendChild(card);
        });

        rightItems.forEach(target => {
            const wrap = document.createElement('div');
            wrap.className = 'match-target';
            wrap.dataset.targetIdx = String(target.idx);
            wrap.innerHTML = '<div class="target-title">Definition:</div><div class="drop-slot">' + escapeHtml(target.text) + '</div>';
            wrap.addEventListener('dragover', (e) => {
                if (state.answered) return;
                e.preventDefault();
                wrap.classList.add('drag-over');
            });
            wrap.addEventListener('dragleave', () => wrap.classList.remove('drag-over'));
            wrap.addEventListener('drop', (e) => {
                if (state.answered) return;
                e.preventDefault();
                wrap.classList.remove('drag-over');
                const leftIdx = Number(e.dataTransfer.getData('text/plain'));
                if (Number.isNaN(leftIdx)) return;
                state.matchPlaced.set(target.idx, leftIdx);
                const slot = wrap.querySelector('.drop-slot');
                if (slot) {
                    slot.textContent = '✓ ' + q.pairs[leftIdx].left;
                    slot.classList.add('filled');
                }
                // Mark the dragged card as placed
                const placedCard = matchLeft.querySelector('.match-card[data-left-idx="' + leftIdx + '"]');
                if (placedCard) placedCard.classList.add('placed');
                if (state.matchPlaced.size === q.pairs.length) {
                    let correct = 0;
                    state.matchPlaced.forEach((lIdx, tIdx) => { if (tIdx === lIdx) correct++; });
                    state.answered = true;
                    if (correct === q.pairs.length) state.score++;
                    const correctText = q.pairs.map((p, i) => p.left + ' → ' + p.right).join('\n');
                    showNotesFeedback(correct === q.pairs.length, 'Correct matches:\n' + correctText, '');
                    nextBtn.disabled = false;
                    if (scoreEl) scoreEl.textContent = t.scoreLabel + ': ' + state.score;
                }
            });
            matchRight.appendChild(wrap);
        });
    } else if (q.type === 'fill') {
        // Highlight the blank in the sentence
        const sentenceWithBlank = (q.sentence || '').replace(/_{2,}|\.{3,}|\[.+?\]/, '<span style="color:var(--accent-secondary);font-weight:700;text-decoration:underline;">______</span>');
        promptEl.innerHTML = '<strong>✏️ Fill in the blank</strong><br><span style="margin-top:10px;display:block;line-height:1.6;">' + sentenceWithBlank + '</span>';
        numericArea.classList.remove('hidden');
        if (numericInput) {
            numericInput.value = '';
            numericInput.placeholder = 'Type your answer...';
            numericInput.focus();
        }
        if (numericSubmitBtn) {
            numericSubmitBtn.textContent = t.submitAnswer;
            numericSubmitBtn.onclick = () => {
                if (state.answered) return;
                const ans = (numericInput && numericInput.value || '').trim().toLowerCase();
                const correctAns = (q.answer || '').trim().toLowerCase();
                const correct = ans === correctAns;
                state.answered = true;
                if (correct) state.score++;
                // Visual feedback on input
                if (numericInput) {
                    numericInput.style.borderColor = correct ? '#34d399' : '#f87171';
                    numericInput.style.background = correct ? 'rgba(52, 211, 153, 0.1)' : 'rgba(248, 113, 113, 0.1)';
                }
                showNotesFeedback(correct, 'Answer: ' + q.answer, '');
                nextBtn.disabled = false;
                if (scoreEl) scoreEl.textContent = t.scoreLabel + ': ' + state.score;
            };
            // Allow Enter key to submit
            if (numericInput) {
                numericInput.onkeydown = (e) => {
                    if (e.key === 'Enter' && !state.answered) {
                        numericSubmitBtn.onclick();
                    }
                };
            }
        }
    } else if (q.type === 'order') {
        promptEl.innerHTML = '<strong>🔢 Arrange the steps in correct order</strong><br><span style="color:var(--text-muted);font-size:0.9rem;">Drag to reorder or use the arrows. Top = first step.</span>';
        customArea.classList.remove('hidden');
        state.orderIndices = shuffle(q.steps.map((_, i) => i));
        const list = document.createElement('div');
        list.className = 'order-list';
        let draggedIdx = null;

        function refreshOrderRows() {
            list.innerHTML = '';
            state.orderIndices.forEach((stepIdx, pos) => {
                const row = document.createElement('div');
                row.className = 'order-row';
                row.draggable = true;
                row.dataset.pos = String(pos);
                row.dataset.stepIdx = String(stepIdx);

                // Drag handle
                const dragHandle = document.createElement('div');
                dragHandle.className = 'order-drag-handle';
                dragHandle.innerHTML = '<span></span><span></span><span></span>';
                row.appendChild(dragHandle);

                // Step number badge
                const stepNum = document.createElement('div');
                stepNum.className = 'order-step-number';
                stepNum.textContent = String(pos + 1);
                row.appendChild(stepNum);

                // Step text
                const span = document.createElement('span');
                span.className = 'order-text';
                span.textContent = q.steps[stepIdx];
                row.appendChild(span);

                // Up/down buttons
                const btnWrap = document.createElement('div');
                btnWrap.className = 'order-buttons';

                const upBtn = document.createElement('button');
                upBtn.type = 'button';
                upBtn.innerHTML = '↑';
                upBtn.className = 'order-btn';
                upBtn.disabled = pos === 0;
                upBtn.onclick = (e) => {
                    e.stopPropagation();
                    if (pos === 0 || state.answered) return;
                    [state.orderIndices[pos - 1], state.orderIndices[pos]] = [state.orderIndices[pos], state.orderIndices[pos - 1]];
                    refreshOrderRows();
                };

                const downBtn = document.createElement('button');
                downBtn.type = 'button';
                downBtn.innerHTML = '↓';
                downBtn.className = 'order-btn';
                downBtn.disabled = pos === state.orderIndices.length - 1;
                downBtn.onclick = (e) => {
                    e.stopPropagation();
                    if (pos === state.orderIndices.length - 1 || state.answered) return;
                    [state.orderIndices[pos], state.orderIndices[pos + 1]] = [state.orderIndices[pos + 1], state.orderIndices[pos]];
                    refreshOrderRows();
                };

                btnWrap.appendChild(upBtn);
                btnWrap.appendChild(downBtn);
                row.appendChild(btnWrap);

                // Drag events
                row.addEventListener('dragstart', (e) => {
                    if (state.answered) { e.preventDefault(); return; }
                    draggedIdx = pos;
                    row.classList.add('dragging');
                    e.dataTransfer.effectAllowed = 'move';
                    e.dataTransfer.setData('text/plain', String(pos));
                });
                row.addEventListener('dragend', () => {
                    row.classList.remove('dragging');
                    draggedIdx = null;
                    list.querySelectorAll('.order-row').forEach(r => r.classList.remove('drag-over'));
                });
                row.addEventListener('dragover', (e) => {
                    if (state.answered) return;
                    e.preventDefault();
                    const targetPos = Number(row.dataset.pos);
                    if (draggedIdx !== null && draggedIdx !== targetPos) {
                        row.classList.add('drag-over');
                    }
                });
                row.addEventListener('dragleave', () => {
                    row.classList.remove('drag-over');
                });
                row.addEventListener('drop', (e) => {
                    e.preventDefault();
                    row.classList.remove('drag-over');
                    if (state.answered) return;
                    const fromPos = Number(e.dataTransfer.getData('text/plain'));
                    const toPos = Number(row.dataset.pos);
                    if (fromPos === toPos || Number.isNaN(fromPos) || Number.isNaN(toPos)) return;
                    // Reorder array
                    const moved = state.orderIndices.splice(fromPos, 1)[0];
                    state.orderIndices.splice(toPos, 0, moved);
                    refreshOrderRows();
                });

                list.appendChild(row);
            });
        }
        refreshOrderRows();
        customArea.appendChild(list);
        nextBtn.disabled = false;

        const checkOrder = () => {
            const order = state.orderIndices;
            let allCorrect = true;
            for (let i = 0; i < q.correctOrder.length; i++) {
                if (order[i] !== q.correctOrder[i]) { allCorrect = false; break; }
            }
            // Show correct/incorrect on each row
            list.querySelectorAll('.order-row').forEach((row, pos) => {
                const stepIdx = Number(row.dataset.stepIdx);
                if (stepIdx === q.correctOrder[pos]) {
                    row.classList.add('correct');
                } else {
                    row.classList.add('incorrect');
                }
                row.draggable = false;
            });
            if (allCorrect) state.score++;
            const correctSequence = q.correctOrder.map((i, idx) => (idx + 1) + '. ' + q.steps[i]).join('\n');
            showNotesFeedback(allCorrect, 'Correct order:\n' + correctSequence, '');
            state.answered = true;
        };

        nextBtn.onclick = () => {
            if (state.answered) { advanceNotesQuestion(); return; }
            checkOrder();
            state.answered = true;
        };
        return;
    } else if (q.type === 'tf') {
        promptEl.innerHTML = '<strong>❓ Is this statement TRUE or FALSE?</strong><br><span style="margin-top:8px;display:block;">' + escapeHtml(q.statement) + '</span>';
        choicesGrid.classList.remove('hidden');
        choicesGrid.classList.add('tf-grid');
        const choices = [
            { label: 'TRUE', icon: '✓', cls: 'tf-true' },
            { label: 'FALSE', icon: '✗', cls: 'tf-false' }
        ];
        choices.forEach((item, i) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'choice-btn tf-btn ' + item.cls;
            btn.dataset.tf = String(i === 0);
            // Icon badge
            const iconSpan = document.createElement('span');
            iconSpan.className = 'choice-letter';
            iconSpan.textContent = item.icon;
            btn.appendChild(iconSpan);
            // Label
            const textSpan = document.createElement('span');
            textSpan.className = 'choice-text';
            textSpan.textContent = item.label;
            btn.appendChild(textSpan);
            btn.addEventListener('click', () => {
                if (state.answered) return;
                state.answered = true;
                const userTrue = i === 0;
                const correct = userTrue === q.isTrue;
                if (correct) state.score++;
                btn.classList.add(correct ? 'correct' : 'wrong');
                // Highlight correct answer
                if (!correct) {
                    const correctIdx = q.isTrue ? 0 : 1;
                    const correctBtn = choicesGrid.querySelectorAll('.choice-btn')[correctIdx];
                    if (correctBtn) correctBtn.classList.add('correct');
                }
                showNotesFeedback(correct, (q.isTrue ? 'True' : 'False'), '');
                nextBtn.disabled = false;
                if (state.game.type === 'true_false_rush' && state.timeLeft > 0) {
                    setTimeout(() => {
                        state.currentIndex++;
                        state.answered = false;
                        renderNotesQuestion();
                    }, 600);
                }
            });
            choicesGrid.appendChild(btn);
        });
    } else if (q.type === 'multiselect') {
        promptEl.innerHTML = '<strong>☑️ Select ALL correct answers</strong><br><span style="margin-top:8px;display:block;color:var(--text-muted);font-size:0.95rem;">' + escapeHtml(q.prompt) + '</span>';
        customArea.classList.remove('hidden');
        state.multiselectChecked = new Set();
        const correctSet = new Set((q.correctIndices || []));
        const grid = document.createElement('div');
        grid.className = 'multiselect-grid';
        (q.options || []).forEach((opt, i) => {
            const option = document.createElement('div');
            option.className = 'multiselect-option';
            option.dataset.index = String(i);
            // Checkbox visual
            const checkbox = document.createElement('div');
            checkbox.className = 'multiselect-checkbox';
            option.appendChild(checkbox);
            // Text
            const text = document.createElement('span');
            text.className = 'multiselect-text';
            text.textContent = opt;
            option.appendChild(text);
            option.addEventListener('click', () => {
                if (state.answered) return;
                if (state.multiselectChecked.has(i)) {
                    state.multiselectChecked.delete(i);
                    option.classList.remove('selected');
                } else {
                    state.multiselectChecked.add(i);
                    option.classList.add('selected');
                }
            });
            grid.appendChild(option);
        });
        customArea.appendChild(grid);
        nextBtn.onclick = () => {
            if (state.answered) { advanceNotesQuestion(); return; }
            const checked = state.multiselectChecked;
            let allCorrect = correctSet.size === checked.size && [...checked].every(i => correctSet.has(i));
            if (allCorrect) state.score++;
            // Show correct/incorrect on each option
            grid.querySelectorAll('.multiselect-option').forEach((opt) => {
                const idx = Number(opt.dataset.index);
                const isCorrect = correctSet.has(idx);
                const wasSelected = checked.has(idx);
                if (isCorrect) {
                    opt.classList.add('correct');
                    opt.classList.add('selected');
                } else if (wasSelected && !isCorrect) {
                    opt.classList.add('incorrect');
                }
            });
            const correctText = (q.correctIndices || []).map(i => q.options[i]).join(', ');
            showNotesFeedback(allCorrect, correctText, '');
            state.answered = true;
        };
        nextBtn.disabled = false;
        return;
    } else if (q.type === 'hangman') {
        const word = (q.word || '').toUpperCase();
        const hint = q.hint || '';
        promptEl.innerHTML = '<strong>🔤 Guess the word!</strong>' + (hint ? '<br><span style="color:var(--text-muted);font-size:0.9rem;">Hint: ' + escapeHtml(hint) + '</span>' : '');
        customArea.classList.remove('hidden');
        customArea.innerHTML = '';
        const letters = word.split('');
        const maxWrong = 6;
        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
        let wrongCount = 0;
        const revealed = letters.map(ch => ch === ' ');

        const hangmanWrap = document.createElement('div');
        hangmanWrap.className = 'hangman-wrap';
        const figure = document.createElement('div');
        figure.className = 'hangman-figure';
        figure.innerHTML = '<span class="hangman-drawing"></span><span class="hangman-wrong"></span>';
        hangmanWrap.appendChild(figure);
        const wordEl = document.createElement('div');
        wordEl.className = 'hangman-word';
        letters.forEach((ch, i) => {
            const span = document.createElement('span');
            span.className = 'hangman-char';
            span.dataset.index = String(i);
            span.textContent = ch === ' ' ? ' ' : '_';
            if (ch === ' ') span.classList.add('space');
            wordEl.appendChild(span);
        });
        hangmanWrap.appendChild(wordEl);
        const alphaWrap = document.createElement('div');
        alphaWrap.className = 'hangman-alphabet';
        const used = new Set();
        function updateDrawing() {
            const wrongEl = figure.querySelector('.hangman-wrong');
            if (wrongCount > 0) {
                wrongEl.textContent = (lang === 'filipino' ? 'Mali: ' : 'Wrong: ') + wrongCount + '/' + maxWrong;
            }
            figure.querySelector('.hangman-drawing').setAttribute('data-wrong', String(wrongCount));
        }
        function checkWin() {
            if (revealed.every(Boolean)) {
                state.score++;
                showNotesFeedback(true, 'You got it! 🎉', '');
                nextBtn.disabled = false;
                if (scoreEl) scoreEl.textContent = t.scoreLabel + ': ' + state.score;
                // Disable all remaining buttons
                alphaWrap.querySelectorAll('.hangman-letter').forEach(b => b.disabled = true);
                return true;
            }
            if (wrongCount >= maxWrong) {
                letters.forEach((ch, i) => {
                    const charEl = wordEl.querySelector('.hangman-char[data-index="' + i + '"]');
                    if (!revealed[i]) {
                        charEl.textContent = ch;
                        charEl.classList.add('revealed');
                    }
                });
                showNotesFeedback(false, 'The word was: ' + word, '');
                nextBtn.disabled = false;
                if (scoreEl) scoreEl.textContent = t.scoreLabel + ': ' + state.score;
                alphaWrap.querySelectorAll('.hangman-letter').forEach(b => b.disabled = true);
                return true;
            }
            return false;
        }
        alphabet.forEach((letter) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'hangman-letter';
            btn.textContent = letter;
            btn.addEventListener('click', () => {
                if (used.has(letter) || btn.disabled) return;
                used.add(letter);
                btn.disabled = true;
                let found = false;
                letters.forEach((ch, i) => {
                    if (ch === letter) {
                        revealed[i] = true;
                        const charEl = wordEl.querySelector('.hangman-char[data-index="' + i + '"]');
                        charEl.textContent = letter;
                        charEl.classList.add('revealed');
                        found = true;
                    }
                });
                if (found) {
                    btn.classList.add('correct-letter');
                } else {
                    btn.classList.add('wrong-letter');
                    wrongCount += 1;
                    updateDrawing();
                }
                checkWin();
            });
            alphaWrap.appendChild(btn);
        });
        hangmanWrap.appendChild(alphaWrap);
        customArea.appendChild(hangmanWrap);
        updateDrawing();
    } else if (q.type === 'memory_cards' && q.pairs) {
        promptEl.innerHTML = '<strong>🃏 Memory Match!</strong><br><span style="color:var(--text-muted);font-size:0.9rem;">' + (lang === 'filipino' ? 'I-flip ang dalawang card para hanapin ang magkapareho.' : 'Flip cards to find matching term & definition pairs.') + '</span>';
        customArea.classList.remove('hidden');
        customArea.innerHTML = '';
        const pairs = q.pairs;
        const deck = [];
        pairs.forEach((p, pairIdx) => {
            const term = p.left && (p.left.fil || p.left.en) ? (lang === 'filipino' ? p.left.fil : p.left.en) : (p.left || '');
            const def = p.right && (p.right.fil || p.right.en) ? (lang === 'filipino' ? p.right.fil : p.right.en) : (p.right || '');
            deck.push({ text: term, pairIdx, face: 'term' });
            deck.push({ text: def, pairIdx, face: 'def' });
        });
        const shuffledDeck = shuffle(deck);
        // Progress indicator
        const progressWrap = document.createElement('div');
        progressWrap.style.cssText = 'text-align:center;margin-bottom:12px;color:var(--text-muted);font-size:0.9rem;';
        progressWrap.innerHTML = 'Pairs found: <span id="memory-progress">0</span>/' + pairs.length;
        customArea.appendChild(progressWrap);
        const grid = document.createElement('div');
        grid.className = 'memory-grid';
        let flipped = [];
        let matchedCount = 0;
        let locked = false;
        shuffledDeck.forEach((card, i) => {
            const el = document.createElement('button');
            el.type = 'button';
            el.className = 'memory-card';
            el.dataset.pairIdx = String(card.pairIdx);
            el.dataset.index = String(i);
            el.innerHTML = '<div class="memory-card-inner"><span class="memory-card-back">?</span><span class="memory-card-front">' + escapeHtml(card.text) + '</span></div>';
            el.addEventListener('click', () => {
                if (locked || el.classList.contains('flipped') || el.classList.contains('matched')) return;
                el.classList.add('flipped');
                flipped.push({ el, pairIdx: card.pairIdx });
                if (flipped.length === 2) {
                    locked = true;
                    const [a, b] = flipped;
                    if (a.pairIdx === b.pairIdx) {
                        setTimeout(() => {
                            a.el.classList.add('matched');
                            b.el.classList.add('matched');
                            matchedCount += 1;
                            const progressEl = document.getElementById('memory-progress');
                            if (progressEl) progressEl.textContent = String(matchedCount);
                            locked = false;
                            if (matchedCount === pairs.length) {
                                state.score++;
                                showNotesFeedback(true, 'All pairs matched! 🎉', '');
                                nextBtn.disabled = false;
                                if (scoreEl) scoreEl.textContent = t.scoreLabel + ': ' + state.score;
                            }
                        }, 400);
                    } else {
                        setTimeout(() => {
                            a.el.classList.remove('flipped');
                            b.el.classList.remove('flipped');
                            locked = false;
                        }, 900);
                    }
                    flipped = [];
                }
            });
            grid.appendChild(el);
        });
        customArea.appendChild(grid);
    }

    nextBtn.onclick = () => advanceNotesQuestion();
}

function advanceNotesQuestion() {
    const state = notesGameState;
    state.currentIndex++;
    state.answered = false;
    state.matchPlaced = null;
    state.orderIndices = null;
    state.multiselectChecked = null;
    renderNotesQuestion();
}

function initNotesGameEngine() {
    const modal = document.getElementById('game-modal');
    const startBtn = document.getElementById('game-start-btn');
    const nextBtn = document.getElementById('game-next-btn');
    const backBtn = document.getElementById('game-back-btn');
    const restartBtn = document.getElementById('game-restart-btn');
    const resultBackBtn = document.getElementById('game-result-back-btn');
    const modalClose = document.getElementById('game-modal-close');

    if (!modal || !startBtn) return;

    startBtn.onclick = null;

    backBtn.addEventListener('click', () => {
        const state = notesGameState;
        if (state.timerInterval) {
            clearInterval(state.timerInterval);
            state.timerInterval = null;
        }
        document.getElementById('notes-question-screen').classList.add('hidden');
        document.getElementById('notes-start-screen').classList.remove('hidden');
    });

    restartBtn.addEventListener('click', () => notesGameEngineStart());
    resultBackBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            if (notesGameState.timerInterval) {
                clearInterval(notesGameState.timerInterval);
                notesGameState.timerInterval = null;
            }
            modal.classList.add('hidden');
        });
    }
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            if (notesGameState.timerInterval) clearInterval(notesGameState.timerInterval);
            modal.classList.add('hidden');
        }
    });
}

function applyNotesLanguage(lang) {
    const t = notesTranslations[lang] || notesTranslations.english;

    const brand = document.getElementById('notes-brand-text');
    const goGamesBtn = document.getElementById('notes-go-games-btn');
    const backBtn = document.getElementById('notes-back-btn');
    const pageTitle = document.getElementById('notes-page-title');
    const pageSubtitle = document.getElementById('notes-page-subtitle');
    const notesTitle = document.getElementById('notes-panel-title');
    const submitBtn = document.getElementById('submit-notes');
    const clearBtn = document.getElementById('clear-notes');
    const hint = document.getElementById('notes-hint');
    const generatedTitle = document.getElementById('generated-title');
    const generatedHintEl = document.getElementById('generated-hint');
    const notesLangLabel = document.getElementById('notes-lang-label');
    const notesLangSelect = document.getElementById('notes-language-select');

    if (brand) brand.textContent = t.brand;
    if (goGamesBtn) goGamesBtn.textContent = t.goGames;
    if (backBtn) backBtn.textContent = t.backHome;
    if (pageTitle) pageTitle.textContent = t.pageTitle;
    if (pageSubtitle) pageSubtitle.textContent = t.pageSubtitle;
    if (notesTitle) notesTitle.textContent = t.notesTitle;
    if (submitBtn) submitBtn.textContent = t.submitBtn;
    if (clearBtn) clearBtn.textContent = t.clearBtn;
    if (hint) hint.textContent = t.hint;
    if (generatedTitle) generatedTitle.textContent = t.generatedTitle;
    if (generatedHintEl) generatedHintEl.textContent = t.generatedHint || '';
    if (notesLangLabel) notesLangLabel.textContent = t.headerLanguage;
    if (notesLangSelect) notesLangSelect.value = lang;
}

function initNotesUI() {
    const notesInput = document.getElementById('notes-input');
    const counter = document.getElementById('notes-counter');
    const submitBtn = document.getElementById('submit-notes');
    const clearBtn = document.getElementById('clear-notes');
    const generatedPanel = document.getElementById('generated-panel');
    const generatedGrid = document.getElementById('generated-grid');
    const generatedSubtitle = document.getElementById('generated-subtitle');

    if (!notesInput || !counter || !submitBtn || !clearBtn || !generatedPanel || !generatedGrid || !generatedSubtitle) return;

    // On load: hide generated panel and clear grid (keep localStorage so game pages can read notes content)
    notesInput.value = '';
    generatedPanel.classList.add('hidden');
    generatedGrid.innerHTML = '';
    if (generatedSubtitle) generatedSubtitle.textContent = '';

    function updateCounter() {
        const lang = getCurrentLanguageForNotes();
        const t = notesTranslations[lang] || notesTranslations.english;
        counter.textContent = `${notesInput.value.length} ${t.counterSuffix}`;
    }

    updateCounter();
    notesInput.addEventListener('input', updateCounter);

    function renderGeneratedGames(notes) {
        const cleanNotes = notes.trim();
        if (!cleanNotes) {
            generatedPanel.classList.add('hidden');
            return;
        }

        const { games, keywords, parsed } = buildGamesFromNotes(cleanNotes);
        const notesContent = buildNotesContentForFullPageGames(parsed);

        const lang = getCurrentLanguageForNotes();
        const t = notesTranslations[lang] || notesTranslations.english;

        generatedSubtitle.textContent =
            keywords.length
                ? `${t.detectedKeywordsPrefix} ${keywords.slice(0, 8).join(', ')}`
                : t.generatedFromNotes;

        // Cards are links to full-page games (no popup)—engaging like games.html
        generatedGrid.innerHTML = games
            .map(g => `
                <a href="${escapeHtml(g.href)}" class="game-card game-item" data-game-id="${escapeHtml(g.id)}">
                    <div class="game-card-thumb">
                        <span class="game-emoji">${escapeHtml(g.icon || '🎮')}</span>
                    </div>
                    <div class="game-card-body">
                        <h3 class="game-title">${escapeHtml(g.title)}</h3>
                        <p class="game-desc">${escapeHtml(g.desc)}</p>
                        <span class="play-badge">Play</span>
                    </div>
                </a>
            `)
            .join('');

        try {
            localStorage.setItem('mathpereGeneratedGames', JSON.stringify({ games, keywords, parsed, createdAt: Date.now() }));
            localStorage.setItem('mathpereNotesContent', JSON.stringify(notesContent));
        } catch (e) {}

        generatedPanel.classList.remove('hidden');
    }

    submitBtn.addEventListener('click', () => renderGeneratedGames(notesInput.value));

    clearBtn.addEventListener('click', () => {
        notesInput.value = '';
        updateCounter();
        generatedPanel.classList.add('hidden');
        generatedGrid.innerHTML = '';
        generatedSubtitle.textContent = '';
        try {
            localStorage.removeItem('mathpereNotes');
            localStorage.removeItem('mathpereGeneratedGames');
            localStorage.removeItem('mathpereNotesContent');
        } catch (e) {}
    });
}

function initNotesLanguageSelect() {
    const select = document.getElementById('notes-language-select');
    if (!select) return;
    select.value = getCurrentLanguageForNotes();
    select.addEventListener('change', () => {
        const lang = select.value;
        if (lang !== 'english' && lang !== 'filipino') return;
        try {
            localStorage.setItem('mathpereLanguage', lang);
            const playerRaw = localStorage.getItem('mathperePlayer');
            if (playerRaw) {
                const p = JSON.parse(playerRaw);
                p.language = lang;
                localStorage.setItem('mathperePlayer', JSON.stringify(p));
            }
        } catch (e) {}
        applyNotesLanguage(lang);
        loadPlayerSummary();
    });
}

document.addEventListener('DOMContentLoaded', () => {
    applyNotesLanguage(getCurrentLanguageForNotes());
    loadPlayerSummary();
    initNotesLanguageSelect();
    initNotesGameEngine();
    initNotesUI();
});

