import { useState } from "react";

function PatientForm({ patients, onAdd,onDelete }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [department, setDepartment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const patient = { name, age, department };
    console.log(patient);
    onAdd(patient);
    setName("");
    setAge("");
    setDepartment("");
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Patient Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} />
        <input type="text" placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} />
        <button type="submit">Add Patient</button>
      </form>

      <h2>Patients</h2>
      <ul>
        {patients.map((p, index) => (
          <li key={p.id}>
            {index + 1}. {p.name} | Age: {p.age} | Department: {p.department}
            <button onClick={() => onDelete(p.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default PatientForm;