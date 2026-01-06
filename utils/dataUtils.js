import { promises as fs } from 'fs';
import path from 'path';

const DATA_FILE = path.resolve('data.json');

export async function readData() {
    try {
        const data = await fs.readFile(DATA_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.warn(`Data file not found or readable. Error: ${error.message}`);
        return { users: [] };
    }
}

export async function writeData(data) {
    try {
        await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
    } catch (error) {
        console.error(`Failed to write data to file: ${error.message}`);
        throw new Error('Failed to save data to file.');
    }
}