import React from 'react';

const Location = ({ address }) => {
  return (
    <div>
      <h3>Contact This Business</h3>
      <Form>
        <Form.Control type="text" placeholder="Your Name" required className="mb-3" />
        <Form.Control type="email" placeholder="Your Email" required className="mb-3" />
        <Form.Control as="textarea" rows={3} placeholder="Your Message" className="mb-3" />
        <Button type="submit">Send Message</Button>
      </Form>
    </div>
  );
};

export default Location;
