export type Language = "English" | "Chinese" | "Korean";

export interface Resource {
  id: string;
  title: string;
  type: "Article" | "Video" | "Tip Sheet" | "Guide";
  level: "Beginner" | "Intermediate" | "All";
  summary: string;
  content: string;
  tags: string[];
  color: string;
}

export interface Activity {
  id: string;
  name: string;
  skill: "Speaking" | "Vocabulary" | "Conversation" | "Review" | "Reading" | "Listening";
  age: string;
  duration: string;
  instructions: string;
  sentenceFrame: string;
  tip: string;
  color: string;
}

export interface Phrase {
  id: string;
  english: string;
  chinese: string;
  korean: string;
  category: "Reading" | "Conversation" | "Encouragement" | "Homework";
}

export const resources: Resource[] = [
  {
    id: "r1",
    title: "Create an English-rich routine",
    type: "Article",
    level: "Beginner",
    summary: "Simple ways to add English into daily life without making home feel like school.",
    content: "Use short, repeatable routines: greeting your child in English, naming foods at dinner, asking one simple question before bed, and reading a short English text together 3–4 times a week. Consistency matters more than duration.",
    tags: ["routine", "daily life", "beginner"],
    color: "orange",
  },
  {
    id: "r2",
    title: "How to support reading at home",
    type: "Video",
    level: "All",
    summary: "Practical support for parents who are not confident English speakers.",
    content: "You do not need perfect English. Ask your child to point, repeat, and explain pictures. Praise effort. Use home language to discuss meaning, then return to a few English key words. Reading together builds vocabulary and connection.",
    tags: ["reading", "support", "confidence"],
    color: "blue",
  },
  {
    id: "r3",
    title: "Talk more during everyday moments",
    type: "Tip Sheet",
    level: "Beginner",
    summary: "Turn meals, shopping, and bedtime into language practice.",
    content: "Ask questions like: What do you see? What do you need? Which one do you like? Why? Encourage full answers with sentence starters. Everyday moments are powerful language learning opportunities.",
    tags: ["speaking", "everyday", "practice"],
    color: "green",
  },
  {
    id: "r4",
    title: "Why home language matters",
    type: "Guide",
    level: "All",
    summary: "Understanding how strong home language skills support English learning.",
    content: "Research shows that children with strong home language foundations learn English faster and perform better academically. Encourage your child to be proud of their home language — it is a strength, not a barrier.",
    tags: ["home language", "research", "foundation"],
    color: "purple",
  },
  {
    id: "r5",
    title: "Sentence starters for any conversation",
    type: "Tip Sheet",
    level: "Intermediate",
    summary: "Simple frames your child can use to practice speaking English at home.",
    content: "Provide sentence starters like: I think..., In my opinion..., I noticed..., One thing I learned was..., My favorite part was... These frames help children organize their thoughts and practice academic English naturally.",
    tags: ["sentence frames", "speaking", "academic"],
    color: "teal",
  },
  {
    id: "r6",
    title: "Bedtime reading guide for EAL families",
    type: "Guide",
    level: "Beginner",
    summary: "How to make the most of bedtime stories even with limited English.",
    content: "Choose picture books with clear illustrations. Read in both languages if possible. Ask: What do you see? What happens next? What does this word mean? Pause often. Let your child retell the story in their home language too.",
    tags: ["reading", "bedtime", "picture books"],
    color: "rose",
  },
];

export const activities: Activity[] = [
  {
    id: "a1",
    name: "Picture Talk",
    skill: "Speaking",
    age: "Ages 4–10",
    duration: "10 min",
    instructions: "Look at a picture together — from a book, magazine, or photo. Ask: What is this? What is happening? What color is it? Who is in the picture?",
    sentenceFrame: "I see a ____. / The ____ is ____. / There is a ____ in the ____.",
    tip: "Use photos from your phone — family moments work great for this activity.",
    color: "orange",
  },
  {
    id: "a2",
    name: "Word Hunt",
    skill: "Vocabulary",
    age: "Ages 5–12",
    duration: "15 min",
    instructions: "Choose a topic like kitchen, school, or animals. Walk around and find 5 objects. Say their names in English, spell them out, and use them in a sentence.",
    sentenceFrame: "This is a ____. / I found a ____ in the ____. / A ____ is used for ____.",
    tip: "Write the words on sticky notes and put them on the objects for the whole week.",
    color: "blue",
  },
  {
    id: "a3",
    name: "Would You Rather?",
    skill: "Conversation",
    age: "Ages 6–14",
    duration: "10 min",
    instructions: "Ask fun choice questions and encourage your child to explain why. Take turns so both of you answer. There are no wrong answers!",
    sentenceFrame: "I would rather ____, because ____. / I think ____ is better than ____ because ____.",
    tip: "Try: Would you rather live underwater or in space? Would you rather have wings or gills?",
    color: "green",
  },
  {
    id: "a4",
    name: "Quick Quiz",
    skill: "Review",
    age: "All ages",
    duration: "5 min",
    instructions: "Review 5 words from the week. Ask your child to say, point to, or use each word in a sentence. Give a point for each correct use — celebrate any score!",
    sentenceFrame: "My word is ____. / It means ____. / I can use it in a sentence: ____.",
    tip: "Make it a game — try to beat yesterday's score or do it during car rides.",
    color: "purple",
  },
  {
    id: "a5",
    name: "Story Retell",
    skill: "Reading",
    age: "Ages 6–12",
    duration: "15 min",
    instructions: "After reading a book or watching a short video, ask your child to retell what happened. Use the sentence frames to help them structure their ideas.",
    sentenceFrame: "First, ____. / Then, ____. / After that, ____. / Finally, ____.",
    tip: "Let them retell in their home language first, then try again in English — both are valuable.",
    color: "teal",
  },
  {
    id: "a6",
    name: "Question of the Day",
    skill: "Listening",
    age: "All ages",
    duration: "5 min",
    instructions: "Ask one question each morning or evening in English. Give your child time to think and answer. Respond to what they say — keep the conversation going for at least 3 turns.",
    sentenceFrame: "Today I ____. / I felt ____ because ____. / The most interesting part was ____.",
    tip: "Try: What made you laugh today? What was hard? What are you looking forward to tomorrow?",
    color: "rose",
  },
];

export const phrases: Phrase[] = [
  {
    id: "p1",
    english: "Please say it again.",
    chinese: "请再说一遍。",
    korean: "다시 말해 주세요.",
    category: "Conversation",
  },
  {
    id: "p2",
    english: "Can you show me?",
    chinese: "你能给我看吗？",
    korean: "보여 줄 수 있니?",
    category: "Conversation",
  },
  {
    id: "p3",
    english: "Let's read together.",
    chinese: "我们一起读吧。",
    korean: "같이 읽자.",
    category: "Reading",
  },
  {
    id: "p4",
    english: "What do you notice?",
    chinese: "你注意到了什么？",
    korean: "무엇이 보여?",
    category: "Reading",
  },
  {
    id: "p5",
    english: "Good job trying.",
    chinese: "你愿意尝试，做得很好。",
    korean: "해보려는 게 정말 잘했어.",
    category: "Encouragement",
  },
  {
    id: "p6",
    english: "I am proud of you.",
    chinese: "我为你感到骄傲。",
    korean: "네가 자랑스러워.",
    category: "Encouragement",
  },
  {
    id: "p7",
    english: "What do you think this word means?",
    chinese: "你认为这个词是什么意思？",
    korean: "이 단어가 무슨 뜻인 것 같아?",
    category: "Reading",
  },
  {
    id: "p8",
    english: "Tell me more about that.",
    chinese: "告诉我更多关于这件事的情况。",
    korean: "그것에 대해 더 말해줘.",
    category: "Conversation",
  },
  {
    id: "p9",
    english: "Do you need help?",
    chinese: "你需要帮助吗？",
    korean: "도움이 필요해?",
    category: "Homework",
  },
  {
    id: "p10",
    english: "Let's try again together.",
    chinese: "我们一起再试一次吧。",
    korean: "같이 다시 해보자.",
    category: "Homework",
  },
  {
    id: "p11",
    english: "What happened first? What happened next?",
    chinese: "先发生了什么？接下来发生了什么？",
    korean: "처음에 무슨 일이 있었어? 그 다음에는?",
    category: "Reading",
  },
  {
    id: "p12",
    english: "You are doing so well.",
    chinese: "你做得非常好。",
    korean: "정말 잘하고 있어.",
    category: "Encouragement",
  },
];
