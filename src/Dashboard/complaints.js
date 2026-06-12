// ComplaintsPage.js
import  { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCitizen } from '../Context/CitizenContext';

import './ComplaintsPage.css';

const ComplaintsPage = () => {
  const { complaints, loading, error, fetchComplaints } = useCitizen();
  const navigate = useNavigate();
  const [filteredComplaints, setFilteredComplaints] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    fetchComplaints();
  }, [fetchComplaints]);

  useEffect(() => {
    if (filterStatus === 'all') {
      setFilteredComplaints(complaints);
    } else {
      setFilteredComplaints(complaints.filter(complaint => complaint.status === filterStatus));
    }
  }, [complaints, filterStatus]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return '#ffc107';
      case 'In Progress': return '#17a2b8';
      case 'Resolved': return '#28a745';
      case 'Rejected': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'Pending': return 'pending';
      case 'In Progress': return 'progress';
      case 'Resolved': return 'solved';
      case 'Rejected': return 'reject';
      default: return status;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('ar-SY');
  };

  const handleViewVersions = (complaintId, e) => {
    e.stopPropagation();
    navigate(`/complaints/${complaintId}/versions`);
  };

  if (loading) {
    return (
      <div className="complaints-container">
        <div className="loading-spinner-large"></div>
        <p>loading...</p>
      </div>
    );
  }

  return (
    <div className="complaints-container">
      <div className="complaints-header">
        <h1>ComplaintsList</h1>
      </div>

  

      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={fetchComplaints} className="retry-btn">
            إعادة المحاولة
          </button>
        </div>
      )}

      {filteredComplaints.length === 0 && !loading ? (
        <div className="no-complaints">
          <p>لا توجد شكاوى</p>
        </div>
      ) : (
        <div className="complaints-list">
          {filteredComplaints.map((complaint) => (
            <div key={complaint.id} className="complaint-card">
              <div className="complaint-header">
                <h3>{complaint.title}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(complaint.status) }}
                  >
                    {getStatusText(complaint.status)}
                  </span>
                  <button 
                    onClick={(e) => handleViewVersions(complaint.id, e)}
                    className="versions-btn"
                    style={{
                      background: 'linear-gradient(135deg, #9bbb9eff 0%, #c3bcc9ff 100%)',
                      color: 'white',
                      border: 'none',
                      padding: '6px 12px',
                      borderRadius: '15px',
                      cursor: 'pointer',
                      fontSize: '0.8rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontWeight: 'bold',
                      transition: 'all 0.3s',
                      boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.3)';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)';
                    }}
                  >
                    <span style={{ fontSize: '1rem' }}>📋</span> 
                    <span>view version</span>
                  </button>
                </div>
              </div>
              
              <div className="complaint-details">
                <p className="complaint-description">{complaint.description}</p>
                
                {complaint.note && (
                  <div className="complaint-note">
                    <strong>Note</strong>
                    <p>{complaint.note}</p>
                  </div>
                )}

                <div className="complaint-meta">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                      <span>complaint id: {complaint.id}</span>
                      <span>created date: {formatDate(complaint.created_at)}</span>
                    </div>
                   
                  </div>
                </div>

                {complaint.locked_by && (
                  <div className="lock-info">
                    <small>{complaint.locked_by}</small>
                    {complaint.lock_expires_at && (
                      <small>تنتهي في: {formatDate(complaint.lock_expires_at)}</small>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ComplaintsPage;