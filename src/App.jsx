import { useState } from 'react'
import './App.css'

function App() {
  const [name,setName]=useState("");
  const [subject,setSubject]=useState("");
  const [mark,setMark]=useState("");
  const [studentData, setStudentData] = useState(null);
  const handleSubmit = () => {
  setStudentData({
    name: name,
    subject: subject,
    mark: mark
  });
  };
  return (
  <div>
  <h1>Student Marks Form</h1>

  <label>Student Name</label>
  <br />
  <input 
  type="text"
  value={name}
  onChange={(e)=>setName(e.target.value)} />
  <p>You typed: {name}</p>
  <br /><br />
  
  
  <label>Subject Name</label>
  <br />
  <input
  type="text"
  value={subject}
  onChange={(e)=>setSubject(e.target.value)} />
  <p>You typed: {subject}</p>
  <br /><br />

  <label>Mark</label>
  <br />
  <input
  type="number"
  value={mark}
  onChange={(e)=>setMark(e.target.value)} />
  <p>You typed: {mark}</p>
  <br /><br />
  

  <button onClick={handleSubmit}>
  Submit
  </button>
  <br/><br/>
  {studentData && (
  <div>
    <h2>Student Details</h2>

    <p>Name: {studentData.name}</p>
    <p>Subject: {studentData.subject}</p>
    <p>Mark: {studentData.mark}</p>
    <p>
      Result: {studentData.mark >= 35 ? "Pass" : "Fail"}
    </p>
  </div>
)}
</div>
  );
}

export default App;