/**
 * Remark plugin that turns ```mermaid fenced code blocks into raw HTML containers
 * before Expressive Code highlights them, so client-side Mermaid can render
 * theme-aware SVG diagrams with zero headless browser overhead in CI.
 */
function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function visitTree(node) {
  if (!node || !Array.isArray(node.children)) return;
  for (let i = 0; i < node.children.length; i += 1) {
    const child = node.children[i];
    if (child && child.type === 'code' && typeof child.lang === 'string' && child.lang.trim().toLowerCase() === 'mermaid') {
      const source = typeof child.value === 'string' ? child.value.trim() : '';
      node.children[i] = {
        type: 'html',
        value: `<div class="mermaid-diagram" data-mermaid-diagram><pre class="mermaid">${escapeHtml(source)}</pre></div>`,
      };
    } else {
      visitTree(child);
    }
  }
}

export default function remarkMermaid() {
  return (tree) => {
    visitTree(tree);
  };
}
