const http = require('http');
const fs = require('fs');
const split2 = require('split2');
const through2 = require('through2');

const CSV_FILE = 'data.csv';

const server = http.createServer((req, res) => {
    if (req.method === 'GET') {
        let headers = null;
        const results = [];

        fs.createReadStream(CSV_FILE)
            .pipe(split2())
            .pipe(through2.obj(function (chunk, enc, callback) {
                const line = chunk.toString();
                if (!line) return callback();

                const values = line.split(',');

                if (!headers) {
                    headers = values;
                } else {
                    const obj = {};
                    headers.forEach((header, index) => {
                        obj[header.trim()] = values[index]?.trim();
                    });
                    results.push(obj);
                }
                callback();
            }))
            .on('finish', () => {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(results, null, 2));
            })
            .on('error', (err) => {
                res.writeHead(500);
                res.end(`Error reading file: ${err.message}`);
            });
    }
});

server.listen(3001, () => {
    console.log('CSV Server is running on http://localhost:3001');
});