import { useEffect, useState } from "react";

function BowlerTable() {
  const [bowlers, setBowlers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5291/api/bowlers")
      .then((res) => res.json())
      .then((data) => setBowlers(data))
      .catch((error) => console.error("Error fetching bowlers:", error));
  }, []);

  return (
    <table border="1">
      <thead>
        <tr>
          <th>First</th>
          <th>Middle</th>
          <th>Last</th>
          <th>Team</th>
          <th>Address</th>
          <th>City</th>
          <th>State</th>
          <th>Zip</th>
          <th>Phone</th>
        </tr>
      </thead>

      <tbody>
        {bowlers.map((b, index) => (
          <tr key={index}>
            <td>{b.bowlerFirstName}</td>
            <td>{b.bowlerMiddleInit}</td>
            <td>{b.bowlerLastName}</td>
            <td>{b.teamName}</td>
            <td>{b.bowlerAddress}</td>
            <td>{b.bowlerCity}</td>
            <td>{b.bowlerState}</td>
            <td>{b.bowlerZip}</td>
            <td>{b.bowlerPhoneNumber}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default BowlerTable;