import { useState } from "react";
import PatientForm from "./components/PatientForm";

function App() {
  const [patients, setPatients] = useState([]);

  const addPatient = (patient) => {
    const newPatient = { ...patient, id: Date.now() };
    const newList = [...patients, newPatient];
    setPatients(newList);
  };                                  

  const deletePatient = (id) => {      
    const newList = patients.filter((p) => p.id !== id);
    setPatients(newList);
  };

  return (
    <div>
      <h1>Hospital Patient Manager</h1>
      <PatientForm patients={patients} onAdd={addPatient} onDelete={deletePatient} />
    </div>
  );
}

export default App;