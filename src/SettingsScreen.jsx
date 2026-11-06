import { useNavigate } from "react-router-dom";

export default function SettingsScreen(){
  //navigation to go back to HomeScreen
  const navigate = useNavigate();


  //Styling
  return (
    <div style={{ backgroundColor: '#3CA6E5', minHeight: '100vh'}}>
      <div style={{display: 'flex', alignItems: 'center', padding: '15px', backgroundColor: '#2B8AC4'}}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'white', fontSize: '24px', cursor: 'pointer'}}>
          Back
        </button>
        <h1 style={{ color: 'white', margin: 0, marginLeft: '10px', fontFamily: 'Georgia, serif' }}>Settings</h1>
      </div>
      <div style={{ padding: '20px', color: '#424754'}}>
        <h2> Settings go here</h2>
      </div>
    </div>
  );
}