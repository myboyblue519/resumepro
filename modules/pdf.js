// modules/pdf.js - Global version for Live Server
let pdfLibLoaded = false;

async function generatePDF() {
  // Pro check handled in main.js
  const { jsPDF } = await import('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js');
  const html2canvas = await import('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js');

  const preview = document.getElementById('resumeOutput');
  if (!preview.innerHTML.trim()) {
    alert('Generate resume preview first!');
    return;
  }

  const canvas = await html2canvas.default(preview, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    backgroundColor: '#ffffff'
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();
  const imgWidth = pdfWidth - 20;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;
  let heightLeft = imgHeight;
  let position = 0;

  pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
  heightLeft -= pdfHeight;

  while (heightLeft >= 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;
  }

  pdf.save(`${window.currentResume?.basics?.name || 'Resume'}_Professional_${new Date().toISOString().slice(0,10)}.pdf`);
  if (typeof updateStatus === 'function') updateStatus('PDF exported!');
}
