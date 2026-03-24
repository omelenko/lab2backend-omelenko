const http = require('http');

const VALID_TOKEN = "Bearer ekV5Rk4wMlgvYVpCbmp5WUh5bHVPMktwMzktY05QeDRjT3FlWlNiUTJhbVpraHc5d3Y5a3YtU2pM";

const server = http.createServer((req, res) => {
    const authHeader = req.headers['authorization'];

    if (authHeader === VALID_TOKEN) {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Authorized');
    } else {
        res.writeHead(401, { 'Content-Type': 'text/plain' });
        res.end('Unauthorized');
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

//код нижче можна вставити в консоль браузера для перевірки

fetch('http://localhost:3000', {
    headers: {
        'Authorization': 'Bearer ekV5Rk4wMlgvYVpCbmp5WUh5bHVPMktwMzktY05QeDRjT3FlWlNiUTJhbVpraHc5d3Y5a3YtU2pM'
    }
})
.then(res => res.text())
.then(data => console.log('Відповідь сервера:', data))
.catch(err => console.error('Помилка:', err));