window.videoVesselSideCopy = {
  categories: [
    {title: 'GAMING', lines: ['Game highlights shaped by rhythm,', 'sound and momentum.']},
    {title: 'VFX', lines: ['Compositing and motion that turn', 'an idea into a striking visual.']},
    {title: 'LIFESTYLE', lines: ['Everyday moments, thoughtfully filmed', 'and edited into visual stories.']}
  ],
  author: ['Shay Wei', 'Video editing', 'Motion design'],
  paragraph: ['Video quality always comes first. I work efficiently to deliver',
    'finished edits well ahead of the client’s deadline, leaving',
    'plenty of time for feedback and thoughtful refinements.'],
  philosophyTitle: 'MY PHILOSOPHY',
  philosophy: ['Good design and editing should make', 'a third round of revisions unnecessary.']
};

window.paintVideoPerformancePrint = function (ctx) {
  const copy = window.videoVesselSideCopy;
  ctx.save();
  ctx.fillStyle = '#121514';
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.clearRect(60, 30, 318, 115);
  ctx.font = '28px Arial, sans-serif';
  ['Personal video views', 'Bilibili / Douyin', 'Verified snapshots'].forEach((line, i) => ctx.fillText(line, 70, 62 + i * 34, 300));
  ctx.clearRect(62, 202, 1495, 358);
  ctx.font = '170px Arial, sans-serif';
  ctx.fillText('VIDEO VIEWS', 72, 366, 1472);
  ctx.fillText('BY PLATFORM', 72, 542, 1472);
  ctx.clearRect(491, 639, 385, 134);
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#121514';
  ctx.beginPath(); ctx.ellipse(683.5, 705.5, 180, 54, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.font = '48px Arial, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('VIEW DATA ↗', 683.5, 707, 316);

  // Preserve the original print UV layout; replace only ink within its text blocks.
  const lines = (copy, x, y, size, leading, width, align = 'left') => {
    ctx.font = `${size}px Arial, sans-serif`;
    ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
    copy.forEach((line, i) => ctx.fillText(line, x, y + i * leading, width));
  };
  ctx.clearRect(60, 835, 1460, 265);
  lines(['MY VIDEO VIEWS', 'Bilibili: 3.29M lifetime views.', 'Douyin: 2.49M views · Sep 24–Oct 23, 2026.', 'Both figures checked Oct 24, 2026.', 'See the data panel for each platform’s reporting period.'], 72, 879, 34, 45, 1428);

  ctx.clearRect(1455, 25, 535, 125);
  lines(['VIDEO CATEGORIES', 'Gaming / VFX / Lifestyle'], 1466, 66, 31, 40, 510);

  const category = (title, box, description) => {
    const [x, y, width, height] = box;
    ctx.clearRect(x, y, width, height);
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.font = '310px Impact, "Arial Narrow", sans-serif';
    const m = ctx.measureText(title);
    ctx.save();
    ctx.translate(x + width / 2, y + 10);
    ctx.scale((width - 20) / m.width, 238 / (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent));
    ctx.fillText(title, 0, m.actualBoundingBoxAscent);
    ctx.restore();
    lines(description, x + width / 2, y + 288, 30, 34, width - 18, 'center');
  };
  const boxes = [[1780, 200, 755, 344], [1805, 550, 710, 333], [1650, 888, 980, 346]];
  copy.categories.forEach(({title, lines}, index) => category(title, boxes[index], lines));

  ctx.clearRect(2750, 210, 1240, 145);
  lines(copy.paragraph, 2766, 249, 31, 39, 1205);

  ctx.clearRect(3060, 660, 610, 165);
  lines([copy.philosophyTitle], 3365, 709, 43, 44, 570, 'center');
  lines(copy.philosophy, 3365, 767, 26, 33, 594, 'center');

  ctx.clearRect(3660, 25, 330, 125);
  lines(copy.author, 3672, 61, 28, 34, 310);
  ctx.clearRect(2570, 34, 184, 104);
  ctx.clearRect(3068, 1972, 208, 118);
  // Replace only the lower-right introduction ink in the existing 4000 x 3220 UV map.
  const checker = ctx.getImageData(3608, 2245, 258, 100);
  ctx.clearRect(1540, 1680, 2400, 1130);
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.font = '30px "Courier New", monospace';
  ctx.fillText('[01 — MY APPROACH]', 2730, 1740);

  ctx.textAlign = 'left';
  ctx.font = '116px Arial, sans-serif';
  const approachRows = [
    ['EVERY PROJECT STARTS WITH UNDERSTANDING', 2310],
    ['WHAT NEEDS TO BE SAID. I EXPLORE', 2310],
    ['DIFFERENT STYLES TO FIND', 1590],
    ['THE RIGHT WAY TO SAY IT—THROUGH', 1955],
    ['POSTERS, MOTION, AND VIDEO. THE FORMAT', 2310],
    ['MAY CHANGE, BUT MY STANDARD STAYS THE SAME:', 2310],
    ['CLEAR IDEAS, THOUGHTFUL DETAILS, AND', 2310],
    ['QUALITY THAT NEVER GETS LOST IN THE RUSH.', 2310]
  ];
  approachRows.forEach(([text, width], row) => {
    const words = text.split(' '), natural = ctx.measureText(text).width;
    const fit = Math.min(1, width / natural);
    const glyphWidth = words.reduce((sum, word) => sum + ctx.measureText(word).width, 0);
    const gap = (width / fit - glyphWidth) / (words.length - 1);
    ctx.save(); ctx.translate(1570, 1950 + row * 118); ctx.scale(fit, 1);
    let x = 0;
    for (const word of words) { ctx.fillText(word, x, 0); x += ctx.measureText(word).width + gap; }
    if (row === 7) {
      const wordWidth = ctx.measureText('QUALITY').width;
      ctx.lineWidth = 3; ctx.strokeStyle = '#121514';
      ctx.beginPath(); ctx.ellipse(wordWidth / 2, -42, wordWidth / 2 + 27, 59, -.025, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  });

  ctx.font = '29px "Courier New", monospace'; ctx.textAlign = 'center';
  ['POSTER DESIGN', 'MOTION GRAPHICS', 'VIDEO EDITING'].forEach((text, i) => ctx.fillText(text, 3535, 2127 + i * 32));
  ctx.putImageData(checker, 3608, 2227);

  // Remove the remaining source-company caption below the personal introduction.
  ctx.clearRect(2235, 2830, 985, 100);
  ctx.restore();
};
