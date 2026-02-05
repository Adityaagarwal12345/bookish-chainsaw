import { useState } from 'react';
import NoteModal from './NoteModal';

export default function LeadsTable({ leads, onUpdate }) {
    const [selectedLead, setSelectedLead] = useState(null);

    return (
        <div className="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Notes</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {leads.map(lead => (
                        <tr key={lead.id}>
                            <td>{lead.name}</td>
                            <td>{lead.email}</td>
                            <td>{lead.phone}</td>
                            <td>
                                {lead.notes && lead.notes.length > 0 ? (
                                    <span className="badge">{lead.notes.length} Note(s)</span>
                                ) : (
                                    <span className="text-muted">No notes</span>
                                )}
                            </td>
                            <td>
                                <button
                                    className="btn-primary"
                                    onClick={() => setSelectedLead(lead)}
                                >
                                    Add Notes
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {selectedLead && (
                <NoteModal
                    lead={selectedLead}
                    onClose={() => setSelectedLead(null)}
                    onUpdate={onUpdate}
                />
            )}
        </div>
    );
}
