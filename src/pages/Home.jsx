import React, { useState } from 'react';
import jobs from '../data/jobs';
import JobCard from '../components/JobCard';

function Home() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  const saveBookmarks = (newBookmarks) => {
    setBookmarks(newBookmarks);
    localStorage.setItem('bookmarks', JSON.stringify(newBookmarks));
  };

  const filteredJobs = jobs.filter((job) => {
    const matchSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'All' || job.role === roleFilter;
    const matchLocation =
      locationFilter === 'All' || job.location === locationFilter;
    return matchSearch && matchRole && matchLocation;
  });

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Find Your Dream Job 🚀</h2>

      <input
        type="text"
        placeholder="Search by job title or company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      <div style={styles.filters}>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          style={styles.select}
        >
          <option value="All">All Roles</option>
          <option value="Developer">Developer</option>
          <option value="Designer">Designer</option>
          <option value="Analyst">Analyst</option>
          <option value="HR">HR</option>
        </select>

        <select
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          style={styles.select}
        >
          <option value="All">All Locations</option>
          <option value="Chennai">Chennai</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Coimbatore">Coimbatore</option>
          <option value="Hyderabad">Hyderabad</option>
        </select>
      </div>

      <div style={styles.grid}>
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              bookmarks={bookmarks}
              setBookmarks={saveBookmarks}
            />
          ))
        ) : (
          <p style={styles.noResult}>No jobs found! 😔</p>
        )}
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
  heading: {
    textAlign: 'center',
    color: '#2c3e50',
    fontSize: '28px',
    marginBottom: '20px',
  },
  search: {
    display: 'block',
    width: '50%',
    margin: '0 auto 20px auto',
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '16px',
  },
  filters: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    marginBottom: '30px',
  },
  select: {
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '16px',
    cursor: 'pointer',
  },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  noResult: {
    textAlign: 'center',
    fontSize: '18px',
    color: '#e74c3c',
  },
};

export default Home;