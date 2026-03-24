const { pipeline } = require('stream');
const { UpperCaseStream, HighlightStream, StatsStream } = require('./streams');

const myColors = {
    "NODE": "\x1b[36m", // циан
    "STREAM": "\x1b[35m", // фіолетовий
    "ERROR": "\x1b[31m", // червоний
    "HELLO": "\x1b[32m" // зелений
};

const upperCase = new UpperCaseStream();
const highlighter = new HighlightStream(myColors);
const stats = new StatsStream();

console.log("Введіть текст:");

pipeline(
    process.stdin,
    upperCase,
    highlighter,
    stats,
    process.stdout,
    (err) => {
        if (err)
        {
            console.error('Pipeline failed.', err);
        }
    }
);