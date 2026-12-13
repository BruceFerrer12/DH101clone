(function () {
  'use strict';

  function parseMarkdown(md) {
    if (!md) return '<p>No content found.</p>';

    md = md.replace(/\r\n?/g, '\n');

    let html = md
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/```([\s\S]*?)```/g, (match, code) => `<pre><code>${code.trim()}</code></pre>`)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (match, alt, src) => {
        const safeAlt = alt.replace(/"/g, '&quot;');
        const safeSrc = src.replace(/"/g, '&quot;');
        return `<img src="${safeSrc}" alt="${safeAlt}">`;
      })
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      .replace(/^&gt; (.*$)/gim, '<blockquote>$1</blockquote>')
      .replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, label, href) => {
        const opensInNewTab = /^(?:https?:)?\/\//i.test(href) || /^(?:mailto|tel):/i.test(href);
        const target = opensInNewTab ? ' target="_blank" rel="noopener"' : '';
        return `<a href="${href}"${target} style="color:var(--neon-cyan);">${label}</a>`;
      })
      .replace(/^\s*-\s+(.*$)/gim, '<li>$1</li>')
      .split('\n\n')
      .map(paragraph => {
        const p = paragraph.trim();
        if (!p) return '';
        let remainder = p;
        const headings = [];
        let headingMatch = /^<h[1-6]\b[^>]*>[\s\S]*?<\/h[1-6]>\s*/.exec(remainder);
        while (headingMatch) {
          headings.push(headingMatch[0].trim());
          remainder = remainder.slice(headingMatch[0].length);
          headingMatch = /^<h[1-6]\b[^>]*>[\s\S]*?<\/h[1-6]>\s*/.exec(remainder);
        }
        if (headings.length > 0) {
          const content = remainder.trim();
          const body = content ? `<p>${content.replace(/\n/g, '<br>')}</p>` : '';
          return `${headings.join('\n')}${body}`;
        }
        if (p.startsWith('<pre') || p.startsWith('<blockquote') || p.startsWith('<li>')) {
          return p;
        }
        return `<p>${p.replace(/\n/g, '<br>')}</p>`;
      })
      .join('\n');

    return html.replace(/(<li>[\s\S]*?<\/li>)/g, '<ul>$1</ul>');
  }

  window.parseArchiveMarkdown = parseMarkdown;
})();
