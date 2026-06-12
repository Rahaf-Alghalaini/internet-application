import React, { useContext, useEffect } from "react";
import { TracingContext } from "../Context/tracingContext";
import { useParams, useNavigate } from "react-router-dom";

export default function TraceDetailsPage() {
  const { traceId } = useParams(); // ناخد ال id من رابط الصفحة
  const navigate = useNavigate();

  const {
    traceDetails,
    detailsLoading,
    detailsError,
    fetchTraceDetails,
    clearTraceDetails,
  } = useContext(TracingContext);

  useEffect(() => {
    if (traceId) {
      fetchTraceDetails(traceId);
    }

    // نظف البيانات عند الخروج
    return () => clearTraceDetails();
  }, [traceId]);

  if (detailsLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (detailsError) {
    return (
      <div className="text-center text-red-600 font-semibold py-6">
        {detailsError}
      </div>
    );
  }
  if (!detailsLoading && !traceDetails) {
  return (
    <div className="text-center text-gray-600 font-semibold py-6 text-lg">
      لا يوجد تتبع
    </div>
  );
}

  if (!traceDetails) {
    return null;
  }

  const { id, trace_id, user_id, action, metadata, created_at,entity_id } = traceDetails;

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white shadow rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Trace Details</h2>

      <div className="mb-4">
       
      </div>

      <div className="space-y-3">
        <div>
          <strong>ID:</strong> {id}
        </div>
        <div>
          <strong>Trace ID:</strong> {trace_id}
        </div>
            <div>
          <strong>Entity ID:</strong> {entity_id ? entity_id : "غير محدد"}
        </div>
        <div>
          <strong>User ID:</strong> {user_id}
          <button
    onClick={() => navigate(`/users/details/${user_id}`)}
    className="bg-green-600 hover:bg-green-700 text-white text-sm px-3 py-1 rounded-lg transition duration-200 shadow"
  >
   view details user
  </button>
        </div>
        <div>
          <strong>Action:</strong> {action}
        </div>
     
       
        <div>
          <strong>Created At:</strong> {created_at}
        </div>
      </div>
    </div>
  );
}
