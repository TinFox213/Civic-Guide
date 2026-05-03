import { ElectionStep, QuizQuestion } from './types';

export const ELECTION_STEPS: ElectionStep[] = [
  {
    id: 'registration',
    title: 'Enroll as Voter (Form 6)',
    description: 'Ensure your name is on the electoral roll to get your Voter ID (EPIC). This is the first critical step.',
    date: 'Ongoing',
    status: 'active',
    icon: 'UserPlus',
  },
  {
    id: 'schedule',
    title: 'Election Schedule Announcement',
    description: 'The Election Commission of India (ECI) announces the multi-phase polling dates and Model Code of Conduct.',
    date: 'Pre-Election',
    status: 'upcoming',
    icon: 'FileText',
  },
  {
    id: 'postal',
    title: 'Postal Ballot Request',
    description: 'Available for specific groups like service voters, senior citizens (85+), and persons with disabilities.',
    date: 'After Notification',
    status: 'upcoming',
    icon: 'Mail',
  },
  {
    id: 'polling',
    title: 'Polling Day',
    description: 'Cast your vote at your designated polling booth using the Electronic Voting Machine (EVM) & VVPAT.',
    date: 'Election Day',
    status: 'upcoming',
    icon: 'CheckCircle',
  },
  {
    id: 'results',
    title: 'Counting & Results',
    description: 'EVMs are unsealed and votes are counted under strict supervision to legally declare winners.',
    date: 'Post-Election',
    status: 'upcoming',
    icon: 'Users',
  },
];

export const CIVIC_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    question: "What is the primary official document designed specifically to prove your identity at the polling booth in India?",
    options: ["Aadhar Card ONLY", "EPIC (Voter ID Card)", "Driving License ONLY", "Electricity Bill"],
    correctAnswer: 1,
    explanation: "EPIC (Elector's Photo Identity Card) is specifically issued by the ECI for voting, though other IDs are sometimes permitted."
  },
  {
    id: 'q2',
    question: "Which constitutional body is responsible for conducting free and fair elections in India?",
    options: ["The Supreme Court", "The Parliament", "Election Commission of India (ECI)", "The President of India"],
    correctAnswer: 2,
    explanation: "The Election Commission of India is an autonomous constitutional authority responsible for administering election processes."
  },
  {
    id: 'q3',
    question: "How often are the Lok Sabha (General) elections typically held in India?",
    options: ["Every 4 years", "Every 5 years", "Every 6 years", "Every year"],
    correctAnswer: 1,
    explanation: "Lok Sabha elections are held every 5 years unless dissolved earlier."
  }
];

export const SUGGESTED_QUERIES = [
  "How do I apply for a new Voter ID (Form 6)?",
  "What is a VVPAT machine?",
  "How can I find my name on the electoral roll?",
  "What is the Model Code of Conduct?"
];
