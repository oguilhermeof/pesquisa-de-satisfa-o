
import React, { useState } from 'react';
import { SurveyForm } from './components/SurveyForm';
import { ConfirmationPage } from './components/ConfirmationPage';
import type { SurveyAnswers, SubmittedData } from './types';

const App: React.FC = () => {
  const [submittedData, setSubmittedData] = useState<SubmittedData | null>(null);

  const handleSurveySubmit = (answers: SurveyAnswers) => {
    const submission: SubmittedData = {
      timestamp: new Date(),
      answers: answers,
    };
    setSubmittedData(submission);
    // In a real application, you would send this 'submission' object to your backend API.
    console.log('Survey Submitted (anonymous):', submission);
  };

  const handleNewSurvey = () => {
    setSubmittedData(null);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col items-center justify-center p-4">
      <header className="w-full max-w-2xl mx-auto text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-700">Cartório de Registro Civil</h1>
        <p className="text-lg text-slate-500 mt-2">Pesquisa de Satisfação</p>
      </header>
      <main className="w-full max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6 md:p-10">
        {submittedData ? (
          <ConfirmationPage submittedData={submittedData} onNewSurvey={handleNewSurvey} />
        ) : (
          <SurveyForm onSubmit={handleSurveySubmit} />
        )}
      </main>
      <footer className="mt-8 text-center text-slate-400 text-sm">
        <p>A sua opinião é anônima e muito importante para nós.</p>
      </footer>
    </div>
  );
};

export default App;
