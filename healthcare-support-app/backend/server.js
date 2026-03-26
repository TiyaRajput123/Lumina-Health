const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_FILE = path.join(__dirname, 'submissions.json');

app.use(cors());
app.use(express.json());

// Initialize data file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

app.post('/api/submit', (req, res) => {
    const { name, email, phone, concern } = req.body;
    
    if (!name || !email || !concern) {
        return res.status(400).json({ error: 'Name, email, and concern are required.' });
    }

    const newSubmission = {
        id: Date.now(),
        name,
        email,
        phone: phone || 'N/A',
        concern,
        date: new Date().toISOString()
    };

    try {
        const data = JSON.parse(fs.readFileSync(DATA_FILE));
        data.push(newSubmission);
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
        
        // Simple AI auto-response logic based on keywords
        let aiResponse = "Thank you for sharing your concern. Our support team will get back to you shortly.";
        const lowerConcern = concern.toLowerCase();
        
        if (lowerConcern.includes('fever') || lowerConcern.includes('temperature')) {
            aiResponse = "We noticed you mentioned a fever. Please ensure you stay hydrated and rest. If it exceeds 103°F (39.4°C), seek immediate medical attention.";
        } else if (lowerConcern.includes('headache')) {
            aiResponse = "For headaches, resting in a quiet, dark room and staying hydrated can help. We've logged your concern.";
        } else if (lowerConcern.includes('pain')) {
            aiResponse = "We've noted your pain concern. Try to rest the affected area. If severe, please use the Emergency Contact button.";
        }

        res.status(200).json({ 
            message: 'Submission successful', 
            submissionId: newSubmission.id,
            aiNote: aiResponse 
        });
    } catch (error) {
        console.error('Error saving data:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.get('/api/submissions', (req, res) => {
    try {
        const data = JSON.parse(fs.readFileSync(DATA_FILE));
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
