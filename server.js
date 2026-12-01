//http server

const http = require('http');
const fs = require('fs');

let about= fs.readFileSync('about.html', 'utf8');
let newCss= fs.readFileSync('new.css', 'utf8');

const server = http.createServer() ;

    server.on('request', (req, res) => {
        // res.writeHead(200, { 'Content-Type': 'text/plain' });
    if(req.url === '/') {
      res.end('Hello, this is the home page!');
    } 
    else if(req.url === '/about') {
      res.end(about);
    }
    else if(req.url === '/data') {
      const data = [
        { id: 1, name: 'John', age: 30 },
        { id: 2, name: 'Jane', age: 25 },
        { id: 3, name: 'Bob', age: 35 }
      ];
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(data));
    }
    else if(req.url === '/new.css') {
    res.end(newCss);
    }
   
});



server.listen(3000, () => {
    console.log('Server is running on port 3000');
});

// there are some issues in https server like we need to use if else if for each route and we need to set the content type for each route. So we can use express js to handle these issues.
// also one other issue with static files like images, css, js files.In https server static files are not served automatically. We need to use express js to serve static files.
