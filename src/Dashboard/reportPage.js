import React, { useContext, useState } from 'react';
import { ReportContext } from '../Context/reportsContext';
import { Alert } from 'react-bootstrap';

const ReportsPage = () => {
    const {
        generating,
        error,
        generateReport
    } = useContext(ReportContext);

    // إنشاء وتنزيل تقرير جديد
    const handleGenerateAndDownloadReport = async () => {
        const result = await generateReport();
        if (result.success) {
            // إذا كان فيه رابط تحميل، نفتحه مباشرة للتحميل
            if (result.download_url) {
                window.open(result.download_url, '_blank');
            }
        } else {
            alert(`فشل في إنشاء التقرير: ${result.error}`);
        }
    };

    return (
        <div className="reports-container p-4 md:p-6">

            {/* Header */}
            <div className="header mb-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                    <div>
                        <h1 className="page-title text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                            التقارير
                        </h1>
                            <button 
                            
                        onClick={handleGenerateAndDownloadReport}
                        disabled={generating}
                        className=" bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-3 text-base md:text-lg"
                        style={{
                            minWidth: '160px',
                            minHeight:'50px',
                            borderRadius: '40px'
                        }}
                    >
                        {generating ? (
                            <>
                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                جاري إنشاء التقرير...
                            </>
                        ) : (
                            <>
                            
                            
                                إنشاء وتحميل التقرير
                            </>
                        )}
                    </button>
                     
                    </div>
                </div>
            </div>

            {error && (
                <Alert variant="danger" className="mb-6 rounded-lg">
                    {error}
                </Alert>
            )}

            {/* Main Content - Simple Button */}
            <div className="flex justify-center items-center min-h-[60vh]">
                <div className="text-center max-w-md mx-auto">
                    <div className="w-24 h-24 mx-auto mb-8 flex items-center justify-center bg-blue-50 rounded-full">
                        <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    </div>
                    
               
                    
                 
                    
                
                    
                   
                </div>
            </div>
        </div>
    );
};

export default ReportsPage;