import React, { useState } from 'react';
import FortuneForm from './components/FortuneForm';
import FortuneResult from './components/FortuneResult';

function App() {
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleFortuneRequest = async (formData) => {
    setIsLoading(true);
    setErrorMessage('');
    
    try {
      // In dev with Docker, we point to localhost:8232. 
      // In production, this would be relative or configured via env.
      const response = await fetch('http://localhost:8232/chat.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '测算服务暂时不可用，请稍后再试。');
      }

      setResult(data.result);
    } catch (error) {
      console.error('Fortune Error:', error);
      setErrorMessage(error.message || '网络连接失败，请检查您的网络。');
      // Auto-dismiss error after 3 seconds
      setTimeout(() => setErrorMessage(''), 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const resetFortune = () => {
    setResult(null);
    setErrorMessage('');
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#0f172a] to-black flex items-center justify-center p-4 font-sans">
      
      {/* Background Decor */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="w-full relative z-10">
        
        {/* Error Toast */}
        {errorMessage && (
          <div className="fixed top-6 left-1/2 transform -translate-x-1/2 px-6 py-3 bg-red-500/90 backdrop-blur text-white rounded-full shadow-lg z-50 animate-bounce">
            ⚠️ {errorMessage}
          </div>
        )}

        {result ? (
          <FortuneResult result={result} onReset={resetFortune} />
        ) : (
          <FortuneForm onSubmit={handleFortuneRequest} isLoading={isLoading} />
        )}

        <footer className="mt-12 text-center text-slate-600 text-sm">
          <p>© 2024 AI 命理大师 | 仅供娱乐</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
