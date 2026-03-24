const { Transform } = require('stream');

class UpperCaseStream extends Transform
{
    _transform(chunk, encoding, callback)
    {
        const result = chunk.toString().toUpperCase();
        this.push(result);
        callback();
    }
}

class StatsStream extends Transform
{
    _transform(chunk, encoding, callback)
    {
        const rawText = chunk.toString();
        const textForStats = rawText.replace(/[\n\r]/g, '').trim();

        if (textForStats)
        {
            const charCount = textForStats.length;
            const wordCount = textForStats.split(/\s+/).filter(word => word.length > 0).length;

            process.stdout.write(`\n--- Статистика ---\n`);
            process.stdout.write(`Текст: ${textForStats}\n`);
            process.stdout.write(`Символів: ${charCount}, Слів: ${wordCount}\n`);
            process.stdout.write(`------------------\n`);
        }

        this.push(rawText);
        callback();
    }
}

class HighlightStream extends Transform
{
    constructor(keywordsMap)
    {
        super();
        this.keywordsMap = keywordsMap;
        this.reset = "\x1b[0m";
    }

    _transform(chunk, encoding, callback)
    {
        let text = chunk.toString();

        text = text.replace(/(\d+)/g, `\x1b[36m$1${this.reset}`);

        for (const [word, color] of Object.entries(this.keywordsMap))
        {
            const regex = new RegExp(`\\b${word}\\b`, 'gi');
            text = text.replace(regex, `${color}${word}${this.reset}`);
        }

        this.push(text);
        callback();
    }
}

module.exports = {
    UpperCaseStream,
    HighlightStream,
    StatsStream
};