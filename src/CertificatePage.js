// CertificatePage.js
import React from 'react';
import { useParams } from 'react-router-dom';
import './CertificatePage.css';
import logo from './excerpt-logo.webp'; // <- Save your logo image as excerpt-logo.png in the same folder

const CertificatePage = () => {
  const { regNo } = useParams();

  // Certificate data
  const certificateData = {
    'P19MT23S126041': {
      name: 'MANOJ G',
      fatherName: '',
      regNo: 'P19MT23S126041',
      college: 'East Point College of higher education',
      academicYear: '2025',
      course: 'MCA'
    },
    'P18AJ23S126084': {
      name: 'Manoj R',
      fatherName: 'Rajagopalachar R S',
      regNo: 'P18AJ23S126084',
      college: 'Acharya Institute of Graduate Studies',
      academicYear: '2025',
      course: 'MCA'
    },
    'P18AJ23S126081': {
      name: 'Bindu R',
      fatherName: 'Ramesh L',
      regNo: 'P18AJ23S126081',
      college: 'Acharya Institute of Graduate Studies',
      academicYear: '2025',
      course: 'MCA'
    }
  };

  const data = certificateData[regNo] || {
    name: 'NOT FOUND',
    fatherName: 'NOT FOUND',
    regNo: regNo || 'NOT FOUND',
    college: 'NOT FOUND',
    academicYear: 'NOT FOUND',
    course: 'NOT FOUND'
  };

  return (
    <div className="certificate-wrapper">
      <div className="certificate-header">
        <div className="logo-section">
          <img src={logo} alt="Excerpt Logo" className="company-logo" />
        </div>
        <div className="company-info">
          <h2 className="company-title">EXCERPT TECHNOLOGIES PVTLTD</h2>
          <p className="company-address">
            2nd Floor, B133/1, KSSIDC ITI Estate, Whitefield Road, Mahadevapura Post Bangalore, Karnataka-560048
          </p>
        </div>
      </div>

      <div className="certificate-body">
        <div className="main-content">
          <div className="left-box">
            <h3 className="candidate-name">{data.name}</h3>

            <div className="detail-field">
              <label>Father's Name:</label>
              <input type="text" value={data.fatherName} readOnly />
            </div>

            <div className="detail-field">
              <label>Reg No:</label>
              <input type="text" value={data.regNo} readOnly />
            </div>
          </div>

          <div className="right-box">
            <div className="section-title">
              <i className="fa fa-info-circle"></i> General Information
            </div>

            <table className="info-table">
              <tbody>
                <tr>
                  <td className="label">College name</td>
                  <td className="colon">:</td>
                  <td>{data.college}</td>
                </tr>
                <tr>
                  <td className="label">Academic Year</td>
                  <td className="colon">:</td>
                  <td>{data.academicYear}</td>
                </tr>
                <tr>
                  <td className="label">Course</td>
                  <td className="colon">:</td>
                  <td>{data.course}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <p className="certificate-description">
          "He/she successfully completed their internship at EXCERPT TECHNOLOGIES PVTLTD, demonstrating exceptional dedication
          and skill. Their contributions significantly enriched our projects and team dynamics, showcasing their potential
          for future success in the industry."
        </p>
      </div>
    </div>
  );
};

export default CertificatePage;
