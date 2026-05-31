import 'dotenv/config';
import chalk from 'chalk';
import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URI);
        console.log(chalk.blue('mongodb connection successfull.'));
    } catch (error) {
        console.log(chalk.red('mongodb connection error.', error.message));
    }
};

export default connectDB;
