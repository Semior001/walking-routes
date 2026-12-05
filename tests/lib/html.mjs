import { parse } from 'parse5';

// elements parses html and returns its elements named tag in document order
export function elements(html, tag) {
  const found = [];
  const walk = (node) => {
    if (node.tagName === tag) found.push(node);
    for (const child of node.content?.childNodes ?? node.childNodes ?? []) walk(child);
  };
  walk(parse(html));
  return found;
}

// attrs returns the attributes of a parse5 element as an object
export const attrs = (el) => Object.fromEntries(el.attrs.map((a) => [a.name, a.value]));
