const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, 'dist/book.js'), 'utf8');
const data = vm.runInNewContext(source + '\n({book, breakdowns, verbLexicon})');
const {book, breakdowns, verbLexicon} = data;
assert.equal(book.length, 9);
assert.equal(book.flatMap(c => c.lessons).length, 27);
const ids = book.flatMap(c => [c.id, ...c.lessons.map(l => l.id)]);
assert.equal(new Set(ids).size, ids.length);
const cast = new Set(['Rahul','Kirti','Bharath','Mamatha','Mihir','Anjali','Meera','Prashanth','Riya','Manas','Aria']);
for (const c of book) {
  assert.ok(fs.existsSync(path.join(__dirname, `dist/assets/scene-${c.scene}.svg`)));
  for (const [speaker, sentence, translation] of c.dialogue) {
    assert.ok(cast.has(speaker));
    assert.ok(sentence && translation);
    assert.ok(!/[\u0c80-\u0cff]/.test(sentence));
  }
  for (const l of c.lessons) {
    assert.ok(l.explain && l.note && l.pattern);
    assert.ok(l.examples.length >= 3 && l.drills.length >= 2);
    assert.ok(breakdowns[l.id]?.length);
    const normalize = text => text.replace(/[.,?]/g, '');
    assert.equal(normalize(breakdowns[l.id].map(p => p[0]).join(' ')), normalize(l.examples[0][0]));
  }
}
const regular = verbLexicon.slice(0, 11);
const labels = JSON.stringify(regular[0][2].map(f => f[1]));
for (const [meaning, head, forms] of regular) {
  assert.equal(JSON.stringify(forms.map(f => f[1])), labels, head);
  assert.ok(forms.every(([form, label]) => form && label));
  assert.equal(new Set(forms.map(f => f[0])).size, forms.length, head);
}
const doForms = regular[0][2];
assert.ok(doForms.some(f => f[0] === 'maadthiini'));
assert.ok(doForms.some(f => f[0] === 'maadidhe'));
assert.ok(doForms.some(f => f[0] === 'maadidhraa'));
assert.ok(doForms.some(f => f[0] === 'maadakke aagalla'));
assert.ok(!/njaan|aanuh|cheyyunnu|Kevin|Siddharth/.test(source));
console.log(`${book.length} chapters, 27 lessons, ${verbLexicon.length} headwords, ${verbLexicon.reduce((n,v)=>n+v[2].length,0)} forms verified`);
