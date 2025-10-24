import { useState, useEffect } from "react";
import styles from "./style"; // Importar estilos
import logo from "./assets/logo.png"; // Importar logo

function App() {
  // Datos de login
  const [ci, setCi] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  // Administrador
  const adminCi = "000000"; 
  const adminPassword = "admin123"; 
  const [adminMode, setAdminMode] = useState(false);
  const [password, setPassword] = useState("");

  // Miembros
  const [members, setMembers] = useState([]);
  const [newMember, setNewMember] = useState({
    ci: "",
    name: "",
    birthDate: "",
    branch: "",
    inscription: ""
  });

  // Obtener miembros del backend
  useEffect(() => {
    fetch("http://localhost:5000/members")
      .then(res => res.json())
      .then(data => {
        const sorted = [...data].sort((a, b) => a.name.localeCompare(b.name));
        setMembers(sorted);
      })
      .catch(err => console.log(err));
  }, []);

  // Manejar login usuario
  const handleLogin = (e) => {
    e.preventDefault();
    const userExists = members.some(m => m.ci === ci && m.birthDate === birthDate);
    if (userExists) setLoggedIn(true);
    else alert("Carnet o fecha de nacimiento incorrectos.");
  };

  // Manejar login admin
  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (ci === adminCi && password === adminPassword) {
      setLoggedIn(true);
      setAdminMode(true);
    } else {
      alert("Credenciales incorrectas.");
    }
  };

  // Agregar miembro mediante backend
  const addMember = () => {
    fetch("http://localhost:5000/members", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newMember)
    })
    .then(res => res.json())
    .then(data => {
      const sorted = [...data].sort((a, b) => a.name.localeCompare(b.name));
      setMembers(sorted);
      setNewMember({ ci: "", name: "", birthDate: "", branch: "", inscription: "" });
    })
    .catch(err => console.log(err));
  };

  // Quitar miembro mediante backend
  const removeMember = (ciToRemove) => {
    fetch(`http://localhost:5000/members/${ciToRemove}`, {
      method: "DELETE"
    })
    .then(res => res.json())
    .then(data => {
      const sorted = [...data].sort((a, b) => a.name.localeCompare(b.name));
      setMembers(sorted);
    })
    .catch(err => console.log(err));
  };

  // Función para calcular tiempo inscrito
  const calculateTime = (inscriptionDate) => {
    const start = new Date(inscriptionDate);
    const now = new Date();
    let diff = now - start;

    const msInDay = 1000 * 60 * 60 * 24;
    const msInMonth = msInDay * 30;
    const msInYear = msInDay * 365;

    const years = Math.floor(diff / msInYear);
    diff -= years * msInYear;

    const months = Math.floor(diff / msInMonth);
    diff -= months * msInMonth;

    const days = Math.floor(diff / msInDay);

    let result = "";
    if (years > 0) result += years + (years === 1 ? " año, " : " años, ");
    if (months > 0) result += months + (months === 1 ? " mes, " : " meses, ");
    result += days + (days === 1 ? " día" : " días");

    return result;
  };

  return (
    <div style={styles.container}>
      {/* Logo fijo arriba a la derecha */}
      <img src={logo} alt="Logo Sindicato" style={styles.logo} />

      {!loggedIn ? (
        <div style={styles.loginBox}>
          <h1>Bienvenido al repositorio de afiliados al sindicato grafico de La Paz</h1>
          <form onSubmit={ci === adminCi ? handleAdminLogin : handleLogin}>
            <div style={styles.inputGroup}>
              <label>Carnet de Identnpidad: </label>
              <input type="text" value={ci} onChange={(e) => setCi(e.target.value)} required />
            </div>
            {ci === adminCi && (
              <div style={styles.inputGroup}>
                <label>Contraseña de Administrador: </label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
            )}
            <div style={styles.inputGroup}>
              <label>Fecha de Nacimiento: </label>
              <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} required />
            </div>
            <button type="submit" style={styles.button}>Ingresar</button>
          </form>
        </div>
      ) : (
        <div style={styles.mainBox}>
          <h1>Bienvenido al sistema</h1>

          {adminMode && (
            <div style={styles.addBox}>
              <h2>Agregar nuevo miembro</h2>
              <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
                <input style={styles.addInput} placeholder="CI" value={newMember.ci} onChange={(e) => setNewMember({...newMember, ci: e.target.value})} />
                <input style={styles.addInput} placeholder="Nombre completo" value={newMember.name} onChange={(e) => setNewMember({...newMember, name: e.target.value})} />
              </div>
              <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
                <input style={styles.addInput} type="date" placeholder="Fecha Nac." value={newMember.birthDate} onChange={(e) => setNewMember({...newMember, birthDate: e.target.value})} />
                <input style={styles.addInput} placeholder="Rama" value={newMember.branch} onChange={(e) => setNewMember({...newMember, branch: e.target.value})} />
              </div>
              <div style={{ marginBottom: "10px" }}>
                <input style={{ ...styles.addInput, width: "100%" }} type="date" placeholder="Inscripción" value={newMember.inscription} onChange={(e) => setNewMember({...newMember, inscription: e.target.value})} />
              </div>
              <div style={{ textAlign: "center" }}>
                <button style={{ ...styles.addButton, fontSize: "18px", padding: "15px 40px" }} onClick={addMember}>
                  Agregar
                </button>
              </div>
            </div>
          )}

          <table border="1" cellPadding="5" style={styles.table}>
            <thead>
              <tr>
                <th style={{backgroundColor: "#00274D", color: "white", padding: "10px"}}>#</th>
                <th style={{backgroundColor: "#00274D", color: "white", padding: "10px"}}>CI</th>
                <th style={{backgroundColor: "#00274D", color: "white", padding: "10px"}}>Nombre</th>
                <th style={{backgroundColor: "#00274D", color: "white", padding: "10px"}}>Fecha de Nacimiento</th>
                <th style={{backgroundColor: "#00274D", color: "white", padding: "10px"}}>Rama</th>
                <th style={{backgroundColor: "#00274D", color: "white", padding: "10px"}}>Inscripción</th>
                {adminMode && <th style={{backgroundColor: "#00274D", color: "white", padding: "10px"}}>Acciones</th>}
                <th style={{backgroundColor: "#00274D", color: "white", padding: "10px"}}>Tiempo Inscrito</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m, index) => (
                <tr key={m.ci}>
                  <td style={{backgroundColor: "#7D7D7D", color: "white", fontWeight: "bold", padding: "10px"}}>{index + 1}</td>
                  <td>{m.ci}</td>
                  <td>{m.name}</td>
                  <td>{m.birthDate}</td>
                  <td>{m.branch}</td>
                  <td>{m.inscription}</td>
                  {adminMode && (
                    <td>
                      <button onClick={() => removeMember(m.ci)}>Eliminar</button>
                    </td>
                  )}
                  <td>{calculateTime(m.inscription)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;
