// ComplaintsVersionsPage.js
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCitizen } from '../Context/CitizenContext';
import './ComplaintsPage.css';

const ComplaintsVersionsPage = () => {
  const { complaintId } = useParams();
  const navigate = useNavigate();
  const { 
    versions, 
    versionsLoading, 
    versionsError, 
    fetchComplaintVersions,
    clearVersions,
    complaints 
  } = useCitizen();
  
  const [complaintDetails, setComplaintDetails] = useState(null);

  useEffect(() => {
    if (complaintId) {
      fetchComplaintVersions(complaintId).catch(error => {
        console.error("Error fetching versions:", error);
      });
    }
    
    // البحث عن تفاصيل الشكوى الأصلية
    if (complaints.length > 0) {
      const complaint = complaints.find(c => c.id === parseInt(complaintId));
      setComplaintDetails(complaint);
    }
    
    return () => {
      clearVersions();
    };
  }, [complaintId]);

  const formatDate = (dateString) => {
    if (!dateString) return 'غير محدد';
    try {
      return new Date(dateString).toLocaleDateString('ar-SY', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return dateString;
    }
  };

  const getActionTypeArabic = (type) => {
    const types = {
      'create': 'إنشاء',
    
      'delete': 'حذف',
      'Create': 'إنشاء',
      'Update': 'تحديث',
      'Delete': 'حذف'
    };
    return types[type] || type;
  };

  const getActionColor = (type) => {
    const colors = {
      'create': '#28a745',
      'update': '#17a2b8',
      'delete': '#dc3545',
      'Create': '#28a745',
      'Update': '#17a2b8',
      'Delete': '#dc3545'
    };
    return colors[type] || '#6c757d';
  };

  const handleRetry = () => {
    if (complaintId) {
      fetchComplaintVersions(complaintId).catch(error => {
        console.error("Error retrying:", error);
      });
    }
  };

  const handleViewDetails = (versionNumber) => {
    navigate(`/complaints/${complaintId}/versions/${versionNumber}`);
  };

  if (versionsLoading) {
    return (
      <div className="complaints-container">
        <div className="loading-spinner-large"></div>
        <p>جاري تحميل النسخ...</p>
      </div>
    );
  }

  return (
    <div className="complaints-container">
      <div className="complaints-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <button 
            onClick={() => navigate(-1)} 
            className="back-btn"
            style={{
              background: 'none',
              border: 'none',
              color: '#007bff',
              fontSize: '20px',
              cursor: 'pointer',
              padding: '5px'
            }}
          >
            ←
          </button>
          <h1>version copy</h1>
        </div>
        
        {complaintDetails && (
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            padding: '10px 15px',
            borderRadius: '5px',
            marginTop: '10px'
          }}>
            <p style={{ margin: 0, fontSize: '16px' }}>


              <strong>Original complaint: </strong> {complaintDetails.title || `#${complaintId}`}
            </p>
          </div>
        )}
      </div>

      <div style={{
        backgroundColor: '#4facfe',
        color: 'white',
        padding: '20px',
        borderRadius: '10px',
        marginBottom: '20px',
        textAlign: 'center'
      }}>
        <h3 style={{ margin: 0 }}>version total number</h3>
        <p style={{ fontSize: '40px', margin: '10px 0 0 0', fontWeight: 'bold' }}>
          {versions.length}
        </p>
      </div>

      {versionsError && (
        <div style={{
          backgroundColor: '#fed7d7',
          color: '#c53030',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '20px',
          borderRight: '5px solid #fc8181'
        }}>
          <p style={{ margin: '0 0 10px 0' }}>{versionsError}</p>
          <button 
            onClick={handleRetry}
            style={{
              backgroundColor: '#667eea',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            إعادة المحاولة
          </button>
        </div>
      )}

      {versions.length === 0 && !versionsLoading && !versionsError ? (
        <div style={{
          textAlign: 'center',
          padding: '40px 20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '10px',
          border: '2px dashed #dee2e6'
        }}>
          <p style={{ color: '#6c757d', fontSize: '18px' }}>لا توجد نسخ لهذه الشكوى</p>
        </div>
      ) : (
        <div className="complaints-list">
          {versions.map((version, index) => (
            <div key={version.id || index} className="complaint-card">
              <div className="complaint-header">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                  <h3 style={{ margin: 0, fontSize: '18px' }}>
                    {version.title || 'بدون عنوان'}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span 
                      style={{
                        backgroundColor: getActionColor(version.action_type),
                        color: 'white',
                        padding: '5px 10px',
                        borderRadius: '15px',
                        fontSize: '12px',
                        fontWeight: 'bold'
                      }}
                    >
                      {getActionTypeArabic(version.action_type)}
                    </span>
                    <span style={{
                      backgroundColor: '#8b5cf6',
                      color: 'white',
                      padding: '5px 10px',
                      borderRadius: '15px',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
                 version: {version.version || index + 1}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="complaint-details">
                <p className="complaint-description">
                  {version.description || 'لا يوجد وصف'}
                </p>
                
                <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #e0e0e0' }}>
                  <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '14px', color: '#666' }}>
                      <strong>created date:</strong> {formatDate(version.created_at || version.date)}
                    </span>
                    {version.user_id && (
                      <span style={{ fontSize: '14px', color: '#666' }}>
                        <strong>user id:</strong> {version.user_id}
                      </span>
                    )}
                    {version.government_agencie_id && (
                      <span style={{ fontSize: '14px', color: '#666' }}>
                        <strong>governmentAgencies</strong> {version.government_agencie_id}
                      </span>
                    )}
                  </div>
                </div>

              
                <div style={{
                  marginTop: '15px',
                  padding: '10px',
                  backgroundColor: '#e9ecef',
                  borderRadius: '5px',
                  textAlign: 'center',
                  fontSize: '14px'
                }}>
                  <span>complaint id: {version.complaint_id || complaintId}</span>
                </div>

                {/* زر عرض التفاصيل */}
                <div style={{
                  marginTop: '20px',
                  display: 'flex',
                  justifyContent: 'flex-end'
                }}>
                  <button 
                    onClick={() => handleViewDetails(version.version || index + 1)}
                    style={{
                      backgroundColor: '#28a745',
                      color: 'white',
                      border: 'none',
                      padding: '8px 20px',
                      borderRadius: '25px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: 'bold',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.backgroundColor = '#218838';
                      e.target.style.transform = 'translateY(-2px)';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.backgroundColor = '#28a745';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                 
                    <span>view details </span>
                  </button>
                </div>

                {/* بديل: زر بسيط في الميتاداتا */}
                <div style={{
                  marginTop: '15px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '15px',
                  borderTop: '1px dashed #ddd'
                }}>
                  <span style={{ fontSize: '14px', color: '#666' }}>
                    <strong>id version:</strong> {version.version || index + 1}
                  </span>
                 
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

   
    </div>
  );
};

export default ComplaintsVersionsPage;