/**
 * Class 12th Exam Tracker - Enhanced JavaScript Application
 * Features:
 * - Mission Board Exams Tracker (56 chapters: PCB 37 + English 19, Feb 1st countdown)
 * - Half Yearly Exams Tracker (38 chapters: PCB 19 + English 19, Oct 15 2026 countdown)
 * - Latest Rationalized NCERT English Core (Flamingo: 8 Prose + 5 Poetry, Vistas: 6 Chapters)
 * - Independent LocalStorage Persistence (Safe JSON parsing, existing keys preserved)
 * - Enhanced Deep Focus Study Session (Presets, Progress Bar, Audio Chimes, WakeLock, Keyboard Shortcuts)
 * - Advanced Study Analytics (7-Day Chart, Streak Calculation, Drift-Free Live Time Sync)
 * - Interactive Chapter Search (by title, chapter number, book, section, or author) & Clear button
 * - Progressive Web App (PWA) Manifest & Install Prompt Support
 */

// ============================================================================
// 1. SYLLABUS DEFINITIONS
// ============================================================================

// Shared Latest Rationalized NCERT Class 12 English Core Chapters (19 Total)
// Excluded deleted chapters:
// - Flamingo Poetry: "An Elementary School Classroom in a Slum" (Stephen Spender)
// - Vistas: "Should Wizard Hit Mommy?" (John Updike), "Evans Tries an O-Level" (Colin Dexter)
const englishChapters = {
    flamingoProse: [
        { num: 1, name: "The Last Lesson", author: "Alphonse Daudet", badge: "Ch 1", book: "Flamingo Prose" },
        { num: 2, name: "Lost Spring", author: "Anees Jung", badge: "Ch 2", book: "Flamingo Prose" },
        { num: 3, name: "Deep Water", author: "William Douglas", badge: "Ch 3", book: "Flamingo Prose" },
        { num: 4, name: "The Rattrap", author: "Selma Lagerlöf", badge: "Ch 4", book: "Flamingo Prose" },
        { num: 5, name: "Indigo", author: "Louis Fischer", badge: "Ch 5", book: "Flamingo Prose" },
        { num: 6, name: "Poets and Pancakes", author: "Asokamitran", badge: "Ch 6", book: "Flamingo Prose" },
        { num: 7, name: "The Interview", author: "Christopher Silvester & Umberto Eco", badge: "Ch 7", book: "Flamingo Prose" },
        { num: 8, name: "Going Places", author: "A. R. Barton", badge: "Ch 8", book: "Flamingo Prose" }
    ],
    flamingoPoetry: [
        { num: 1, name: "My Mother at Sixty-six", author: "Kamala Das", badge: "Poem 1", book: "Flamingo Poetry" },
        { num: 2, name: "Keeping Quiet", author: "Pablo Neruda", badge: "Poem 2", book: "Flamingo Poetry" },
        { num: 3, name: "A Thing of Beauty", author: "John Keats", badge: "Poem 3", book: "Flamingo Poetry" },
        { num: 4, name: "A Roadside Stand", author: "Robert Frost", badge: "Poem 4", book: "Flamingo Poetry" },
        { num: 5, name: "Aunt Jennifer’s Tigers", author: "Adrienne Rich", badge: "Poem 5", book: "Flamingo Poetry" }
    ],
    vistas: [
        { num: 1, name: "The Third Level", author: "Jack Finney", badge: "Ch 1", book: "Vistas Supplementary" },
        { num: 2, name: "The Tiger King", author: "Kalki", badge: "Ch 2", book: "Vistas Supplementary" },
        { num: 3, name: "Journey to the End of the Earth", author: "Tishani Doshi", badge: "Ch 3", book: "Vistas Supplementary" },
        { num: 4, name: "The Enemy", author: "Pearl S. Buck", badge: "Ch 4", book: "Vistas Supplementary" },
        { num: 5, name: "On the Face of It", author: "Susan Hill", badge: "Ch 5", book: "Vistas Supplementary" },
        { num: 6, name: "Memories of Childhood", author: "Zitkala-Sa & Bama", badge: "Ch 6", book: "Vistas Supplementary" }
    ]
};

function buildEnglishList(items, idPrefix) {
    return items.map(item => ({
        id: `${idPrefix}-${item.num}`,
        chNum: item.num,
        badgeText: item.badge,
        name: item.name,
        author: item.author,
        book: item.book
    }));
}

// Full Board Exam Syllabus (56 Chapters Total: 37 PCB + 19 English)
const boardSyllabus = {
    physics: [
        { id: "phy-1", chNum: 1, name: "Electric Charges and Fields" },
        { id: "phy-2", chNum: 2, name: "Electrostatic Potential and Capacitance" },
        { id: "phy-3", chNum: 3, name: "Current Electricity" },
        { id: "phy-4", chNum: 4, name: "Moving Charges and Magnetism" },
        { id: "phy-5", chNum: 5, name: "Magnetism and Matter" },
        { id: "phy-6", chNum: 6, name: "Electromagnetic Induction" },
        { id: "phy-7", chNum: 7, name: "Alternating Current" },
        { id: "phy-8", chNum: 8, name: "Electromagnetic Waves" },
        { id: "phy-9", chNum: 9, name: "Ray Optics and Optical Instruments" },
        { id: "phy-10", chNum: 10, name: "Wave Optics" },
        { id: "phy-11", chNum: 11, name: "Dual Nature of Radiation and Matter" },
        { id: "phy-12", chNum: 12, name: "Atoms" },
        { id: "phy-13", chNum: 13, name: "Nuclei" },
        { id: "phy-14", chNum: 14, name: "Semiconductor Electronics" }
    ],
    chemistry: [
        { id: "chem-1", chNum: 1, name: "Solutions" },
        { id: "chem-2", chNum: 2, name: "Electrochemistry" },
        { id: "chem-3", chNum: 3, name: "Chemical Kinetics" },
        { id: "chem-4", chNum: 4, name: "d- and f-Block Elements" },
        { id: "chem-5", chNum: 5, name: "Coordination Compounds" },
        { id: "chem-6", chNum: 6, name: "Haloalkanes and Haloarenes" },
        { id: "chem-7", chNum: 7, name: "Alcohols, Phenols and Ethers" },
        { id: "chem-8", chNum: 8, name: "Aldehydes, Ketones and Carboxylic Acids" },
        { id: "chem-9", chNum: 9, name: "Amines" },
        { id: "chem-10", chNum: 10, name: "Biomolecules" }
    ],
    biology: [
        { id: "bio-1", chNum: 1, name: "Sexual Reproduction in Flowering Plants" },
        { id: "bio-2", chNum: 2, name: "Human Reproduction" },
        { id: "bio-3", chNum: 3, name: "Reproductive Health" },
        { id: "bio-4", chNum: 4, name: "Principles of Inheritance and Variation" },
        { id: "bio-5", chNum: 5, name: "Molecular Basis of Inheritance" },
        { id: "bio-6", chNum: 6, name: "Evolution" },
        { id: "bio-7", chNum: 7, name: "Human Health and Disease" },
        { id: "bio-8", chNum: 8, name: "Microbes in Human Welfare" },
        { id: "bio-9", chNum: 9, name: "Biotechnology: Principles and Processes" },
        { id: "bio-10", chNum: 10, name: "Biotechnology and its Applications" },
        { id: "bio-11", chNum: 11, name: "Organisms and Populations" },
        { id: "bio-12", chNum: 12, name: "Ecosystem" },
        { id: "bio-13", chNum: 13, name: "Biodiversity and Conservation" }
    ],
    flamingoProse: buildEnglishList(englishChapters.flamingoProse, "eng-flp"),
    flamingoPoetry: buildEnglishList(englishChapters.flamingoPoetry, "eng-flpo"),
    vistas: buildEnglishList(englishChapters.vistas, "eng-vis")
};

// Half Yearly Exam Syllabus (38 Chapters Total: 19 PCB + 19 English)
// Physics: Chapters 1 to 8 (8 chapters)
// Chemistry: Chapters 1 to 5 (5 chapters)
// Biology: Chapters 4, 7, 11, 12, 13, 8 (6 chapters)
// English: Latest NCERT Flamingo (8 Prose + 5 Poetry) & Vistas (6 Chapters)
const halfYearlySyllabus = {
    physics: [
        { id: "hy-phy-1", chNum: 1, name: "Electric Charges and Fields" },
        { id: "hy-phy-2", chNum: 2, name: "Electrostatic Potential and Capacitance" },
        { id: "hy-phy-3", chNum: 3, name: "Current Electricity" },
        { id: "hy-phy-4", chNum: 4, name: "Moving Charges and Magnetism" },
        { id: "hy-phy-5", chNum: 5, name: "Magnetism and Matter" },
        { id: "hy-phy-6", chNum: 6, name: "Electromagnetic Induction" },
        { id: "hy-phy-7", chNum: 7, name: "Alternating Current" },
        { id: "hy-phy-8", chNum: 8, name: "Electromagnetic Waves" }
    ],
    chemistry: [
        { id: "hy-chem-1", chNum: 1, name: "Solutions" },
        { id: "hy-chem-2", chNum: 2, name: "Electrochemistry" },
        { id: "hy-chem-3", chNum: 3, name: "Chemical Kinetics" },
        { id: "hy-chem-4", chNum: 4, name: "d- and f-Block Elements" },
        { id: "hy-chem-5", chNum: 5, name: "Coordination Compounds" }
    ],
    biology: [
        { id: "hy-bio-4", chNum: 4, name: "Principles of Inheritance and Variation" },
        { id: "hy-bio-7", chNum: 7, name: "Human Health and Disease" },
        { id: "hy-bio-11", chNum: 11, name: "Organisms and Populations" },
        { id: "hy-bio-12", chNum: 12, name: "Ecosystem" },
        { id: "hy-bio-13", chNum: 13, name: "Biodiversity and Conservation" },
        { id: "hy-bio-8", chNum: 8, name: "Microbes in Human Welfare" }
    ],
    flamingoProse: buildEnglishList(englishChapters.flamingoProse, "hy-eng-flp"),
    flamingoPoetry: buildEnglishList(englishChapters.flamingoPoetry, "hy-eng-flpo"),
    vistas: buildEnglishList(englishChapters.vistas, "hy-eng-vis")
};

// Visual Badge Mapping by Subject Key
const SUBJECT_BADGE_CLASSES = {
    physics: "badge-blue",
    chemistry: "badge-purple",
    biology: "badge-green",
    flamingoProse: "badge-amber",
    flamingoPoetry: "badge-rose",
    vistas: "badge-teal"
};

// ============================================================================
// 2. STATE & STORAGE MANAGEMENT (STRICTLY SEPARATE KEYS, SAFE PARSING)
// ============================================================================

function safeGetJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw);
        return (parsed && typeof parsed === 'object') ? parsed : fallback;
    } catch (err) {
        console.warn(`Failed to parse localStorage key "${key}":`, err);
        return fallback;
    }
}

function safeSetJSON(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
        console.warn(`Failed to save localStorage key "${key}":`, err);
    }
}

// Board / Full Syllabus Progress
let boardProgress = safeGetJSON('class12_progress_v2', {});

// Half Yearly Syllabus Progress
let halfYearlyProgress = safeGetJSON('class12_halfyearly_progress_v1', {});

// Active Filter Query
let activeSearchQuery = "";

// Save Board Progress
function saveBoardProgress() {
    safeSetJSON('class12_progress_v2', boardProgress);
    updateBoardDashboard();
}

// Save Half Yearly Progress
function saveHalfYearlyProgress() {
    safeSetJSON('class12_halfyearly_progress_v1', halfYearlyProgress);
    updateHalfYearlyDashboard();
}

// Toggle Board Chapter Completion
function toggleBoardChapter(id, chapterName) {
    if (boardProgress[id]) {
        delete boardProgress[id];
        showToast(`${chapterName || 'Chapter'} uncompleted`, '↩️');
    } else {
        boardProgress[id] = true;
        showToast(`${chapterName || 'Chapter'} marked done!`, '🎉');
    }
    saveBoardProgress();
}

// Toggle Half Yearly Chapter Completion
function toggleHalfYearlyChapter(id, chapterName) {
    if (halfYearlyProgress[id]) {
        delete halfYearlyProgress[id];
        showToast(`${chapterName || 'Chapter'} uncompleted`, '↩️');
    } else {
        halfYearlyProgress[id] = true;
        showToast(`${chapterName || 'Chapter'} marked done!`, '🎉');
    }
    saveHalfYearlyProgress();
}

// ============================================================================
// 3. TOAST NOTIFICATION SYSTEM
// ============================================================================

let toastTimeout = null;

function showToast(message, icon = '🎉') {
    const toast = document.getElementById('toast-notification');
    const toastMsg = document.getElementById('toast-message');
    const toastIcon = document.getElementById('toast-icon');

    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    if (toastIcon) toastIcon.textContent = icon;

    toast.classList.add('toast-visible');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('toast-visible');
    }, 2800);
}

// ============================================================================
// 4. UI RENDERING & DASHBOARDS
// ============================================================================

function matchesSearchQuery(chapter, subject, query) {
    if (!query) return true;
    const q = query.toLowerCase();
    const badge = (chapter.badgeText || `Ch ${chapter.chNum}`).toLowerCase();
    const name = (chapter.name || '').toLowerCase();
    const author = (chapter.author || '').toLowerCase();
    const book = (chapter.book || subject).toLowerCase();

    return (
        name.includes(q) ||
        badge.includes(q) ||
        `ch ${chapter.chNum}`.includes(q) ||
        `chapter ${chapter.chNum}`.includes(q) ||
        author.includes(q) ||
        book.includes(q)
    );
}

// Generic Safe DOM List Renderer (No inline JS string interpolation / XSS-safe)
function renderChapterList(syllabusObj, progressObj, subject, containerId, onToggle) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    const chapters = (syllabusObj[subject] || []).filter(ch =>
        matchesSearchQuery(ch, subject, activeSearchQuery)
    );

    if (chapters.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'text-center py-5 text-slate-400 text-xs font-medium';
        empty.textContent = 'No matching chapters found';
        container.appendChild(empty);
        return;
    }

    const badgeClass = SUBJECT_BADGE_CLASSES[subject] || 'badge-blue';

    chapters.forEach((chapter) => {
        const label = document.createElement('label');
        label.className = 'checkbox-container';
        label.htmlFor = chapter.id;

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = chapter.id;
        checkbox.checked = Boolean(progressObj[chapter.id]);
        checkbox.addEventListener('change', () => onToggle(chapter.id, chapter.name));

        const checkmark = document.createElement('span');
        checkmark.className = 'checkmark';
        checkmark.setAttribute('aria-hidden', 'true');

        const textWrap = document.createElement('span');
        textWrap.className = 'chapter-text flex-1 flex items-center';

        const badge = document.createElement('span');
        badge.className = `chapter-badge ${badgeClass}`;
        badge.textContent = chapter.badgeText || `Ch ${chapter.chNum}`;

        const titleWrap = document.createElement('span');
        titleWrap.className = 'flex-1 min-w-0';

        const title = document.createElement('span');
        title.className = 'chapter-title block';
        title.textContent = chapter.name;
        titleWrap.appendChild(title);

        if (chapter.author) {
            const author = document.createElement('span');
            author.className = 'chapter-author';
            author.textContent = chapter.author;
            titleWrap.appendChild(author);
        }

        textWrap.appendChild(badge);
        textWrap.appendChild(titleWrap);

        label.appendChild(checkbox);
        label.appendChild(checkmark);
        label.appendChild(textWrap);
        container.appendChild(label);
    });
}

function renderAllLists() {
    // Board lists
    Object.keys(boardSyllabus).forEach(subject => {
        const map = {
            physics: 'physics-list',
            chemistry: 'chemistry-list',
            biology: 'biology-list',
            flamingoProse: 'flamingo-prose-list',
            flamingoPoetry: 'flamingo-poetry-list',
            vistas: 'vistas-list'
        };
        renderChapterList(boardSyllabus, boardProgress, subject, map[subject], toggleBoardChapter);
    });

    // Half Yearly lists
    Object.keys(halfYearlySyllabus).forEach(subject => {
        const map = {
            physics: 'hy-physics-list',
            chemistry: 'hy-chemistry-list',
            biology: 'hy-biology-list',
            flamingoProse: 'hy-flamingo-prose-list',
            flamingoPoetry: 'hy-flamingo-poetry-list',
            vistas: 'hy-vistas-list'
        };
        renderChapterList(halfYearlySyllabus, halfYearlyProgress, subject, map[subject], toggleHalfYearlyChapter);
    });
}

function computeSyllabusStats(syllabusObj, progressObj) {
    let totalChapters = 0;
    let totalCompleted = 0;
    const stats = {};

    for (const subject in syllabusObj) {
        const list = syllabusObj[subject];
        const done = list.reduce((acc, ch) => acc + (progressObj[ch.id] ? 1 : 0), 0);
        stats[subject] = { total: list.length, done };
        totalChapters += list.length;
        totalCompleted += done;
    }

    const flamingoDone = stats.flamingoProse.done + stats.flamingoPoetry.done;
    const flamingoTotal = stats.flamingoProse.total + stats.flamingoPoetry.total;
    const englishDone = flamingoDone + stats.vistas.done;
    const englishTotal = flamingoTotal + stats.vistas.total;

    return {
        totalChapters,
        totalCompleted,
        remaining: totalChapters - totalCompleted,
        percentage: totalChapters === 0 ? 0 : Math.round((totalCompleted / totalChapters) * 100),
        stats,
        flamingo: { done: flamingoDone, total: flamingoTotal },
        english: {
            done: englishDone,
            total: englishTotal,
            percent: englishTotal === 0 ? 0 : Math.round((englishDone / englishTotal) * 100)
        }
    };
}

function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}

function setWidth(id, percent) {
    const el = document.getElementById(id);
    if (el) el.style.width = `${percent}%`;
}

// Update Board Dashboard Statistics
function updateBoardDashboard() {
    const s = computeSyllabusStats(boardSyllabus, boardProgress);

    setText('board-total-badge', `Full ${s.totalChapters}-Chapter Board Coverage`);
    setText('percentage-text', `${s.percentage}%`);
    setText('completed-count', s.totalCompleted);
    setText('remaining-count', s.remaining);
    setText('total-count', s.totalChapters);
    setWidth('progress-fill', s.percentage);

    setText('phy-stats', `${s.stats.physics.done}/${s.stats.physics.total}`);
    setText('chem-stats', `${s.stats.chemistry.done}/${s.stats.chemistry.total}`);
    setText('bio-stats', `${s.stats.biology.done}/${s.stats.biology.total}`);

    setText('eng-total-stats', `${s.english.done}/${s.english.total}`);
    setWidth('eng-progress-fill', s.english.percent);
    setText('flamingo-stats', `${s.flamingo.done}/${s.flamingo.total}`);
    setText('vistas-stats', `${s.stats.vistas.done}/${s.stats.vistas.total}`);
}

// Update Half Yearly Dashboard Statistics
function updateHalfYearlyDashboard() {
    const s = computeSyllabusStats(halfYearlySyllabus, halfYearlyProgress);

    setText('hy-total-badge', `Targeted Midterm Focus • ${s.totalChapters} Chapters`);
    setText('hy-percentage-text', `${s.percentage}%`);
    setText('hy-completed-count', s.totalCompleted);
    setText('hy-remaining-count', s.remaining);
    setText('hy-total-count', s.totalChapters);
    setWidth('hy-progress-fill', s.percentage);

    // Mini Hero Cards
    setText('hy-phy-stats', `${s.stats.physics.done}/${s.stats.physics.total}`);
    setText('hy-chem-stats', `${s.stats.chemistry.done}/${s.stats.chemistry.total}`);
    setText('hy-bio-stats', `${s.stats.biology.done}/${s.stats.biology.total}`);
    setText('hy-eng-stats', `${s.english.done}/${s.english.total}`);

    const pct = (part) => part.total === 0 ? 0 : Math.round((part.done / part.total) * 100);
    setWidth('hy-phy-progress-fill', pct(s.stats.physics));
    setWidth('hy-chem-progress-fill', pct(s.stats.chemistry));
    setWidth('hy-bio-progress-fill', pct(s.stats.biology));
    setWidth('hy-eng-progress-fill', s.english.percent);

    // Column Headers
    setText('hy-col-phy-stats', `${s.stats.physics.done}/${s.stats.physics.total}`);
    setText('hy-col-chem-stats', `${s.stats.chemistry.done}/${s.stats.chemistry.total}`);
    setText('hy-col-bio-stats', `${s.stats.biology.done}/${s.stats.biology.total}`);

    setText('hy-eng-total-stats', `${s.english.done}/${s.english.total}`);
    setWidth('hy-eng-bar-fill', s.english.percent);
    setText('hy-flamingo-stats', `${s.flamingo.done}/${s.flamingo.total}`);
    setText('hy-vistas-stats', `${s.stats.vistas.done}/${s.stats.vistas.total}`);
}

// Search & Filter Handling
function handleChapterSearch(event) {
    activeSearchQuery = (event.target.value || '').trim();
    const clearBtn = document.getElementById('chapter-search-clear');
    if (clearBtn) {
        clearBtn.classList.toggle('hidden', activeSearchQuery.length === 0);
    }
    renderAllLists();
}

function clearChapterSearch() {
    const input = document.getElementById('chapter-search-input');
    const clearBtn = document.getElementById('chapter-search-clear');
    activeSearchQuery = "";
    if (input) {
        input.value = "";
        input.focus();
    }
    if (clearBtn) clearBtn.classList.add('hidden');
    renderAllLists();
}

// ============================================================================
// 5. SPA NAVIGATION (SECTION SWITCHING)
// ============================================================================

function switchSection(section, shouldScroll = true) {
    const targetSection = section === 'halfyearly' ? 'halfyearly' : 'board';
    const boardView = document.getElementById('board-view');
    const hyView = document.getElementById('halfyearly-view');
    const tabBoardBtn = document.getElementById('tab-btn-board');
    const tabHyBtn = document.getElementById('tab-btn-halfyearly');

    if (!boardView || !hyView) return;

    const showView = targetSection === 'halfyearly' ? hyView : boardView;
    const hideView = targetSection === 'halfyearly' ? boardView : hyView;
    const activeTab = targetSection === 'halfyearly' ? tabHyBtn : tabBoardBtn;
    const inactiveTab = targetSection === 'halfyearly' ? tabBoardBtn : tabHyBtn;

    hideView.classList.add('hidden');
    showView.classList.remove('hidden', 'section-fade');
    // Re-trigger entrance animation reliably
    void showView.offsetWidth;
    showView.classList.add('section-fade');

    if (inactiveTab) {
        inactiveTab.classList.remove('active', 'text-indigo-600', 'bg-white', 'shadow-sm');
        inactiveTab.classList.add('text-slate-600');
    }
    if (activeTab) {
        activeTab.classList.add('active', 'text-indigo-600', 'bg-white', 'shadow-sm');
        activeTab.classList.remove('text-slate-600');
    }

    try {
        localStorage.setItem('class12_active_section', targetSection);
    } catch (_) {
        // Ignore storage write errors
    }

    if (shouldScroll) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// ============================================================================
// 6. COUNTDOWN TIMERS
// ============================================================================

let boardTimerInterval = null;
let halfYearlyTimerInterval = null;

function updateCountdownElements(targetMs, ids, onPassed) {
    const diff = targetMs - Date.now();
    const daysEl = document.getElementById(ids.days);
    const hoursEl = document.getElementById(ids.hours);
    const minsEl = document.getElementById(ids.mins);
    const secsEl = document.getElementById(ids.secs);

    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    if (diff > 0) {
        const days = Math.floor(diff / 86400000);
        const hours = Math.floor((diff % 86400000) / 3600000);
        const minutes = Math.floor((diff % 3600000) / 60000);
        const seconds = Math.floor((diff % 60000) / 1000);

        daysEl.textContent = days.toString().padStart(2, '0');
        hoursEl.textContent = hours.toString().padStart(2, '0');
        minsEl.textContent = minutes.toString().padStart(2, '0');
        secsEl.textContent = seconds.toString().padStart(2, '0');
    } else {
        daysEl.textContent = "00";
        hoursEl.textContent = "00";
        minsEl.textContent = "00";
        secsEl.textContent = "00";
        if (onPassed) onPassed();
    }
}

// Target Date Timer (Board Exam: Feb 1st — rolls to next year automatically)
function initBoardTimer() {
    const now = new Date();
    let targetYear = now.getFullYear();

    // Month index 1 = February
    if (now.getMonth() > 1 || (now.getMonth() === 1 && now.getDate() >= 1)) {
        targetYear++;
    }

    const targetDate = new Date(targetYear, 1, 1, 0, 0, 0).getTime();
    const ids = { days: 'timer-days', hours: 'timer-hours', mins: 'timer-minutes', secs: 'timer-seconds' };

    clearInterval(boardTimerInterval);
    updateCountdownElements(targetDate, ids);
    boardTimerInterval = setInterval(() => updateCountdownElements(targetDate, ids), 1000);
}

// Target Date Timer (Half Yearly Exam: 15 October 2026)
function initHalfYearlyTimer() {
    // Month index 9 = October
    const targetDate = new Date(2026, 9, 15, 0, 0, 0).getTime();
    const ids = { days: 'hy-timer-days', hours: 'hy-timer-hours', mins: 'hy-timer-minutes', secs: 'hy-timer-seconds' };

    const markPassed = () => {
        const badge = document.getElementById('hy-timer-status-badge');
        const subtitle = document.getElementById('hy-timer-subtitle');
        if (badge) {
            badge.textContent = 'Completed';
            badge.className = 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/30 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex-shrink-0';
        }
        if (subtitle) {
            subtitle.textContent = 'Exam Date Passed (15 October 2026)';
        }
    };

    clearInterval(halfYearlyTimerInterval);
    updateCountdownElements(targetDate, ids, markPassed);
    halfYearlyTimerInterval = setInterval(() => updateCountdownElements(targetDate, ids, markPassed), 1000);
}

// ============================================================================
// 7. STUDY TIME ANALYTICS & WEEKLY CHART
// ============================================================================

function getLocalISODate(dateObj = new Date()) {
    return new Date(dateObj.getTime() - dateObj.getTimezoneOffset() * 60000).toISOString().split('T')[0];
}

function getAnalyticsData() {
    return safeGetJSON('class12_study_analytics_v3', {});
}

function saveAnalyticsData(data) {
    safeSetJSON('class12_study_analytics_v3', data);
}

// Calculate Continuous Study Streak (days with >= 1 minute studied)
function calculateStreak(data) {
    let streak = 0;
    const checkDate = new Date();

    const todayStr = getLocalISODate(checkDate);
    // If today hasn't had study time yet, check yesterday to keep streak active
    if (!data[todayStr] || data[todayStr].totalTimeSeconds < 60) {
        checkDate.setDate(checkDate.getDate() - 1);
    }

    while (true) {
        const dateStr = getLocalISODate(checkDate);
        if (data[dateStr] && data[dateStr].totalTimeSeconds >= 60) {
            streak++;
            checkDate.setDate(checkDate.getDate() - 1);
        } else {
            break;
        }
    }
    return streak;
}

function loadAnalyticsUI() {
    const data = getAnalyticsData();
    const todayStr = getLocalISODate();
    const todayData = data[todayStr] || { totalTimeSeconds: 0, sessionsCount: 0 };

    const h = Math.floor(todayData.totalTimeSeconds / 3600);
    const m = Math.floor((todayData.totalTimeSeconds % 3600) / 60);

    setText('today-study-time', `${h}h ${m}m`);
    setText('today-sessions-count', `${todayData.sessionsCount} Session${todayData.sessionsCount !== 1 ? 's' : ''}`);

    const streak = calculateStreak(data);
    setText('study-streak-badge', `🔥 ${streak} Day${streak !== 1 ? 's' : ''} Streak`);

    renderWeeklyChart(data);
}

function renderWeeklyChart(data) {
    const chartContainer = document.getElementById('weekly-chart');
    if (!chartContainer) return;
    chartContainer.innerHTML = '';

    const today = new Date();
    const last7Days = [];
    let maxSeconds = 1;
    let weeklyTotalSeconds = 0;

    for (let i = 6; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const dateStr = getLocalISODate(d);
        const seconds = (data[dateStr] && Number.isFinite(data[dateStr].totalTimeSeconds))
            ? data[dateStr].totalTimeSeconds
            : 0;
        weeklyTotalSeconds += seconds;
        last7Days.push({
            dateStr,
            seconds,
            dayName: d.toLocaleDateString('en-US', { weekday: 'narrow' })
        });
        if (seconds > maxSeconds) maxSeconds = seconds;
    }

    const wH = Math.floor(weeklyTotalSeconds / 3600);
    const wM = Math.floor((weeklyTotalSeconds % 3600) / 60);
    setText('weekly-total-time', `${wH}h ${wM}m`);

    last7Days.forEach((day, index) => {
        const heightPercent = day.seconds > 0 ? Math.max((day.seconds / maxSeconds) * 100, 8) : 6;
        const isToday = index === 6;
        const barColor = isToday ? 'bg-indigo-600' : (day.seconds > 0 ? 'bg-indigo-300' : 'bg-slate-200');

        const tooltipMins = Math.floor(day.seconds / 60);
        const tooltipText = tooltipMins >= 60
            ? `${Math.floor(tooltipMins / 60)}h ${tooltipMins % 60}m`
            : `${tooltipMins}m`;

        const col = document.createElement('div');
        col.className = 'flex flex-col items-center h-full flex-1 group relative cursor-pointer';

        const tooltip = document.createElement('div');
        tooltip.className = 'absolute -top-7 bg-slate-900 text-white text-[10px] font-bold py-1 px-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20 shadow-md';
        tooltip.textContent = tooltipText;

        // Dedicated bar track so percentage height never collides with day label
        const barTrack = document.createElement('div');
        barTrack.className = 'w-full flex-1 flex items-end';

        const bar = document.createElement('div');
        bar.className = `w-full ${barColor} rounded-md chart-bar`;
        bar.style.height = `${heightPercent}%`;
        barTrack.appendChild(bar);

        const dayLabel = document.createElement('span');
        dayLabel.className = `text-[9px] font-bold mt-1 uppercase leading-none ${isToday ? 'text-indigo-600 font-extrabold' : 'text-slate-400'}`;
        dayLabel.textContent = day.dayName;

        col.appendChild(tooltip);
        col.appendChild(barTrack);
        col.appendChild(dayLabel);
        chartContainer.appendChild(col);
    });
}

function syncLiveSessionAnalytics(elapsedSeconds) {
    if (elapsedSeconds <= 0) return;
    const data = getAnalyticsData();
    const todayStr = getLocalISODate();

    if (!data[todayStr]) {
        data[todayStr] = { totalTimeSeconds: 0, sessionsCount: 0 };
    }

    data[todayStr].totalTimeSeconds += elapsedSeconds;
    saveAnalyticsData(data);
    loadAnalyticsUI();
}

function startNewSessionCount() {
    const data = getAnalyticsData();
    const todayStr = getLocalISODate();
    if (!data[todayStr]) {
        data[todayStr] = { totalTimeSeconds: 0, sessionsCount: 0 };
    }
    data[todayStr].sessionsCount += 1;
    saveAnalyticsData(data);
    loadAnalyticsUI();
}

// ============================================================================
// 8. WAKE LOCK API (SCREEN KEEP-AWAKE)
// ============================================================================

let wakeLock = null;

async function requestWakeLock() {
    try {
        if ('wakeLock' in navigator) {
            wakeLock = await navigator.wakeLock.request('screen');
            wakeLock.addEventListener('release', () => {
                wakeLock = null;
            });
        }
    } catch (err) {
        console.warn(`Wake Lock request failed: ${err.message}`);
    }
}

async function releaseWakeLock() {
    if (wakeLock !== null) {
        try {
            await wakeLock.release();
        } catch (_) {
            // Ignore release error
        }
        wakeLock = null;
    }
}

document.addEventListener('visibilitychange', async () => {
    if (document.visibilityState === 'visible' && document.body.classList.contains('focus-active') && !isTimerPaused && !isTimerFinished) {
        await requestWakeLock();
    }
});

// ============================================================================
// 9. FULLSCREEN DEEP FOCUS MODE & TIMER
// ============================================================================

let focusInterval = null;
let targetTotalSeconds = 0;
let expectedEndTimeMs = 0;
let lastLiveSaveMs = 0;
let pauseStartedMs = 0;
let isTimerPaused = false;
let isTimerFinished = false;
let wasPausedBeforeStopPrompt = false;
let controlsTimeout = null;
let lastTapTime = 0;
let sharedAudioCtx = null;

function clearActivePresetHighlight() {
    document.querySelectorAll('.timer-preset-btn').forEach(btn => {
        btn.classList.remove('active', 'bg-indigo-600', 'text-white', 'shadow-sm');
        btn.classList.add('bg-slate-100', 'text-slate-700', 'hover:bg-indigo-50', 'hover:text-indigo-600');
    });
}

// Set Preset Time from Clickable Chips
function setTimerPreset(minutes) {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    const hoursInput = document.getElementById('input-hours');
    const minsInput = document.getElementById('input-minutes');

    if (hoursInput) hoursInput.value = hours;
    if (minsInput) minsInput.value = mins;

    clearActivePresetHighlight();
    const clickedBtn = document.getElementById(`preset-${minutes}`);
    if (clickedBtn) {
        clickedBtn.classList.remove('bg-slate-100', 'text-slate-700', 'hover:bg-indigo-50', 'hover:text-indigo-600');
        clickedBtn.classList.add('active', 'bg-indigo-600', 'text-white', 'shadow-sm');
    }
}

function openFocusSetup() {
    const modal = document.getElementById('focus-setup-modal');
    const modalContent = document.getElementById('focus-modal-content');
    if (!modal || !modalContent) return;

    modal.classList.remove('hidden');
    requestAnimationFrame(() => {
        modal.classList.remove('opacity-0');
        modalContent.classList.remove('scale-95');
        modalContent.classList.add('scale-100');
    });
}

function closeFocusSetup() {
    const modal = document.getElementById('focus-setup-modal');
    const modalContent = document.getElementById('focus-modal-content');
    if (!modal || !modalContent) return;

    modal.classList.add('opacity-0');
    modalContent.classList.remove('scale-100');
    modalContent.classList.add('scale-95');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}

function startFocusTimerFromInput() {
    let hours = parseInt(document.getElementById('input-hours')?.value, 10) || 0;
    let minutes = parseInt(document.getElementById('input-minutes')?.value, 10) || 0;

    hours = Math.max(0, Math.min(12, hours));
    minutes = Math.max(0, minutes);

    const totalSeconds = (hours * 3600) + (minutes * 60);
    if (totalSeconds <= 0) {
        showToast('Please set a timer duration greater than 0 min.', '⚠️');
        return;
    }

    targetTotalSeconds = Math.min(totalSeconds, 12 * 3600);
    closeFocusSetup();
    activateFocusMode();
}

async function activateFocusMode() {
    const overlay = document.getElementById('focus-overlay');
    const display = document.getElementById('focus-time-display');
    const doneMsg = document.getElementById('focus-done-msg');
    const themeColorMeta = document.getElementById('theme-color-meta');
    const sessionStats = document.getElementById('focus-session-stats');
    const progressBar = document.getElementById('focus-session-progress');
    const pauseBtn = document.getElementById('toggle-pause-btn');

    if (!overlay || !display) return;

    // Reset state cleanly for repeat sessions
    if (doneMsg) doneMsg.classList.add('hidden');
    if (pauseBtn) pauseBtn.classList.remove('hidden');
    display.classList.remove('text-emerald-400');
    display.classList.add('text-white');
    if (sessionStats) sessionStats.textContent = "Session Active • Live Syncing";
    if (progressBar) progressBar.style.width = "0%";

    const now = Date.now();
    expectedEndTimeMs = now + (targetTotalSeconds * 1000);
    lastLiveSaveMs = now;
    pauseStartedMs = 0;
    isTimerPaused = false;
    isTimerFinished = false;
    wasPausedBeforeStopPrompt = false;

    startNewSessionCount();
    updatePauseUI();
    updateDisplayString(targetTotalSeconds);

    overlay.classList.remove('hidden');
    overlay.classList.add('flex');
    document.body.classList.add('focus-active');
    if (themeColorMeta) themeColorMeta.setAttribute('content', '#000000');

    const elem = document.documentElement;
    if (elem.requestFullscreen) {
        elem.requestFullscreen().catch(() => {});
    } else if (elem.webkitRequestFullscreen) {
        elem.webkitRequestFullscreen().catch(() => {});
    }

    window.scrollTo(0, 0);
    await requestWakeLock();

    setTimeout(() => {
        overlay.classList.remove('opacity-0');
        showControls();
    }, 10);

    clearInterval(focusInterval);
    focusInterval = setInterval(focusTick, 250);
}

function showControls() {
    const controls = document.getElementById('focus-controls');
    const hint = document.getElementById('focus-hint');
    if (!controls || !hint) return;

    controls.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
    hint.classList.remove('opacity-0', 'pointer-events-none', '-translate-y-4');

    clearTimeout(controlsTimeout);

    if (!isTimerPaused && !isTimerFinished) {
        controlsTimeout = setTimeout(() => {
            hideControls();
        }, 5000);
    }
}

function hideControls() {
    const controls = document.getElementById('focus-controls');
    const hint = document.getElementById('focus-hint');
    if (!controls || !hint) return;

    controls.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
    hint.classList.add('opacity-0', 'pointer-events-none', '-translate-y-4');
}

function focusTick() {
    if (isTimerPaused || isTimerFinished) return;

    const now = Date.now();
    const remainingMs = expectedEndTimeMs - now;
    const remainingSeconds = Math.max(0, Math.ceil(remainingMs / 1000));

    // Update Top Progress Bar
    const progressBar = document.getElementById('focus-session-progress');
    if (progressBar && targetTotalSeconds > 0) {
        const elapsed = targetTotalSeconds - remainingSeconds;
        const progressPct = Math.min(100, Math.max(0, (elapsed / targetTotalSeconds) * 100));
        progressBar.style.width = `${progressPct}%`;
    }

    // Drift-free live sync every 5 full seconds (carries fractional remainder)
    if (now - lastLiveSaveMs >= 5000) {
        const elapsedSinceLastSave = Math.floor((now - lastLiveSaveMs) / 1000);
        syncLiveSessionAnalytics(elapsedSinceLastSave);
        lastLiveSaveMs += elapsedSinceLastSave * 1000;
    }

    if (remainingMs <= 0) {
        const remainder = Math.floor((now - lastLiveSaveMs) / 1000);
        syncLiveSessionAnalytics(remainder);
        lastLiveSaveMs += remainder * 1000;
        handleTimerCompletion();
    } else {
        updateDisplayString(remainingSeconds);
    }
}

function updateDisplayString(totalSeconds) {
    const display = document.getElementById('focus-time-display');
    if (!display) return;

    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = Math.floor(totalSeconds % 60);

    let timeString = "";
    if (h > 0) {
        timeString += h + ":" + m.toString().padStart(2, '0') + ":";
    } else {
        timeString += m.toString() + ":";
    }
    timeString += s.toString().padStart(2, '0');
    display.textContent = timeString;
}

function togglePauseFocusTimer(e) {
    if (e) e.stopPropagation();
    if (isTimerFinished) return;

    const now = Date.now();
    const statsEl = document.getElementById('focus-session-stats');

    if (isTimerPaused) {
        // Resuming: shift expected end time by exact pause duration
        const pauseDuration = now - pauseStartedMs;
        expectedEndTimeMs += pauseDuration;
        lastLiveSaveMs = now;
        pauseStartedMs = 0;
        isTimerPaused = false;
        if (statsEl) statsEl.textContent = "Session Active • Live Syncing";
        requestWakeLock();
        showControls();
    } else {
        // Pausing: save whole elapsed seconds since last sync
        const exactElapsed = Math.floor((now - lastLiveSaveMs) / 1000);
        syncLiveSessionAnalytics(exactElapsed);

        isTimerPaused = true;
        pauseStartedMs = now;
        lastLiveSaveMs = now;
        if (statsEl) statsEl.textContent = "Session Paused";
        releaseWakeLock();
        showControls();
    }

    updatePauseUI();
}

function updatePauseUI() {
    const btnText = document.getElementById('text-pause-resume');
    const iconPause = document.getElementById('icon-pause');
    const iconResume = document.getElementById('icon-resume');

    if (!btnText || !iconPause || !iconResume) return;

    if (isTimerPaused) {
        document.body.classList.add('focus-paused');
        btnText.textContent = "Resume";
        iconPause.classList.add('hidden');
        iconResume.classList.remove('hidden');
    } else {
        document.body.classList.remove('focus-paused');
        btnText.textContent = "Pause";
        iconPause.classList.remove('hidden');
        iconResume.classList.add('hidden');
    }
}

// Gentle Web Audio API Synthesized Chime (100% offline, reuses single AudioContext)
function playCelebrationSound() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!sharedAudioCtx) {
            sharedAudioCtx = new AudioCtx();
        }
        if (sharedAudioCtx.state === 'suspended') {
            sharedAudioCtx.resume().catch(() => {});
        }
        const ctx = sharedAudioCtx;
        const now = ctx.currentTime;

        const playTone = (freq, startOffset, duration, peakGain) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + startOffset);
            gain.gain.setValueAtTime(peakGain, now + startOffset);
            gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + startOffset);
            osc.stop(now + startOffset + duration);
        };

        playTone(659.25, 0, 0.45, 0.25); // E5
        playTone(880, 0.18, 0.8, 0.3);   // A5
    } catch (err) {
        console.warn('Audio celebration not supported', err);
    }
}

function handleTimerCompletion() {
    isTimerFinished = true;
    clearInterval(focusInterval);

    const display = document.getElementById('focus-time-display');
    const doneMsg = document.getElementById('focus-done-msg');
    const sessionStats = document.getElementById('focus-session-stats');
    const pauseBtn = document.getElementById('toggle-pause-btn');
    const progressBar = document.getElementById('focus-session-progress');

    if (display) {
        display.textContent = "0:00";
        display.classList.remove('text-white');
        display.classList.add('text-emerald-400');
    }

    if (progressBar) progressBar.style.width = "100%";
    if (doneMsg) doneMsg.classList.remove('hidden');
    if (sessionStats) sessionStats.textContent = "🎉 Target Achieved!";
    if (pauseBtn) pauseBtn.classList.add('hidden');

    playCelebrationSound();
    releaseWakeLock();
    showControls();
}

function promptStopTimer(e) {
    if (e) e.stopPropagation();
    if (isTimerFinished) {
        finalizeExit();
        return;
    }

    wasPausedBeforeStopPrompt = isTimerPaused;
    if (!isTimerPaused) togglePauseFocusTimer();

    const stopModal = document.getElementById('stop-confirm-modal');
    const stopModalContent = document.getElementById('stop-modal-content');
    if (!stopModal || !stopModalContent) return;

    stopModal.classList.remove('hidden');
    requestAnimationFrame(() => {
        stopModal.classList.remove('opacity-0');
        stopModalContent.classList.remove('scale-95');
        stopModalContent.classList.add('scale-100');
    });
}

function cancelStopTimer() {
    const stopModal = document.getElementById('stop-confirm-modal');
    const stopModalContent = document.getElementById('stop-modal-content');
    if (!stopModal || !stopModalContent) return;

    stopModal.classList.add('opacity-0');
    stopModalContent.classList.remove('scale-100');
    stopModalContent.classList.add('scale-95');
    setTimeout(() => {
        stopModal.classList.add('hidden');
        // Resume automatically if the timer was running before the prompt opened
        if (!wasPausedBeforeStopPrompt && isTimerPaused && !isTimerFinished) {
            togglePauseFocusTimer();
        }
    }, 300);
}

function confirmStopTimer() {
    const stopModal = document.getElementById('stop-confirm-modal');
    if (stopModal) {
        stopModal.classList.add('hidden', 'opacity-0');
    }
    finalizeExit();
}

function finalizeExit() {
    clearInterval(focusInterval);
    isTimerFinished = true;
    isTimerPaused = false;
    document.body.classList.remove('focus-paused');
    clearTimeout(controlsTimeout);

    releaseWakeLock();

    const overlay = document.getElementById('focus-overlay');
    const themeColorMeta = document.getElementById('theme-color-meta');
    const pauseBtn = document.getElementById('toggle-pause-btn');
    const controls = document.getElementById('focus-controls');
    const hint = document.getElementById('focus-hint');

    if (overlay) overlay.classList.add('opacity-0');

    if (document.fullscreenElement || document.webkitFullscreenElement) {
        if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen().catch(() => {});
    }

    setTimeout(() => {
        if (overlay) {
            overlay.classList.remove('flex');
            overlay.classList.add('hidden');
        }
        document.body.classList.remove('focus-active');
        if (themeColorMeta) themeColorMeta.setAttribute('content', '#4f46e5');

        if (pauseBtn) pauseBtn.classList.remove('hidden');
        if (controls) controls.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
        if (hint) hint.classList.remove('opacity-0', 'pointer-events-none', '-translate-y-4');
    }, 500);
}

// Overlay, Backdrop, and Keyboard Event Listeners
function initInteractionListeners() {
    const overlay = document.getElementById('focus-overlay');
    if (overlay) {
        overlay.addEventListener('click', (e) => {
            if (e.target.closest('#focus-controls') || e.target.closest('#focus-done-msg')) return;
            const currentTime = Date.now();
            const tapGap = currentTime - lastTapTime;
            if (tapGap < 400 && tapGap > 0) {
                showControls();
            }
            lastTapTime = currentTime;
        });
    }

    // Close Focus Setup Modal when clicking its backdrop
    const focusSetupModal = document.getElementById('focus-setup-modal');
    if (focusSetupModal) {
        focusSetupModal.addEventListener('click', (e) => {
            if (e.target === focusSetupModal) closeFocusSetup();
        });
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        const stopModal = document.getElementById('stop-confirm-modal');
        const setupModal = document.getElementById('focus-setup-modal');
        const searchInput = document.getElementById('chapter-search-input');

        if (e.key === 'Escape') {
            if (stopModal && !stopModal.classList.contains('hidden')) {
                cancelStopTimer();
            } else if (setupModal && !setupModal.classList.contains('hidden')) {
                closeFocusSetup();
            } else if (document.body.classList.contains('focus-active')) {
                promptStopTimer();
            } else if (document.activeElement === searchInput && activeSearchQuery) {
                clearChapterSearch();
            }
        } else if (e.code === 'Space' && document.body.classList.contains('focus-active')) {
            if (stopModal && stopModal.classList.contains('hidden') && !isTimerFinished) {
                e.preventDefault();
                togglePauseFocusTimer();
            }
        }
    });
}

// ============================================================================
// 10. PROGRESSIVE WEB APP (PWA) SUPPORT WITH ABSOLUTE LOGO URL
// ============================================================================

function initPWA() {
    const logoUrl = new URL('logo.png', window.location.href).href;

    const manifestJSON = {
        name: "Class 12th Tracker",
        short_name: "Class12",
        start_url: window.location.href,
        display: "standalone",
        background_color: "#030712",
        theme_color: "#4f46e5",
        icons: [
            { src: logoUrl, sizes: "512x512", type: "image/png" },
            { src: logoUrl, sizes: "192x192", type: "image/png" }
        ]
    };

    try {
        const manifestBlob = new Blob([JSON.stringify(manifestJSON)], { type: 'application/manifest+json' });
        const manifestLink = document.getElementById('manifest-link');
        if (manifestLink) manifestLink.href = URL.createObjectURL(manifestBlob);
    } catch (_) {
        // Ignore manifest blob errors in restricted contexts
    }

    // Note: Service Workers require a real same-origin HTTP(S) script file (blob: URLs are rejected by browsers).
    let deferredPrompt = null;
    const installBtn = document.getElementById('install-app-btn');

    if (installBtn && !window.matchMedia('(display-mode: standalone)').matches) {
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            installBtn.classList.remove('hidden');
        });

        installBtn.addEventListener('click', async () => {
            if (!deferredPrompt) return;
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            if (outcome === 'accepted') {
                installBtn.classList.add('hidden');
            }
            deferredPrompt = null;
        });
    }
}

// ============================================================================
// 11. APP INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Render all Board & Half Yearly syllabus lists (PCB + Latest NCERT English)
    renderAllLists();
    updateBoardDashboard();
    updateHalfYearlyDashboard();

    // 2. Start both dynamic countdown timers
    initBoardTimer();
    initHalfYearlyTimer();

    // 3. Load 7-Day study analytics & streaks
    loadAnalyticsUI();

    // 4. Setup overlay, modal, keyboard, and PWA listeners
    initInteractionListeners();
    initPWA();

    // 5. Restore active tab without scrolling on initial load
    let savedSection = 'board';
    try {
        savedSection = localStorage.getItem('class12_active_section') || 'board';
    } catch (_) {
        savedSection = 'board';
    }
    switchSection(savedSection, false);
});
