import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The third B2 series: "Employee of the Year", seven episodes about an award for a man nobody in the office has ever met (permission passageSeries). Each
 * episode ends on a question the next one answers (see src/lib/passages/series.ts). Generated from
 * reports/series-s3 (gen.mjs).
 */

export const EMPLOYEE_EPISODES: PassageSeed[] = [
  {
    slug: "desk-forty-seven",
    order: 26,
    level: "B2",
    tone: "funny",
    icon: "briefcase",
    title: "Desk Forty-Seven",
    titleAr: "المكتب سبعة وأربعون",
    summary:
      "Martin Doyle is employee of the year, and the new woman in human resources has to hand him the prize. There is one small difficulty: she can't find anybody who has seen him.",
    summaryAr:
      "مارتن دويل هو موظف السنة، وعلى الموظفة الجديدة في الموارد البشرية أن تسلّمه الجائزة. هناك صعوبة صغيرة واحدة: لا تجد أحداً رآه.",
    cast: { Naomi: "ash", "Mr. Thorne": "calm-male", Oscar: "david", Bea: "zara", Felix: "russ" },
    sections: [
      {
        title: "An Easy Task",
        titleAr: "مهمة سهلة",
        lines: [
          {
            en: "Naomi Reed had worked in human resources at Thorne Office Supplies for exactly nine days when the director asked to see her.",
            ar: "كانت نعومي ريد قد أمضت تسعة أيام بالضبط في الموارد البشرية في شركة ثورن للوازم المكتبية عندما طلب المدير رؤيتها.",
          },
          {
            en: "Sebastian Thorne had inherited the company from his father, along with a golden pen and a great love of speeches.",
            ar: "كان سيباستيان ثورن قد ورث الشركة عن والده، ومعها قلم ذهبي وحبّ كبير للخطابات.",
          },
          {
            who: "Mr. Thorne",
            en: "Our employee of the year is Martin Doyle, from accounts. Six years without one sick day, and his reports are impeccable.",
            ar: "موظف السنة لدينا هو مارتن دويل من قسم الحسابات. ست سنوات بلا يوم مرضي واحد، وتقاريره لا عيب فيها.",
          },
          { who: "Naomi", en: "That's remarkable. What is he like?", ar: "هذا مدهش. كيف هو كشخص؟" },
          {
            who: "Mr. Thorne",
            en: "No idea. I never forget a face, and I've certainly never forgotten his. Just give him this before lunch.",
            ar: "لا فكرة لدي. أنا لا أنسى وجهاً أبداً، وبالتأكيد لم أنسَ وجهه. فقط أعطيه هذه قبل الغداء.",
          },
          {
            en: "It was a heavy glass star with Martin's name on it. Naomi assumed that the whole thing would take five minutes.",
            ar: "كانت نجمة زجاجية ثقيلة عليها اسم مارتن. افترضت نعومي أن الأمر كله سيستغرق خمس دقائق.",
          },
        ],
        question: {
          en: "What does Mr. Thorne's answer about Martin's face reveal?",
          ar: "ماذا يكشف جواب السيد ثورن عن وجه مارتن؟",
          options: [
            {
              en: "He and Martin have been close friends since childhood",
              ar: "أنه ومارتن صديقان مقرّبان منذ الطفولة",
            },
            {
              en: "He is trying to protect Martin from bad publicity",
              ar: "أنه يحاول حماية مارتن من الدعاية السيئة",
            },
            {
              en: "He has never met Martin but won't quite admit it",
              ar: "أنه لم يلتقِ مارتن قط لكنه لا يعترف بذلك",
            },
            {
              en: "He thinks that Martin doesn't deserve the prize",
              ar: "أنه يظنّ أن مارتن لا يستحق الجائزة",
            },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "The Fourth Floor",
        titleAr: "الطابق الرابع",
        lines: [
          {
            en: "Accounts was on the fourth floor, in a long grey room where fifty people pretended not to be bored.",
            ar: "كان قسم الحسابات في الطابق الرابع، في غرفة رمادية طويلة يتظاهر فيها خمسون شخصاً بأنهم لا يشعرون بالملل.",
          },
          {
            en: "Desk forty-seven stood in the last cubicle, beside a window that nobody had cleaned for years.",
            ar: "كان المكتب سبعة وأربعون في آخر حجيرة، بجانب نافذة لم ينظفها أحد منذ سنوات.",
          },
          {
            en: "The chair was empty, but a jacket hung over the back of it, and a cup of coffee was still steaming.",
            ar: "كان الكرسي فارغاً، لكن سترة كانت معلّقة على ظهره، وفنجان قهوة ما زال يتصاعد منه البخار.",
          },
          {
            who: "Oscar",
            en: "Martin? Oh, you've just missed him! He's extremely busy, you know. He's practically a blur.",
            ar: "مارتن؟ أوه، لقد غادر للتو! إنه مشغول للغاية كما تعلمين. يكاد يكون خيالاً يمرّ.",
          },
          {
            en: "The man who said this was called Oscar, and he was sweating, although the room was freezing.",
            ar: "كان الرجل الذي قال هذا يُدعى أوسكار، وكان يتعرّق رغم أن الغرفة متجمدة.",
          },
          {
            who: "Naomi",
            en: "I'll wait, then. I've got all morning.",
            ar: "سأنتظر إذن. عندي الصباح كله.",
          },
        ],
        question: {
          en: "Why is it significant that Oscar was sweating?",
          ar: "لماذا كان تعرّق أوسكار أمراً ذا دلالة؟",
          options: [
            {
              en: "It suggests that he was nervous about her question",
              ar: "لأنه يوحي بأنه متوتر من سؤالها",
            },
            {
              en: "It shows that the office heating was too strong",
              ar: "لأنه يدل على أن تدفئة المكتب قوية جداً",
            },
            {
              en: "It proves that he had been running after Martin",
              ar: "لأنه يثبت أنه كان يركض وراء مارتن",
            },
            {
              en: "It means that he was too ill to be at work",
              ar: "لأنه يعني أنه مريض ولا يصلح للعمل",
            },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "Everybody Knows Martin",
        titleAr: "الجميع يعرف مارتن",
        lines: [
          {
            en: "Nobody came back for the coffee. After an hour it was cold, and Naomi started asking questions.",
            ar: "لم يعد أحد من أجل القهوة. بعد ساعة بردت، وبدأت نعومي تطرح الأسئلة.",
          },
          {
            who: "Bea",
            en: "Martin's wonderful. Terribly punctual. He's always here before me, and I never see him arrive.",
            ar: "مارتن رائع. دقيق جداً في مواعيده. إنه هنا دائماً قبلي، ولا أراه يصل أبداً.",
          },
          {
            who: "Felix",
            en: "Funny guy, Martin. Very quiet, though. You could sit next to him all day and not notice him.",
            ar: "مارتن رجل مضحك. لكنه هادئ جداً. يمكن أن تجلسي بجانبه طوال اليوم ولا تلاحظيه.",
          },
          {
            en: "Everyone liked him, everyone praised him, and everyone's description was strangely vague.",
            ar: "كان الجميع يحبه، والجميع يمدحه، وكان وصف الجميع له غامضاً بشكل غريب.",
          },
          {
            who: "Naomi",
            en: "Could you at least tell me what he looks like, so that I recognize him?",
            ar: "هل يمكنكم على الأقل أن تخبروني كيف يبدو حتى أتعرّف إليه؟",
          },
          {
            en: "Bea said 'tall' at exactly the moment when Felix said 'short', and then both of them became fascinated by their keyboards.",
            ar: "قالت بيا «طويل» في اللحظة نفسها التي قال فيها فيليكس «قصير»، ثم انشغل كلاهما فجأة بلوحة مفاتيحه.",
          },
        ],
        question: {
          en: "What was odd about the things people said about Martin?",
          ar: "ما الغريب في ما قاله الناس عن مارتن؟",
          options: [
            {
              en: "They criticized him for being late every morning",
              ar: "أنهم انتقدوه لتأخره كل صباح",
            },
            {
              en: "They described his family but never his work",
              ar: "أنهم وصفوا عائلته ولم يذكروا عمله",
            },
            {
              en: "They all repeated exactly the same three sentences",
              ar: "أنهم كرروا جميعاً الجمل الثلاث نفسها",
            },
            {
              en: "They praised him without giving any clear details",
              ar: "أنهم مدحوه دون أي تفاصيل واضحة",
            },
          ],
          answer: 3,
          evidence: 3,
        },
      },
      {
        title: "The Jacket",
        titleAr: "السترة",
        lines: [
          {
            en: "At six o'clock the office emptied, and Naomi was left alone with the glass star and desk forty-seven.",
            ar: "في السادسة فرغ المكتب، وبقيت نعومي وحدها مع النجمة الزجاجية والمكتب سبعة وأربعين.",
          },
          {
            en: "His pencils were arranged by length. His calendar was full. His lanyard hung from the lamp, with a card that had no photograph.",
            ar: "كانت أقلامه مرتبة حسب الطول. وتقويمه ممتلئاً. وكان شريط بطاقته معلّقاً على المصباح، وفيه بطاقة بلا صورة.",
          },
          {
            en: "Feeling slightly guilty, she put her hand into the pocket of the jacket and pulled out a small paper label.",
            ar: "وبشيء من الذنب أدخلت يدها في جيب السترة وأخرجت ورقة صغيرة.",
          },
          {
            en: "It was the price tag. In six years, nobody had ever removed it, because nobody had ever worn the jacket.",
            ar: "كانت بطاقة السعر. لم ينزعها أحد منذ ست سنوات، لأن أحداً لم يلبس السترة قط.",
            pause: { after: "It was the price tag." },
          },
          { who: "Naomi", en: "Who are you, Martin Doyle?", ar: "من أنت يا مارتن دويل؟" },
          {
            en: "Behind her, the telephone on desk forty-seven began to ring.",
            ar: "وخلفها بدأ الهاتف على المكتب سبعة وأربعين يرنّ.",
          },
        ],
        question: {
          en: "What did the price tag tell Naomi?",
          ar: "ماذا أخبرت بطاقة السعر نعومي؟",
          options: [
            {
              en: "The jacket had been stolen from a local shop",
              ar: "أن السترة مسروقة من متجر محلي",
            },
            {
              en: "The jacket was there only to make the desk look used",
              ar: "أن السترة موجودة فقط ليبدو المكتب مستعملاً",
            },
            {
              en: "The jacket belonged to somebody far richer than Martin",
              ar: "أن السترة لشخص أغنى بكثير من مارتن",
            },
            {
              en: "The jacket had been a present from the director",
              ar: "أن السترة كانت هدية من المدير",
            },
          ],
          answer: 1,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "Which statement best describes the situation at the end of the day?",
      ar: "أي عبارة تصف الوضع في نهاية اليوم أفضل وصف؟",
      options: [
        {
          en: "The more Naomi learned about Martin, the less real he seemed",
          ar: "كلما عرفت نعومي أكثر عن مارتن بدا أقل واقعية",
        },
        {
          en: "The more Naomi asked, the angrier her new colleagues became",
          ar: "كلما سألت نعومي أكثر ازداد غضب زملائها الجدد",
        },
        {
          en: "The longer Naomi waited, the more Martin wanted to meet her",
          ar: "كلما انتظرت نعومي أكثر ازدادت رغبة مارتن في لقائها",
        },
        {
          en: "The harder Martin worked, the fewer prizes he was given",
          ar: "كلما اجتهد مارتن أكثر قلّت جوائزه",
        },
      ],
      answer: 0,
    },
    words: [
      { word: "impeccable", sentence: "His reports are ___.", hintAr: "لا عيب فيه، ممتاز." },
      {
        word: "cubicle",
        sentence:
          "Desk forty-seven stood in the last ___, beside a window that nobody had cleaned for years.",
        hintAr: "حجيرة في مكتب.",
      },
      { word: "punctual", sentence: "Terribly ___.", hintAr: "دقيق في مواعيده." },
      {
        word: "vague",
        sentence: "Everyone's description was strangely ___.",
        hintAr: "غامض، غير واضح.",
      },
      {
        word: "lanyard",
        sentence: "His ___ hung from the lamp, with a card that had no photograph.",
        hintAr: "شريط بطاقة يُعلّق حول الرقبة.",
      },
    ],
  },
  {
    slug: "the-man-in-the-picture",
    order: 27,
    level: "B2",
    tone: "funny",
    icon: "camera",
    title: "The Man in the Picture",
    titleAr: "الرجل في الصورة",
    summary:
      "Naomi collects everything the company knows about Martin Doyle, and every new fact makes him harder to believe in.",
    summaryAr:
      "تجمع نعومي كل ما تعرفه الشركة عن مارتن دويل، وكل معلومة جديدة تجعل تصديق وجوده أصعب.",
    cast: { Naomi: "ash", "Mr. Thorne": "calm-male", Oscar: "david", Bea: "zara", Felix: "russ" },
    sections: [
      {
        title: "A Voice on the Phone",
        titleAr: "صوت على الهاتف",
        lines: [
          {
            en: "Naomi picked up the phone on desk forty-seven. It was the director, and he sounded delighted.",
            ar: "رفعت نعومي سماعة المكتب سبعة وأربعين. كان المدير، وبدا مسروراً.",
          },
          {
            who: "Mr. Thorne",
            en: "Doyle! Still working at this hour? That's the spirit! I won't disturb you.",
            ar: "دويل! ما زلتَ تعمل في هذه الساعة؟ هذه هي الروح المطلوبة! لن أزعجك.",
          },
          {
            en: "He hung up before she could explain that she was a thirty-year-old woman called Naomi.",
            ar: "أغلق الخط قبل أن تستطيع أن توضّح أنها امرأة في الثلاثين اسمها نعومي.",
          },
          {
            en: "That, she realized, was how it worked. People expected to find Martin, and so they found him.",
            ar: "أدركت أن الأمر يسير هكذا. كان الناس يتوقعون أن يجدوا مارتن، فيجدونه.",
          },
          {
            en: "The next morning she unlocked the personnel files, took out a folder that weighed almost nothing, and began to read.",
            ar: "في الصباح التالي فتحت ملفات الموظفين وأخرجت ملفاً لا يكاد يزن شيئاً وبدأت تقرأ.",
          },
        ],
        question: {
          en: "What did Naomi understand after the director's call?",
          ar: "ماذا فهمت نعومي بعد مكالمة المدير؟",
          options: [
            {
              en: "The director had known the whole truth from the beginning",
              ar: "أن المدير كان يعرف الحقيقة كلها من البداية",
            },
            {
              en: "People saw what they expected to see and never checked",
              ar: "أن الناس يرون ما يتوقعونه ولا يتحققون أبداً",
            },
            {
              en: "Martin usually stayed at the office until very late",
              ar: "أن مارتن يبقى في المكتب عادة حتى وقت متأخر",
            },
            {
              en: "Her own voice sounded very similar to Martin's",
              ar: "أن صوتها يشبه صوت مارتن كثيراً",
            },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "Five Interviews",
        titleAr: "خمس مقابلات",
        lines: [
          {
            en: "She interviewed everyone who sat near desk forty-seven, politely, one at a time, with a notebook on her knee.",
            ar: "قابلت كل من يجلس قرب المكتب سبعة وأربعين، بأدب، واحداً واحداً، ودفترها على ركبتها.",
          },
          {
            who: "Bea",
            en: "He has a lovely wife and, as far as I remember, three sons.",
            ar: "عنده زوجة لطيفة، وعلى ما أذكر ثلاثة أبناء.",
          },
          {
            who: "Felix",
            en: "Poor Martin has always been single. He has a mustache, and I think it frightens people.",
            ar: "المسكين مارتن أعزب دائماً. عنده شارب، وأظن أنه يخيف الناس.",
          },
          {
            who: "Oscar",
            en: "A mustache? He has never had a mustache! I mean, not this week.",
            ar: "شارب؟ لم يكن عنده شارب قط! أقصد، ليس هذا الأسبوع.",
          },
          {
            en: "By noon she had five contradictory portraits of the same man, including one in which he was left-handed and Scottish.",
            ar: "عند الظهر كان عندها خمس صور متناقضة للرجل نفسه، في إحداها هو أعسر واسكتلندي.",
          },
          {
            who: "Naomi",
            en: "Either there are five Martins, or you are all terrible liars.",
            ar: "إما أن هناك خمسة مارتن، أو أنكم جميعاً كاذبون فاشلون.",
          },
        ],
        question: {
          en: "What is the effect of Oscar adding 'not this week'?",
          ar: "ما أثر إضافة أوسكار «ليس هذا الأسبوع»؟",
          options: [
            {
              en: "It persuades Naomi that he knows Martin extremely well",
              ar: "يقنع نعومي بأنه يعرف مارتن جيداً جداً",
            },
            {
              en: "It shows that he is angry with Felix for lying",
              ar: "يبيّن أنه غاضب من فيليكس لأنه كذب",
            },
            {
              en: "It proves that Martin has recently shaved his face",
              ar: "يثبت أن مارتن حلق وجهه مؤخراً",
            },
            {
              en: "It makes his story sound even less believable",
              ar: "يجعل قصته تبدو أقل تصديقاً",
            },
          ],
          answer: 3,
          evidence: 3,
        },
      },
      {
        title: "The Folder",
        titleAr: "الملف",
        lines: [
          {
            en: "The folder contained one photograph. Martin had perfect teeth, perfect hair and the calm expression of a man with no problems.",
            ar: "كان في الملف صورة واحدة. كان لمارتن أسنان مثالية وشعر مثالي وتعبير هادئ لرجل بلا مشكلات.",
          },
          {
            en: "Naomi felt sure that she had seen him somewhere. She finally remembered where when she went to brush her teeth.",
            ar: "كانت نعومي متأكدة أنها رأته في مكان ما. وتذكّرت أخيراً أين عندما ذهبت لتنظّف أسنانها.",
          },
          {
            en: "He was on the box. Martin Doyle was the smiling face of a well-known toothpaste.",
            ar: "كان على العلبة. كان مارتن دويل الوجه المبتسم لمعجون أسنان معروف.",
            pause: { after: "He was on the box." },
          },
          {
            en: "His home address was equally fictitious. Number twelve, Willow Lane, turned out to be a pond.",
            ar: "وكان عنوان بيته وهمياً بالقدر نفسه. فالرقم اثنا عشر في ممر ويلو تبيّن أنه بركة ماء.",
          },
          {
            en: "She stood beside the water in her office shoes, holding the glass star, while a frog looked at her with sympathy.",
            ar: "وقفت بجانب الماء بحذاء العمل تحمل النجمة الزجاجية، بينما نظر إليها ضفدع بتعاطف.",
          },
        ],
        question: {
          en: "Where had Naomi seen Martin's face before?",
          ar: "أين رأت نعومي وجه مارتن من قبل؟",
          options: [
            { en: "In an old newspaper article about a robbery", ar: "في مقال صحفي قديم عن سرقة" },
            {
              en: "On the wall of the director's private office",
              ar: "على جدار مكتب المدير الخاص",
            },
            {
              en: "On the packaging of a common bathroom product",
              ar: "على علبة منتج شائع في الحمّام",
            },
            { en: "In a family photograph on Bea's desk", ar: "في صورة عائلية على مكتب بيا" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "Six Years of Nobody",
        titleAr: "ست سنوات من لا أحد",
        lines: [
          {
            en: "Back at her desk, she wrote down what she knew, crossed out what was impossible, and looked at what was left.",
            ar: "عادت إلى مكتبها وكتبت ما تعرفه، وشطبت المستحيل، ونظرت إلى ما بقي.",
          },
          { en: "Nothing was left.", ar: "لم يبقَ شيء." },
          {
            who: "Naomi",
            en: "The truth about Martin is that he doesn't exist. There has never been a Martin Doyle.",
            ar: "الحقيقة عن مارتن أنه غير موجود. لم يوجد قط.",
          },
          {
            en: "And yet the most elusive man in the company had answered four thousand emails and finished every report on time.",
            ar: "ومع ذلك فإن أكثر رجال الشركة مراوغةً أجاب عن أربعة آلاف رسالة وأنهى كل تقرير في موعده.",
          },
          {
            en: "Work like that doesn't do itself. Somebody had been sitting in the dark, being Martin Doyle.",
            ar: "عمل كهذا لا يُنجز نفسه. كان أحدهم يجلس في الظلام ويكون مارتن دويل.",
          },
          {
            en: "At seven that evening, Naomi turned off her lamp, sat down under desk forty-seven, and waited for her ghost.",
            ar: "في السابعة من ذلك المساء أطفأت نعومي مصباحها وجلست تحت المكتب سبعة وأربعين وانتظرت شبحها.",
          },
        ],
        question: {
          en: "Why did Naomi decide to hide under the desk?",
          ar: "لماذا قررت نعومي الاختباء تحت المكتب؟",
          options: [
            {
              en: "She wanted to catch whoever was doing Martin's work",
              ar: "أرادت أن تمسك بمن يقوم بعمل مارتن",
            },
            {
              en: "She was frightened of the director's bad temper",
              ar: "كانت خائفة من غضب المدير",
            },
            {
              en: "She hoped to steal the jacket without being seen",
              ar: "كانت تأمل أن تسرق السترة دون أن يراها أحد",
            },
            {
              en: "She needed a quiet place where she could sleep",
              ar: "كانت تحتاج إلى مكان هادئ تنام فيه",
            },
          ],
          answer: 0,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "What contradiction is at the center of this episode?",
      ar: "ما التناقض الذي تدور حوله هذه الحلقة؟",
      options: [
        {
          en: "The director wants a hero, but his employees want a holiday",
          ar: "المدير يريد بطلاً وموظفوه يريدون عطلة",
        },
        {
          en: "Martin is famous everywhere, but his salary is extremely low",
          ar: "مارتن مشهور في كل مكان لكن راتبه منخفض جداً",
        },
        {
          en: "Naomi is new at the company, but she knows everybody there",
          ar: "نعومي جديدة في الشركة لكنها تعرف الجميع",
        },
        {
          en: "Martin isn't real, but the work he does certainly is",
          ar: "مارتن غير حقيقي لكن العمل الذي ينجزه حقيقي",
        },
      ],
      answer: 3,
    },
    words: [
      { word: "mustache", sentence: "He has never had a ___!", hintAr: "شارب." },
      {
        word: "contradictory",
        sentence:
          "By noon she had five ___ portraits of the same man, including one in which he was left-handed and Scottish.",
        hintAr: "متناقض.",
      },
      { word: "sympathy", sentence: "A frog looked at her with ___.", hintAr: "تعاطف." },
      {
        word: "fictitious",
        sentence: "His home address was equally ___.",
        hintAr: "وهمي، مختلَق.",
      },
      {
        word: "elusive",
        sentence:
          "The most ___ man in the company had answered four thousand emails and finished every report on time.",
        hintAr: "صعب الإمساك به، مراوغ.",
      },
    ],
  },
  {
    slug: "one-wrong-letter",
    order: 28,
    level: "B2",
    tone: "funny",
    icon: "pizza",
    title: "One Wrong Letter",
    titleAr: "حرف واحد خطأ",
    summary:
      "After dark, the ghost of desk forty-seven finally appears, and it has brought pizza. But a man who doesn't exist is still paid every month.",
    summaryAr:
      "بعد حلول الظلام يظهر شبح المكتب سبعة وأربعين أخيراً، ومعه بيتزا. لكن رجلاً غير موجود ما زال يتقاضى راتباً كل شهر.",
    cast: { Naomi: "ash", Oscar: "david", Bea: "zara", Felix: "russ" },
    sections: [
      {
        title: "The Ghost Has Pizza",
        titleAr: "الشبح معه بيتزا",
        lines: [
          {
            en: "At half past seven the door opened, and three pairs of shoes crossed the carpet towards desk forty-seven.",
            ar: "في السابعة والنصف انفتح الباب وعبرت ثلاثة أزواج من الأحذية السجادة نحو المكتب سبعة وأربعين.",
          },
          {
            who: "Felix",
            en: "Whose turn is it? I was Martin on Monday, and my wrists still hurt.",
            ar: "دور من؟ كنتُ أنا مارتن يوم الاثنين، وما زال معصماي يؤلمانني.",
          },
          {
            who: "Bea",
            en: "Mine. And please stop putting jokes in his emails. Martin isn't funny.",
            ar: "دوري. وأرجوك توقف عن وضع النكات في رسائله. مارتن ليس مضحكاً.",
          },
          {
            who: "Naomi",
            en: "I disagree. I think Martin is hilarious.",
            ar: "لا أوافق. أظن أن مارتن مضحك جداً.",
          },
          {
            en: "Oscar screamed. The pizza rose gracefully into the air, and it landed, cheese down, on Martin's immaculate jacket.",
            ar: "صرخ أوسكار. ارتفعت البيتزا في الهواء برشاقة، وسقطت والجبن إلى الأسفل على سترة مارتن النظيفة تماماً.",
          },
          {
            who: "Oscar",
            en: "All right. Martin Doyle is simply his three colleagues, taking turns. Please don't tell anyone.",
            ar: "حسناً. مارتن دويل هو ببساطة زملاؤه الثلاثة بالتناوب. أرجوكِ لا تخبري أحداً.",
          },
        ],
        question: {
          en: "What does Felix mean by 'I was Martin on Monday'?",
          ar: "ماذا يقصد فيليكس بقوله «كنتُ أنا مارتن يوم الاثنين»؟",
          options: [
            { en: "He acted the part of Martin in a play", ar: "مثّل دور مارتن في مسرحية" },
            {
              en: "He met somebody called Martin on Monday",
              ar: "التقى شخصاً اسمه مارتن يوم الاثنين",
            },
            {
              en: "He did Martin's share of the work that evening",
              ar: "قام بنصيب مارتن من العمل ذلك المساء",
            },
            {
              en: "He had officially changed his name for one day",
              ar: "غيّر اسمه رسمياً ليوم واحد",
            },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "How to Invent a Man",
        titleAr: "كيف تخترع رجلاً",
        lines: [
          {
            en: "They sat on the floor around what remained of the pizza, and it all came out.",
            ar: "جلسوا على الأرض حول ما تبقى من البيتزا، وانكشف كل شيء.",
          },
          {
            who: "Bea",
            en: "Six years ago I was entering the new staff into the payroll. One of them was called Marta Doyle.",
            ar: "قبل ست سنوات كنتُ أُدخل الموظفين الجدد في كشف الرواتب. وكانت إحداهم تُدعى مارتا دويل.",
          },
          {
            who: "Bea",
            en: "I made a typo. I corrected it, I went home, and the next day we had Marta Doyle and Martin Doyle.",
            ar: "ارتكبتُ خطأً مطبعياً. صحّحته وذهبتُ إلى البيت، وفي اليوم التالي كان عندنا مارتا دويل ومارتن دويل.",
          },
          {
            who: "Felix",
            en: "Marta resigned after a week. Martin stayed. Frankly, he has always been the more reliable of the two.",
            ar: "استقالت مارتا بعد أسبوع. وبقي مارتن. بصراحة، كان دائماً الأكثر موثوقية بين الاثنين.",
          },
          {
            who: "Naomi",
            en: "You could have deleted him with one click!",
            ar: "كان بإمكانكم حذفه بنقرة واحدة!",
          },
          {
            who: "Oscar",
            en: "We were going to. But by then, his computer, his desk and his first salary had already arrived.",
            ar: "كنا سنفعل. لكن حينها كان حاسوبه ومكتبه وراتبه الأول قد وصلوا.",
          },
        ],
        question: {
          en: "How did Martin Doyle first come into existence?",
          ar: "كيف ظهر مارتن دويل إلى الوجود أول مرة؟",
          options: [
            {
              en: "Through a small mistake while somebody was typing",
              ar: "من خطأ صغير أثناء الكتابة",
            },
            { en: "As a joke that Felix had planned for weeks", ar: "كنكتة خطط لها فيليكس أسابيع" },
            {
              en: "Through a secret order from the director himself",
              ar: "بأمر سري من المدير نفسه",
            },
            {
              en: "As part of an experiment by the computer team",
              ar: "كجزء من تجربة لفريق الحاسوب",
            },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "The Price of a Secret",
        titleAr: "ثمن السرّ",
        lines: [
          {
            en: "If Martin was paid, Martin had to work. So for six years they had shared his tasks in the evenings.",
            ar: "إذا كان مارتن يتقاضى راتباً فعليه أن يعمل. لذلك تقاسموا مهامه في المساء ست سنوات.",
          },
          {
            en: "They had given him a jacket, a birthday, a sense of duty and, unfortunately, the best results in the department.",
            ar: "منحوه سترة وعيد ميلاد وإحساساً بالواجب، ولسوء الحظ، أفضل النتائج في القسم.",
          },
          {
            who: "Naomi",
            en: "So the whole department is complicit? And nobody has ever said a word?",
            ar: "إذن القسم كله متواطئ؟ ولم يقل أحد كلمة قط؟",
          },
          {
            who: "Felix",
            en: "Everyone makes his coffee. There's a timetable inside the kitchen door.",
            ar: "الجميع يُعدّ قهوته. هناك جدول داخل باب المطبخ.",
          },
          {
            en: "It was the most ridiculous charade Naomi had ever heard of, and she was annoyed to find that she was smiling.",
            ar: "كانت أسخف تمثيلية سمعت بها نعومي في حياتها، وانزعجت حين وجدت نفسها تبتسم.",
          },
        ],
        question: {
          en: "What tone does the narrator use about Martin's 'best results'?",
          ar: "ما النبرة التي يستعملها الراوي بشأن «أفضل نتائج» مارتن؟",
          options: [
            {
              en: "Admiring, because Martin had studied so hard",
              ar: "الإعجاب، لأن مارتن اجتهد كثيراً",
            },
            {
              en: "Bitter, because the others were badly treated",
              ar: "المرارة، لأن الآخرين عوملوا بسوء",
            },
            {
              en: "Frightened, because the results were dangerous",
              ar: "الخوف، لأن النتائج كانت خطرة",
            },
            {
              en: "Ironic, because success only made the lie bigger",
              ar: "السخرية، لأن النجاح جعل الكذبة أكبر فقط",
            },
          ],
          answer: 3,
          evidence: 1,
        },
      },
      {
        title: "The Missing Money",
        titleAr: "المال المفقود",
        lines: [
          {
            en: "Then she stopped smiling, because she had remembered what the really important question was.",
            ar: "ثم توقفت عن الابتسام، لأنها تذكّرت السؤال المهم حقاً.",
          },
          {
            who: "Naomi",
            en: "Six years of salary. That's a fortune. Which of you has it?",
            ar: "رواتب ست سنوات. هذه ثروة. من منكم أخذها؟",
          },
          {
            en: "Nobody reached for the last slice of pizza. Oscar looked at Bea, and Bea looked at the dark window.",
            ar: "لم يمدّ أحد يده إلى آخر قطعة بيتزا. نظر أوسكار إلى بيا، ونظرت بيا إلى النافذة المظلمة.",
            pause: { after: "Nobody reached for the last slice of pizza." },
          },
          {
            who: "Bea",
            en: "None of us has ever touched a cent. I swear on my children.",
            ar: "لم يلمس أحد منا سنتاً واحداً قط. أقسم بأولادي.",
          },
          {
            who: "Oscar",
            en: "If you need a scapegoat, take me. I'm the oldest. But come with us first, on the twenty-eighth.",
            ar: "إن كنتِ تحتاجين إلى كبش فداء فخذيني أنا. أنا الأكبر سناً. لكن تعالي معنا أولاً، يوم الثامن والعشرين.",
          },
          {
            who: "Naomi",
            en: "What happens on the twenty-eighth?",
            ar: "ماذا يحدث يوم الثامن والعشرين؟",
          },
          {
            who: "Oscar",
            en: "That's the day Martin gets paid.",
            ar: "إنه اليوم الذي يتقاضى فيه مارتن راتبه.",
          },
        ],
        question: {
          en: "Why does Oscar offer to take the blame himself?",
          ar: "لماذا يعرض أوسكار أن يتحمل اللوم بنفسه؟",
          options: [
            {
              en: "He secretly spent most of the money on himself",
              ar: "أنفق معظم المال على نفسه سراً",
            },
            {
              en: "He wants to protect the two younger people with him",
              ar: "يريد أن يحمي الشخصين الأصغر معه",
            },
            {
              en: "He is tired of his job and hopes to be dismissed",
              ar: "تعب من عمله ويتمنى أن يُفصل",
            },
            {
              en: "He believes that Naomi has already called the police",
              ar: "يظنّ أن نعومي اتصلت بالشرطة من قبل",
            },
          ],
          answer: 1,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "Which word best describes what the three colleagues have done?",
      ar: "أي وصف يناسب ما فعله الزملاء الثلاثة أكثر؟",
      options: [
        {
          en: "A cruel trick that was meant to hurt the new employee",
          ar: "خدعة قاسية قُصد بها إيذاء الموظفة الجديدة",
        },
        {
          en: "A clever robbery that had been planned for many years",
          ar: "سرقة ذكية خُطّط لها سنوات طويلة",
        },
        {
          en: "A foolish lie that had grown far too big to stop",
          ar: "كذبة حمقاء كبرت أكثر من أن تتوقف",
        },
        {
          en: "A brave protest against the working hours of the company",
          ar: "احتجاج شجاع على ساعات العمل في الشركة",
        },
      ],
      answer: 2,
    },
    words: [
      {
        word: "payroll",
        sentence: "I was entering the new staff into the ___.",
        hintAr: "كشف الرواتب.",
      },
      { word: "typo", sentence: "I made a ___.", hintAr: "خطأ مطبعي." },
      { word: "complicit", sentence: "So the whole department is ___?", hintAr: "متواطئ." },
      {
        word: "charade",
        sentence:
          "It was the most ridiculous ___ Naomi had ever heard of, and she was annoyed to find that she was smiling.",
        hintAr: "تمثيلية، خداع مكشوف.",
      },
      { word: "scapegoat", sentence: "If you need a ___, take me.", hintAr: "كبش فداء." },
    ],
  },
  {
    slug: "the-twenty-eighth",
    order: 29,
    level: "B2",
    tone: "serious",
    icon: "mail",
    title: "The Twenty-Eighth",
    titleAr: "اليوم الثامن والعشرون",
    summary:
      "Naomi follows Martin's salary to a small green door at the edge of town, and meets the reason for the lie.",
    summaryAr: "تتبع نعومي راتب مارتن إلى باب أخضر صغير على أطراف المدينة، وتلتقي سبب الكذبة.",
    cast: { Naomi: "ash", Oscar: "david", Irene: "autumn", "Mr. Thorne": "calm-male" },
    sections: [
      {
        title: "The Green Door",
        titleAr: "الباب الأخضر",
        lines: [
          {
            en: "On the twenty-eighth, Oscar drove Naomi to the edge of town, with a plain brown envelope on his knees.",
            ar: "في الثامن والعشرين قاد أوسكار بنعومي إلى أطراف المدينة، وعلى ركبتيه ظرف بنّي بسيط.",
          },
          {
            en: "He was wearing a tie, she noticed, and he had combed what was left of his hair.",
            ar: "لاحظت أنه يرتدي ربطة عنق، وأنه مشّط ما تبقى من شعره.",
          },
          {
            who: "Oscar",
            en: "Every month, the envelope goes to a widow. She thinks it's a pension from the company.",
            ar: "كل شهر يذهب الظرف إلى أرملة. وهي تظن أنه معاش من الشركة.",
          },
          {
            en: "A small woman opened a green door. Behind her, two teenagers were arguing cheerfully about the last piece of toast.",
            ar: "فتحت امرأة صغيرة القامة باباً أخضر. خلفها كان مراهقان يتجادلان بمرح على آخر قطعة خبز محمص.",
          },
          {
            who: "Irene",
            en: "Oscar! You're two minutes late. I nearly called the hospitals.",
            ar: "أوسكار! تأخرتَ دقيقتين. كدتُ أتصل بالمستشفيات.",
          },
          {
            en: "Her name was Irene Hale, and she had already set four cups on the table.",
            ar: "كان اسمها آيرين هيل، وقد وضعت من قبل أربعة فناجين على الطاولة.",
          },
        ],
        question: {
          en: "What can we tell about Oscar from the way he dressed?",
          ar: "ماذا نفهم عن أوسكار من طريقة لباسه؟",
          options: [
            {
              en: "He was going to an important job interview afterwards",
              ar: "كان ذاهباً بعدها إلى مقابلة عمل مهمة",
            },
            {
              en: "He treated the monthly visit with real respect",
              ar: "كان يعامل الزيارة الشهرية باحترام حقيقي",
            },
            {
              en: "He always wore his best clothes at the office",
              ar: "كان يلبس أفضل ثيابه دائماً في المكتب",
            },
            {
              en: "He wanted to look richer than he really was",
              ar: "أراد أن يبدو أغنى مما هو عليه",
            },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Daniel's Desk",
        titleAr: "مكتب دانيال",
        lines: [
          {
            en: "There was a photograph on the shelf: a man with tired eyes, sitting by a window that Naomi recognized.",
            ar: "كانت على الرف صورة: رجل بعينين متعبتين يجلس قرب نافذة تعرّفت إليها نعومي.",
          },
          {
            who: "Irene",
            en: "Daniel sat there for eleven years. Desk forty-seven. He used to say it had the worst view in Europe.",
            ar: "جلس دانيال هناك إحدى عشرة سنة. المكتب سبعة وأربعون. كان يقول إن له أسوأ إطلالة في أوروبا.",
          },
          {
            en: "One Thursday evening, seven years ago, he had laid his head on his arms as if he were resting.",
            ar: "في مساء خميس قبل سبع سنوات وضع رأسه على ذراعيه كأنه يستريح.",
          },
          {
            who: "Irene",
            en: "His heart, they told me. He was forty-four. Oscar found him, and Oscar has never really forgiven himself.",
            ar: "قلبه، كما قالوا لي. كان في الرابعة والأربعين. وجده أوسكار، ولم يسامح أوسكار نفسه حقاً قط.",
          },
          {
            en: "Oscar studied his cup with enormous attention. When he finally spoke, his voice was hoarse.",
            ar: "حدّق أوسكار في فنجانه باهتمام شديد. وعندما تكلم أخيراً كان صوته مبحوحاً.",
          },
          {
            who: "Oscar",
            en: "I'd gone home early that day.",
            ar: "كنتُ قد ذهبتُ إلى البيت مبكراً ذلك اليوم.",
          },
        ],
        question: {
          en: "Why does Oscar feel guilty about Daniel?",
          ar: "لماذا يشعر أوسكار بالذنب بشأن دانيال؟",
          options: [
            {
              en: "He had argued with Daniel on the morning he died",
              ar: "تشاجر مع دانيال صباح يوم وفاته",
            },
            {
              en: "He had taken Daniel's desk as soon as it was empty",
              ar: "أخذ مكتب دانيال حالما فرغ",
            },
            {
              en: "He had told Irene the wrong date by mistake",
              ar: "أخبر آيرين بالتاريخ الخطأ دون قصد",
            },
            {
              en: "He wasn't there at the moment when he was needed",
              ar: "لم يكن موجوداً في اللحظة التي احتيج فيها إليه",
            },
          ],
          answer: 3,
          evidence: 5,
        },
      },
      {
        title: "One Day",
        titleAr: "يوم واحد",
        lines: [
          {
            en: "The company had an insurance plan for exactly this situation. It should have kept the family for years.",
            ar: "كان للشركة تأمين لمثل هذه الحالة بالضبط. وكان يجب أن يكفي العائلة سنوات.",
          },
          {
            who: "Irene",
            en: "But Daniel's form had been stamped on the second of May, and the deadline was the first.",
            ar: "لكن استمارة دانيال خُتمت في الثاني من أيار، وكان الموعد الأخير هو الأول.",
          },
          {
            who: "Irene",
            en: "One day. The insurer sent me a very polite letter about the importance of dates.",
            ar: "يوم واحد. أرسلت لي شركة التأمين رسالة مهذبة جداً عن أهمية التواريخ.",
          },
          {
            en: "For a technicality, a woman with two small children had been left with a cardboard box of her husband's pencils.",
            ar: "بسبب مسألة شكلية تُركت امرأة مع طفلين صغيرين وصندوق كرتوني فيه أقلام زوجها.",
          },
          {
            en: "A few months later, Bea made her famous mistake, and a salary appeared that belonged to nobody.",
            ar: "بعد أشهر قليلة ارتكبت بيا خطأها الشهير، وظهر راتب لا يملكه أحد.",
          },
          {
            en: "Naomi didn't need to be told the rest.",
            ar: "لم تكن نعومي بحاجة إلى أن يُقال لها الباقي.",
          },
        ],
        question: {
          en: "Why did the insurance company refuse to pay?",
          ar: "لماذا رفضت شركة التأمين الدفع؟",
          options: [
            {
              en: "Because the document was recorded one day too late",
              ar: "لأن الوثيقة سُجّلت متأخرة يوماً واحداً",
            },
            {
              en: "Because Daniel had never told them about his illness",
              ar: "لأن دانيال لم يخبرهم قط بمرضه",
            },
            {
              en: "Because Irene had forgotten to answer their letter",
              ar: "لأن آيرين نسيت أن تردّ على رسالتهم",
            },
            {
              en: "Because the company itself had no insurance at all",
              ar: "لأن الشركة نفسها لم يكن لها أي تأمين",
            },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "Conscience",
        titleAr: "الضمير",
        lines: [
          {
            en: "They drove back in silence. Legally, the situation was simple: it was fraud, and Naomi's job was to report it.",
            ar: "عادا بالسيارة صامتين. قانونياً كان الوضع بسيطاً: إنه احتيال، وعمل نعومي أن تبلّغ عنه.",
          },
          {
            who: "Naomi",
            en: "You stole from the company, Oscar. It doesn't matter how kind it was.",
            ar: "لقد سرقتم من الشركة يا أوسكار. لا يهم كم كان ذلك لطيفاً.",
          },
          {
            who: "Oscar",
            en: "I know. I've had six years to think about it. I'd still rather have your anger than her hunger.",
            ar: "أعرف. كان عندي ست سنوات للتفكير في ذلك. وما زلتُ أفضّل غضبكِ على جوعها.",
          },
          {
            en: "That night her conscience kept her awake. The rules said one thing, and the green door said another.",
            ar: "تلك الليلة أبقاها ضميرها مستيقظة. القوانين تقول شيئاً، والباب الأخضر يقول شيئاً آخر.",
          },
          {
            en: "In the morning, she still hadn't decided. Then a message from the director appeared on her screen.",
            ar: "في الصباح لم تكن قد قررت بعد. ثم ظهرت على شاشتها رسالة من المدير.",
            pause: { after: "In the morning, she still hadn't decided." },
          },
          {
            who: "Mr. Thorne",
            en: "Wonderful news about Doyle! I have plans for that man. Bring him to my office at ten.",
            ar: "أخبار رائعة عن دويل! عندي خطط لهذا الرجل. أحضريه إلى مكتبي في العاشرة.",
          },
        ],
        question: {
          en: "What does Oscar mean by preferring Naomi's anger?",
          ar: "ماذا يقصد أوسكار بتفضيله غضب نعومي؟",
          options: [
            {
              en: "He enjoys making the people in the office furious",
              ar: "يستمتع بإغضاب الناس في المكتب",
            },
            {
              en: "He doesn't believe that Naomi can really be angry",
              ar: "لا يصدّق أن نعومي يمكن أن تغضب حقاً",
            },
            {
              en: "He accepts being punished if the family is safe",
              ar: "يقبل أن يُعاقَب إذا كانت العائلة بأمان",
            },
            {
              en: "He thinks that hunger is Irene's own fault",
              ar: "يظنّ أن الجوع ذنب آيرين نفسها",
            },
          ],
          answer: 2,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "What difficult choice does Naomi face at the end?",
      ar: "ما الخيار الصعب الذي تواجهه نعومي في النهاية؟",
      options: [
        {
          en: "Whether to accept a better job at another company",
          ar: "أن تقبل عملاً أفضل في شركة أخرى أو لا",
        },
        {
          en: "Whether to obey the rules or protect a family",
          ar: "أن تطيع القوانين أو تحمي عائلة",
        },
        {
          en: "Whether to tell Irene how her husband really died",
          ar: "أن تخبر آيرين كيف مات زوجها حقاً أو لا",
        },
        {
          en: "Whether to give the glass star to Oscar or to Bea",
          ar: "أن تعطي النجمة الزجاجية لأوسكار أو لبيا",
        },
      ],
      answer: 1,
    },
    words: [
      {
        word: "pension",
        sentence: "She thinks it's a ___ from the company.",
        hintAr: "معاش تقاعدي.",
      },
      { word: "hoarse", sentence: "When he finally spoke, his voice was ___.", hintAr: "مبحوح." },
      {
        word: "insurer",
        sentence: "The ___ sent me a very polite letter about the importance of dates.",
        hintAr: "شركة التأمين.",
      },
      {
        word: "technicality",
        sentence:
          "For a ___, a woman with two small children had been left with a cardboard box of her husband's pencils.",
        hintAr: "مسألة شكلية، تفصيل قانوني.",
      },
      { word: "conscience", sentence: "That night her ___ kept her awake.", hintAr: "ضمير." },
    ],
  },
  {
    slug: "vice-president-nobody",
    order: 30,
    level: "B2",
    tone: "funny",
    icon: "coffee",
    title: "Vice President Nobody",
    titleAr: "نائب الرئيس لا أحد",
    summary: "The harder they try to get rid of Martin Doyle, the more successful he becomes.",
    summaryAr: "كلما حاولوا التخلص من مارتن دويل أكثر ازداد نجاحه.",
    cast: { Naomi: "ash", "Mr. Thorne": "calm-male", Oscar: "david", Bea: "zara", Felix: "russ" },
    sections: [
      {
        title: "Ten O'Clock",
        titleAr: "الساعة العاشرة",
        lines: [
          {
            en: "At ten o'clock, Naomi entered the director's office alone and announced that Martin was with a dentist.",
            ar: "في العاشرة دخلت نعومي مكتب المدير وحدها وأعلنت أن مارتن عند طبيب الأسنان.",
          },
          {
            who: "Mr. Thorne",
            en: "With those teeth? Extraordinary. Well, sit down. I'm making him vice president.",
            ar: "بتلك الأسنان؟ غريب جداً. حسناً، اجلسي. سأجعله نائباً للرئيس.",
          },
          {
            en: "Naomi sat down, mostly because her legs had stopped working.",
            ar: "جلست نعومي، في الغالب لأن ساقيها توقفتا عن العمل.",
          },
          {
            who: "Mr. Thorne",
            en: "The shareholders are coming on Friday. On Friday, the whole company will hear his speech, and then I'll shake his hand.",
            ar: "المساهمون قادمون يوم الجمعة. يوم الجمعة ستسمع الشركة كلها خطابه، ثم سأصافحه.",
          },
          {
            who: "Naomi",
            en: "He's terribly shy, sir. He hardly ever appears in public.",
            ar: "إنه خجول للغاية يا سيدي. نادراً ما يظهر أمام الناس.",
          },
          {
            who: "Mr. Thorne",
            en: "Nonsense! We speak on the phone all the time. The man is positively eloquent.",
            ar: "هراء! نتحدث على الهاتف طوال الوقت. الرجل بليغ حقاً.",
          },
        ],
        question: {
          en: "Why is the director's last remark amusing?",
          ar: "لماذا تُعدّ ملاحظة المدير الأخيرة مضحكة؟",
          options: [
            {
              en: "He usually speaks to Martin in a foreign language",
              ar: "لأنه يتحدث عادة مع مارتن بلغة أجنبية",
            },
            {
              en: "He has just been told that Martin lost his voice",
              ar: "لأنه أُخبر للتو أن مارتن فقد صوته",
            },
            {
              en: "He is famous for never praising his own employees",
              ar: "لأنه معروف بأنه لا يمدح موظفيه أبداً",
            },
            {
              en: "He does all the talking himself and never listens",
              ar: "لأنه يتكلم طوال الوقت بنفسه ولا يستمع أبداً",
            },
          ],
          answer: 3,
          evidence: 5,
        },
      },
      {
        title: "The Letter",
        titleAr: "الرسالة",
        lines: [
          {
            en: "An emergency meeting was held in the kitchen, beside the coffee timetable.",
            ar: "عُقد اجتماع طارئ في المطبخ بجانب جدول القهوة.",
          },
          {
            who: "Felix",
            en: "It's simple. Martin has to leave. People leave jobs every day, and nobody asks to see the body.",
            ar: "الأمر بسيط. يجب أن يرحل مارتن. الناس يتركون أعمالهم كل يوم ولا أحد يطلب رؤية الجثة.",
          },
          {
            en: "So Bea composed a resignation, two beautiful paragraphs about fresh air, gardening and gratitude.",
            ar: "فكتبت بيا استقالة، فقرتين جميلتين عن الهواء النقي والبستنة والامتنان.",
          },
          {
            en: "Oscar cried a little when he read it. He said that Martin had never expressed himself so openly.",
            ar: "بكى أوسكار قليلاً عندما قرأها. قال إن مارتن لم يعبّر عن نفسه بهذا الصدق قط.",
          },
          {
            en: "They sent it at noon. At four minutes past twelve, the director answered.",
            ar: "أرسلوها عند الظهر. وفي الثانية عشرة وأربع دقائق أجاب المدير.",
            pause: { after: "They sent it at noon." },
          },
          {
            who: "Mr. Thorne",
            en: "Doyle, you clever devil! I respect a man who knows how to negotiate. I'm doubling your salary.",
            ar: "دويل، أيها الداهية! أحترم الرجل الذي يعرف كيف يفاوض. سأضاعف راتبك.",
          },
        ],
        question: {
          en: "How did the director interpret Martin's letter?",
          ar: "كيف فسّر المدير رسالة مارتن؟",
          options: [
            { en: "As a clever way of asking for more money", ar: "كطريقة ذكية لطلب مال أكثر" },
            {
              en: "As a sincere wish to spend time in the garden",
              ar: "كرغبة صادقة في قضاء الوقت في الحديقة",
            },
            {
              en: "As a serious complaint about the office kitchen",
              ar: "كشكوى جدية من مطبخ المكتب",
            },
            { en: "As proof that someone else had written it", ar: "كدليل على أن شخصاً آخر كتبها" },
          ],
          answer: 0,
          evidence: 5,
        },
      },
      {
        title: "Looking for Martin",
        titleAr: "البحث عن مارتن",
        lines: [
          {
            en: "With two days left, they decided to hire an actor. The only one who was free arrived in a cape.",
            ar: "بقي يومان، فقرروا استئجار ممثل. والوحيد المتفرغ وصل مرتدياً عباءة.",
          },
          {
            en: "He wished to play Martin as a man haunted by the sea. Felix walked him gently back to the elevator.",
            ar: "أراد أن يؤدي مارتن كرجل يطارده البحر. فأعاده فيليكس بلطف إلى المصعد.",
          },
          {
            who: "Bea",
            en: "Then one of us must do it. Thorne is gullible. He'd believe a chair if it wore a tie.",
            ar: "إذن يجب أن يفعلها أحدنا. ثورن ساذج. سيصدّق كرسياً لو لبس ربطة عنق.",
          },
          {
            who: "Naomi",
            en: "He's seen all of you every day for years.",
            ar: "لقد رآكم جميعاً كل يوم منذ سنوات.",
          },
          {
            who: "Oscar",
            en: "He has looked at us, Naomi. That isn't the same thing. He calls me Oliver.",
            ar: "لقد نظر إلينا يا نعومي. وهذا ليس الشيء نفسه. إنه يناديني أوليفر.",
          },
        ],
        question: {
          en: "What point is Oscar making about the director?",
          ar: "ما الفكرة التي يوضحها أوسكار عن المدير؟",
          options: [
            {
              en: "He needs glasses but is too proud to wear them",
              ar: "أنه يحتاج إلى نظارة لكنه مغرور لا يلبسها",
            },
            {
              en: "He has never taken a real interest in his staff",
              ar: "أنه لم يهتم حقاً بموظفيه قط",
            },
            {
              en: "He gives friendly nicknames to all his favorites",
              ar: "أنه يطلق ألقاباً ودية على كل المفضلين لديه",
            },
            {
              en: "He watches everyone carefully through the cameras",
              ar: "أنه يراقب الجميع بدقة عبر الكاميرات",
            },
          ],
          answer: 1,
          evidence: 4,
        },
      },
      {
        title: "Friday Is Coming",
        titleAr: "الجمعة قادمة",
        lines: [
          {
            en: "On Thursday night, Naomi asked them, for once, to be discreet, and she told them what she had decided.",
            ar: "مساء الخميس طلبت منهم نعومي لمرة واحدة أن يكونوا كتومين، وأخبرتهم بما قررته.",
          },
          {
            who: "Naomi",
            en: "No actors, and no more lies. Tomorrow I'll walk up there and tell the truth about everything.",
            ar: "لا ممثلين ولا مزيد من الأكاذيب. غداً سأصعد إلى هناك وأقول الحقيقة عن كل شيء.",
          },
          {
            who: "Bea",
            en: "They'll call the police. And what will happen to Irene and the children?",
            ar: "سيتصلون بالشرطة. وماذا سيحدث لآيرين والأولاد؟",
          },
          {
            who: "Naomi",
            en: "I don't know yet. But a lie that needs a vice president is a lie that is going to fall.",
            ar: "لا أعرف بعد. لكن كذبة تحتاج إلى نائب رئيس هي كذبة ستسقط.",
          },
          {
            en: "Nobody argued. Oscar washed Martin's cup very carefully and put it back on the shelf.",
            ar: "لم يجادل أحد. غسل أوسكار فنجان مارتن بعناية شديدة وأعاده إلى الرف.",
          },
          {
            en: "None of them told her that they had each, separately, already made another plan.",
            ar: "لم يخبرها أحد منهم أن كل واحد، على حدة، كان قد وضع خطة أخرى من قبل.",
          },
        ],
        question: {
          en: "What does Naomi's remark about the vice president suggest?",
          ar: "بماذا توحي ملاحظة نعومي عن نائب الرئيس؟",
          options: [
            {
              en: "She would like to have the job of vice president herself",
              ar: "أنها تودّ أن تحصل على منصب نائب الرئيس بنفسها",
            },
            {
              en: "The director is planning to tell the truth as well",
              ar: "أن المدير ينوي قول الحقيقة أيضاً",
            },
            {
              en: "The deception has become too large to survive",
              ar: "أن الخداع صار أكبر من أن يستمر",
            },
            {
              en: "The company needs more than one vice president",
              ar: "أن الشركة تحتاج إلى أكثر من نائب رئيس",
            },
          ],
          answer: 2,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What pattern makes this episode funny?",
      ar: "ما النمط الذي يجعل هذه الحلقة مضحكة؟",
      options: [
        {
          en: "Every attempt to remove Martin makes him more important",
          ar: "كل محاولة لإبعاد مارتن تجعله أكثر أهمية",
        },
        {
          en: "Every time Naomi lies, somebody else loses their job",
          ar: "كلما كذبت نعومي فقد شخص آخر عمله",
        },
        {
          en: "Every letter that Bea writes is sent to the wrong person",
          ar: "كل رسالة تكتبها بيا تصل إلى الشخص الخطأ",
        },
        {
          en: "Every actor they invite turns out to be a shareholder",
          ar: "كل ممثل يدعونه يتبيّن أنه مساهم",
        },
      ],
      answer: 0,
    },
    words: [
      { word: "shareholders", sentence: "The ___ are coming on Friday.", hintAr: "المساهمون." },
      { word: "eloquent", sentence: "The man is positively ___.", hintAr: "بليغ." },
      {
        word: "resignation",
        sentence:
          "Bea composed a ___, two beautiful paragraphs about fresh air, gardening and gratitude.",
        hintAr: "استقالة.",
      },
      { word: "gullible", sentence: "Thorne is ___.", hintAr: "ساذج، سهل الخداع." },
      {
        word: "discreet",
        sentence: "Naomi asked them, for once, to be ___, and she told them what she had decided.",
        hintAr: "كتوم، متحفّظ.",
      },
    ],
  },
  {
    slug: "martin-doyle-speaks",
    order: 31,
    level: "B2",
    tone: "inspiring",
    icon: "sun",
    title: "Martin Doyle Speaks",
    titleAr: "مارتن دويل يتكلم",
    summary:
      "Two hundred people are waiting for a man who doesn't exist. What happens next isn't in anybody's plan.",
    summaryAr: "مئتا شخص ينتظرون رجلاً غير موجود. وما يحدث بعد ذلك ليس في خطة أحد.",
    cast: {
      Naomi: "ash",
      "Mr. Thorne": "calm-male",
      Oscar: "david",
      Bea: "zara",
      Felix: "russ",
      Irene: "autumn",
    },
    sections: [
      {
        title: "The Empty Chair",
        titleAr: "الكرسي الفارغ",
        lines: [
          {
            en: "On Friday morning, two hundred employees filled the great hall, and nine shareholders in dark suits sat in the front row.",
            ar: "صباح الجمعة ملأ مئتا موظف القاعة الكبرى، وجلس تسعة مساهمين ببدلات داكنة في الصف الأول.",
          },
          {
            en: "On the stage there was a podium, a glass of water and a single chair with a card on it: MARTIN DOYLE.",
            ar: "كان على المسرح منبر وكأس ماء وكرسي واحد عليه بطاقة: مارتن دويل.",
          },
          {
            who: "Mr. Thorne",
            en: "Ladies and gentlemen, I have known this man personally for six years. He is like a son to me.",
            ar: "سيداتي وسادتي، أعرف هذا الرجل شخصياً منذ ست سنوات. إنه مثل ابني.",
          },
          {
            who: "Mr. Thorne",
            en: "Please welcome the heart of this company. Martin, come up here!",
            ar: "رحّبوا من فضلكم بقلب هذه الشركة. مارتن، اصعد إلى هنا!",
          },
          {
            en: "The applause went on for a long time, then grew thin, and finally stopped altogether. Nobody came.",
            ar: "استمر التصفيق طويلاً، ثم خفّ، ثم توقف تماماً. ولم يأتِ أحد.",
            pause: { after: "and finally stopped altogether." },
          },
          { en: "Naomi took a deep breath and stood up.", ar: "أخذت نعومي نفساً عميقاً ووقفت." },
        ],
        question: {
          en: "How reliable is the director's description of Martin?",
          ar: "ما مدى صدق وصف المدير لمارتن؟",
          options: [
            {
              en: "Completely, because the two men are members of one family",
              ar: "تماماً، لأن الرجلين من عائلة واحدة",
            },
            {
              en: "Not at all, since he claims a friendship he never had",
              ar: "لا يُعتمد عليه أبداً، لأنه يدّعي صداقة لم توجد",
            },
            {
              en: "Mostly, although he exaggerates the number of years",
              ar: "إلى حد كبير، وإن بالغ في عدد السنوات",
            },
            {
              en: "Hardly, since he has confused Martin with Daniel",
              ar: "بالكاد، لأنه خلط بين مارتن ودانيال",
            },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "I Am Martin",
        titleAr: "أنا مارتن",
        lines: [
          {
            en: "Before she could say a word, a chair scraped across the floor behind her.",
            ar: "وقبل أن تقول كلمة احتكّ كرسي بالأرض خلفها.",
          },
          { who: "Oscar", en: "I'm Martin Doyle.", ar: "أنا مارتن دويل." },
          {
            en: "He was pale, but he was standing very straight, with his combed hair and his best tie.",
            ar: "كان شاحباً، لكنه كان واقفاً مستقيماً جداً، بشعره الممشط وأفضل ربطة عنق لديه.",
          },
          {
            who: "Bea",
            en: "Sit down, Oscar. You're a hopeless impostor. I'm Martin Doyle, and I have been every Wednesday.",
            ar: "اجلس يا أوسكار. أنت منتحل فاشل. أنا مارتن دويل، وكنتُ كذلك كل أربعاء.",
          },
          {
            who: "Felix",
            en: "This is embarrassing, because I am also Martin Doyle.",
            ar: "هذا محرج، لأنني أنا أيضاً مارتن دويل.",
          },
          {
            en: "The director looked from one to the other, and his smile began to slip.",
            ar: "نظر المدير من واحد إلى آخر، وبدأت ابتسامته تتلاشى.",
          },
        ],
        question: {
          en: "What was each of the three trying to do?",
          ar: "ماذا كان كل من الثلاثة يحاول أن يفعل؟",
          options: [
            {
              en: "Win the prize money before the other two did",
              ar: "أن يفوز بمال الجائزة قبل الاثنين الآخرين",
            },
            {
              en: "Make the director laugh in front of his guests",
              ar: "أن يُضحك المدير أمام ضيوفه",
            },
            {
              en: "Take all the blame so that the others would be safe",
              ar: "أن يتحمل اللوم كله ليكون الآخران بأمان",
            },
            {
              en: "Prove that the real Martin had left the building",
              ar: "أن يثبت أن مارتن الحقيقي غادر المبنى",
            },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "Two Hundred Martins",
        titleAr: "مئتا مارتن",
        lines: [
          {
            en: "Then the receptionist stood up, quietly. She had made the coffee every second Tuesday.",
            ar: "ثم وقفت موظفة الاستقبال بهدوء. كانت تُعدّ القهوة كل ثلاثاء ثانٍ.",
          },
          {
            en: "The man who cleaned the windows stood up, and the two sisters from the mail room, and all of the third floor.",
            ar: "ووقف الرجل الذي ينظف النوافذ، والأختان من غرفة البريد، والطابق الثالث كله.",
          },
          {
            en: "There had been no meeting and no signal. It was simply unanimous.",
            ar: "لم يكن هناك اجتماع ولا إشارة. كان الأمر ببساطة بالإجماع.",
          },
          {
            en: "Row after row they rose, until the only people still sitting down were the nine shareholders.",
            ar: "وقفوا صفاً بعد صف حتى لم يبقَ جالساً إلا المساهمون التسعة.",
          },
          {
            en: "By the end of the morning, Martin Doyle was everyone.",
            ar: "في نهاية الصباح كان مارتن دويل هو الجميع.",
          },
          {
            who: "Mr. Thorne",
            en: "Will somebody please tell me which one of you I've been paying?",
            ar: "هل يخبرني أحدكم من فضلكم لمن كنتُ أدفع منكم؟",
          },
        ],
        question: {
          en: "What does the scene suggest about the employees?",
          ar: "بماذا يوحي المشهد عن الموظفين؟",
          options: [
            {
              en: "They had rehearsed the moment carefully for weeks",
              ar: "أنهم تدربوا على اللحظة أسابيع بعناية",
            },
            {
              en: "They were afraid of losing their places in the hall",
              ar: "أنهم خافوا أن يفقدوا أماكنهم في القاعة",
            },
            {
              en: "They were eager to impress the nine shareholders",
              ar: "أنهم أرادوا إثارة إعجاب المساهمين التسعة",
            },
            {
              en: "They had all known the secret and had all protected it",
              ar: "أنهم جميعاً عرفوا السر وحافظوا عليه",
            },
          ],
          answer: 3,
          evidence: 2,
        },
      },
      {
        title: "The Speech",
        titleAr: "الخطاب",
        lines: [
          {
            en: "Naomi walked to the microphone. She hadn't prepared a speech, so she told them about a green door.",
            ar: "مشت نعومي إلى الميكروفون. لم تكن قد أعدّت خطاباً، فحدّثتهم عن باب أخضر.",
          },
          {
            who: "Naomi",
            en: "You wanted to honor the heart of this company. He sat at desk forty-seven, and his name was Daniel Hale.",
            ar: "أردتم تكريم قلب هذه الشركة. لقد جلس على المكتب سبعة وأربعين، وكان اسمه دانيال هيل.",
          },
          {
            en: "When she had finished, there was no ovation. There was something better: two hundred people not making a sound.",
            ar: "عندما انتهت لم يكن هناك تصفيق حار. كان هناك ما هو أفضل: مئتا شخص لا يصدرون صوتاً.",
            pause: { after: "There was something better:" },
          },
          {
            who: "Mr. Thorne",
            en: "Very commendable. Very moving. It is also fraud, and you have until Monday to return every cent.",
            ar: "أمر جدير بالثناء. ومؤثر جداً. وهو أيضاً احتيال، وأمامكم حتى الاثنين لإعادة كل سنت.",
          },
          {
            en: "At the back of the hall, a small woman in a green coat had heard everything. Oscar closed his eyes.",
            ar: "في آخر القاعة كانت امرأة صغيرة القامة بمعطف أخضر قد سمعت كل شيء. أغمض أوسكار عينيه.",
          },
          {
            who: "Irene",
            en: "You told me it was a pension, Oscar. I came today to say thank you.",
            ar: "قلتَ لي إنه معاش يا أوسكار. جئتُ اليوم لأقول شكراً.",
          },
        ],
        question: {
          en: "Why was the silence 'better' than clapping?",
          ar: "لماذا كان الصمت «أفضل» من التصفيق؟",
          options: [
            {
              en: "It showed how deeply her words had affected people",
              ar: "لأنه بيّن كم أثّرت كلماتها في الناس بعمق",
            },
            {
              en: "It allowed the director to continue his own speech",
              ar: "لأنه سمح للمدير بمواصلة خطابه",
            },
            {
              en: "It meant that nobody had understood the story",
              ar: "لأنه يعني أن أحداً لم يفهم القصة",
            },
            {
              en: "It gave the shareholders enough time to leave",
              ar: "لأنه أعطى المساهمين وقتاً كافياً للمغادرة",
            },
          ],
          answer: 0,
          evidence: 2,
        },
      },
    ],
    closing: {
      en: "What makes the end of this episode painful?",
      ar: "ما الذي يجعل نهاية هذه الحلقة مؤلمة؟",
      options: [
        {
          en: "Martin Doyle has decided to leave the company forever",
          ar: "قرر مارتن دويل ترك الشركة إلى الأبد",
        },
        {
          en: "Irene learns the truth just when she wanted to thank them",
          ar: "تعرف آيرين الحقيقة في اللحظة التي أرادت فيها أن تشكرهم",
        },
        {
          en: "Naomi forgets the most important part of her speech",
          ar: "تنسى نعومي أهم جزء من خطابها",
        },
        {
          en: "The employees begin to argue with each other in public",
          ar: "يبدأ الموظفون بالتشاجر أمام الناس",
        },
      ],
      answer: 1,
    },
    words: [
      {
        word: "podium",
        sentence:
          "On the stage there was a ___, a glass of water and a single chair with a card on it: MARTIN DOYLE.",
        hintAr: "منبر، منصة.",
      },
      { word: "impostor", sentence: "You're a hopeless ___.", hintAr: "منتحل شخصية." },
      { word: "unanimous", sentence: "It was simply ___.", hintAr: "بالإجماع." },
      {
        word: "ovation",
        sentence: "When she had finished, there was no ___.",
        hintAr: "تصفيق حار.",
      },
      { word: "commendable", sentence: "Very ___.", hintAr: "جدير بالثناء." },
    ],
  },
  {
    slug: "the-first-of-may",
    order: 32,
    level: "B2",
    tone: "inspiring",
    icon: "cat",
    title: "The First of May",
    titleAr: "الأول من أيار",
    summary:
      "Naomi has one weekend, one cellar and eleven boxes of old paper to save four people she has come to love. The last episode.",
    summaryAr:
      "أمام نعومي عطلة أسبوع واحدة وقبو واحد وأحد عشر صندوقاً من الورق القديم لتنقذ أربعة أشخاص أحبتهم. الحلقة الأخيرة.",
    cast: {
      Naomi: "ash",
      "Mr. Thorne": "calm-male",
      Oscar: "david",
      Bea: "zara",
      Felix: "russ",
      Irene: "autumn",
    },
    sections: [
      {
        title: "Eleven Boxes",
        titleAr: "أحد عشر صندوقاً",
        lines: [
          {
            en: "Naomi spent Saturday in the cellar with the company's oldest records, a flashlight and a bag of apples.",
            ar: "أمضت نعومي السبت في القبو مع أقدم سجلات الشركة ومصباح وكيس تفاح.",
          },
          {
            en: "Something about that date had bothered her since the green door. Daniel Hale, they said, was meticulous.",
            ar: "كان في ذلك التاريخ شيء يزعجها منذ الباب الأخضر. كان دانيال هيل، كما قالوا، شديد الدقة.",
          },
          {
            en: "A man who arranges his pencils by length does not hand in the most important paper of his life a day late.",
            ar: "الرجل الذي يرتب أقلامه حسب الطول لا يسلّم أهم ورقة في حياته متأخرة يوماً.",
          },
          {
            en: "On Sunday at midnight, in the eleventh box, she found a photograph of Sebastian Thorne dressed as an emperor.",
            ar: "في منتصف ليل الأحد، في الصندوق الحادي عشر، وجدت صورة لسيباستيان ثورن بزيّ إمبراطور.",
          },
          {
            en: "She read the date on the back, and she laughed so loudly that she frightened a mouse.",
            ar: "قرأت التاريخ على ظهرها وضحكت بصوت عالٍ حتى أخافت فأراً.",
            pause: { after: "She read the date on the back," },
          },
        ],
        question: {
          en: "Why did Naomi doubt that Daniel had been late?",
          ar: "لماذا شكّت نعومي في أن دانيال تأخر؟",
          options: [
            {
              en: "Irene had shown her a copy of the original form",
              ar: "أرتها آيرين نسخة من الاستمارة الأصلية",
            },
            {
              en: "The director had admitted his mistake on Friday",
              ar: "اعترف المدير بخطئه يوم الجمعة",
            },
            {
              en: "Oscar remembered that Daniel had delivered it early",
              ar: "تذكّر أوسكار أن دانيال سلّمها مبكراً",
            },
            {
              en: "It didn't fit what she knew about his character",
              ar: "لم يتفق ذلك مع ما تعرفه عن طبعه",
            },
          ],
          answer: 3,
          evidence: 2,
        },
      },
      {
        title: "The Emperor's Birthday",
        titleAr: "عيد ميلاد الإمبراطور",
        lines: [
          {
            en: "On Monday morning, Oscar, Bea and Felix stood in front of the director's desk like children who had broken a window.",
            ar: "صباح الاثنين وقف أوسكار وبيا وفيليكس أمام مكتب المدير كأطفال كسروا نافذة.",
          },
          {
            who: "Naomi",
            en: "On the last day for the form, this office was closed. Every door was locked, by your order.",
            ar: "في اليوم الأخير للاستمارة كان هذا المكتب مغلقاً. كان كل باب مقفلاً بأمر منك.",
          },
          {
            who: "Mr. Thorne",
            en: "Absurd! This company has never closed on a working day. Who would do such a thing?",
            ar: "سخيف! هذه الشركة لم تغلق قط في يوم عمل. من يفعل شيئاً كهذا؟",
          },
          {
            en: "Naomi laid the photograph on the desk. There was a cake the size of a car, and a banner: HAPPY FIFTIETH, MAY 1.",
            ar: "وضعت نعومي الصورة على المكتب. كانت فيها كعكة بحجم سيارة ولافتة: عيد خمسين سعيد، ١ أيار.",
          },
          {
            who: "Naomi",
            en: "You gave everybody the day off, sir, and you made them come to your party.",
            ar: "لقد منحت الجميع إجازة يا سيدي وجعلتهم يأتون إلى حفلتك.",
          },
          {
            en: "For once in his life, Sebastian Thorne had remembered a face, and it was his own.",
            ar: "لمرة واحدة في حياته تذكّر سيباستيان ثورن وجهاً، وكان وجهه هو.",
          },
        ],
        question: {
          en: "What is the photograph important evidence of?",
          ar: "على ماذا تُعدّ الصورة دليلاً مهماً؟",
          options: [
            {
              en: "Daniel couldn't have handed in his form on the first",
              ar: "لم يكن بإمكان دانيال تسليم استمارته في الأول",
            },
            {
              en: "The director had spent the company's money on costumes",
              ar: "أنفق المدير مال الشركة على الأزياء",
            },
            {
              en: "Daniel had enjoyed himself at the party all evening",
              ar: "استمتع دانيال بالحفلة طوال المساء",
            },
            {
              en: "The banner had been printed with the wrong date",
              ar: "طُبعت اللافتة بتاريخ خطأ",
            },
          ],
          answer: 0,
          evidence: 1,
        },
      },
      {
        title: "Page Two",
        titleAr: "الصفحة الثانية",
        lines: [
          {
            en: "Then Felix turned to the second page of the insurance contract, which nobody had read in seven years.",
            ar: "ثم فتح فيليكس الصفحة الثانية من عقد التأمين التي لم يقرأها أحد منذ سبع سنوات.",
          },
          {
            who: "Felix",
            en: "If the office is closed, the deadline moves to the next working day. It isn't a loophole. It's the rule.",
            ar: "إذا كان المكتب مغلقاً ينتقل الموعد إلى يوم العمل التالي. هذه ليست ثغرة. إنها القاعدة.",
          },
          {
            who: "Bea",
            en: "So Daniel was on time. He was always on time.",
            ar: "إذن كان دانيال في الموعد. كان دائماً في الموعد.",
          },
          {
            who: "Naomi",
            en: "The company made the mistake, and the company never checked it. You owe Irene seven years of compensation, with interest.",
            ar: "الشركة هي التي أخطأت، ولم تتحقق من ذلك قط. أنتم مدينون لآيرين بتعويض سبع سنوات مع الفوائد.",
          },
          {
            en: "Oscar had already done the sum, twice. It was almost three times as much as Martin Doyle had ever earned.",
            ar: "كان أوسكار قد أجرى الحساب من قبل مرتين. كان المبلغ نحو ثلاثة أضعاف كل ما كسبه مارتن دويل.",
          },
          {
            who: "Oscar",
            en: "We'll give back Martin's money, every cent. Then you give Irene hers, and it wasn't charity. It was hers all along.",
            ar: "سنعيد مال مارتن، كل سنت. ثم تعطي آيرين مالها، ولم يكن صدقة. كان لها منذ البداية.",
          },
        ],
        question: {
          en: "Why does Felix insist that it isn't a trick?",
          ar: "لماذا يصرّ فيليكس على أنها ليست حيلة؟",
          options: [
            { en: "He is afraid that Naomi will be angry with him", ar: "يخاف أن تغضب نعومي منه" },
            {
              en: "The contract clearly gives Irene the right to be paid",
              ar: "العقد يمنح آيرين بوضوح حق الدفع",
            },
            {
              en: "The director has accused him of changing the page",
              ar: "اتهمه المدير بتغيير الصفحة",
            },
            {
              en: "He wrote that part of the contract himself years ago",
              ar: "كتب هذا الجزء من العقد بنفسه قبل سنوات",
            },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "A Quiet Retirement",
        titleAr: "تقاعد هادئ",
        lines: [
          {
            en: "The shareholders, who disliked courts and loved newspapers even less, agreed before lunch.",
            ar: "وافق المساهمون قبل الغداء، فهم يكرهون المحاكم ويكرهون الصحف أكثر.",
          },
          {
            en: "Irene forgave Oscar on the twenty-eighth. She waited until then because that was the day he always came.",
            ar: "سامحت آيرين أوسكار في الثامن والعشرين. انتظرت حتى ذلك الحين لأنه اليوم الذي يأتي فيه دائماً.",
          },
          {
            who: "Irene",
            en: "You're two minutes late again. And this time, bring the others in from the car.",
            ar: "تأخرتَ دقيقتين مرة أخرى. وهذه المرة أدخل الآخرين من السيارة.",
          },
          {
            en: "There was a small party for Martin Doyle's retirement. The jacket, professionally cleaned, was given the glass star.",
            ar: "أُقيمت حفلة صغيرة لتقاعد مارتن دويل. ومُنحت السترة، بعد تنظيفها باحتراف، النجمة الزجاجية.",
          },
          {
            en: "Naomi deleted him herself, with one click. Desk forty-seven got a clean window and a plant.",
            ar: "حذفته نعومي بنفسها بنقرة واحدة. وحصل المكتب سبعة وأربعون على نافذة نظيفة ونبتة.",
          },
          {
            en: "The next morning there was one new email on her screen, from an address that no longer existed: 'Thank you. M. D.'",
            ar: "في الصباح التالي كانت على شاشتها رسالة جديدة واحدة من عنوان لم يعد موجوداً: «شكراً لكِ. م. د.»",
          },
        ],
        question: {
          en: "What effect does the final email have on the story?",
          ar: "ما أثر الرسالة الأخيرة على القصة؟",
          options: [
            {
              en: "It proves that Naomi had deleted the wrong employee",
              ar: "تثبت أن نعومي حذفت الموظف الخطأ",
            },
            {
              en: "It warns her that the director is still very angry",
              ar: "تحذّرها من أن المدير ما زال غاضباً جداً",
            },
            {
              en: "It leaves a small, playful mystery without an answer",
              ar: "تترك لغزاً صغيراً مرحاً بلا جواب",
            },
            {
              en: "It explains who had really taken the missing money",
              ar: "توضّح من أخذ المال المفقود حقاً",
            },
          ],
          answer: 2,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "What idea does the whole series finally defend?",
      ar: "ما الفكرة التي يدافع عنها المسلسل كله في النهاية؟",
      options: [
        {
          en: "A company should always choose profit before people",
          ar: "على الشركة أن تختار الربح قبل الناس دائماً",
        },
        {
          en: "A good lie is safer than a dangerous and painful truth",
          ar: "الكذبة الجيدة أكثر أماناً من حقيقة خطرة ومؤلمة",
        },
        {
          en: "A person must never question the decisions of a director",
          ar: "لا يجوز للمرء أن يناقش قرارات المدير أبداً",
        },
        {
          en: "Kindness starts things, but it takes the truth to finish them",
          ar: "اللطف يبدأ الأشياء لكن الحقيقة هي التي تُنهيها",
        },
      ],
      answer: 3,
    },
    words: [
      {
        word: "meticulous",
        sentence: "Daniel Hale, they said, was ___.",
        hintAr: "شديد الدقة والعناية.",
      },
      {
        word: "banner",
        sentence: "There was a cake the size of a car, and a ___: HAPPY FIFTIETH, MAY 1.",
        hintAr: "لافتة.",
      },
      { word: "loophole", sentence: "It isn't a ___.", hintAr: "ثغرة قانونية." },
      {
        word: "compensation",
        sentence: "You owe Irene seven years of ___, with interest.",
        hintAr: "تعويض مالي.",
      },
      {
        word: "retirement",
        sentence: "There was a small party for Martin Doyle's ___.",
        hintAr: "تقاعد.",
      },
    ],
  },
];

export const EMPLOYEE_EXAMS: Record<string, PassageExamSeed> = {
  "desk-forty-seven": [
    q(
      "What had Sebastian Thorne inherited from his father?",
      "ماذا ورث سيباستيان ثورن عن والده؟",
      1,
      ["A house by the sea and a collection of clocks", "بيتاً على البحر ومجموعة ساعات"],
      ["The company, a golden pen and a love of speeches", "الشركة وقلماً ذهبياً وحب الخطابات"],
      ["A glass star with his own name on it", "نجمة زجاجية عليها اسمه"],
      ["Nothing except some very old office furniture", "لا شيء سوى أثاث مكتبي قديم جداً"],
    ),
    tf(
      "The coffee on Martin's desk was already cold when Naomi arrived.",
      "كانت القهوة على مكتب مارتن باردة من قبل عندما وصلت نعومي.",
      false,
    ),
    q(
      "How did Bea and Felix describe Martin's height?",
      "كيف وصف بيا وفيليكس طول مارتن؟",
      3,
      ["They both said that he was unusually tall", "قال كلاهما إنه طويل بشكل غير عادي"],
      ["They both refused to say anything about it", "رفض كلاهما قول أي شيء عنه"],
      ["They asked Oscar to answer instead of them", "طلبا من أوسكار أن يجيب بدلاً منهما"],
      ["They gave opposite answers at the same time", "أعطيا جوابين متعاكسين في الوقت نفسه"],
    ),
    tf(
      "Martin's identity card had no photograph on it.",
      "لم تكن على بطاقة تعريف مارتن صورة.",
      true,
    ),
    q(
      "What happened just after Naomi spoke to the empty desk?",
      "ماذا حدث بعد أن خاطبت نعومي المكتب الفارغ مباشرة؟",
      2,
      ["Oscar came back to collect his jacket", "عاد أوسكار ليأخذ سترته"],
      ["All the lights in the building went out", "انطفأت كل أضواء المبنى"],
      ["The phone on the desk started to ring", "بدأ الهاتف على المكتب يرنّ"],
      ["The glass star fell and broke on the floor", "سقطت النجمة الزجاجية وانكسرت على الأرض"],
    ),
  ],
  "the-man-in-the-picture": [
    q(
      "Why did Mr. Thorne hang up so quickly?",
      "لماذا أغلق السيد ثورن الخط بهذه السرعة؟",
      0,
      ["He didn't want to interrupt Martin's work", "لم يرد أن يقاطع عمل مارتن"],
      ["He recognized Naomi's voice immediately", "تعرّف إلى صوت نعومي فوراً"],
      ["He was late for an important speech", "كان متأخراً عن خطاب مهم"],
      ["He had dialed the wrong number by accident", "اتصل بالرقم الخطأ دون قصد"],
    ),
    tf(
      "Bea and Felix agreed about whether Martin was married.",
      "اتفق بيا وفيليكس على ما إذا كان مارتن متزوجاً.",
      false,
    ),
    q(
      "What did Naomi discover at number twelve, Willow Lane?",
      "ماذا اكتشفت نعومي في الرقم اثني عشر من ممر ويلو؟",
      1,
      ["A toothpaste factory that had closed down", "مصنع معجون أسنان مغلقاً"],
      ["A stretch of water instead of a house", "مساحة ماء بدلاً من بيت"],
      ["A family with three very noisy sons", "عائلة فيها ثلاثة أبناء مزعجين"],
      ["A second office belonging to the company", "مكتباً ثانياً تابعاً للشركة"],
    ),
    tf(
      "Martin's reports had always been finished on time.",
      "كانت تقارير مارتن تُنجز دائماً في موعدها.",
      true,
    ),
    q(
      "What does Naomi mean when she calls the visitor her ghost?",
      "ماذا تقصد نعومي عندما تسمّي الزائر شبحها؟",
      2,
      ["A former employee who died in the building", "موظفاً سابقاً مات في المبنى"],
      ["A character from a film she enjoyed as a child", "شخصية من فيلم أحبته في طفولتها"],
      ["The unknown person who acts as Martin", "الشخص المجهول الذي يؤدي دور مارتن"],
      ["The director, who often works late", "المدير الذي يعمل كثيراً حتى وقت متأخر"],
    ),
  ],
  "one-wrong-letter": [
    q(
      "Why did Bea ask Felix to stop writing jokes?",
      "لماذا طلبت بيا من فيليكس أن يتوقف عن كتابة النكات؟",
      3,
      ["The director had complained about them", "اشتكى المدير منها"],
      ["They were offensive to some customers", "كانت مسيئة لبعض الزبائن"],
      ["She preferred to write the jokes herself", "كانت تفضّل أن تكتب النكات بنفسها"],
      ["They didn't suit Martin's serious character", "لم تناسب شخصية مارتن الجادة"],
    ),
    tf(
      "Marta Doyle was a real person who left after a week.",
      "كانت مارتا دويل شخصاً حقيقياً ترك العمل بعد أسبوع.",
      true,
    ),
    q(
      "Where was the timetable for Martin's coffee kept?",
      "أين كان جدول قهوة مارتن؟",
      0,
      ["On the inside of a door in the kitchen", "على الجانب الداخلي من باب في المطبخ"],
      ["Under the keyboard on desk forty-seven", "تحت لوحة المفاتيح على المكتب سبعة وأربعين"],
      ["In the pocket of the pizza-covered jacket", "في جيب السترة المغطاة بالبيتزا"],
      ["In the folder with the personnel files", "في ملف سجلات الموظفين"],
    ),
    tf(
      "Oscar admitted that he had spent some of Martin's money.",
      "اعترف أوسكار بأنه أنفق بعض مال مارتن.",
      false,
    ),
    q(
      "Why hadn't they simply deleted Martin at the beginning?",
      "لماذا لم يحذفوا مارتن ببساطة في البداية؟",
      1,
      ["The computer system refused to accept the change", "رفض النظام قبول التغيير"],
      [
        "The company had already started treating him as real",
        "كانت الشركة قد بدأت تعامله كشخص حقيقي",
      ],
      ["They were planning to sell his desk and computer", "كانوا ينوون بيع مكتبه وحاسوبه"],
      ["Marta Doyle had begged them to keep him", "توسلت إليهم مارتا دويل أن يبقوه"],
    ),
  ],
  "the-twenty-eighth": [
    q(
      "What were the teenagers doing when the visitors arrived?",
      "ماذا كان المراهقان يفعلان عندما وصل الزائران؟",
      2,
      ["Doing their homework in complete silence", "يكتبان واجباتهما في صمت تام"],
      ["Setting the table for an early dinner", "يعدّان الطاولة لعشاء مبكر"],
      ["Having a friendly argument about food", "يتجادلان بودّ على الطعام"],
      ["Waiting by the window for Oscar's car", "ينتظران سيارة أوسكار قرب النافذة"],
    ),
    tf(
      "Daniel had worked at the same desk that Martin used later.",
      "كان دانيال يعمل على المكتب نفسه الذي صار لمارتن لاحقاً.",
      true,
    ),
    q(
      "What did Daniel used to say about his view?",
      "ماذا كان دانيال يقول عن إطلالته؟",
      0,
      ["That no other view in Europe was as bad", "أنه لا توجد إطلالة أسوأ منها في أوروبا"],
      ["That it helped him to relax after lunch", "أنها تساعده على الاسترخاء بعد الغداء"],
      ["That he could see his own house from there", "أنه يستطيع رؤية بيته من هناك"],
      ["That the director was jealous of it", "أن المدير يغار منها"],
    ),
    tf(
      "Irene knew exactly where the money in the envelope came from.",
      "كانت آيرين تعرف بالضبط من أين يأتي المال في الظرف.",
      false,
    ),
    q(
      "What did Irene receive after her husband's death?",
      "ماذا تلقّت آيرين بعد وفاة زوجها؟",
      3,
      ["A large payment and an apology from the director", "مبلغاً كبيراً واعتذاراً من المدير"],
      ["An offer of a job in the accounts department", "عرض عمل في قسم الحسابات"],
      ["A personal visit from the insurance company", "زيارة شخصية من شركة التأمين"],
      ["A letter about dates and a box of pencils", "رسالة عن التواريخ وصندوق أقلام"],
    ),
  ],
  "vice-president-nobody": [
    q(
      "What excuse did Naomi give for Martin's absence?",
      "ما العذر الذي قدمته نعومي لغياب مارتن؟",
      1,
      ["He was meeting the shareholders at the airport", "أنه يستقبل المساهمين في المطار"],
      ["He had an appointment about his teeth", "أن عنده موعداً بشأن أسنانه"],
      ["He was busy writing his resignation", "أنه مشغول بكتابة استقالته"],
      ["He had caught a cold near a pond", "أنه أُصيب بالزكام قرب بركة"],
    ),
    tf(
      "The director accepted Martin's resignation immediately.",
      "قبل المدير استقالة مارتن فوراً.",
      false,
    ),
    q(
      "Why was the actor sent away?",
      "لماذا صُرف الممثل؟",
      3,
      ["He demanded far more money than they could pay", "طلب مالاً أكثر بكثير مما يستطيعون دفعه"],
      ["He recognized the director from an old film", "تعرّف إلى المدير من فيلم قديم"],
      ["He refused to wear a cape on the stage", "رفض أن يلبس عباءة على المسرح"],
      ["He had a strange and dramatic idea of Martin", "كانت عنده فكرة غريبة ودرامية عن مارتن"],
    ),
    tf(
      "Mr. Thorne regularly called Oscar by the wrong name.",
      "كان السيد ثورن ينادي أوسكار عادة باسم خطأ.",
      true,
    ),
    q(
      "What did the three colleagues hide from Naomi on Thursday?",
      "ماذا أخفى الزملاء الثلاثة عن نعومي يوم الخميس؟",
      2,
      ["They had already spoken to the police", "أنهم تحدثوا إلى الشرطة من قبل"],
      ["They had broken Martin's favorite cup", "أنهم كسروا فنجان مارتن المفضل"],
      ["They had secret plans of their own", "أن لكل منهم خطة سرية خاصة"],
      ["They were all leaving the company", "أنهم جميعاً سيتركون الشركة"],
    ),
  ],
  "martin-doyle-speaks": [
    q(
      "Who was sitting in the front row?",
      "من كان يجلس في الصف الأول؟",
      2,
      ["The families of the oldest employees", "عائلات أقدم الموظفين"],
      ["The actor and his noisy friends", "الممثل وأصدقاؤه المزعجون"],
      ["The people who own part of the company", "الأشخاص الذين يملكون جزءاً من الشركة"],
      ["The whole staff of the mail room", "كل موظفي غرفة البريد"],
    ),
    tf(
      "The employees had agreed on a secret signal before the meeting.",
      "اتفق الموظفون على إشارة سرية قبل الاجتماع.",
      false,
    ),
    q(
      "What did Bea say about her Wednesdays?",
      "ماذا قالت بيا عن أيام الأربعاء؟",
      0,
      ["That she had always been Martin on that day", "أنها كانت مارتن دائماً في ذلك اليوم"],
      ["That she usually made the coffee on that day", "أنها عادة تُعدّ القهوة ذلك اليوم"],
      ["That she never worked in the middle of the week", "أنها لا تعمل أبداً في منتصف الأسبوع"],
      ["That she visited Irene on Wednesday evenings", "أنها تزور آيرين مساء الأربعاء"],
    ),
    tf(
      "The director demanded that all of the money be returned.",
      "طالب المدير بإعادة المال كله.",
      true,
    ),
    q(
      "What was special about Naomi's speech?",
      "ما المميز في خطاب نعومي؟",
      3,
      ["She had practiced it all night with Felix", "تدربت عليه طوال الليل مع فيليكس"],
      ["She read it from one of Bea's letters", "قرأته من إحدى رسائل بيا"],
      ["She pretended that Martin had written it", "تظاهرت بأن مارتن كتبه"],
      ["She spoke without having planned what to say", "تكلمت دون أن تخطط لما ستقوله"],
    ),
  ],
  "the-first-of-may": [
    q(
      "How was Sebastian Thorne dressed in the photograph?",
      "كيف كان سيباستيان ثورن يلبس في الصورة؟",
      1,
      ["As a cook beside a birthday cake", "كطبّاخ بجانب كعكة عيد الميلاد"],
      ["As the ruler of an ancient empire", "كحاكم إمبراطورية قديمة"],
      ["As an actor with a long black cape", "كممثل بعباءة سوداء طويلة"],
      ["As a simple clerk with a glass star", "كموظف بسيط معه نجمة زجاجية"],
    ),
    tf(
      "The company owed Irene more money than Martin had been paid.",
      "كانت الشركة مدينة لآيرين بمال أكثر مما دُفع لمارتن.",
      true,
    ),
    q(
      "When did Irene forgive Oscar?",
      "متى سامحت آيرين أوسكار؟",
      3,
      ["As soon as Naomi had finished her speech", "حالما أنهت نعومي خطابها"],
      ["At the party for Martin's retirement", "في حفلة تقاعد مارتن"],
      ["Before he had a chance to apologize", "قبل أن تتاح له فرصة الاعتذار"],
      ["On the day of his usual monthly visit", "في يوم زيارته الشهرية المعتادة"],
    ),
    tf(
      "The shareholders wanted to take the case to court.",
      "أراد المساهمون رفع القضية إلى المحكمة.",
      false,
    ),
    q(
      "What changed at desk forty-seven?",
      "ماذا تغيّر عند المكتب سبعة وأربعين؟",
      0,
      ["The window was cleaned and a plant was added", "نُظّفت النافذة وأُضيفت نبتة"],
      ["Another invented employee was given the place", "مُنح المكان لموظف مختلَق آخر"],
      ["It was carried up to the director's office", "نُقل إلى مكتب المدير"],
      ["It was sold together with the old computer", "بيع مع الحاسوب القديم"],
    ),
  ],
};
