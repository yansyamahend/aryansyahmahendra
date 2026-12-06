function element(tagName, properties, children) {
  return { type: 'element', tagName, properties, children };
}

export function rehypeWriteupLayout() {
  return (tree, file) => {
    if (!file.path?.replaceAll('\\', '/').includes('/src/content/writeups/')) return;

    // Astro assigns heading IDs after this plugin, preserving the Markdown anchors.
    for (const node of tree.children) {
      if (node.type === 'element' && node.tagName === 'h1') {
        node.tagName = 'h2';
        node.properties.className = ['writeup-document-title'];
      }
    }

    // Keep the original index and its notes available alongside the generated outline.
    const contentsIndex = tree.children.findIndex((node) => (
      node.type === 'element' && node.tagName === 'h2' &&
      node.children.length === 1 && node.children[0].type === 'text' &&
      node.children[0].value.toLowerCase() === 'daftar isi'
    ));
    if (contentsIndex >= 0) {
      const listOffset = tree.children.slice(contentsIndex + 1).findIndex((node) => node.type !== 'text');
      const listIndex = contentsIndex + 1 + listOffset;
      const list = tree.children[listIndex];
      if (listOffset >= 0 && list.type === 'element' && ['ol', 'ul'].includes(list.tagName)) {
        const heading = tree.children[contentsIndex];
        tree.children.splice(contentsIndex, listIndex - contentsIndex + 1, element(
          'details', { className: ['writeup-source-index'] }, [element('summary', {}, [heading]), list],
        ));
      }
    }

    wrapTables(tree);
  };
}

function wrapTables(parent) {
  for (const [index, node] of parent.children.entries()) {
    if (node.type !== 'element') continue;
    if (node.tagName === 'table') {
      parent.children[index] = element('div', {
        className: ['writeup-table'],
        tabIndex: 0,
        role: 'region',
        ariaLabel: 'Table',
      }, [node]);
    } else {
      wrapTables(node);
    }
  }
}
