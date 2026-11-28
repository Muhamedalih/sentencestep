import { q, tf, type PassageExamSeed } from "@/data/passages/exams/helpers";
import type { PassageSeed } from "@/data/passages/types";

/**
 * The third series (permission passageSeries): "Seven Days of Snow", seven B1 episodes at a mountain
 * inn cut off by a blizzard, where one guest is a secret inspector whose review decides whether the inn
 * survives. Each episode ends on a question the next one answers (see src/lib/passages/series.ts).
 * The step of the other B1 passages: longer sentences, the past perfect and reported speech.
 */

export const SNOW_EPISODES: PassageSeed[] = [
  // ───────────────────────────────────────────────────────── 13 · episode 1
  {
    slug: "the-road-is-closed",
    order: 13,
    level: "B1",
    tone: "serious",
    icon: "house",
    title: "The Road Is Closed",
    titleAr: "الطريق مغلق",
    summary:
      "Maya's first week at a mountain inn. Three strange guests, a lot of snow, and one secret.",
    summaryAr: "أسبوع مايا الأول في نُزُل على الجبل. ثلاثة نزلاء غريبون، وثلج كثير، وسرّ واحد.",
    cast: { "Mrs. Bell": "autumn", Maya: "zara", Dana: "ash", "Mr. Grant": "david", Theo: "russ" },
    sections: [
      {
        title: "The Last Car Up the Hill",
        titleAr: "آخر سيارة صعدت التلّ",
        lines: [
          {
            en: "Maya had taken the winter job at Pine Hill Inn because the advert had promised fresh air, quiet nights and a view you would never forget.",
            ar: "كانت مايا قد قبلت العمل الشتوي في نُزُل «باين هِل» لأن الإعلان وعد بهواء نقي، وليالٍ هادئة، ومنظر لا يُنسى أبداً.",
          },
          {
            en: "Nobody had mentioned the snow. By the time her taxi reached the top of the hill, the road behind it had already disappeared.",
            ar: "لم يذكر أحدٌ الثلج. وحين وصلت سيارة الأجرة إلى قمة التل، كان الطريق خلفها قد اختفى بالفعل.",
          },
          {
            who: "Mrs. Bell",
            en: "You must be Maya. You're late, you're wet, and you're the only help I have this week. Welcome.",
            ar: "لا بد أنكِ مايا. لقد تأخرتِ، وأنتِ مبتلّة، وأنتِ المساعدة الوحيدة التي لديّ هذا الأسبوع. أهلاً بكِ.",
          },
          {
            who: "Maya",
            en: "Thank you, I think. Where would you like me to start?",
            ar: "شكراً لكِ، على ما أظن. من أين تريدينني أن أبدأ؟",
          },
          {
            who: "Mrs. Bell",
            en: "At reception. Smile at everyone, write everything down, and never tell a guest that something is broken.",
            ar: "من مكتب الاستقبال. ابتسمي للجميع، ودوّني كل شيء، ولا تقولي لنزيل أبداً إن شيئاً ما معطّل.",
          },
          { who: "Maya", en: "And if something is broken?", ar: "وإذا كان شيء ما معطّلاً فعلاً؟" },
          { who: "Mrs. Bell", en: "Then it's resting. Like me.", ar: "فهو إذن يستريح. مثلي." },
        ],
        question: {
          en: "What did Mrs. Bell tell Maya never to do?",
          ar: "ما الذي طلبت السيدة بيل من مايا ألّا تفعله أبداً؟",
          options: [
            { en: "Smile at the guests", ar: "أن تبتسم للنزلاء" },
            { en: "Write things down", ar: "أن تدوّن الأشياء" },
            { en: "Tell a guest that something is broken", ar: "أن تقول لنزيل إن شيئاً ما معطّل" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
      {
        title: "Three Guests",
        titleAr: "ثلاثة نزلاء",
        lines: [
          {
            en: "There were only three guests at the inn, and by dinner Maya had already decided that each of them was a little strange.",
            ar: "لم يكن في النُّزُل سوى ثلاثة نزلاء، وبحلول العشاء كانت مايا قد قررت أن كل واحد منهم غريب بعض الشيء.",
          },
          {
            en: "Mr. Grant, a tall old man with a grey moustache, did crosswords in ink and checked his watch every time a plate arrived.",
            ar: "السيد غرانت، رجل عجوز طويل بشارب رمادي، كان يحلّ الكلمات المتقاطعة بالحبر وينظر إلى ساعته كلما وصل طبق.",
          },
          {
            en: "Theo, who was about Maya's age, said he was a writer. In two days, nobody had seen him write a single word.",
            ar: "أما ثيو، وهو في عمر مايا تقريباً، فقال إنه كاتب. لكن في يومين لم يره أحد يكتب كلمة واحدة.",
          },
          {
            en: "And Dana, who wore a bright red hat indoors, photographed everything: the soup, the stairs, even the light switches.",
            ar: "ودانا، التي كانت ترتدي قبعة حمراء زاهية داخل المبنى، كانت تصوّر كل شيء: الحساء، والدرج، وحتى مفاتيح الإضاءة.",
          },
          {
            who: "Dana",
            en: "Is this the original wallpaper? It looks at least a hundred years old.",
            ar: "هل هذا ورق الجدران الأصلي؟ يبدو أن عمره مئة عام على الأقل.",
          },
          {
            who: "Maya",
            en: "I'm not sure. I've worked here for about four hours.",
            ar: "لستُ متأكدة. أنا أعمل هنا منذ أربع ساعات تقريباً.",
          },
          {
            who: "Dana",
            en: "Perfect. Then you haven't heard the stories yet.",
            ar: "رائع. إذن لم تسمعي القصص بعد.",
          },
        ],
        question: {
          en: "What did Maya notice about Theo?",
          ar: "ماذا لاحظت مايا بشأن ثيو؟",
          options: [
            {
              en: "He said he was a writer but never wrote",
              ar: "قال إنه كاتب لكنه لم يكتب شيئاً",
            },
            { en: "He photographed everything", ar: "كان يصوّر كل شيء" },
            { en: "He did crosswords in ink", ar: "كان يحلّ الكلمات المتقاطعة بالحبر" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "The Radio",
        titleAr: "المذياع",
        lines: [
          {
            en: "At nine o'clock, Mrs. Bell turned on the old radio in the lobby, and the guests went quiet.",
            ar: "في الساعة التاسعة شغّلت السيدة بيل المذياع القديم في البهو، فصمت النزلاء.",
          },
          {
            en: "The voice said that a blizzard had closed the only road down the mountain, and that it would stay closed for at least seven days.",
            ar: "قال الصوت إن عاصفة ثلجية أغلقت الطريق الوحيد النازل من الجبل، وإنه سيبقى مغلقاً سبعة أيام على الأقل.",
          },
          {
            who: "Mr. Grant",
            en: "Seven days. Well, I did come here for the quiet.",
            ar: "سبعة أيام. حسناً، لقد جئتُ إلى هنا من أجل الهدوء في النهاية.",
          },
          {
            who: "Theo",
            en: "Is there another way down? A path, a train, anything?",
            ar: "هل هناك طريق آخر للنزول؟ ممرّ، قطار، أي شيء؟",
          },
          {
            who: "Mrs. Bell",
            en: "Only the snowplow, young man, and it won't come until the storm is over.",
            ar: "كاسحة الثلج فقط أيها الشاب، ولن تأتي قبل أن تنتهي العاصفة.",
          },
          {
            en: "Theo went pale and left the room without another word. Dana took a photo of his empty chair.",
            ar: "شحب وجه ثيو وغادر الغرفة دون أن ينطق بكلمة أخرى. والتقطت دانا صورة لكرسيه الفارغ.",
          },
          {
            who: "Dana",
            en: "Stranded on a mountain with strangers. This is going to be wonderful.",
            ar: "عالقون على جبل مع غرباء. سيكون هذا رائعاً.",
          },
        ],
        question: {
          en: "How long will the road stay closed?",
          ar: "كم من الوقت سيبقى الطريق مغلقاً؟",
          options: [
            { en: "One night", ar: "ليلة واحدة" },
            { en: "At least seven days", ar: "سبعة أيام على الأقل" },
            { en: "Until Sunday morning", ar: "حتى صباح الأحد" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "The Email",
        titleAr: "الرسالة الإلكترونية",
        lines: [
          {
            en: "Late that night, Maya found Mrs. Bell alone in the office, staring at her computer as if it had bitten her.",
            ar: "في وقت متأخر من تلك الليلة، وجدت مايا السيدة بيل وحدها في المكتب، تحدّق في حاسوبها كأنه عضّها.",
          },
          { who: "Maya", en: "Mrs. Bell? Are you all right?", ar: "سيدة بيل؟ هل أنتِ بخير؟" },
          {
            who: "Mrs. Bell",
            en: "Read it. Out loud. I want to be sure I'm not dreaming.",
            ar: "اقرئيها. بصوت عالٍ. أريد أن أتأكد أنني لا أحلم.",
          },
          {
            who: "Maya",
            en: "Dear Mrs. Bell, one of our inspectors is staying at Pine Hill Inn this week. The review will appear in the Mountain Stars guidebook on Sunday.",
            ar: "«عزيزتي السيدة بيل، أحد مفتشينا يقيم في نُزُل باين هِل هذا الأسبوع. وسيُنشر التقييم في دليل «نجوم الجبل» يوم الأحد».",
          },
          {
            who: "Mrs. Bell",
            en: "The bank has given me until the end of the month. A bad review, and Pine Hill closes forever.",
            ar: "لقد أمهلني البنك حتى نهاية الشهر. تقييم سيئ واحد، ويُغلق باين هِل إلى الأبد.",
          },
          {
            en: "Maya thought of the three guests. None of them looked like an inspector. All of them looked like they were hiding something.",
            ar: "فكّرت مايا في النزلاء الثلاثة. لم يكن أيٌّ منهم يبدو مفتشاً. لكنهم جميعاً بدوا كأنهم يخفون شيئاً.",
          },
          {
            en: "Then, through the office window, she saw Dana in the corridor, writing quickly in a small notebook: soup, far too salty.",
            ar: "ثم رأت من نافذة المكتب دانا في الممر، تكتب بسرعة في دفتر صغير: «الحساء: مالح أكثر من اللازم».",
          },
          {
            who: "Maya",
            en: "Mrs. Bell... I think we've found her.",
            ar: "سيدة بيل... أظن أننا وجدناها.",
          },
        ],
        question: {
          en: "What will happen if the review is bad?",
          ar: "ماذا سيحدث إذا كان التقييم سيئاً؟",
          options: [
            { en: "Mrs. Bell will sell the radio", ar: "ستبيع السيدة بيل المذياع" },
            { en: "The road will stay closed", ar: "سيبقى الطريق مغلقاً" },
            { en: "The inn will close forever", ar: "سيُغلق النُّزُل إلى الأبد" },
          ],
          answer: 2,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "Why is this week so important for Pine Hill Inn?",
      ar: "لماذا هذا الأسبوع مهمّ جداً لنُزُل باين هِل؟",
      options: [
        { en: "A secret inspector is among the guests", ar: "بين النزلاء مفتش سرّي" },
        { en: "A famous singer is coming", ar: "مغنٍّ مشهور قادم" },
        { en: "The bank is opening an office there", ar: "سيفتح البنك مكتباً هناك" },
      ],
      answer: 0,
    },
    words: [
      { word: "inspector", sentence: "None of them looked like an ___.", hintAr: "مفتّش." },
      {
        word: "blizzard",
        sentence: "The voice said that a ___ had closed the only road down the mountain",
        hintAr: "عاصفة ثلجية شديدة.",
      },
      { word: "reception", sentence: "At ___. Smile at everyone", hintAr: "مكتب الاستقبال." },
      {
        word: "stranded",
        sentence: "___ on a mountain with strangers.",
        hintAr: "عالِق لا يستطيع المغادرة.",
      },
      {
        word: "snowplow",
        sentence: "Only the ___, young man, and it won't come until the storm is over.",
        hintAr: "كاسحة الثلج.",
      },
    ],
  },
  // ───────────────────────────────────────────────────────── 14 · episode 2
  {
    slug: "too-much-salt",
    order: 14,
    level: "B1",
    tone: "funny",
    icon: "coffee",
    title: "Too Much Salt",
    titleAr: "ملح أكثر من اللازم",
    summary:
      "Mrs. Bell treats Dana like a queen. Then the heating dies, and a stranger knocks at the back door.",
    summaryAr: "تعامل السيدة بيل دانا كأنها ملكة. ثم تتعطل التدفئة، ويطرق غريبٌ الباب الخلفي.",
    cast: { Dana: "ash", "Mrs. Bell": "autumn", Maya: "zara", Sam: "calm-male" },
    sections: [
      {
        title: "The Best Room in the House",
        titleAr: "أفضل غرفة في البيت",
        lines: [
          {
            en: "The next morning, Mrs. Bell moved Dana into the best room in the inn, the one with the balcony and the big brass bed.",
            ar: "في صباح اليوم التالي نقلت السيدة بيل دانا إلى أفضل غرفة في النُّزُل، الغرفة ذات الشرفة والسرير النحاسي الكبير.",
          },
          {
            who: "Dana",
            en: "Oh, how kind! But I really liked my old room. Room seven. The cold one.",
            ar: "يا للُّطف! لكنني أحببتُ غرفتي القديمة حقاً. الغرفة السابعة. الباردة.",
          },
          {
            who: "Mrs. Bell",
            en: "Nonsense. Nobody should sleep in room seven. Maya, bring Miss Dana some fresh coffee. And less salt in everything!",
            ar: "هراء. لا ينبغي لأحد أن ينام في الغرفة السابعة. مايا، أحضري للآنسة دانا قهوة طازجة. وملحاً أقلّ في كل شيء!",
          },
          {
            en: "All morning, Maya brought Dana coffee, cake and extra pillows. Dana smiled politely and kept asking very strange questions.",
            ar: "طوال الصباح أحضرت مايا لدانا القهوة والكعك ووسائد إضافية. وكانت دانا تبتسم بأدب وتواصل طرح أسئلة غريبة جداً.",
          },
          {
            who: "Dana",
            en: "Has anyone ever died in this building? Do the doors ever open on their own?",
            ar: "هل مات أحدٌ في هذا المبنى من قبل؟ هل تنفتح الأبواب وحدها أحياناً؟",
          },
          {
            who: "Maya",
            en: "Not that I know of. Is that... something you write about?",
            ar: "ليس على حدّ علمي. هل هذا... شيء تكتبين عنه؟",
          },
          { who: "Dana", en: "Oh, I write about everything.", ar: "أوه، أنا أكتب عن كل شيء." },
        ],
        question: {
          en: "Which room did Dana prefer?",
          ar: "أيّ غرفة كانت دانا تفضّل؟",
          options: [
            { en: "The room with the balcony", ar: "الغرفة ذات الشرفة" },
            { en: "Room seven, the cold one", ar: "الغرفة السابعة، الباردة" },
            { en: "The office", ar: "المكتب" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Fifteen Below Zero",
        titleAr: "خمس عشرة درجة تحت الصفر",
        lines: [
          {
            en: "In the afternoon, the radiators made a long, sad noise and went cold. By evening, it was fifteen below zero outside.",
            ar: "بعد الظهر أصدرت المدافئ صوتاً طويلاً حزيناً ثم بردت. وبحلول المساء كانت الحرارة في الخارج خمس عشرة درجة تحت الصفر.",
          },
          {
            who: "Mrs. Bell",
            en: "Not today. Not this week. Maya, call the village and ask for a repairman. Any repairman.",
            ar: "ليس اليوم. ليس هذا الأسبوع. مايا، اتصلي بالقرية واطلبي عامل تصليح. أيّ عامل تصليح.",
          },
          {
            en: "The man at the village shop said the usual repairman was in bed with the flu, but that someone else had offered to come.",
            ar: "قال الرجل في دكان القرية إن عامل التصليح المعتاد طريح الفراش بسبب الإنفلونزا، لكن شخصاً آخر عرض أن يأتي.",
          },
          {
            who: "Maya",
            en: "He's walking up on snowshoes. He says it will take him about three hours.",
            ar: "إنه يصعد سيراً بأحذية الثلج. يقول إن ذلك سيستغرق نحو ثلاث ساعات.",
          },
          {
            who: "Mrs. Bell",
            en: "Three hours! The inspector will freeze in her bed.",
            ar: "ثلاث ساعات! ستتجمّد المفتشة في سريرها.",
          },
          {
            en: "Maya carried every blanket she could find upstairs. The guests sat by the fire in their coats, and Mr. Grant timed how long the tea took to go cold.",
            ar: "حملت مايا إلى الطابق العلوي كل بطانية وجدتها. وجلس النزلاء قرب المدفأة بمعاطفهم، وراح السيد غرانت يقيس كم يستغرق الشاي حتى يبرد.",
          },
        ],
        question: {
          en: "Why couldn't the usual repairman come?",
          ar: "لماذا لم يستطع عامل التصليح المعتاد أن يأتي؟",
          options: [
            { en: "The road was closed", ar: "كان الطريق مغلقاً" },
            { en: "He was afraid of the snow", ar: "كان يخاف من الثلج" },
            { en: "He was ill with the flu", ar: "كان مريضاً بالإنفلونزا" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "The Back Door",
        titleAr: "الباب الخلفي",
        lines: [
          {
            en: "At midnight, someone knocked at the back door. A man stood in the snow, his beard white with ice and his boots full of mud.",
            ar: "عند منتصف الليل طرق أحدهم الباب الخلفي. كان رجلٌ واقفاً في الثلج، لحيته بيضاء من الجليد وحذاؤه مليء بالطين.",
          },
          {
            who: "Sam",
            en: "Good evening. I'm Sam. I heard you have a heater that needs a friend.",
            ar: "مساء الخير. أنا سام. سمعتُ أن لديكم مدفأة تحتاج إلى صديق.",
          },
          {
            who: "Mrs. Bell",
            en: "You're late. Use the back stairs, and please don't touch the carpets with those boots.",
            ar: "لقد تأخرت. استعمل الدرج الخلفي، ومن فضلك لا تلمس السجاد بهذا الحذاء.",
          },
          {
            en: "She went back to the fire without offering him anything. Sam just nodded, as if he had expected it.",
            ar: "ثم عادت إلى المدفأة دون أن تقدّم له شيئاً. أما سام فاكتفى بهزّ رأسه، كأنه كان يتوقع ذلك.",
          },
          {
            en: "Maya warmed a bowl of soup and took it down to the boiler room, where Sam was already lying under the machine.",
            ar: "سخّنت مايا طبق حساء وحملته إلى غرفة المرجل في الأسفل، حيث كان سام مستلقياً تحت الآلة بالفعل.",
          },
          {
            who: "Sam",
            en: "Is this for me? Thank you. You're the first person tonight who has looked at my face.",
            ar: "هل هذا لي؟ شكراً لكِ. أنتِ أول شخص الليلة ينظر إلى وجهي.",
          },
          {
            who: "Maya",
            en: "Then I hope it's not too salty.",
            ar: "إذن أرجو ألّا يكون مالحاً أكثر من اللازم.",
          },
        ],
        question: {
          en: "How did Mrs. Bell treat Sam?",
          ar: "كيف عاملت السيدة بيل سام؟",
          options: [
            { en: "She was cold and unfriendly", ar: "كانت باردة وغير ودودة" },
            { en: "She gave him soup", ar: "أعطته حساءً" },
            { en: "She asked him to sit by the fire", ar: "طلبت منه أن يجلس قرب المدفأة" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "Room Seven",
        titleAr: "الغرفة السابعة",
        lines: [
          {
            en: "At two in the morning, Maya heard a door open upstairs. She took a flashlight and climbed the stairs as quietly as she could.",
            ar: "في الثانية فجراً سمعت مايا باباً يُفتح في الطابق العلوي. فأخذت مصباحاً يدوياً وصعدت الدرج بأهدأ ما تستطيع.",
          },
          {
            en: "The door of room seven was open. Inside, Dana was standing in the dark with a camera, speaking in a low, excited voice.",
            ar: "كان باب الغرفة السابعة مفتوحاً. وفي الداخل كانت دانا واقفة في الظلام تحمل كاميرا، وتتكلم بصوت منخفض متحمّس.",
          },
          {
            who: "Dana",
            en: "...and this, my friends, is the coldest room in the most haunted inn in the mountains.",
            ar: "...وهذه يا أصدقائي أبرد غرفة في أكثر نُزُل مسكون بالأشباح في الجبال.",
          },
          { who: "Maya", en: "Dana? What are you doing?", ar: "دانا؟ ماذا تفعلين؟" },
          {
            who: "Dana",
            en: "Shh! I'm filming. I make videos about ghosts. Two million people watch my channel.",
            ar: "صه! أنا أصوّر. أصنع فيديوهات عن الأشباح. مليونا شخص يتابعون قناتي.",
          },
          {
            who: "Maya",
            en: "So you're not... You don't write about hotels at all?",
            ar: "إذن أنتِ لستِ... ألا تكتبين عن الفنادق أبداً؟",
          },
          {
            who: "Dana",
            en: "Hotels? Darling, hotels are boring. Ghosts are not.",
            ar: "الفنادق؟ يا عزيزتي، الفنادق مملّة. أما الأشباح فلا.",
          },
          {
            en: "Maya walked back to her room, laughing quietly. Then, through the window at the end of the corridor, she saw Theo down in the garden, digging a hole in the snow.",
            ar: "عادت مايا إلى غرفتها وهي تضحك بصمت. ثم رأت من النافذة في آخر الممر ثيو في الحديقة في الأسفل، يحفر حفرة في الثلج.",
          },
        ],
        question: {
          en: "What does Dana make videos about?",
          ar: "عن ماذا تصنع دانا فيديوهاتها؟",
          options: [
            { en: "Hotels", ar: "الفنادق" },
            { en: "Ghosts", ar: "الأشباح" },
            { en: "Food", ar: "الطعام" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "What did Maya learn about Dana?",
      ar: "ماذا عرفت مايا عن دانا؟",
      options: [
        { en: "She was the inspector", ar: "أنها هي المفتشة" },
        { en: "She was Mrs. Bell's daughter", ar: "أنها ابنة السيدة بيل" },
        {
          en: "She was not the inspector, just a video maker",
          ar: "أنها ليست المفتشة، بل صانعة فيديوهات فقط",
        },
      ],
      answer: 2,
    },
    words: [
      {
        word: "haunted",
        sentence: "is the coldest room in the most ___ inn in the mountains.",
        hintAr: "مسكون بالأشباح.",
      },
      {
        word: "radiators",
        sentence: "In the afternoon, the ___ made a long, sad noise and went cold.",
        hintAr: "أجهزة التدفئة المعدنية على الجدران.",
      },
      {
        word: "snowshoes",
        sentence: "He's walking up on ___.",
        hintAr: "أحذية خاصة للمشي على الثلج.",
      },
      {
        word: "freeze",
        sentence: "The inspector will ___ in her bed.",
        hintAr: "يتجمّد من البرد.",
      },
      {
        word: "boiler",
        sentence: "took it down to the ___ room",
        hintAr: "المِرجَل، جهاز تسخين الماء.",
      },
    ],
  },
  // ───────────────────────────────────────────────────────── 15 · episode 3
  {
    slug: "something-under-the-snow",
    order: 15,
    level: "B1",
    tone: "serious",
    icon: "smartphone",
    title: "Something Under the Snow",
    titleAr: "شيء تحت الثلج",
    summary: "Maya digs where Theo dug. What she finds has forty-seven missed calls.",
    summaryAr: "تحفر مايا حيث حفر ثيو. وما تجده فيه سبع وأربعون مكالمة فائتة.",
    cast: {
      Sam: "calm-male",
      "Mrs. Bell": "autumn",
      Maya: "zara",
      "Mr. Grant": "david",
      Theo: "russ",
    },
    sections: [
      {
        title: "A Part from the Village",
        titleAr: "قطعة من القرية",
        lines: [
          {
            en: "In the morning, the radiators were warm again, but only just. Sam explained that one part was broken and that a new one had to come from the village.",
            ar: "في الصباح عادت المدافئ دافئة، ولكن بالكاد. وشرح سام أن قطعة واحدة مكسورة وأن قطعة جديدة يجب أن تأتي من القرية.",
          },
          {
            who: "Sam",
            en: "Three days, maybe four. Until then, it'll be warm downstairs and cool upstairs.",
            ar: "ثلاثة أيام، وربما أربعة. وحتى ذلك الحين سيكون الطابق السفلي دافئاً والعلوي بارداً.",
          },
          {
            who: "Mrs. Bell",
            en: "Then you'll stay until it's fixed. There's a room in the attic above the garage.",
            ar: "إذن ستبقى حتى يتم إصلاحها. هناك غرفة في العلّية فوق المرآب.",
          },
          {
            who: "Maya",
            en: "The attic? There's no heating up there at all.",
            ar: "العلّية؟ لا توجد أي تدفئة هناك.",
          },
          {
            who: "Mrs. Bell",
            en: "He's a repairman, Maya. He'll survive. The inspector is the one who must be comfortable.",
            ar: "إنه عامل تصليح يا مايا. سيتحمّل. المفتشة هي من يجب أن تكون مرتاحة.",
          },
          {
            en: "That evening, Maya quietly carried the small heater from her own room up to the attic, along with two blankets and a thermos of tea.",
            ar: "في ذلك المساء حملت مايا بهدوء المدفأة الصغيرة من غرفتها إلى العلّية، ومعها بطانيتان وترمس شاي.",
          },
        ],
        question: {
          en: "Where did Mrs. Bell put Sam?",
          ar: "أين وضعت السيدة بيل سام؟",
          options: [
            { en: "In the attic above the garage", ar: "في العلّية فوق المرآب" },
            { en: "In room seven", ar: "في الغرفة السابعة" },
            { en: "In the lobby", ar: "في البهو" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "Digging",
        titleAr: "الحفر",
        lines: [
          {
            en: "As soon as Theo left for his morning walk, Maya went into the garden with a small shovel from the kitchen.",
            ar: "ما إن خرج ثيو في نزهته الصباحية حتى ذهبت مايا إلى الحديقة ومعها مجرفة صغيرة من المطبخ.",
          },
          {
            en: "It was easy to find the place: a small hill of fresh snow beside the old fountain, with Theo's footprints all around it.",
            ar: "كان العثور على المكان سهلاً: كومة صغيرة من الثلج الجديد بجانب النافورة القديمة، وآثار أقدام ثيو في كل مكان حولها.",
          },
          {
            en: "Under the snow, wrapped in a plastic bag, there was a phone. When Maya turned it on, the screen showed forty-seven missed calls.",
            ar: "تحت الثلج، ملفوفاً في كيس بلاستيكي، كان هناك هاتف. وحين شغّلته مايا أظهرت الشاشة سبعاً وأربعين مكالمة فائتة.",
          },
          {
            en: "Most of them came from someone called Manager, do not answer. There were also dozens of messages.",
            ar: "كانت أغلبها من شخص اسمه في الهاتف: «المدير، لا تردّ». وكانت هناك أيضاً عشرات الرسائل.",
          },
          {
            en: "Theo, where are you? The concert is on Friday. Vienna is sold out. Please call me.",
            ar: "«ثيو، أين أنت؟ الحفل يوم الجمعة. نفدت كل التذاكر في فيينا. أرجوك اتصل بي».",
          },
          {
            who: "Maya",
            en: "A concert? He said he was a writer.",
            ar: "حفل موسيقي؟ لقد قال إنه كاتب.",
          },
        ],
        question: {
          en: "What did Maya find under the snow?",
          ar: "ماذا وجدت مايا تحت الثلج؟",
          options: [
            { en: "A notebook", ar: "دفتراً" },
            { en: "A phone", ar: "هاتفاً" },
            { en: "A key", ar: "مفتاحاً" },
          ],
          answer: 1,
          evidence: 2,
        },
      },
      {
        title: "The Poster",
        titleAr: "الملصق",
        lines: [
          {
            en: "In the same bag, folded very small, there was a poster. A young man in a black suit sat at a piano with his eyes closed.",
            ar: "وفي الكيس نفسه، مطوياً طيّاً صغيراً جداً، كان هناك ملصق. شاب ببدلة سوداء يجلس أمام بيانو مغمض العينين.",
          },
          {
            en: "Above him, in gold letters, it said: Theo Lane, piano. One night only. Vienna Concert Hall.",
            ar: "وفوقه، بحروف ذهبية، كُتب: «ثيو لين، بيانو. ليلة واحدة فقط. قاعة فيينا للحفلات».",
          },
          {
            en: "Maya looked at the photo for a long time. The man in the poster looked calm and proud. The Theo she knew seemed scared of his own shadow.",
            ar: "نظرت مايا إلى الصورة طويلاً. كان الرجل في الملصق يبدو هادئاً وفخوراً. أما ثيو الذي تعرفه فكان يبدو خائفاً من ظلّه.",
          },
          {
            who: "Mr. Grant",
            en: "Interesting garden you have here.",
            ar: "حديقة مثيرة للاهتمام لديكم هنا.",
          },
          {
            en: "Maya jumped. Mr. Grant was standing behind her with his crossword, watching her with his sharp grey eyes.",
            ar: "قفزت مايا من مكانها. كان السيد غرانت واقفاً خلفها ومعه كلماته المتقاطعة، يراقبها بعينيه الرماديتين الحادتين.",
          },
          {
            who: "Mr. Grant",
            en: "Don't worry. I'm good at keeping secrets. I did it for thirty-one years.",
            ar: "لا تقلقي. أنا بارع في حفظ الأسرار. فعلتُ ذلك واحداً وثلاثين عاماً.",
          },
          { who: "Maya", en: "Thirty-one years of what?", ar: "واحد وثلاثون عاماً من ماذا؟" },
          { who: "Mr. Grant", en: "Ah. That's another secret.", ar: "آه. هذا سرّ آخر." },
        ],
        question: {
          en: "What did the poster show?",
          ar: "ماذا كان في الملصق؟",
          options: [
            { en: "Theo as a writer", ar: "ثيو كاتباً" },
            { en: "A map of Vienna", ar: "خريطة فيينا" },
            { en: "Theo as a famous pianist", ar: "ثيو عازف بيانو مشهوراً" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "Please Don't Tell",
        titleAr: "أرجوكِ لا تخبري أحداً",
        lines: [
          {
            en: "When Maya came back inside, Mrs. Bell was waiting at reception with a big smile and a tray of her best cake.",
            ar: "حين عادت مايا إلى الداخل، كانت السيدة بيل تنتظر في الاستقبال بابتسامة عريضة وصينية عليها أفضل كعكها.",
          },
          {
            who: "Mrs. Bell",
            en: "Maya, I've made a mistake. Dana is not the inspector. It's that writer. He never talks, he watches everyone, and he hides his notebook.",
            ar: "مايا، لقد أخطأت. دانا ليست المفتشة. إنه ذلك الكاتب. لا يتكلم أبداً، ويراقب الجميع، ويخفي دفتره.",
          },
          {
            who: "Maya",
            en: "Mrs. Bell, I don't think Theo is...",
            ar: "سيدة بيل، لا أظن أن ثيو...",
          },
          {
            who: "Mrs. Bell",
            en: "Take him this cake. And give him the room with the balcony. Dana can have room seven, since she loves it so much.",
            ar: "خذي له هذا الكعك. وأعطيه الغرفة ذات الشرفة. ولتأخذ دانا الغرفة السابعة، ما دامت تحبها كل هذا الحب.",
          },
          {
            en: "Maya found Theo in the library. Before she could speak, he saw the phone in her hand, and all the colour left his face.",
            ar: "وجدت مايا ثيو في المكتبة. وقبل أن تتكلم رأى الهاتف في يدها، فشحب وجهه تماماً.",
          },
          {
            who: "Theo",
            en: "Please. Please don't tell anyone who I am.",
            ar: "أرجوكِ. أرجوكِ لا تخبري أحداً من أكون.",
          },
        ],
        question: {
          en: "Who did Mrs. Bell think was the inspector now?",
          ar: "من ظنّت السيدة بيل أنه المفتش الآن؟",
          options: [
            { en: "Theo", ar: "ثيو" },
            { en: "Dana", ar: "دانا" },
            { en: "Sam", ar: "سام" },
          ],
          answer: 0,
          evidence: 1,
        },
      },
    ],
    closing: {
      en: "What was Theo hiding?",
      ar: "ما الذي كان ثيو يخفيه؟",
      options: [
        { en: "That he was the inspector", ar: "أنه هو المفتش" },
        {
          en: "That he was a famous pianist with a concert on Friday",
          ar: "أنه عازف بيانو مشهور لديه حفل يوم الجمعة",
        },
        { en: "That he owned the inn", ar: "أنه يملك النُّزُل" },
      ],
      answer: 1,
    },
    words: [
      {
        word: "attic",
        sentence: "There's a room in the ___ above the garage.",
        hintAr: "العلّية، الغرفة تحت السقف.",
      },
      {
        word: "thermos",
        sentence: "two blankets and a ___ of tea.",
        hintAr: "ترمس يحفظ حرارة الشراب.",
      },
      { word: "footprints", sentence: "with Theo's ___ all around it.", hintAr: "آثار الأقدام." },
      { word: "concert", sentence: "The ___ is on Friday.", hintAr: "حفل موسيقي." },
      { word: "shadow", sentence: "seemed scared of his own ___.", hintAr: "ظِلّ." },
    ],
  },
  // ───────────────────────────────────────────────────────── 16 · episode 4
  {
    slug: "the-piano-in-the-lobby",
    order: 16,
    level: "B1",
    tone: "inspiring",
    icon: "music",
    title: "The Piano in the Lobby",
    titleAr: "البيانو في البهو",
    summary: "Theo tells Maya why he ran away. The cook is missing, and Maya can only make toast.",
    summaryAr: "يحكي ثيو لمايا لماذا هرب. والطاهي غائب، ومايا لا تعرف أن تصنع إلا الخبز المحمّص.",
    cast: {
      Theo: "russ",
      Maya: "zara",
      "Mrs. Bell": "autumn",
      Sam: "calm-male",
      "Mr. Grant": "david",
    },
    sections: [
      {
        title: "Two Thousand People",
        titleAr: "ألفا شخص",
        lines: [
          {
            who: "Theo",
            en: "Last spring I played in London in front of two thousand people. In the middle of the second piece, my hands stopped.",
            ar: "في الربيع الماضي عزفتُ في لندن أمام ألفي شخص. وفي منتصف المقطوعة الثانية توقفت يداي.",
          },
          {
            who: "Theo",
            en: "I couldn't remember a single note. I sat there for a whole minute while everyone waited. Then I walked off the stage.",
            ar: "لم أستطع أن أتذكر نغمة واحدة. جلستُ هناك دقيقة كاملة والجميع ينتظرون. ثم غادرتُ المسرح.",
          },
          { who: "Maya", en: "And since then?", ar: "ومنذ ذلك الحين؟" },
          {
            who: "Theo",
            en: "I can play when I'm alone. But as soon as someone is watching, my hands start shaking. I'm afraid, Maya. That's all. I'm just afraid.",
            ar: "أستطيع العزف حين أكون وحدي. لكن ما إن يراقبني أحد حتى تبدأ يداي بالارتجاف. أنا خائف يا مايا. هذا كل شيء. أنا خائف فقط.",
          },
          {
            en: "He explained that he had told his manager he was ill, taken the first train to the mountains and buried his phone so that he couldn't hear it ring.",
            ar: "وشرح أنه أخبر مدير أعماله أنه مريض، ثم ركب أول قطار إلى الجبال ودفن هاتفه حتى لا يسمع رنينه.",
          },
          {
            who: "Maya",
            en: "Your secret is safe with me. But you can't hide in the snow forever.",
            ar: "سرّك في أمان معي. لكنك لا تستطيع أن تختبئ في الثلج إلى الأبد.",
          },
          {
            who: "Theo",
            en: "Only for seven days. The blizzard was the best luck I've had all year.",
            ar: "سبعة أيام فقط. كانت العاصفة الثلجية أجمل حظ أصابني طوال السنة.",
          },
        ],
        question: {
          en: "What happened to Theo in London?",
          ar: "ماذا حدث لثيو في لندن؟",
          options: [
            { en: "He lost his phone", ar: "أضاع هاتفه" },
            { en: "He met his manager", ar: "التقى بمدير أعماله" },
            { en: "He forgot the notes and left the stage", ar: "نسي النغمات وغادر المسرح" },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "The King of Pine Hill",
        titleAr: "ملك باين هِل",
        lines: [
          {
            en: "Meanwhile, Mrs. Bell was treating Theo like a king. He got the balcony room, the biggest piece of cake and a newspaper every morning.",
            ar: "في هذه الأثناء كانت السيدة بيل تعامل ثيو كأنه ملك. حصل على غرفة الشرفة، وأكبر قطعة كعك، وجريدة كل صباح.",
          },
          {
            who: "Theo",
            en: "How does she get newspapers? Nothing can reach the mountain.",
            ar: "كيف تحصل على الجرائد؟ لا شيء يستطيع الوصول إلى الجبل.",
          },
          {
            who: "Maya",
            en: "They're from last week. She irons them so they look new.",
            ar: "إنها من الأسبوع الماضي. تكويها حتى تبدو جديدة.",
          },
          {
            en: "Dana, now back in room seven, was delighted. She filmed there every night and reported, with great disappointment, that the ghost was very shy.",
            ar: "أما دانا، التي عادت إلى الغرفة السابعة، فكانت مسرورة جداً. كانت تصوّر هناك كل ليلة، وتقول بخيبة أمل كبيرة إن الشبح خجول جداً.",
          },
          {
            en: "Only Sam seemed forgotten. He ate alone in the kitchen, slept in the cold attic and never once complained.",
            ar: "وحده سام بدا منسياً. كان يأكل وحده في المطبخ، وينام في العلّية الباردة، ولم يشتكِ مرة واحدة.",
          },
        ],
        question: {
          en: "Why was Dana happy to be back in room seven?",
          ar: "لماذا كانت دانا سعيدة بالعودة إلى الغرفة السابعة؟",
          options: [
            {
              en: "She could film there for her ghost videos",
              ar: "لأنها تستطيع التصوير هناك من أجل فيديوهات الأشباح",
            },
            { en: "It was warm", ar: "لأنها دافئة" },
            { en: "It had a balcony", ar: "لأن فيها شرفة" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "No Cook",
        titleAr: "لا طاهي",
        lines: [
          {
            en: "On Wednesday, a new problem appeared. The cook had been stuck in the village since Sunday, and the freezer was almost empty.",
            ar: "يوم الأربعاء ظهرت مشكلة جديدة. فالطاهي عالق في القرية منذ الأحد، والمجمّدة تكاد تكون فارغة.",
          },
          { who: "Mrs. Bell", en: "Maya, can you cook?", ar: "مايا، هل تجيدين الطبخ؟" },
          {
            who: "Maya",
            en: "I can make toast. Sometimes it's even the right colour.",
            ar: "أستطيع أن أحمّص الخبز. وأحياناً يكون لونه صحيحاً أيضاً.",
          },
          {
            en: "That afternoon, Sam found her in the kitchen, surrounded by burned onions and close to tears.",
            ar: "بعد ظهر ذلك اليوم وجدها سام في المطبخ، محاطة ببصل محروق وعلى وشك البكاء.",
          },
          {
            who: "Sam",
            en: "May I? Before this job, I worked in restaurant kitchens for ten years. Hotels, too.",
            ar: "هل تسمحين؟ قبل هذا العمل عملتُ في مطابخ المطاعم عشر سنوات. وفي الفنادق أيضاً.",
          },
          {
            en: "In an hour, with three potatoes, some old cheese and a lot of care, he taught her to make a soup that smelled like a real restaurant.",
            ar: "وفي ساعة واحدة، بثلاث حبات بطاطا وقليل من الجبن القديم وعناية كبيرة، علّمها أن تصنع حساءً رائحته كرائحة مطعم حقيقي.",
          },
          {
            who: "Sam",
            en: "The secret is simple: taste everything, and never serve something you wouldn't eat yourself.",
            ar: "السرّ بسيط: تذوّقي كل شيء، ولا تقدّمي أبداً شيئاً لا تأكلينه أنتِ.",
          },
        ],
        question: {
          en: "Where had Sam worked before?",
          ar: "أين عمل سام من قبل؟",
          options: [
            { en: "In a bank", ar: "في بنك" },
            { en: "In restaurant kitchens and hotels", ar: "في مطابخ المطاعم والفنادق" },
            { en: "In a museum", ar: "في متحف" },
          ],
          answer: 1,
          evidence: 4,
        },
      },
      {
        title: "The Notebook",
        titleAr: "الدفتر",
        lines: [
          {
            en: "Dinner was a great success. Even Mr. Grant, who had criticised every meal so far, asked for a second bowl.",
            ar: "كان العشاء نجاحاً كبيراً. حتى السيد غرانت، الذي انتقد كل وجبة حتى الآن، طلب طبقاً ثانياً.",
          },
          { who: "Mr. Grant", en: "Who made this?", ar: "من صنع هذا؟" },
          { who: "Maya", en: "I did. With a little help.", ar: "أنا. بقليل من المساعدة." },
          {
            en: "Mr. Grant looked toward the kitchen door, where Sam was quietly washing the pans, and he smiled for the first time all week.",
            ar: "نظر السيد غرانت نحو باب المطبخ، حيث كان سام يغسل القدور بهدوء، وابتسم للمرة الأولى طوال الأسبوع.",
          },
          {
            en: "Later that night, Maya went to Mr. Grant's room to bring him fresh towels. The door was open and the room was empty.",
            ar: "في وقت لاحق من تلك الليلة ذهبت مايا إلى غرفة السيد غرانت لتحضر له مناشف نظيفة. كان الباب مفتوحاً والغرفة فارغة.",
          },
          {
            en: "On the desk lay a thermometer, a stopwatch and a thick notebook. On its cover, in small gold letters, were two words: Mountain Stars.",
            ar: "وعلى المكتب كان هناك ميزان حرارة، وساعة توقيت، ودفتر سميك. وعلى غلافه، بحروف ذهبية صغيرة، كلمتان: «نجوم الجبل».",
          },
        ],
        question: {
          en: "What was written on Mr. Grant's notebook?",
          ar: "ماذا كان مكتوباً على دفتر السيد غرانت؟",
          options: [
            { en: "Pine Hill", ar: "«باين هِل»" },
            { en: "Theo Lane", ar: "«ثيو لين»" },
            { en: "Mountain Stars", ar: "«نجوم الجبل»" },
          ],
          answer: 2,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "What did Maya learn about Sam in this episode?",
      ar: "ماذا عرفت مايا عن سام في هذه الحلقة؟",
      options: [
        {
          en: "He had worked in kitchens and hotels for years",
          ar: "أنه عمل سنوات في المطابخ والفنادق",
        },
        { en: "He was Theo's manager", ar: "أنه مدير أعمال ثيو" },
        { en: "He was afraid of the snow", ar: "أنه يخاف من الثلج" },
      ],
      answer: 0,
    },
    words: [
      {
        word: "stopwatch",
        sentence: "On the desk lay a thermometer, a ___ and a thick notebook.",
        hintAr: "ساعة توقيت لقياس الزمن.",
      },
      {
        word: "thermometer",
        sentence: "On the desk lay a ___, a stopwatch",
        hintAr: "ميزان حرارة.",
      },
      { word: "freezer", sentence: "The ___ was almost empty.", hintAr: "المجمّدة، الفريزر." },
      { word: "toast", sentence: "I can make ___.", hintAr: "خبز محمّص." },
      { word: "potatoes", sentence: "with three ___, some old cheese", hintAr: "بطاطا." },
    ],
  },
  // ───────────────────────────────────────────────────────── 17 · episode 5
  {
    slug: "thirty-one-years",
    order: 17,
    level: "B1",
    tone: "serious",
    icon: "briefcase",
    title: "Thirty-One Years",
    titleAr: "واحد وثلاثون عاماً",
    summary: "Mr. Grant finally tells his secret. And Mrs. Bell sends someone out into the storm.",
    summaryAr: "يكشف السيد غرانت سرّه أخيراً. وترسل السيدة بيل أحدهم إلى العاصفة.",
    cast: {
      "Mr. Grant": "david",
      Maya: "zara",
      Sam: "calm-male",
      "Mrs. Bell": "autumn",
      Theo: "russ",
    },
    sections: [
      {
        title: "Caught",
        titleAr: "ضُبطت",
        lines: [
          {
            who: "Mr. Grant",
            en: "Looking for something, Miss Brooks?",
            ar: "تبحثين عن شيء يا آنسة بروكس؟",
          },
          {
            en: "Maya turned round so quickly that she dropped the towels. Mr. Grant stood in the doorway, holding a cup of tea.",
            ar: "استدارت مايا بسرعة شديدة حتى سقطت المناشف من يدها. كان السيد غرانت واقفاً عند الباب، يحمل فنجان شاي.",
          },
          {
            who: "Maya",
            en: "I'm sorry. The door was open, and I saw... Are you the inspector?",
            ar: "أنا آسفة. كان الباب مفتوحاً، ورأيتُ... هل أنت المفتش؟",
          },
          {
            who: "Mr. Grant",
            en: "Sit down. For thirty-one years I was an inspector for Mountain Stars. I slept in more than four thousand hotel beds.",
            ar: "اجلسي. طوال واحد وثلاثين عاماً كنتُ مفتشاً لدى «نجوم الجبل». نمتُ في أكثر من أربعة آلاف سرير فندقي.",
          },
          {
            who: "Mr. Grant",
            en: "But I retired last year. The thermometer and the stopwatch are just old habits. Like the crosswords.",
            ar: "لكنني تقاعدتُ في العام الماضي. ميزان الحرارة وساعة التوقيت مجرد عادات قديمة. مثل الكلمات المتقاطعة.",
          },
          {
            who: "Maya",
            en: "So you're not the one who's writing about us?",
            ar: "إذن لستَ أنت من يكتب عنّا؟",
          },
          {
            who: "Mr. Grant",
            en: "No. I'm afraid the real inspector is somebody else.",
            ar: "لا. للأسف، المفتش الحقيقي شخص آخر.",
          },
        ],
        question: {
          en: "How long had Mr. Grant worked as an inspector?",
          ar: "كم سنة عمل السيد غرانت مفتشاً؟",
          options: [
            { en: "Four years", ar: "أربع سنوات" },
            { en: "Thirty-one years", ar: "واحداً وثلاثين عاماً" },
            { en: "One week", ar: "أسبوعاً واحداً" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
      {
        title: "Why He Came",
        titleAr: "لماذا جاء",
        lines: [
          {
            who: "Mr. Grant",
            en: "My wife and I came to Pine Hill every winter for twenty-five years. She loved the window seat in the dining room.",
            ar: "كنتُ آتي أنا وزوجتي إلى باين هِل كل شتاء طوال خمسة وعشرين عاماً. كانت تحب المقعد الذي بجانب النافذة في قاعة الطعام.",
          },
          {
            who: "Mr. Grant",
            en: "She died two years ago. When I heard the inn was in trouble, I wanted to sit in that seat one more time before it closed.",
            ar: "توفيت قبل عامين. وحين سمعتُ أن النُّزُل في ورطة، أردتُ أن أجلس في ذلك المقعد مرة أخيرة قبل أن يُغلق.",
          },
          {
            who: "Maya",
            en: "I'm so sorry. Does Mrs. Bell know who you are?",
            ar: "أنا آسفة جداً. هل تعرف السيدة بيل من تكون؟",
          },
          {
            who: "Mr. Grant",
            en: "She doesn't remember me. People never remember the quiet guests. That's what made me good at my job.",
            ar: "إنها لا تتذكرني. الناس لا يتذكرون النزلاء الهادئين أبداً. وهذا ما جعلني بارعاً في عملي.",
          },
          {
            en: "He looked at Maya over his glasses, the way a teacher looks at a student who is close to the answer.",
            ar: "نظر إلى مايا من فوق نظارته، كما ينظر المعلّم إلى طالب اقترب من الجواب.",
          },
          {
            who: "Mr. Grant",
            en: "Here's a tip from an old inspector. We never arrive as the guest who complains. Look for the person nobody looks at.",
            ar: "إليكِ نصيحة من مفتش عجوز. نحن لا نأتي أبداً في صورة النزيل الذي يشتكي. ابحثي عن الشخص الذي لا ينظر إليه أحد.",
          },
        ],
        question: {
          en: "Why did Mr. Grant come to Pine Hill this winter?",
          ar: "لماذا جاء السيد غرانت إلى باين هِل هذا الشتاء؟",
          options: [
            { en: "To write a review", ar: "ليكتب تقييماً" },
            { en: "To buy the inn", ar: "ليشتري النُّزُل" },
            {
              en: "To sit in his wife's favourite seat once more",
              ar: "ليجلس مرة أخرى في المقعد الذي كانت زوجته تحبه",
            },
          ],
          answer: 2,
          evidence: 1,
        },
      },
      {
        title: "Muddy Boots",
        titleAr: "الحذاء الموحل",
        lines: [
          {
            en: "The next morning, the new part for the heater arrived from the village on a snowmobile. By lunch, every radiator in the inn was hot.",
            ar: "في الصباح التالي وصلت القطعة الجديدة للمدفأة من القرية على زلّاجة آلية. وبحلول الغداء كانت كل مدفأة في النُّزُل ساخنة.",
          },
          {
            who: "Sam",
            en: "It's done. I'll carry my tools down and walk back to the village tonight.",
            ar: "انتهى العمل. سأحمل عدّتي إلى الأسفل وأعود سيراً إلى القرية الليلة.",
          },
          {
            who: "Maya",
            en: "Tonight? In the dark? There's another storm coming.",
            ar: "الليلة؟ في الظلام؟ هناك عاصفة أخرى قادمة.",
          },
          {
            en: "Before Sam could answer, Mrs. Bell came down the stairs and saw the trail of mud he had left across her carpet.",
            ar: "وقبل أن يجيب سام، نزلت السيدة بيل الدرج ورأت أثر الطين الذي تركه على سجادتها.",
          },
          {
            who: "Mrs. Bell",
            en: "Look at this! The inspector could walk past here at any moment. You've finished your work, so please leave. Now.",
            ar: "انظر إلى هذا! قد يمرّ المفتش من هنا في أي لحظة. لقد أنهيتَ عملك، فأرجوك غادر. الآن.",
          },
          {
            who: "Maya",
            en: "Mrs. Bell, he walked three hours through the snow to help us. He can't go out in a storm.",
            ar: "سيدة بيل، لقد مشى ثلاث ساعات في الثلج ليساعدنا. لا يمكنه أن يخرج في عاصفة.",
          },
          {
            who: "Mrs. Bell",
            en: "Maya, this is my inn. I decide who stays in it.",
            ar: "مايا، هذا نُزُلي. أنا من يقرّر من يبقى فيه.",
          },
        ],
        question: {
          en: "Why was Mrs. Bell angry with Sam?",
          ar: "لماذا غضبت السيدة بيل من سام؟",
          options: [
            { en: "He left mud on her carpet", ar: "لأنه ترك طيناً على سجادتها" },
            { en: "He was late", ar: "لأنه تأخر" },
            { en: "The heater was still broken", ar: "لأن المدفأة ما زالت معطّلة" },
          ],
          answer: 0,
          evidence: 3,
        },
      },
      {
        title: "Out into the Snow",
        titleAr: "إلى الثلج",
        lines: [
          {
            en: "Sam did not argue. He simply picked up his bag, thanked Maya for the soup and went out through the back door.",
            ar: "لم يجادل سام. بل حمل حقيبته ببساطة، وشكر مايا على الحساء، وخرج من الباب الخلفي.",
          },
          {
            en: "By eight o'clock, the snow was falling so heavily that Maya could no longer see the trees at the end of the garden.",
            ar: "وبحلول الثامنة كان الثلج يتساقط بغزارة شديدة حتى إن مايا لم تعد ترى الأشجار في آخر الحديقة.",
          },
          {
            who: "Theo",
            en: "Has anyone seen Sam? His tools are still by the back door.",
            ar: "هل رأى أحدكم سام؟ عدّته ما زالت عند الباب الخلفي.",
          },
          {
            en: "Maya's heart went cold. If he had left his tools, he had not gone down to the village. So where was he?",
            ar: "انقبض قلب مايا. فإذا كان قد ترك عدّته، فهو لم ينزل إلى القرية. فأين هو إذن؟",
          },
          {
            who: "Mr. Grant",
            en: "Take this flashlight. And Maya... take my gloves, too.",
            ar: "خذي هذا المصباح. ويا مايا... خذي قفازيّ أيضاً.",
          },
          {
            en: "Maya pulled on her coat and stepped out into the white, roaring dark.",
            ar: "ارتدت مايا معطفها وخرجت إلى الظلام الأبيض الهادر.",
          },
        ],
        question: {
          en: "Why did Maya think Sam had not gone to the village?",
          ar: "لماذا ظنّت مايا أن سام لم يذهب إلى القرية؟",
          options: [
            { en: "Dana had seen him", ar: "لأن دانا رأته" },
            { en: "He had left his tools behind", ar: "لأنه ترك عدّته خلفه" },
            { en: "He had called her", ar: "لأنه اتصل بها" },
          ],
          answer: 1,
          evidence: 3,
        },
      },
    ],
    closing: {
      en: "What did Mr. Grant teach Maya?",
      ar: "ماذا علّم السيد غرانت مايا؟",
      options: [
        { en: "How to cook soup", ar: "كيف تطبخ الحساء" },
        { en: "How to fix a heater", ar: "كيف تصلح مدفأة" },
        {
          en: "To look for the person nobody looks at",
          ar: "أن تبحث عن الشخص الذي لا ينظر إليه أحد",
        },
      ],
      answer: 2,
    },
    words: [
      { word: "retired", sentence: "But I ___ last year.", hintAr: "تقاعد، ترك العمل بسبب السنّ." },
      {
        word: "habits",
        sentence: "The thermometer and the stopwatch are just old ___.",
        hintAr: "عادات.",
      },
      {
        word: "snowmobile",
        sentence: "arrived from the village on a ___.",
        hintAr: "زلّاجة آلية تسير على الثلج.",
      },
      {
        word: "trail",
        sentence: "saw the ___ of mud he had left across her carpet.",
        hintAr: "أثر يمتدّ على الطريق.",
      },
      {
        word: "roaring",
        sentence: "stepped out into the white, ___ dark.",
        hintAr: "هادر، يُحدث صوتاً عالياً كالزئير.",
      },
    ],
  },
  // ───────────────────────────────────────────────────────── 18 · episode 6
  {
    slug: "the-hut-by-the-ski-lift",
    order: 18,
    level: "B1",
    tone: "inspiring",
    icon: "map",
    title: "The Hut by the Ski Lift",
    titleAr: "الكوخ عند مصعد التزلج",
    summary:
      "Maya walks into the storm to find Sam. He asks her one question, and he writes down her answer.",
    summaryAr: "تخرج مايا إلى العاصفة لتبحث عن سام. يسألها سؤالاً واحداً، ثم يكتب جوابها.",
    cast: { Sam: "calm-male", Maya: "zara", "Mrs. Bell": "autumn", Dana: "ash", Theo: "russ" },
    sections: [
      {
        title: "A Light in the Snow",
        titleAr: "ضوء في الثلج",
        lines: [
          {
            en: "Maya followed the line of the old ski lift up the slope, because it was the only thing she could see in the storm.",
            ar: "تبعت مايا خط مصعد التزلج القديم صعوداً على المنحدر، لأنه الشيء الوحيد الذي كانت تراه في العاصفة.",
          },
          {
            en: "After twenty minutes, her flashlight found a small wooden hut that skiers had used long ago. In its window there was a faint orange light.",
            ar: "بعد عشرين دقيقة وقع ضوء مصباحها على كوخ خشبي صغير كان المتزلجون يستعملونه قديماً. وفي نافذته ضوء برتقالي خافت.",
          },
          {
            en: "Sam was inside, sitting by a tiny fire and writing on a laptop. He closed it the moment she opened the door.",
            ar: "كان سام في الداخل، جالساً قرب نار صغيرة جداً يكتب على حاسوب محمول. وأغلقه في اللحظة التي فتحت فيها الباب.",
          },
          {
            who: "Sam",
            en: "Maya! You shouldn't be out in this. Nobody can walk down the mountain tonight, not even me. I was waiting for the wind to stop.",
            ar: "مايا! ما كان يجب أن تخرجي في هذا الطقس. لا أحد يستطيع النزول من الجبل الليلة، ولا حتى أنا. كنتُ أنتظر أن تهدأ الريح.",
          },
          {
            who: "Maya",
            en: "You left your tools. I thought you were lying in the snow somewhere.",
            ar: "لقد تركتَ عدّتك. ظننتُ أنك ملقى في الثلج في مكان ما.",
          },
          {
            who: "Sam",
            en: "I'm sorry. I didn't mean to scare you. Come and sit by the fire.",
            ar: "أنا آسف. لم أقصد أن أخيفك. تعالي واجلسي قرب النار.",
          },
        ],
        question: {
          en: "What was Sam doing in the hut?",
          ar: "ماذا كان سام يفعل في الكوخ؟",
          options: [
            { en: "Writing on a laptop", ar: "يكتب على حاسوب محمول" },
            { en: "Sleeping", ar: "ينام" },
            { en: "Cooking", ar: "يطبخ" },
          ],
          answer: 0,
          evidence: 2,
        },
      },
      {
        title: "Invisible",
        titleAr: "غير مرئيّ",
        lines: [
          {
            who: "Sam",
            en: "Can I ask you something? Why are you kind to everyone? Guests, repairmen, everyone. Most people aren't.",
            ar: "هل أسألكِ شيئاً؟ لماذا أنتِ لطيفة مع الجميع؟ النزلاء، وعمال التصليح، والجميع. أغلب الناس ليسوا كذلك.",
          },
          {
            who: "Maya",
            en: "My dad was a hotel porter for thirty years. He carried other people's bags up and down the stairs every day.",
            ar: "كان أبي حمّالاً في فندق ثلاثين عاماً. كان يحمل حقائب الناس صعوداً ونزولاً على الدرج كل يوم.",
          },
          {
            who: "Maya",
            en: "He always said the guests looked straight through him, as if he were invisible. Only a few ever said thank you, and he remembered every one.",
            ar: "كان يقول دائماً إن النزلاء ينظرون من خلاله كأنه غير مرئيّ. قلّة قليلة فقط قالوا له شكراً، وكان يتذكرهم واحداً واحداً.",
          },
          {
            who: "Maya",
            en: "So I decided a long time ago that nobody would ever feel invisible around me.",
            ar: "فقرّرتُ منذ زمن بعيد ألّا يشعر أحدٌ قربي أبداً بأنه غير مرئيّ.",
          },
          {
            en: "Sam was quiet for a long time. Then he opened his laptop again, typed one more sentence and closed it.",
            ar: "صمت سام طويلاً. ثم فتح حاسوبه مرة أخرى، وكتب جملة واحدة أخرى، وأغلقه.",
          },
          {
            who: "Sam",
            en: "Your father would be very proud of you.",
            ar: "كان أبوكِ سيفخر بكِ كثيراً.",
          },
        ],
        question: {
          en: "What was Maya's father's job?",
          ar: "ما كان عمل والد مايا؟",
          options: [
            { en: "A repairman", ar: "عامل تصليح" },
            { en: "A hotel porter", ar: "حمّال في فندق" },
            { en: "An inspector", ar: "مفتش" },
          ],
          answer: 1,
          evidence: 1,
        },
      },
      {
        title: "Morning",
        titleAr: "الصباح",
        lines: [
          {
            en: "They walked back down together at first light. The storm had finally passed, and the whole mountain shone under a clean blue sky.",
            ar: "نزلا معاً مع أول ضوء. كانت العاصفة قد مرّت أخيراً، وكان الجبل كله يلمع تحت سماء زرقاء صافية.",
          },
          {
            en: "Mrs. Bell was waiting at the back door. Her eyes were red, as if she hadn't slept at all.",
            ar: "كانت السيدة بيل تنتظر عند الباب الخلفي. وكانت عيناها حمراوين، كأنها لم تنم أبداً.",
          },
          {
            who: "Mrs. Bell",
            en: "Thank goodness. I was wrong to send you out. I'm... I'm sorry.",
            ar: "الحمد لله. كنتُ مخطئة حين أخرجتك. أنا... أنا آسفة.",
          },
          {
            en: "Maya had never heard her say those words before. Sam just smiled and said it was already forgotten.",
            ar: "لم تكن مايا قد سمعتها تقول هذه الكلمات من قبل. أما سام فابتسم فقط وقال إن الأمر قد نُسي.",
          },
          {
            en: "At ten o'clock, the radio announced that the snowplow would clear the road the next day, two days earlier than expected.",
            ar: "في الساعة العاشرة أعلن المذياع أن كاسحة الثلج ستفتح الطريق في اليوم التالي، قبل الموعد المتوقع بيومين.",
          },
        ],
        question: {
          en: "What did Mrs. Bell do when Sam came back?",
          ar: "ماذا فعلت السيدة بيل حين عاد سام؟",
          options: [
            { en: "She shouted at him", ar: "صرخت في وجهه" },
            { en: "She asked him to fix the radio", ar: "طلبت منه أن يصلح المذياع" },
            { en: "She said she was sorry", ar: "قالت إنها آسفة" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "Page Twelve",
        titleAr: "الصفحة الثانية عشرة",
        lines: [
          {
            en: "The next day the road opened, and the inn was suddenly full of goodbyes.",
            ar: "في اليوم التالي فُتح الطريق، وامتلأ النُّزُل فجأة بالوداع.",
          },
          {
            who: "Dana",
            en: "No ghost. Not even a small one. But my viewers loved the soup.",
            ar: "لا شبح. ولا حتى شبح صغير. لكن متابعيّ أحبّوا الحساء.",
          },
          {
            who: "Theo",
            en: "I called my manager this morning. I didn't tell him I'm coming. But I didn't tell him I'm not.",
            ar: "اتصلتُ بمدير أعمالي هذا الصباح. لم أقل له إنني قادم. لكنني لم أقل له إنني لن آتي.",
          },
          {
            en: "Sam was the last to leave. At the front gate he turned and shook Maya's hand.",
            ar: "كان سام آخر من غادر. وعند البوابة الأمامية استدار وصافح مايا.",
          },
          {
            who: "Sam",
            en: "Tell Mrs. Bell to read the Mountain Stars guide on Sunday. Page twelve.",
            ar: "قولي للسيدة بيل أن تقرأ دليل «نجوم الجبل» يوم الأحد. الصفحة الثانية عشرة.",
          },
          {
            who: "Maya",
            en: "Page twelve? How do you know which page?",
            ar: "الصفحة الثانية عشرة؟ كيف تعرف أي صفحة؟",
          },
          {
            en: "But Sam was already walking down the white road, and he didn't look back.",
            ar: "لكن سام كان قد بدأ ينزل الطريق الأبيض، ولم يلتفت إلى الخلف.",
          },
        ],
        question: {
          en: "What did Sam ask Maya to do?",
          ar: "ماذا طلب سام من مايا أن تفعل؟",
          options: [
            {
              en: "Tell Mrs. Bell to read page twelve of the guide",
              ar: "أن تقول للسيدة بيل أن تقرأ الصفحة الثانية عشرة من الدليل",
            },
            { en: "Call the village", ar: "أن تتصل بالقرية" },
            { en: "Close the inn", ar: "أن تغلق النُّزُل" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
    ],
    closing: {
      en: "How did Maya's father change the way she treats people?",
      ar: "كيف غيّر والد مايا طريقتها في معاملة الناس؟",
      options: [
        { en: "He taught her to cook", ar: "علّمها الطبخ" },
        {
          en: "He made her want nobody to feel invisible",
          ar: "جعلها تريد ألّا يشعر أحد بأنه غير مرئيّ",
        },
        { en: "He told her to become an inspector", ar: "طلب منها أن تصبح مفتشة" },
      ],
      answer: 1,
    },
    words: [
      {
        word: "slope",
        sentence: "followed the line of the old ski lift up the ___",
        hintAr: "منحدر الجبل.",
      },
      {
        word: "faint",
        sentence: "In its window there was a ___ orange light.",
        hintAr: "خافت، ضعيف.",
      },
      { word: "laptop", sentence: "writing on a ___.", hintAr: "حاسوب محمول." },
      {
        word: "porter",
        sentence: "My dad was a hotel ___ for thirty years.",
        hintAr: "حمّال يحمل الحقائب في الفندق.",
      },
      {
        word: "invisible",
        sentence: "looked straight through him, as if he were ___",
        hintAr: "غير مرئيّ، لا يُرى.",
      },
    ],
  },
  // ───────────────────────────────────────────────────────── 19 · episode 7
  {
    slug: "the-front-door",
    order: 19,
    level: "B1",
    tone: "inspiring",
    icon: "heart",
    title: "The Front Door",
    titleAr: "الباب الأمامي",
    summary: "Sunday. The guide is out, page twelve is open, and Mrs. Bell cannot look.",
    summaryAr: "يوم الأحد. صدر الدليل، والصفحة الثانية عشرة مفتوحة، والسيدة بيل لا تقوى على النظر.",
    cast: { "Mrs. Bell": "autumn", Maya: "zara", "Mr. Grant": "david" },
    sections: [
      {
        title: "Sunday Morning",
        titleAr: "صباح الأحد",
        lines: [
          {
            en: "On Sunday morning, Mrs. Bell, Maya and Mr. Grant sat in front of the office computer, waiting for the new Mountain Stars guide to appear.",
            ar: "صباح الأحد جلست السيدة بيل ومايا والسيد غرانت أمام حاسوب المكتب، ينتظرون صدور دليل «نجوم الجبل» الجديد.",
          },
          {
            who: "Mrs. Bell",
            en: "I can't look. Maya, you read it. Page twelve.",
            ar: "لا أستطيع أن أنظر. اقرئيها أنتِ يا مايا. الصفحة الثانية عشرة.",
          },
          {
            who: "Maya",
            en: "Pine Hill Inn. Our inspector could not reach the inn by road this year, so he walked up the mountain on snowshoes and came in through the back door, as a repairman.",
            ar: "«نُزُل باين هِل. لم يستطع مفتشنا هذا العام الوصول إلى النُّزُل بالطريق، فصعد الجبل سيراً بأحذية الثلج ودخل من الباب الخلفي، بصفة عامل تصليح».",
          },
          {
            en: "Mrs. Bell put her hand over her mouth. Mr. Grant didn't look surprised at all.",
            ar: "وضعت السيدة بيل يدها على فمها. أما السيد غرانت فلم يبدُ متفاجئاً على الإطلاق.",
          },
          {
            who: "Mrs. Bell",
            en: "Sam. The inspector was Sam. And I put him in the attic.",
            ar: "سام. المفتش كان سام. وأنا وضعته في العلّية.",
          },
          {
            who: "Mr. Grant",
            en: "I trained him myself, ten years ago. He was an engineer before he joined us, so he really can fix anything.",
            ar: "أنا من درّبه بنفسي قبل عشر سنوات. كان مهندساً قبل أن ينضم إلينا، لذلك يستطيع حقاً أن يصلح أي شيء.",
          },
          {
            who: "Mr. Grant",
            en: "He always says that a hotel shows its true face at the back door.",
            ar: "وهو يقول دائماً إن الفندق يُظهر وجهه الحقيقي عند الباب الخلفي.",
          },
        ],
        question: {
          en: "How did the inspector come into the inn?",
          ar: "كيف دخل المفتش إلى النُّزُل؟",
          options: [
            { en: "Through the front door, as a guest", ar: "من الباب الأمامي، بصفة نزيل" },
            { en: "On the snowplow", ar: "على كاسحة الثلج" },
            { en: "Through the back door, as a repairman", ar: "من الباب الخلفي، بصفة عامل تصليح" },
          ],
          answer: 2,
          evidence: 2,
        },
      },
      {
        title: "What He Wrote",
        titleAr: "ماذا كتب",
        lines: [
          {
            who: "Maya",
            en: "The heating failed, the cook was missing, and the owner sent a tired workman out into a snowstorm because of a little mud.",
            ar: "«تعطّلت التدفئة، وغاب الطاهي، وأرسلت المالكة عاملاً متعباً إلى عاصفة ثلجية بسبب قليل من الطين».",
          },
          {
            en: "Mrs. Bell closed her eyes. For a moment, nobody said anything at all.",
            ar: "أغمضت السيدة بيل عينيها. ولبرهة لم يقل أحدٌ شيئاً على الإطلاق.",
          },
          {
            who: "Maya",
            en: "And yet I would return tomorrow. A young woman at reception brought soup to a stranger nobody else had looked at.",
            ar: "«ومع ذلك سأعود غداً. فتاة شابة في الاستقبال قدّمت الحساء لغريب لم ينظر إليه أحد غيرها.",
          },
          {
            who: "Maya",
            en: "She gave him her own heater, and she walked into a blizzard to find him.",
            ar: "أعطته مدفأتها، وخرجت إلى عاصفة ثلجية لتبحث عنه».",
          },
          {
            who: "Maya",
            en: "A hotel is not its view or its beds. It is the way it treats the person who seems least important. At Pine Hill, that person is Maya Brooks.",
            ar: "«الفندق ليس منظره ولا أسرّته. الفندق هو طريقة معاملته للشخص الذي يبدو أقل أهمية. وفي باين هِل، هذا الشخص هو مايا بروكس».",
          },
          {
            en: "Maya stopped reading. Her voice had disappeared somewhere in her throat.",
            ar: "توقفت مايا عن القراءة. فقد ضاع صوتها في مكان ما من حلقها.",
          },
        ],
        question: {
          en: "According to the review, what is a hotel really?",
          ar: "بحسب التقييم، ما هو الفندق حقاً؟",
          options: [
            {
              en: "The way it treats the person who seems least important",
              ar: "طريقة معاملته للشخص الذي يبدو أقل أهمية",
            },
            { en: "Its view and its beds", ar: "منظره وأسرّته" },
            { en: "Its price", ar: "سعره" },
          ],
          answer: 0,
          evidence: 4,
        },
      },
      {
        title: "One Star",
        titleAr: "نجمة واحدة",
        lines: [
          {
            who: "Mr. Grant",
            en: "Read the last line, Maya. The one in bold.",
            ar: "اقرئي السطر الأخير يا مايا. السطر المكتوب بخط عريض.",
          },
          {
            who: "Maya",
            en: "Rating: one Mountain Star. The first new star in this region for nine years.",
            ar: "«التقييم: نجمة جبل واحدة. أول نجمة جديدة في هذه المنطقة منذ تسع سنوات».",
          },
          {
            en: "Mrs. Bell stood up, walked to the window and stayed there for a long time, her shoulders shaking.",
            ar: "نهضت السيدة بيل، ومشت إلى النافذة، وبقيت هناك وقتاً طويلاً وكتفاها ترتجفان.",
          },
          {
            who: "Mrs. Bell",
            en: "Thirty years I've run this place, and I forgot the one thing my father taught me. Every person who comes to the door is a guest.",
            ar: "ثلاثون عاماً وأنا أدير هذا المكان، ونسيتُ الشيء الوحيد الذي علّمني إياه أبي. كل من يأتي إلى الباب ضيف.",
          },
          {
            en: "That afternoon the bank called. The manager had read the guide too, and suddenly there was no hurry about the end of the month.",
            ar: "بعد ظهر ذلك اليوم اتصل البنك. فقد قرأ المدير الدليل أيضاً، وفجأة لم تعد هناك أي عجلة بشأن نهاية الشهر.",
          },
          {
            who: "Mrs. Bell",
            en: "Maya, I'm going to need a manager here next winter. Someone who looks at faces. Will you stay?",
            ar: "مايا، سأحتاج إلى مديرة هنا في الشتاء القادم. شخص ينظر إلى الوجوه. هل ستبقين؟",
          },
        ],
        question: {
          en: "What did Mrs. Bell ask Maya?",
          ar: "ماذا طلبت السيدة بيل من مايا؟",
          options: [
            { en: "To leave the inn", ar: "أن تغادر النُّزُل" },
            { en: "To stay and become the inn's manager", ar: "أن تبقى وتصبح مديرة النُّزُل" },
            { en: "To go and find Sam", ar: "أن تذهب وتبحث عن سام" },
          ],
          answer: 1,
          evidence: 5,
        },
      },
      {
        title: "The Front Door",
        titleAr: "الباب الأمامي",
        lines: [
          {
            en: "In the evening, Dana posted a new video called No Ghosts at Pine Hill, Only Good People. By midnight, half a million people had watched it.",
            ar: "في المساء نشرت دانا فيديو جديداً بعنوان «لا أشباح في باين هِل، فقط أناس طيبون». وبحلول منتصف الليل كان نصف مليون شخص قد شاهده.",
          },
          {
            en: "A message arrived from Vienna, too: a photo of Theo at the piano on a huge stage, his eyes closed, smiling. Under it he had written: My hands didn't shake.",
            ar: "ووصلت رسالة من فيينا أيضاً: صورة لثيو أمام البيانو على مسرح ضخم، مغمض العينين، مبتسماً. وتحتها كتب: «يداي لم ترتجفا».",
          },
          {
            en: "Just before dark, the snowplow driver knocked at the back door to ask for directions, his boots covered in mud and snow.",
            ar: "وقبيل حلول الظلام، طرق سائق كاسحة الثلج الباب الخلفي ليسأل عن الطريق، وحذاؤه مغطّى بالطين والثلج.",
          },
          {
            en: "Mrs. Bell went to open it herself, carrying a bowl of hot soup.",
            ar: "فذهبت السيدة بيل لتفتحه بنفسها، وهي تحمل طبق حساء ساخن.",
          },
          {
            en: "The driver looked down at his boots and asked whether he should go round to the back stairs.",
            ar: "نظر السائق إلى حذائه وسأل إن كان عليه أن يستعمل الدرج الخلفي.",
          },
          {
            who: "Mrs. Bell",
            en: "No. At Pine Hill, everyone uses the front door. Come in and get warm.",
            ar: "لا. في باين هِل يدخل الجميع من الباب الأمامي. تفضّل وتدفّأ.",
          },
          {
            en: "And behind the reception desk, Maya smiled and wrote one more name in the guest book.",
            ar: "وخلف مكتب الاستقبال ابتسمت مايا، وكتبت اسماً آخر في دفتر النزلاء.",
          },
        ],
        question: {
          en: "What did Mrs. Bell do for the snowplow driver?",
          ar: "ماذا فعلت السيدة بيل لسائق كاسحة الثلج؟",
          options: [
            { en: "She sent him to the back stairs", ar: "أرسلته إلى الدرج الخلفي" },
            { en: "She asked him to clean his boots", ar: "طلبت منه أن ينظف حذاءه" },
            {
              en: "She brought him hot soup and invited him in through the front door",
              ar: "قدّمت له حساءً ساخناً ودعته للدخول من الباب الأمامي",
            },
          ],
          answer: 2,
          evidence: 5,
        },
      },
    ],
    closing: {
      en: "What is the main lesson of the series?",
      ar: "ما الدرس الأهم في هذا المسلسل؟",
      options: [
        { en: "Treat every person with the same kindness", ar: "عامل كل شخص باللطف نفسه" },
        { en: "Hotels must always be warm", ar: "يجب أن تكون الفنادق دافئة دائماً" },
        { en: "Never trust a guest", ar: "لا تثق بأي نزيل أبداً" },
      ],
      answer: 0,
    },
    words: [
      { word: "rating", sentence: "___: one Mountain Star.", hintAr: "تقييم، درجة." },
      {
        word: "region",
        sentence: "The first new star in this ___ for nine years.",
        hintAr: "منطقة.",
      },
      { word: "bold", sentence: "The one in ___.", hintAr: "خط عريض داكن." },
      {
        word: "throat",
        sentence: "Her voice had disappeared somewhere in her ___.",
        hintAr: "الحَلْق.",
      },
      {
        word: "directions",
        sentence: "knocked at the back door to ask for ___",
        hintAr: "إرشادات الطريق.",
      },
    ],
  },
];

export const SNOW_EXAMS: Record<string, PassageExamSeed> = {
  "the-road-is-closed": [
    q(
      "Why did Maya take the job at Pine Hill?",
      "لماذا قبلت مايا العمل في باين هِل؟",
      1,
      ["Her family owned the inn", "كانت عائلتها تملك النُّزُل"],
      ["The advert promised quiet nights and a great view", "وعد الإعلان بليالٍ هادئة ومنظر رائع"],
      ["She wanted to learn to ski", "أرادت أن تتعلم التزلج"],
    ),
    tf("Dana wore a red hat inside the inn.", "كانت دانا ترتدي قبعة حمراء داخل النُّزُل.", true),
    q(
      "What did Mr. Grant do every time a plate arrived?",
      "ماذا كان يفعل السيد غرانت كلما وصل طبق؟",
      2,
      ["He took a photo", "كان يلتقط صورة"],
      ["He asked for salt", "كان يطلب الملح"],
      ["He checked his watch", "كان ينظر إلى ساعته"],
    ),
    tf(
      "Theo was happy to hear that the road was closed.",
      "كان ثيو سعيداً لسماع أن الطريق مغلق.",
      false,
    ),
    q(
      "Where will the review appear?",
      "أين سيُنشر التقييم؟",
      0,
      ["In the Mountain Stars guidebook", "في دليل «نجوم الجبل»"],
      ["On the radio", "في المذياع"],
      ["In a letter from the bank", "في رسالة من البنك"],
    ),
  ],
  "too-much-salt": [
    q(
      "What did Mrs. Bell give Dana in the morning?",
      "ماذا أعطت السيدة بيل دانا في الصباح؟",
      1,
      ["A job at reception", "عملاً في الاستقبال"],
      ["The best room in the inn", "أفضل غرفة في النُّزُل"],
      ["A free ticket home", "تذكرة مجانية إلى بيتها"],
    ),
    tf(
      "It was fifteen below zero outside.",
      "كانت الحرارة في الخارج خمس عشرة درجة تحت الصفر.",
      true,
    ),
    q(
      "How did Sam get to the inn?",
      "كيف وصل سام إلى النُّزُل؟",
      2,
      ["By car", "بالسيارة"],
      ["On the snowplow", "على كاسحة الثلج"],
      ["He walked up on snowshoes", "صعد سيراً بأحذية الثلج"],
    ),
    tf(
      "Mrs. Bell offered Sam something hot to eat.",
      "قدّمت السيدة بيل لسام شيئاً ساخناً ليأكله.",
      false,
    ),
    q(
      "What was Theo doing in the garden?",
      "ماذا كان ثيو يفعل في الحديقة؟",
      0,
      ["Digging a hole in the snow", "يحفر حفرة في الثلج"],
      ["Building a snowman", "يصنع رجل ثلج"],
      ["Talking on the phone", "يتكلم في الهاتف"],
    ),
  ],
  "something-under-the-snow": [
    q(
      "How long will the new part take to arrive?",
      "كم من الوقت تحتاج القطعة الجديدة لتصل؟",
      1,
      ["One hour", "ساعة واحدة"],
      ["Three or four days", "ثلاثة أيام أو أربعة"],
      ["Two weeks", "أسبوعين"],
    ),
    tf("Mrs. Bell gave Sam a warm room.", "أعطت السيدة بيل سام غرفة دافئة.", false),
    q(
      "Who were most of the missed calls from?",
      "ممّن كانت أغلب المكالمات الفائتة؟",
      2,
      ["Theo's mother", "من أم ثيو"],
      ["Mrs. Bell", "من السيدة بيل"],
      ["Theo's manager", "من مدير أعمال ثيو"],
    ),
    tf("Mr. Grant saw Maya in the garden.", "رأى السيد غرانت مايا في الحديقة.", true),
    q(
      "Where was the concert?",
      "أين كان الحفل؟",
      0,
      ["In Vienna", "في فيينا"],
      ["In the village", "في القرية"],
      ["At Pine Hill Inn", "في نُزُل باين هِل"],
    ),
  ],
  "the-piano-in-the-lobby": [
    q(
      "Why did Theo bury his phone?",
      "لماذا دفن ثيو هاتفه؟",
      1,
      ["Because it was broken", "لأنه كان معطّلاً"],
      ["So that he couldn't hear it ring", "حتى لا يسمع رنينه"],
      ["To hide it from Dana", "ليخفيه عن دانا"],
    ),
    tf(
      "Mrs. Bell gave Theo a newspaper every morning.",
      "كانت السيدة بيل تعطي ثيو جريدة كل صباح.",
      true,
    ),
    q(
      "What could Maya cook before Sam helped her?",
      "ماذا كانت مايا تستطيع أن تطبخ قبل أن يساعدها سام؟",
      2,
      ["Soup", "الحساء"],
      ["Cake", "الكعك"],
      ["Toast", "الخبز المحمّص"],
    ),
    tf(
      "Sam often complained about the cold attic.",
      "كان سام يشتكي كثيراً من العلّية الباردة.",
      false,
    ),
    q(
      "Why did Maya go to Mr. Grant's room?",
      "لماذا ذهبت مايا إلى غرفة السيد غرانت؟",
      0,
      ["To bring him fresh towels", "لتحضر له مناشف نظيفة"],
      ["To look for his notebook", "لتبحث عن دفتره"],
      ["To bring him soup", "لتحضر له الحساء"],
    ),
  ],
  "thirty-one-years": [
    q(
      "How many hotel beds had Mr. Grant slept in?",
      "في كم سريراً فندقياً نام السيد غرانت؟",
      1,
      ["Twenty-five", "خمسة وعشرين"],
      ["More than four thousand", "أكثر من أربعة آلاف"],
      ["Thirty-one", "واحد وثلاثين"],
    ),
    tf(
      "Mrs. Bell remembered Mr. Grant and his wife.",
      "كانت السيدة بيل تتذكر السيد غرانت وزوجته.",
      false,
    ),
    q(
      "How did the new part arrive?",
      "كيف وصلت القطعة الجديدة؟",
      2,
      ["On the snowplow", "على كاسحة الثلج"],
      ["Theo carried it", "حملها ثيو"],
      ["On a snowmobile", "على زلّاجة آلية"],
    ),
    tf("Sam argued with Mrs. Bell before he left.", "جادل سام السيدة بيل قبل أن يغادر.", false),
    q(
      "What did Mr. Grant give Maya before she went out?",
      "ماذا أعطى السيد غرانت مايا قبل أن تخرج؟",
      0,
      ["A flashlight and his gloves", "مصباحاً وقفازيه"],
      ["His notebook", "دفتره"],
      ["A map", "خريطة"],
    ),
  ],
  "the-hut-by-the-ski-lift": [
    q(
      "How did Maya find her way in the storm?",
      "كيف عرفت مايا طريقها في العاصفة؟",
      1,
      ["She followed Sam's footprints", "تبعت آثار أقدام سام"],
      ["She followed the old ski lift", "تبعت مصعد التزلج القديم"],
      ["Theo drove her there", "أوصلها ثيو بالسيارة"],
    ),
    tf(
      "The road opened two days earlier than expected.",
      "فُتح الطريق قبل الموعد المتوقع بيومين.",
      true,
    ),
    q(
      "What did Dana say about the ghost?",
      "ماذا قالت دانا عن الشبح؟",
      2,
      ["She filmed it every night", "صوّرته كل ليلة"],
      ["It lived in the attic", "يعيش في العلّية"],
      ["There was no ghost at all", "لم يكن هناك أي شبح"],
    ),
    tf(
      "Theo told his manager that he was coming to the concert.",
      "أخبر ثيو مدير أعماله أنه سيأتي إلى الحفل.",
      false,
    ),
    q(
      "Who was the last to leave?",
      "من كان آخر من غادر؟",
      0,
      ["Sam", "سام"],
      ["Dana", "دانا"],
      ["Mr. Grant", "السيد غرانت"],
    ),
  ],
  "the-front-door": [
    q(
      "Who trained Sam?",
      "من درّب سام؟",
      1,
      ["Mrs. Bell", "السيدة بيل"],
      ["Mr. Grant", "السيد غرانت"],
      ["Maya's father", "والد مايا"],
    ),
    tf("The review said that the heating had failed.", "قال التقييم إن التدفئة تعطّلت.", true),
    q(
      "Why was the bank suddenly in no hurry?",
      "لماذا لم يعد البنك في عجلة من أمره فجأة؟",
      2,
      ["Theo had paid the money", "لأن ثيو دفع المال"],
      ["Dana's viewers had sent money", "لأن متابعي دانا أرسلوا المال"],
      ["The manager had read the guide", "لأن المدير قرأ الدليل"],
    ),
    tf("Theo's hands shook in Vienna.", "ارتجفت يدا ثيو في فيينا.", false),
    q(
      "What was the name of Dana's new video?",
      "ما عنوان فيديو دانا الجديد؟",
      0,
      ["No Ghosts at Pine Hill, Only Good People", "«لا أشباح في باين هِل، فقط أناس طيبون»"],
      ["The Haunted Inn", "«النُّزُل المسكون»"],
      ["Room Seven", "«الغرفة السابعة»"],
    ),
  ],
};
