import React from 'react';

const Location = ({ address }) => {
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

export default Location;
