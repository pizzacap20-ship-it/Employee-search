import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Form, FormGroup } from "react-bootstrap";
import { useState, useEffect } from "react";

async function FetchEmployeeSearch(searchTerm) {
  const response = await fetch(
    `https://employees-three.vercel.app/employees/search/${searchTerm}`
  );
  // if responses search fail
  if (!response.ok) {
    throw new Error(`HTTP error!`);
  }
  const data = await response.json();
  return data;
}

function Name({ result }) {
  // if the result array is empty, message would be "No employees found"

  return (
    <ul>
      {result.map((employee) => {
        // using employee.id for the key
        return (
          <li key={employee.id}>
            {employee.name} - {employee.department}
          </li>
        );
      })}
    </ul>
  );
}

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState([]);

  useEffect(() => {
    if (searchTerm) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLoading(true);
      FetchEmployeeSearch(searchTerm)
        .then((data) => setResult(data))
        .catch((error) => console.log(error))
        .finally(() => setLoading(false));
    }
  }, [searchTerm]);

  const handleInput = (event) => {
    setSearchTerm(event.target.value);
  };
  return (
    <Container>
      <h1 className="my-3">🔍 Employee Search</h1>
      <FormGroup className="mb-3">
        <Form.Control
          type="name"
          value={searchTerm}
          onChange={handleInput}
          placeholder="Type a name"
        />
      </FormGroup>
      <FormGroup className="mb-3">
        {loading && <p>No employee found</p>}
        {<Name result={result} />}
      </FormGroup>
    </Container>
  );
}
