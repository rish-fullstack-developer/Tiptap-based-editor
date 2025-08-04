import React from 'react';

const PageContainer = ({ pageNumber, totalPages, content }) => {
  const today = new Date();
  const formattedDate = today.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div className="page">
      {/* Header with document title */}
      <div className="page-header">
        <div>Document Title</div>
      </div>
      
      {/* Content area that shows the editor content */}
      <div className="page-content">
        <div dangerouslySetInnerHTML={{ __html: content }} />
      </div>
      
      {/* Footer with page number and date */}
      <div className="page-footer">
        <div>{formattedDate}</div>
        <div>Page {pageNumber} of {totalPages}</div>
      </div>
    </div>
  );
};

export default PageContainer;