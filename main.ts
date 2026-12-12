import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
for (const file of readdirSync('/input')) writeFileSync('/output/' + file.slice(0, -2) + 'out', readFileSync('/input/' + file, 'utf8').split('\n').slice(1).map(n => n.replace(/(.)\1*/g, b => b.length + b[0])).join('\n'))
