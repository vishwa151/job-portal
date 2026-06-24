import React from 'react';
import { useNavigate } from 'react-router-dom';

function JobCard({ job, bookmarks, setBookmarks }) {
  const navigate = useNavigate();

  const isBookmarked = bookmarks.includes(job.id);

  const toggleBookmark = (e) => {
    e.stopPropagation();
    if (isBookmarked) {
      setBookmarks(bookmarks.filter((id) => id !== job.id));
    } else {
      setBookmarks([...bookmarks, job.id]);
    }
  };

  return (
    <div style={styles.card} onClick={() => navigate(`/job/${job.id}`)}>
      <div style={styles.header}>
        <h3 style={styles.title}>{job.title}</h3>
        <button onClick={toggleBookmark} style={styles.bookmark}>
          {isBookmarked ? '🔖' : '📌'}
        </button>
      </div>
      <p style={styles.company}>🏢 {job.company}</p>
      <p style={styles.location}>📍 {job.location}</p>
      <p style={styles.type}>⏰ {job.type}</p>
      <div style={styles.skills}>
        {job.skills.map((skill, index) => (
          <span key={index} style={styles.skill}>{skill}</span>
        ))}
      </div>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '10px',
    padding: '20px',
    margin: '10px',
    width: '280px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    margin: 0,
    color: '#2c3e50',
    fontSize: '18px',
  },
  bookmark: {
    background: 'none',
    border: 'none',
    fontSize: '20px',
    cursor: 'pointer',
  },
  company: {
    color: '#7f8c8d',
    margin: '5px 0',
  },
  location: {
    color: '#7f8c8d',
    margin: '5px 0',
  },
  type: {
    color: '#27ae60',
    fontWeight: 'bold',
    margin: '5px 0',
  },
  skills: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px',
    marginTop: '10px',
  },
  skill: {
    backgroundColor: '#3498db',
    color: 'white',
    padding: '3px 8px',
    borderRadius: '20px',
    fontSize: '12px',
  },
};

export default JobCard;