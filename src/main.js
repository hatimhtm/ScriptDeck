/**
 * ScriptDeck — Main Application Controller
 * Orchestrates script rendering, rebuttals, timer, analytics, and edit mode.
 */

import stateManager from './state.js';
import { showConfirm, showAlert } from './dialog.js';
import { defaultScript, defaultRebuttals, defaultChecklist, rebuttalCategories } from './data.js';

/* ═══════════════  APPLICATION STATE  ═══════════════ */
let steps = [];
let rebuttals = [];
let checklist = [];
let activeStep = 0;
let activeRebuttalFilter = 'all';
let isEditMode = false;

// Timer
let timerStarted = false;
let timerInterval = null;
let timerSeconds = 0;
let stepTimes = {};

// Analytics
let expandedRebuttalId = null;
let sessionStart = null;

/* ═══════════════  RENDER: STEP NAVIGATION  ═══════════════ */
function renderStepNav() {
    const nav = document.getElementById('stepNav');
    nav.innerHTML = steps.map((s, i) => `
        <button class="step-btn ${i === activeStep ? 'active' : ''}" data-idx="${i}">
            ${s.title}
            ${stepTimes[s.id] ? `<span class="step-time"><i class="fa-solid fa-clock"></i> ${fmtTime(stepTimes[s.id])}</span>` : ''}
        </button>
    `).join('');
}

/* ═══════════════  RENDER: SCRIPT CARDS  ═══════════════ */
function renderScriptCards() {
    const container = document.getElementById('scriptContainer');
    container.innerHTML = steps.map((s, i) => `
        <div class="script-card ${i === activeStep ? 'active' : ''}" data-step="${i}">
            <div class="card-title">${s.title}</div>
            <div class="content-area" ${isEditMode ? 'contenteditable="true"' : ''}>${s.content}</div>
        </div>
    `).join('');
}

/* ═══════════════  RENDER: REBUTTAL SIDEBAR  ═══════════════ */
function renderChips() {
    const container = document.getElementById('chipContainer');
    container.innerHTML = `
        <button class="chip ${activeRebuttalFilter === 'all' ? 'active' : ''}" data-cat="all">All</button>
        ${rebuttalCategories.map(c =>
        `<button class="chip ${activeRebuttalFilter === c ? 'active' : ''}" data-cat="${c}">${c}</button>`
    ).join('')}
    `;
}

function renderRebuttals() {
    const container = document.getElementById('rebuttalContainer');
    const query = document.getElementById('rebuttalSearch')?.value?.toLowerCase() || '';

    const filtered = rebuttals.filter(r => {
        const catMatch = activeRebuttalFilter === 'all' || r.cat === activeRebuttalFilter;
        const searchMatch = !query ||
            r.title.toLowerCase().includes(query) ||
            r.body.toLowerCase().includes(query);
        return catMatch && searchMatch;
    });

    container.innerHTML = filtered.map((r, i) => {
        const idx = rebuttals.indexOf(r);
        const isActive = expandedRebuttalId === idx;
        const catColorBg = `var(--c-${r.cat}-bg, var(--accent-bg))`;
        const catColorText = `var(--c-${r.cat}-text, var(--accent))`;

        return `
            <div class="rebuttal-card ${isActive ? 'active' : ''}" data-ridx="${idx}">
                <span class="card-tag" style="background:${catColorBg};color:${catColorText};">${r.cat}</span>
                <div class="card-head" ${isEditMode ? 'contenteditable="true"' : ''}>${r.title}</div>
                <div class="card-body" ${isEditMode ? 'contenteditable="true"' : ''}>${r.body}</div>
                <button class="copy-btn" data-ridx="${idx}" title="Copy to clipboard"><i class="fa-solid fa-copy"></i></button>
                <button class="del-btn" data-ridx="${idx}">DEL</button>
            </div>
        `;
    }).join('');
}

/* ═══════════════  RENDER: CHECKLIST  ═══════════════ */
function renderChecklist() {
    const container = document.getElementById('checklistContainer');
    container.innerHTML = checklist.map((c, i) => `
        <div class="chk-item ${c.done ? 'done' : ''}" data-cidx="${i}">
            <input type="checkbox" ${c.done ? 'checked' : ''}>
            <span ${isEditMode ? 'contenteditable="true"' : ''}>${c.text}</span>
            <span class="chk-del" data-cidx="${i}"><i class="fa-solid fa-xmark"></i></span>
        </div>
    `).join('');
}

/* ═══════════════  RENDER ALL  ═══════════════ */
function renderAll() {
    renderStepNav();
    renderScriptCards();
    renderChips();
    renderRebuttals();
    renderChecklist();
}

/* ═══════════════  TIMER  ═══════════════ */
function startTimer() {
    if (timerStarted) return;
    timerStarted = true;
    sessionStart = Date.now();
    timerInterval = setInterval(() => {
        timerSeconds++;
        document.getElementById('callTimer').textContent = fmtTime(timerSeconds);
    }, 1000);
}

function stopTimer() {
    timerStarted = false;
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    stopTimer();
    timerSeconds = 0;
    stepTimes = {};
    document.getElementById('callTimer').textContent = '00:00';
}

/* ═══════════════  STATE  ═══════════════ */
function getState() {
    // Capture current content from DOM if in edit mode
    if (isEditMode) captureFromDOM();
    return {
        steps: steps.map(s => ({ ...s })),
        rebuttals: rebuttals.map(r => ({ ...r })),
        checklist: checklist.map(c => ({ ...c })),
        activeStep,
        stepTimes: { ...stepTimes },
    };
}

function captureFromDOM() {
    // Script content
    const activeCard = document.querySelector('.script-card.active .content-area');
    if (activeCard) steps[activeStep].content = activeCard.innerHTML;

    // Rebuttal edits
    document.querySelectorAll('.rebuttal-card').forEach(el => {
        const idx = parseInt(el.dataset.ridx);
        if (isNaN(idx)) return;
        const head = el.querySelector('.card-head');
        const body = el.querySelector('.card-body');
        if (head) rebuttals[idx].title = head.innerHTML;
        if (body) rebuttals[idx].body = body.innerHTML;
    });

    // Checklist edits
    document.querySelectorAll('.chk-item span[contenteditable]').forEach(el => {
        const idx = parseInt(el.parentElement.dataset.cidx);
        if (!isNaN(idx) && checklist[idx]) checklist[idx].text = el.textContent;
    });
}

function applyState(state) {
    steps = state.steps || [];
    rebuttals = state.rebuttals || [];
    checklist = state.checklist || [];
    activeStep = state.activeStep ?? 0;
    stepTimes = state.stepTimes ?? {};
    renderAll();
}

function saveState() {
    const state = getState();
    stateManager.save(state);
}

function snapshot() {
    stateManager.recordSnapshot(getState());
    updateUndoRedoButtons();
}

function debouncedSnapshot() {
    stateManager.debouncedSnapshot(getState());
}

/* ═══════════════  UNDO / REDO  ═══════════════ */
function undo() {
    const state = stateManager.undo();
    if (state) { applyState(state); saveState(); }
    updateUndoRedoButtons();
}

function redo() {
    const state = stateManager.redo();
    if (state) { applyState(state); saveState(); }
    updateUndoRedoButtons();
}

function updateUndoRedoButtons() {
    document.getElementById('undoBtn').classList.toggle('disabled', !stateManager.canUndo());
    document.getElementById('redoBtn').classList.toggle('disabled', !stateManager.canRedo());
}

/* ═══════════════  ANALYTICS  ═══════════════ */
function showAnalytics() {
    const content = document.getElementById('analyticsContent');
    const totalTime = timerSeconds;
    const completedChecks = checklist.filter(c => c.done).length;
    const maxStepTime = Math.max(...Object.values(stepTimes), 1);

    content.innerHTML = `
        <div class="stat-card">
            <div class="stat-value">${fmtTime(totalTime)}</div>
            <div class="stat-label">Call Duration</div>
        </div>
        <div class="stat-card">
            <div class="stat-value">${completedChecks}/${checklist.length}</div>
            <div class="stat-label">Checklist Completed</div>
        </div>
        <div class="stat-card">
            <div class="stat-value">${activeStep + 1}/${steps.length}</div>
            <div class="stat-label">Steps Reached</div>
        </div>
        <div class="stat-card">
            <div class="stat-value">${rebuttals.length}</div>
            <div class="stat-label">Response Cards</div>
        </div>
        <div class="stat-card full-width">
            <div class="stat-label" style="margin-bottom:12px">Time Per Step</div>
            ${steps.map(s => {
        const t = stepTimes[s.id] || 0;
        const pct = maxStepTime > 0 ? (t / maxStepTime * 100) : 0;
        return `
                    <div class="step-time-bar">
                        <span style="width:80px;text-align:right;">${s.title.substring(0, 12)}</span>
                        <div class="bar"><div class="bar-fill" style="width:${pct}%"></div></div>
                        <span style="width:50px;">${fmtTime(t)}</span>
                    </div>
                `;
    }).join('')}
        </div>
    `;

    document.getElementById('analyticsModal').classList.add('active');
}

/* ═══════════════  SESSION HISTORY  ═══════════════ */
function showHistory() {
    const content = document.getElementById('historyContent');
    const sessions = stateManager.getSessions();

    if (sessions.length === 0) {
        content.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:24px;">No sessions recorded yet. Complete a call to see history here.</p>';
    } else {
        content.innerHTML = sessions.map(s => `
            <div class="history-item">
                <div class="history-item-info">
                    <span class="history-item-date">${new Date(s.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                    <span class="history-item-meta">${s.stepsReached}/${s.totalSteps} steps · ${s.checklistDone}/${s.checklistTotal} checklist</span>
                </div>
                <span class="history-item-duration">${fmtTime(s.duration)}</span>
            </div>
        `).join('');
    }

    document.getElementById('historyModal').classList.add('active');
}

function endSession() {
    if (timerSeconds > 0) {
        stateManager.saveSession({
            date: sessionStart || Date.now(),
            duration: timerSeconds,
            stepsReached: activeStep + 1,
            totalSteps: steps.length,
            checklistDone: checklist.filter(c => c.done).length,
            checklistTotal: checklist.length,
        });
    }
}

/* ═══════════════  EDIT MODE  ═══════════════ */
function toggleEditMode() {
    if (isEditMode) captureFromDOM();
    isEditMode = !isEditMode;
    document.body.classList.toggle('editor-mode', isEditMode);

    const btn = document.getElementById('editBtn');
    btn.innerHTML = isEditMode
        ? '<i class="fa-solid fa-check"></i> <span>Done</span>'
        : '<i class="fa-solid fa-pen"></i> <span>Edit Script</span>';
    btn.classList.toggle('active', isEditMode);

    renderAll();
    if (!isEditMode) { snapshot(); saveState(); }
}

/* ═══════════════  EVENTS  ═══════════════ */
function bindEvents() {
    // Step nav
    document.getElementById('stepNav').addEventListener('click', (e) => {
        const btn = e.target.closest('.step-btn');
        if (!btn) return;
        if (isEditMode) captureFromDOM();

        // Track time on previous step
        if (timerStarted && steps[activeStep]) {
            stepTimes[steps[activeStep].id] = (stepTimes[steps[activeStep].id] || 0) + 1;
        }

        activeStep = parseInt(btn.dataset.idx);
        renderStepNav();
        renderScriptCards();
        saveState();
    });

    // Track time per step (every second)
    setInterval(() => {
        if (timerStarted && steps[activeStep]) {
            stepTimes[steps[activeStep].id] = (stepTimes[steps[activeStep].id] || 0) + 1;
        }
    }, 1000);

    // Rebuttal chips
    document.getElementById('chipContainer').addEventListener('click', (e) => {
        const chip = e.target.closest('.chip');
        if (!chip) return;
        activeRebuttalFilter = chip.dataset.cat;
        renderChips();
        renderRebuttals();
    });

    // Rebuttal search
    document.getElementById('rebuttalSearch').addEventListener('input', () => renderRebuttals());

    // Rebuttal toggle expand
    document.getElementById('rebuttalContainer').addEventListener('click', (e) => {
        // Copy button
        const copyBtn = e.target.closest('.copy-btn');
        if (copyBtn) {
            const idx = parseInt(copyBtn.dataset.ridx);
            const text = rebuttals[idx]?.body?.replace(/<[^>]+>/g, '') || '';
            navigator.clipboard.writeText(text).then(() => {
                copyBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
                setTimeout(() => { copyBtn.innerHTML = '<i class="fa-solid fa-copy"></i>'; }, 1500);
            });
            return;
        }

        // Delete button
        const delBtn = e.target.closest('.del-btn');
        if (delBtn) {
            const idx = parseInt(delBtn.dataset.ridx);
            rebuttals.splice(idx, 1);
            expandedRebuttalId = null;
            snapshot();
            renderRebuttals();
            saveState();
            return;
        }

        // Toggle expand
        const card = e.target.closest('.rebuttal-card');
        if (card) {
            const idx = parseInt(card.dataset.ridx);
            expandedRebuttalId = expandedRebuttalId === idx ? null : idx;
            renderRebuttals();
        }
    });

    // Add rebuttal
    document.getElementById('addRebuttalBtn')?.addEventListener('click', () => {
        rebuttals.push({
            cat: activeRebuttalFilter !== 'all' ? activeRebuttalFilter : 'objection',
            title: 'New Response',
            body: 'Response content here...',
        });
        snapshot();
        renderRebuttals();
        saveState();
    });

    // Checklist
    document.getElementById('checklistContainer').addEventListener('click', (e) => {
        const delBtn = e.target.closest('.chk-del');
        if (delBtn) {
            const idx = parseInt(delBtn.dataset.cidx);
            checklist.splice(idx, 1);
            snapshot();
            renderChecklist();
            saveState();
            return;
        }

        const item = e.target.closest('.chk-item');
        if (item && e.target.type === 'checkbox') {
            const idx = parseInt(item.dataset.cidx);
            checklist[idx].done = !checklist[idx].done;
            renderChecklist();
            saveState();
        }
    });

    // Toolbar buttons
    document.getElementById('editBtn').addEventListener('click', toggleEditMode);

    document.getElementById('undoBtn').addEventListener('click', () => undo());
    document.getElementById('redoBtn').addEventListener('click', () => redo());

    document.getElementById('analyticsBtn').addEventListener('click', showAnalytics);
    document.getElementById('historyBtn').addEventListener('click', showHistory);

    document.getElementById('exportBtn').addEventListener('click', () => {
        stateManager.exportJSON(getState());
    });

    document.getElementById('importBtn').addEventListener('click', () => {
        document.getElementById('importFile').click();
    });

    document.getElementById('importFile').addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try {
            const data = await stateManager.importJSON(file);
            applyState(data);
            snapshot();
            saveState();
            showAlert({ title: 'Imported', message: 'Script loaded from file.' });
        } catch (err) {
            showAlert({ title: 'Import failed', message: err.message });
        }
        e.target.value = '';
    });

    document.getElementById('themeBtn').addEventListener('click', () => {
        const body = document.body;
        const isDark = body.dataset.theme === 'dark';
        body.dataset.theme = isDark ? 'light' : 'dark';
        const icon = document.querySelector('#themeBtn i');
        icon.className = isDark ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
        localStorage.setItem('scriptdeck-theme', body.dataset.theme);
    });

    document.getElementById('resetBtn').addEventListener('click', async () => {
        const ok = await showConfirm({
            title: 'End this call session?',
            message: 'Analytics are saved to your session history. The checklist clears and the timer resets — your deck and response cards stay intact.',
            confirmLabel: 'End session',
            danger: true,
        });
        if (!ok) return;
        endSession();
        resetTimer();
        checklist.forEach(c => c.done = false);
        activeStep = 0;
        expandedRebuttalId = null;
        renderAll();
        saveState();
    });

    // Markdown export
    document.getElementById('exportMdBtn').addEventListener('click', () => {
        stateManager.exportMarkdown(getState());
    });

    // Close modals
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('active');
        });
    });

    // Content editable → auto-save
    document.addEventListener('input', (e) => {
        if (e.target.isContentEditable) {
            debouncedSnapshot();
            saveState();
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboard);

    // Start timer on first step click or any interaction
    document.addEventListener('click', () => {
        if (!timerStarted) startTimer();
    }, { once: true });
}

function handleKeyboard(e) {
    const tag = document.activeElement.tagName;
    const editable = document.activeElement.isContentEditable;

    if (editable || tag === 'INPUT' || tag === 'TEXTAREA') {
        if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
            e.preventDefault();
            e.shiftKey ? redo() : undo();
        }
        if ((e.metaKey || e.ctrlKey) && e.key === 's') {
            e.preventDefault();
            stateManager.exportJSON(getState());
        }
        return;
    }

    // Arrow keys: next/prev step
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        if (activeStep < steps.length - 1) setStep(activeStep + 1);
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (activeStep > 0) setStep(activeStep - 1);
    }

    // Number keys 1-8
    if (e.key >= '1' && e.key <= '8') {
        const idx = parseInt(e.key) - 1;
        if (idx < steps.length) setStep(idx);
    }

    if (e.key === 'e' || e.key === 'E') toggleEditMode();
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
    }
    if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault();
        e.shiftKey ? redo() : undo();
    }
    if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault();
        stateManager.exportJSON(getState());
    }
}

function setStep(idx) {
    if (isEditMode) captureFromDOM();
    activeStep = idx;
    renderStepNav();
    renderScriptCards();
    saveState();
}

/* ═══════════════  FORMATTING  ═══════════════ */
function formatText(cmd) {
    document.execCommand(cmd, false, null);
}

function insertSpan(cls) {
    const sel = window.getSelection();
    if (!sel.rangeCount) return;
    const range = sel.getRangeAt(0);
    const span = document.createElement('span');
    span.className = cls;
    range.surroundContents(span);
}

function nuclearTx() {
    document.execCommand('removeFormat', false, null);
}

/* ═══════════════  UTILITIES  ═══════════════ */
function fmtTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function closeModal(id) {
    document.getElementById(id)?.classList.remove('active');
}

/* ═══════════════  INIT  ═══════════════ */
function init() {
    // Restore theme
    const savedTheme = localStorage.getItem('scriptdeck-theme');
    if (savedTheme) {
        document.body.dataset.theme = savedTheme;
        document.querySelector('#themeBtn i').className = savedTheme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }

    const saved = stateManager.load();
    if (saved) {
        steps = saved.steps || JSON.parse(JSON.stringify(defaultScript.steps));
        rebuttals = saved.rebuttals || JSON.parse(JSON.stringify(defaultRebuttals));
        checklist = saved.checklist || defaultChecklist.map(t => ({ text: t, done: false }));
        activeStep = saved.activeStep ?? 0;
        stepTimes = saved.stepTimes ?? {};
    } else {
        steps = JSON.parse(JSON.stringify(defaultScript.steps));
        rebuttals = JSON.parse(JSON.stringify(defaultRebuttals));
        checklist = defaultChecklist.map(t => ({ text: t, done: false }));
    }

    renderAll();
    stateManager.recordSnapshot(getState());
    bindEvents();
    updateUndoRedoButtons();

    // Save indicator wiring
    stateManager.onSave(() => paintSaveIndicator());
    setInterval(paintSaveIndicator, 15_000);
    paintSaveIndicator();
}

function paintSaveIndicator() {
    const el = document.getElementById('saveLabel');
    const wrap = document.getElementById('saveIndicator');
    if (!el || !wrap) return;
    const at = stateManager.lastSavedAt;
    if (!at) { el.textContent = 'Saved'; return; }
    const secs = Math.floor((Date.now() - at) / 1000);
    let txt;
    if (secs < 3) txt = 'Saved just now';
    else if (secs < 60) txt = `Saved · ${secs}s ago`;
    else if (secs < 3600) txt = `Saved · ${Math.floor(secs / 60)}m ago`;
    else txt = `Saved · ${Math.floor(secs / 3600)}h ago`;
    el.textContent = txt;
    wrap.classList.remove('saving');
}

// Expose to HTML onclick handlers
window.SD = { formatText, insertSpan, nuclearTx, saveState, closeModal };

document.addEventListener('DOMContentLoaded', init);
