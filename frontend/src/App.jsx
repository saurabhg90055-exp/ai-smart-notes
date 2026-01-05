// after assignment 7
import { useState, useEffect } from 'react' // <--- Added useEffect

function App() {
  const [note, setNote] = useState("")
  const [summary, setSummary] = useState("")
  const [history, setHistory] = useState([]) // <--- New Memory for the list of notes

  // 1. Function to Load Notes from Backend
  const fetchNotes = async () => {
    try {
      const response = await fetch("http://localhost:5000/notes");
      const data = await response.json();
      setHistory(data); // Save the list to memory
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  // 2. Run this ONCE when the app starts
  useEffect(() => {
    fetchNotes();
  }, []);

  // 3. The Submit Function (Updated to refresh list after saving)
  const handleSummarize = async () => {
    setSummary("Thinking...");
    try {
      const response = await fetch("http://localhost:5000/process-note", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: note }),
      });
      const data = await response.json();
      
      setSummary(data.ai_summary);
      fetchNotes(); // <--- Refresh the list immediately!
      setNote("");  // Clear the box
      
    } catch (error) {
      console.error(error);
      setSummary("Error connecting to AI Brain 🧠");
    }
  };

  return (
    <div style={{ padding: "50px", fontFamily: "Arial", maxWidth: "800px", margin: "0 auto" }}>
      <h1>📝 AI Smart Notes</h1>
      
      {/* INPUT SECTION */}
      <div style={{ marginBottom: "40px" }}>
        <textarea
          placeholder="Write your note here..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          style={{ width: "100%", height: "100px", padding: "10px", fontSize: "16px" }}
        />
        <br />
        <button 
          onClick={handleSummarize} 
          style={{ padding: "10px 20px", marginTop: "10px", cursor: "pointer", backgroundColor: "#4CAF50", color: "white", border: "none" }}>
          Ask AI to Summarize
        </button>
        
        {summary && (
           <div style={{ marginTop: "20px", padding: "15px", backgroundColor: "#e8f5e9", borderRadius: "5px", borderLeft: "5px solid #4CAF50" }}>
             <strong>AI Summary:</strong> <br/> {summary}
           </div>
        )}
      </div>

      <hr />

      {/* HISTORY SECTION */}
      <h2>📚 Your Notes History</h2>
      {history.length === 0 ? <p>No notes yet.</p> : (
        <div style={{ display: "grid", gap: "20px" }}>
          {history.map((item) => (
            <div key={item._id} style={{ padding: "15px", border: "1px solid #ddd", borderRadius: "8px", backgroundColor: "#fff" }}>
              <p style={{ color: "#555", fontSize: "14px" }}><strong>Original:</strong> {item.original_note}</p>
              <p style={{ fontWeight: "bold", color: "#2E7D32" }}>AI: {item.ai_summary}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App


// before assignment 7
// import { useState } from 'react'

// function App() {
//   const [note, setNote] = useState("")
//   const [summary, setSummary] = useState("") // New memory for the answer

//   // The function that calls Python
//   const handleSummarize = async () => {
//     setSummary("Thinking...") // Show loading state
    
//     try {
//       const response = await fetch("http://localhost:5000/process-note", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ text: note }), // Send the note as JSON
//       });

//       const data = await response.json();
//       setSummary(data.ai_summary); // Save the answer
//     } catch (error) {
//       console.error(error);
//       setSummary("Error connecting to AI Brain 🧠");
//     }
//   };

//   return (
//     <div style={{ padding: "50px", fontFamily: "Arial", maxWidth: "600px", margin: "0 auto" }}>
//       <h1>📝 AI Smart Notes</h1>
      
//       <textarea
//         placeholder="Write your note here..."
//         value={note}
//         onChange={(e) => setNote(e.target.value)}
//         style={{ width: "100%", height: "150px", padding: "10px", fontSize: "16px" }}
//       />
      
//       <br />
      
//       <button 
//         onClick={handleSummarize} // <--- Attach the function here
//         style={{ 
//           padding: "10px 20px", 
//           marginTop: "10px", 
//           cursor: "pointer", 
//           backgroundColor: "#4CAF50", 
//           color: "white", 
//           border: "none",
//           fontSize: "16px"
//         }}>
//         Ask AI to Summarize
//       </button>

//       {/* Display the Result */}
//       <div style={{ marginTop: "20px", padding: "15px", backgroundColor: "#f0f0f0", borderRadius: "5px" }}>
//         <strong>AI Response:</strong>
//         <p>{summary}</p>
//       </div>
//     </div>
//   )
// }

// export default App

