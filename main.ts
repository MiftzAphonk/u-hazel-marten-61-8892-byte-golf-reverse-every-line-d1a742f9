import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const file = readdirSync('/input')[0];
const input = readFileSync('/input/' + file, 'utf8');
writeFileSync('/output/' + file.replace('in', 'out'), input.split('\n').map((line) => [...line].reverse().join('')).join('\n') + (!input.endsWith('\n') && input ? '\n' : ''));
