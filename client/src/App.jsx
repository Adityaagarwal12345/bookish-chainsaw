import { useState, useEffect } from 'react'
import LeadsTable from './components/LeadsTable'
import './index.css'

function App() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLeads = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/leads');
      const data = await res.json();
      setLeads(data);
    } catch (error) {
      console.error("Failed to fetch leads", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleUpdate = () => {
    fetchLeads();
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Lead Sync + Notes</h1>
        <p>Simple CRM for tracking leads and AI summaries.</p>
      </header>
      <main>
        {loading ? (
          <p>Loading leads...</p>
        ) : (
          <LeadsTable leads={leads} onUpdate={handleUpdate} />
        )}
      </main>
    </div>
  )
}

export default App
