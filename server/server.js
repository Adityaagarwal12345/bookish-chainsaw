const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;
const DATA_FILE = path.join(__dirname, 'leads_data.json');

app.use(cors());
app.use(bodyParser.json());

// Helper to read data
const readData = () => {
    try {
        if (!fs.existsSync(DATA_FILE)) {
            return [];
        }
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data) || [];
    } catch (err) {
        console.error("Error reading data file:", err);
        return [];
    }
};

// Helper to write data
const writeData = (data) => {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    } catch (err) {
        console.error("Error writing data file:", err);
    }
};

// GET /api/leads - Fetch users and merge with local notes
app.get('/api/leads', async (req, res) => {
    try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        const externalLeads = response.data;
        
        const localData = readData(); // Array of { id, notes: [], ... }

        // Merge: attach notes to leads if they exist
        const mergedLeads = externalLeads.map(lead => {
            const localLead = localData.find(d => d.id === lead.id);
            return {
                ...lead,
                notes: localLead ? localLead.notes : []
            };
        });

        res.json(mergedLeads);
    } catch (error) {
        console.error("Error fetching leads:", error.message);
        res.status(500).json({ error: "Failed to fetch leads" });
    }
});

// POST /api/leads/:id/note - Add a note
app.post('/api/leads/:id/note', (req, res) => {
    const leadId = parseInt(req.params.id);
    const { note, summary } = req.body;

    if (!note) {
        return res.status(400).json({ error: "Note content is required" });
    }

    const localData = readData();
    let leadEntry = localData.find(d => d.id === leadId);

    if (!leadEntry) {
        leadEntry = { id: leadId, notes: [] };
        localData.push(leadEntry);
    }

    const newNote = {
        id: Date.now(),
        content: note,
        summary: summary || "",
        createdAt: new Date().toISOString()
    };

    leadEntry.notes.push(newNote);
    writeData(localData);

    res.json(newNote);
});

// POST /api/generate-summary - Mock AI Summary
app.post('/api/generate-summary', async (req, res) => {
    const { text } = req.body;
    
    // Simulate AI delay
    await new Promise(r => setTimeout(r, 1000));

    // Mock AI Logic: Summarize by taking first few words or random generic text
    // "Summary must be max 20 words"
    const words = text.split(" ");
    let summary = "";
    
    if (words.length > 20) {
        summary = "Summary: " + words.slice(0, 15).join(" ") + "...";
    } else {
        summary = "Key point: " + text; 
    }

    res.json({ summary });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
