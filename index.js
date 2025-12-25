require('dotenv').config();

console.log("Имя:", process.env.NAME);
console.log("Фамилия:", process.env.SURNAME);
console.log("Группа:", process.env.GROUP);
console.log("Номер:", process.env.NUMBER);
console.log("Режим:", process.env.MODE);

const osModule = require('./os');
osModule.protectedInfo();

