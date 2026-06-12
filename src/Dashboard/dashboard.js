// Dashboard.js
import { useEffect } from 'react';
import TopBar from "../Components/TopBar";
import SideBar from "../Components/SideBar";
import { useDashboard } from '../Context/DashboardContext';
import "./dashboard.css";

export default function Dashboard() {
  const { 
    dashboardStats, 
    statsLoading, 
    statsError, 
    fetchDashboardStats 
  } = useDashboard();

  useEffect(() => {
    fetchDashboardStats();
  }, [fetchDashboardStats]);

  const formatNumber = (num) => {
    return num?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") || "0";
  };

  const calculatePercentage = (part, total) => {
    if (!total || total === 0) return 0;
    return Math.round((part / total) * 100);
  };

  return (
    <div className="background-container">
      <div className="dashboard-container">
        <SideBar />
        <div className="main-content">
          {/* <TopBar /> */}
          
      
            
            {statsError && (
              <div className="error-message">
                <p>{statsError}</p>
                <button onClick={fetchDashboardStats} className="retry-btn">
                  إعادة المحاولة
                </button>
              </div>
            )}

            {statsLoading ? (
              <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>جاري تحميل الإحصائيات...</p>
              </div>
            ) : (
              <>
                {/* بطاقات الإحصائيات */}
                <div className="stats-grid">
                  <div className="stat-card total-operations">
                    <div className="stat-icon">
                      <span>📊</span>
                    </div>
                    <div className="stat-content">
                      <h3>total operations</h3>
                      <p className="stat-number">{formatNumber(dashboardStats.total_operations)}</p>
                      <p className="stat-description">إجمالي العمليات المنفذة</p>
                    </div>
                  </div>

                  <div className="stat-card success-operations">
                    <div className="stat-icon">
                      <span>✅</span>
                    </div>
                    <div className="stat-content">
                      <h3>operations success</h3>
                      <p className="stat-number">{formatNumber(dashboardStats.success_operations)}</p>
                      <div className="stat-percentage">
                        <span>
                          {calculatePercentage(dashboardStats.success_operations, dashboardStats.total_operations)}%
                        </span>
                        <span>success percent</span>
                      </div>
                    </div>
                  </div>

                  <div className="stat-card error-operations">
                    <div className="stat-icon">
                      <span>❌</span>
                    </div>
                    <div className="stat-content">
                      <h3>failed operations</h3>
                      <p className="stat-number">{formatNumber(dashboardStats.error_operations)}</p>
                      <div className="stat-percentage">
                        <span>
                          {calculatePercentage(dashboardStats.error_operations, dashboardStats.total_operations)}%
                        </span>
                        <span>failed percent</span>
                      </div>
                    </div>
                  </div>

                  <div className="stat-card average-duration">
                    <div className="stat-icon">
                      <span>⏱️</span>
                    </div>
                    <div className="stat-content">
                      <h3>duration average</h3>
                      <p className="stat-number">{formatNumber(dashboardStats.average_duration)}</p>
                      <p className="stat-description">mll.s</p>
                    </div>
                  </div>
                </div>

                {/* مخططات ومعلومات إضافية */}
                <div className="charts-grid">
                  <div className="chart-card">
                    <h3>plans operations</h3>
                    <div className="chart-container">
                      <div className="chart-bar">
                        <div 
                          className="bar-success" 
                          style={{ 
                            width: `${calculatePercentage(dashboardStats.success_operations, dashboardStats.total_operations)}%` 
                          }}
                        >
                          <span>success</span>
                        </div>
                        <div 
                          className="bar-error" 
                          style={{ 
                            width: `${calculatePercentage(dashboardStats.error_operations, dashboardStats.total_operations)}%` 
                          }}
                        >
                          <span>failed</span>
                        </div>
                      </div>
                      <div className="chart-legend">
                        <div className="legend-item">
                          <span className="legend-color success"></span>
                          <span>success operations({dashboardStats.success_operations})</span>
                        </div>
                        <div className="legend-item">
                          <span className="legend-color error"></span>
                          <span>failed operations({dashboardStats.error_operations})</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="info-card">
                    <h3>Performance summary</h3>
                    <div className="info-content">
                      <div className="info-item">
                        <span>total operations</span>
                        <span>{formatNumber(dashboardStats.total_operations)}</span>
                      </div>
                      <div className="info-item">
                        <span>success average</span>
                        <span>{calculatePercentage(dashboardStats.success_operations, dashboardStats.total_operations)}%</span>
                      </div>
                      <div className="info-item">
                        <span>failed average</span>
                        <span>{calculatePercentage(dashboardStats.error_operations, dashboardStats.total_operations)}%</span>
                      </div>
                      <div className="info-item">
                        <span>Average execution time</span>
                        <span>{formatNumber(dashboardStats.average_duration)} mll.s</span>
                      </div>
                      <div className="info-item">
                        <span>System efficiency</span>
                        <span className={`efficiency ${calculatePercentage(dashboardStats.success_operations, dashboardStats.total_operations) > 80 ? 'high' : 'medium'}`}>
                          {calculatePercentage(dashboardStats.success_operations, dashboardStats.total_operations) > 80 ? 'عالية' : 'متوسطة'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

              
              </>
            )}
          </div>
        </div>
      </div>
  
  );
}