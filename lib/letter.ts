// Source text for the AI-literacy letter rendered at /letter.
// Kept in sync with content/ai-literacy-letter.ru.md and .en.md (v2).
// The previous draft is archived in content/ai-literacy-letter.v1.*.md.

export type Locale = "ru" | "en";

export interface LetterSection {
  heading: string;
  paragraphs: string[];
}

export interface Letter {
  title: string;
  intro: string[];
  sections: LetterSection[];
  signature: string;
}

export const letters: Record<Locale, Letter> = {
  ru: {
    title: "Письмо к тем, кто рядом с искусственным интеллектом",
    intro: [
      "Дорогие друзья, коллеги и все, кто сегодня — по объективным или субъективным причинам, не зависящим от нас, — оказался рядом с искусственным интеллектом.",
      "Я хочу сказать вам одну простую вещь, которую почти никто не произносит вслух: AI не сделает вас тем, кем вы никогда не были. Он умножает. Но умножать ему нужно то, что уже есть, — а на ноль умножать нечего.",
    ],
    sections: [
      {
        heading: "AI — это инструмент, а не чудо",
        paragraphs: [
          "AI — это инструмент. Он усиливает то, что у вас уже есть, но не создаёт это из пустоты.",
          "Если вы до этого не занимались SMM, то и вместе с AI специалистом по SMM вы не станете. Если вы не были экспертом в своём деле, AI не заменит экспертизу — он лишь быстрее и красивее оформит то, чего вы по сути не понимаете.",
          "И ещё одно заблуждение. Многие открывают чат-бота, задают ему вопрос и говорят: «Вот, я пользуюсь AI». Нет. Спросить что-то у чата и свободно работать с этими системами — это разные вещи. Между ними — пропасть.",
        ],
      },
      {
        heading: "Об «аналоговых» людях",
        paragraphs: [
          "Есть очень много людей, которых можно назвать «аналоговыми». Это не оскорбление. Это просто люди, которые больше любят писать от руки, разговаривать вживую, не ищут в интернете и доверяют той информации, что уже есть у них в голове.",
          "Среди них — множество прекрасных людей. С ними хорошо поговорить, посидеть, разделить стол. Но дело в том, что это уже не привычка, это образ мышления, и по-другому его назвать невозможно.",
          "Проблема начинается там, где такой человек отвечает за цифровизацию. Тогда он, сам того не замечая, начинает вредить — своему делу, своей команде, своему будущему и будущему своих детей. И самое тяжёлое в том, что он искренне не понимает, что делает.",
        ],
      },
      {
        heading: "Время ещё есть — и есть выбор",
        paragraphs: [
          "Пока время есть, можно измениться. И выбор здесь честный и спокойный: либо начать учиться, либо передать стратегическую роль тому, кто этим живёт. В этом нет поражения — наоборот, это зрелое решение.",
          "Я говорю это без злости. Просто времени остаётся немного. Каждый день мир меняется так быстро, что наступит момент, когда за системой уже невозможно будет угнаться. Лучше выбрать сейчас, по своей воле, чем позже — вынужденно.",
        ],
      },
      {
        heading: "Почему одни страны впереди",
        paragraphs: [
          "И поверьте: дело вовсе не в той поверхностной информации, что гуляет по сети — «вот тут можно так, а тут можно эдак». Дело глубже.",
          "AI сегодня выполняет за часы работу, на которую раньше уходили целые команды и недели, — и тут же выстраивает аналитику, на основе которой принимают настоящие решения. Это меняет не отдельную задачу, а сам масштаб того, что успевает сделать один человек с правильными инструментами.",
          "За этим стоят годы и огромные деньги. Research & Development центры есть не везде, но в развитых странах они существуют, и в них вкладывали миллионы и миллиарды — ради будущего. Поэтому одни страны ушли вперёд на годы, а другие всё ещё догоняют.",
        ],
      },
      {
        heading: "Компетентность больше не сыграть",
        paragraphs: [
          "Раньше по костюму, галстуку и приятному лицу можно было убедительно сыграть человека, который разбирается в деле. Сегодня — гораздо труднее.",
          "Есть цифровой след, есть результаты, есть реальные решения — и всё это видно. Имитировать компетентность становится почти невозможно. Но это не угроза, а шанс: впервые за долгое время по-настоящему заметны те, кто действительно умеет. Если вы из них — время работает на вас.",
        ],
      },
      {
        heading: "Открыть место — это сила",
        paragraphs: [
          "От тех, кто пока не понимает цифровизацию, зависит очень многое. И самый сильный шаг здесь — не держаться за место любой ценой, а вовремя открыть его: своим детям, молодым, тем, кто этим живёт.",
          "Это не слабость. Это и есть стратегическое мышление. И запомните: возраст здесь не имеет никакого значения. Главное — мышление человека.",
        ],
      },
      {
        heading: "Стратегия и ежедневная работа — разные роли",
        paragraphs: [
          "И последнее, очень важное. В зрелой организации нельзя путать стратегическое развитие с ежедневной операционной работой. Это две разные профессии.",
          "В маленькой команде один человек поневоле делает всё — и это нормально. Но чем крупнее структура, тем дороже обходится смешение этих ролей. Когда один человек тянет обе, он почти всегда что-то теряет: либо сегодняшний день, либо будущее. Будущее строится тогда, когда у каждой из этих ролей есть свой человек с правильным мышлением.",
        ],
      },
      {
        heading: "Что можно сделать уже завтра",
        paragraphs: [
          "Три простых шага — без громких слов:",
          "1. Честно ответьте себе: я развиваю стратегию или каждый день тушу пожары? Это разные роли, и важно понимать, в какой из них вы сейчас.",
          "2. Возьмите один реальный рабочий процесс и пройдите его вместе с AI от начала до конца — не «спросить у чата», а довести до результата.",
          "3. Если чувствуете, что не успеваете за системой, — найдите того, кто успевает, и дайте ему место рядом с собой, а не против себя.",
        ],
      },
    ],
    signature: "С уважением и с надеждой на перемены.",
  },
  en: {
    title: "A Letter to Those Standing Next to Artificial Intelligence",
    intro: [
      "Dear friends, colleagues, and everyone who today — for objective or subjective reasons beyond our control — has found themselves next to artificial intelligence.",
      "I want to tell you one simple thing that almost no one says out loud: AI will not make you into someone you never were. It multiplies. But it needs something to multiply — and there is nothing to multiply by zero.",
    ],
    sections: [
      {
        heading: "AI Is a Tool, Not a Miracle",
        paragraphs: [
          "AI is a tool. It amplifies what you already have, but it does not create that out of nothing.",
          "If you never did SMM before, you will not become an SMM specialist just because you now have AI. If you were not an expert in your field, AI will not replace expertise — it will only package, faster and more elegantly, the very thing you do not truly understand.",
          "And here is another misconception. Many people open a chatbot, ask it a question, and say: “There, I'm using AI.” No. Asking a chat something and working fluently with these systems are two different things. Between them lies an abyss.",
        ],
      },
      {
        heading: "About “Analog” People",
        paragraphs: [
          "There are a great many people one could call “analog.” This is not an insult. They are simply people who prefer to write by hand, to talk in person, who do not search online, and who trust the information already in their heads.",
          "Among them are many wonderful people. It is good to talk with them, to sit together, to share a meal. But the thing is, this is no longer a habit — it is a way of thinking, and there is no other way to name it.",
          "The trouble begins where such a person is responsible for digitalization. Then, without noticing it, they begin to cause harm — to their work, to their team, to their own future, and to the future of their children. And the hardest part is that they sincerely do not understand what they are doing.",
        ],
      },
      {
        heading: "There Is Still Time — and There Is a Choice",
        paragraphs: [
          "While there is still time, one can change. And the choice here is honest and calm: either start learning, or hand the strategic role to someone who lives by it. There is no defeat in that — on the contrary, it is a mature decision.",
          "I say this without anger. There is simply not much time left. Every day the world changes so fast that a moment will come when it will be impossible to keep up with the system. It is better to choose now, of your own free will, than later, by force.",
        ],
      },
      {
        heading: "Why Some Countries Are Ahead",
        paragraphs: [
          "And believe me: the matter is not at all about the shallow information drifting around the web — “here you can do this, and there you can do that.” It runs deeper.",
          "Today AI does in hours the work that once took whole teams and weeks — and at the same time builds the analytics on which real decisions are made. This changes not a single task, but the very scale of what one person with the right tools can accomplish.",
          "Behind this stand years and enormous sums of money. Research & Development centers do not exist everywhere, but in developed countries they do, and millions and billions have been poured into them — for the sake of the future. That is why some countries have moved years ahead, while others are still catching up.",
        ],
      },
      {
        heading: "Competence Can No Longer Be Faked",
        paragraphs: [
          "Before, a suit, a tie, and a pleasant face were enough to convincingly play someone who understood their work. Today that is far harder.",
          "There is a digital footprint, there are results, there are real decisions — and all of it shows. Faking competence is becoming almost impossible. But this is not a threat — it is an opportunity: for the first time in a long while, those who truly know their craft are genuinely visible. If you are one of them, time is on your side.",
        ],
      },
      {
        heading: "Opening Your Place Is Strength",
        paragraphs: [
          "So much depends on the people who do not yet understand digitalization. And the strongest move here is not to cling to your place at any cost, but to open it in time: to your children, to the young, to those who live by this.",
          "This is not weakness. This is strategic thinking itself. And remember: age has no significance here. What matters is a person's way of thinking.",
        ],
      },
      {
        heading: "Strategy and Daily Work Are Different Roles",
        paragraphs: [
          "And one last thing, very important. In a mature organization you must not confuse strategic development with everyday operational work. These are two different professions.",
          "In a small team one person inevitably does everything — and that is fine. But the larger the organization, the more costly it becomes to blur these roles. When one person carries both, they almost always lose something: either today, or the future. The future is built when each of these roles has its own person with the right way of thinking.",
        ],
      },
      {
        heading: "What You Can Do Tomorrow",
        paragraphs: [
          "Three simple steps — no grand words:",
          "1. Answer yourself honestly: am I developing strategy, or putting out fires every day? These are different roles, and it matters which one you are in right now.",
          "2. Take one real workflow and go through it with AI from start to finish — not “asking the chat,” but carrying it all the way to a result.",
          "3. If you feel you cannot keep up with the system, find someone who can — and give them a place beside you, not against you.",
        ],
      },
    ],
    signature: "With respect, and with hope for change.",
  },
};
