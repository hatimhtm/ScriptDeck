/**
 * ScriptDeck — State Manager
 * Handles localStorage persistence, undo/redo, import/export, and session history.
 */

const STORAGE_KEY = 'scriptdeck-state';
const HISTORY_KEY = 'scriptdeck-sessions';
const MAX_UNDO = 50;

function htmlToMarkdown(html) {
    if (!html) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = html;

    const walk = (node) => {
        let out = '';
        node.childNodes.forEach((child) => {
            if (child.nodeType === Node.TEXT_NODE) {
                out += child.textContent;
                return;
            }
            if (child.nodeType !== Node.ELEMENT_NODE) return;
            const tag = child.tagName.toLowerCase();
            const inner = walk(child);
            if (tag === 'br') out += '\n';
            else if (tag === 'b' || tag === 'strong') out += `**${inner}**`;
            else if (tag === 'i' || tag === 'em') out += `*${inner}*`;
            else if (tag === 'u') out += `__${inner}__`;
            else if (tag === 'h1') out += `\n# ${inner}\n\n`;
            else if (tag === 'h2') out += `\n## ${inner}\n\n`;
            else if (tag === 'h3') out += `\n### ${inner}\n\n`;
            else if (tag === 'p' || tag === 'div') out += `${inner}\n\n`;
            else if (tag === 'li') out += `- ${inner}\n`;
            else if (tag === 'ul' || tag === 'ol') out += `\n${inner}\n`;
            else if (tag === 'blockquote') out += `\n> ${inner.replace(/\n/g, '\n> ')}\n\n`;
            else if (tag === 'span' && child.className.startsWith('hl-')) {
                out += `**${inner}**`;
            } else out += inner;
        });
        return out;
    };

    return walk(tmp).replace(/\n{3,}/g, '\n\n').trim();
}

function stateToMarkdown(state) {
    const lines = [];
    lines.push(`# ScriptDeck — Conversation Deck\n`);
    lines.push(`_Exported ${new Date().toLocaleString()}_\n`);
    lines.push(`\n---\n`);

    if (state.steps?.length) {
        lines.push(`\n## Script Steps\n`);
        state.steps.forEach((s, i) => {
            lines.push(`\n### ${i + 1}. ${s.title.replace(/^\d+\.\s*/, '')}\n`);
            lines.push(htmlToMarkdown(s.content));
            lines.push('');
        });
    }

    if (state.rebuttals?.length) {
        lines.push(`\n---\n\n## Response Cards\n`);
        const byCat = {};
        state.rebuttals.forEach(r => {
            (byCat[r.cat] ||= []).push(r);
        });
        Object.entries(byCat).forEach(([cat, items]) => {
            lines.push(`\n### ${cat.charAt(0).toUpperCase() + cat.slice(1)}\n`);
            items.forEach(r => {
                lines.push(`**${htmlToMarkdown(r.title)}**\n`);
                lines.push(htmlToMarkdown(r.body));
                lines.push('');
            });
        });
    }

    if (state.checklist?.length) {
        lines.push(`\n---\n\n## Call Checklist\n`);
        state.checklist.forEach(c => {
            lines.push(`- [${c.done ? 'x' : ' '}] ${c.text}`);
        });
    }

    return lines.join('\n');
}

class StateManager {
    constructor() {
        this.undoStack = [];
        this.redoStack = [];
        this._debounceId = null;
        this.lastSavedAt = null;
        this.saveListeners = [];
    }

    onSave(fn) { this.saveListeners.push(fn); }

    /* ─── Persistence ─── */
    load() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch { return null; }
    }

    save(state) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            this.lastSavedAt = Date.now();
            this.saveListeners.forEach(fn => fn(this.lastSavedAt));
        } catch (e) { console.warn('Save failed:', e); }
    }

    /* ─── Undo / Redo ─── */
    recordSnapshot(state) {
        this.undoStack.push(JSON.parse(JSON.stringify(state)));
        if (this.undoStack.length > MAX_UNDO) this.undoStack.shift();
        this.redoStack = [];
    }

    debouncedSnapshot(state, delay = 800) {
        clearTimeout(this._debounceId);
        this._debounceId = setTimeout(() => this.recordSnapshot(state), delay);
    }

    undo() {
        if (this.undoStack.length <= 1) return null;
        const current = this.undoStack.pop();
        this.redoStack.push(current);
        return JSON.parse(JSON.stringify(this.undoStack[this.undoStack.length - 1]));
    }

    redo() {
        if (this.redoStack.length === 0) return null;
        const state = this.redoStack.pop();
        this.undoStack.push(state);
        return JSON.parse(JSON.stringify(state));
    }

    canUndo() { return this.undoStack.length > 1; }
    canRedo() { return this.redoStack.length > 0; }

    /* ─── Import / Export ─── */
    _download(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    exportJSON(state, filename = 'scriptdeck-export.json') {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        this._download(blob, filename);
    }

    exportMarkdown(state, filename = 'scriptdeck-deck.md') {
        const md = stateToMarkdown(state);
        const blob = new Blob([md], { type: 'text/markdown' });
        this._download(blob, filename);
    }

    importJSON(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    resolve(JSON.parse(e.target.result));
                } catch { reject(new Error('Invalid JSON')); }
            };
            reader.onerror = () => reject(new Error('Read error'));
            reader.readAsText(file);
        });
    }

    /* ─── Session History ─── */
    getSessions() {
        try {
            const raw = localStorage.getItem(HISTORY_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch { return []; }
    }

    saveSession(session) {
        const sessions = this.getSessions();
        sessions.unshift(session);
        if (sessions.length > 50) sessions.pop();
        localStorage.setItem(HISTORY_KEY, JSON.stringify(sessions));
    }

    /* ─── Clear ─── */
    clear() {
        localStorage.removeItem(STORAGE_KEY);
        this.undoStack = [];
        this.redoStack = [];
    }
}

export default new StateManager();
