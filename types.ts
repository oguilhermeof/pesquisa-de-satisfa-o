
export interface SurveyQuestion {
  id: string;
  title: string;
  description: string;
}

export interface SurveyAnswers {
  [key: string]: number;
}

export interface SubmittedData {
  timestamp: Date;
  answers: SurveyAnswers;
}
