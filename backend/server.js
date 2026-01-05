// before step 5

// const express = require('express');
// const cors = require('cors');
// const axios = require('axios'); // We will use this later to call Python

// const app = express();

// // Middleware
// app.use(cors()); // Allow React to talk to us
// app.use(express.json()); // Allow us to read JSON data

// // 1. A Simple Route to test
// app.get('/', (req, res) => {
//     res.send("Node.js Manager is Active!");
// });

// // 2. Start the Server
// const PORT = 5000;
// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
// });

// after step 5

const express = require('express');
const cors = require('cors');
const axios = require('axios'); // The tool to call other APIs
const mongoose = require('mongoose'); // <--- Import Mongoose

// 1. Define the "Shape" of a Note
const NoteSchema = new mongoose.Schema({
    original_note: String,
    ai_summary: String,
    created_at: { type: Date, default: Date.now }
});

const NoteModel = mongoose.model('Note', NoteSchema);

const app = express();
app.use(cors());
app.use(express.json());
// 2. Connect to MongoDB (Local or Cloud)
// If you have MongoDB installed locally, use this URL:
const MONGO_URI = "mongodb://127.0.0.1:27017/smart-notes-db";

mongoose.connect(MONGO_URI)
    .then(() => console.log("✅ Connected to MongoDB"))
    .catch(err => console.error("❌ MongoDB Connection Error:", err));

// THE NEW CHAINING ROUTE (before)
// app.post('/process-note', async (req, res) => {
//     const userNote = req.body.text;
//     console.log("1. Node received note:", userNote);

//     try {
//         // Step A: Node asks Python to summarize
//         const aiResponse = await axios.post('http://127.0.0.1:8000/summarize', {
//             text: userNote
//         });

//         // Step B: Python replies
//         const aiSummary = aiResponse.data.summary;
//         console.log("2. Python replied:", aiSummary);

//         // Step C: Node sends everything back to React
//         // (Later, we will SAVE to MongoDB right here before sending back)
//         res.json({
//             original_note: userNote,
//             ai_summary: aiSummary,
//             message: "Processed by Node & Python"
//         });

//     } catch (error) {
//         console.error("Error talking to Python:", error.message);
//         res.status(500).json({ error: "AI Service is down" });
//     }
// });

// after
app.post('/process-note', async (req, res) => {
    const userNote = req.body.text;

    try {
        // 1. Ask Python for the summary
        const aiResponse = await axios.post('http://127.0.0.1:8000/summarize', {
            text: userNote
        });
        const aiSummary = aiResponse.data.summary;

        // 2. Save to MongoDB (This is the NEW part)
        const newNote = new NoteModel({
            original_note: userNote,
            ai_summary: aiSummary
        });
        
        await newNote.save(); // <--- This line physically writes to the database

        console.log("✅ Note Saved to Database!");

        // 3. Send the result back to React
        res.json({
            original_note: userNote,
            ai_summary: aiSummary,
            message: "Saved to Database!"
        });

    } catch (error) {
        console.error("Error:", error.message);
        res.status(500).json({ error: "Failed to process note" });
    }
});
// NEW ROUTE: Get all notes
app.get('/notes', async (req, res) => {
    try {
        // Fetch all notes from DB, sorted by newest first (-1)
        const notes = await NoteModel.find().sort({ created_at: -1 });
        res.json(notes);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch notes" });
    }
});
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Manager (Node) running on port ${PORT}`);
});