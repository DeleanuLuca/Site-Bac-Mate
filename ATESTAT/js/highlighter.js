let highlightMode = false;
let currentColor = 'yellow';

const pageKey = `highlights:${window.location.pathname.replace(/^\//, '')}`;

function autoAssignIds() {
    let counter = 0;
    document.querySelectorAll('#main-content .container .row .math span, #main-content .container .row .math div').forEach(el => {
        const chapter_container = el.closest('.container');
        const chapter = chapter_container.querySelector('h1')?.innerText || 'chapter';
        if (!el.id) {
            el.id = 'auto-id-' + chapter + '-' + counter++;
        }
    });
}

function toggleHighlight(event) {
    if (!highlightMode) return;

    const el = event.currentTarget;
    if (el.classList.contains('highlighted')) {
        el.classList.remove('highlighted');
        el.style.backgroundColor = '';
    } else {
        el.classList.add('highlighted');
        el.style.backgroundColor = currentColor;
    }
    saveHighlights();
}

function saveHighlights() {
    const highlights = [];
    document.querySelectorAll('#main-content .container .row .math .highlighted').forEach(el => {
        highlights.push({ id: el.id, color: el.style.backgroundColor });
    });
    localStorage.setItem(pageKey, JSON.stringify(highlights));
}

function loadHighlights() {
    const highlights = JSON.parse(localStorage.getItem(pageKey) || '[]');
    highlights.forEach(item => {
        const el = document.getElementById(item.id);
        if (el) {
            el.classList.add('highlighted');
            el.style.backgroundColor = item.color;
        }
    });
}

window.addEventListener('DOMContentLoaded', async () => {
    autoAssignIds();

    document.querySelectorAll('#main-content .container .row .math span, #main-content .container .row .math div').forEach(el => {
        el.addEventListener('click', toggleHighlight);
    });

    loadHighlights();

    if (window.MathJax) {
        await MathJax.typesetPromise();
    }
});

document.getElementById('remove-all').addEventListener('click', function () {
    document.querySelectorAll('#main-content .container .row .math .highlighted').forEach(el => {
        el.classList.remove('highlighted');
        el.style.backgroundColor = '';
    });
    localStorage.removeItem(pageKey);
});

document.getElementById('toggle-highlight-mode').addEventListener('click', function () {
    highlightMode = !highlightMode;
    this.textContent = 'Evidențiator: ' + (highlightMode ? 'ON' : 'OFF');

    const colorPicker = document.getElementById('color-picker');
    colorPicker.style.display = highlightMode ? 'inline' : 'none';
});

document.querySelectorAll('.color-option').forEach(btn => {
    btn.addEventListener('click', function () {
        document.querySelectorAll('.color-option').forEach(b => b.classList.remove('selected'));
        this.classList.add('selected');
        currentColor = this.getAttribute('data-color');
    });
});

document.querySelector('.color-option[data-color="yellow"]').classList.add('selected');
