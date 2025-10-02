import './PreviewActions.css';

const PreviewActions = ({ letterContent, pdfUrl, onGoBack }) => {
  return (
    <div className="preview-container">
      <div className="preview-card">
        <h1>Your Credit Repair Letter</h1>
        <p className="subtitle">Review your generated letter below</p>

        <div className="letter-preview">
          <pre>{letterContent}</pre>
        </div>

        <div className="action-buttons">
          <a
            href={pdfUrl}
            download
            className="btn-download"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download PDF
          </a>
          <button onClick={onGoBack} className="btn-edit">
            Go Back & Edit Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default PreviewActions;
