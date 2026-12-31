//Create a command line interface that lets the user specify a file path and the nodejs process counts the number of words inside it.
const fs = require('fs');
const path = require('path');

const { Command } = require('commander');
const program = new Command();

program
    .name('counter')
    .description("CLI tool to do file based operations")
    .version('1.0.0');

program
    .command('count')
    .description('Count the number of words in a file')
    .argument('<file>', 'file to count the number of words')
    .action((file) => {
        fs.readFile(file, 'utf-8', (err, data) => {
            if (err) {
                console.error(err);
                return;
            } else {
                const words = data.trim().split(/\s+/).filter((word) => word.length > 0);

                console.log(`Number of words in ${file}: ${words.length}`);
            }
        });
    });

program.parse(process.argv);