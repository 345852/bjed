import { readFileSync, writeFileSync } from 'node:fs';

const fileStr = readFileSync('App.tsx', 'utf8');

// There's literally a weird unicode char: \ufffd or something similar there.
// Let's find it.

const badPartRegex = /\{\!activeElementData \? \(\n.*?\n.*\n\s*\{\!activeElementData \? \(/;

const newStr = fileStr.replace(badPartRegex, '{!activeElementData ? (');

writeFileSync('App.tsx', newStr);