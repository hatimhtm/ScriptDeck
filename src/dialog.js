/**
 * ScriptDeck — Custom Dialog System
 *
 * Drop-in replacements for window.prompt / window.confirm / window.alert
 * built on the native <dialog> element. Esc closes, focus is trapped,
 * screen readers announce them correctly.
 *
 *   showPrompt(opts)  → string | null
 *   showConfirm(opts) → boolean
 *   showAlert(opts)   → void
 */

let dialogEl = null;
let currentResolver = null;

function ensureDialog() {
    if (dialogEl) return dialogEl;

    dialogEl = document.createElement('dialog');
    dialogEl.className = 'sd-dialog';
    dialogEl.innerHTML = `
        <form method="dialog" class="sd-dialog-form">
            <div class="sd-dialog-icon"></div>
            <h3 class="sd-dialog-title"></h3>
            <p class="sd-dialog-message"></p>
            <input type="text" class="sd-dialog-input" />
            <div class="sd-dialog-actions">
                <button type="button" class="sd-dialog-btn sd-dialog-cancel">Cancel</button>
                <button type="submit" class="sd-dialog-btn sd-dialog-confirm">OK</button>
            </div>
        </form>
    `;
    document.body.appendChild(dialogEl);

    dialogEl.addEventListener('click', (e) => {
        if (e.target === dialogEl) dialogEl.close('cancel');
    });

    dialogEl.addEventListener('close', () => {
        if (!currentResolver) return;
        const r = currentResolver;
        currentResolver = null;

        const returnValue = dialogEl.returnValue;
        const input = dialogEl.querySelector('.sd-dialog-input');
        const mode = dialogEl.dataset.mode;

        if (mode === 'prompt') {
            r(returnValue === 'confirm' ? input.value : null);
        } else if (mode === 'confirm') {
            r(returnValue === 'confirm');
        } else {
            r();
        }
    });

    dialogEl.querySelector('.sd-dialog-form').addEventListener('submit', () => {
        dialogEl.returnValue = 'confirm';
    });

    dialogEl.querySelector('.sd-dialog-cancel').addEventListener('click', () => {
        dialogEl.close('cancel');
    });

    return dialogEl;
}

function open({ mode, title, message, placeholder, defaultValue, confirmLabel, cancelLabel, icon, danger }) {
    const el = ensureDialog();
    el.dataset.mode = mode;
    el.classList.toggle('sd-dialog-danger', !!danger);

    el.querySelector('.sd-dialog-icon').textContent = icon || '';
    el.querySelector('.sd-dialog-icon').style.display = icon ? 'grid' : 'none';
    el.querySelector('.sd-dialog-title').textContent = title || '';
    el.querySelector('.sd-dialog-title').style.display = title ? 'block' : 'none';

    const msgEl = el.querySelector('.sd-dialog-message');
    msgEl.textContent = message || '';
    msgEl.style.display = message ? 'block' : 'none';

    const input = el.querySelector('.sd-dialog-input');
    input.style.display = mode === 'prompt' ? 'block' : 'none';
    input.placeholder = placeholder || '';
    input.value = defaultValue || '';

    const confirmBtn = el.querySelector('.sd-dialog-confirm');
    const cancelBtn = el.querySelector('.sd-dialog-cancel');
    confirmBtn.textContent = confirmLabel || 'OK';
    cancelBtn.textContent = cancelLabel || 'Cancel';
    cancelBtn.style.display = mode === 'alert' ? 'none' : '';

    return new Promise((resolve) => {
        currentResolver = resolve;
        el.returnValue = '';
        el.showModal();
        if (mode === 'prompt') {
            requestAnimationFrame(() => input.focus());
        } else {
            requestAnimationFrame(() => confirmBtn.focus());
        }
    });
}

export function showPrompt({ title, message, placeholder, defaultValue, confirmLabel } = {}) {
    return open({
        mode: 'prompt',
        title, message, placeholder, defaultValue, confirmLabel,
        icon: '✏️',
    });
}

export function showConfirm({ title, message, confirmLabel, cancelLabel, danger } = {}) {
    return open({
        mode: 'confirm',
        title: title || 'Are you sure?',
        message,
        confirmLabel, cancelLabel,
        icon: danger ? '⚠️' : '❓',
        danger,
    });
}

export function showAlert({ title, message, confirmLabel } = {}) {
    return open({
        mode: 'alert',
        title: title || '',
        message,
        confirmLabel,
        icon: 'ℹ️',
    });
}
