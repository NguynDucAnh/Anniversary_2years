export type QuestionChoice = {
  id: string;
  label: string;
  response: string;
};

export type InteractiveQuestion = {
  id: string;
  memoryId: string;
  prompt: string;
  choices: QuestionChoice[];
};

export type QuestionContent = {
  questions: InteractiveQuestion[];
};
