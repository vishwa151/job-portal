import React, { useState } from 'react';
import jobs from '../data/jobs';
import JobCard from '../components/JobCard';

function Bookmarks() {
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  const saveBookmarks = (newBookmarks) => {
    setBookmarks(newBookmarks);
    localStorage.setItem('bookmarks', JSON.stringify(newBookmarks));
  };

  const bookmarkedJobs = jobs.filter((job) => bookmarks.includes(job.id));

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🔖 Saved Jobs</h2>
      {bookmarkedJobs.length > 0 ? (
        <div style={styles.grid}>
          {bookmarkedJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              bookmarks={bookmarks}
              setBookmarks={saveBookmarks}
            />
          ))}
        </div>
      ) : (
        <p style={styles.empty}>No bookmarked jobs yet! Go bookmark some jobs 😊</p>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: '30px',
    backgroundColor: '#f0f4f8',
    minHeight: '100vh',
  },
  heading: {
    textAlign: 'center',
    color: '#2c3e50',
    fontSize: '28px',
    marginBottom: '30px',
  },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  empty: {
    textAlign: 'center',
    fontSize: '18px',
    color: '#e74c3c',
  },
};

export default Bookmarks;