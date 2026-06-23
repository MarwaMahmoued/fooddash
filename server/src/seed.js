import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const password = 'admin123';
const hash = await bcrypt.hash(password, 10);

const usersPath = path.join(__dirname, 'data', 'users.json');
const users = JSON.parse(fs.readFileSync(usersPath, 'utf-8'));

users[0].password = hash;
fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

console.log('Admin user seeded: admin@foodapp.com / admin123');
