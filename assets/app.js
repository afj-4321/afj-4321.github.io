function setIconText(node, value) {
    const text = String(value);
    node.textContent = '';
    text.split('↗').forEach((part, index) => {
        if (index) {
            const ns = 'http://www.w3.org/2000/svg';
            const svg = document.createElementNS(ns, 'svg');
            Object.entries({
                class: 'ui-arrow',
                viewBox: '0 0 24 24',
                width: '18',
                height: '18',
                fill: 'none',
                stroke: 'currentColor',
                'stroke-width': '1.8',
                'stroke-linecap': 'round',
                'stroke-linejoin': 'round',
                'aria-hidden': 'true',
                focusable: 'false',
            }).forEach(([k, v]) => svg.setAttribute(k, v));
            const path = document.createElementNS(ns, 'path');
            path.setAttribute('d', 'M6 18 18 6M7 6h11v11');
            svg.append(path);
            node.append(svg);
        }
        if (part) node.append(document.createTextNode(part));
    });
}
// Browser interactions and hash-based navigation.
const container = document.getElementById('projects');
const dialog = document.getElementById('case-dialog');
let lastTrigger = null;
function el(tag, cls, txt) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) setIconText(e, txt);
    return e;
}
function renderProjects(list, target, prefix) {
    list.forEach((p, i) => {
        const b = el('button', 'project');
        b.type = 'button';
        b.dataset.cats = p.cats.join(' ');
        b.dataset.group = prefix;
        b.append(el('span', 'num mono', prefix + String(i + 1).padStart(2, '0') + ' /'));
        const title = el('div', 'project-heading');
        title.append(el('h3', '', p.title), el('span', 'project-type', p.type));
        b.append(title);
        const details = el('div', 'details');
        details.append(el('div', 'desc', p.desc), el('div', 'tech', p.tech));
        b.append(details, el('span', 'arrow', '↗'));
        b.lastChild.setAttribute('aria-hidden', 'true');
        target.append(b);
    });
}
renderProjects(projects, container, '');
renderProjects(sideProjects, document.getElementById('side-projects'), 'L');
document.getElementById('static-project-fallback')?.remove();
function openCase(p, i, prefix) {
    document.getElementById('case-email').href =
        'mailto:afjdeveloper@gmail.com?subject=' +
        encodeURIComponent('Portfolio project: ' + p.title);
    const fields = {
        'case-index': `${p.type}`,
        'case-title': p.title,
        'case-lead': p.desc,
        'case-problem': p.problem,
        'case-role': p.role,
        'case-outcome': p.outcome,
        'case-stack': p.tech,
    };
    Object.entries(fields).forEach(([id, t]) => (document.getElementById(id).textContent = t));
    const f = document.getElementById('case-flow'),
        chapters = document.getElementById('case-chapters');
    f.replaceChildren();
    chapters.replaceChildren();
    p.flow.forEach((s, n) => {
        const b = el('button', 'reader-stage');
        b.type = 'button';
        b.dataset.stage = n;
        b.append(el('span', 'stage-number', String(n + 1).padStart(2, '0')), el('span', '', s));
        b.addEventListener('click', () =>
            chapters.children[n].scrollIntoView({
                block: 'center',
                behavior: motionReduced() ? 'instant' : 'smooth',
            }),
        );
        f.append(b);
        const a = el('section', 'reader-chapter');
        a.dataset.stage = n;
        a.append(
            el('span', 'mono muted', 'Stage ' + (n + 1) + ' of ' + p.flow.length),
            el('h3', '', s),
        );
        const detail = stageDescription(p, n);
        a.append(el('p', '', detail));
        chapters.append(a);
    });
    renderCaseCode(p);
    activateStage(0);
    document.querySelector('.reader-toolbar .close').textContent = prefix
        ? '← Home lab'
        : '← Projects';
}

const featuredIndexes = new Set([0, 1, 2, 3, 7, 10]);
let archiveOpen = false;
let activeFilter = 'all';
const search = document.getElementById('project-search');
function filterProjects() {
    const q = search.value.trim().toLowerCase();
    let shown = 0;
    container.querySelectorAll('.project').forEach((p, i) => {
        p.hidden =
            (!archiveOpen && !q && activeFilter === 'all' && !featuredIndexes.has(i)) ||
            (activeFilter !== 'all' && !p.dataset.cats.split(' ').includes(activeFilter)) ||
            (q && !p.textContent.toLowerCase().includes(q));
        if (!p.hidden) shown++;
    });
    document.getElementById('project-count').textContent =
        q || activeFilter !== 'all' ? shown + ' of ' + projects.length + ' projects' : '';
    document.getElementById('project-empty').hidden = shown !== 0;
    document.querySelector('.archive-control').hidden = !!q || activeFilter !== 'all';
    document.getElementById('project-archive').setAttribute('aria-expanded', String(archiveOpen));
    document.getElementById('project-archive').textContent = archiveOpen
        ? 'Show selected work −'
        : 'Explore more work +';
    document.getElementById('archive-note').hidden = archiveOpen;
}
document.querySelectorAll('.filter').forEach((b) =>
    b.addEventListener('click', () => {
        activeFilter = b.dataset.filter;
        document
            .querySelectorAll('.filter')
            .forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        filterProjects();
    }),
);
search.addEventListener('input', filterProjects);
document.getElementById('project-archive').addEventListener('click', () => {
    archiveOpen = !archiveOpen;
    filterProjects();
});
filterProjects();
const nodes = {
    software: [
        'Build.',
        'Custom applications, backend services and automation that solve operational problems.',
    ],
    data: [
        'Connect.',
        'APIs, data pipelines and integrations that help independent platforms work together.',
    ],
    identity: [
        'Automate.',
        'Account lifecycle workflows, directory services and identity consistency.',
    ],
    infra: [
        'Operate.',
        'Hybrid infrastructure, endpoint management and reliable production services.',
    ],
};
document.querySelectorAll('[data-node]').forEach((b) =>
    b.addEventListener('click', () => {
        document
            .querySelectorAll('[data-node]')
            .forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        document
            .querySelectorAll('[data-trace]')
            .forEach((x) => x.classList.toggle('on', x.dataset.trace === b.dataset.node));
        const [a, t] = nodes[b.dataset.node];
        document
            .getElementById('map-note')
            .replaceChildren(el('b', '', a), document.createTextNode(' ' + t));
    }),
);
document.getElementById('year').textContent = new Date().getFullYear();
const labNotes = {
    internet: [
        'Connectivity.',
        'Exploring how internet connectivity, local traffic and network services fit together.',
    ],
    switch: [
        'Learning by doing.',
        'My lab is a place to practice networking, system administration and eventually self-hosting on repurposed hardware.',
    ],
    firewall: [
        'Routing & firewalls.',
        'Using OPNsense to learn about routing, network boundaries and policy-driven connectivity.',
    ],
    clients: [
        'Managed switching.',
        'Practicing VLAN concepts, device connectivity and the separation of network functions.',
    ],
    wifi: [
        'Wireless access.',
        'Exploring the role of access points and how wireless connectivity fits into a managed network.',
    ],
    services: [
        'Next experiments.',
        'Storage, virtualization, local media and service monitoring are the next areas I want to explore.',
    ],
};
document.querySelectorAll('[data-lab]').forEach((b) =>
    b.addEventListener('click', () => {
        document
            .querySelectorAll('[data-lab]')
            .forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        document
            .querySelectorAll('[data-wire]')
            .forEach((x) =>
                x.classList.toggle('selected', x.dataset.wire.split(' ').includes(b.dataset.lab)),
            );
        const [a, t] = labNotes[b.dataset.lab];
        document
            .getElementById('lab-note')
            .replaceChildren(el('b', '', a), document.createTextNode(' ' + t));
    }),
);
document.querySelectorAll('[data-topic]').forEach((b) =>
    b.addEventListener('click', () => {
        document
            .querySelectorAll('[data-topic]')
            .forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        document.getElementById('contact-link').href =
            'mailto:afjdeveloper@gmail.com?subject=' + encodeURIComponent(b.dataset.topic);
    }),
);
// Browser experiments: no real services, records, or writes.
const tabs = [...document.querySelectorAll('.experiment-tabs [role=tab]')];
function selectExperiment(tab) {
    tabs.forEach((t) => {
        const active = t === tab;
        t.setAttribute('aria-selected', String(active));
        t.tabIndex = active ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !active;
    });
}
tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectExperiment(t));
    t.addEventListener('keydown', (e) => {
        let j;
        if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') j = (i + tabs.length - 1) % tabs.length;
        else if (e.key === 'Home') j = 0;
        else if (e.key === 'End') j = tabs.length - 1;
        else return;
        e.preventDefault();
        selectExperiment(tabs[j]);
        tabs[j].focus();
    });
});
const $ = (id) => document.getElementById(id),
    stages = [...document.querySelectorAll('#workflow-nodes [data-step]')];
let generation = 0,
    running = false;
function stage(i, status, label) {
    stages[i].dataset.status = status;
    stages[i].querySelector('small').textContent = label;
}
function eventLog(msg, cls = '') {
    const li = el('li', cls, msg);
    $('flow-log').append(li);
    $('flow-log').scrollTop = $('flow-log').scrollHeight;
}
function setRunning(value) {
    running = value;
    $('run-flow').disabled = value;
    $('scenario').disabled = value;
    $('dry-run').disabled = value;
}
function resetWorkflow() {
    generation++;
    setRunning(false);
    stages.forEach((_, i) => stage(i, '', 'Waiting'));
    $('flow-log').replaceChildren(el('li', '', 'Awaiting input.'));
    $('flow-state').textContent = 'IDLE';
    $('workflow-summary').textContent =
        'Ready to run. Select a scenario to explore how the workflow responds.';
}
$('reset-flow').addEventListener('click', resetWorkflow);
const delay = (ms) =>
    new Promise((resolve) =>
        setTimeout(resolve, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms),
    );
$('run-flow').addEventListener('click', async () => {
    if (running) return;
    const token = ++generation;
    const scenario = $('scenario').value,
        dry = $('dry-run').checked;
    setRunning(true);
    stages.forEach((_, i) => stage(i, '', 'Waiting'));
    $('flow-log').replaceChildren();
    $('flow-state').textContent = 'RUNNING';
    $('workflow-summary').textContent = 'Processing fictional record DEMO-001.';
    eventLog('Start: DEMO-001 / ' + (dry ? 'dry run' : 'simulated write'));
    const pause = async (ms = 350) => {
        await delay(ms);
        return token === generation;
    };
    const finish = (state, summary) => {
        if (token !== generation) return;
        $('flow-state').textContent = state;
        $('workflow-summary').textContent = summary;
        setRunning(false);
    };
    const skipAfter = (i) => {
        for (let j = i + 1; j < stages.length; j++) stage(j, 'skip', 'Not run');
    };
    stage(0, 'active', 'Checking…');
    eventLog('Validate required fields');
    if (!(await pause())) return;
    if (scenario === 'invalid') {
        stage(0, 'error', 'Invalid input');
        skipAfter(0);
        eventLog('Missing required field; stop before external call.', 'err');
        finish(
            'BLOCKED',
            'Validation caught the missing field before any other action. No simulated write occurred.',
        );
        return;
    }
    stage(0, 'done', 'Valid');
    stage(1, 'active', 'Looking up…');
    eventLog('Check whether record already exists');
    if (!(await pause())) return;
    if (scenario === 'duplicate') {
        stage(1, 'skip', 'Already exists');
        skipAfter(1);
        eventLog('Record already processed; skip duplicate work.', 'ok');
        finish(
            'SKIPPED',
            'An existing record was detected. The workflow ends without creating a duplicate.',
        );
        return;
    }
    stage(1, 'done', 'New record');
    stage(2, 'active', 'Attempt 1');
    eventLog('Call mock service (attempt 1)');
    if (!(await pause())) return;
    if (scenario === 'timeout') {
        stage(2, 'error', 'Timeout');
        eventLog('Simulated timeout; retry once.', 'err');
        if (!(await pause(500))) return;
        stage(2, 'active', 'Attempt 2');
        eventLog('Call mock service (attempt 2)');
        if (!(await pause())) return;
    }
    stage(2, 'done', 'Response OK');
    eventLog('Mock service returned success.', 'ok');
    stage(3, 'active', 'Checking mode');
    if (!(await pause())) return;
    if (dry) {
        stage(3, 'skip', 'Dry run');
        eventLog('Dry run: would commit, no write performed.', 'ok');
        finish('DRY RUN', 'All checks passed. Dry-run mode prevented the simulated commit.');
    } else {
        stage(3, 'done', 'Simulated');
        eventLog('Simulated commit complete. No external data changed.', 'ok');
        finish(
            'COMPLETE',
            'The fictional workflow completed successfully. No real services or data were changed.',
        );
    }
});
async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch {}
    }
    const input = document.createElement('textarea');
    input.value = text;
    input.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    const host = document.querySelector('dialog[open]') || document.body;
    host.append(input);
    input.select();
    let ok = false;
    try {
        ok = document.execCommand('copy');
    } catch {}
    input.remove();
    return ok;
}
$('copy-log').addEventListener('click', async () => {
    const b = $('copy-log');
    const ok = await copyText([...$('flow-log').children].map((x) => x.textContent).join('\n'));
    b.textContent = ok ? 'Copied' : 'Select log to copy';
    setTimeout(() => (b.textContent = 'Copy trace'), 1800);
});
const preview = $('design-preview');
function sizePreview() {
    const w = $('preview-width').value;
    $('width-value').textContent = w + ' px';
    preview.style.width = w + 'px';
}
function reportWidth() {
    const w = Math.round(preview.getBoundingClientRect().width);
    if (!w) return;
    $('actual-width').textContent = w + ' PX';
    $('layout-mode').textContent =
        w >= 620 ? 'Three-column layout' : w >= 440 ? 'Two-column layout' : 'Single-column layout';
}
$('preview-width').addEventListener('input', sizePreview);
document.querySelectorAll('[data-width]').forEach((b) =>
    b.addEventListener('click', () => {
        $('preview-width').value = b.dataset.width;
        sizePreview();
    }),
);
$('preview-palette').addEventListener(
    'change',
    () => (preview.dataset.palette = $('preview-palette').value),
);
if ('ResizeObserver' in window) new ResizeObserver(reportWidth).observe(preview);
else window.addEventListener('resize', reportWidth);
tabs[1].addEventListener('click', () => requestAnimationFrame(reportWidth));
sizePreview();
// Global search and direct links to individual case studies.
const finder = $('finder'),
    findInput = $('finder-input'),
    findResults = $('finder-results');
let finderTrigger = null;
const slug = (s) =>
    s
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
const caseEntries = [
    ...projects.map((p, i) => ({ p, i, prefix: '', button: container.children[i] })),
    ...sideProjects.map((p, i) => ({ p, i, prefix: 'L', button: $('side-projects').children[i] })),
].map((o) => ({ ...o, id: slug(o.p.title) }));
const destinations = [
    {
        title: 'Code examples',
        desc: 'C# PowerShell Python SQL JavaScript C Assembly',
        href: '#code',
    },
    {
        title: 'Field notes',
        desc: 'Networking, safe automation and AI-assisted development',
        href: '#notes',
    },
    {
        title: 'My workbench',
        desc: 'Development tools, automation, networking and hardware',
        href: '#workbench',
    },
    {
        title: 'Currently exploring',
        desc: 'Self-hosting, storage, virtualization and web experiments',
        href: '#home',
    },
    { title: 'Selected projects', desc: 'Engineering work', href: '#work' },
    { title: 'Home lab', desc: 'Personal experiments', href: '#lab' },
    {
        title: 'Interactive experiments',
        desc: 'Workflow, responsive design, network, mock API, SQL, terminal and component studio',
        href: '#playground',
    },
    { title: 'About me', desc: 'Career and background', href: '#about' },
    { title: 'Contact', desc: 'Start a conversation', href: '#contact' },
];
function renderFinder() {
    const q = findInput.value.trim().toLowerCase();
    findResults.replaceChildren();
    const rows = [
        ...destinations.map((d) => ({
            ...d,
            run: () => {
                finder.close();
                location.hash = d.href;
            },
        })),
        ...caseEntries.map((o) => ({
            title: o.p.title,
            desc: o.p.type,
            search: o.p.tech + ' ' + o.p.desc,
            run: () => {
                finder.close();
                openEntry(o);
            },
        })),
    ].filter((x) => [x.title, x.desc, x.search || ''].join(' ').toLowerCase().includes(q));
    for (const r of rows) {
        const b = el('button');
        b.type = 'button';
        const label = el('span');
        label.append(el('b', '', r.title), el('small', '', r.desc));
        b.append(label, el('span', '', '↗'));
        b.addEventListener('click', r.run);
        findResults.append(b);
    }
    if (!rows.length) findResults.append(el('p', 'empty', 'No results. Try a different term.'));
    $('finder-count').textContent = rows.length + ' results';
}
function openFinder() {
    if (finder.open) return;
    finderTrigger = document.activeElement;
    finder.showModal();
    findInput.value = '';
    renderFinder();
    findInput.focus();
}
$('quick-find').addEventListener('click', openFinder);
finder.querySelector('.close').addEventListener('click', () => finder.close());
finder.addEventListener('close', () => {
    if (dialog.hidden) finderTrigger?.focus();
});
findInput.addEventListener('input', renderFinder);
finder.addEventListener('keydown', (e) => {
    const items = [...findResults.querySelectorAll('button')];
    const index = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' && items.length) {
        e.preventDefault();
        items[Math.min(items.length - 1, index + 1)].focus();
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (index <= 0) findInput.focus();
        else items[index - 1].focus();
    } else if (e.key === 'Enter' && document.activeElement === findInput && items.length) {
        e.preventDefault();
        items[0].click();
    }
});
document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openFinder();
    }
});
let currentCase = null;
function openEntry(entry, updateHash = true) {
    if (!entry) return;
    if (updateHash) {
        if (location.hash !== '#case/' + entry.id) location.hash = 'case/' + entry.id;
        else showSiteView();
        return;
    }
    lastTrigger = entry.button;
    currentCase = entry;
    openCase(entry.p, entry.i, entry.prefix);
    $('case-share-status').textContent = '';
    $('share-fallback').hidden = true;
    const i = caseEntries.indexOf(entry);
    $('case-prev').disabled = i === 0;
    $('case-next').disabled = i === caseEntries.length - 1;
}
// The original project buttons use the same case content; intercept to add share state.
caseEntries.forEach((o) =>
    o.button.addEventListener(
        'click',
        (e) => {
            e.stopImmediatePropagation();
            openEntry(o);
        },
        true,
    ),
);

$('copy-case').addEventListener('click', async () => {
    if (!currentCase) return;
    const url = new URL(location.href);
    url.hash = 'case/' + currentCase.id;
    const ok = await copyText(url.href);
    $('case-share-status').textContent = ok
        ? url.protocol === 'file:'
            ? 'Local preview link copied'
            : 'Link copied'
        : 'Select the link below to copy';
    if (!ok) {
        $('share-fallback').hidden = false;
        $('share-fallback').value = url.href;
        $('share-fallback').select();
    }
});
// Lightweight reading progress, kept out of the accessibility tree.
let progressQueued = false;
function updateProgress() {
    const total = document.documentElement.scrollHeight - innerHeight;
    $('reading-progress').style.width =
        (total > 0 ? Math.min(100, Math.max(0, (scrollY / total) * 100)) : 0) + '%';
    progressQueued = false;
}
window.addEventListener(
    'scroll',
    () => {
        if (!progressQueued) {
            progressQueued = true;
            requestAnimationFrame(updateProgress);
        }
    },
    { passive: true },
);
window.addEventListener('resize', updateProgress);
updateProgress();

// Independent, fictional browser labs.
function tracePacket() {
    const a = $('net-source').value,
        b = $('net-dest').value,
        local = a === b,
        allowed = local || (a === 'office' && b === 'services' && $('net-policy').checked);
    document.querySelectorAll('[data-zone]').forEach((n) => {
        n.classList.toggle('source', n.dataset.zone === a);
        n.classList.toggle('destination', n.dataset.zone === b);
    });
    document.querySelector('.packet-router').className =
        'packet-router ' + (local ? '' : allowed ? 'allowed' : 'blocked');
    $('net-result').textContent = allowed ? 'ALLOWED' : 'BLOCKED';
    const messages = local
        ? [`Source: ${a}`, `Same zone: local delivery; no gateway policy evaluated.`]
        : [
              `Source: ${a}`,
              `Destination: ${b}; send to gateway.`,
              allowed
                  ? 'Explicit policy matches: forward.'
                  : 'No matching allow rule: default deny.',
          ];
    $('net-log').replaceChildren(...messages.map((m) => el('li', '', m)));
    $('net-explain').textContent = local
        ? 'Same-zone delivery in this simplified model.'
        : allowed
          ? 'The explicit rule permits this routed packet.'
          : 'Inter-zone traffic is denied unless explicitly permitted.';
}
$('net-run').addEventListener('click', tracePacket);
$('net-dest').value = 'services';
tracePacket();
const apiExample = $('api-input').value;
function apiResponse(code, data) {
    $('api-status').textContent = code;
    $('api-output').textContent = JSON.stringify(data, null, 2);
}
$('api-run').addEventListener('click', () => {
    let d;
    try {
        d = JSON.parse($('api-input').value);
    } catch {
        apiResponse('400 BAD REQUEST', { error: 'Invalid JSON' });
        return;
    }
    if (
        !d ||
        typeof d !== 'object' ||
        Array.isArray(d) ||
        typeof d.id !== 'string' ||
        !d.id.trim() ||
        typeof d.title !== 'string' ||
        !d.title.trim() ||
        !['low', 'normal', 'high'].includes(d.priority)
    ) {
        apiResponse('422 UNPROCESSABLE', {
            error: 'Expected nonempty id and title; priority must be low, normal or high.',
        });
        return;
    }
    if (d.id === 'TASK-101') {
        apiResponse('409 CONFLICT', { error: 'A record with this ID already exists.' });
        return;
    }
    apiResponse('201 CREATED', {
        demo: true,
        task: { id: d.id.trim(), title: d.title.trim(), priority: d.priority, status: 'queued' },
        message: 'Simulated creation only; nothing stored.',
    });
});
$('api-reset').addEventListener('click', () => {
    $('api-input').value = apiExample;
    $('api-status').textContent = 'READY';
    $('api-output').textContent = 'Awaiting request.';
});
const demoDevices = [
    { id: 1, name: 'Lab desktop', status: 'ready' },
    { id: 2, name: 'Test laptop', status: 'review' },
    { id: 3, name: 'Demo workstation', status: 'ready' },
    { id: 4, name: 'Spare notebook', status: 'review' },
    { id: 5, name: 'Practice server', status: 'ready' },
];
function queryDemo() {
    const q = $('sql-input').value.trim();
    const m = q.match(
        /^select\s+(\*|[a-z]+(?:\s*,\s*[a-z]+)*)\s+from\s+devices(?:\s+where\s+status\s*=\s*'([^']*)')?(?:\s+order\s+by\s+(name|id)(?:\s+(asc|desc))?)?(?:\s+limit\s+(\d+))?\s*;?$/i,
    );
    const out = $('sql-output');
    out.replaceChildren();
    if (!m) {
        $('sql-count').textContent = 'UNSUPPORTED';
        out.textContent =
            'Use SELECT … FROM devices with optional WHERE status, ORDER BY name or id, and LIMIT. Only this read-only subset is implemented.';
        return;
    }
    const cols =
        m[1] === '*'
            ? ['id', 'name', 'status']
            : m[1]
                  .toLowerCase()
                  .split(',')
                  .map((x) => x.trim());
    if (cols.some((c) => !['id', 'name', 'status'].includes(c))) {
        $('sql-count').textContent = 'UNKNOWN COLUMN';
        out.textContent = 'Available columns: id, name, status.';
        return;
    }
    let rows = demoDevices.filter((d) => m[2] === undefined || d.status === m[2]);
    if (m[3]) {
        const k = m[3].toLowerCase();
        rows.sort(
            (a, b) =>
                (typeof a[k] === 'number' ? a[k] - b[k] : a[k].localeCompare(b[k])) *
                (m[4]?.toLowerCase() === 'desc' ? -1 : 1),
        );
    }
    if (m[5] !== undefined) rows = rows.slice(0, Number(m[5]));
    const table = el('table'),
        head = el('thead'),
        tr = el('tr');
    cols.forEach((c) => tr.append(el('th', '', c)));
    head.append(tr);
    table.append(head);
    const body = el('tbody');
    rows.forEach((d) => {
        const r = el('tr');
        cols.forEach((c) => r.append(el('td', '', String(d[c]))));
        body.append(r);
    });
    table.append(body);
    out.append(table);
    $('sql-count').textContent = rows.length + ' ROWS';
}
$('sql-run').addEventListener('click', queryDemo);
$('sql-reset').addEventListener('click', () => {
    $('sql-input').value = 'SELECT * FROM devices;';
    queryDemo();
});
queryDemo();
const terminalCommands = {
    help: 'Commands: help, whoami, stack, projects, lab, date, clear. Even terminals need a coffee break.',
    whoami: 'Anfaal Faisal / systems development administrator',
    stack: 'C# / Python / PowerShell / SQL / JavaScript / Shell scripting',
    projects:
        'Explore the Projects section for case studies. Try the other playground experiments.',
    lab: 'A place to learn by building: networking, routing, switching, and self-hosting.',
    date: () => new Date().toLocaleDateString(),
    coffee: '[coffee] ☕ Status: ready. Next step: fix one thing, then test it.',
};
function runTerminal(cmd) {
    cmd = cmd.trim().toLowerCase();
    if (!cmd) return;
    const out = $('terminal-output');
    if (cmd === 'clear') {
        out.textContent = '';
        return;
    }
    const v = Object.hasOwn(terminalCommands, cmd) ? terminalCommands[cmd] : null;
    out.textContent += `\n> ${cmd}\n${typeof v === 'function' ? v() : v || 'Unknown command. Try help.'}\n`;
    if (out.textContent.length > 10000) out.textContent = out.textContent.slice(-8000);
    out.scrollTop = out.scrollHeight;
}
$('terminal-form').addEventListener('submit', (e) => {
    e.preventDefault();
    runTerminal($('terminal-input').value);
    $('terminal-input').value = '';
});
document
    .querySelectorAll('[data-command]')
    .forEach((b) => b.addEventListener('click', () => runTerminal(b.dataset.command)));
const studioThemes = {
    paper: ['#F3EEE4', '#1E1B18'],
    ink: ['#344957', '#F3EEE4'],
    blue: ['#DFE8F0', '#22364E'],
};
function updateStudio() {
    const r = $('studio-radius').value,
        sp = $('studio-space').value,
        [bg, fg] = studioThemes[$('studio-theme').value],
        shadow = $('studio-shadow').checked ? '0 8px 22px rgba(0,0,0,.18)' : 'none';
    $('studio-r-val').textContent = r + ' px';
    $('studio-s-val').textContent = sp + ' px';
    const rules = `background: ${bg};\ncolor: ${fg};\nborder-radius: ${r}px;\npadding: ${sp}px;\nbox-shadow: ${shadow};`;
    $('studio-card').style.cssText = rules;
    $('studio-css').textContent = '.card {\n  ' + rules.replaceAll('\n', '\n  ') + '\n}';
}
['studio-radius', 'studio-space', 'studio-theme', 'studio-shadow'].forEach((id) =>
    $(id).addEventListener('input', updateStudio),
);
$('studio-copy').addEventListener('click', async () => {
    $('studio-copy-status').textContent = (await copyText($('studio-css').textContent))
        ? 'CSS copied.'
        : 'Select the CSS preview to copy.';
});
updateStudio();

function motionReduced() {
    return matchMedia('(prefers-reduced-motion: reduce)').matches;
}
function stageDescription(p, n) {
    return p.walkthrough?.[n] || p.flow[n];
}
function activateStage(i) {
    const buttons = [...$('case-flow').children];
    if (!buttons.length) return;
    buttons.forEach((b, n) => {
        b.classList.toggle('active', i === n);
        b.classList.toggle('complete', n < i);
        if (i === n) b.setAttribute('aria-current', 'step');
        else b.removeAttribute('aria-current');
    });
    $('case-step-count').textContent = i + 1 + ' / ' + buttons.length;
    $('case-flow-note').textContent = buttons[i].lastChild.textContent;
    highlightCodeStage(i);
}
function trackCaseScroll() {
    if (dialog.hidden) return;
    const stages = [...$('case-chapters').children];
    if (!stages.length) return;
    const threshold = innerHeight * 0.55;
    let index = 0;
    stages.forEach((s, i) => {
        if (s.getBoundingClientRect().top <= threshold) index = i;
    });
    activateStage(index);
}
window.addEventListener(
    'scroll',
    () => {
        if (!dialog.hidden) requestAnimationFrame(trackCaseScroll);
    },
    { passive: true },
);

const siteViews = [...document.querySelectorAll('main > section')];
function showSiteView() {
    let view = location.hash.slice(1) || 'home';
    let entry = null;
    if (view.startsWith('case/')) {
        entry = caseEntries.find((e) => e.id === view.slice(5));
        view = entry ? 'case-dialog' : 'work';
    }
    if (view === 'main') view = 'home';
    if (!siteViews.some((s) => s.id === view)) view = 'home';
    if (entry && currentCase?.id !== entry.id) openEntry(entry, false);
    if (!entry) currentCase = null;
    siteViews.forEach(
        (s) => (s.hidden = s.id !== view && !(view === 'about' && s.id === 'technologies')),
    );
    const sectionNames = {
        work: 'Projects',
        lab: 'Home lab',
        workbench: 'Workbench',
        playground: 'Playground',
        notes: 'Field notes',
        code: 'Code',
        about: 'About',
        contact: 'Contact',
        technologies: 'Technologies',
    };
    document.title = entry
        ? entry.p.title + ' | Anfaal Faisal'
        : sectionNames[view]
          ? sectionNames[view] + ' | Anfaal Faisal'
          : 'Anfaal Faisal — Systems, software & automation';
    const navView = entry ? (entry.prefix ? 'lab' : 'work') : view;
    document.querySelectorAll('.top nav a').forEach((a) => {
        if (a.hash === '#' + navView) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
    });
}
window.addEventListener('hashchange', () => {
    const wasCase = !dialog.hidden;
    const trigger = lastTrigger;
    showSiteView();
    window.scrollTo(0, 0);
    if (!dialog.hidden) {
        $('case-title').focus({ preventScroll: true });
        activateStage(0);
    } else if (wasCase && trigger && !trigger.closest('section')?.hidden && !finder.open) {
        trigger.focus({ preventScroll: true });
    }
});
function leaveCase() {
    if (currentCase) location.hash = currentCase.prefix ? 'lab' : 'work';
}
dialog.querySelector('.close').addEventListener('click', leaveCase);
$('case-prev').addEventListener('click', () =>
    openEntry(caseEntries[caseEntries.indexOf(currentCase) - 1]),
);
$('case-next').addEventListener('click', () =>
    openEntry(caseEntries[caseEntries.indexOf(currentCase) + 1]),
);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !dialog.hidden && !finder.open) {
        e.preventDefault();
        leaveCase();
    }
});
showSiteView();

// Interactive Workbench: one data model drives the illustration and the tool list.
const benchContent = {
    code: {
        label: 'Development',
        title: 'A place to start.',
        text: 'I like to start with a small, testable piece of code and build outward from there. I use different languages depending on the problem.',
        tools: [
            ['C# / .NET', 'Applications and backend services'],
            ['Python', 'Data processing and utilities'],
            ['JavaScript / CSS', 'Interfaces and browser experiments'],
            ['SQL', 'Queries and data workflows'],
        ],
        href: '#playground',
        link: 'Try a coding experiment ↗',
    },
    automation: {
        label: 'Automation',
        title: 'Do it once. Do it well.',
        text: 'If I find myself repeating a task, I start thinking about how to make it more predictable. Validation and useful logs matter just as much as the script.',
        tools: [
            ['PowerShell', 'System and identity automation'],
            ['REST APIs', 'Connecting services'],
            ['ETL', 'Scheduled data movement'],
            ['Workflow automation', 'Business workflows'],
        ],
        href: '#work',
        link: 'Explore automation projects ↗',
    },
    network: {
        label: 'Networking',
        title: 'Follow the packet.',
        text: 'My home lab is where I get to practice the things I want to understand more deeply, from routing to segmentation.',
        tools: [
            ['OPNsense', 'Firewall and routing experiments'],
            ['Managed switches', 'VLANs and connectivity'],
            ['Network diagnostics', 'Testing and troubleshooting'],
            ['Virtualization', 'An area I’m exploring'],
        ],
        href: '#lab',
        link: 'Visit the home lab ↗',
    },
    hardware: {
        label: 'Hardware',
        title: 'Give it another life.',
        text: 'I enjoy putting computers together and working out what older enterprise hardware can still do. Storage and self-hosting are on my list of next experiments.',
        tools: [
            ['PC building', 'Components and performance'],
            ['Repurposed servers', 'Lab experimentation'],
            ['Storage', 'Planning local storage services'],
            ['Operating systems', 'Test environments'],
        ],
        href: '#lab',
        link: 'See the lab roadmap ↗',
    },
};
function chooseBench(key) {
    const d = benchContent[key];
    if (!d) return;
    document
        .querySelectorAll('[data-bench]')
        .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.bench === key)));
    document
        .querySelectorAll('.bench-art [data-part]')
        .forEach((g) => g.classList.toggle('active', g.dataset.part === key));
    $('bench-label').textContent = d.label;
    $('bench-title').textContent = d.title;
    $('bench-text').textContent = d.text;
    const list = $('bench-tools');
    list.replaceChildren();
    d.tools.forEach(([name, detail]) => {
        const li = document.createElement('li'),
            b = document.createElement('b'),
            span = document.createElement('span');
        b.textContent = name;
        span.textContent = detail;
        li.append(b, span);
        list.append(li);
    });
    $('bench-link').href = d.href;
    setIconText($('bench-link'), d.link);
}
document
    .querySelectorAll('[data-bench]')
    .forEach((b) => b.addEventListener('click', () => chooseBench(b.dataset.bench)));
chooseBench('code');

// Conceptual signal trace; stop while hidden or reduced motion is requested.
(() => {
    const packet = document.getElementById('signal-packet'),
        toggle = document.getElementById('signal-toggle'),
        status = document.getElementById('signal-status'),
        home = document.getElementById('home');
    if (!packet || !toggle) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let paused = false,
        frame = 0,
        start = 0,
        active = null;
    function refresh() {
        const running = !paused && !reduce.matches && !home.hidden && !document.hidden;
        toggle.textContent = reduce.matches
            ? 'Motion reduced'
            : paused
              ? 'Resume signal'
              : 'Pause signal';
        toggle.disabled = reduce.matches;
        toggle.setAttribute('aria-pressed', String(paused || reduce.matches));
        status.textContent = reduce.matches
            ? 'Motion reduced'
            : paused
              ? 'Signal paused'
              : 'Signal active';
        packet.style.visibility = running ? 'visible' : 'hidden';
        if (!running) {
            cancelAnimationFrame(frame);
            frame = 0;
            return;
        }
        if (!frame) frame = requestAnimationFrame(tick);
    }
    function tick(t) {
        frame = 0;
        if (paused || reduce.matches || home.hidden || document.hidden) {
            refresh();
            return;
        }
        const path = home.querySelector('.trace.on');
        if (path) {
            if (active !== path) {
                active = path;
                start = t;
            }
            const l = path.getTotalLength(),
                pos = path.getPointAtLength((((t - start) % 1900) / 1900) * l);
            packet.setAttribute('cx', pos.x);
            packet.setAttribute('cy', pos.y);
        }
        frame = requestAnimationFrame(tick);
    }
    toggle.addEventListener('click', () => {
        paused = !paused;
        refresh();
    });
    reduce.addEventListener('change', refresh);
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('hashchange', refresh);
    new MutationObserver(refresh).observe(home, { attributes: true, attributeFilter: ['hidden'] });
    refresh();
    let current = '';
    function enter() {
        const view = [...document.querySelectorAll('main > section')].find((e) => !e.hidden);
        if (!view || current === view.id) return;
        current = view.id;
        view.classList.remove('view-enter');
        void view.offsetWidth;
        view.classList.add('view-enter');
    }
    window.addEventListener('hashchange', enter);
    new MutationObserver(enter).observe(document.querySelector('main'), {
        subtree: true,
        attributes: true,
        attributeFilter: ['hidden'],
    });
})();

// Illustrative hardware, not a hardware inventory.
(() => {
    const spacing = $('hw-spacing');
    const layers = [...document.querySelectorAll('[data-part]')];
    const parts = {
        cooler: [
            'Cooling assembly',
            'Moves heat away from the processor. A heatsink and fan work together to keep the system within its operating range.',
        ],
        cpu: [
            'Processor',
            'Executes instructions. The package is seated on the mainboard, with thermal contact to the cooling assembly.',
        ],
        board: [
            'Mainboard',
            'Connects compute, memory, storage and I/O. It also supplies power and provides the interfaces between components.',
        ],
        chassis: [
            'Chassis',
            'Provides the mechanical structure, mounting points and airflow paths that hold the system together.',
        ],
    };
    const offsets = { chassis: 0, board: -55, cpu: -125, cooler: -201 };
    function draw() {
        const value = Number(spacing.value);
        $('hw-value').textContent = value + '%';
        layers.forEach(
            (g) => (g.style.transform = `translateY(${(offsets[g.dataset.part] * value) / 100}px)`),
        );
        $('hw-guides').style.opacity = String((value / 100) * 0.5);
    }
    function choose(key) {
        document
            .querySelectorAll('[data-hw]')
            .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.hw === key)));
        layers.forEach((g) => g.classList.toggle('selected', g.dataset.part === key));
        const [title, body] = parts[key];
        $('hw-info').replaceChildren(el('h4', '', title), el('p', '', body));
    }
    spacing.addEventListener('input', draw);
    $('hw-assemble').addEventListener('click', () => {
        spacing.value = 0;
        draw();
    });
    $('hw-explode').addEventListener('click', () => {
        spacing.value = 100;
        draw();
    });
    document
        .querySelectorAll('[data-hw]')
        .forEach((b) => b.addEventListener('click', () => choose(b.dataset.hw)));
    layers.forEach((g) => g.addEventListener('click', () => choose(g.dataset.part)));
    choose('cooler');
    draw();
})();
// A fictional service trace; no network requests or production topology.
(() => {
    const scenario = $('svc-scenario'),
        packet = $('svc-packet'),
        pause = $('svc-pause');
    let step = 0,
        playing = false,
        start = null,
        progress = 0,
        raf = 0;
    const descriptions = [
        'Gateway receives and validates the request.',
        'Application receives the validated request.',
        'Application queries the data store.',
        'Response returns through the service and gateway to the client.',
    ];
    const nodes = ['gateway', 'app', 'db', 'client'];
    function mark(key, bad = false) {
        document.querySelectorAll('[data-svc]').forEach((n) => {
            n.classList.toggle('active', n.dataset.svc === key);
            n.classList.toggle('fault', bad && n.dataset.svc === key);
        });
    }
    function log(t) {
        $('svc-log').append(el('li', '', t));
    }
    function state(t) {
        $('svc-caption').textContent = t;
        $('svc-svg-status').textContent = t;
    }
    function stop() {
        playing = false;
        cancelAnimationFrame(raf);
        start = null;
        pause.disabled = true;
        pause.textContent = 'Pause';
    }
    function reset() {
        stop();
        step = 0;
        progress = 0;
        packet.setAttribute('visibility', 'hidden');
        mark('client');
        $('svc-log').replaceChildren();
        state('READY');
        $('svc-run').textContent = 'Send request';
    }
    function finishStep() {
        const s = step;
        log(descriptions[s]);
        mark(nodes[s]);
        step++;
        progress = 0;
        start = null;
        if (
            (s === 0 && scenario.value === 'invalid') ||
            (s === 2 && scenario.value === 'offline')
        ) {
            const reason = s === 0 ? '400 — Request rejected' : '503 — Dependency unavailable';
            mark(nodes[s], true);
            log(reason);
            state(reason);
            step = 4;
            stop();
            packet.setAttribute('visibility', 'hidden');
            return;
        }
        if (step === 4) {
            log('200 — Response received');
            state('200 — Response received');
            stop();
            packet.setAttribute('visibility', 'hidden');
        } else state('Stage ' + (step + 1) + ' / 4');
    }
    function frame(now) {
        if (!playing) return;
        if (document.hidden || $('lab').hidden) {
            playing = false;
            pause.disabled = false;
            pause.textContent = 'Resume';
            start = null;
            return;
        }
        if (start === null) start = now - progress * 850;
        progress = Math.min(1, (now - start) / 850);
        const path = $('svc-p' + step),
            point = path.getPointAtLength(progress * path.getTotalLength());
        packet.setAttribute('cx', point.x);
        packet.setAttribute('cy', point.y);
        packet.setAttribute('visibility', 'visible');
        if (progress >= 1) finishStep();
        if (playing) raf = requestAnimationFrame(frame);
    }
    function run() {
        if (motionReduced()) {
            if (step >= 4) reset();
            finishStep();
            return;
        }
        if (step >= 4) reset();
        if (playing) return;
        playing = true;
        start = null;
        pause.disabled = false;
        pause.textContent = 'Pause';
        state('Stage ' + (step + 1) + ' / 4');
        raf = requestAnimationFrame(frame);
    }
    function manual() {
        stop();
        packet.setAttribute('visibility', 'hidden');
        if (step >= 4) reset();
        finishStep();
    }
    function suspend() {
        if (playing) {
            cancelAnimationFrame(raf);
            playing = false;
            start = null;
            pause.disabled = false;
            pause.textContent = 'Resume';
        }
    }
    $('svc-run').addEventListener('click', run);
    $('svc-step').addEventListener('click', manual);
    $('svc-reset').addEventListener('click', reset);
    scenario.addEventListener('change', reset);
    pause.addEventListener('click', () => (playing ? suspend() : run()));
    window.addEventListener('hashchange', suspend);
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) suspend();
    });
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => {
        if (motionReduced()) {
            suspend();
            packet.setAttribute('visibility', 'hidden');
            pause.disabled = true;
            $('svc-run').textContent = 'Advance request';
        }
    });
    reset();
    if (motionReduced()) $('svc-run').textContent = 'Advance request';
})();

// The logo itself is the replay control. The navigation brand still returns home.
(() => {
    const mark = document.getElementById('af-reveal'),
        nav = document.querySelector('.top .brand');
    if (!mark) return;
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    let pending = false;
    function sync() {
        mark.disabled = mq.matches;
        if (mq.matches) mark.classList.add('af-rest');
    }
    function replay() {
        if (mq.matches) return;
        mark.classList.add('af-rest');
        void mark.offsetWidth;
        mark.classList.remove('af-rest');
    }
    mark.addEventListener('click', replay);
    nav?.addEventListener('click', () => {
        if (mq.matches) return;
        if (!document.getElementById('home').hidden) replay();
        else pending = true;
    });
    window.addEventListener('hashchange', () => {
        if (pending && !document.getElementById('home').hidden) {
            pending = false;
            replay();
        }
    });
    mq.addEventListener('change', sync);
    sync();
})();

// Code samples: render text safely; runnable examples use fixed local functions, never eval.
function sampleTokenize(line, target) {
    const pattern =
        /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/.*$|#[^\n]*$|\b(?:const|let|function|return|if|else|for|continue|new|using|var|class|record|protected|override|void|int|unsigned|WITH|VALUES|SELECT|FROM|WHERE|ORDER BY|AS|LOWER|TRIM|print|sorted|param|throw)\b|\$[\w]+|\b\d+(?:\.\d+)?\b)/gi;
    let last = 0;
    for (const m of line.matchAll(pattern)) {
        target.append(document.createTextNode(line.slice(last, m.index)));
        let t = m[0],
            kind = /^("|')/.test(t)
                ? 'string'
                : /^(\/\/|#)/.test(t)
                  ? 'comment'
                  : /^\d/.test(t)
                    ? 'number'
                    : t.startsWith('$')
                      ? 'variable'
                      : 'keyword';
        target.append(el('span', 'syntax-' + kind, t));
        last = m.index + t.length;
    }
    target.append(document.createTextNode(line.slice(last)));
}
function runCodeExample(id) {
    if (id === 'portal') {
        const links = ['Course schedule', 'Account settings', 'Help desk'];
        return links.filter((label) => label.toLowerCase().includes('course')).join('\n');
    }
    if (id === 'dedupe') {
        const messages = ['m1', 'm2', 'm2', 'm3'],
            seen = new Set(['m1']),
            queue = [];
        for (const id of messages) {
            if (seen.has(id)) continue;
            queue.push(id);
            seen.add(id);
        }
        return queue.join(', ');
    }
    if (id === 'svg') {
        const interpolate = (a, b, t) => a.map((value, i) => value + (b[i] - value) * t);
        return [0, 0.5, 1].map((t) => interpolate([10, 20], [90, 60], t).join(', ')).join('\n');
    }
    return '';
}
function renderCodePanel(host, sample, embedded = false) {
    host.replaceChildren();
    host.dataset.sample = sample.id;
    const head = el('div', 'sample-heading');
    head.append(el('h3', '', sample.title), el('p', 'muted', sample.description));
    host.append(head);
    const frame = el('div', 'code-frame'),
        bar = el('div', 'code-bar');
    bar.append(
        el('span', 'code-filename', sample.file),
        el('span', 'code-language', sample.language),
    );
    const copy = el('button', 'code-action', 'Copy code');
    copy.type = 'button';
    bar.append(copy);
    frame.append(bar);
    const control = el('div', 'code-controls');
    const src = el('button', 'code-tab', 'Source'),
        out = el('button', 'code-tab', 'Output');
    for (const b of [src, out]) {
        b.type = 'button';
        control.append(b);
    }
    const pre = el('pre', 'code-source');
    pre.tabIndex = 0;
    pre.setAttribute('aria-label', sample.language + ' source code');
    const code = el('code');
    sample.source.split('\n').forEach((line, i) => {
        const row = el('span', 'code-line');
        row.dataset.line = i + 1;
        const num = el('span', 'code-line-no', String(i + 1));
        num.setAttribute('aria-hidden', 'true');
        const body = el('span', 'code-line-body');
        sampleTokenize(line, body);
        row.append(num, body);
        code.append(row);
    });
    pre.append(code);
    const output = el('pre', 'code-output');
    output.tabIndex = 0;
    output.setAttribute('aria-label', 'Example output');
    output.textContent = sample.output;
    const status = el(
        'p',
        'code-status',
        sample.run
            ? 'Run the fixed example in your browser, or inspect its expected output.'
            : 'Expected output — this language is not executed in the browser.',
    );
    status.setAttribute('aria-live', 'polite');
    function select(isOutput) {
        src.setAttribute('aria-pressed', String(!isOutput));
        out.setAttribute('aria-pressed', String(isOutput));
        pre.hidden = isOutput;
        output.hidden = !isOutput;
    }
    src.addEventListener('click', () => select(false));
    out.addEventListener('click', () => select(true));
    select(false);
    if (sample.run) {
        const run = el('button', 'code-action code-run', 'Run example ▷');
        run.type = 'button';
        control.append(run);
        run.addEventListener('click', () => {
            output.textContent = runCodeExample(sample.run);
            select(true);
            status.textContent = 'Executed locally using the fixed example. No external requests.';
        });
    }
    copy.addEventListener('click', async () => {
        const ok = await copyText(sample.source);
        status.textContent = ok
            ? 'Code copied.'
            : 'Copy unavailable here. Select the source text to copy manually.';
    });
    frame.append(control, pre, output, status);
    host.append(frame);
    if (embedded) {
        const project = [...projects, ...sideProjects].find(
            (p) => slug(p.title) === sample.project,
        );
        const explanation = el('details', 'code-explanation');
        explanation.append(el('summary', '', 'Walk through the relevant lines'));
        const choices = el('div', 'code-stage-choices');
        Object.entries(sample.stages).forEach(([i, range]) => {
            const b = el(
                'button',
                'code-action',
                project.flow[Number(i)] + ' · lines ' + range.join('–'),
            );
            b.type = 'button';
            b.addEventListener('click', () => {
                select(false);
                highlightCodeStage(Number(i));
            });
            choices.append(b);
        });
        explanation.append(
            choices,
            el(
                'p',
                'muted',
                'Select a step to highlight its example lines. The system diagram also updates the highlighting as you read.',
            ),
        );
        host.append(explanation);
        const link = el('a', 'code-library-link', 'Browse more code examples ↗');
        link.href = '#code';
        host.append(link);
    }
}
function renderCaseCode(p) {
    const sample = codeSamples.find((x) => x.project === slug(p.title));
    const section = $('case-code');
    section.hidden = !sample;
    $('case-code-panel').replaceChildren();
    if (sample) renderCodePanel($('case-code-panel'), sample, true);
}
function highlightCodeStage(i) {
    const host = $('case-code-panel');
    if (!host) return;
    const sample = codeSamples.find((x) => x.id === host.dataset.sample);
    const range = sample?.stages?.[i];
    host.querySelectorAll('.code-line').forEach((row) =>
        row.classList.toggle(
            'stage-code-line',
            !!range && Number(row.dataset.line) >= range[0] && Number(row.dataset.line) <= range[1],
        ),
    );
}
(function setupCodeLibrary() {
    const filter = $('code-language'),
        list = $('code-list'),
        panel = $('code-library-panel'),
        mobile = $('code-example');
    let selected = codeSamples[0];
    [...new Set(codeSamples.map((s) => s.language))].forEach((lang) => {
        const o = el('option', '', lang);
        o.value = lang;
        filter.append(o);
    });
    function render() {
        const items = codeSamples.filter(
            (s) => filter.value === 'all' || s.language === filter.value,
        );
        if (!items.includes(selected)) selected = items[0];
        list.replaceChildren();
        mobile.replaceChildren();
        items.forEach((s) => {
            const opt = el('option', '', s.title);
            opt.value = s.id;
            mobile.append(opt);
            const b = el('button', 'code-index-item');
            b.type = 'button';
            b.setAttribute('aria-pressed', String(s === selected));
            b.append(el('span', '', s.title), el('small', '', s.language + ' / ' + s.file));
            b.addEventListener('click', () => {
                selected = s;
                render();
                list.querySelector('[aria-pressed=true]')?.focus();
            });
            list.append(b);
        });
        if (selected) {
            mobile.value = selected.id;
            renderCodePanel(panel, selected);
        }
    }
    filter.addEventListener('change', render);
    mobile.addEventListener('change', () => {
        selected = codeSamples.find((s) => s.id === mobile.value);
        render();
    });
    render();
})();

// Compact mobile navigation; desktop navigation stays visible.
(() => {
    const button = document.getElementById('mobile-menu');
    const nav = document.getElementById('main-nav');
    if (!button || !nav) return;
    const media = matchMedia('(max-width: 900px)');
    const header = button.closest('header');
    header.classList.add('menu-enhanced');
    const setOpen = (open) => {
        button.setAttribute('aria-expanded', String(open));
        header.classList.toggle('menu-open', open);
        button.querySelector('span').textContent = open ? 'Close' : 'Menu';
    };
    button.addEventListener('click', () =>
        setOpen(button.getAttribute('aria-expanded') !== 'true'),
    );
    nav.addEventListener('click', (event) => {
        if (media.matches && event.target.closest('a, button')) setOpen(false);
    });
    header.querySelector('.brand').addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && header.classList.contains('menu-open')) {
            setOpen(false);
            button.focus();
        }
    });
    window.addEventListener('hashchange', () => setOpen(false));
    media.addEventListener('change', () => setOpen(false));
})();
