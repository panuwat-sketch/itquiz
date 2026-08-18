import { useState } from "react";
import "./App.css";

// ================================
// IMPORT รูปตัวละคร
// ================================
// นำรูปของคุณไปใส่ใน src/assets/
// และตั้งชื่อว่า character.jpg
import characterImg from "./assets/character.jpg";

function App() {
  // ================================
  // LOGIN STATE
  // ================================
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState("");

  // ================================
  // LOGIN FUNCTION
  // ================================
  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "12345678") {
      setIsLoggedIn(true);
      setError("");
    } else {
      setError("Username หรือ Password ไม่ถูกต้อง");
    }
  };

  // ================================
  // LOGOUT FUNCTION
  // ================================
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
    setError("");
  };

  // =====================================================
  // LOGIN PAGE
  // =====================================================
  if (!isLoggedIn) {
    return (
      <div className="login-page">
        <div className="login-background"></div>

        <div className="login-card">
          <div className="login-logo">
            <span>◆</span>
            CHARACTER
            <strong>DATABASE</strong>
          </div>

          <div className="login-header">
            <p className="login-subtitle">WELCOME BACK</p>

            <h1>เข้าสู่ระบบ</h1>

            <p>
              กรุณาเข้าสู่ระบบเพื่อดูประวัติตัวละคร
            </p>
          </div>

          <form onSubmit={handleLogin} className="login-form">

            {/* Username */}
            <div className="input-group">
              <label htmlFor="username">
                USERNAME
              </label>

              <div className="input-wrapper">
                <span className="input-icon">👤</span>

                <input
                  id="username"
                  type="text"
                  placeholder="กรอก Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                />
              </div>
            </div>

            {/* Password */}
            <div className="input-group">
              <label htmlFor="password">
                PASSWORD
              </label>

              <div className="input-wrapper">
                <span className="input-icon">🔒</span>

                <input
                  id="password"
                  type="password"
                  placeholder="กรอก Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="error-message">
                ⚠ {error}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              className="login-button"
            >
              <span>LOGIN</span>
              <span className="arrow">→</span>
            </button>
          </form>

          <div className="login-footer">
            <span>CHARACTER DATABASE</span>
            <span>•</span>
            <span>SECURE ACCESS</span>
          </div>
        </div>
      </div>
    );
  }

  // =====================================================
  // CHARACTER PROFILE PAGE
  // =====================================================
  return (
    <div className="profile-page">

      {/* ================= HEADER ================= */}
      <header className="profile-header">

        <div className="header-container">

          <div className="brand">
            <div className="brand-icon">
              ◆
            </div>

            <div>
              <h2>CHARACTER</h2>
              <span>DATABASE</span>
            </div>
          </div>

          <nav className="profile-nav">
            <a href="#profile">
              PROFILE
            </a>

            <a href="#details">
              DETAILS
            </a>

            <button
              onClick={handleLogout}
              className="logout-button"
            >
              LOGOUT
            </button>
          </nav>

        </div>
      </header>


      {/* ================= HERO ================= */}
      <section
        id="profile"
        className="profile-hero"
      >

        <div className="hero-grid">

          {/* Character Image */}
          <div className="character-image-container">

            <div className="image-glow"></div>

            <div className="character-image">
              <img
                src={characterImg}
                alt="Character"
              />
            </div>

            <div className="image-label">
              CHARACTER #001
            </div>

          </div>


          {/* Character Information */}
          <div className="character-info">

            <p className="profile-label">
              CHARACTER PROFILE
            </p>

            <h1>
              Dead
              <span> Pool</span>
            </h1>

            <p className="character-nickname">
              "The Assassin "
            </p>

            <div className="red-line"></div>

            <p className="character-description">
              "สะใจจังเลย ฟ็อกซ์ ฉันจะไปดิสนีย์แลนด์"
            </p>


            {/* Basic Information */}
            <div className="basic-info">

              <div className="info-item">
                <span>ชื่อ</span>
                <strong>Wade Winston Wilson</strong>
              </div>

              <div className="info-item">
                <span>ชื่อเล่น</span>
                <strong>Deadpool</strong>
              </div>

              <div className="info-item">
                <span>อายุ</span>
                <strong>30 ปี</strong>
              </div>

              <div className="info-item">
                <span>วันเกิด</span>
                <strong>22 พฤศจิกายน ค.ศ. 1973</strong>
              </div>

              <div className="info-item">
                <span>อาชีพ</span>
                <strong>นักฆ่า</strong>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= DETAILS ================= */}
      <section
        id="details"
        className="details-section"
      >

        <div className="details-container">

          <div className="section-heading">

            <p>CHARACTER INFORMATION</p>

            <h2>
              รายละเอียดตัวละคร
            </h2>

            <div className="heading-line"></div>

          </div>


          <div className="details-grid">

            {/* History */}
            <div className="detail-card history-card">

              <div className="card-number">
                01
              </div>

              <div className="card-icon">
                📖
              </div>

              <h3>
                ประวัติตัวละคร
              </h3>

              <p>
                เป็นมนุษย์กลายพันธุ์ที่มีพลังในการรักษาตัวเองอย่างมหาศาลและความสามารถในการต่อสู้ที่เหลือเชื่อ ซึ่งทำให้เขาทำงานเป็นทหารรับจ้าง นักปราบปรามอาชญากรรม และพันธมิตรของเอ็กซ์เมนภายใต้ชื่อเดดพูลในที่สุดเขาก็ละทิ้งวิถีชีวิตนักปราบปรามอาชญากรรมเพื่อหางานที่มั่นคงและน่าพึงพอใจในฐานะพลเรือนหลังจากความพยายามที่จะเข้าร่วมกับอเวนเจอร์สไม่ประสบผลสำเร็จ จนกระทั่งเขาถูกพาตัวออกจากความเป็นจริงดั้งเดิมของเขาและได้รับข้อเสนอให้ไปอยู่ในไทม์ไลน์ศักดิ์สิทธิ์โดยมิสเตอร์พาราโดซ์ เจ้าหน้าที่ นอกรีตของหน่วยงานควบคุมเวลาอย่างไรก็ตาม หลังจากรู้ว่าพาราโดซ์วางแผนที่จะทำลายไทม์ไลน์บ้านเกิด ของเขา เดดพูลจึงถูกส่งไปยังมิติว่างเปล่าพร้อมกับวูล์ฟเวอรีนซึ่งเขาได้สร้างพันธมิตรที่ไม่เต็มใจนักเพื่อหลบหนี เพื่อนใหม่ทั้งสองสามารถขัดขวางแผนการของพาราโดซ์และฆ่าแคสแซนดรา โนวาได้ก่อนที่เธอจะลบไทม์ไลน์ทั้งหมด และด้วยเหตุนี้ วิลสันจึงเชิญโลแกนเข้ามาในโลกของเขาและทำงานให้กับ TVA ต่อไป
              </p>

            </div>


            {/* Ability */}
            <div className="detail-card">

              <div className="card-number">
                02
              </div>

              <div className="card-icon">
                ⚔️
              </div>

              <h3>
                ความสามารถ
              </h3>

              <ul>
                <li>เชี่ยวชาญการต่อสู้ระยะประชิด</li>
                <li>มีความคล่องตัวสูง</li>
                <li>วิเคราะห์สถานการณ์ได้รวดเร็ว</li>
                <li>สามารถใช้ดาบได้อย่างชำนาญ</li>
              </ul>

            </div>


            {/* Hobby */}
            <div className="detail-card">

              <div className="card-number">
                03
              </div>

              <div className="card-icon">
                🎮
              </div>

              <h3>
                งานอดิเรก
              </h3>

              <ul>
                <li>ฝึกฝนทักษะการต่อสู้</li>
                <li>ฟังเพลง</li>
                <li>วาดรูป</li>
                <li>กวนตีนชาวบ้าน</li>
              </ul>

            </div>


            {/* Personality */}
            <div className="detail-card">

              <div className="card-number">
                04
              </div>

              <div className="card-icon">
                ⭐
              </div>

              <h3>
                จุดเด่น
              </h3>

              <p>
                ความเป็นฮีโร่สายกวนและปากจัดที่สุดในจักรวาล Marvel เขามีความสามารถในการฟื้นฟูร่างกายอย่างรวดเร็ว (Healing Factor) ทำให้ฆ่าไม่ตาย จุดเด่นสำคัญอีกอย่างคือการคุยกับคนดูหรือทะลุกำแพงที่ 4 (Fourth-wall breaking) รวมถึงลีลาการต่อสู้สุดมันส์ผสมอารมณ์ขันตลกร้าย
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= FOOTER ================= */}
      <footer className="profile-footer">

        <div className="footer-line"></div>

        <h3>
          CHARACTER DATABASE
        </h3>

        <p>
          Character Profile System
        </p>

        <span>
          © 2026 Character Database
        </span>

      </footer>

    </div>
  );
}

export default App;