// <!DOCTYPE html>
// <html lang="de">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Hilfeseite & Dokumenten-Mediathek</title>
//     <style>
//         /* Basis-Setup & CSS-Variablen für einfaches Theme-Management */
//         :root {
//             --bg-color: #f8fafc;
//             --card-bg: #ffffff;
//             --text-main: #1e293b;
//             --text-muted: #64748b;
//             --border-color: #e2e8f0;
//             --primary-color: #2563eb;
//             --primary-hover: #1d4ed8;
//             --chip-de-bg: #fee2e2;
//             --chip-de-text: #991b1b;
//             --chip-en-bg: #dbeafe;
//             --chip-en-text: #1e40af;
//         }

// 		       /* DARK MODE (Automatische Aktivierung über Systemeinstellung) */
//         @media (prefers-color-scheme: dark) {
//             :root {
//                 --bg-color: #0f172a;
//                 --card-bg: #1e293b;
//                 --text-main: #f1f5f9;
//                 --text-muted: #94a3b8;
//                 --border-color: #334155;
//                 --primary-color: #38bdf8;
//                 --primary-hover: #7dd3fc;
//                 --chip-de-bg: #451a03;
//                 --chip-de-text: #fcd34d;
//                 --chip-en-bg: #1e3a8a;
//                 --chip-en-text: #93c5fd;
//             }
//         }

//         body {
//             font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
//             background-color: var(--bg-color);
//             color: var(--text-main);
//             line-height: 1.5;
//             padding: 2rem 1rem;
//             margin: 0;
//         }

//         .container {
//             margin: 0 auto;
//             max-width: 800px;
//         }

//         header {
//             margin-bottom: 2.5rem;
//             text-align: center;
//         }

//         h1 {
//             font-size: 2.25rem;
//             color: #0f172a;
//             margin-bottom: 0.5rem;
//         }

//         .subtitle {
//             color: var(--text-muted);
//             font-size: 1.1rem;
//             margin-top: 0;
//         }

//         /* Suchleiste (Vorbereitung für Filterung) */
//         .search-container {
//             margin-bottom: 2rem;
//         }

//         .search-input {
//             width: 100%;
//             padding: 0.75rem 1rem;
//             font-size: 1rem;
//             border: 1px solid var(--border-color);
//             border-radius: 8px;
//             box-sizing: border-box;
//             box-shadow: 0 1px 2px rgba(0,0,0,0.05);
//             outline: none;
//             transition: border-color 0.2s;
//         }

//         .search-input:focus {
//             border-color: var(--primary-color);
//             box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
//         }

//         /* Themen-Kategorien (Karten) */
//         .category-card {
//             background: var(--card-bg);
//             border: 1px solid var(--border-color);
//             border-radius: 12px;
//             padding: 1.5rem;
//             margin-bottom: 2rem;
//             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
//         }

//         .category-title {
//             font-size: 1.3rem;
//             color: var(--text-main);
//             margin-top: 0;
//             margin-bottom: 1.25rem;
//             padding-bottom: 0.75rem;
//             border-bottom: 2px solid var(--border-color);
//             display: flex;
//             align-items: center;
//             gap: 0.5rem;
//         }

//         /* Listen & Dokumenten-Zeilen */
//         .document-list {
//             list-style: none;
//             padding: 0;
//             margin: 0;
//         }

//         .document-item {
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//             padding: 1rem 0;
//             border-bottom: 1px solid var(--border-color);
//             transition: background-color 0.2s;
//         }

//         .document-item:last-child {
//             border-bottom: none;
//         }

//         /* Download-Links */
//         .doc-link {
//             display: flex;
//             align-items: center;
//             text-decoration: none;
//             color: var(--primary-color);
//             font-weight: 500;
//             gap: 0.75rem;
//         }

//         .doc-link:hover {
//             color: var(--primary-hover);
//         }

//         .doc-link:hover .doc-name {
//             text-decoration: underline;
//         }

//         .doc-icon {
//             font-size: 1.3rem;
//             flex-shrink: 0;
//         }

//         /* Sprach-Chips */
//         .chip-group {
//             display: flex;
//             gap: 0.5rem;
//             flex-shrink: 0;
//         }

//         .chip {
//             font-size: 0.7rem;
//             font-weight: 700;
//             padding: 0.25rem 0.75rem;
//             border-radius: 50px;
//             text-transform: uppercase;
//             letter-spacing: 0.05em;
//         }

//         .chip.de {
//             background-color: var(--chip-de-bg);
//             color: var(--chip-de-text);
//         }

//         .chip.en {
//             background-color: var(--chip-en-bg);
//             color: var(--chip-en-text);
//         }

//         /* Responsive Optimierung für Smartphones */
//         @media (max-width: 540px) {
//             .document-item {
//                 flex-direction: column;
//                 align-items: flex-start;
//                 gap: 0.75rem;
//             }
//             .chip-group {
//                 align-self: flex-end;
//             }
//         }
//     </style>
// </head>
// <body>

//     <main class="container">
//         <header>
//             <h1>Hilfe & Dokumentation</h1>
//             <p class="subtitle">Finden Sie Handbücher, Anleitungen und Vorlagen zum Download</p>
//         </header>

//         <!-- Suchfeld (statisch vorbereitet) -->
//         <div class="search-container">
//             <input type="text" class="search-input" placeholder="Dokumente nach Stichwort filtern...">
//         </div>

//         <!-- Thema 1 -->
//         <section class="category-card">
//             <h2 class="category-title">
//                 <span></span> Erste Schritte & Einrichtung
//             </h2>
//             <ul class="document-list">
//                 <li class="document-item">
//                     <a href="downloads/benutzerhandbuch_de.pdf" class="doc-link" target="_blank" rel="noopener">
//                         <span class="doc-icon">📄</span>
//                         <span class="doc-name">Benutzerhandbuch System-SetupBenutzerhandbuch System-SetupBenutzerhandbuch System-Setup</span>
//                     </a>
//                     <div class="chip-group">
//                         <span class="chip de">Deutsch</span>
//                     </div>
//                 </li>
//                 <li class="document-item">
//                     <a href="downloads/quickstart_guide.pdf" class="doc-link" target="_blank" rel="noopener">
//                         <span class="doc-icon">📄</span>
//                         <span class="doc-name">Quickstart Guide / Installation</span>
//                     </a>
//                     <div class="chip-group">
//                         <span class="chip de">Deutsch</span>
//                         <span class="chip en">English</span>
//                     </div>
//                 </li>
//             </ul>
//         </section>

//         <!-- Thema 2 -->
//         <section class="category-card">
//             <h2 class="category-title">
//                 <span>📁</span> Verträge & Rechtliches
//             </h2>
//             <ul class="document-list">
//                 <li class="document-item">
//                     <a href="downloads/privacy_policy_en.pdf" class="doc-link" target="_blank" rel="noopener">
//                         <span class="doc-icon">📄</span>
//                         <span class="doc-name">Privacy Policy & GDPR Compliance</span>
//                     </a>
//                     <div class="chip-group">
//                         <span class="chip en">English</span>
//                     </div>
//                 </li>
//                 <li class="document-item">
//                     <a href="downloads/allgemeine_geschaeftsbedingungen.pdf" class="doc-link" target="_blank" rel="noopener">
//                         <span class="doc-icon">📄</span>
//                         <span class="doc-name">Allgemeine Geschäftsbedingungen (AGB)</span>
//                     </a>
//                     <div class="chip-group">
//                         <span class="chip de">Deutsch</span>
//                     </div>
//                 </li>
//             </ul>
//         </section>

//         <!-- Thema 3 -->
//         <section class="category-card">
//             <h2 class="category-title">
//                 <span>📁</span> API & Entwickler-Schnittstellen
//             </h2>
//             <ul class="document-list">
//                 <li class="document-item">
//                     <a href="downloads/api_documentation.pdf" class="doc-link" target="_blank" rel="noopener">
//                         <span class="doc-icon">📄</span>
//                         <span class="doc-name">REST-API Integration Reference</span>
//                     </a>
//                     <div class="chip-group">
//                         <span class="chip en">English</span>
//                     </div>
//                 </li>
//             </ul>
//         </section>
//     </main>

// </body>
// </html>
