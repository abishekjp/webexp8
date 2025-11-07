import 'bootstrap/dist/css/bootstrap.min.css'
import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [result, setResult] = useState([]);
  const [message, setMessage] = useState(null);
  const [studentname, setName] = useState("");
  const [studentregno, setRegno] = useState("");
  const [studentcgpa, setCGPA] = useState("");

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = () => {
    axios.get("http://localhost:7000/api/viewAll")
      .then((res) => setResult(res.data))
      .catch((err) => console.log(err));
  };

  const addStudent = (event) => {
    event.preventDefault();
    axios.post("http://localhost:7000/api/addNew", {
      name: studentname,
      regno: studentregno,
      cgpa: studentcgpa
    })
    .then((res) => {
      setMessage(res.data.status);
      loadStudents();
    });
  };

  const deleteStudent = (id) => {
    axios.post("http://localhost:7000/api/deleteUser", { id })
      .then((res) => {
        setMessage(res.data.status);
        loadStudents();
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="container p-3 mt-4">
      <div className="p-3 card bg-light text-center w-75 mx-auto">
        <h1 className="mb-4">MongoDB + Express + React + Node Demo</h1>
        <form onSubmit={addStudent}>
          <input placeholder="Name" value={studentname} className="form-control mb-3" onChange={(e) => setName(e.target.value)} required />
          <input placeholder="Regno" value={studentregno} className="form-control mb-3" onChange={(e) => setRegno(e.target.value)} required />
          <input placeholder="CGPA" value={studentcgpa} className="form-control mb-3" onChange={(e) => setCGPA(e.target.value)} required />
          <button className="btn btn-primary btn-lg">Add</button>
        </form>
        <div className="text-success mt-4 fs-4">{message && <span>{message}</span>}</div>
        <table className="table table-bordered table-striped mt-3">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Regno</th>
              <th>CGPA</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {result.length === 0 ? (
              <tr><td colSpan="5" align="center">No Students Yet</td></tr>
            ) : (
              result.map((student, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.regno}</td>
                  <td>{student.cgpa}</td>
                  <td>
                    <button className="btn btn-danger" onClick={() => deleteStudent(student._id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
