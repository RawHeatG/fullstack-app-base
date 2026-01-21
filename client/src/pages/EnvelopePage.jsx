import { useEffect, useState } from "react";
import axios from "axios";

function EnvelopePage() {
  const [envelopeName, setEnvelopeName] = useState("");
  const [envelopeAmount, setEnvelopeAmount] = useState("");
  const [envelopes, setEnvelopes] = useState([]);

  const fetchContent = async () => {
    try {
      const res = await axios.get("/api/envelope");
      if (res.data.success) {
        setEnvelopes(res.data.data);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const updateEnvelopeName = (e) => {
    setEnvelopeName(e.target.value);
  };

  const updateEnvelopeAmount = (e) => {
    setEnvelopeAmount(e.target.value);
  };

  const createEnvelope = async () => {
    try {
      const response = await axios.post("/api/envelope", {
        title: envelopeName,
        balance: envelopeAmount,
      });
      setEnvelopeName("");
      setEnvelopeAmount("");
      await fetchContent();
    } catch (e) {
      console.error("Error creating envelope:", e);
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  return (
    <div className="envelope-page">
      <h1>Envelope Budgeting</h1>
      
      <div className="create-section">
        <h2>Create an Envelope</h2>
        <div className="input-group">
          <input
            placeholder="Envelope Name"
            value={envelopeName}
            onChange={updateEnvelopeName}
          />
          <input
            type="number"
            placeholder="Starting Balance"
            value={envelopeAmount}
            onChange={updateEnvelopeAmount}
          />
          <button onClick={createEnvelope}>
            Create Envelope
          </button>
        </div>
      </div>

      <div className="list-section">
        <h2>Your Envelopes</h2>
        {envelopes.length === 0 ? (
          <p>No envelopes yet. Create one to get started!</p>
        ) : (
          <ul className="envelope-list">
            {envelopes.map((envelope) => (
              <li key={envelope._id} className="envelope-item">
                <h3>{envelope.title}</h3>
                <p className="balance">Balance: ${envelope.balance}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default EnvelopePage;
