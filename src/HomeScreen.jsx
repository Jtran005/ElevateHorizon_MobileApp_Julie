import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function HomeScreen(){
  const [ events, setEvents] = useState ([]);
  const [ loading, setLoading] = useState(true);
  const [ error, setError] = useState(null);
  const navigate = useNavigate();



  // get data  from your Express API when the screen loads 
  useEffect(() => {
    fetch ('http://localhost:3000/api/events')
    .then(res => res.json())
    .then(data => { 
      setEvents(data);
      setLoading(false);
    })
    .catch(err => {
      setError("Failed to load events. Is the server running?");
      setLoading(false);

    });
  }, []);

  //handling loading and error states 

  if (loading) return <h2 style ={{ textAlign: 'center', marginTop: '50px', color: '#424754'}}>Loading events...</h2>;
  if (error) return <h2 style ={{ textAlign:'center', marginTop:'50px', color: 'red'}}>{error}</h2>;

//what user sees
  return (
    <div style={{ backgroundColor: '#3CA6E5', minHeight:'100vh', paddingBottom: '20px'}}>

      {/* Header*/}
      <div style ={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', backgroundColor: '#2B8AC4'}}>
        <h1 style={{ color: 'white', margin:0, fontFamily: 'Georgia, serif'}}>Elevate Horizon</h1>
        <button
          onClick={() => navigate('/settings')}
          style={{ background: 'none', border:'none',  color: 'white', fontSize: '24px', cursor: 'pointer'}}
          >
            ⚙️
          </button>
      </div>

      {/* Welcome Card */}
      <div style={{ margin:'20px', padding: '20px', backgroundColor:'white', borderRadius: '10px'}}>
        <h2 style={{ fontFamily:'Georgia, serif', color: '#424754', marginTop: 0 }}>Welcome</h2>
        <p style={{ color: '#424754'}}> Find and register for community Events</p>
        <button style={{ backgroundColor: '#3CA6E5', color: 'white', padding: '12px 20px', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer'}}>
          View Today's Events
        </button>
      </div>
      

      {/* Search Bar */}
      <div style={{ margin: '0 20px 20px 20px'}}>
        <input
        type ="text" 
        placeholder="Search Events..."
        style={{ width: '100%', padding: '12px', borderRadius: '8px', border: 'none', fontSize: '16px'}}
        />
      </div>

      {/*Events List*/}
      <div style={{ margin: '0 20px'}}>
        <h3 style={{ color: '#424754', fontFamily: 'Georgia, serif'}}> Showing: Today - {events.length} results</h3>

        {events.map(event => (
          <div key={event.id} style={{ backgroundColor: 'white', padding:'15px', borderRadius: '10px', marginBottom: '15px'}}>
            <h4 style={{ margin: '0 0 10px 0', fontFamily:'Georgia, serif', color: '#424754', fontSize: '18px' }}>
              {event.title}
            </h4>
            <p style={{ margin: '0 0 5px 0', color: '#424754'}}>
              🕒 {event.startTime} - {event.endTime} &nbsp; 📍 {event.location}
            </p>
            <p style={{ margin: '0 0 10px 0', color: "#424754"}}>
              Spots Remaining: {event.spotsRemaining}                      
            </p>
            <span style={{ backgroundColor: '#F5F5F5', padding: '5px 10px', borderRadius: '15px', fontSize: '12px', color: "#424754"}}>
              {event.category}              
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}