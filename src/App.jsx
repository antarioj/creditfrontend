import { useState } from 'react';
import InputForm from './components/InputForm';
import Processing from './components/Processing';
import PreviewActions from './components/PreviewActions';
import ErrorBanner from './components/ErrorBanner';
import './App.css';

function App() {
  const [screen, setScreen] = useState('input'); // 'input', 'processing', 'preview'
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  // Replace with your actual n8n webhook URL
  const N8N_WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL || 'YOUR_N8N_WEBHOOK_URL';

  const handleFormSubmit = async ({ formData, files }) => {
    setScreen('processing');
    setError('');

    try {
      // Create FormData to send files
      const submitData = new FormData();

      // Append form fields
      Object.keys(formData).forEach(key => {
        submitData.append(key, formData[key]);
      });

      // Append files
      files.forEach((file, index) => {
        submitData.append(`file${index}`, file);
      });

      // Send to n8n webhook
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        body: submitData,
      });

      if (!response.ok) {
        throw new Error('Failed to process your request. Please try again.');
      }

      const data = await response.json();

      // Expecting backend to return: { letterContent: string, pdfUrl: string }
      setResult({
        letterContent: data.letterContent || data.letter || 'Letter content not available',
        pdfUrl: data.pdfUrl || data.pdf_url || '#'
      });

      setScreen('preview');
    } catch (err) {
      console.error('Error:', err);
      setError('Something went wrong. Please try again or contact support.');
      setScreen('input');
    }
  };

  const handleGoBack = () => {
    setScreen('input');
    setResult(null);
    setError('');
  };

  return (
    <>
      <ErrorBanner message={error} onClose={() => setError('')} />

      {screen === 'input' && <InputForm onSubmit={handleFormSubmit} />}
      {screen === 'processing' && <Processing />}
      {screen === 'preview' && result && (
        <PreviewActions
          letterContent={result.letterContent}
          pdfUrl={result.pdfUrl}
          onGoBack={handleGoBack}
        />
      )}
    </>
  );
}

export default App;
