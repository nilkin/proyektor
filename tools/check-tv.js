// TV səhifəsinin (index.html) köhnə TV brauzerlərində işləyəcəyini yoxla:
// LG webOS 1-6 (Chrome 26-79), Samsung Tizen köhnə modellər.
//   npm install   (yalnız ilk dəfə)
//   npm run check
// Problem tapılsa, xəta kodu ilə çıxır.
var fs = require('fs'), path = require('path'), acorn = require('acorn');

var FILE = path.join(__dirname, '..', 'index.html');
var html = fs.readFileSync(FILE, 'utf8');
var problems = 0;
function lineOf(idx) { return html.slice(0, idx).split('\n').length; }
function bad(idx, msg, text) { problems++; console.log('  ✗ sətir ' + lineOf(idx) + ': ' + msg + (text ? '\n      ' + text.trim().slice(0, 140) : '')); }

// 1) Hər <script> bloku ES5 olmalıdır (let/const, ox funksiyası, class, `...` köhnə TV-də sintaksis xətasıdır)
console.log('JavaScript (ES5):');
var re = /<script>([\s\S]*?)<\/script>/g, m, ourScript = null, ourStart = 0;
while ((m = re.exec(html))) {
  var start = m.index + '<script>'.length;
  try { acorn.parse(m[1], { ecmaVersion: 5, sourceType: 'script' }); }
  catch (e) { bad(start + (e.pos || 0), 'ES5 deyil: ' + e.message, m[1].slice(Math.max(0, e.pos - 60), e.pos + 60)); }
  ourScript = m[1]; ourStart = start; // sonuncu blok tətbiqin öz kodudur
}

// 2) CSS: köhnə Chrome-da olmayan xüsusiyyətlər
console.log('CSS:');
var a = html.indexOf('<style>'), b = html.indexOf('</style>');
var css = html.slice(a, b);
var cssRules = [
  [/(^|[\s;{])inset\s*:/g, '`inset` Chrome 87+: top/right/bottom/left yaz'],
  [/(^|[\s;{])(row-|column-)?gap\s*:/g, 'flex `gap` Chrome 84+: qonşu elementlərə margin ver (`x > * + *`)'],
  [/var\(--/g, 'CSS dəyişənləri Chrome 49+'],
  [/aspect-ratio\s*:/g, '`aspect-ratio` Chrome 88+'],
  [/:is\(|:where\(|:has\(/g, '`:is/:where/:has` yeni seçicilərdir'],
  [/\$\d/g, 'əvəzləmədən qalmış `$1`: xüsusiyyət adı pozulur və qayda atılır (məs. -webkit-transform-origin)'],
  [/(^|[\s;{])display:\s*flex;/g, null] // aşağıda ayrıca yoxlanır
];
cssRules.forEach(function (r) {
  if (!r[1]) return;
  var mm; r[0].lastIndex = 0;
  while ((mm = r[0].exec(css))) bad(a + mm.index, r[1], css.slice(mm.index, css.indexOf('\n', mm.index)));
});
// display:flex-dən əvvəl -webkit-flex olmalıdır (Chrome < 29)
var fx = /display:\s*flex;/g, f;
while ((f = fx.exec(css))) {
  if (!/display:\s*-webkit-flex;\s*$/.test(css.slice(Math.max(0, f.index - 40), f.index)))
    bad(a + f.index, '`display: flex`-dən əvvəl `display: -webkit-flex;` yaz (Chrome < 29)', css.slice(f.index, css.indexOf('\n', f.index)));
}
['flex', 'flex-direction', 'flex-shrink', 'flex-grow', 'align-items', 'justify-content', 'transform', 'transform-origin'].forEach(function (p) {
  var rx = new RegExp('(^|[\\s;{])' + p + ':', 'g'), q;
  while ((q = rx.exec(css))) {
    var before = css.slice(Math.max(0, q.index - 80), q.index + 1);
    if (before.indexOf('-webkit-' + p + ':') < 0) bad(a + q.index, '`' + p + '` üçün `-webkit-' + p + '` prefiksi yoxdur', css.slice(q.index, css.indexOf('\n', q.index)));
  }
});

// 3) Tətbiqin öz kodunda köhnə brauzerdə olmayan API-lər
console.log('Brauzer API-ləri:');
var apis = [
  [/\bfetch\s*\(/g, '`fetch` Chrome 42+: XMLHttpRequest istifadə et'],
  [/\bPromise\b/g, '`Promise` Chrome 32+'],
  [/\.classList\b/g, '`classList` köhnə webOS-da natamamdır: className istifadə et'],
  [/\.timeout\s*=/g, '`xhr.timeout` Chrome 29+: setTimeout + abort istifadə et'],
  [/\.style\.display\s*=\s*'flex'/g, "`style.display = 'flex'` Chrome < 29-da rədd olunur: showFlex(el) istifadə et"],
  [/\.(startsWith|endsWith|includes|padStart|padEnd|repeat)\(/g, 'ES2015+ sətir/massiv metodu'],
  [/\bObject\.(assign|entries|values)\(/g, 'ES2015+ Object metodu'],
  [/\.closest\(|\.matches\(/g, '`closest/matches` Chrome 41+'],
  [/\bnew URL\(/g, '`new URL` Chrome 32+: absUrl() istifadə et']
];
apis.forEach(function (r) {
  var mm; r[0].lastIndex = 0;
  while ((mm = r[0].exec(ourScript))) {
    var ctx = ourScript.slice(Math.max(0, mm.index - 200), mm.index);
    // icazəli istisnalar: ehtiyat variantlı köməkçi funksiyaların öz içi
    if (/function showFlex\(el\) \{[^}]*$/.test(ctx) && /'flex'/.test(r[1])) continue;
    if (/function absUrl\(rel, base\) \{[\s\S]*$/.test(ctx) && /new URL/.test(r[1]) && ctx.indexOf('\n  }') < 0) continue;
    if (/navigator\.clipboard/.test(ctx.slice(-80))) continue;
    bad(ourStart + mm.index, r[1], ourScript.slice(mm.index - 40, mm.index + 60));
  }
});

console.log(problems ? '\n' + problems + ' problem tapıldı.' : '\nHər şey qaydasındadır: köhnə TV brauzerləri üçün uyğundur.');
process.exit(problems ? 1 : 0);
