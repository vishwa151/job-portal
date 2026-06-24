import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import jobs from '../data/jobs';

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = jobs.find((j) => j.id === parseInt(id));

  if (!job) {
    return <h2 style={{ textAlign: 'center' }}>Job not found!</h2>;
  }

  return (
    <div style={styles.container}>
      <button onClick={() => navigate(-1)} style={styles.back}>
        ← Back
      </button>
      <div style={styles.card}>
        <h2 style={styles.title}>{job.title}</h2>
        <p style={styles.company}>🏢 {job.company}</p>
        <p style={styles.location}>📍 {job.location}</p>
        <p style={styles.type}>⏰ {job.type}</p>
        <h3 style={styles.subheading}>Job Description</h3>
        <p style={styles.description}>{job.description}</p>
        <h3 style={styles.subheading}>Required Skills</h3>
        <div style={styles.skills}>
          {job.skills.map((skill, index) => (
            <span key={index} style={styles.skill}>
              {skill}
            </span>
          ))}
        </div>
        <button style={styles.apply}>Apply Now 🚀</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '30px',
    backgroundColor: '#f0f4f8',
    minHeight: '100vh',
  },
  back: {
    padding: '10px 20px',
    backgroundColor: '#2c3e50',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    marginBottom: '20px',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '10px',
    padding: '30px',
    maxWidth: '600px',
    margin: '0 auto',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  },
  title: {
    color: '#2c3e50',
    fontSize: '26px',
    marginBottom: '10px',
  },
  company: {
    color: '#7f8c8d',
    fontSize: '16px',
    margin: '5px 0',
  },
  location: {
    color: '#7f8c8d',
    fontSize: '16px',
    margin: '5px 0',
  },
  type: {
    color: '#27ae60',
    fontWeight: 'bold',
    fontSize: '16px',
    margin: '5px 0',
  },
  subheading: {
    color: '#2c3e50',
    marginTop: '20px',
  },
  description: {
    color: '#555',
    lineHeight: '1.6',
  },
  skills: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginTop: '10px',
  },
  skill: {
    backgroundColor: '#3498db',
    color: 'white',
    padding: '5px 12px',
    borderRadius: '20px',
    fontSize: '14px',
  },
  apply: {
    marginTop: '30px',
    padding: '12px 30px',
    backgroundColor: '#27ae60',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '18px',
    cursor: 'pointer',
    width: '100%',
  },
};

export default JobDetails;