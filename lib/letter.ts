// Source text for the AI-literacy letter rendered at /letter.
// Kept in sync with content/ai-literacy-letter.ru.md and .en.md.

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
      "Дорогие друзья, коллеги и все, кто сегодня — по объективным или субъективным причинам, не зависящим от нас, — оказался вовлечён в использование искусственного интеллекта.",
      "Я пишу это письмо не для того, чтобы напугать или поучить. Я пишу его потому, что вокруг очень много шума и очень мало честного разговора. В интернете, на YouTube, в каждом втором ролике кто-то обещает: «Это легко, сейчас всему научишься». Но почти никто не говорит главного.",
    ],
    sections: [
      {
        heading: "AI — это инструмент, а не чудо",
        paragraphs: [
          "AI — это инструмент. Не больше и не меньше. Он усиливает то, что у вас уже есть, но не создаёт это из пустоты.",
          "Если вы до этого не занимались SMM, то и вместе с AI специалистом по SMM вы не станете. Если вы не были экспертом в своей сфере, AI вам ничем не поможет — он лишь быстрее и красивее оформит то, чего вы по сути не понимаете.",
          "И ещё одно заблуждение. Многие открывают чат-бота, задают ему вопрос и говорят: «Вот, я пользуюсь AI». Нет. Это не то же самое, что владеть искусственным интеллектом. Между «я что-то спросил у чата» и «я понимаю, как и зачем применять эти системы» — пропасть.",
        ],
      },
      {
        heading: "Об «аналоговых» людях",
        paragraphs: [
          "Есть очень много людей, которых можно назвать «аналоговыми». Это не оскорбление. Это просто люди, которые больше любят писать от руки, разговаривать вживую, не ищут в интернете и доверяют той информации, что уже есть у них в голове.",
          "Среди них — множество прекрасных людей. С ними хорошо поговорить, посидеть, разделить стол. Но дело в том, что это уже не привычка, это образ мышления, и по-другому его назвать невозможно.",
          "Проблема начинается там, где такой человек отвечает за цифровизацию. Тогда он, сам того не замечая, начинает вредить — своей структуре, своему будущему и будущему своих детей. И самое тяжёлое, что он искренне не понимает, что делает.",
        ],
      },
      {
        heading: "Время ещё есть — но его мало",
        paragraphs: [
          "Пока время есть, можно измениться. Кому-то достаточно начать учиться. Кому-то, возможно, честнее отказаться от должности, которую он занимает, и не держаться за неё.",
          "Я говорю это без злости. Просто времени осталось немного. Каждый день мир меняется так быстро, что наступит момент, когда за этой системой уже невозможно будет угнаться. Лучше принять решение сейчас, по своей воле, чем позже — вынужденно.",
        ],
      },
      {
        heading: "Почему одни страны впереди",
        paragraphs: [
          "И поверьте: дело вовсе не в той поверхностной информации, что гуляет по сети — «вот тут можно так, а тут можно эдак». Дело глубже.",
          "С каждым днём создаются всё более мощные системы AI. Они заменяют не одного человека — они способны одновременно заменить тысячи людей по всему миру и при этом выстраивать аналитику, на основе которой принимаются настоящие решения.",
          "За этим стоят годы и огромные деньги. Research & Development центры есть не везде, но в развитых странах они существуют, и в них вкладывали миллионы и миллиарды — ради будущего. Вот почему одни страны сегодня сильны и развиты, а другие не догнали даже половины того, что уже сделано.",
        ],
      },
      {
        heading: "Теперь видно каждого",
        paragraphs: [
          "Раньше по костюму, галстуку и приятному лицу невозможно было понять, разбирается человек в своём деле или нет. Сегодня это легко.",
          "Есть цифровые следы. Есть данные. Есть инструменты, которые по рассуждениям человека выстраивают его стратегию и логику. И всё это просчитывается через AI за очень короткое время — если у вас правильные инструменты. Спрятаться за внешностью больше не получится.",
        ],
      },
      {
        heading: "Уступить место — это сила",
        paragraphs: [
          "От вас — от людей, которые пока не понимают цифровизацию, — зависит очень многое.",
          "Если вы сами, добровольно, уступите место — своим детям, молодым, тем, кто действительно живёт этим, — это будет не слабостью, а силой. И запомните: возраст здесь не имеет никакого значения. Главное — мышление человека.",
        ],
      },
      {
        heading: "Стратегия и ежедневная работа — разные роли",
        paragraphs: [
          "И последнее, очень важное. Никогда не путайте стратегическое развитие с ежедневной операционной работой. Это две разные профессии.",
          "Когда один человек пытается тянуть обе, он неизбежно что-то «убивает»: либо сегодняшний день, либо будущее. Оба варианта плохи. Будущее строится тогда, когда у каждой из этих ролей есть свой человек с правильным мышлением.",
        ],
      },
    ],
    signature: "С уважением и с надеждой на перемены.",
  },
  en: {
    title: "A Letter to Those Standing Next to Artificial Intelligence",
    intro: [
      "Dear friends, colleagues, and everyone who today — for objective or subjective reasons beyond our control — has been drawn into using artificial intelligence.",
      "I am writing this letter not to frighten or to lecture. I am writing it because there is so much noise around us and so little honest conversation. On the internet, on YouTube, in every other video, someone promises: “It's easy, you'll learn it in no time.” But almost no one says the main thing.",
    ],
    sections: [
      {
        heading: "AI Is a Tool, Not a Miracle",
        paragraphs: [
          "AI is a tool. No more and no less. It amplifies what you already have, but it does not create that out of nothing.",
          "If you never did SMM before, you will not become an SMM specialist just because you now have AI. If you were not an expert in your field, AI will not save you — it will only package, faster and more elegantly, the very thing you do not truly understand.",
          "And here is another misconception. Many people open a chatbot, ask it a question, and say: “There, I'm using AI.” No. That is not the same as commanding artificial intelligence. Between “I asked the chat something” and “I understand how and why to apply these systems” lies an abyss.",
        ],
      },
      {
        heading: "About “Analog” People",
        paragraphs: [
          "There are a great many people one could call “analog.” This is not an insult. They are simply people who prefer to write by hand, to talk in person, who do not search online, and who trust the information already in their heads.",
          "Among them are many wonderful people. It is good to talk with them, to sit together, to share a meal. But the thing is, this is no longer a habit — it is a way of thinking, and there is no other way to name it.",
          "The trouble begins where such a person is responsible for digitalization. Then, without noticing it, they begin to cause harm — to their organization, to their own future, and to the future of their children. And the hardest part is that they sincerely do not understand what they are doing.",
        ],
      },
      {
        heading: "There Is Still Time — but Little of It",
        paragraphs: [
          "While there is still time, one can change. For some, it is enough to start learning. For others, it may be more honest to let go of the position they hold rather than cling to it.",
          "I say this without anger. There is simply not much time left. Every day the world changes so fast that a moment will come when it will be impossible to keep up with the system. It is better to make the decision now, of your own free will, than later, by force.",
        ],
      },
      {
        heading: "Why Some Countries Are Ahead",
        paragraphs: [
          "And believe me: the matter is not at all about the shallow information drifting around the web — “here you can do this, and there you can do that.” It runs deeper.",
          "Every day, ever more powerful AI systems are created. They replace not one person — they are capable of replacing thousands of people across the world at once, and at the same time building the analytics on which real decisions are made.",
          "Behind this stand years and enormous sums of money. Research & Development centers do not exist everywhere, but in developed countries they do, and millions and billions have been poured into them — for the sake of the future. That is why some countries are strong and advanced today, while others have not caught up to even half of what has already been done.",
        ],
      },
      {
        heading: "Now Everyone Can Be Seen",
        paragraphs: [
          "Before, you could not tell from a suit, a tie, and a pleasant face whether a person understood their work or not. Today it is easy.",
          "There are digital footprints. There is data. There are tools that, from a person's reasoning, reconstruct their strategy and their logic. And all of this can be calculated through AI in a very short time — if you have the right tools. Hiding behind appearances is no longer possible.",
        ],
      },
      {
        heading: "Giving Up Your Place Is Strength",
        paragraphs: [
          "So much depends on you — on the people who do not yet understand digitalization.",
          "If you yourself, of your own free will, give up your place — to your children, to the young, to those who truly live by this — that will not be weakness but strength. And remember: age has no significance here. What matters is a person's way of thinking.",
        ],
      },
      {
        heading: "Strategy and Daily Work Are Different Roles",
        paragraphs: [
          "And one last thing, very important. Never confuse strategic development with everyday operational work. These are two different professions.",
          "When one person tries to carry both, they inevitably “kill” something: either today, or the future. Both outcomes are bad. The future is built when each of these roles has its own person with the right way of thinking.",
        ],
      },
    ],
    signature: "With respect, and with hope for change.",
  },
};
