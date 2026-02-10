/**
 * ScriptDeck — State Manager
 * Handles localStorage persistence, undo/redo, import/export, and session history.
 */

const STORAGE_KEY = 'scriptdeck-state';
const HISTORY_KEY = 'scriptdeck-sessions';
const MAX_UNDO = 50;

class StateManager {
    constructor() {
        this.undoStack = [];
        this.redoStack = [];
        this._debounceId = null;
    }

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
    exportJSON(state, filename = 'scriptdeck-export.json') {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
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
