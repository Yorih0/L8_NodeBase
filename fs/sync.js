const fs = require('fs');
const path = require('path');

function writeFile(file, data) {
    fs.writeFileSync(file, data);
}

function readFile(file) {
    return fs.readFileSync(file, 'utf8');
}

function replaceFile(file, data) {
    fs.writeFileSync(file, data);
}

function clearFile(file) {
    fs.writeFileSync(file, '');
}

function cleanNoise(file) {
    let text = fs.readFileSync(file, 'utf8');
    text = text.replace(/[0-9]/g, '').toLowerCase();
    fs.writeFileSync(file, text);
}

function copyFile(src, dest) {
    fs.copyFileSync(src, dest);
}

function createDir(dir) {
    fs.mkdirSync(dir, { recursive: true });
}

function deleteDir(dir) {
    fs.rmSync(dir, { recursive: true, force: true });
}

module.exports = { writeFile, readFile, replaceFile, clearFile, cleanNoise, copyFile, createDir, deleteDir };
