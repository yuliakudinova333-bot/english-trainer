// questions.js

// ===== Правила (шпаргалки) =====
const rules = {
  present_simple_3sg: {
    title: "Present Simple: he/she/it",
    text: "В Present Simple для he/she/it добавляем -s или -es: he works, she goes. Используем для регулярных действий и привычек."
  },
  present_simple_general: {
    title: "Present Simple: общее правило",
    text: "Present Simple описывает факты и привычки: I work, You live, We like. Вопросы с do/does: Do you work? Does he live in Moscow?"
  },
  present_continuous_now: {
    title: "Present Continuous: сейчас",
    text: "am/is/are + глагол с -ing: I am working, She is reading. Используем для действий, которые происходят прямо сейчас."
  },
  phrasal_verbs_basic: {
    title: "Фразовые глаголы: базовые",
    text: "Фразовый глагол = глагол + частица: get up (вставать), turn off (выключать), look for (искать). Значение часто нельзя понять по отдельным словам."
  },
  past_simple_regular: {
    title: "Past Simple: правильные глаголы",
    text: "Для правильных глаголов в прошедшем времени добавляем -ed: work → worked, play → played. Часто используем с yesterday, last week и т.п."
  },
  past_simple_irregular: {
    title: "Past Simple: неправильные глаголы",
    text: "Неправильные глаголы меняют форму: go → went, see → saw, have → had. Их нужно запоминать отдельно."
  }
};

// ===== Вопросы: тест уровня =====
const levelTestQuestions = [
  { type: "choice", text: "He ___ every day.", options: ["work","works","is work"], correct: 1, difficulty: "A2", points: 2 },
  { type: "choice", text: "I ___ a student.", options: ["am","is","are"], correct: 0, difficulty: "A1", points: 1 },
  { type: "choice", text: "They ___ in Moscow.", options: ["live","lives","is live"], correct: 0, difficulty: "A2", points: 2 },
  { type: "choice", text: "Look! She ___ a book now.", options: ["reads","is reading","read"], correct: 1, difficulty: "A2", points: 2 },
  { type: "choice", text: "I can't talk, I ___.", options: ["drive","am driving","drives"], correct: 1, difficulty: "A2", points: 2 },
  { type: "choice", text: "Фразовый глагол \"просыпаться, вставать\" — это:", options: ["get up","wake on","stand out"], correct: 0, difficulty: "A2", points: 2 },
  { type: "choice", text: "Yesterday I ___ to the office.", options: ["go","went","gone"], correct: 1, difficulty: "A2", points: 2 },
  { type: "input", text: "Напиши по-английски: «книга» (одно слово).", correctAnswers: ["book"], difficulty: "A1", points: 1 },
  { type: "input", text: "Напиши по-английски: «я дома» (краткая форма).", correctAnswers: ["i'm at home","im at home"], difficulty: "A2", points: 2 }
];

// ===== Вопросы: обучение =====
const trainingQuestions = [
  // Present Simple
  { type: "choice", topic: "present_simple", text: "He ___ coffee every morning.", options: ["drink","drinks","is drink"], correct: 1, ruleId: "present_simple_3sg", difficulty: "A2" },
  { type: "choice", topic: "present_simple", text: "They ___ in a big house.", options: ["live","lives","are live"], correct: 0, ruleId: "present_simple_general", difficulty: "A1" },
  { type: "choice", topic: "present_simple", text: "___ you work on weekends?", options: ["Do","Does","Are"], correct: 0, ruleId: "present_simple_general", difficulty: "A2" },
  { type: "choice", topic: "present_simple", text: "What time ___ he start?", options: ["do","does","is"], correct: 1, ruleId: "present_simple_3sg", difficulty: "A2" },
  { type: "input", topic: "present_simple", text: "Напиши по-английски: «он работает в банке».", correctAnswers: ["he works in a bank"], ruleId: "present_simple_3sg", difficulty: "A2" },
  { type: "input", topic: "present_simple", text: "Напиши по-английски: «я живу в Москве».", correctAnswers: ["i live in moscow"], ruleId: "present_simple_general", difficulty: "A1" },

  // Present Continuous
  { type: "choice", topic: "present_continuous", text: "She ___ TV now.", options: ["watches","is watching","watch"], correct: 1, ruleId: "present_continuous_now", difficulty: "A2" },
  { type: "choice", topic: "present_continuous", text: "We ___ dinner at the moment.", options: ["have","are having","has"], correct: 1, ruleId: "present_continuous_now", difficulty: "A2" },
  { type: "choice", topic: "present_continuous", text: "Listen! The baby ___ .", options: ["cry","is crying","cries"], correct: 1, ruleId: "present_continuous_now", difficulty: "A2" },
  { type: "input", topic: "present_continuous", text: "Напиши по-английски: «я сейчас работаю».", correctAnswers: ["i am working","i'm working","im working"], ruleId: "present_continuous_now", difficulty: "A2" },
  { type: "input", topic: "present_continuous", text: "Напиши по-английски: «они сейчас обедают».", correctAnswers: ["they are having lunch","they're having lunch","they are eating lunch"], ruleId: "present_continuous_now", difficulty: "B1" },

  // Phrasal verbs
  { type: "choice", topic: "phrasal_verbs", text: "Как сказать «выключи свет»?", options: ["turn on the light","turn off the light","take off the light"], correct: 1, ruleId: "phrasal_verbs_basic", difficulty: "A2" },
  { type: "choice", topic: "phrasal_verbs", text: "\"get up\" значит:", options: ["ложиться спать","вставать, просыпаться","садиться"], correct: 1, ruleId: "phrasal_verbs_basic", difficulty: "A1" },
  { type: "choice", topic: "phrasal_verbs", text: "\"look for\" значит:", options: ["смотреть на","искать","выглядеть"], correct: 1, ruleId: "phrasal_verbs_basic", difficulty: "A2" },
  { type: "input", topic: "phrasal_verbs", text: "Напиши фразовый глагол: «искать» (две части).", correctAnswers: ["look for"], ruleId: "phrasal_verbs_basic", difficulty: "A2" },
  { type: "input", topic: "phrasal_verbs", text: "Напиши по-английски: «я просыпаюсь в 7» (используй get up).", correctAnswers: ["i get up at 7","i get up at seven"], ruleId: "phrasal_verbs_basic", difficulty: "A2" },

  // Past Simple
  { type: "choice", topic: "past_simple", text: "Yesterday I ___ a movie.", options: ["watch","watched","was watching"], correct: 1, ruleId: "past_simple_regular", difficulty: "A2" },
  { type: "choice", topic: "past_simple", text: "Last week she ___ to London.", options: ["go","went","gone"], correct: 1, ruleId: "past_simple_irregular", difficulty: "A2" },
  { type: "choice", topic: "past_simple", text: "They ___ at home last night.", options: ["stay","stayed","stays"], correct: 1, ruleId: "past_simple_regular", difficulty: "A2" },
  { type: "input", topic: "past_simple", text: "Напиши по-английски: «он работал вчера».", correctAnswers: ["he worked yesterday"], ruleId: "past_simple_regular", difficulty: "A2" },
  { type: "input", topic: "past_simple", text: "Напиши по-английски: «мы поехали в Париж в 2020» (went).", correctAnswers: ["we went to paris in 2020"], ruleId: "past_simple_irregular", difficulty: "B1" }
];
