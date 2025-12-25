const https = require('https');

module.exports = url => new Promise((resolve) => {
    let result = { data: [], isLoading: true, error: null };

    https.get(url, res => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
            result.data = JSON.parse(body);
            result.isLoading = false;
            resolve(result);
        });
    }).on('error', err => {
        result.error = err;
        result.isLoading = false;
        resolve(result);
    });
});
