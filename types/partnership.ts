export interface SelectOption {
  label: string;
  value: string;
}

export interface PartnershipContent {
  hinge: string;
  question: string;
  questionPlaceholder: string;
  followUpQuestion: string;
  optionalIntro: string;
  timelineOptions: SelectOption[];
  budgetPlaceholder: string;
  sendLabel: string;
  responseExpectation: string;
  alternateContactLine: string;
  confirmation: {
    headline: string;
    body: string;
  };
}
