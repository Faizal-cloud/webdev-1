const http = require("http");
const server = http.createServer((req, res) => {

    if (req.url == "/") {
        res.end("Welcome message");
    } 
    else if (req.url == "/about") {
        res.end("About page");
    } 
    else if (req.url == "/contact") {
        res.end("Contact page");
    } 
    else {
      res.end("404 Error - Invalid Route");
    }

});

server.listen(8000, () => {
    console.log("Server is running at port 8000");
});