import { writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const origin = 'https://network-topology.plaingrid-it.workers.dev/';
const paths = ['', 'styles.css', 'app.js', 'data/topology.js'];
async function download(path) {
  const res = await fetch(origin + path, {redirect:'error',signal:AbortSignal.timeout(20000),cache:'no-store'});
  if (!res.ok) throw Error(path + ' HTTP ' + res.status);
  const body = await res.text();
  if (!body.trim() || body.length > 500000) throw Error('Invalid asset: ' + path);
  return body.replaceAll('\r\n','\n');
}
const local = process.env.LAB_FIXTURE;
const load = () => Promise.all(paths.map(path => local
  ? readFile(local + '/' + (path || 'index.html'),'utf8') : download(path)));
let [html,css,app,data] = await load();
if (!local && JSON.stringify(await load()) !== JSON.stringify([html,css,app,data]))
  throw Error('Inconsistent snapshots during lab deployment');

function replaceOnce(str, before, after) {
  if (str.split(before).length !== 2) throw Error('Review changed lab structure: ' + before);
  return str.replace(before, () => after);
}
// Preserve accessible group semantics and the visible order of the SVG text.
html = html.replace(/\sautofocus(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?(?=[\s/>])/gi,'');
html = html.replace(/(<svg\b[^>]*?\bid="topology-svg"[^>]*?)role="img"/i,'$1role="group"');
app = app.replace('${node.label}, ${node.model},','${node.model} ${node.label},')
  .replace('iconGroup, modelText, labelText);','iconGroup, modelText, document.createTextNode(" "), labelText);');
app = replaceOnce(app,'import { ZONES, NODES, LINKS } from "./data/topology.js";',data);
if (/<\/script/i.test(app) || /<\/style/i.test(css)) throw Error('Unexpected closing tag');
// Avoid mixed light/dark button colors while the embedded scheme initializes.
css += '\n.btn { transition: none; }';
html = replaceOnce(html,'<link rel="stylesheet" href="styles.css">','<style>'+css+'</style>');
html = replaceOnce(html,'<script type="module" src="app.js"></script>','<script type="module">'+app+'</script>');
html = replaceOnce(html,'<head>',`<head><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'">`);
const output = JSON.stringify({version:1,html});
if (Buffer.byteLength(output)>700000) throw Error('Bundle too large');
await writeFile('lab.json',output);
console.log('Lab SHA256',createHash('sha256').update(output).digest('hex'));
