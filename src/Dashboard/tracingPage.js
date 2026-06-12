import React, { useContext, useEffect, useState } from "react";
import { TracingContext } from "../Context/tracingContext";
import { useNavigate } from "react-router-dom";


export default function TracingPage() {
  const { tracingData, loading, error, fetchTracingData } =
    useContext(TracingContext);

  const [localTracing, setLocalTracing] = useState([]);
    const navigate = useNavigate();



  useEffect(() => {
    fetchTracingData();
  }, []);

  useEffect(() => {
    setLocalTracing(tracingData || []);
  }, [tracingData]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
             <div className="text-blue-600 font-semibold text-lg">loading..</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-600 font-semibold py-6">
        {error}
      </div>
    );
  }

  return (
    <div className=" table-container ">
      {/* Header */}
      <div className="header">
        <h1 className="page-title ">Tracing Log</h1>
       

      </div>

      {/* Tracing Table */}
      <div className="table-container">
        <table className="min-w-full bg-white">
          <thead>
            <tr>
              <th className="py-4 px-6 text-center font-bold text-white border-b">
                #
              </th>
              <th className="py-4 px-6 text-center font-bold text-white border-b">
                Layer
              </th>
              <th className="py-4 px-6 text-center font-bold text-white border-b">
                Span
              </th>
              <th className="py-4 px-6 text-center font-bold text-white border-b">
                Message
              </th>
              <th className="py-4 px-6 text-center font-bold text-white border-b">
                Status
              </th>
              <th className="py-4 px-6 text-center font-bold text-white border-b">
                Duration
              </th>
              <th className="py-4 px-6 text-center font-bold text-white border-b">
                Date
              </th>
               <th className="py-4 px-6 text-center font-bold text-white border-b">
                Procedures
              </th>
            </tr>
          </thead>

        <tbody>
  {localTracing.length > 0 ? (
    localTracing.map((trace, index) => (
      <tr
        key={trace.id || index}
        className="hover:bg-gray-50 transition duration-150 border-b border-gray-200"
      >
        <td className="py-4 px-6 text-center font-semibold">{trace.id}</td>
        <td className="py-4 px-6 text-center text-gray-700 font-medium">{trace.layer}</td>
        <td className="py-4 px-6 text-center text-gray-700 font-medium">{trace.span}</td>
<td className="py-4 px-6 text-center text-gray-600 break-words">{trace.message}</td>

        <td className="py-4 px-6 text-center">
          <span className="px-3 py-1 rounded-full text-sm font-semibold">{trace.status}</span>
        </td>
        <td className="py-4 px-6 text-center text-gray-700 font-medium">{trace.duration} ms</td>
        <td className="py-4 px-6 text-center text-gray-600">
          {new Date(trace.created_at).toLocaleString()}
        </td>
        <td className="py-4 px-6 text-center">
          <button
              onClick={() => {
      if (trace.status === "failed") {
        navigate(`/tracing/error-details/${trace.id}`);
      } else {
        navigate(`/tracing/details/${trace.id}`);
      }
    }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg transition duration-200 shadow"
          >
            التفاصيل
          </button>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="8" className="py-6 text-center text-gray-500">
        لا يوجد سجلات تتبع
      </td>
    </tr>
  )}
</tbody>

        </table>
      </div>
    </div>
  );
}
