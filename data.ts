
import { StudyCategory, StudyItem, GrammarRule } from './types';

export const GREETINGS: StudyItem[] = [
  { id: 'g1', jp: 'おはようございます', pronunciation: 'ওহায়ৌ গোজাইমাস', meaning: 'শুভ সকাল (Good Morning)', category: StudyCategory.GREETINGS },
  { id: 'g2', jp: 'こんにちは', pronunciation: 'কোন্নিচিওয়া', meaning: 'শুভ দুপুর/হ্যালো (Good Afternoon)', category: StudyCategory.GREETINGS },
  { id: 'g3', jp: 'こんばんは', pronunciation: 'কমবানওয়া', meaning: 'শুভ সন্ধ্যা (Good Evening)', category: StudyCategory.GREETINGS },
  { id: 'g4', jp: 'おやすみなさい', pronunciation: 'ওইয়াসুমিনাসাই', meaning: 'শুভ রাত্রি (Good Night)', category: StudyCategory.GREETINGS },
  { id: 'g5', jp: 'ありがとう', pronunciation: 'আরিগাতৌ', meaning: 'ধন্যবাদ', category: StudyCategory.GREETINGS },
  { id: 'g6', jp: 'すみません', pronunciation: 'সুমিমাসেন', meaning: 'মাফ করবেন / শুনুন', category: StudyCategory.GREETINGS },
  { id: 'g7', jp: 'はい', pronunciation: 'হাই', meaning: 'হ্যাঁ', category: StudyCategory.GREETINGS },
  { id: 'g8', jp: 'いいえ', pronunciation: 'ইইয়ে', meaning: 'না', category: StudyCategory.GREETINGS },
  { id: 'g9', jp: 'さようなら', pronunciation: 'সায়ৌনারা', meaning: 'বিদায়', category: StudyCategory.GREETINGS },
];

export const VOCABULARY: StudyItem[] = [
  // Pronouns
  { id: 'p1', jp: '私', subCategory: 'সর্বনাম (Pronouns)', pronunciation: 'ওয়াতাশি', meaning: 'আমি', category: StudyCategory.VOCABULARY },
  { id: 'p2', jp: 'あなた', subCategory: 'সর্বনাম (Pronouns)', pronunciation: 'আনাতা', meaning: 'তুমি/আপনি', category: StudyCategory.VOCABULARY },
  { id: 'p3', jp: '彼', subCategory: 'সর্বনাম (Pronouns)', pronunciation: 'কারে', meaning: 'সে (পুরুষ)', category: StudyCategory.VOCABULARY },
  { id: 'p4', jp: '彼女', subCategory: 'সর্বনাম (Pronouns)', pronunciation: 'কানোজো', meaning: 'সে (নারী)', category: StudyCategory.VOCABULARY },
  { id: 'p5', jp: '先生', subCategory: 'সর্বনাম (Pronouns)', pronunciation: 'সেনসেই', meaning: 'শিক্ষক', category: StudyCategory.VOCABULARY },
  { id: 'p6', jp: '学生', subCategory: 'সর্বনাম (Pronouns)', pronunciation: 'গাকুসেই', meaning: 'ছাত্র', category: StudyCategory.VOCABULARY },
  // Demonstratives
  { id: 'd1', jp: 'これ', subCategory: 'নির্দেশক (Demonstratives)', pronunciation: 'কোরে', meaning: 'এইটা (কাছে)', category: StudyCategory.VOCABULARY },
  { id: 'd2', jp: 'それ', subCategory: 'নির্দেশক (Demonstratives)', pronunciation: 'সরে', meaning: 'ওইটা (একটু দূরে)', category: StudyCategory.VOCABULARY },
  { id: 'd3', jp: 'あれ', subCategory: 'নির্দেশক (Demonstratives)', pronunciation: 'আরে', meaning: 'ওইটা (অনেক দূরে)', category: StudyCategory.VOCABULARY },
  { id: 'd4', jp: 'どれ', subCategory: 'নির্দেশক (Demonstratives)', pronunciation: 'দরে', meaning: 'কোনটা?', category: StudyCategory.VOCABULARY },
  // Question Words
  { id: 'q1', jp: '何', subCategory: 'প্রশ্নবোধক (Question Words)', pronunciation: 'নানি', meaning: 'কী?', category: StudyCategory.VOCABULARY },
  { id: 'q2', jp: 'だれ', subCategory: 'প্রশ্নবোধক (Question Words)', pronunciation: 'দারে', meaning: 'কে?', category: StudyCategory.VOCABULARY },
  { id: 'q3', jp: 'いつ', subCategory: 'প্রশ্নবোধক (Question Words)', pronunciation: 'ইৎসু', meaning: 'কখন?', category: StudyCategory.VOCABULARY },
  { id: 'q4', jp: 'どこ', subCategory: 'প্রশ্নবোধক (Question Words)', pronunciation: 'দোকো', meaning: 'কোথায়?', category: StudyCategory.VOCABULARY },
  { id: 'q5', jp: 'どうして', subCategory: 'প্রশ্নবোধক (Question Words)', pronunciation: 'দৌশিতে', meaning: 'কেন?', category: StudyCategory.VOCABULARY },
  // Time
  { id: 't1', jp: '今日', subCategory: 'সময় (Time)', pronunciation: 'কিয়ৌ', meaning: 'আজ', category: StudyCategory.VOCABULARY },
  { id: 't2', jp: '明日', subCategory: 'সময় (Time)', pronunciation: 'আশিতা', meaning: 'আগামীকাল', category: StudyCategory.VOCABULARY },
  { id: 't3', jp: '昨日', subCategory: 'সময় (Time)', pronunciation: 'কিনৌ', meaning: 'গতকাল', category: StudyCategory.VOCABULARY },
  { id: 't4', jp: '今', subCategory: 'সময় (Time)', pronunciation: 'ইমা', meaning: 'এখন', category: StudyCategory.VOCABULARY },
  { id: 't5', jp: '毎日', subCategory: 'সময় (Time)', pronunciation: 'মাইনিচি', meaning: 'প্রতিদিন', category: StudyCategory.VOCABULARY },
];

export const VERBS: StudyItem[] = [
  { id: 'v1', jp: '食べます', pronunciation: 'তাবেমাস', meaning: 'খাওয়া', category: StudyCategory.VERBS },
  { id: 'v2', jp: '飲みます', pronunciation: 'নোমিমাস', meaning: 'পান করা', category: StudyCategory.VERBS },
  { id: 'v3', jp: '行きます', pronunciation: 'ইকিমাস', meaning: 'যাওয়া', category: StudyCategory.VERBS },
  { id: 'v4', jp: '来ます', pronunciation: 'কিমাস', meaning: 'আসা', category: StudyCategory.VERBS },
  { id: 'v5', jp: '見ます', pronunciation: 'মিমাস', meaning: 'দেখা', category: StudyCategory.VERBS },
  { id: 'v6', jp: '聞きます', pronunciation: 'কিকিমাস', meaning: 'শোনা', category: StudyCategory.VERBS },
  { id: 'v7', jp: '書きます', pronunciation: 'কাকিমাস', meaning: 'লেখা', category: StudyCategory.VERBS },
  { id: 'v8', jp: '読みます', pronunciation: 'ইয়োমিমাস', meaning: 'পড়া', category: StudyCategory.VERBS },
  { id: 'v9', jp: '買います', pronunciation: 'কাইমাস', meaning: 'কেনা', category: StudyCategory.VERBS },
  { id: 'v10', jp: 'します', pronunciation: 'শিমাস', meaning: 'করা', category: StudyCategory.VERBS },
  { id: 'v11', jp: '寝ます', pronunciation: 'নেমাস', meaning: 'ঘুমানো', category: StudyCategory.VERBS },
  { id: 'v12', jp: '起きます', pronunciation: 'ওকিমাস', meaning: 'ঘুম থেকে ওঠা', category: StudyCategory.VERBS },
];

export const ADJECTIVES: StudyItem[] = [
  { id: 'a1', jp: '大きい', subCategory: 'i-Adjective', pronunciation: 'ওওকিই', meaning: 'বড়', category: StudyCategory.ADJECTIVES },
  { id: 'a2', jp: '小さい', subCategory: 'i-Adjective', pronunciation: 'চিইসাই', meaning: 'ছোট', category: StudyCategory.ADJECTIVES },
  { id: 'a3', jp: '新しい', subCategory: 'i-Adjective', pronunciation: 'আতারাসিই', meaning: 'নতুন', category: StudyCategory.ADJECTIVES },
  { id: 'a4', jp: '古い', subCategory: 'i-Adjective', pronunciation: 'ফুরুই', meaning: 'পুরাতন', category: StudyCategory.ADJECTIVES },
  { id: 'a5', jp: '高い', subCategory: 'i-Adjective', pronunciation: 'তাকাই', meaning: 'উচু / দামি', category: StudyCategory.ADJECTIVES },
  { id: 'a6', jp: 'おいしい', subCategory: 'i-Adjective', pronunciation: 'ওইশিই', meaning: 'সুস্বাদু', category: StudyCategory.ADJECTIVES },
  { id: 'a7', jp: 'きれい', subCategory: 'na-Adjective', pronunciation: 'কিরেঈ', meaning: 'সুন্দর / পরিষ্কার', category: StudyCategory.ADJECTIVES },
  { id: 'a8', jp: '好き', subCategory: 'na-Adjective', pronunciation: 'সুকি', meaning: 'পছন্দ', category: StudyCategory.ADJECTIVES },
  { id: 'a9', jp: '有名', subCategory: 'na-Adjective', pronunciation: 'ইউউমেই', meaning: 'বিখ্যাত', category: StudyCategory.ADJECTIVES },
  { id: 'a10', jp: '静か', subCategory: 'na-Adjective', pronunciation: 'শিজুকা', meaning: 'শান্ত', category: StudyCategory.ADJECTIVES },
];

export const KANJI: StudyItem[] = [
  { id: 'k1', jp: '一', pronunciation: 'ইচি', meaning: '১ (এক)', category: StudyCategory.KANJI },
  { id: 'k2', jp: '二', pronunciation: 'নি', meaning: '২ (দুই)', category: StudyCategory.KANJI },
  { id: 'k3', jp: '三', pronunciation: 'সান', meaning: '৩ (তিন)', category: StudyCategory.KANJI },
  { id: 'k4', jp: '四', pronunciation: 'ইওন', meaning: '৪ (চার)', category: StudyCategory.KANJI },
  { id: 'k5', jp: '五', pronunciation: 'গো', meaning: '৫ (পাঁচ)', category: StudyCategory.KANJI },
  { id: 'k6', jp: '日', pronunciation: 'হি/নিচি', meaning: 'দিন / সূর্য', category: StudyCategory.KANJI },
  { id: 'k7', jp: '月', pronunciation: 'ৎসুকি/গেৎসু', meaning: 'চাঁদ / মাস', category: StudyCategory.KANJI },
  { id: 'k8', jp: '木', pronunciation: 'কি', meaning: 'গাছ', category: StudyCategory.KANJI },
  { id: 'k9', jp: '水', pronunciation: 'মিজু', meaning: 'পানি', category: StudyCategory.KANJI },
  { id: 'k10', jp: '人', pronunciation: 'হিতো/জিন', meaning: 'মানুষ', category: StudyCategory.KANJI },
  { id: 'k11', jp: '本', pronunciation: 'হন', meaning: 'বই', category: StudyCategory.KANJI },
];

export const GRAMMAR: GrammarRule[] = [
  {
    title: 'Topic Marker',
    particle: 'は (Wa)',
    explanation: 'বাক্যের সাবজেক্ট বোঝাতে বসে। এটি "ওয়া" উচ্চারিত হয়।',
    example: { jp: '私は学生です。', bn: 'আমি ছাত্র।' }
  },
  {
    title: 'Object Marker',
    particle: 'を (O)',
    explanation: 'ক্রিয়ার আগে বসে অবজেক্টকে নির্দেশ করে। এটি "ও" উচ্চারিত হয়।',
    example: { jp: 'ごはんを食べます。', bn: 'ভাত খাই।' }
  },
  {
    title: 'Time/Destination',
    particle: 'に (Ni)',
    explanation: 'নির্দিষ্ট সময় বা গন্তব্য বোঝাতে ব্যবহৃত হয়।',
    example: { jp: '6時に起きます。', bn: '৬টায় উঠি।' }
  },
  {
    title: 'Tool/Location of Action',
    particle: 'で (De)',
    explanation: 'কোনো স্থানে কিছু করা বা কোনো মাধ্যম (যেমন যানবাহন বা কলম) দিয়ে কিছু করা বোঝাতে।',
    example: { jp: 'バスで行きます。', bn: 'বাসে করে যাই।' }
  },
  {
    title: 'Question Marker',
    particle: 'か (Ka)',
    explanation: 'বাক্যের শেষে বসে প্রশ্ন বোঝায়। এটি জাপানি ভাষায় প্রশ্নবোধক চিহ্নের কাজ করে।',
    example: { jp: 'あなたは学生ですか？', bn: 'তুমি কি ছাত্র?' }
  },
  {
    title: 'Possession',
    particle: 'の (No)',
    explanation: "মালিকানা বোঝাতে (বাংলা বিভক্তি 'র' বা 'এর') ব্যবহৃত হয়।",
    example: { jp: '私のペンです。', bn: 'আমার কলম।' }
  }
];
