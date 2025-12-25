const loadData = require('./custom/loadData');
const sortStrings = require('./custom/sortString');
const fsMod = require('./fs/sync');

(async () => {
    const users = await loadData('https://jsonplaceholder.typicode.com/users');

    const names = users.data.map(u => u.name);
    const emails = users.data.map(u => u.email);

    const sortedNames = sortStrings(names);

    fsMod.createDir('users');
    fsMod.writeFile('users/names.txt', sortedNames.join('\n'));
    fsMod.writeFile('users/emails.txt', emails.join('\n'));

    console.log("Готово");
})();
