const fs = require("fs");

const text = process.argv[2];
const filename = process.argv[3];

if (!text || !filename) {
    console.log("Usage: node write.js \"text here\" filename.txt");
    process.exit(1);
}

fs.writeFile(filename, text, (err) => {
    if (err) {
        console.error("Error writing file:", err.message);
        return;
    }
    console.log("File written successfully!");
});