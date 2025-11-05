// App.js
import './App.css';

function App() {
  return (
    <div className="App">
      <main className="ProfileCard">
        <img
          className="ProfileCard-avatar"
          src="https://api.dicebear.com/7.x/initials/svg?seed=Tran%20Phan%20Tien%20Anh"
          alt="Tran Phan Tien Anh"
        />
        <h1>Tran Phan Tien Anh</h1>
        <p className="ProfileCard-id">MSSV: 22110103</p>
        
        <div className="ProfileCard-info">
          <div className="info-item">
            <span className="info-label">Lớp</span>
            <p className="info-value">03CLC_ST4_CT5_A4304</p>
          </div>
          
          <div className="info-item">
            <span className="info-label">Email</span>
            <p className="info-value">22110103@student.hcmute.edu.vn</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;