const fs = require('fs').promises;
const path = require('path');

async function writeFile(file, data) {
    await fs.writeFile(file, data, 'utf8');
}

async function readFile(file) {
    return await fs.readFile(file, 'utf8');
}

async function replaceFile(file, data) {
    await fs.writeFile(file, data, 'utf8');
}

async function clearFile(file) {
    await fs.writeFile(file, '', 'utf8');
}

async function cleanNoise(file) {
    let text = await fs.readFile(file, 'utf8');
    text = text.replace(/[0-9]/g, '').toLowerCase();
    await fs.writeFile(file, text, 'utf8');
}

async function copyFile(src, dest) {
    await fs.copyFile(src, dest);
}

async function createDir(dir) {
    await fs.mkdir(dir, { recursive: true });
}

async function deleteDir(dir) {
    await fs.rm(dir, { recursive: true, force: true });
}

module.exports = {writeFile,readFile,replaceFile,clearFile,cleanNoise,copyFile,createDir,deleteDir};
