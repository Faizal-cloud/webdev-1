const fs = require('fs');
const log = require('./modules/logger');

// READ FILE
const newdata = fs.readFileSync("./1.txt", "utf-8");
console.log(newdata);

// CREATE / WRITE FILE
fs.writeFile("./1.txt", "hello world", (err) => {
    if (err) {
        console.log("something went wrong");
    } else {
        console.log("file write successfully");
    }
});

// UPDATE FILE
fs.appendFile("./1.txt", "\n yo whatsapp", (err) => {
    if (err) {
        console.log("something went wrong");
    } else {
        console.log("file data updated successfully");
    }
});

// DELETE FILE
fs.unlink("./1.txt", (err) => {
    if (err) {
        console.log("something went wrong");
    } else {
        console.log("file deleted successfully");
    }

});