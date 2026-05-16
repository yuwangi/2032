import React, { useState } from 'react';

const FortuneForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    userName: '',
    gender: '男',
    birthDate: '',
    question: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.userName.trim()) newErrors.userName = '请输入您的姓名';
    if (!formData.birthDate) newErrors.birthDate = '请选择您的出生日期';
    if (!formData.question.trim()) newErrors.question = '请填写您想问的问题';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Trigger UI Toast/Notification here if needed, or just inline errors
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="w-full max-w-md mx-auto p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl animate-fade-in-up">
      <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-purple-400 mb-6 text-center">
        AI 命理测算
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* Name Input */}
        <div className="space-y-1">
          <label className="block text-sm font-medium text-slate-300">姓名</label>
          <input
            type="text"
            name="userName"
            value={formData.userName}
            onChange={handleChange}
            placeholder="请输入您的姓名"
            className={`w-full px-4 py-3 rounded-xl bg-slate-800/50 border ${
              errors.userName ? 'border-red-500 focus:border-red-500' : 'border-slate-600 focus:border-purple-400'
            } focus:outline-none transition-all duration-300 text-white placeholder-slate-500`}
          />
          {errors.userName && <p className="text-red-400 text-xs mt-1 animate-pulse">{errors.userName}</p>}
        </div>

        {/* Gender Selection */}
        <div className="space-y-1">
          <label className="block text-sm font-medium text-slate-300">性别</label>
          <div className="flex space-x-4">
            {['男', '女'].map((g) => (
              <label key={g} className="flex-1 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value={g}
                  checked={formData.gender === g}
                  onChange={handleChange}
                  className="hidden"
                />
                <div
                  className={`text-center py-2.5 rounded-xl border transition-all duration-300 ${
                    formData.gender === g
                      ? 'bg-purple-600/30 border-purple-400 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                      : 'bg-slate-800/50 border-slate-600 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  {g}
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Birth Date */}
        <div className="space-y-1">
          <label className="block text-sm font-medium text-slate-300">出生日期</label>
          <input
            type="date"
            name="birthDate"
            value={formData.birthDate}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-xl bg-slate-800/50 border ${
              errors.birthDate ? 'border-red-500' : 'border-slate-600 focus:border-purple-400'
            } focus:outline-none transition-all duration-300 text-white scheme-dark`}
          />
          {errors.birthDate && <p className="text-red-400 text-xs mt-1 animate-pulse">{errors.birthDate}</p>}
        </div>

        {/* Question */}
        <div className="space-y-1">
          <label className="block text-sm font-medium text-slate-300">所求之事</label>
          <textarea
            name="question"
            value={formData.question}
            onChange={handleChange}
            rows="3"
            placeholder="例如：最近事业运势如何？"
            className={`w-full px-4 py-3 rounded-xl bg-slate-800/50 border ${
              errors.question ? 'border-red-500' : 'border-slate-600 focus:border-purple-400'
            } focus:outline-none transition-all duration-300 text-white placeholder-slate-500 resize-none`}
          ></textarea>
          {errors.question && <p className="text-red-400 text-xs mt-1 animate-pulse">{errors.question}</p>}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-lg shadow-lg hover:shadow-purple-500/30 transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              正在测算天机...
            </>
          ) : (
            '开始测算'
          )}
        </button>
      </form>
    </div>
  );
};

export default FortuneForm;
