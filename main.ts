import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const file = readdirSync('/input')[0];
writeFileSync('/output/' + file.slice(0, -2) + 'out', readFileSync('/input/' + file, 'utf8').split('\n').slice(1).join('\n').replace(/(.)\1*/g, (line, value) => line.length + value));