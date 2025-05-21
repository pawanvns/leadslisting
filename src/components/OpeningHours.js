import React from 'react';
import { Table } from 'react-bootstrap'; // ✅ Add this line if you're using react-bootstrap

const OpeningHours = ({ address, openingHours }) => { // ✅ Add openingHours as a prop
  return (
    <div>
      <h3>Opening Hours</h3>
      <Table striped bordered hover>
        <tbody>
          {Object.entries(openingHours).map(([day, hours]) => (
            <tr key={day}>
              <td><strong>{day}:</strong></td>
              <td>{hours}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default OpeningHours;
