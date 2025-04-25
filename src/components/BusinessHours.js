import React from 'react';

const BusinessHours = ({ address }) => {
  return (
    <div>
       <BusinessHours
        hours={{
          Monday: '9am - 6pm',
          Tuesday: '9am - 6pm',
          Wednesday: '9am - 6pm',
          Thursday: '9am - 6pm',
          Friday: '9am - 6pm',
          Saturday: '10am - 4pm',
          Sunday: 'Closed',
        }}
      />

    </div>
  );
};

export default BusinessHours;
