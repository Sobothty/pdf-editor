"use client";

import PDFEdit from "@/components/pdf/PDFEdit";
import PDFViewer from "@/components/pdf/PDFView";
import React, { useState } from "react";

const Home = () => {
  const [pdfUrl, setPdfUrl] = useState<string>("");

  // Sample PDF URLs for testing
  const samplePDFs = [
    "http://localhost:9000/docuhub/06a558b2-eb2b-4f4f-8ffd-2ccc4a8ca9e5_html_tutorial.pdf",
  ];

  return (
    <div className="min-h-screen bg-gray-800 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8">
          My PDF Viewer App
        </h1>

        {/* PDF URL Input */}
        <div className="mb-8 p-6 bg-gray-700 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Load PDF from URL</h2>

          <div className="space-y-4">
            <input
              type="url"
              value={pdfUrl}
              onChange={(e) => setPdfUrl(e.target.value)}
              placeholder="Enter PDF URL here..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />

            <div className="flex gap-2 flex-wrap">
              <span className="text-sm text-gray-600">Quick test:</span>
              {samplePDFs.map((url, index) => (
                <button
                  key={index}
                  onClick={() => setPdfUrl(url)}
                  className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                >
                  Sample PDF {index + 1}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="bg-gray-700 rounded-lg shadow">
          <PDFEdit pdfUri={pdfUrl} />
        </div>
      </div>
      <div>
        <PDFViewer pdfUri={pdfUrl} />
      </div>
    </div>
  );
};

export default Home;
