import { useState } from 'react';

export default function NoteModal({ lead, onClose, onUpdate }) {
    const [note, setNote] = useState('');
    const [summary, setSummary] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const handleGenerateSummary = async () => {
        if (!note.trim()) return alert("Please enter a note first!");

        setIsGenerating(true);
        try {
            const res = await fetch('http://localhost:5000/api/generate-summary', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: note })
            });
            const data = await res.json();
            setSummary(data.summary);
        } catch (error) {
            console.error("Error generating summary:", error);
            alert("Failed to generate summary");
        } finally {
            setIsGenerating(false);
        }
    };

    const handleSave = async () => {
        if (!note.trim()) return alert("Note cannot be empty");

        setIsSaving(true);
        try {
            await fetch(`http://localhost:5000/api/leads/${lead.id}/note`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ note, summary })
            });
            onUpdate();
            onClose();
        } catch (error) {
            console.error("Error saving note:", error);
            alert("Failed to save note");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-header">
                    <h2>Add Note for {lead.name}</h2>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>

                <div className="modal-body">
                    {/* Previous Notes Section (Optional but good for UX) */}
                    {lead.notes && lead.notes.length > 0 && (
                        <div className="previous-notes">
                            <h3>Previous Notes</h3>
                            <ul>
                                {lead.notes.map((n, i) => (
                                    <li key={i}>
                                        <p>{n.content}</p>
                                        {n.summary && <small><strong>AI Summary:</strong> {n.summary}</small>}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="input-group">
                        <label>New Note</label>
                        <textarea
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="Type your interaction details here..."
                            rows="4"
                        ></textarea>
                    </div>

                    <div className="ai-section">
                        <button
                            className="btn-secondary"
                            onClick={handleGenerateSummary}
                            disabled={isGenerating || !note.trim()}
                        >
                            {isGenerating ? "Generating..." : "✨ Generate AI Summary"}
                        </button>
                        {summary && (
                            <div className="summary-box">
                                <strong>AI Summary:</strong> {summary}
                            </div>
                        )}
                    </div>
                </div>

                <div className="modal-footer">
                    <button className="btn-cancel" onClick={onClose}>Cancel</button>
                    <button
                        className="btn-primary"
                        onClick={handleSave}
                        disabled={isSaving}
                    >
                        {isSaving ? "Saving..." : "Save Note"}
                    </button>
                </div>
            </div>
        </div>
    );
}
