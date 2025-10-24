import fondoImg from "./assets/fondo.jpg"; // Importa tu imagen de fondo

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    backgroundImage: `url(${fondoImg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    position: "relative" // necesario para posicionar el logo
  },
  logo: {
    position: "absolute",
    top: "20px",
    right: "20px",
    width: "80px",
    height: "auto"
  },
  loginBox: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
    width: "350px",
    textAlign: "center",
  },
  mainBox: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
    width: "90%",
    maxWidth: "900px",
    textAlign: "center",
  },
  inputGroup: {
    marginBottom: "15px",
    display: "flex",
    flexDirection: "column",
    textAlign: "left",
  },
  button: {
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    padding: "12px 25px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
    transition: "0.3s",
  },
  buttonHover: {
    backgroundColor: "#45a049",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
  },
  th: {
    backgroundColor: "#4CAF50",
    color: "white",
    padding: "10px",
  },
  thFirstRow: {
    backgroundColor: "#FF5722",
    color: "white",
    padding: "10px",
  },
  td: {
    padding: "10px",
    textAlign: "center",
  },
  tdFirstColumn: {
    backgroundColor: "#FFC107",
    fontWeight: "bold",
  },
  trOdd: {
    backgroundColor: "#f2f2f2",
  },
  addBox: {
    marginTop: "20px",
    padding: "25px",
    backgroundColor: "#f0f4f7",
    borderRadius: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  addInput: {
    height: "50px",
    fontSize: "16px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    padding: "0 10px",
    width: "100%",
    boxSizing: "border-box",
  },
  addButton: {
    backgroundColor: "#2196F3",
    color: "white",
    border: "none",
    padding: "15px 30px",
    borderRadius: "12px",
    fontSize: "18px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
    alignSelf: "center",
  },
  addButtonHover: {
    backgroundColor: "#1976D2",
  },
};

export default styles;

