import { useState } from 'react'
import './App.css'

const apibase = "https://jwt.sulla.hu";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [status, setStatus] = useState("");

  const handleLogin = async () => {
    try {
      const response = await fetch(`${apibase}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (data.token) {
        setToken(data.token);
        setLoggedIn(true);
        setStatus("Bejelentkezve");

        console.log("JWT Token:", data.token);
      } else {
        setLoggedIn(false);
        setStatus("Nem sikerült a bejelentkezés!");
        console.log("Hibás bejelentkezés");
      }
    } catch (err) {
      console.log("Hiba:", err);
      setStatus("Hálózati hiba!");
    }
  };

  const getProtectedData = async () => {
    try {
      const response = await fetch(`${apibase}/termekek`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();
      console.log("Védett adat:", data);

      alert("Védett adat lekérve! Nézd meg a konzolt.");
    } catch (err) {
      console.log("Hiba:", err);
      alert("Nem sikerült lekérni a védett adatot!");
    }
  };

  return (
    <div className={`login-box ${loggedIn ? "success" : ""}`}>
      <h2>{loggedIn ? "Bejelentkezve" : "Bejelentkezés"}</h2>

      {!loggedIn && (
        <>
          <input
            type="text"
            placeholder="Felhasználónév"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Jelszó"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn" onClick={handleLogin}>
            Bejelentkezés
          </button>
        </>
      )}

      <p className="status">{status}</p>

      {loggedIn && (
        <button className="btn btn-protected" onClick={getProtectedData}>
          Védett adatok lekérése
        </button>
      )}
    </div>
  );
}

export default App;