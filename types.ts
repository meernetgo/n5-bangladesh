
export interface StudyItem {
  id: string;
  jp: string;
  pronunciation: string;
  meaning: string;
  category: StudyCategory;
  subCategory?: string;
}

export enum StudyCategory {
  GREETINGS = 'সম্ভাষণ (Greetings)',
  VOCABULARY = 'শব্দার্থ (Vocabulary)',
  VERBS = 'ক্রিয়াপদ (Verbs)',
  ADJECTIVES = 'বিশেষণ (Adjectives)',
  KANJI = 'কাঞ্জি (Kanji)',
  GRAMMAR = 'গ্রামার (Grammar)'
}

export interface GrammarRule {
  title: string;
  particle?: string;
  explanation: string;
  example: {
    jp: string;
    bn: string;
  };
}
