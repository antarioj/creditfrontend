import './Processing.css';

const Processing = () => {
  return (
    <div className="processing-container">
      <div className="processing-card">
        <div className="loader"></div>
        <h2>Processing your request...</h2>
        <p>Extracting documents and generating your letter.</p>
        <p className="subtext">This may take a moment. Please don't close this window.</p>
      </div>
    </div>
  );
};

export default Processing;
