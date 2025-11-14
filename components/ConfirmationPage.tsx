
import React from 'react';
import type { SubmittedData } from '../types';
import { SURVEY_QUESTIONS, RATING_LABELS } from '../constants';

interface ConfirmationPageProps {
  submittedData: SubmittedData;
  onNewSurvey: () => void;
}

const CheckCircleIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);


export const ConfirmationPage: React.FC<ConfirmationPageProps> = ({ submittedData, onNewSurvey }) => {
  return (
    <div className="text-center animate-fade-in">
      <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
      <h2 className="text-2xl font-bold text-slate-800">Obrigado por sua avaliação!</h2>
      <p className="text-slate-600 mt-2 mb-6">Sua resposta foi registrada anonimamente com sucesso.</p>
      
      <div className="text-left bg-slate-50 border border-slate-200 rounded-lg p-4 my-6">
        <h3 className="font-semibold mb-3 text-slate-700">Resumo da sua Avaliação</h3>
        <p className="text-sm text-slate-500 mb-4">
          Registrado em: {submittedData.timestamp.toLocaleDateString('pt-BR')} às {submittedData.timestamp.toLocaleTimeString('pt-BR')}
        </p>
        <ul className="space-y-3">
          {SURVEY_QUESTIONS.map(q => (
            <li key={q.id} className="flex justify-between items-center text-sm">
              <span className="text-slate-600">{q.title}</span>
              <span className="font-bold text-blue-600 bg-blue-100 px-2 py-1 rounded">
                {submittedData.answers[q.id]} - {RATING_LABELS[submittedData.answers[q.id]]}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={onNewSurvey}
        className="w-full bg-slate-600 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 hover:bg-slate-700"
      >
        Responder Nova Pesquisa
      </button>
    </div>
  );
};
