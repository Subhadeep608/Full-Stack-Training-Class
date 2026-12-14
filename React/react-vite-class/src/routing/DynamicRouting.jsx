import { Link, useParams } from "react-router-dom";

export function DynamicRouting() {
  let students = [
    { id: 1, name: "Rahul" },
    { id: 2, name: "Mama" },
    { id: 3, name: "Baba" },
  ];

  return (
    <div style={{ background: "#E7E7E7", padding: "40px" }}>
      <h1>Student List</h1>

      {students.map((student) => (
        <div key={student.id}>
          <h3>{student.name}</h3>
          <Link to={`/student/${student.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

export function StudentDetails() {

    const {id} = useParams();

    return(
        <div>
            <h5>student details</h5>

            <span><b>Student ID:</b>{id}</span>
        </div>
    )
}

