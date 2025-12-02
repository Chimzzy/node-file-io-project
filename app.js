const fs = require("fs");
const path = require("path");

const args = process.argv.slice(2);

let mode = "read";
let content = "";
let filename = "";

if (args[0] === "-w" || args[0] === "--write") {
    mode = "write";
    content = args[1];
    filename = args[2];
} else if (args[0] === "-r" || args[0] === "--read") {
    mode = "read";
    filename = args[1];
} else {
    filename = args[0];
}

if (!filename) {
    console.error("Error: No filename provided.");
    process.exit(1);
}

const filePath = path.resolve(filename);

if (mode === "read") {
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            console.error("Read Error:", err.message);
            return;
        }
        console.log("---- FILE CONTENT ----");
        console.log(data);
    });
}

if (mode === "write") {
    if (!content) {
        console.error("Error: No content provided to write.");
        process.exit(1);
    }

    fs.writeFile(filePath, content, (err) => {
        if (err) {
            console.error("Write Error:", err.message);
            return;
        }
        console.log("File written successfully.");
    });
}