const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'journal.json');

app.use(cors());
app.use(bodyParser.json());

// Initialize DB file if not exists
async function initDB() {
    try {
        await fs.access(DB_FILE);
    } catch (error) {
        await fs.writeFile(DB_FILE, JSON.stringify([]));
    }
}

// Routes
// 1. Create a new journal entry
app.post('/api/journal', async (req, res) => {
    const { date, content, tags } = req.body;

    if (!date || !content) {
        return res.status(400).json({ error: 'Date and content are required.' });
    }

    try {
        const data = await fs.readFile(DB_FILE, 'utf8');
        const journal = JSON.parse(data);

        const newEntry = {
            id: Date.now().toString(),
            date: date, // Expected format YYYY-MM-DD
            content: content,
            tags: tags || [],
            createdAt: new Date().toISOString()
        };

        journal.push(newEntry);
        await fs.writeFile(DB_FILE, JSON.stringify(journal, null, 2));

        res.status(201).json(newEntry);
    } catch (error) {
        res.status(500).json({ error: 'Failed to save entry.' });
    }
});

// 2. Retrieve all journal entries or entries by date query param
app.get('/api/journal', async (req, res) => {
    const { date } = req.query;

    try {
        const data = await fs.readFile(DB_FILE, 'utf8');
        let journal = JSON.parse(data);

        if (date) {
            journal = journal.filter(entry => entry.date === date);
        }

        res.json(journal);
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve entries.' });
    }
});

// 3. Retrieve entries for a specific date (Path parameter)
app.get('/api/journal/:date', async (req, res) => {
    const { date } = req.params;

    try {
        const data = await fs.readFile(DB_FILE, 'utf8');
        const journal = JSON.parse(data);

        const filtered = journal.filter(entry => entry.date === date);
        res.json(filtered);
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve entries.' });
    }
});

// Start server
initDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Daily Journal API is running on http://localhost:${PORT}`);
    });
});
