import { PORTFOLIO_DATA } from '../data/portfolio';

function escapePdfText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

function wrapLine(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }

  if (current) {
    lines.push(current);
  }

  return lines;
}

interface PdfTextLine {
  text: string;
  font: 'F1' | 'F2';
  size: number;
  x: number;
  y: number;
  rgb?: string;
}

interface PdfRule {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  width: number;
  rgb: string;
}

interface PdfLinkAnnot {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  url: string;
}

function estimateTextWidth(text: string, fontSize: number, isBold = false): number {
  return text.length * fontSize * (isBold ? 0.54 : 0.5);
}

/**
 * Generates an ATS-friendly, single-page A4 PDF (595.28 x 841.89 pt)
 * using real selectable Helvetica text, simple headings, no tables/icons/graphics,
 * and clickable URI annotations for GitHub, LinkedIn, projects, and live portfolio.
 */
export function buildResumePdfBlob(): Blob {
  const { personal, education, skillGroups, projects, certifications } = PORTFOLIO_DATA;

  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const left = 44;
  const right = pageWidth - 44;
  let y = pageHeight - 44;

  const textLines: PdfTextLine[] = [];
  const rules: PdfRule[] = [];
  const links: PdfLinkAnnot[] = [];

  const addText = (
    text: string,
    font: 'F1' | 'F2',
    size: number,
    x: number,
    yPos: number,
    rgb = '0.06 0.09 0.16'
  ) => {
    textLines.push({ text, font, size, x, y: yPos, rgb });
  };

  const addClickableUrl = (label: string, url: string, fontSize: number, x: number, yPos: number) => {
    addText(label, 'F1', fontSize, x, yPos, '0.15 0.39 0.92');
    const width = estimateTextWidth(label, fontSize);
    links.push({
      x1: x,
      y1: yPos - 2,
      x2: x + width,
      y2: yPos + fontSize,
      url,
    });
    return width;
  };

  const addSectionHeading = (title: string) => {
    y -= 4;
    addText(title, 'F2', 10, left, y, '0.06 0.09 0.16');
    rules.push({
      x1: left,
      y1: y - 3.5,
      x2: right,
      y2: y - 3.5,
      width: 0.6,
      rgb: '0.75 0.79 0.85',
    });
    y -= 15;
  };

  // 1. NAME AND CONTACT LINE
  addText(personal.name, 'F2', 18, left, y, '0.06 0.09 0.16');
  y -= 16;

  addText(
    `${personal.location}  |  Email: ${personal.emailPlaceholder}`,
    'F1',
    9,
    left,
    y,
    '0.22 0.27 0.35'
  );
  y -= 12.5;

  let cursorX = left;
  const ghLabel = 'GitHub: ';
  addText(ghLabel, 'F1', 8.8, cursorX, y, '0.22 0.27 0.35');
  cursorX += estimateTextWidth(ghLabel, 8.8);
  cursorX += addClickableUrl(personal.githubProfileUrl, personal.githubProfileUrl, 8.8, cursorX, y);

  const liLabel = '  |  LinkedIn: ';
  addText(liLabel, 'F1', 8.8, cursorX, y, '0.22 0.27 0.35');
  cursorX += estimateTextWidth(liLabel, 8.8);
  addClickableUrl(personal.linkedinProfileUrl, personal.linkedinProfileUrl, 8.8, cursorX, y);

  rules.push({
    x1: left,
    y1: y - 7,
    x2: right,
    y2: y - 7,
    width: 0.9,
    rgb: '0.15 0.39 0.92',
  });
  y -= 18;

  // 2. CAREER OBJECTIVE
  addSectionHeading('CAREER OBJECTIVE');
  addText(personal.careerGoal, 'F1', 9.2, left, y, '0.18 0.23 0.31');
  y -= 16;

  // 3. PROFESSIONAL PROFILE
  addSectionHeading('PROFESSIONAL PROFILE');
  for (const line of wrapLine(personal.professionalProfile, 98)) {
    addText(line, 'F1', 9.2, left, y, '0.18 0.23 0.31');
    y -= 12;
  }
  y -= 4;

  // 4. EDUCATION
  addSectionHeading('EDUCATION');
  addText(education.degreeResume, 'F2', 9.5, left, y, '0.06 0.09 0.16');
  y -= 12.5;
  addText(`${education.institution}, ${education.city} | ${education.status}`, 'F1', 9.2, left, y, '0.22 0.27 0.35');
  y -= 16;

  // 5. TECHNICAL SKILLS
  addSectionHeading('TECHNICAL SKILLS');
  for (const group of skillGroups) {
    const label = `${group.category}: `;
    addText(label, 'F2', 9.2, left, y, '0.06 0.09 0.16');
    const labelWidth = estimateTextWidth(label, 9.2, true);
    addText(group.items.join(', '), 'F1', 9.2, left + labelWidth + 2, y, '0.18 0.23 0.31');
    y -= 12.5;
  }
  y -= 4;

  // 6. PROJECTS
  addSectionHeading('PROJECTS');
  for (const project of projects) {
    addText(project.title, 'F2', 9.5, left, y, '0.06 0.09 0.16');
    const titleWidth = estimateTextWidth(project.title, 9.5, true);
    const sep = ' - ';
    addText(sep, 'F1', 9, left + titleWidth, y, '0.35 0.41 0.50');
    const urlX = left + titleWidth + estimateTextWidth(sep, 9);
    addClickableUrl(project.githubUrl, project.githubUrl, 8.8, urlX, y);
    y -= 12;

    for (const line of wrapLine(project.description, 98)) {
      addText(line, 'F1', 9, left, y, '0.22 0.27 0.35');
      y -= 11.5;
    }
    y -= 4;
  }

  // 7. CERTIFICATIONS (Names only)
  addSectionHeading('CERTIFICATIONS');
  if (certifications.length > 0) {
    for (const cert of certifications) {
      addText(`${cert.issuer} - ${cert.title}`, 'F1', 9.2, left, y, '0.18 0.23 0.31');
      y -= 12.5;
    }
  } else {
    addText('Certificate files pending upload.', 'F1', 9.2, left, y, '0.40 0.45 0.54');
    y -= 12.5;
  }
  y -= 4;

  // 8. PROFESSIONAL LINKS
  addSectionHeading('PROFESSIONAL LINKS');
  const linkRows: Array<{ label: string; url: string }> = [
    { label: 'GitHub: ', url: personal.githubProfileUrl },
    { label: 'LinkedIn: ', url: personal.linkedinProfileUrl },
    { label: 'Portfolio: ', url: personal.livePortfolioUrl },
  ];

  for (const row of linkRows) {
    addText(row.label, 'F2', 9, left, y, '0.06 0.09 0.16');
    const lw = estimateTextWidth(row.label, 9, true);
    addClickableUrl(row.url, row.url, 9, left + lw + 2, y);
    y -= 12.5;
  }

  // Build PDF content stream
  const streamParts: string[] = [];
  for (const r of rules) {
    streamParts.push(`${r.rgb} RG ${r.width} w ${r.x1.toFixed(2)} ${r.y1.toFixed(2)} m ${r.x2.toFixed(2)} ${r.y2.toFixed(2)} l S`);
  }
  for (const t of textLines) {
    streamParts.push(
      `${t.rgb ?? '0.06 0.09 0.16'} rg BT /${t.font} ${t.size} Tf 1 0 0 1 ${t.x.toFixed(2)} ${t.y.toFixed(2)} Tm (${escapePdfText(t.text)}) Tj ET`
    );
  }
  const contentStream = streamParts.join('\n');

  const annotRefs: string[] = [];
  const annotObjects: string[] = [];
  let nextObjId = 7;

  for (const link of links) {
    const id = nextObjId++;
    annotRefs.push(`${id} 0 R`);
    annotObjects.push(
      `${id} 0 obj\n<< /Type /Annot /Subtype /Link /Rect [${link.x1.toFixed(1)} ${link.y1.toFixed(1)} ${link.x2.toFixed(1)} ${link.y2.toFixed(1)}] /Border [0 0 0] /A << /S /URI /URI (${escapePdfText(link.url)}) >> >>\nendobj\n`
    );
  }

  const annotsEntry = annotRefs.length > 0 ? `/Annots [${annotRefs.join(' ')}]` : '';

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> ${annotsEntry} /Contents 6 0 R >>\nendobj\n`,
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
    ...annotObjects,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}
