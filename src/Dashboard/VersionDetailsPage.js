// VersionDetailsPage.js
import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCitizen } from '../Context/CitizenContext';
import './ComplaintsPage.css';

const VersionDetailsPage = () => {
  const { complaintId, versionNumber } = useParams();
  const navigate = useNavigate();
  const { 
    versionDetails,
    versionDetailsLoading,
    versionDetailsError,
    fetchVersionDetails,
    clearVersionDetails
  } = useCitizen();

  useEffect(() => {
    if (complaintId && versionNumber) {
      fetchVersionDetails(complaintId, versionNumber).catch(error => {
        console.error("Error fetching version details:", error);
      });
    }
    
    return () => {
      clearVersionDetails();
    };
  }, [complaintId, versionNumber]);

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
      'update': 'تحديث',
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
    if (complaintId && versionNumber) {
      fetchVersionDetails(complaintId, versionNumber).catch(error => {
        console.error("Error retrying:", error);
      });
    }
  };

  if (versionDetailsLoading) {
    return (
      <div className="complaints-container">
        <div className="loading-spinner-large"></div>
        <p>جاري تحميل تفاصيل النسخة...</p>
      </div>
    );
  }

  // استخراج البيانات من الهيكل
  const versionData = versionDetails?.data || versionDetails;
  const actionType = versionDetails?.action_type || versionData?.action_type;
  const createdAt = versionDetails?.created_at || versionData?.created_at;
  const userId = versionDetails?.user_id || versionData?.user_id;
  const version = versionDetails?.version || versionNumber;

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
          <h1>complaint details</h1>
        </div>
        
        <div style={{
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          padding: '10px 15px',
          borderRadius: '5px',
          marginTop: '10px'
        }}>
          <p style={{ margin: 0, fontSize: '16px' }}>
            <strong>complaint:</strong> #{complaintId} | <strong>version:</strong> #{version}
          </p>
        </div>
      </div>

      {versionDetailsError && (
        <div style={{
          backgroundColor: '#fed7d7',
          color: '#c53030',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '20px',
          borderRight: '5px solid #fc8181'
        }}>
          <p style={{ margin: '0 0 10px 0' }}>{versionDetailsError}</p>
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

      {!versionDetails && !versionDetailsLoading && !versionDetailsError ? (
        <div style={{
          textAlign: 'center',
          padding: '40px 20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '10px',
          border: '2px dashed #dee2e6'
        }}>
          <p style={{ color: '#6c757d', fontSize: '18px' }}>لا توجد تفاصيل لهذه النسخة</p>
        </div>
      ) : versionDetails && (
        <div className="complaints-list">
          <div className="complaint-card">
            <div className="complaint-header">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                <h3 style={{ margin: 0, fontSize: '20px' }}>
                  {versionData?.title || 'بدون عنوان'}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span 
                    style={{
                      backgroundColor: getActionColor(actionType),
                      color: 'white',
                      padding: '8px 15px',
                      borderRadius: '15px',
                      fontSize: '14px',
                      fontWeight: 'bold'
                    }}
                  >
                    {getActionTypeArabic(actionType)}
                  </span>
                  <span style={{
                    backgroundColor: '#8b5cf6',
                    color: 'white',
                    padding: '8px 15px',
                    borderRadius: '15px',
                    fontSize: '14px',
                    fontWeight: 'bold'
                  }}>
                    النسخة: {version}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="complaint-details">
              <p className="complaint-description" style={{ fontSize: '16px', lineHeight: '1.6' }}>
                {versionData?.description || 'لا يوجد وصف'}
              </p>
              
              <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '2px solid #e0e0e0' }}>
                <h4 style={{ marginBottom: '15px', color: '#333' }}>version information</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                    <div>
                      <strong style={{ color: '#666' }}>created date:</strong>
                      <p style={{ margin: '5px 0 0 0' }}>{formatDate(createdAt)}</p>
                    </div>
                    {userId && (
                      <div>
                        <strong style={{ color: '#666' }}>userid: {userId}</strong>
                      
                      </div>
                    )}
                  </div>
                  
                  {versionData?.government_agencie_id && (
                    <div>
                      <strong style={{ color: '#666' }}>governmentAgencies</strong>
                      <p style={{ margin: '5px 0 0 0' }}>{versionData.government_agencie_id}</p>
                    </div>
                  )}
                  
             
                </div>
              </div>

              <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#e9ecef',
                borderRadius: '10px',
                textAlign: 'center'
              }}>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '30px' }}>
                  <span style={{ fontSize: '14px' }}>
                    <strong>complaint id:</strong> {complaintId}
                  </span>
                  <span style={{ fontSize: '14px' }}>
                    <strong>complaint number:</strong> {version}
                  </span>
                  {versionData?.id && (
                    <span style={{ fontSize: '14px' }}>
                      <strong>record id:</strong> {versionData.id}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

     
    </div>
  );
};

export default VersionDetailsPage;