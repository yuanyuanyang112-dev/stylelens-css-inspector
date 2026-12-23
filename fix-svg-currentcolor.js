/**
 * Standalone DevTools helper: extract inline <svg> elements from any page
 * with valid xmlns/viewBox attributes and computed currentColor resolved
 * so exported SVGs open cleanly in Figma, Illustrator, and VS Code.
 *
 * MIT License — https://chromewebstore.google.com/detail/jckkhfoklpimpcobbpojjlkldaflcmcf
 */
function extractCleanSvgs(options = {}) {
  const { download = false, fallbackColor = '#111827' } = options;
  const seen = new Set();
  const results = [];

  document.querySelectorAll('svg').forEach((svgEl, idx) => {
    const clone = svgEl.cloneNode(true);
    if (!clone.getAttribute('xmlns')) {
      clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    }

    const rect = svgEl.getBoundingClientRect();
    const w = Math.round(rect.width) || parseInt(svgEl.getAttribute('width'), 10) || 24;
    const h = Math.round(rect.height) || parseInt(svgEl.getAttribute('height'), 10) || 24;
    if (!clone.getAttribute('viewBox')) {
      clone.setAttribute('viewBox', `0 0 ${w} ${h}`);
    }
    if (!clone.getAttribute('width')) clone.setAttribute('width', String(w));
    if (!clone.getAttribute('height')) clone.setAttribute('height', String(h));

    const computedColor = window.getComputedStyle(svgEl).color || fallbackColor;
    const markup = new XMLSerializer()
      .serializeToString(clone)
      .replace(/currentColor/gi, computedColor);

    if (seen.has(markup)) return;
    seen.add(markup);

    const hint = (svgEl.getAttribute('aria-label') || svgEl.id || `icon-${idx + 1}`)
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 32) || `icon-${idx + 1}`;

    results.push({ name: `${hint}.svg`, width: w, height: h, markup });
  });

  if (download) {
    results.forEach((item, i) => {
      setTimeout(() => {
        const blob = new Blob([item.markup], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = item.name;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }, i * 180);
    });
  }

  console.log(`Found ${results.length} unique inline SVGs.`);
  return results;
}
