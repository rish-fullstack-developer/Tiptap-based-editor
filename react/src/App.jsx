import { useState, useRef } from 'react';
import DocumentEditor from './components/DocumentEditor';
import { useReactToPrint } from 'react-to-print';
import './App.css';

function App() {
  const [content, setContent] = useState('');
  const editorRef = useRef(null);
  
  const handlePrint = useReactToPrint({
    content: () => editorRef.current?.contentElement,
    documentTitle: 'TipTap Document',
    removeAfterPrint: true,
    pageStyle: `
      @page {
        size: A4;
        margin: 0;
      }
      @media print {
        body {
          margin: 0;
          padding: 0;
        }
      }
    `,
  });

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-900">TipTap Document Editor</h1>
          <div className="space-x-2">
            <button 
              onClick={handlePrint} 
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Print / Export PDF
            </button>
          </div>
        </div>
      </header>
      
      <main className="flex-grow flex justify-center py-6 px-4 sm:px-6 lg:px-8 overflow-auto">
        <div className="w-full max-w-5xl">
          <DocumentEditor 
            ref={editorRef} 
            onChange={(newContent) => setContent(newContent)} 
          />
        </div>
      </main>
      
      <footer className="bg-white border-t border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-center text-gray-500">
            A4 document editor with page boundaries, headers/footers, and page breaks
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;