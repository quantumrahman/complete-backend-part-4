import 'dotenv/config';
import app from './src/app.js';
import chalk from 'chalk';
import connectDB from './src/db/db.config.js';

const port = process.env.PORT || 5513;

connectDB();

app.listen(port, () => {
    console.log(chalk.red(`server running on http://localhost:${port}`));
});
