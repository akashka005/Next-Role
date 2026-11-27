import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { InterviewBattlecard } from '../types/analysis';

export async function exportBattlecardToPdf(
  elementId: string,
  battlecard: InterviewBattlecard,
  roleTitle: string,
  companyName: string
): Promise<void> {
  const filename = `nextrole-battlecard-${roleTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.pdf`;
  const targetElement = document.getElementById(elementId);

  if (targetElement) {
    try {
      const canvas = await html2canvas(targetElement, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#151D2B',
        windowWidth: 1200,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pdfWidth - 16; // 8mm margins
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 8;
      pdf.addImage(imgData, 'PNG', 8, position, imgWidth, imgHeight);
      heightLeft -= (pdfHeight - 16);
      while (heightLeft > 0) {
        position = heightLeft - imgHeight + 8;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 8, position, imgWidth, imgHeight);
        heightLeft -= (pdfHeight - 16);
      }

      pdf.save(filename);
      return;
    } catch (err) {
      console.warn('html2canvas capture failed, falling back to direct vector jsPDF renderer', err);
    }
  }
  generateVectorBattlecardPdf(battlecard, roleTitle, companyName, filename);
}

export function generateVectorBattlecardPdf(
  battlecard: InterviewBattlecard,
  roleTitle: string,
  companyName: string,
  filename: string
) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;
  doc.setFillColor(11, 15, 23);
  doc.rect(0, 0, pageWidth, doc.internal.pageSize.getHeight(), 'F');
  doc.setFillColor(21, 29, 43);
  doc.setDrawColor(39, 50, 70);
  doc.roundedRect(margin, y, contentWidth, 26, 2, 2, 'FD');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(130, 153, 255);
  doc.text('NEXTROLE AI CAREER INTELLIGENCE PLATFORM — INTERVIEW DAY BATTLECARD', margin + 4, y + 6);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(241, 245, 249);
  doc.text(roleTitle, margin + 4, y + 14);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(161, 173, 189);
  doc.text(`Target: ${companyName} | Generated: ${new Date().toISOString().split('T')[0]}`, margin + 4, y + 21);

  doc.setTextColor(69, 184, 137);
  doc.text('VERIFIED DOSSIER', pageWidth - margin - 35, y + 21);

  y += 32;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(130, 153, 255);
  doc.text('1. CORE TECHNICAL COMPETENCIES TO HIGHLIGHT', margin, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(241, 245, 249);
  const skillsText = battlecard.top_skills.join('  •  ');
  const splitSkills = doc.splitTextToSize(skillsText, contentWidth);
  doc.text(splitSkills, margin, y);
  y += splitSkills.length * 5 + 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(130, 153, 255);
  doc.text('2. ANCHOR PRODUCTION PROJECTS', margin, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(241, 245, 249);
  battlecard.projects_to_highlight.forEach((proj, idx) => {
    doc.text(`[0${idx + 1}] ${proj}`, margin, y);
    y += 4.5;
  });
  y += 3;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(130, 153, 255);
  doc.text('3. PREDICTED HIGH-PROBABILITY QUESTIONS', margin, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(241, 245, 249);
  battlecard.likely_questions.slice(0, 4).forEach((q, idx) => {
    const qLines = doc.splitTextToSize(`Q${idx + 1}: ${q}`, contentWidth);
    doc.text(qLines, margin, y);
    y += qLines.length * 4.5 + 1;
  });
  y += 3;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(130, 153, 255);
  doc.text('4. STAR EVIDENCE MATRIX', margin, y);
  y += 5;

  battlecard.key_stories.forEach((st, idx) => {
    if (y > 250) {
      doc.addPage();
      doc.setFillColor(11, 15, 23);
      doc.rect(0, 0, pageWidth, doc.internal.pageSize.getHeight(), 'F');
      y = margin;
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(120, 185, 199);
    doc.text(`Story ${idx + 1}: ${st.title}`, margin, y);
    y += 4.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(161, 173, 189);

    const probLines = doc.splitTextToSize(`Problem: ${st.problem}`, contentWidth);
    doc.text(probLines, margin + 2, y);
    y += probLines.length * 3.8;

    const actLines = doc.splitTextToSize(`Action:  ${st.action}`, contentWidth);
    doc.text(actLines, margin + 2, y);
    y += actLines.length * 3.8;

    doc.setTextColor(69, 184, 137);
    const resLines = doc.splitTextToSize(`Result:  ${st.result}`, contentWidth);
    doc.text(resLines, margin + 2, y);
    y += resLines.length * 3.8 + 3;
  });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(116, 129, 151);
  doc.text(
    'NextRole Platform — Confidential Interview Strategy Reference Sheet',
    margin,
    doc.internal.pageSize.getHeight() - 8
  );

  doc.save(filename);
}