# Notes on Node.js I/O and File Operations

// What is I/O in Node.js?
I/O stands for Input/Output. It refers to reading or writing data such as files, network requests, or databases.

// How Node.js Handles I/O (Non-blocking)

Node.js uses asynchronous, event-driven, non-blocking I/O.
Node does not wait for operations like file reading to finish before continuing.

Example:
A
C
B
Because fs.readFile runs asynchronously.

## Using the fs Module
### fs.readFile (async)
Reads a file without blocking the program.

### fs.readFileSync (sync)
Reads a file but blocks execution until finished.

### fs.writeFile (async)
Writes or overwrites a file asynchronously.

### fs.writeFileSync (sync)
Writes to a file and blocks until complete.

## process.argv
This is an array containing command-line arguments.
Arguments start from index 2.

Example:
node app.js -w "text" file.txt

## How Node.js Interacts with the Terminal
- Run scripts with: node filename.js
- Pass arguments using: process.argv
- Output printed with console.log()