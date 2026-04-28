import * as http from "http"; // http module
import * as fs from 'fs'; // file structure module
const index = fs.readFileSync('public/index.html'); // sets index to file path of index.html file for server reading
const hello = fs.readFileSync('public/hello.html')

const address = '127.0.0.1'; // address for server
const port = '5000'; // port for server

const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*'); // controls where source can be accessed from
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS'); // allowed HTTP methods

    switch(req.method) { // used to match HTTP method
        case 'GET':
            res.statusCode = 200;
            console.log('200 GET')
            if(req.url === '/' || req.url === '/public/index.html') {
                res.end(index)
            } else if (req.url === '/hello' || req.url === '/public/hello.html') {
                res.end(hello)
            } else {
                res.statusCode = 404;
                res.end('404 invalid page')
            }
            break;
        case 'POST':
            res.statusCode = 200;
            res.end('200 OK from POST Request');
            break;
        case 'OPTIONS':
            res.statusCode = 200;
            res.end('200 OK from OPTIONS Request');
            break;
    };
});

/* uncomment this to see handcoded request and response in terminal
all it will do is return html of index file

const req = http.request( // start a new request
    {
        hostname: 'localhost', // where to send it to
        port: 5000, // what port to use
        path: '/public/index.html', // path to send request to (make sure path always has / at start or it errors)
        method: 'GET' // HTTP method to use
    },
    res => { // start the response
        let body = '' // declare body for chunk combining
        console.log('Status:', res.statusCode); // sends status so can tell if worked (if not 200 uh oh)

        res.on('data', (chunk) => { // chunks are the pieces of data sent in the stream (not all data is sent at once, sent in chunks along stream)
            body += chunk.toString(); // add each piece to body string from ln 36
        });

        res.on('end', () => { // once the stream has ended (all data is transferred)
            console.log('full body is: \n',body) // send body with all chunks
        }) // body on line above just returns the HTML of index as it is specified path
    }
)
req.end(); // ends the request
*/

server.listen(port, Number(address), () => { // opens the server to listen for localhost:5000
    console.log("Server running");
});