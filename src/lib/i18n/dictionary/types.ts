import type { BadgeId } from "@/lib/features/catalog";

/**
 * Shape of every UI-chrome string this app can show, keyed by section. The
 * English strings already live in the components as literals (this app's
 * chrome is English-only today — see the Phase A audit) — this interface is
 * English's shape, and English itself remains the un-translated built-in
 * fallback (see src/lib/i18n/dictionary/en.ts) for exactly that reason: it's
 * not a new "3rd language," it's what already renders when no learner-
 * support translation is available for a key.
 *
 * This is a starting, representative slice (nav/header/footer/hero/auth/
 * switcher/picker/common), not full chrome coverage yet — see the
 * localization checkpoint report for what's still English-literal elsewhere
 * (admin panel, premium upsell screens, lesson completion, word lists,
 * remaining marketing sections). Extending coverage elsewhere is additive:
 * add a key here, then both dictionaries, nothing else changes shape.
 */
export interface Dictionary {
  /** Phone-only copy: the Path tab, the next step, the phone bar (permission mobilePath). */
  mobilePath: {
    navPath: string;
    navWords: string;
    /** The phone bar's short name for the Daily lessons tab; the page itself keeps the full title (nav.normalLessons). */
    navLessons: string;
    /** The phone bar's last tab, which opens the sheet of the other sections. */
    navMore: string;
    /** The small tag under the Library in that sheet. */
    moreSubscribers: string;
    writingFocus: string;
    doneOfTotal: string;
    youAreHere: string;
    continueMinutes: string;
    finished: string;
    levelFinished: string;
    nextStep: string;
    startNow: string;
    openPath: string;
    headline: string;
    startHere: string;
    watch: string;
    listen: string;
    write: string;
    progress: string;
    signUpKeep: string;
    explore: string;
    startTyping: string;
    typeSentence: string;
    statsAfterFirst: string;
    more: string;
    lessonLength: string;
  };
  common: {
    signIn: string;
    signOut: string;
    dashboard: string;
    upgrade: string;
    premium: string;
    freePlan: string;
    startLearning: string;
    continueLearning: string;
    /** Home's main card eyebrow/CTA specifically when there's a real mid-lesson checkpoint to resume (see lesson-resume.ts) — distinct from continueLearning, which just means "not this learner's very first lesson ever." */
    resumeLesson: string;
    save: string;
    /** The Save toggle's active/pressed state — "Saved" (Lightweight Save + Notes system). Distinct from `save` above, which is the unpressed action label. */
    saved: string;
    cancel: string;
    tryAgain: string;
    loading: string;
    done: string;
    switchToLightMode: string;
    switchToDarkMode: string;
  };
  nav: {
    howItWorks: string;
    learningModes: string;
    freeLessons: string;
    pricing: string;
    normalLessons: string;
    stories: string;
    conversation: string;
    createAccount: string;
    settings: string;
    exitToHome: string;
    home: string;
    skipToContent: string;
    wordLists: string;
    /** The Passages nav item (short real-life scenes read part by part). */
    passages: string;
    /** The Library nav item (books/summaries section) — distinct from `library` below, which is the Stories/Word Lists listing pages' own heading namespace. */
    library: string;
    /** The personal "My Saves" area (Lightweight Save + Notes system) — every sentence the learner has saved and/or annotated, across all books. Not a primary LearnSidebar item (that list is curriculum sections only) — linked from AppHeader instead, next to Settings. */
    mySaves: string;
    ariaLabel: string;
  };
  /** The header's avatar-triggered account popover (header/account-menu redesign) — distinct from `settings` above, which is the standalone settings page's own content. */
  account: {
    /** Aria-label for the header avatar button that opens this popover. */
    menuLabel: string;
    /** Visible label on the header account trigger button, next to the avatar (e.g. "Manage account"). */
    manageAccountLabel: string;
    chooseAvatar: string;
    /** Aria-label for one avatar swatch in the picker grid — "{n}" is a 1-based position, e.g. "Avatar 3". Selected state is conveyed separately via aria-pressed. */
    avatarOptionLabel: string;
  };
  footer: {
    tagline: string;
    productColumn: string;
    learningColumn: string;
    accountColumn: string;
    legalColumn: string;
    privacy: string;
    terms: string;
    /** The link to /credits: the published lists the words road was picked with. */
    wordSources: string;
    copyright: string;
  };
  hero: {
    eyebrow: string;
    headingPrefix: string;
    headingEmphasis: string;
    subtitle: string;
    ctaGuest: string;
    ctaNoCard: string;
    ctaSecondary: string;
  };
  localeSwitcher: {
    label: string;
    ariaLabel: string;
  };
  /**
   * The homepage "get started" flow's brand-new first step
   * (src/components/app/intro-landing.tsx), shown before firstTimePicker
   * for a first-time, cookie-less visitor. Reuses hero.headingPrefix/
   * headingEmphasis for its heading, marketing.demoStepSee/Hear/Type/
   * Progress for its four-icon row, firstTimePicker.confirm for its
   * Continue button, and lesson.wpmLabel/accuracyLabel for the demo card's
   * stat pills — this section only holds the strings unique to this step.
   */
  introLanding: {
    eyebrow: string;
    subtitle: string;
    noAccountNote: string;
    signInInstead: string;
    nextHint: string;
    /** The same hint for the short first run, whose next step is the level, not the language. */
    nextHintLevel: string;
    demoBadge: string;
    demoMeta: string;
    demoLiveNote: string;
    /** Permission welcomeV2 (src/components/app/intro-landing-v2.tsx): the start page «فحمي هادئ». */
    v2Heading: string;
    v2Subtitle: string;
    v2Start: string;
    v2GoogleNote: string;
    v2GoogleNoteShort: string;
    v2CardLabel: string;
    v2CardHint: string;
    v2CardTyping: string;
    v2CardNext: string;
    v2CardDone: string;
    v2WrongNote: string;
    v2InsideLessons: string;
    v2InsideLessonsBody: string;
    v2InsideSeries: string;
    v2InsideSeriesBody: string;
    v2InsideWords: string;
    v2InsideWordsBody: string;
    v2EmailSignIn: string;
    /** The intro lesson's five sentences in this language, in order; empty strings where the language is English itself. */
    v2OpenerTranslations: string[];
  };
  firstTimePicker: {
    heading: string;
    subtitle: string;
    /** The same subtitle for a visitor who chose German in the first step. */
    subtitleDe: string;
    confirm: string;
  };
  /** Settings' "Two-factor authentication" section (src/components/settings/two-factor-settings.tsx) and the login-time code-verification step (src/app/login/verify-mfa/page.tsx). */
  twoFactor: {
    heading: string;
    subtitle: string;
    enable: string;
    disable: string;
    disableConfirm: string;
    enabledBadge: string;
    scanInstructions: string;
    secretFallback: string;
    codeLabel: string;
    codePlaceholder: string;
    verify: string;
    verifying: string;
    cancel: string;
    enabledSuccess: string;
    disabledSuccess: string;
    invalidCode: string;
    genericError: string;
    loginHeading: string;
    loginSubtitle: string;
    loginSubmit: string;
  };
  /** The floating "Report a problem" button and its modal, mounted for every signed-in learner (src/components/app/report-problem-button.tsx). Submissions land in Admin > Reports. */
  reportProblem: {
    buttonLabel: string;
    modalTitle: string;
    modalSubtitle: string;
    placeholder: string;
    submit: string;
    submitting: string;
    cancel: string;
    successTitle: string;
    successBody: string;
    errorEmpty: string;
    errorGeneric: string;
  };
  /** "Problem with your payment?" (src/components/billing/report-payment-problem.tsx): filed through submitPaymentReport, which alerts the admins at once. */
  paymentReport: {
    trigger: string;
    title: string;
    subtitle: string;
    categoryPaidNotActive: string;
    categoryFailed: string;
    categoryWrongPrice: string;
    /** The three Binance Pay categories (the dialog offers them only for a Binance Pay payment). */
    categoryNoNote: string;
    categoryWrongAmount: string;
    categoryCantSend: string;
    categoryOther: string;
    notePlaceholder: string;
    notePlaceholderOther: string;
    send: string;
    sending: string;
    cancel: string;
    errorChoose: string;
    errorNote: string;
    errorTooMany: string;
    errorSignIn: string;
    errorGeneric: string;
    successTitle: string;
    successBody: string;
    recheckTitle: string;
    recheckBody: string;
    recheckCta: string;
  };
  /** The first-time starting-level placement picker (src/components/app/starting-level-onboarding.tsx) — tier names themselves come from src/lib/levels.ts's tierSupportLabel, not from here. */
  /** Pay with Binance Pay (USDT): the button on /upgrade and the payment page (see src/lib/billing/binance). */
  binancePay: {
    /** The back control above the order page. */
    back: string;
    /** Beside the guide on the order page: the question, and the part of it that opens the steps. */
    guideAsk: string;
    guideOpen: string;
    guideHeading: string;
    /** Seven steps; what is tapped or typed is in [brackets], this order's figures are {id}, {amount} and {code}. */
    guideSteps: string[];
    guideNote: string;
    /** Heading above the "how to pay" choice on the upgrade card. */
    methodHeading: string;
    cardTileTitle: string;
    /** Under "Binance Pay" in that choice. */
    tileCaption: string;
    /** The pay button once Binance Pay is chosen; {amount} is the whole USDT price. */
    payCta: string;
    pausedToday: string;
    limitReached: string;
    pageTitle: string;
    /** One line under the title: where in the Binance app to go. */
    pageIntro: string;
    amountLabel: string;
    /** Under the price: the coin and the network. */
    priceCaption: string;
    recipientHeading: string;
    recipientNameLabel: string;
    recipientIdLabel: string;
    noteLabel: string;
    /** Beside the order code: what the code does. */
    noteBenefit: string;
    copy: string;
    copied: string;
    expiresIn: string;
    expiredNote: string;
    startNewOrder: string;
    waitingHeading: string;
    waitingBody: string;
    onlyUsdt: string;
    notConfigured: string;
    /** The clear "report a problem" block on the order page and on the upgrade card once Binance Pay is chosen. */
    reportHeading: string;
    reportBody: string;
    reportButton: string;
  };

  onboarding: {
    heading: string;
    subtitle: string;
    beginnerBody: string;
    intermediateBody: string;
    advancedBody: string;
    /** The same three lines for a learner of German (the first-run level step when German was chosen). */
    beginnerBodyDe: string;
    intermediateBodyDe: string;
    advancedBodyDe: string;
    /** The first-run start card's headline for a learner of German. */
    introTitleDe: string;
    skip: string;
    back: string;
    /** Onboarding intro card's (src/components/app/onboarding-intro-card.tsx) "enter the lesson" button — the flow's third and last step. */
    startCta: string;
  };
  /**
   * The "get started" flow's third step (src/components/app/country-onboarding.tsx),
   * between StartingLevelOnboarding and OnboardingIntroCard — optional, so
   * its own copy is the only thing distinguishing it from a required step;
   * `onboarding.back` is reused for its back button rather than duplicated
   * here. Country names themselves come from the browser's own
   * Intl.DisplayNames per src/lib/i18n/country-codes.ts's doc comment, never
   * translated by hand in this dictionary. Required, not skippable — see
   * CountryOnboarding's own doc comment — so there is no "skip" string here.
   */
  countryOnboarding: {
    heading: string;
    subtitle: string;
    searchPlaceholder: string;
    noResults: string;
    /** Heading inside the search modal that opens once the collapsed field is tapped — distinct from `heading` above, which stays on the page behind it. */
    modalTitle: string;
    /** Aria-label for the modal's close (X) button. */
    closeLabel: string;
  };
  /**
   * The "get started" flow's fourth step (src/components/app/tutorial-onboarding.tsx),
   * between CountryOnboarding and OnboardingIntroCard — a four-slide, dot-progress
   * walkthrough of how the app's learning loop works, shown once per guest session.
   * Skippable at any slide via `skip`, which resolves the step exactly like finishing
   * slide 4 does. `continueCta` advances slides 1-3; slide 4 shows `startCta` instead,
   * since it hands off to OnboardingIntroCard rather than looping to another slide.
   */
  tutorialOnboarding: {
    title1: string;
    body1: string;
    title2: string;
    body2: string;
    title3: string;
    body3: string;
    title4: string;
    body4: string;
    continueCta: string;
    startCta: string;
    skip: string;
  };
  /** The short first run's one-page tips (src/components/app/first-run-tips.tsx): the four habits of the long run's tutorial, cut to one line each, then the opening lesson. */
  firstRunTips: {
    eyebrow: string;
    tip1Title: string;
    tip1Body: string;
    tip2Title: string;
    tip2Body: string;
    tip3Title: string;
    tip3Body: string;
    tip4Title: string;
    tip4Body: string;
    startCta: string;
  };
  /** The premium "pitch" screen shown instead of the ordinary LessonCompletion when a first-time learner finishes their opening lesson (src/components/learning/onboarding-lesson-complete.tsx) — the get-started flow's real final step, bookending onboarding.heading/onboardingIntroCard's startCta. Four fixed benefit points, not a dynamic list. */
  onboardingComplete: {
    eyebrow: string;
    headline: string;
    /** The same headline for a learner of German. */
    headlineDe: string;
    point1Title: string;
    point1Body: string;
    point2Title: string;
    point2Body: string;
    point3Title: string;
    point3Body: string;
    point4Title: string;
    point4Body: string;
    cta: string;
    /** Guest-only variant of `cta` — the primary button on this screen when there's no account yet to lose progress in. */
    ctaSignup: string;
    ctaSignupHelper: string;
    /** The low-pressure secondary link next to ctaSignup — guests are never blocked from moving on without an account. */
    ctaGuestContinue: string;
  };
  /**
   * The page after the opening lesson in the short first run (src/components/learning/signup-prompt.tsx):
   * save your progress with an account, or later. `result` takes {words} and {accuracy} (0-100).
   */
  signupPrompt: {
    eyebrow: string;
    headline: string;
    /** Label under the big words number (the "25" tile). */
    statWords: string;
    /** Label under the big accuracy number (the "92%" tile). */
    statAccuracy: string;
    point1: string;
    point2: string;
    point3: string;
    emailCta: string;
    haveAccount: string;
    signIn: string;
    later: string;
  };
  /**
   * The dismissible "you're browsing as a guest" reminder on the Home
   * dashboard (src/components/app/guest-progress-banner.tsx) — only ever
   * shown once a guest has real progress worth protecting (see that
   * component's own doc comment), never to a brand-new visitor.
   */
  guestBanner: {
    titleSingular: string;
    titlePlural: string;
    /** Shown when currentStreak is 0 (progress exists as completions/XP, just no active streak) — never shown alongside a real day count. */
    titleFallback: string;
    subtitle: string;
    cta: string;
    dismissAria: string;
  };
  /** The optional, one-time "rate the app" prompt shown over the ordinary LessonCompletion screen — see RatingPrompt. */
  rateApp: {
    headline: string;
    subtitle: string;
    commentPlaceholder: string;
    /** Shown only to a visitor who isn't signed in: an optional address so we can answer them. */
    emailPlaceholder: string;
    skip: string;
    submit: string;
    thanksTitle: string;
    thanksBody: string;
    starLabelSingular: string;
    starLabelPlural: string;
  };
  auth: {
    loginHeading: string;
    loginSubtitle: string;
    confirmationFailed: string;
    googleSignIn: string;
    orDivider: string;
    emailLabel: string;
    passwordLabel: string;
    signingIn: string;
    noAccount: string;
    createOne: string;
    checkInbox: string;
    checkInboxBody: string;
    registerHeading: string;
    registerSubtitle: string;
    displayNameLabel: string;
    optional: string;
    passwordHint: string;
    creatingAccount: string;
    hasAccount: string;
    notConfiguredHeading: string;
    notConfiguredBody: string;
    errors: {
      invalidCredentials: string;
      accountExists: string;
      passwordTooShort: string;
      invalidEmail: string;
      emailRateLimited: string;
      /** Supabase's mailer couldn't send the confirmation email ("Error sending confirmation email") — a server-side mail setup problem, not something the learner did wrong. */
      confirmationEmailFailed: string;
      emailNotConfirmed: string;
      /** A password that is too easy to guess or, with leaked-password protection on in Supabase, found in a known data breach. */
      passwordWeak: string;
      missingFields: string;
      networkError: string;
      genericError: string;
      passwordMismatch: string;
      tooManyAttempts: string;
      captchaFailed: string;
      oauthFailed: string;
    };
    forgotPassword: string;
    forgotPasswordHeading: string;
    forgotPasswordSubtitle: string;
    sendResetLink: string;
    sendingResetLink: string;
    resetLinkSent: string;
    backToSignIn: string;
    resetPasswordHeading: string;
    resetPasswordSubtitle: string;
    resetPasswordButton: string;
    resettingPassword: string;
    resetPasswordSuccess: string;
    resetLinkInvalid: string;
    showPassword: string;
    hidePassword: string;
    termsAgreementPrefix: string;
    termsAgreementAnd: string;
    /** The "open in browser" strip that replaces the Google button inside Facebook's and Instagram's built-in browsers (see src/lib/in-app-strip/strip.ts). `{app}` is the browser's name (appFacebook or appInstagram) and `{menu}` is where the menu button's icon goes. */
    inAppStrip: {
      title: string;
      /** Android: the open button follows. */
      bodyAndroid: string;
      /** iPhone: two steps and a copy button follow. */
      bodyIos: string;
      /** The same strip above the Pay button on the upgrade page (a learner about to pay by card inside one of those browsers): its title, and its body for Android and for iPhone. The buttons, steps and hints are the ones above. */
      payTitle: string;
      payBodyAndroid: string;
      payBodyIos: string;
      openButton: string;
      copyButton: string;
      copiedButton: string;
      stepMenu: string;
      stepChoose: string;
      /** Android, when the open button was tapped and the page is still on screen a moment later. */
      retryHint: string;
      appFacebook: string;
      appInstagram: string;
    };
  };
  /**
   * The free path: the lessons a learner on the free plan can do in each level (see
   * src/lib/progress/free-path.ts). The counter on the Daily Lessons list, the note on the
   * finish screen, the screen shown once the path is done, and the short look at a Premium
   * lesson, story, passage or word list. Everything here says only what is true: no
   * countdown, no scarcity, nothing about offers.
   */
  premium: {
    /** Generic `{title} — premium content, tap for details` aria-label, reused across lesson/story/word-group cards — see wordLists.lockedAriaLabel's doc comment for why the word-group-specific wording it used to carry was replaced by this. */
    lockedContentAriaLabel: string;
    /** Short chip centered on a locked lesson/story cover (PremiumLockOverlay) — says the card needs a subscription, in a few words. */
    lockedChip: string;
    premiumHeading: string;
    upgradeHeading: string;
    premiumSubtitle: string;
    upgradeSubtitle: string;
    fullAccessHeading: string;
    thanksWithDate: string;
    thanks: string;
    backToLearning: string;
    /** The line under the price: what it buys — `{days}` is the number of days of the plan. */
    accessForDays: string;
    everythingInFree: string;
    benefits: string[];
    /** One more benefit, shown only while the Passages section is open to everyone (see premiumBenefits): whoever subscribes gets the whole section. Named after the section (passages.title). */
    benefitPassages: string;
    signInToUpgrade: string;
    /** The same button in the narrow bar at the bottom of a phone, beside the price. */
    signInToUpgradeShort: string;
    redirecting: string;
    /** Short chip beside the price: it is a single purchase, not a subscription. */
    oneTimeBadge: string;
    /** Under the price — `{amount}` is the USD price per day, e.g. "$0.07". */
    perDayCaption: string;
    /** Heading and three short steps (`{days}` is the plan's days in the last one) above the checkout button. */
    checkoutStepsHeading: string;
    checkoutSteps: string[];
    /** The three reassurance chips under the checkout button. */
    trustSecure: string;
    trustNoRenewal: string;
    trustInstant: string;
    /** Neutral heads-up above the checkout button: the provider's own page may show the amount in another currency. It deliberately names no currency and no amount. */
    paymentPartnerNote: string;
    /** Under the checkout button: card or wallet details are handled by the payment partner, never by us. */
    paymentDetailsCaption: string;
    /** The line by the pay button saying every purchase is final and linking the Terms: the text before the link, the link text, and the text after it, so each language can put the link where its grammar wants it. */
    termsNoticePrefix: string;
    termsNoticeLink: string;
    termsNoticeSuffix: string;
    /** The three real figures shown above the plan card, and their heading ("What Premium opens"). The count is formatted separately; these are only the labels. */
    contentStatsHeading: string;
    contentStatLessons: string;
    contentStatWords: string;
    contentStatWordLists: string;
    /** One honest comparison line inside the card; {amount} is the cheapest monthly price, e.g. "$1.17". */
    compareLine: string;
    /** The short, positive note above the pay button while Wayl's page shows dollars (the long paymentPartnerNote is used when it shows dinars). */
    paymentPartnerNoteShort: string;
    /** The label before the names of the accepted ways to pay. */
    acceptedMethodsLabel: string;
    /** The real-ratings line; {rating} is e.g. "4.8" and {count} the rounded-down number of ratings. */
    socialProofRating: string;
    /** The short pay-button label in the phone's sticky pay bar, where the price is already shown beside it. */
    payShort: string;
    /** Heading of the "add more days" block for a current Premium learner. */
    extendHeading: string;
    /** `{days}` is the number of days of the chosen plan. */
    extendStackNote: string;
    /** The three plan names (1 / 3 / 6 months), shown on the plan cards. */
    plan1m: string;
    plan3m: string;
    plan6m: string;
    choosePlanHeading: string;
    /** `{amount}` is the plan's USD price per 30 days, e.g. "$1.33". */
    perMonthCaption: string;
    /** `{percent}` is a whole number, e.g. 33. */
    saveBadge: string;
    /** Ribbon on the pre-selected plan; "Best value" marks the longest one. */
    recommendedBadge: string;
    bestValueBadge: string;
    /** The checkout button for the selected plan — `{price}` e.g. "$4", `{days}` e.g. 90. */
    payCta: string;
    /** In-app banner shown in the last week of a dated Premium period. `{days}` is 3-7; two days, tomorrow and today have their own wording so every language gets the grammar right. */
    expiryBannerTitleDays: string;
    expiryBannerTitleTwoDays: string;
    expiryBannerTitleTomorrow: string;
    expiryBannerTitleToday: string;
    expiryBannerBody: string;
    /** Shown instead of the body while the learner has a live streak of three or more days — `{streak}` is its length. */
    expiryBannerStreakBody: string;
    expiryBannerCta: string;
    expiryBannerDismiss: string;
    /** Note on Home for a learner who started paying and left with the payment link still open; the button goes straight back to that link. */
    finishPaymentTitle: string;
    finishPaymentBody: string;
    finishPaymentCta: string;
    /** What a signed-out visitor sees on /upgrade while the sitewide free-access promotion is on: no plan and no price, just that everything is open and how to keep progress. */
    freeNowHeading: string;
    freeNowSubtitle: string;
    freeNowBadge: string;
    freeNowBody: string;
    /** "7 days" in each language's grammar — `{days}` is the number; see formatDayCount. Arabic uses all four forms, the others only "one" and "few". */
    dayCountOne: string;
    dayCountTwo: string;
    dayCountFew: string;
    dayCountMany: string;
    /** Notice above the plan cards while the offer runs — `{days}` is a formatted day count ("7 days"). It names no end date: the owner ends the offer from the admin page. */
    launchOfferBanner: string;
    /** The same notice when the plans get different numbers of days (each plan's chip then carries its own). */
    launchOfferBannerPerPlan: string;
    /** Chip on each plan card — `{days}` is a formatted day count. */
    launchOfferChip: string;
    /** Real aggregate figures under the pay button — `{count}` is a rounded-down, formatted number (see src/lib/stats/social-proof.ts). Only shown when the figure is large enough to quote. */
    socialProofLearners: string;
    socialProofLessons: string;
    /** Settings' plan row: "Premium until {date}". */
    premiumUntil: string;
    premiumLessonBadge: string;
    backToLessons: string;
    /** The locked-lesson and locked-word-list card (see PremiumGate): a heading and one line above three benefits, then the button. The price line under it is fromPerMonthCaption. */
    gateHeading: string;
    gateSubheading: string;
    /** `{count}` is a rounded-down, formatted number such as "190+" (see src/lib/stats/gate-figures.ts); the Plain form is used while the library is too small to quote. */
    gateBenefitLibrary: string;
    gateBenefitLibraryPlain: string;
    gateBenefitMethod: string;
    gateBenefitProgress: string;
    gateCta: string;
    /** The reassurance under the price: one payment, no auto-renewal, nothing to cancel. Says nothing about refunds or time limits. */
    gateTrust: string;
    /** The strip above the price on the lock card (see PremiumGate): the number of sentences the learner has written is set large beside this caption. */
    gateProgressSentences: string;
    /** `{days}` is the number of days the learner has practised (two or more). */
    gateProgressDays: string;
    /** Said only to a learner who never paid: their review does not need Premium. */
    gateReviewFree: string;
    /** The lean lock card (see PremiumGate with `lean`): the one line under the heading, for every kind of lock. It names what one payment opens and nothing else. */
    gateLeanSubheading: string;
    /** The reassurance beside the price on the lean card. Says nothing about refunds or time limits. */
    gateTrustShort: string;
    /** The mark for the gift days of the running offer when the plans get different numbers: "up to" the largest. `{days}` is a formatted day count. */
    gateGiftUpTo: string;
    /** The sealed-section card on the lean lock card (only while that section really opens for subscribers). It never says what the section is: only that it is new, a gift and for subscribers. */
    gateGiftTag: string;
    gateGiftTitle: string;
    gateGiftBody: string;
    /** The button's label when the sealed-section card is shown. */
    gateLeanCtaGift: string;
    /** Small caption under the upgrade CTA on locked content — `{amount}` is the cheapest per-month USD price for the visitor's tier, e.g. "$1.17". It names no currency but USD and no provider. */
    fromPerMonthCaption: string;
    contentUnavailableBody: string;
    /** Home hero's dead-end state once a free learner has completed every free lesson (see HomeHero) — distinct from lockedBody, which is per-lesson. */
    homeFreeCompleteHeading: string;
    homeFreeCompleteBody: string;
    /** The calm button on the locked-lesson page and the finished-the-starter-lessons card; the plans page it opens states the price. */
    seePlansCta: string;
    /** The Home page's starter-lessons line (see StarterPathProgress): a free learner's progress through the lessons open to everyone. */
    starterProgressLabel: string;
    starterProgressDone: string;
    /** `{done}` and `{total}` — read out by screen readers for the progress bar. */
    starterProgressAria: string;
    /** After paying, the button back to the lesson the learner was stopped at. */
    continueLesson: string;
    /** Home hero's state once a premium/admin learner has completed every lesson across every level. */
    homeAllDoneHeading: string;
    homeAllDoneBody: string;
    faqHeading: string;
    faqCurrencyQ: string;
    faqCurrencyA: string;
    faqDeclinedQ: string;
    faqDeclinedA: string;
    faqProgressQ: string;
    faqProgressA: string;
    /** Errors shown by the checkout action (src/lib/billing/checkout-actions.ts). */
    checkoutNotConnected: string;
    checkoutSignIn: string;
    checkoutTryAgain: string;
    checkoutTooManyAttempts: string;
    /** The /billing/return page, shown when the payment provider sends the learner back. `{date}` is the premium end date. */
    paymentConfirmedHeading: string;
    paymentConfirmedBody: string;
    paymentPendingHeading: string;
    paymentPendingBody: string;
    paymentNotCompletedHeading: string;
    paymentNotCompletedBody: string;
    paymentReviewHeading: string;
    paymentReviewBody: string;
    paymentNotFound: string;
    /** The card under the payment confirmation (ThirtyDayPlan): `{days}` is the number of days of the plan. */
    planHeading: string;
    /** What one session of Today is. */
    planDaily: string;
    /** How long one session takes, from Today's own estimates: `{n}` minutes. */
    planMinutes: string;
    /** What `{days}` sessions make available: `{passages}`, `{stories}` and `{words}` are plain counts. */
    planTotals: string;
    /** The sentences the learner writes over the period: `{n}`, the typical story's sentences once a day. */
    planSentences: string;
    /** The line that says these are quantities on offer, never a promise of a level. */
    planNote: string;
    /** The button to Today's first session; shown to a first-time payer instead of the generic start button. */
    planStart: string;
  };
  lesson: {
    completeHeading: string;
    accuracyExcellent: string;
    accuracyGood: string;
    /** Bare unit label next to the accuracy percentage in the in-session stats readout (e.g. "87% accuracy") — distinct from accuracyExcellent/accuracyGood, which are full completion-screen sentences. */
    accuracyLabel: string;
    wpmLabel: string;
    streakLabel: string;
    xpEarnedLabel: string;
    dailyGoalLabel: string;
    /** Heading for the lesson-completion screen's own daily-progress card — deliberately distinct text from dailyGoalLabel (shared with BookCompletion, left unchanged there), framing today's count as progress made rather than a quota still owed. */
    dailyProgressLabel: string;
    sentencesUnit: string;
    wordReadyToReview: string;
    wordsReadyToReview: string;
    /** Home's review button when one short visit holds fewer words than wait (the Home polish permission): "Review {n} words now". */
    reviewVisitNow: string;
    /** The number waiting, beside it: "of {total} ready". */
    reviewVisitOf: string;
    vocabularyHeading: string;
    /** Small tag on each word card in the lesson-completion screen's promoted vocabulary section (see lesson-completion.tsx) — marks a word as newly learned this lesson. */
    newWordTag: string;
    /** Stories-mode completion screen only — button on each word in the lesson-words panel (StoryWordsPanel) that hides the word and asks the learner to retype it from memory before it reveals again. */
    practiceWord: string;
    /** Placeholder for the retype-to-reveal input that appears after practiceWord is pressed. */
    typeToRevealPlaceholder: string;
    nextLesson: string;
    /** The finish screen's "next lesson" button when that lesson is Premium and this learner can't open it. */
    nextLessonPremium: string;
    fixMistakes: string;
    /** Completion screen only — restarts the same lesson from its first sentence (see LessonSession's handleRetryLesson). Always a secondary action, never fixMistakes/nextLesson's replacement. */
    retryLesson: string;
    youAreOn: string;
    readyToStart: string;
    completeCount: string;
    noLessonsYet: string;
    noLessonsYetBody: string;
    level: string;
    story: string;
    /** Stories mode only — rough reading time left in the header, e.g. "~2 min left". A coarse estimate from remaining word count, never exact. */
    storyTimeRemaining: string;
    /** Stories mode only — the quick "pick the meaning" question asked right after a sentence that holds one of the story's target words (see StoryWordQuiz). */
    wordQuiz: {
      title: string;
      prompt: string;
      /** The same question asked inside the sentence itself, whose word is underlined (permission lessonLook). */
      promptInSentence: string;
      correct: string;
      wrong: string;
      /** Keyboard-hint labels under the options: pressing 1-4 chooses, Shift replays the word. */
      hintChoose: string;
      hintListen: string;
      /** Screen-reader label for the progress bars, e.g. "Question 1 of 3". */
      progressAria: string;
    };
    /** Stories mode only — the finish page that follows the story's words step (see LessonCompletion and StoryWordsPanel). */
    storyEnd: {
      completeHeading: string;
      /** Label above the story's word cards. */
      wordsHeading: string;
      /** Legend for the tick on a word card: typed right the first time it was asked. */
      wordFirstTry: string;
      /** Legend for the arrows on a word card: it took more than one try. */
      wordNeedsReview: string;
      /** The quiet link that opens the words step again. */
      practiceWordsAgain: string;
      /** Caption above the main button; {title} is the next story's title. */
      nextCaption: string;
      nextStory: string;
      /** The next story is Premium and this learner can't open it. */
      nextStoryPremium: string;
      retryStory: string;
      /** The question of the quiet row of stars at the foot of the page. */
      ratingQuestion: string;
      /** The way back from the words step when it was opened again from the finish page. */
      wordsBack: string;
      /** What RatingModal says when a story's row of stars opened it, in place of the app-wide wording. */
      rating: {
        headline: string;
        subtitle: string;
        commentPlaceholder: string;
        thanksTitle: string;
        thanksBody: string;
      };
    };
    lessonNumber: string;
    sentenceCount: string;
    /** Conversation-mode lesson cards, e.g. "30 lines" — dialogue turns, not sentenceCount's generic "sentences". */
    lineCount: string;
    /** Screen-reader-only session progress announcement, e.g. "Sentence 3 of 9". */
    sentenceProgress: string;
    /** The opening lesson's skip button (permission openerSkip, top right of the logo row): leaves for Home without finishing the lesson. */
    skipOpener: string;
    /** The opening lesson's keyboard-language hint (permission openerHelp), shown after two wrong Arabic letters in a row: its title, then how to switch on a phone ({icon} is where the globe icon is drawn) and on a laptop. */
    keyboardHintTitle: string;
    keyboardHintPhone: string;
    keyboardHintDesktop: string;
    /** The opening lesson's audio-failed note and its try-again button (permission openerHelp). */
    audioFailedNote: string;
    audioRetry: string;
    /** Screen-reader-only alt text for a lesson's illustration, e.g. `Illustration for the "The Wrong Order" lesson`. */
    illustrationAlt: string;
    /** Normal-mode lesson screen — label/title for the toggle button that shows the topic illustration (the default view). */
    illustrationViewImage: string;
    /** Normal-mode lesson screen — label/title for the toggle button that swaps the illustration for a running list of already-typed sentences. */
    illustrationViewList: string;
    /** Stories mode only — aria-label/title for the small button inside the previous-sentences box that collapses it to a thin rail. */
    storyPanelHide: string;
    /** Stories mode only — aria-label/title for the same button once the box is collapsed, to expand it back. */
    storyPanelShow: string;
    /** aria-label/title for the small button next to the sentence counter that steps back one sentence. Hidden entirely on the first sentence. */
    previousSentenceButton: string;
    /** aria-label/title for the small button next to the sentence counter that steps forward again — only shown once the learner has stepped back from a sentence they'd already typed, and only as far as that (see maxSentenceIndexReached in LessonSession). */
    nextSentenceButton: string;
    tapToStartHeading: string;
    tapToStartBody: string;
    /** Shown on the completion screen while recordCompletionAction is still in flight for a signed-in learner. */
    savingProgress: string;
    /** Shown in place of savingProgress if that save fails — paired with retry. */
    saveFailed: string;
    retry: string;
    /** Reward-strip milestone text (see RewardEvent in src/lib/progress/types.ts) — {level} is the already-localized learner level name (see learnerLevelSupportLabel), never the raw English LearnerLevel.name. */
    rewardLevelUp: string;
    /** Same "N day streak" text as progress.streakDaySingular/streakDayPlural — duplicated here rather than shared because a lesson-completion reward and the dashboard's streak readout are allowed to diverge in wording later without one accidentally changing the other. */
    rewardStreakSingular: string;
    rewardStreakPlural: string;
    rewardLessonCompleteSingular: string;
    rewardLessonCompletePlural: string;
    rewardDailyGoalReached: string;
    /** Quiet, non-celebratory note shown once when a single missed day didn't break the streak (see isGraceDay in src/lib/progress/streak.ts) — deliberately plain text, never styled like the rewardStreak* strings above. */
    streakGraceNote: string;
  };
  mistakes: {
    itemsLeft: string;
    /** The back button on the Fix Your Mistakes screen — returns to the lesson's finish screen. */
    back: string;
    loading: string;
    nothingToFix: string;
    allCaughtUp: string;
    loadError: string;
    correctedCount: string;
    noOutstanding: string;
    learningHome: string;
    /** Short label under the completion screen's "+N" hero number — e.g. "words fixed". */
    fixedLabel: string;
    /** Eyebrow label shown instead of lesson.fixMistakes while the current item is a due spaced review, not a fresh mistake — deliberately softer ("let's see if you still remember this", not "you got this wrong"). */
    reviewLabel: string;
    /** Heading for the completion screen's inline "this lesson's mistakes" recap (see SessionMistake) — deliberately calm/educational, never "errors" or "warnings". */
    sessionHeading: string;
    /** Subtitle under sessionHeading, e.g. "You had trouble with 2 word(s) in this lesson." */
    sessionCount: string;
  };
  settings: {
    signInHeading: string;
    signInSubtitle: string;
    heading: string;
    /** Label for the top-right link back to the dashboard, shown only on the settings page's focused desktop screen (no header/sidebar there — see DashboardChrome). */
    backToHome: string;
    /** Tab labels for the settings page's section rail. */
    tabProfile: string;
    tabSecurity: string;
    tabPreferences: string;
    tabDangerZone: string;
    emailPrefsHeading: string;
    emailPrefsSubtitle: string;
    learningReminders: string;
    learningRemindersBody: string;
    progressEmails: string;
    progressEmailsBody: string;
    offerEmails: string;
    offerEmailsBody: string;
    savePreferences: string;
    savingPreferences: string;
    essentialEmailNotice: string;
    /** Push notifications toggle (Web Push, src/lib/push). */
    pushNotificationsHeading: string;
    pushNotificationsSubtitle: string;
    pushNotificationsToggleLabel: string;
    pushNotificationsToggleBody: string;
    pushNotificationsBlocked: string;
    pushNotificationsUnsupported: string;
    pushNotificationsError: string;
    pushNotificationsUnavailable: string;
    pushNotificationsTestButton: string;
    pushNotificationsTestSending: string;
    pushNotificationsTestSent: string;
    /** Profile section: display name. */
    profileHeading: string;
    profileSubtitle: string;
    displayNameLabel: string;
    saveDisplayName: string;
    savingDisplayName: string;
    displayNameSaved: string;
    displayNameInvalid: string;
    /** Password section — shares auth.errors.passwordTooShort/passwordMismatch rather than duplicating them. */
    passwordHeading: string;
    passwordSubtitle: string;
    newPasswordLabel: string;
    confirmPasswordLabel: string;
    updatePassword: string;
    updatingPassword: string;
    passwordUpdated: string;
    /** Daily goal section. */
    dailyGoalHeading: string;
    dailyGoalSubtitle: string;
    dailyGoalInputLabel: string;
    saveDailyGoal: string;
    savingDailyGoal: string;
    dailyGoalSaved: string;
    dailyGoalError: string;
    dailyGoalInvalid: string;
    /** Starting-level section — reuses src/lib/levels.ts's tierSupportLabel for the Beginner/Intermediate/Advanced option labels rather than duplicating them here. */
    startingLevelHeading: string;
    startingLevelSubtitle: string;
    startingLevelNotChosen: string;
    startingLevelSaved: string;
    startingLevelError: string;
    /** "Rate the app" section — Settings' always-available counterpart to RatingPrompt's one-time automatic pop-up; opens the same RatingModal on demand. */
    rateAppHeading: string;
    rateAppSubtitle: string;
    rateAppButton: string;
    /** Avatar section (moved/exposed here — see AccountMenu, which keeps its own copy too). */
    avatarHeading: string;
    avatarSubtitle: string;
    /** Account-management section. */
    accountHeading: string;
    accountSubtitle: string;
    planLabel: string;
    memberSinceLabel: string;
    /** Account tab's stat tiles — reuse getLearnerLevel/learnerLevelSupportLabel and the shared lesson.streakLabel/stats.sessionsLabel rather than duplicating that logic. */
    xpLabel: string;
    wordsLearnedLabel: string;
    /** Danger zone: data export + account deletion. */
    dangerZoneHeading: string;
    dangerZoneSubtitle: string;
    exportDataHeading: string;
    exportDataBody: string;
    exportDataButton: string;
    exportingData: string;
    exportDataError: string;
    deleteAccountHeading: string;
    deleteAccountBody: string;
    deleteAccountButton: string;
    deleteAccountConfirmHeading: string;
    deleteAccountConfirmBody: string;
    deleteAccountConfirmPlaceholder: string;
    deleteAccountConfirmButton: string;
    deletingAccount: string;
    deleteAccountError: string;
    deleteAccountMismatch: string;
  };
  errors: {
    globalHeading: string;
    globalBody: string;
    notFoundHeading: string;
    notFoundBody: string;
    backHome: string;
    lessonNotFoundHeading: string;
    lessonNotFoundBody: string;
    backToDashboard: string;
  };
  progress: {
    streakDaySingular: string;
    streakDayPlural: string;
    /** Bare unit label ("day"/"days"), no {n} — for a big streak number rendered separately from its label, so a template placeholder would leak as literal text. Not currently rendered anywhere on Home (see HomeHeaderBar) after the borderless-header redesign dropped the streak display; kept for whenever a streak number returns to the UI. */
    streakUnitSingular: string;
    streakUnitPlural: string;
    streakStart: string;
    lessonsCompleteOverall: string;
    continueMode: string;
    startMode: string;
    freeCount: string;
    /** `Welcome back, {name}` — the Home dashboard's small personal greeting (see HomeHeaderBar), shown only when the signed-in learner has a real display name; a nameless learner/guest instead gets the existing `auth.loginHeading` ("Welcome back") with no name inserted. */
    welcomeBackLabel: string;
    /** Small section eyebrow above HomeHero's card grid — Home dashboard organization pass. */
    upNextLabel: string;
  };
  /** The Home page's Sessions/Lines/Words stat row (src/components/app/home-hero.tsx). */
  stats: {
    sessionsLabel: string;
    linesLabel: string;
    wordsLabel: string;
  };
  wordLists: {
    /** Heading/subtitle for the Word Lists dashboard's "Review All Words" hero card — see src/lib/weak-words and NeedsReviewWords. Links to /learn/word-lists/review, which quizzes only these specific weak words. */
    needsReviewHeading: string;
    needsReviewSubtitle: string;
    /** The small button on Home's review card (HomeReviewCard) — the Word Lists page's own card has no button. */
    needsReviewAction: string;
    wordCount: string;
    premiumGroup: string;
    navLabel: string;
    previewModeNotice: string;
    complete: string;
    progressLabel: string;
    wordsUnit: string;
    backToWordLists: string;
    /** The way back from a passage's word lesson: the Passages list, not the Word Lists one. */
    backToPassages: string;
    practiceAgain: string;
    wordListBadge: string;
    completedBefore: string;
    /** Hint shown under the fill-in-the-blank word once the learner has typed something wrong-length-or-content and needs to submit it for grading — see VocabularySentence's Enter-to-check flow. */
    pressEnterToCheck: string;
    checkAnswer: string;
    /** First-time cue under a fill-in-the-blank on a phone: the keyboard only opens once the learner taps the blank (see VocabularySentence). Kept to a couple of words. */
    tapToType: string;
    unavailableBody: string;
    lockedBadge: string;
    /** The locked word-list card (see PremiumGate). `{lists}` and `{words}` are rounded-down, formatted numbers such as "24" and "400+"; the Plain form is used while either is too small to quote. */
    gateHeading: string;
    gateSubheading: string;
    gateBenefitLists: string;
    gateBenefitListsPlain: string;
    gateBenefitContext: string;
    gateBenefitReview: string;
    /** Label for the "Learn" action (flashcard/study view) — one of the two choices offered when a word-group card expands, alongside practiceAction. */
    learnAction: string;
    /** Label for the "Practice" action (the existing fill-in-the-blank exercise) — the card expansion's other choice. */
    practiceAction: string;
    /** A partly finished word group's second action, next to Continue: practice the whole list again from its first word. */
    restartAction: string;
    /** Button at the bottom of the Learn flashcard view that hands off to the practice exercise for the same group. */
    startTest: string;
    /** Label for the Learn view's labeled replay button (PronunciationButton's `label` prop) — deliberately kept as the English word across locales to match the app's existing convention of English micro-copy for playback controls (see pronunciation.replayHint's "Shift" keycap). */
    replayAction: string;
    /** Aria-label for the Learn view's sidebar-toggle button (shows/hides the full word list panel). */
    wordListPanelAria: string;
    /** Aria-label for the Learn view's "previous word" arrow control. */
    prevWordAria: string;
    /** Aria-label for the Learn view's "next word" arrow control. */
    nextWordAria: string;
    /** The block summary's heading (VocabularyBlockSummary), shown after every block of five words. Deliberately has no count: the last block of a group can be shorter and the range line below it already says how many. */
    blockDoneTitle: string;
    /** Hint under the block summary heading: the rows open on tap. */
    blockDoneHint: string;
    /** Which words of the group the summary covers — {from}, {to} and {total} are 1-based positions and the group's word count. */
    blockRange: string;
    /** Accessible label of the block progress segments under the summary heading — {current} of {total} blocks. */
    blockProgressAria: string;
    /** Opens every row of the block summary. */
    expandAll: string;
    /** Closes every row of the block summary. */
    collapseAll: string;
    /** The block summary's button that opens the next five words. */
    nextBlock: string;
    /** Under the Next button: which words it opens — {from} and {to} are 1-based positions in the group. */
    nextBlockHint: string;
    /** The block summary's button on a group's last block: it leads to the group-complete screen instead of more words. */
    finishBlock: string;
    /** Under the Finish button. */
    finishBlockHint: string;
    /** Block summary: the button on each word that opens a free practice of just that word. */
    practiceWord: string;
    /** Its accessible name — {word} is the word. */
    practiceWordAria: string;
    /** On that free practice: back to the block summary. */
    drillBack: string;
    /** On that free practice: it records nothing. */
    drillNote: string;
    /** Smart word practice (admin-controlled; see FEATURE_IDS in src/lib/features/config.ts): the help bar, the "also correct" note, the group card's Continue and mastery figures, and the review hero. */
    smart: {
      /** The help bar's accessible name (for screen readers; not shown on screen). */
      helpPrompt: string;
      /** The hint button: the next right letter, mending anything wrong before it. */
      hint: string;
      /** Tooltip of the hint button — says what it does and what it costs. */
      hintTitle: string;
      /** The give-up button: counts as a miss and shows the right spelling. */
      dontKnow: string;
      /** Tooltip of the give-up button. */
      dontKnowTitle: string;
      /** Accessible label of the three stars — {n} is how many are lit. */
      starsLabel: string;
      /** The price tag on the hint button while a star can still be taken. */
      costLabel: string;
      /** The price tag at one star: nothing left to take, the help is only recorded. */
      costRecorded: string;
      /** Said in place of the stars once the hint has taken the last one. */
      noStars: string;
      /** Tooltip of the closed hint button: what to do instead. */
      noStarsTitle: string;
      /** Under the sentence after an accepted alternate (British spelling, synonym) — {word} is the stored word. */
      alsoCorrect: string;
      /** The button that skips the missed-word screen (Enter does the same). */
      continueEnter: string;
      /** Block summary line: how many of the block's words were right on the first try — {n} of {total}. */
      firstTry: string;
      /** Accessible label of a word's stars in the block summary. */
      starsAria: string;
      /** The group card's primary action: pick up where you left off. */
      continueAction: string;
      /** Practice every word of the group, not just the ones that are new or due. */
      practiceAllAction: string;
      /** The group card's mastery figure — {n} is 0-100. */
      masteryPercent: string;
      /** Words in the group due for review today — {n}. */
      dueBadge: string;
      /** Words in the group not met yet — {n}. */
      newBadge: string;
      /** Subtitle of the review hero when words are due. */
      reviewDueSubtitle: string;
      /** Shown instead of a practice session when no word in the group is new or due. */
      caughtUpHeading: string;
      /** Under the caught-up heading — {date} is the next day a word of this group falls due (already formatted). */
      caughtUpBody: string;
      /** Caught-up body when no due date is known. */
      caughtUpBodyNoDate: string;
      /** On the review finish screen when the visit was capped — {n} words are still waiting. */
      moreWaiting: string;
      /** The button on that screen that starts another review round. */
      reviewMore: string;
    };
    /** The redesigned Word Lists screens (admin-controlled; see the wordsRedesign feature in src/lib/features/config.ts): the mastery dashboard, the word wall, in-the-blank practice and five-card Learn batches. */
    redesign: {
      /** Dashboard heading: the learner's whole vocabulary at a glance. */
      overviewTitle: string;
      /** Band label: words at strength 4 or more (the 16-day review passed). */
      bandMastered: string;
      /** Band label: words met but not strong yet. */
      bandLearning: string;
      /** Band label: words never met. */
      bandNew: string;
      /** Dashboard figure label: words due for review today. */
      overviewDue: string;
      /** Accessible label of a mastery ring — {mastered} of {total} words. */
      ringAria: string;
      /** Accessible label of a ring when there is no schedule — {done} of {total}. */
      ringAriaNoSchedule: string;
      /** The dashboard's review button — {n} words. */
      reviewNow: string;
      /** Under the review button. */
      reviewNowHint: string;
      /** Placeholder of the topic search box. */
      searchPlaceholder: string;
      /** Accessible name of the topic search box. */
      searchAria: string;
      /** Accessible name of the button that clears the search box. */
      searchClear: string;
      /** Shown when the search matches no topic. */
      noResultsHeading: string;
      /** Under that heading. */
      noResultsBody: string;
      /** A topic card's line — {done} of {total} words met. */
      topicMet: string;
      /** A topic card's due count — {n}. */
      topicDue: string;
      /** A locked topic card's line. */
      lockedTopic: string;
      /** Heading of a mastery rank. */
      rankTitle: string;
      /** No rank earned yet. */
      rankNone: string;
      /** Rank name. */
      rankBronze: string;
      /** Rank name. */
      rankSilver: string;
      /** Rank name. */
      rankGold: string;
      /** How far the next rank is — {n} more mastered words, {rank} is the rank's name. */
      rankNext: string;
      /** Shown at the top rank. */
      rankTop: string;
      /** The group page's heading for the word wall. */
      wallHeading: string;
      /** Under the word wall heading. */
      wallSubtitle: string;
      /** Back link from the word wall. */
      backToTopics: string;
      /** The word wall's filter that shows every word. */
      filterAll: string;
      /** Accessible name of the word wall's filter. */
      filterAria: string;
      /** Shown when the filter matches no word. */
      wallEmpty: string;
      /** A word's strength — {n} of 5. */
      strengthAria: string;
      /** Tag on a word that is due for review. */
      dueTag: string;
      /** Tag on a word never met. */
      notMetYet: string;
      /** The wall's button: practice only the weak words. */
      practiceWeak: string;
      /** Under that button — {n} weak words. */
      practiceWeakCount: string;
      /** Under that button when no word is weak. */
      practiceWeakNone: string;
      /** Practice header — which batch of five this is. */
      batchProgress: string;
      /** Accessible label of the batch progress bar. */
      batchProgressAria: string;
      /** Word type badge. */
      posNoun: string;
      /** Word type badge. */
      posVerb: string;
      /** Word type badge. */
      posAdjective: string;
      /** Word type badge. */
      posAdverb: string;
      /** Finish screen heading of a practice visit. */
      completeHeading: string;
      /** Finish screen: the button to the topic's word wall, where the new strengths and the rank are. */
      viewWall: string;
      /** Learn header — which batch of five. */
      learnBatchTitle: string;
      /** Learn: the card position inside its batch — {current} of {total}. */
      learnCounter: string;
      /** Learn: under the card. */
      learnSwipeHint: string;
      /** Learn: the button for a word the learner already knows. */
      learnKnown: string;
      /** Learn: the button for a word the learner is still learning. */
      learnStill: string;
      /** Learn: heading after the last card of a batch. */
      learnBatchDone: string;
      /** Learn: summary after a batch — {known} known, {total} words, {learning} to come back. */
      learnBatchSummary: string;
      /** Learn: summary note — {n} cards were not answered. */
      learnUnanswered: string;
      /** Learn: the button that opens the next batch. */
      learnNextBatch: string;
      /** Learn: the button that goes through the batch again. */
      learnRepeatBatch: string;
      /** Learn: the last batch's button that hands over to practice. */
      learnStartPractice: string;
      /** Learn: shown once, under the buttons, to a learner whose answers are stored. */
      learnSavedNote: string;
    };
  };
  /**
   * Vocabulary Recall (src/lib/vocabulary-recall) — a curiosity-framed, opt-in
   * spaced-repetition queue for words met in Normal lessons and Stories,
   * deliberately separate in tone from `mistakes` (never "wrong"/"fix"
   * language): a word here was never mistyped, it's just due for another
   * look in the sentence it first appeared in.
   */
  vocabularyRecall: {
    /** Heading for the card inside each mode's own lesson-list page (see VocabularySectionRecallCard) — shown only once at least MIN_DUE_WORDS_TO_SHOW words are due. */
    cardHeading: string;
    cardSubtitle: string;
    /** Small context line under the review sentence — e.g. `From "The Wrong Apartment" — 6 days ago`. {title} and {n} are replaced. */
    sourceLabel: string;
    /** Completion screen heading once every due word this visit is reviewed. */
    completeHeading: string;
    /** e.g. "You reviewed {n} word(s)." — {n} replaced with the count. */
    completeSubtitle: string;
  };
  library: {
    storiesHeading: string;
    /** The line under «Stories» on a phone when it shares a tab with the lessons (phoneStoriesTab). */
    storiesFocus: string;
    storiesSubtitle: string;
    /** Daily Lessons (mode "normal") page heading, shown instead of nav.normalLessons on that one page — nav.normalLessons is shared with the marketing footer link and the /upgrade plan-comparison table (see mode-title-key.ts), so it can't carry this page-only clarifying suffix. */
    normalHeading: string;
    storiesEmptyHeading: string;
    levelTabsAriaLabel: string;
    previousPage: string;
    nextPage: string;
    wordListsHeading: string;
    wordListsDescription: string;
    wordListsEmptyHeading: string;
    checkBackSoon: string;
    moreGroupsSoon: string;
  };
  /** Labels for the sidebar's Stories sub-nav (see learn-sidebar.tsx) — the sidebar merges the Stories and Ordinary Lessons nav items into one "Stories" item, which grows these two sub-links once active, switching between /learn/stories and /learn/normal without their content, routes, or lesson data changing at all. */
  storiesHub: {
    simplifiedTab: string;
    longerTab: string;
  };
  /** The Library homepage (books/summaries) — see `nav.library` for the nav item and `library` above for the unrelated Stories/Word Lists heading namespace. Foundation-phase UI chrome only; book/category content itself is translated later via content_translations, not here. */
  bookLibrary: {
    heading: string;
    subtitle: string;
    /** Small supporting-text disclaimer shown wherever the Library could be mistaken for official/licensed books — the home page and each Book Overview page: these are original summaries, not full book texts or authorized editions. */
    libraryDisclaimer: string;
    searchPlaceholder: string;
    searchAriaLabel: string;
    allCategories: string;
    categoryNavAriaLabel: string;
    noSearchResultsHeading: string;
    noSearchResultsBody: string;
    featuredHeading: string;
    recommendedHeading: string;
    emptyHeading: string;
    emptyBody: string;
    categoryEmptyHeading: string;
    categoryEmptyBody: string;
    byAuthor: string;
    continueReading: string;
    monthlyChallengeHeading: string;
    monthlyChallengeCompleteHeading: string;
    /** Heading for the Library homepage's "books you've finished" shelf — only rendered when the signed-in learner has actually completed at least one book. */
    completedBooksHeading: string;
    /** Books/Novels labels, used by the sidebar's Library sub-nav (see learn-sidebar.tsx). */
    booksTabLabel: string;
    novelsTabLabel: string;
    /** The Novels homepage (same layout/order as the Library homepage, minus category browsing — the catalog is small and curated). */
    novelsHeading: string;
    novelsSubtitle: string;
    /** Same role as libraryDisclaimer, worded for novels specifically: these are original condensed retellings, never the original book's full text or an official/licensed edition. */
    novelsDisclaimer: string;
    allNovelsHeading: string;
    /** Novels homepage's counterpart to completedBooksHeading. */
    completedNovelsHeading: string;
    novelsEmptyHeading: string;
    novelsEmptyBody: string;
    startReading: string;
    percentComplete: string;
    sections: string;
    sentences: string;
    estimatedMinutes: string;
    estimatedTime: string;
    overviewComingSoonBody: string;
    backToLibrary: string;
    /** Book Overview's section list heading (sequential chapter unlocking) — the full ordered list of a book's sections, each with its own unlock state. */
    sectionsListHeading: string;
    /** `{completed} / {total} Sections` — the Book Overview's overall section-progress readout, directly above the section list's progress bar. */
    sectionsProgressLabel: string;
    /** State badge for a section the reader hasn't reached yet — visible in the list, but not enterable. */
    sectionLocked: string;
    /** State badge for a section the reader has already read through. */
    sectionCompletedLabel: string;
    /** `Section {n} of {total}` — the Section Intro screen's position-in-book indicator (1-based). */
    sectionOfTotal: string;
    /** Book Learning Engine (Section 8 of the reading-engine spec): the reading screen, section transitions, and book completion. */
    beginSection: string;
    sectionCompleteHeading: string;
    sectionCompleteBody: string;
    continueToNextSection: string;
    bookCompleteHeading: string;
    bookCompleteBody: string;
    /** Lead-in above the Book Completion screen's quote from the book's own `description` — framed retrospectively as what the reader actually gained, never an invented takeaway field. */
    bookCompleteLead: string;
    backToBookOverview: string;
    /** Shown in place of the reading screen while moving to the next section if that fetch fails (a flaky connection) — paired with common.tryAgain, since without it a failure here used to leave the reader stuck on a bare loading spinner with no way forward short of reloading the page. */
    sectionLoadError: string;
    /** `Page {n}` — the reading screen's page-navigation indicator (Book Reading Experience Enhancements, addition 2). Always derived from the real sentence position, never an invented count. */
    pageLabel: string;
    /** `Page {n} of {total}` — the Real Page Model's page-navigation indicator (Phase 4): a real, multi-sentence page within the current section, never a sentence count. */
    pageOfTotal: string;
    /** The reading screen's quiet instructional note for the click-to-highlight interaction (addition 3). */
    clickHint: string;
    /** The one word within `clickHint` that gets the highlight-mark treatment (see BookReadingSession's hint stack) — must be an exact, case-matching substring of that same locale's `clickHint`, or the highlight silently falls back to plain text. */
    clickHintHighlight: string;
    /** Book Reading's manual advance control (read/listen-first redesign): moves to the next sentence without requiring it to be typed — typing stays available and optional, and still completes the sentence the same way it always has if the learner does type it. Named around "sentence," not a bare "Next," to read as part of reading a book rather than a generic wizard-step control. */
    nextSentence: string;
    /** Book Reading's "review the previous sentence" control — moves the active pointer back one sentence within the current section for review (BookReadingSession.goToPreviousSentence). Local/client-only: never un-records a completion already saved server-side. Hidden (not just disabled) at the section's first sentence, so it's absent whenever there's nowhere to go back to. */
    previousSentence: string;
    /** Clickable invitation shown in place of TypingStats before the learner has typed anything this sentence (read/listen-first redesign) — makes the now-optional typing practice discoverable without requiring it. Clicking it just focuses the same always-present invisible input. */
    typingInviteHint: string;
    /** Save + Note controls on the reading screen (Lightweight Save + Notes system) — `common.save`/`common.saved` label the Save toggle itself; these are the Note popover's own strings. */
    /** The combined Save/Note/Speed trigger's label (BookReadingTools) — kept short since it sits in a compact pill above the sentence. */
    readingToolsLabel: string;
    listenModeStart: string;
    listenModeSlower: string;
    listenModeSlowest: string;
    listenModeStop: string;
    noteAdd: string;
    noteEdit: string;
    notePlaceholder: string;
    noteSave: string;
    noteDelete: string;
    /** Shown in a compact popover when a signed-out reader taps Save or Note — explains why the action needs an account, next to a link into the existing login flow. */
    signInToSave: string;
    yourRatingLabel: string;
    rateStarsLabel: string;
    ratingCountLabel: string;
    signInToRate: string;
    /** "Practice" — a saved sentence card's action back into the existing reading flow (My Saves). */
    practice: string;
    /** My Saves page: no saved sentences yet. */
    mySavesEmptyHeading: string;
    mySavesEmptyBody: string;
    mySavesSignInHeading: string;
    mySavesSignInSubtitle: string;
    mySavesLoadMore: string;
    /** My Saves page: CTA into a typing review session over every currently saved sentence. */
    reviewSaves: string;
    reviewCompleteHeading: string;
    /** "{n}" replaced with the count of sentences reviewed this session. */
    reviewCompleteBody: string;
    /** A saved sentence card's "share as image" action — exports the sentence + translation as a downloadable/shareable quote image. Used as that button's aria-label/title; the button's own visible text is the shorter `share` below. */
    shareSentence: string;
    /** Short form of shareSentence — the saved sentence card's footer button label itself, sized to match "practice" (a single short word). */
    share: string;
    /** Saved sentence card's corner "expand" control — opens the sentence full-screen (see SavedSentenceFocusOverlay). */
    focusSentence: string;
  };
  pronunciation: {
    normalSpeed: string;
    slow: string;
    verySlow: string;
    speedButtonLabel: string;
    replayHint: string;
    playLabel: string;
    replayLabel: string;
    /** `Pronounce "{word}"` — a single word's pronunciation-button aria-label. */
    pronounceWord: string;
  };
  typing: {
    typeMissingWord: string;
    /** `Type this sentence: {sentence}` — the hidden typing input's aria-label when nothing is obscured. */
    typeThisSentence: string;
  };
  /** The one settings button beside every lesson's sentence (LessonSettings) and the panel it opens: voice speed, replay, typing sounds — each row a title plus a one-line explanation. */
  lessonSettings: {
    /** aria-label/title of the settings button itself. */
    buttonLabel: string;
    /** Heading of the panel. */
    title: string;
    speedTitle: string;
    speedDescription: string;
    replayTitle: string;
    replayDescription: string;
    /** Same explanation plus the Shift shortcut — used wherever the shortcut is actually wired up. */
    replayDescriptionShift: string;
    /** The replay row's button. */
    replayAction: string;
    /** listenFromHere: the button that plays the sentence again from the word being typed. */
    fromHereLabel: string;
    /** Its title/tooltip (mentions Ctrl+Space). */
    fromHereTitle: string;
    /** The small tag while it plays; {word} is the word it starts from. */
    replayingFrom: string;
    /** The same tag when it started by itself after a pause. */
    replayingFromAuto: string;
    /** Settings row: the automatic replay after two seconds without typing. */
    autoResumeTitle: string;
    autoResumeDescription: string;
    /** wordTapMeaning: the speaker button inside a word's meaning bubble. */
    sayWord: string;
    keySoundsTitle: string;
    keySoundsDescription: string;
    /** Accessible name of the tone picker under the typing-sounds switch (the three options are the names below). */
    keySoundsToneLabel: string;
    /** The three tones a learner can pick (see LEARNER_SOUND_TONES in src/lib/typing-sound-packs.ts). */
    keySoundsTones: {
      premium: string;
      bubble: string;
      knock: string;
    };
  };
  /** The five XP-based learner levels (see src/lib/progress/learner-level.ts) — a separate progression from the lesson-difficulty tiers in src/lib/levels.ts, keyed by LearnerLevel.name so the underlying English name stays a stable identifier. */
  learnerLevels: {
    beginner: string;
    explorer: string;
    builder: string;
    fluent: string;
    advanced: string;
  };
  /** The logged-out marketing homepage (src/app/page.tsx) — always reachable for a signed-out visitor, first visit or returning (see middleware.ts's handleRootRoute), and locale-aware throughout. */
  marketing: {
    howItWorksHeading: string;
    howItWorksSubtitle: string;
    stepListenTitle: string;
    stepListenBody: string;
    stepTypeTitle: string;
    stepTypeBody: string;
    stepRepeatTitle: string;
    stepRepeatBody: string;
    stepProgressTitle: string;
    stepProgressBody: string;
    progressHeading: string;
    progressSubtitle: string;
    dailyStreaksTitle: string;
    dailyStreaksBody: string;
    perLessonAccuracyTitle: string;
    perLessonAccuracyBody: string;
    freeHeading: string;
    freeSubtitle: string;
    /** `free {mode}`, e.g. "free stories" — {mode} is substituted with the already-lowercased mode title. */
    freeModeCount: string;
    startLearningFree: string;
    premiumHeading: string;
    /** Deliberately has no price: prices are only shown on /upgrade, resolved per visitor on the server. */
    premiumSubtitle: string;
    unlockPremiumCta: string;
    /** Title of the rotating box of approved learner ratings (Upgrade page and the first screen). */
    reviewsHeading: string;
    /** Accessible name of a dot that shows one rating; {n} is its position. */
    reviewDotLabel: string;
    /** Small line under a learner rating: who wrote it (never a name). */
    reviewsByline: string;
    modesHeading: string;
    modesSubtitle: string;
    /** Descriptions for the three modes, shown next to their nav.* titles (nav.normalLessons/stories/conversation) — kept here rather than duplicating title keys. */
    normalModeDescription: string;
    storiesModeDescription: string;
    conversationModeDescription: string;
    /** `{lessons} lessons · {sentences} sentences` */
    lessonsAndSentences: string;
    /** `Explore {mode}` */
    exploreMode: string;
    typeTheSentenceCaption: string;
    demoStepSee: string;
    demoStepHear: string;
    demoStepType: string;
    demoStepProgress: string;
    openMenu: string;
    closeMenu: string;
    primaryNav: string;
    ctaWelcomeBack: string;
    ctaWelcomeBackBody: string;
    ctaTryFirst: string;
    ctaTryFirstBody: string;
    startFirstLesson: string;
    homeLinkAriaLabel: string;
    dashboardLinkAriaLabel: string;
  };
  /** Dictation mode (src/components/learning/dictation-sentence.tsx) — hide the sentence, listen, and type it: checked letter by letter, or all at once with Enter (an admin option). */
  dictation: {
    toggleLabel: string;
    toggleTitleOn: string;
    toggleTitleOff: string;
    listenAndType: string;
    inputLabel: string;
    pressEnter: string;
    pressEnterContinue: string;
    check: string;
    continue: string;
    perfect: string;
    almost: string;
    youTyped: string;
    correctSentence: string;
    retry: string;
    retryNote: string;
    blankHint: string;
    hearWord: string;
    /** Letter-by-letter mode: the help that appears after two misses in a row, and the end-of-sentence summary. */
    help: string;
    helpTitle: string;
    giveUp: string;
    giveUpTitle: string;
    stuckPrompt: string;
    done: string;
    mistakeCount: string;
    /** Accessible label of the sentence's stars — {n} are lit, {max} is how many it started with (3, plus gift stars). */
    starsLabel: string;
    /** Said in place of the stars once the word shown at the last star has spent it. */
    noStars: string;
    /** The recap chip when this sentence earned a gift star — {n} is how many stars every sentence in the lesson now starts with. */
    giftEarned: string;
    /** The recap chip on a sentence that used no star — {n} sentences so far of {total} for the next gift star. */
    giftProgress: string;
    wrongLetter: string;
    /** After a letter-by-letter sentence: a small "again" button beside Continue (practice, only the first try counts). */
    retrySentence: string;
    retrySentenceTitle: string;
    /** The help mark in the end-of-sentence recap ("Help × 2"). */
    helpCount: string;
    /** On the Show the word button: what pressing it costs. */
    costLabel: string;
    costRecorded: string;
    /** The chip counting sentences in a row finished without Show the word. */
    streakLabel: string;
    streakRisk: string;
    streakBroken: string;
    streakAria: string;
  };
  /** From-memory mode (src/components/learning/from-memory-session.tsx) — an optional round after a lesson: read the meaning, type the English. */
  fromMemory: {
    button: string;
    title: string;
    promptLabel: string;
    placeholder: string;
    showFirstLetters: string;
    revealWord: string;
    backToResults: string;
    finish: string;
    summaryHeading: string;
    summaryBody: string;
    mistakesSaved: string;
  };
  /** The new end of a lesson (src/components/learning/session-end.tsx): what was remembered, what comes back tomorrow, a reminder, or a guest's "save your progress". */
  sessionEnd: {
    headingRegular: string;
    headingFirst: string;
    subFirst: string;
    /** `{done}` and `{target}` — sessions this week against the weekly rhythm. */
    subWeek: string;
    recallLabel: string;
    /** `{clean}` and `{total}`. */
    recallScore: string;
    recallAll: string;
    recallSome: string;
    recallFirstNote: string;
    tomorrowLabel: string;
    /** `{time}` — a minute count written by formatMinuteCount. */
    tomorrowLabelMinutes: string;
    /** `{n}` — a bare count after a colon, so no plural agreement is needed. */
    tomorrowReview: string;
    /** `{title}`. */
    tomorrowNextAfterReview: string;
    /** `{title}`. */
    tomorrowNextOnly: string;
    reminderLabel: string;
    reminderNone: string;
    reminderNote: string;
    /** `{time}` — the chosen hour, written by formatReminderTime. */
    reminderSaved: string;
    reminderError: string;
    /** Shown when the learner's address is not one reminder emails go to (see canEmailAccount). */
    reminderUnavailable: string;
    /** `{time}` — a minute count written by formatMinuteCount. */
    extraLesson: string;
    extraLessonLocked: string;
    finish: string;
    /** The exit button of the recall round, which skips straight to the finish screen. */
    skipRecall: string;
    saveHeading: string;
    saveFree: string;
    saveEmail: string;
    notNow: string;
    minuteCountOne: string;
    minuteCountTwo: string;
    minuteCountFew: string;
    minuteCountMany: string;
  };
  /** The return loop's card (src/components/learning/return-card.tsx): "remind me tomorrow" with times to press. `{time}` is a clock time such as "3:00 PM". */
  returnLoop: {
    title: string;
    sub: string;
    /** The small line under the first time: it is the hour of today's session. */
    sameTime: string;
    midday: string;
    evening: string;
    none: string;
    /** Shown while no time is pressed, per channel; the "Plain" ones when "the same time as today" is not offered (it is night). */
    notePush: string;
    noteEmail: string;
    notePushPlain: string;
    noteEmailPlain: string;
    savedPush: string;
    savedEmail: string;
    fallbackEmail: string;
    savedNone: string;
    error: string;
    blocked: string;
    welcomeEyebrow: string;
    welcomeHeadline: string;
    welcomeContinue: string;
  };
  /** Home's "Today's session" (src/components/today): the three steps, their buttons, the done card and the finish screen's extra button. `{n}` is a count, `{done}`/`{total}`/`{target}` counts of steps or days, `{steps}` step names, `{time}` a duration. */
  today: {
    whyListen: string;
    whyStory: string;
    whyWords: string;
    startListen: string;
    startStory: string;
    startWords: string;
    minutes: string;
    doneHeading: string;
    redo: string;
    repeatTask: string;
    stepDoneListen: string;
    stepDoneStory: string;
    continueStory: string;
    continueWords: string;
    stopHere: string;
    extraWords: string;
    questsHeading: string;
    taskListen: string;
    taskStory: string;
    taskWords: string;
    xpChip: string;
    rewardAll: string;
    rewardEarned: string;
    starHint: string;
    starEarned: string;
    accuracyIs: string;
    stepDoneStar: string;
    stepDoneAccuracy: string;
    /** The day's self-test (“Test yourself on today's lessons”): its row in the tasks box and its card on the new Home page (an extra beside the three tasks, only on days sentences are ready): its name, its start button, its one-line why and what it is about. */
    taskSentences: string;
    startSentences: string;
    whySentences: string;
    sentencesFrom: string;
    /** The self-test card on the new Home page: said once the day's test is done, and how many questions it asks (`{n}` is the count; the singular is for one). */
    testDone: string;
    /** The test card once every sentence was typed right. */
    testPerfect: string;
    /** The test card when some did not stick: {n} of {total} did. */
    testRetryTitle: string;
    /** The same when none stuck (no number is shown). */
    testRetryNone: string;
    retakeTest: string;
    testLocked: string;
    testOne: string;
    testMany: string;
    /** The small line beside the typing hint on the words task: the learner writes every word. */
    wordsTypeHint: string;
    /** The line under a word of Today's words step that is a target word of the story or the passage finished today (`{title}` is that story or passage). */
    wordFromStory: string;
    wordFromPassage: string;
    /** The one quiet line about the weekly sentence check at the foot of the tasks box: the check is ready (the box adds the minutes), or its result for the week after it (`{written}`, `{remembered}`, `{asked}` are counts of sentences, `{percent}` a whole percentage). */
    /** The weekly sentence test card (src/components/today/today-tasks.tsx): its name, what it asks (`{n}` sentences), the start button, the locked line (`{need}` finished general stories open it), the line for when tomorrow will be enough, and the result line of the week after it. */
    weeklyTitle: string;
    weeklyBlurb: string;
    weeklyStart: string;
    weeklyLocked: string;
    weeklyOpensTomorrow: string;
    weeklyResult: string;
    /** Home's Today box once nothing is left to open (see TodayEndCard): a free learner finished the starter passages and stories; a Premium learner, all of them. */
    endFreeHeading: string;
    endAllHeading: string;
    /** The counts under the heading, e.g. "8 passages · 8 stories"; `{passages}` and `{stories}` are numbers. */
    endCounts: string;
    /** The Premium version's line: nothing new yet, and where to practise meanwhile. */
    endAllBody: string;
  };
  /** The sentence review (src/components/sentence-bank): sentences the learner typed before come back with their text hidden. `{n}`/`{clean}`/`{total}` are counts. */
  sentenceBank: {
    title: string;
    formPartialOne: string;
    formPartialMany: string;
    formAudio: string;
    formTranslate: string;
    secondChance: string;
    blankLabel: string;
    listen: string;
    dontRemember: string;
    /** Under the sound wave of a test question. */
    replayHint: string;
    /** Under the blank writing line. */
    writeHint: string;
    missedFirst: string;
    missedSecond: string;
    summaryHeading: string;
    summaryBody: string;
    summaryMissed: string;
    /** Where a question comes from, on the question and on the finish screen: a line of today's passage, or a sentence of today's story. */
    tagPassage: string;
    tagStory: string;
    summaryTodayAll: string;
    /**
     * What the test says about a typed answer, under the verdict: right (title + note), a few letters
     * away (a title for one, two and three letters, and the note counting them — `{n}` is a number of
     * letters), further off, or given up on.
     */
    answerExact: string;
    answerExactNote: string;
    answerCloseOne: string;
    answerCloseTwo: string;
    answerCloseFew: string;
    answerLettersOne: string;
    answerLettersTwo: string;
    answerLettersMany: string;
    answerOff: string;
    answerGaveUp: string;
    /** How each sentence went, as the finish screen lists them. */
    statusClean: string;
    statusAssisted: string;
    statusMissed: string;
    /** The same, for a passage line that was missed: it is not on the schedule, so it does not "come back". */
    statusReview: string;
    backToToday: string;
    finishSession: string;
    exit: string;
    /** The weekly check (ten sentences from the week, from their meaning, no help): its label and its finish screen. */
    checkTitle: string;
    checkSummaryHeading: string;
    checkSummaryBody: string;
  };
  /** Streak calendar strip on Home + streak freezes (src/components/app/streak-strip.tsx). */
  streakCalendar: {
    heading: string;
    freezesLeft: string;
    freezesLeftOne: string;
    noFreezes: string;
    freezeUsedNote: string;
    showMonth: string;
    hideMonth: string;
    previousMonth: string;
    nextMonth: string;
    legendActive: string;
    legendGrace: string;
    legendFrozen: string;
    dayPracticed: string;
    dayFrozen: string;
    dayGrace: string;
    dayMissed: string;
    loadError: string;
  };
  /** Daily quests card on Home (src/components/app/quests-card.tsx) and the guest sign-in teaser for the account-only engagement features. */
  quests: {
    heading: string;
    xpReward: string;
    allDone: string;
    /** The classic Home strip once the day is done: an invitation to keep exploring. */
    allDoneExplore: string;
    /** The strip's small repeat button once the day is done, and its menu of the day's lessons. */
    repeatPick: string;
    /** Admin-only switch on the classic Home: who gets this page. {state} is one of the two below. */
    classicSwitchLabel: string;
    classicSwitchEveryone: string;
    classicSwitchAdmins: string;
    classicSwitchToEveryone: string;
    classicSwitchToAdmins: string;
    loadError: string;
    rewardCompleted: string;
    typeSentences: string;
    typeLessons: string;
    typeAccuracy: string;
    typeMasterWords: string;
    typeDictation: string;
    typeDailySession: string;
    typePassages: string;
    typeSentenceReview: string;
    guestHeading: string;
    guestBody: string;
    guestCta: string;
    /** The guest's line in the Home cards' tasks strip (GuestTasksLine), after `heading`: why to sign up, in a few words. */
    guestLine: string;
  };
  /** Achievements page + badge celebration (src/app/(app)/learn/(dashboard)/achievements). */
  badges: {
    heading: string;
    subtitle: string;
    earnedCount: string;
    earnedOn: string;
    locked: string;
    newTag: string;
    progress: string;
    rewardEarned: string;
    rewardBulk: string;
    navLabel: string;
    signInHeading: string;
    signInBody: string;
    emptyState: string;
    items: Record<BadgeId, { name: string; description: string }>;
  };
  /** Saved words ("Personal word cards"): the save star in lessons, the words in «محفوظاتي» (/learn/saved), their review session, the Anki export and the one-time note after the first save. */
  myCards: {
    title: string;
    navLabel: string;
    saveWord: string;
    removeWord: string;
    exportAnki: string;
    exportHint: string;
    emptyHeading: string;
    emptyBody: string;
    dueTag: string;
    removeCard: string;
    cardRemoved: string;
    undoRemove: string;
    reviewCompleteHeading: string;
    reviewCompleteSubtitle: string;
    signInHeading: string;
    signInBody: string;
    savedNoticeHeading: string;
    savedNoticeBody: string;
    savedNoticeOpen: string;
    savedNoticeClose: string;
    /** The "open the list" link on the saved-words tile of «كلماتي». */
    openSaved: string;
    /** "{n}" words are saved — the tile's second line. */
    savedTileCount: string;
  };
  /** Today's session: the Home card (src/components/app/daily-session-card.tsx) and the session's completion screen. */
  dailySession: {
    cardHeading: string;
    cardBody: string;
    cardBodyDone: string;
    reward: string;
    start: string;
    completeHeading: string;
    completeSubtitle: string;
    xpEarned: string;
    alreadyRewarded: string;
  };
  /** Passages: short real-life scenes read part by part — the list page and the reader (src/components/passages). */
  passages: {
    title: string;
    subtitle: string;
    levels: { a1: string; a2: string; b1: string; b2: string };
    /** "{n} min" */
    minutesShort: string;
    continue: string;
    upNext: string;
    done: string;
    emptyHeading: string;
    emptyBody: string;
    backToAll: string;
    /** "Part {n} of {total}" */
    partOf: string;
    listen: string;
    pause: string;
    replayLine: string;
    translation: string;
    quickCheck: string;
    correct: string;
    notQuite: string;
    /** After a miss on a question that has no sentence to light up (the closing question): points at the right answer instead. */
    notQuiteNoLine: string;
    nextPart: string;
    nextQuestion: string;
    finish: string;
    /** The button that ends the reading and brings up the question. */
    checkYourself: string;
    /** Under an open question, while the text is blurred: why it is out of focus (the learner answers from memory). */
    recallHint: string;
    /** The full exam after the last part (the passageExam permission): its label, the line under it, the two phone tabs, the answered count, the button that reveals the answers and its hint, the score and the three result lines, and the small per-question translate link. */
    examEyebrow: string;
    examIntro: string;
    examTabText: string;
    examTabQuestions: string;
    examAnswered: string;
    examCheck: string;
    examAnswerAll: string;
    examChecking: string;
    examScore: string;
    examResultPerfect: string;
    examResultGood: string;
    examResultLow: string;
    examContinue: string;
    examTranslate: string;
    examLevel: string;
    /** "Question {n} of {total}" — only shown when a part asks more than one. */
    questionOf: string;
    audioMissing: string;
    /** Listen-only mode: the switch, the stage's captions and the way out. */
    listenOnly: string;
    showText: string;
    /** "Sentence {n} of {total}" */
    listeningLine: string;
    pressToListen: string;
    listeningDone: string;
    /** The listen-only button once the part has been heard to the end: press to hear it again. */
    listenAgain: string;
    /** The narration speed button. */
    speed: string;
    tipsHeading: string;
    tipListenTitle: string;
    tipListenBody: string;
    tipTapTitle: string;
    tipTapBody: string;
    tipLookBackTitle: string;
    tipLookBackBody: string;
    tipsStart: string;
    completeHeading: string;
    /** "{correct} of {total} right on the first try" */
    score: string;
    /** The line beside the large score on the new finish page (passageFinish): the score itself is shown as "3/10". */
    scoreLabel: string;
    wordsHeading: string;
    wordsBody: string;
    practiceWords: string;
    nextPassage: string;
    readAgain: string;
    signInToSave: string;
    listenToWord: string;
    savingFailed: string;
    /** Home's Passages card: the label when a passage is under way, the label when none is, and the button for the latter. */
    homeContinue: string;
    homeNext: string;
    homeStart: string;
    /** The locked screen of a Premium passage (see PassageLocked): the label over its poster and the heading above the benefits. */
    lockedBadge: string;
    gateHeading: string;
    /** The small tag above the list's title: what the section is for ("Listening training"). */
    eyebrow: string;
    /** The one-time rating card shown after a learner's first finished passage (RatingModal with kind "passages"); the buttons, email field and star labels are rateApp's. */
    rating: {
      headline: string;
      subtitle: string;
      commentPlaceholder: string;
      thanksTitle: string;
      thanksBody: string;
    };
  };
  /** «كلماتي» (My Words): the words a learner has met in their stories and texts, which come back to them — its review round (src/components/learning/bank-review-session.tsx). */
  myWords: {
    /** The section's name; the back link of its screens. */
    title: string;
    /** Above another sentence that holds the word, for a word asked in a new context. */
    newSentenceChip: string;
    /** That form's optional hint: it shows the meaning and counts as one help. */
    hint: string;
    /** The sound form: what to do, and the speaker's label. */
    listenAndType: string;
    playAgain: string;
    /** After a miss, what the learner typed: "{word}". */
    youTyped: string;
    /** The label of the card that shows the sentence the word was first met in: "{title}" is the story or text, "{when}" one of the four below. */
    homeSentenceLabel: string;
    /** The same label for a word with no story or text to name: "{when}" only. */
    homeSentenceLabelPlain: string;
    tryAgain: string;
    comesBackTomorrow: string;
    whenToday: string;
    whenYesterday: string;
    /** A day within the last week: "{weekday}" is its name in the learner's language. */
    whenLastWeekday: string;
    /** A week or more ago: "{date}" is the day and month. */
    whenOnDate: string;
    /** The finish screen's heading by how many words were reviewed; "{n}" in the plural one. */
    reviewedOne: string;
    reviewedTwo: string;
    reviewedMany: string;
    firstTimeAll: string;
    /** "{n}" of the words were right on the first try. */
    firstTimeSome: string;
    /** "{n}" is how many words the learner's bank holds. */
    yourWordsNow: string;
    /** How many of the round's words became stable: one, two, "{n}". */
    stabilizedOne: string;
    stabilizedTwo: string;
    stabilizedMany: string;
    backToMyWords: string;
    /** Where the screen's way back leads to the Home page rather than to the section: the finish button's label. */
    finishBackHome: string;
    /** "{n}" more words (the finish screen's second button). */
    moreWords: string;
    /** The quiet row of stars on the finish screen. */
    ratingQuestion: string;
    /** What RatingModal says when this screen's row of stars opened it, in place of the app-wide wording. */
    rating: {
      headline: string;
      subtitle: string;
      commentPlaceholder: string;
      thanksTitle: string;
      thanksBody: string;
    };
  };
  /** The hybrid offers: the taste of the day, the lock screen and the moments (see src/lib/hybrid). */
  hybrid: {
    /** Full plan button on the lock screen. */
    wallPrimary: string;
    /** Secondary button on the lock screen: back to today's taste. */
    wallBack: string;
    /** Caption under the lock screen's buttons; the amount itself is on the plans page. */
    wallPrice: string;
    /** Line under the lock screen's title: {level} and {n} (minutes). */
    wallMeta: string;
    /** What the full plan opens, for a passage. */
    wallPassage: string;
    /** What the full plan opens, for a story. */
    wallStory: string;
    /** Strip line when a taste is open today. */
    wallTasteTomorrow: string;

    /** The lock screen's strip when the learner has written sentences and days: {sentences} and {days}. */

    wallWrittenDays: string;

    /** The same without days (no day counted yet). */

    wallWritten: string;
    /** Moment B: title after today's taste passage. */
    momentBTitle: string;
    /** Moment B: the line under the title. */
    momentBody: string;
    /** What the full plan opens; {passages} and {stories} are counts from the catalog. */
    momentFull: string;
    /** Moment star: title after a story finished with 90% or more. */
    momentStarTitle: string;
    /** Moment D: title, {done} of {total} tasks. */
    momentDTitle: string;
    /** Moment D: the line under the title. */
    momentDBody: string;
    /** Moments: the button that opens the full plan. */
    momentPrimary: string;
    /** Moments: the button that closes the card for now. */
    momentLater: string;
  };
}
