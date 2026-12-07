import { parse } from 'parse5';

// elements returns the elements named tag in document order in html, a string to parse or a parse5 node
export function elements(html, tag) {
  const found = [];
  const walk = (node) => {
    if (node.tagName === tag) found.push(node);
    for (const child of node.content?.childNodes ?? node.childNodes ?? []) walk(child);
  };
  walk(typeof html === 'string' ? parse(html) : html);
  return found;
}

// attrs returns the attributes of a parse5 element as an object
export const attrs = (el) => Object.fromEntries(el.attrs.map((a) => [a.name, a.value]));

// text returns the text content of a parse5 node with whitespace collapsed
export const text = (node) => {
  const raw = (n) => (n.nodeName === '#text' ? n.value : (n.childNodes ?? []).map(raw).join(''));
  return raw(node).replace(/\s+/g, ' ').trim();
};

// byClass returns the elements named tag whose class list has name
export const byClass = (html, tag, name) => elements(html, tag).filter((el) => (attrs(el).class ?? '').split(' ').includes(name));
