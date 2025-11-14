
import React, { useState, useMemo } from 'react';
import { Rating } from './Rating';
import { SURVEY_QUESTIONS } from '../constants';
import type { SurveyAnswers } from '../types';

interface SurveyFormProps {
  onSubmit: (answers: SurveyAnswers) => void;
}

export const SurveyForm: React.FC<SurveyFormProps> = ({ onSubmit }) => {
  const initialAnswers = SURVEY_QUESTIONS.reduce((acc, q) => ({ ...acc, [q.id]: 0 }), {});
  const [answers, setAnswers] = useState<SurveyAnswers>(initialAnswers);

  const handleRatingChange = (questionId: string, rating: number) => {
    setAnswers((prevAnswers) => ({
      ...prevAnswers,
      [questionId]: rating,
    }));
  };

  const isFormComplete = useMemo(() => {
    return Object.values(answers).every((rating) => rating > 0);
  }, [answers]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormComplete) {
      onSubmit(answers);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {SURVEY_QUESTIONS.map((question, index) => (
        <div key={question.id} className="border-b border-slate-200 pb-8 last:border-b-0 last:pb-0">
          <h3 className="text-lg font-semibold text-slate-800">{question.title}</h3>
          <p className="text-slate-600 mt-1 mb-4">{question.description}</p>
          <Rating
            count={5}
            value={answers[question.id]}
            onChange={(rating) => handleRatingChange(question.id, rating)}
          />
        </div>
      ))}
      <div className="pt-4">
        <button
          type="submit"
          disabled={!isFormComplete}
          className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed"
        >
          Enviar Respostas
        </button>
      </div>
    </form>
  );
};
