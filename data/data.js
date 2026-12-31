<!DOCTYPE html>
<html lang="sk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Neurodivergentný dáždnik - Prieskumník</title>
    <style>
        :root {
            --bg-main: #181a1f;
            --bg-window: #21252b;
            --bg-header: #282c34;
            --bg-hover: #2c313a;
            --bg-active: #383e4a;
            --text-main: #abb2bf;
            --text-bright: #e6efff;
            --border-color: #323842;
            --line-color: #4b5263;
            
            /* Farby priečinkov podľa kategórií */
            --folder-root: #8da2fb;
            --folder-01: #e5c07b;
            --folder-02: #56b6c2;
            --folder-03: #c678dd;
            --folder-04: #98c379;
            --folder-05: #e06c75;
            --folder-06: #61afef;
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        body {
            background-color: var(--bg-main);
            color: var(--text-main);
            font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            padding: 20px;
        }

        .window {
            width: 100%;
            max-width: 1050px;
            background-color: var(--bg-window);
            border: 1px solid var(--border-color);
            border-radius: 10px;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
            overflow: hidden;
            display: flex;
            flex-direction: column;
        }

        /* Horná lišta okna */
        .title-bar {
            background-color: var(--bg-header);
            padding: 12px 16px;
            display: flex;
            align-items: center;
            border-bottom: 1px solid var(--border-color);
        }

        .window-controls {
            display: flex;
            gap: 8px;
            margin-right: 16px;
        }

        .dot { width: 12px; height: 12px; border-radius: 50%; }
        .dot.red { background-color: #ff5f56; }
        .dot.yellow { background-color: #ffbd2e; }
        .dot.green { background-color: #27c93f; }

        .window-title {
            font-family: system-ui, -apple-system, sans-serif;
            font-size: 13px;
            color: var(--text-main);
        }

        /* Navigačný panel */
        .nav-bar {
            background-color: #1d2026;
            padding: 8px 16px;
            display: flex;
            align-items: center;
            gap: 12px;
            border-bottom: 1px solid var(--border-color);
            font-size: 13px;
        }

        .path-box {
            background-color: var(--bg-header);
            padding: 4px 12px;
            border-radius: 5px;
            display: flex;
            align-items: center;
            gap: 8px;
            flex-grow: 1;
            color: var(--text-bright);
        }

        /* Hlavný obsah - rozdelenie na strom a náhľad */
        .main-content {
            display: grid;
            grid-template-columns: 1.1fr 0.9fr;
            min-height: 580px;
            max-height: 75vh;
        }

        @media (max-width: 768px) {
            .main-content {
                grid-template-columns: 1fr;
                max-height: none;
            }
        }
        .tree-panel {
            padding: 16px;
            overflow-y: auto;
            border-right: 1px solid var(--border-color);
        }

        .preview-panel {
            padding: 24px;
            background-color: #1c1f24;
            overflow-y: auto;
            font-family: system-ui, -apple-system, sans-serif;
        }

        /* Stromová štruktúra */
        .tree-root {
            list-style: none;
        }

        .folder-header, .file-item {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 5px 8px;
            border-radius: 4px;
            cursor: pointer;
            user-select: none;
            font-size: 13.5px;
            transition: background 0.15s;
        }

        .folder-header:hover, .file-item:hover {
            background-color: var(--bg-hover);
        }

        .file-item.active {
            background-color: var(--bg-active);
            color: #ffffff;
            font-weight: bold;
        }

        .folder-children {
            list-style: none;
            margin-left: 18px;
            padding-left: 14px;
            border-left: 1px solid var(--line-color);
        }

        .folder-children.collapsed {
            display: none;
        }

        .file-item {
            position: relative;
        }

        .file-item::before {
            content: "";
            position: absolute;
            left: -14px;
            top: 50%;
            width: 10px;
            height: 1px;
            background-color: var(--line-color);
        }

        .chevron {
            transition: transform 0.2s;
            width: 12px;
            height: 12px;
            fill: var(--text-main);
        }

        .collapsed-chevron {
            transform: rotate(-90deg);
        }

        .icon {
            width: 16px;
            height: 16px;
            flex-shrink: 0;
        }

        /* Štýly pre panel charakteristiky */
        .preview-placeholder {
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            color: #636d83;
        }

        .info-card h2 {
            color: #ffffff;
            font-size: 20px;
            margin-bottom: 6px;
            font-family: 'Consolas', monospace;
        }

        .info-badge {
            display: inline-block;
            padding: 3px 10px;
            border-radius: 12px;
            font-size: 12px;
            background-color: var(--bg-active);
            color: var(--text-bright);
            margin-bottom: 18px;
        }

        .info-section {
            margin-bottom: 16px;
        }

        .info-section h3 {
            font-size: 13px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: #8da2fb;
            margin-bottom: 6px;
        }

        .info-section p {
            font-size: 14.5px;
            line-height: 1.6;
            color: #d1d5db;
        }

        .info-list {
            padding-left: 20px;
            font-size: 14px;
            line-height: 1.6;
            color: #d1d5db;
        }

        /* Spodná stavová lišta */
        .status-bar {
            background-color: var(--bg-header);
            padding: 6px 16px;
            font-size: 12px;
            color: #7f848e;
            border-top: 1px solid var(--border-color);
            display: flex;
            justify-content: space-between;
        }
    </style>
</head>
<body>

<div class="window">
    <div class="title-bar">
        <div class="window-controls">
            <span class="dot red"></span>
            <span class="dot yellow"></span>
            <span class="dot green"></span>
        </div>
        <div class="window-title">NEURODIVERGENTNÝ DÁŽDNIK – Prehľad neurodivergencie ako stromová štruktúra</div>
    </div>

    <div class="nav-bar">
        <span>&lt; &gt; &#8635;</span>
        <div class="path-box" id="currentPath">
            <svg class="icon" viewBox="0 0 24 24" fill="var(--folder-root)"><path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/></svg>
            <span>Neurodivergentný_dáždnik /</span>
        </div>
    </div>

    <div class="main-content">
        <!-- Ľavý panel: Stromová štruktúra -->
        <div class="tree-panel" id="treeContainer"></div>

        <!-- Pravý panel: Načítaný obsah z data.js -->
        <div class="preview-panel" id="previewContainer">
            <div class="preview-placeholder">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#4b5263" stroke-width="1.5" style="margin-bottom: 12px;">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                </svg>
                <p>Kliknite na ľubovoľný súbor <strong>.info</strong> v ľavom paneli<br>pre zobrazenie jeho charakteristiky.</p>
            </div>
        </div>
    </div>

    <div class="status-bar">
        <span id="itemCount">28 položiek • Neurodivergentný dáždnik</span>
        <span>&#9730; Spektrum neurodivergencie</span>
    </div>
</div>
<!-- Pripojenie externého JS súboru s dátami -->
<script src="data/data.js"></script>

<script>
    const svgIcons = {
        chevron: `<svg class="chevron" viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>`,
        folder: (color) => `<svg class="icon" viewBox="0 0 24 24" fill="${color}"><path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/></svg>`,
        file: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="#828997" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`
    };

    function renderTree() {
        const container = document.getElementById('treeContainer');
        let totalFiles = 0;

        let html = `
            <ul class="tree-root">
                <li>
                    <div class="folder-header" style="color: #ffffff; font-weight: bold;">
                        ${svgIcons.folder('var(--folder-root)')}
                        <span>Neurodivergentný_dáždnik/</span>
                    </div>
                    <ul class="folder-children">
        `;

        neuroData.forEach((category, catIndex) => {
            const folderId = `folder-${catIndex}`;
            html += `
                <li>
                    <div class="folder-header" onclick="toggleFolder('${folderId}', this)" style="color: ${category.color}; font-weight: 600;">
                        ${svgIcons.chevron}
                        ${svgIcons.folder(category.color)}
                        <span>${category.folderName}</span>
                    </div>
                    <ul class="folder-children" id="${folderId}">
            `;

            category.files.forEach((file) => {
                totalFiles++;
                html += `
                    <li class="file-item" onclick="selectFile('${file.id}', '${category.folderName}', this)">
                        ${svgIcons.file}
                        <span>${file.fileName}</span>
                    </li>
                `;
            });

            html += `</ul></li>`;
        });

        html += `</ul></li></ul>`;
        container.innerHTML = html;
        document.getElementById('itemCount').textContent = `${totalFiles} položiek • Neurodivergentný dáždnik`;
    }

    function toggleFolder(id, headerElement) {
        const list = document.getElementById(id);
        const chevron = headerElement.querySelector('.chevron');
        list.classList.toggle('collapsed');
        chevron.classList.toggle('collapsed-chevron');
    }

    function selectFile(fileId, folderName, element) {
        // Zvýraznenie aktívneho súboru
        document.querySelectorAll('.file-item').forEach(el => el.classList.remove('active'));
        element.classList.add('active');

        // Vyhľadanie dát v data.js
        let selectedFile = null;
        for (const cat of neuroData) {
            const found = cat.files.find(f => f.id === fileId);
            if (found) {
                selectedFile = found;
                break;
            }
        }

        if (!selectedFile) return;

        // Aktualizácia hornej cesty
        document.getElementById('currentPath').innerHTML = `
            ${svgIcons.folder('var(--folder-root)')}
            <span>Neurodivergentný_dáždnik / ${folderName} <strong>${selectedFile.fileName}</strong></span>
        `;

        // Vykreslenie charakteristiky
        const traitsHtml = selectedFile.traits.map(t => `<li>${t}</li>`).join('');
        document.getElementById('previewContainer').innerHTML = `
            <div class="info-card">
                <h2>${selectedFile.title}</h2>
                <span class="info-badge">${folderName.replace('/', '')}</span>
                
                <div class="info-section">
                    <h3>Charakteristika</h3>
                    <p>${selectedFile.description}</p>
                </div>

                <div class="info-section">
                    <h3>Typické prejavy a znaky</h3>
                    <ul class="info-list">
                        ${traitsHtml}
                    </ul>
                </div>
            </div>
        `;
    }

    // Spustenie vykreslenia po načítaní stránky
    renderTree();
</script>
</body>
</html>
