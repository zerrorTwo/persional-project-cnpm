import React from "react";
import "./App.css";

function App() {
  return (
    <div className="App">
      <main className="profile">
        <section className="card" aria-label="Thông tin cá nhân">
          <div className="avatar" aria-hidden>
            LQN
          </div>
          <h1 className="name">Lê Quốc Nam</h1>

          <div className="info">
            <p>
              <span className="label">Ngày sinh:</span> 01/03/2004
            </p>
            <p>
              <span className="label">MSSV:</span> 22110184
            </p>
            <p>
              <span className="label">Môn học:</span> Các công nghệ phần mềm mới
            </p>
            <p>
              <span className="label">Lớp:</span> Nhom 03CLC_ST4_CT5_A4304
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
