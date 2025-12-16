const path = require('path');
const fs = require('fs');
const EventEmitter = require('events');
const os = require('os');
const myEmitter = new EventEmitter();

// 1. Write a function that logs the current file path and directory.
function logCurrentDetails() {
    console.log({ File: __filename, Dir: __dirname });
}
logCurrentDetails();

// 2. Write a function that takes a file path and returns its file name.
function getFileName(filePath) {
    return path.basename(filePath);
}
console.log(getFileName('/user/files/report.pdf'));

// 3. Write a function that builds a path from an object
function buildPath(pathObj) {
    return path.format(pathObj);
}
console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));

// 4. Write a function that returns the file extension from a given file path.
function getExtension(filePath) {
    return path.extname(filePath);
}
console.log(getExtension('/docs/readme.md'));

// 5. Write a function that parses a given path and returns its name and ext.
function parsePathDetails(filePath) {
    const parsed = path.parse(filePath);
    return { Name: parsed.name, Ext: parsed.ext };
}
console.log(parsePathDetails('/home/app/main.js'));

// 6. Write a function that checks whether a given path is absolute.
function isPathAbsolute(filePath) {
    return path.isAbsolute(filePath);
}
console.log(isPathAbsolute('/home/user/file.txt'));

// 7. Write a function that joins multiple segments
function joinSegments(...segments) {
    return path.join(...segments);
}
console.log(joinSegments("src", "components", "App.js"));

// 8. Write a function that resolves a relative path to an absolute one.
function resolveToAbsolute(relativePath) {
    return path.resolve(relativePath);
}
console.log(resolveToAbsolute('./index.js'));

// 9. Write a function that joins two paths.
function joinTwoPaths(path1, path2) {
    return path.join(path1, path2);
}
console.log(joinTwoPaths('/folder1', 'folder2/file.txt'));

// 10. Write a function that deletes a file asynchronously.
function deleteFileAsync(filePath) {
    // Creating a dummy file first to ensure deletion works without error for this example
    fs.writeFileSync(filePath, 'dummy content'); 
    
    fs.unlink(filePath, (err) => {
        if (err) console.error(err);
        else console.log(`The ${path.basename(filePath)} is deleted.`);
    });
}
deleteFileAsync('./file_to_delete.txt');

// 11. Write a function that creates a folder synchronously.
function createFolderSync(folderName) {
    if (!fs.existsSync(folderName)) {
        fs.mkdirSync(folderName);
        console.log("Success");
    } else {
        console.log("Folder already exists");
    }
}
createFolderSync('new_folder');

// 12. Create an event emitter that listens for a "start" event and logs a welcome message.
myEmitter.on('start', () => {
    console.log('Welcome event triggered!');
});
myEmitter.emit('start');

// 13. Emit a custom "login" event with a username parameter.
myEmitter.on('login', (username) => {
    console.log(`User logged in: ${username}`);
});
myEmitter.emit('login', 'Ahmed');

// 14. Read a file synchronously and log its contents.
function readFileAndLog(filePath) {
    // Creating file first for demonstration purposes
    fs.writeFileSync(filePath, 'This is a note.');
    
    const content = fs.readFileSync(filePath, 'utf8');
    console.log(`the file content => "${content}"`);
}
readFileAndLog('./notes.txt');

// 15. Write asynchronously to a file.
function writeFileAsync(filePath, content) {
    fs.writeFile(filePath, content, (err) => {
        if (err) console.error(err);
        else console.log("Async save");
    });
}
writeFileAsync('./async.txt', 'Async save content');

// 16. Check if a directory exists.
function checkExistence(filePath) {
    const exists = fs.existsSync(filePath);
    console.log(exists);
    return exists;
}
checkExistence('./notes.txt');

// 17. Write a function that returns the OS platform and CPU architecture.
function getSystemInfo() {
    return { Platform: os.platform(), Arch: os.arch() };
}
console.log(getSystemInfo());