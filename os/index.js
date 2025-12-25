const os = require('os');

function showOSInfo() {
    console.log("Платформа:", os.platform());
    console.log("Свободная память:", (os.freemem()/1024/1024/1024).toFixed(2), "GB");
    console.log("Домашняя папка:", os.homedir());
    console.log("Имя хоста:", os.hostname());
    console.log("Сеть:", os.networkInterfaces());
}

function checkMemory() {
    return os.freemem() > 4 * 1024 ** 3;
}

function protectedInfo() {
    if (process.env.MODE === 'admin') {
        showOSInfo();
    } else {
        console.log("Недостаточно прав");
    }
}

module.exports = { showOSInfo, checkMemory, protectedInfo };
