import React, { useState, useRef } from 'react';
import html2pdf from 'html2pdf.js';

const About = () => {
  const printRef = useRef();
  const [items, setItems] = useState([
    { name: '', description: '', productNo: '', quantity: '' },
  ]);

  const handleChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const handleRemove = (indexToRemove) => {
    setItems(prevItems => prevItems.filter((_, i) => i !== indexToRemove));
  };

  const handleDownload = () => {
    const element = printRef.current;

    const opt = {
      margin: 1,
      filename: 'quotation.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    };

    html2pdf().from(element).set(opt).save();
  };

  return (
    <div ref={printRef} className="bg-white p-4 border rounded shadow-sm">
      <h4 className="text-center mb-4">Quotation - <strong>STAR UNISAFE</strong></h4>

      {/* Address and Contact Information */}
      <div className="row mb-3">
        <div className="col-md-6">
          <h6>From:</h6>
          <p className="mb-1"><strong>Address:</strong> 26/C B-8, Vihar Phase-3, Delhi-110096</p>
          <p className="mb-1"><strong>Phone:</strong> 9958225001</p>
          <p className="mb-1"><strong>Email:</strong> mt78699@gmail.com</p>
          <p className="mb-1"><strong>GSTIN:</strong> 07BWTPT1227L1ZV</p>
        </div>
        <div className="col-md-6">
          <h6>Bill To:</h6>
          <p><strong>Name:</strong> Cube</p>
          <p><strong>Address:</strong> Sector 63</p>
        </div>
      </div>

      {/* Quotation Details */}
      <div className="row mb-3">
        <div className="col-md-6">
          <p><strong>Quotation No.:</strong> 38659</p>
          <p><strong>Date:</strong> 05/08/2025</p>
          <p><strong>Valid Until:</strong> [Insert Expiry Date]</p>
        </div>
        <div className="col-md-6">
          <p><strong>Quotation By:</strong> Manish Tiwari</p>
          <p><strong>Phone:</strong> 8800405223</p>
          <p><strong>Email:</strong> [Insert Email]</p>
        </div>
      </div>

      {/* Note Section */}
      <div className="mb-3">
        <p><strong>Note:</strong> Thank you for this opportunity. We are pleased to provide this quotation with the best rates and services. Any products purchased from our shop will include <strong>one year of free service</strong>.</p>
      </div>

      {/* Items Table */}
      <h5 className="mt-4 mb-3">Items & Pricing</h5>
      <div className="table-responsive">
        <table className="table table-bordered table-striped align-middle">
          <thead className="table-dark">
            <tr>
              <th>SR. No</th>
              <th>Name</th>
              <th>Description</th>
              <th>Product No</th>
              <th>Quantity</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>
                  <input
                    className="form-control"
                    value={item.name}
                    onChange={e => handleChange(index, 'name', e.target.value)}
                  />
                </td>
                <td>
                  <input
                    className="form-control"
                    value={item.description}
                    onChange={e => handleChange(index, 'description', e.target.value)}
                  />
                </td>
                <td>
                  <input
                    className="form-control"
                    value={item.productNo}
                    onChange={e => handleChange(index, 'productNo', e.target.value)}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    className="form-control"
                    value={item.quantity}
                    onChange={e => handleChange(index, 'quantity', e.target.value)}
                  />
                </td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleRemove(index)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Item Button */}
      <div className="text-end mb-3">
        <button
          className="btn btn-primary"
          onClick={() => setItems([...items, { name: '', description: '', productNo: '', quantity: '' }])}
        >
          + Add Item
        </button>
      </div>

      {/* Terms & Conditions */}
      <div className="row mt-4">
        <div className="col-md-6">
          <h5>Terms & Conditions</h5>
          <ol>
            <li><strong>Warranty & Service:</strong> One-year service, one-year warranty against installation defects.</li>
            <li><strong>Payment Terms:</strong> 50% advance; balance upon installation.</li>
            <li><strong>GST:</strong> 18% extra on the quoted amount.</li>
            <li><strong>Disclaimer:</strong> This quotation is an estimate and not an invoice. Payment is required before dispatch of goods/services.</li>
          </ol>
        </div>
        <div className="col-md-6">
          <p className="mt-5"><strong>Company Seal & Signature</strong></p>
        </div>
      </div>

      {/* Footer Note */}
      <p className="text-center mt-4">
        <strong>Thank you for doing business with us! We look forward to serving you again.</strong>
      </p>

      {/* Download Button */}
      <div className="text-center mt-4">
        <button className="btn btn-success" onClick={handleDownload}>Download PDF</button>
      </div>
    </div>
  );
};

export default About;
