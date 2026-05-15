const http = require('http');
const os = require('os');
const path = require('path');
const EventEmitter = require('events');

const emitter = new EventEmitter();

// Event listener   
emitter.on('request_received', () => {
    console.log('Event triggered!');
});

const server = http.createServer((req, res) => {

    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });

    // Trigger event
    emitter.emit('request_received');

    // OS details
    const osInfo = `OS: ${os.platform()}
Memory: ${os.freemem()}
CPU: ${os.arch()}`;

    // Path details
    const filePath = path.join(__dirname, 'demo.txt');

    const pathInfo = `File Path: ${filePath}
File Name: ${path.basename(filePath)}
Extension: ${path.extname(filePath)}`;

    // Final combined output
    res.end(
        ` Home Page 

--- OS MODULE ---
${osInfo}

--- PATH MODULE ---
${pathInfo}

--- EVENTS MODULE ---
Check terminal for "Event triggered!" 
`
    );
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});