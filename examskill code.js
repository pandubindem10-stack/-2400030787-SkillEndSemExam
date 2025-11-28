import React, { useReducer } from "react";

const studentsList = [
  { id: 1, name: "Harshith" },
  { id: 2, name: "Bindu" },
  { id: 3, name: "Ravi" }
];

function reducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map(s => s.id === action.id ? { ...s, status: "Present" } : s);
    case "MARK_ABSENT":
      return state.map(s => s.id === action.id ? { ...s, status: "Absent" } : s);
    case "RESET":
      return state.map(s => ({ ...s, status: "-" }));
    default:
      return state;
  }
}

export default function AttendanceApp() {
  const [state, dispatch] = useReducer(reducer, studentsList.map(s => ({ ...s, status: "-" })));

  return (
    <div style={{padding:"20px"}}>
      <h2>Student Attendance Tracker</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {state.map(student => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.status}</td>
              <td>
                <button onClick={() => dispatch({ type:"MARK_PRESENT", id:student.id })}>Present</button>
                <button onClick={() => dispatch({ type:"MARK_ABSENT", id:student.id })}>Absent</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={() => dispatch({ type:"RESET" })} style={{marginTop:"10px"}}>Reset All</button>
    </div>
  );
}