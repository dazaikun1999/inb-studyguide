import { ALL_CHAPTERS, CHAPTER_MAP } from '../data';
import { ChapterData, ChapterId, StudySection, StudyTable } from '../types/study';

export type ExportScope = 'current' | 'all' | 'cram';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface ExportDataset {
  title: string;
  subtitle: string;
  filename: string;
  chapters: {
    chapter: ChapterData;
    sections: StudySection[];
  }[];
  totalSections: number;
  totalTables: number;
  totalNotes: number;
}

export function buildExportDataset(
  scope: ExportScope,
  selectedChapterId: ChapterId
): ExportDataset {
  if (scope === 'current') {
    const ch = CHAPTER_MAP[selectedChapterId];
    const totalTables = ch.sections.reduce((acc, s) => acc + (s.tables?.length ?? 0), 0);
    const totalNotes = ch.sections.reduce(
      (acc, s) => acc + (s.callouts?.filter((c) => c.kind === 'teachers-note' || c.kind === 'exam-tip').length ?? 0),
      0
    );
    return {
      title: ch.theme.title,
      subtitle: `${ch.theme.lectureRef} · Single Chapter Study Sheet`,
      filename: `globestudy-${ch.id}-${ch.theme.tabLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.html`,
      chapters: [{ chapter: ch, sections: ch.sections }],
      totalSections: ch.sections.length,
      totalTables,
      totalNotes,
    };
  }

  if (scope === 'cram') {
    const filteredChapters = ALL_CHAPTERS.map((ch) => {
      const cramSections = ch.sections
        .map((sec) => {
          const tables = sec.tables ?? [];
          const notes = (sec.callouts ?? []).filter(
            (c) =>
              c.kind === 'teachers-note' ||
              c.kind === 'exam-tip' ||
              c.kind === 'insight'
          );
          if (tables.length === 0 && notes.length === 0) return null;
          return {
            ...sec,
            paragraphs: undefined,
            numberedList: undefined,
            facts: undefined,
            bulletGroups: undefined,
            caseDiscussions: undefined,
            tables,
            callouts: notes,
          };
        })
        .filter((s): s is NonNullable<typeof s> => s !== null);

      return { chapter: ch, sections: cramSections };
    }).filter((entry) => entry.sections.length > 0);

    const totalSections = filteredChapters.reduce((acc, c) => acc + c.sections.length, 0);
    const totalTables = filteredChapters.reduce(
      (acc, c) => acc + c.sections.reduce((sa, s) => sa + (s.tables?.length ?? 0), 0),
      0
    );
    const totalNotes = filteredChapters.reduce(
      (acc, c) => acc + c.sections.reduce((sa, s) => sa + (s.callouts?.length ?? 0), 0),
      0
    );

    return {
      title: 'Exam Tables & Teacher’s Notes — Cram Sheet',
      subtitle: 'All mandatory exam tables, summary matrices, teacher’s notes, and exam tips across Chapters 1–4',
      filename: 'globestudy-exam-cram-sheet.html',
      chapters: filteredChapters,
      totalSections,
      totalTables,
      totalNotes,
    };
  }

  // scope === 'all'
  const totalSections = ALL_CHAPTERS.reduce((acc, ch) => acc + ch.sections.length, 0);
  const totalTables = ALL_CHAPTERS.reduce(
    (acc, ch) => acc + ch.sections.reduce((sa, s) => sa + (s.tables?.length ?? 0), 0),
    0
  );
  const totalNotes = ALL_CHAPTERS.reduce(
    (acc, ch) =>
      acc +
      ch.sections.reduce(
        (sa, s) =>
          sa +
          (s.callouts?.filter((c) => c.kind === 'teachers-note' || c.kind === 'exam-tip').length ??
            0),
        0
      ),
    0
  );

  return {
    title: 'International Business — Complete Study Guide',
    subtitle: 'All 4 Chapters · Zero-Omission Revision Sheet (Market Entry, Trade Policy, Global Institutions & Blocs, IB Strategy)',
    filename: 'globestudy-complete-4-chapters.html',
    chapters: ALL_CHAPTERS.map((ch) => ({ chapter: ch, sections: ch.sections })),
    totalSections,
    totalTables,
    totalNotes,
  };
}

function renderTableHtml(table: StudyTable): string {
  const head = table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('');
  const body = table.rows
    .map(
      (row) =>
        `<tr>${row
          .map((cell, idx) =>
            idx === 0
              ? `<td class="col-first">${escapeHtml(cell)}</td>`
              : `<td>${escapeHtml(cell)}</td>`
          )
          .join('')}</tr>`
    )
    .join('');

  return `
    <div class="table-wrap">
      <div class="table-title">
        ${escapeHtml(table.title)}
        ${table.isMandatoryExam ? '<span class="exam-tag">Exam Priority</span>' : ''}
      </div>
      ${table.subtitle ? `<p class="table-sub">${escapeHtml(table.subtitle)}</p>` : ''}
      <table>
        <thead><tr>${head}</tr></thead>
        <tbody>${body}</tbody>
      </table>
    </div>
  `;
}

function renderSectionHtml(section: StudySection): string {
  const parts: string[] = [];

  parts.push(`<section class="section">`);
  parts.push(`<div class="sec-head">`);
  if (section.kicker) {
    parts.push(`<span class="kicker">${escapeHtml(section.kicker)}</span>`);
  }
  if (section.examPriority) {
    parts.push(`<span class="meta-flag">Exam Priority</span>`);
  }
  if (section.isBangladeshRelated) {
    parts.push(`<span class="meta-flag bd">Bangladesh Case</span>`);
  }
  parts.push(`</div>`);
  parts.push(`<h3>${escapeHtml(section.title)}</h3>`);
  parts.push(`<p class="summary">${escapeHtml(section.summary)}</p>`);

  if (section.paragraphs?.length) {
    parts.push(
      section.paragraphs.map((p) => `<p class="body-p">${escapeHtml(p)}</p>`).join('')
    );
  }

  if (section.numberedList?.length) {
    parts.push(
      `<ol class="num-list">${section.numberedList
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join('')}</ol>`
    );
  }

  if (section.facts?.length) {
    parts.push(
      `<div class="facts-grid">${section.facts
        .map(
          (f) =>
            `<div class="fact-box"><div class="fact-label">${escapeHtml(f.label)}</div><div class="fact-val">${escapeHtml(f.value)}</div></div>`
        )
        .join('')}</div>`
    );
  }

  if (section.bulletGroups?.length) {
    parts.push(
      section.bulletGroups
        .map(
          (g) => `
          <div class="bullet-group">
            <div class="group-title">${escapeHtml(g.label)}</div>
            <ul>${g.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
          </div>
        `
        )
        .join('')
    );
  }

  if (section.tables?.length) {
    parts.push(section.tables.map(renderTableHtml).join(''));
  }

  if (section.caseDiscussions?.length) {
    parts.push(
      section.caseDiscussions
        .map(
          (cd) => `
          <div class="case-box">
            <div class="case-q">${escapeHtml(cd.question)}</div>
            <p><strong>Answer:</strong> ${escapeHtml(cd.answer)}</p>
            ${
              cd.bullets?.length
                ? `<ul>${cd.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
                : ''
            }
            ${
              cd.example
                ? `<p class="case-ex"><strong>Example:</strong> ${escapeHtml(cd.example)}</p>`
                : ''
            }
          </div>
        `
        )
        .join('')
    );
  }

  if (section.callouts?.length) {
    parts.push(
      section.callouts
        .map(
          (co) => `
          <div class="callout callout-${escapeHtml(co.kind)}">
            <div class="callout-title">${escapeHtml(co.title)}</div>
            <p>${escapeHtml(co.content)}</p>
            ${
              co.bullets?.length
                ? `<ul>${co.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
                : ''
            }
          </div>
        `
        )
        .join('')
    );
  }

  parts.push(`</section>`);
  return parts.join('\n');
}

export function generatePrintReadyHtml(dataset: ExportDataset): string {
  const generatedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const bodyContent = dataset.chapters
    .map(
      ({ chapter, sections }) => `
      <div class="chapter">
        <div class="chapter-header">
          <div class="ch-ref">${escapeHtml(chapter.theme.lectureRef)}</div>
          <h2>${escapeHtml(chapter.theme.title)}</h2>
          <p>${escapeHtml(chapter.theme.subtitle)}</p>
        </div>
        ${sections.map(renderSectionHtml).join('\n')}
      </div>
    `
    )
    .join('\n');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(dataset.title)} — GlobeStudy</title>
  <style>
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: #f4f4f2;
      color: #141413;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      font-size: 13px;
      line-height: 1.55;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .toolbar {
      position: sticky;
      top: 0;
      z-index: 20;
      background: #141413;
      color: #ffffff;
      padding: 12px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.12);
    }
    .toolbar-title { font-size: 13px; font-weight: 600; }
    .toolbar-sub { font-size: 11px; color: #c7c4be; }
    .print-btn {
      background: #ffffff;
      color: #141413;
      border: 0;
      border-radius: 999px;
      padding: 8px 18px;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
    .print-btn:hover { background: #eae6df; }
    .sheet {
      max-width: 820px;
      margin: 24px auto;
      background: #ffffff;
      padding: 36px 42px;
      border-radius: 12px;
      box-shadow: 0 4px 24px rgba(0,0,0,0.06);
    }
    .doc-header {
      border-bottom: 2px solid #141413;
      padding-bottom: 14px;
      margin-bottom: 24px;
    }
    .doc-header h1 {
      margin: 0 0 6px;
      font-size: 24px;
      line-height: 1.2;
      letter-spacing: -0.02em;
    }
    .doc-header p { margin: 0; color: #4a4742; font-size: 12.5px; }
    .doc-meta {
      margin-top: 8px;
      font-size: 11px;
      color: #6b6760;
      font-variant-numeric: tabular-nums;
    }
    .chapter { margin-bottom: 28px; }
    .chapter + .chapter {
      border-top: 2px solid #141413;
      padding-top: 20px;
      page-break-before: always;
      break-before: page;
    }
    .chapter-header {
      border-bottom: 1px solid #d4d1cb;
      padding-bottom: 10px;
      margin-bottom: 16px;
    }
    .ch-ref {
      font-size: 11px;
      font-weight: 700;
      color: #5c5852;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .chapter-header h2 {
      margin: 3px 0 4px;
      font-size: 19px;
      line-height: 1.25;
    }
    .chapter-header p { margin: 0; font-size: 12px; color: #5c5852; }
    .section {
      border: 1px solid #e2dfd9;
      border-radius: 8px;
      padding: 12px 14px;
      margin-bottom: 12px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .sec-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      margin-bottom: 4px;
    }
    .kicker { font-size: 10.5px; font-weight: 700; color: #5c5852; }
    .meta-flag {
      font-size: 10px;
      font-weight: 700;
      border: 1px solid #9a968e;
      color: #141413;
      padding: 1px 6px;
      border-radius: 999px;
    }
    .meta-flag.bd { border-color: #258758; color: #165938; }
    h3 { margin: 0 0 4px; font-size: 14.5px; line-height: 1.3; }
    .summary { margin: 0 0 8px; font-size: 12px; color: #4f4b46; }
    .body-p { margin: 0 0 6px; font-size: 12px; }
    .num-list { margin: 6px 0 8px; padding-left: 20px; font-size: 12px; }
    .num-list li { margin-bottom: 3px; }
    .facts-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
      margin: 8px 0;
    }
    .fact-box {
      border: 1px solid #e2dfd9;
      border-radius: 6px;
      padding: 7px 9px;
      background: #fafafa;
    }
    .fact-label { font-size: 10px; font-weight: 700; color: #5c5852; }
    .fact-val { font-size: 11.5px; font-weight: 600; margin-top: 2px; font-variant-numeric: tabular-nums; }
    .bullet-group { margin: 8px 0; }
    .group-title { font-size: 11.5px; font-weight: 700; margin-bottom: 3px; color: #141413; }
    .bullet-group ul, .callout ul, .case-box ul { margin: 0; padding-left: 18px; font-size: 12px; }
    .bullet-group li, .callout li, .case-box li { margin-bottom: 2px; }
    .table-wrap { margin: 10px 0; break-inside: avoid; page-break-inside: avoid; }
    .table-title { font-size: 12px; font-weight: 700; margin-bottom: 2px; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .exam-tag {
      font-size: 9.5px;
      font-weight: 700;
      padding: 1px 6px;
      border: 1px solid #141413;
      border-radius: 999px;
    }
    .table-sub { margin: 0 0 4px; font-size: 11px; color: #5c5852; }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 11px;
      font-variant-numeric: tabular-nums;
      margin-top: 4px;
    }
    th, td {
      border: 1px solid #c9c5be;
      padding: 5px 7px;
      text-align: left;
      vertical-align: top;
    }
    th { background: #f2f1ee; font-weight: 700; }
    td.col-first { font-weight: 700; width: 22%; }
    .case-box {
      border: 1px solid #d6d3cc;
      background: #fafafa;
      border-radius: 6px;
      padding: 9px 11px;
      margin: 8px 0;
      font-size: 12px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .case-q { font-weight: 700; margin-bottom: 4px; }
    .case-box p { margin: 3px 0; }
    .case-ex { font-size: 11.5px; color: #403d38; }
    .callout {
      border: 1px solid #c9c5be;
      background: #f9f9f7;
      border-radius: 6px;
      padding: 8px 10px;
      margin: 8px 0;
      font-size: 11.5px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .callout-title { font-weight: 700; margin-bottom: 2px; }
    .callout p { margin: 0 0 3px; }
    .callout-exam-tip { background: #f0f0ed; border-color: #141413; }
    .callout-teachers-note { background: #fbf8f8; border-color: #b58d90; }
    .callout-bangladesh { background: #f5fbf7; border-color: #6ea58a; }
    .footer {
      margin-top: 24px;
      padding-top: 10px;
      border-top: 1px solid #d4d1cb;
      font-size: 10.5px;
      color: #6b6760;
      display: flex;
      justify-content: space-between;
    }
    @media print {
      @page { margin: 1.1cm; size: A4; }
      html, body { background: #ffffff; font-size: 10.5px; }
      .toolbar { display: none !important; }
      .sheet {
        max-width: 100%;
        margin: 0;
        padding: 0;
        border-radius: 0;
        box-shadow: none;
      }
      .section { padding: 9px 11px; margin-bottom: 9px; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <div>
      <div class="toolbar-title">GlobeStudy Print-Ready Sheet</div>
      <div class="toolbar-sub">Press Ctrl+P / Cmd+P or click the button to Save as PDF</div>
    </div>
    <button type="button" class="print-btn" onclick="window.print()">Print / Save as PDF</button>
  </div>

  <main class="sheet">
    <header class="doc-header">
      <h1>${escapeHtml(dataset.title)}</h1>
      <p>${escapeHtml(dataset.subtitle)}</p>
      <div class="doc-meta">
        Generated ${escapeHtml(generatedDate)} · ${dataset.totalSections} sections · ${dataset.totalTables} tables · ${dataset.totalNotes} exam/teacher notes
      </div>
    </header>

    ${bodyContent}

    <footer class="footer">
      <span>GlobeStudy — International Business Revision Sheet</span>
      <span>Prepared for Print / PDF Export</span>
    </footer>
  </main>
</body>
</html>`;
}

export function downloadPrintReadyHtml(dataset: ExportDataset): void {
  const html = generatePrintReadyHtml(dataset);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = dataset.filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
