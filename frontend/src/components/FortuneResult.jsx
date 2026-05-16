import React from 'react';

const FortuneResult = ({ result, onReset }) => {
  return (
    <div className="w-full max-w-2xl mx-auto p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl animate-fade-in text-center">
      <div className="mb-6">
        <div className="w-16 h-16 mx-auto bg-gradient-to-tr from-yellow-400 to-purple-600 rounded-full flex items-center justify-center text-3xl shadow-lg shadow-purple-500/40">
          🔮
        </div>
      </div>
      
      <h2 className="text-2xl font-bold text-white mb-6">测算结果</h2>
      
      <div className="text-left bg-slate-900/50 p-6 rounded-xl border border-slate-700 leading-relaxed text-slate-200 tracking-wide font-light whitespace-pre-wrap">
        {result}
      </div>

      <button
        onClick={onReset}
        className="mt-8 px-8 py-3 rounded-xl border border-white/20 hover:bg-white/10 text-white font-medium transition-all duration-300"
      >
        再测一次
      </button>
    </div>
  );
};

export default FortuneResult;
