import chalk from 'chalk';
console.log(chalk.blue('Hello world!'));
//chalk works only works with modern js modules, so we need to use import instead of require
console.log(chalk.red.bold('There is an error!'));
console.log(chalk.green('Success!'));