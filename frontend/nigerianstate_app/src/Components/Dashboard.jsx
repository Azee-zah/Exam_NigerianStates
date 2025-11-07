import { useEffect, useState } from "react"
import StateCard from "./StateCard"
function Dashboard(){
    const [states, setStates] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
    const fetchStates = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/states");
        if (!res.ok) {
          throw new Error("Failed to fetch states");
        }
        const data = await res.json();
        setStates(data.states);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchStates();
  }, []);

  if (loading) return <p>Loading states...</p>
  if (error) return <p>{error}</p>

  return(
    <div className="dashboard">
        <h2>Nigerian States</h2>
        <div>
            {states.map(state => (
                <StateCard key={state.id} state={state}/>
            ))}
        </div>

    </div>
  )
}
export default Dashboard
