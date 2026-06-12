import React, { useContext, useEffect } from "react";
import { TracingContext } from "../Context/tracingContext";
import { useParams, useNavigate } from "react-router-dom";

export default function TraceErrorDetailsPage() {
  const { traceId } = useParams();
  const navigate = useNavigate();

  const {
    errorDetails,
    errorDetailsLoading,
    errorDetailsError,
    fetchErrorDetails,
    clearErrorDetails,
  } = useContext(TracingContext);

  useEffect(() => {
    if (traceId) {
      fetchErrorDetails(traceId);
    }

    return () => clearErrorDetails();
  }, [traceId]);

  if (errorDetailsLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  }

  if (errorDetailsError) {
    return (
      <div className="text-center text-red-600 font-semibold py-6">
        {errorDetailsError}
      </div>
    );
  }
    if (!errorDetailsLoading && !errorDetails) {
    return (
      <div className="text-center text-gray-600 font-semibold py-6 text-lg">
        لا يوجد خطأ تتبع
      </div>
    );
  }

  if (!errorDetails) return null;

  const { id, trace_id, exception, message, file, line, created_at } = errorDetails;

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white shadow rounded-lg">
      <h2 className="text-2xl font-bold mb-4 text-red-600">Trace Error Details</h2>

      <div className="mb-4">
       
      </div>

      <div className="space-y-3">
        <div><strong>ID:</strong> {id}</div>
        <div><strong>Trace ID:</strong> {trace_id}</div>
        <div><strong>Exception:</strong> {exception}</div>
        <div>
          <strong>Message:</strong>
          <div className="bg-gray-100 p-2 rounded text-gray-800 whitespace-pre-wrap">
            {message}
          </div>
        </div>
        <div><strong>File:</strong> {file}</div>
        <div><strong>Line:</strong> {line}</div>
        <div><strong>Created At:</strong> {created_at}</div>
      </div>
    </div>
  );
}
