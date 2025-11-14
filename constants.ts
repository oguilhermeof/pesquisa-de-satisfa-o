
import type { SurveyQuestion } from './types';

export const SURVEY_QUESTIONS: SurveyQuestion[] = [
  {
    id: 'clarity',
    title: 'Clareza e simplicidade das informações',
    description: 'As informações sobre os documentos necessários e as taxas foram fornecidas de forma clara e compreensível?',
  },
  {
    id: 'courtesy',
    title: 'Cortesia e Respeito do funcionário',
    description: 'O atendente foi educado, paciente e tratou-o com respeito?',
  },
  {
    id: 'agility',
    title: 'Agilidade e eficiência no atendimento',
    description: 'O seu atendimento foi realizado com agilidade, sem demoras desnecessárias?',
  },
  {
    id: 'competence',
    title: 'Competência técnica e precisão',
    description: 'O funcionário demonstrou conhecimento para solucionar a sua demanda e as informações no documento final estão corretas?',
  },
];

export const RATING_LABELS: { [key: number]: string } = {
  1: 'Muito Ruim',
  2: 'Ruim',
  3: 'Regular',
  4: 'Bom',
  5: 'Muito Bom',
};
