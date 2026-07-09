const db = require('../config/database');

const VALID_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MAX_NAME_LEN = 100;
const MAX_EMAIL_LEN = 254;
const MAX_MSG_LEN = 5000;

function stripHtml(value) {
    return String(value).replace(/<[^>]*>/g, '');
}

async function submitContact(req, res, next) {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ message: 'Name, email, and message are required.' });
        }

        if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') {
            return res.status(400).json({ message: 'All fields must be text.' });
        }

        const sanitizedName = stripHtml(name).trim().slice(0, MAX_NAME_LEN);
        const sanitizedEmail = stripHtml(email).trim().slice(0, MAX_EMAIL_LEN);
        const sanitizedMessage = stripHtml(message).trim().slice(0, MAX_MSG_LEN);

        if (!sanitizedName || !sanitizedEmail || !sanitizedMessage) {
            return res.status(400).json({ message: 'All contact fields must contain text.' });
        }

        if (!VALID_EMAIL_RE.test(sanitizedEmail)) {
            return res.status(400).json({ message: 'Invalid email format.' });
        }

        await db.query(
            `INSERT INTO contacts (name, email, message)
             VALUES (?, ?, ?)`,
            [sanitizedName, sanitizedEmail, sanitizedMessage]
        );

        res.status(201).json({ message: 'Your message was saved successfully.' });
    } catch (error) {
        next(error);
    }
}

async function getContacts(req, res, next) {
    try {
        const [rows] = await db.query(
            `SELECT
                id,
                name,
                email,
                message,
                created_at AS createdAt
             FROM contacts
             ORDER BY created_at DESC, id DESC`
        );

        res.json({ data: rows });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    submitContact,
    getContacts,
};