import dcGroupsData from "./data/dc-groups.json";

export const dcGroups = dcGroupsData;

export function getDcGroup(slug) {
  return dcGroups.find((g) => g.slug === slug);
}

export const bookOfMormonBooks = [
  { slug: "1-nephi", name: "1 Nephi" },
  { slug: "2-nephi", name: "2 Nephi" },
  { slug: "jacob", name: "Jacob" },
  { slug: "enos", name: "Enos" },
  { slug: "jarom", name: "Jarom" },
  { slug: "omni", name: "Omni" },
  { slug: "words-of-mormon", name: "Words of Mormon" },
  { slug: "mosiah", name: "Mosiah" },
  { slug: "alma", name: "Alma" },
  { slug: "helaman", name: "Helaman" },
  { slug: "3-nephi", name: "3 Nephi" },
  { slug: "4-nephi", name: "4 Nephi" },
  { slug: "mormon", name: "Mormon" },
  { slug: "ether", name: "Ether" },
  { slug: "moroni", name: "Moroni" },
];

export function getBook(slug) {
  return bookOfMormonBooks.find((b) => b.slug === slug);
}

export const studySheets = {
  "1-nephi": {
    slug: "1-nephi",
    name: "1 Nephi",
    oneSentence:
      "A believing family leaves Jerusalem (about 600 BC), survives the wilderness by revelation, sails to a new land, and Nephi records visions — especially of Jesus Christ and the gathering of Israel.",
    whyMissionariesCare: [
      "Pattern for conversion — hear revelation, act in faith, obtain scripture, build Christ-centered community.",
      "Frequently quoted verses — 1 Ne. 3:7; 1 Ne. 11:16–17; 1 Ne. 19:23.",
      "Teaching bridges — uses symbols (tree, iron rod, Liahona) that let investigators visualize faith, doctrine of Christ, and modern revelation.",
    ],
    cheatSheet: [
      { section: "1", what: "Lehi sees a pillar of fire, reads a prophetic book, warns Jerusalem.", highlight: "Start lessons with how God calls prophets; relate to Joseph Smith's First Vision.", ifConfusing: "Explain that “pillar of fire” = divine presence (Ex. 13:21)." },
      { section: "2", what: "Lord commands Lehi to flee; family camps in the valley of Lemuel.", highlight: "“Leaving comfort to follow revelation” mirrors investigator lifestyle changes.", ifConfusing: "Point out geography is less important than the obedience principle." },
      { section: "3–4", what: "Nephi & brothers return for the brass plates; Nephi guided “not knowing beforehand.”", highlight: "Use 1 Nephi 3:7 as a memory anchor for faith + action; compare to Acts 3:6 (Peter).", ifConfusing: "The “killing of Laban” troubles some — emphasize exceptional divine commission and the greater good of preserving scripture (Jacob 2:29–30 sets precedent)." },
      { section: "5", what: "Sariah's doubts turn to testimony when the plates arrive.", highlight: "Show how answered prayers resolve concerns; invite families to pray about the Book of Mormon.", ifConfusing: "“Murmuring” shows honest doubt; the text normalizes questions." },
      { section: "6", what: "Nephi declares his writing purpose — to persuade all to come to Christ.", highlight: "Ask investigators: why would ancient prophets keep records for you?", ifConfusing: "It's a literary aside; simply highlight author intent." },
      { section: "7", what: "Brothers fetch Ishmael's family; wilderness rebellion and reconciliation.", highlight: "Covenant marriage leads to a gospel family tree; parallel to ward support networks.", ifConfusing: "Emphasize agency: Ishmael's sons choose, are forgiven, and move forward." },
      { section: "8", what: "Lehi's dream of the tree, rod, mists, and the great and spacious building.", highlight: "Diagram it; connect rod = word of God, tree = love of God/Christ (1 Ne. 11:25).", ifConfusing: "“Mists of darkness” = temptations; “building” = pride culture — contrast with Alma 32's “seed of faith.”" },
      { section: "9", what: "Nephi keeps two sets of plates; God foresees future readers.", highlight: "A great segue to explain why there is a small-plates insert (Words of Mormon).", ifConfusing: "Literary purpose; reassure readers the abridgment is intentional, not accidental." },
      { section: "10", what: "Lehi prophesies of the Messiah, the scattering/gathering of Israel, and John the Baptist.", highlight: "Show continuity with Bible prophecies; bridge Old and New Testaments.", ifConfusing: "“Branches of Israel” = tribes; compare to Romans 11." },
      { section: "11–15", what: "Nephi's vision: the Virgin Mary, the ministry and crucifixion of Christ, apostasy (“great and abominable church”), restoration, latter-day gathering, final victory of the righteous.", highlight: "Answers “why is Jesus central in a book about American prophets?” Use to testify of the Restoration (angel with the Book of Mormon in 1 Ne. 14:9).", ifConfusing: "Clarify symbols: Lamb = Christ; abominable church = any organization fighting God, not a specific denomination." },
      { section: "16", what: "The Liahona appears; the broken bow story; Ishmael dies.", highlight: "The Liahona teaches daily guidance by diligence and faith — liken it to personal revelation.", ifConfusing: "Map “eastward” as spiritual growth, not an exact route." },
      { section: "17–18", what: "Nephi receives ship-building revelation, is tied up, then the family crosses the ocean.", highlight: "Faith to do hard things; compare to Ether 2–3 and the Jaredite barges; encourage converts facing opposition.", ifConfusing: "The “shock” from Nephi's prayer uses natural phenomena; focus on God's deliverance, not punishment." },
      { section: "19", what: "Nephi quotes Zenock, Neum, and Zenos, and “likens” Isaiah to his people.", highlight: "Show that likening scripture to yourself is a Book-of-Mormon-taught study skill.", ifConfusing: "Explain those prophets' writings were on the lost brass plates." },
      { section: "20–21", what: "Isaiah 48–49 is cited; the Lord refines Israel and promises a “light to the Gentiles.”", highlight: "Stress the global reach of the covenant — good for teaching people of non-Jewish heritage.", ifConfusing: "Give the nutshell version of Isaiah's poetic devices; highlight verse 49:15 about God never forgetting us." },
      { section: "22", what: "Nephi interprets Isaiah, foretelling modern nations nursing Israel and the final triumph of the Savior.", highlight: "Use to testify that the Restoration (missionary work!) is a fulfillment of prophecy; link to 3 Nephi 21.", ifConfusing: "“Nursing kings and queens” = governments or good people assisting the Lord's work." },
    ],
    themes: [
      { theme: "Revelation to prophets", where: "Mosiah 8 (seers); Alma 26; 3 Ne. 11", use: "Explain that prophets continue to receive revelation today." },
      { theme: "Record keeping & scripture", where: "Omni–Words of Mormon; Alma 37", use: "Stress that the Book of Mormon itself is evidence of this pattern." },
      { theme: "Obedience brings deliverance", where: "Mosiah 24; Alma 57; Hel. 5", use: "Invite people to live commandments as a test of this principle." },
      { theme: "Journey through wilderness to promised land", where: "Alma 36 (Alma's personal deliverance); Ether 2–6", use: "Compare it to an investigator's path to baptism." },
      { theme: "Tree/fruit = love of God", where: "Alma 32 (seed/fruit); Ether 12:4", use: "Teach that faith grows into Christlike love." },
      { theme: "Great & spacious building = pride", where: "Hel. 12 (pride cycle); 4 Ne.", use: "Warn against social and rational pressures." },
    ],
    stories: [
      { title: "“Not knowing beforehand” (1 Ne. 4:6)", body: "Elder David A. Bednar told new missionaries that daily promptings often come “line upon line.” Share a time you changed street-contact plans after a quiet nudge." },
      { title: "Broken bow ingenuity (1 Ne. 16)", body: "President Henry B. Eyring compared Nephi's making a new bow to creating solutions instead of murmuring. Ask members to recount a time ministering service required creative effort." },
      { title: "Liahona & intermittent faith (1 Ne. 16:28)", body: "Elder Dieter F. Uchtdorf's “small and simple things” talk (Apr 2021) parallels the Liahona working “according to faith and diligence.” Use it in a follow-up lesson on personal revelation." },
      { title: "Ship-building opposition (1 Ne. 17)", body: "Elder Jeffrey R. Holland's 2020 MTC devotional: “Some days you're hammered like Nephi; keep building anyway.” Perfect for a district meeting on resilience." },
    ],
    trickyPassages: [
      { passage: "1 Ne. 4:10–18 (slaying Laban)", hangUp: "Violence ordered by God", explanation: "A once-in-history directive to preserve scripture — comparable to Moses destroying idolaters; focus on purpose, not precedent." },
      { passage: "1 Ne. 11–14 (symbols & apostasy)", hangUp: "“Great & abominable church” sounds like an attack", explanation: "Teach principles, not labels: any organization or attitude pulling people from Christ fits; invite self-reflection, not finger-pointing." },
      { passage: "1 Ne. 20–21 (Isaiah)", hangUp: "Archaic poetry", explanation: "Give the nutshell: God refines Israel, remembers the covenant, expands salvation to the Gentiles. Suggest journaling “what does the Lord promise me?”" },
    ],
    inField: [
      "Personal study — read a section, then scan its row in the cheat sheet for context.",
      "Companionship study — pick one missionary highlight, role-play teaching it.",
      "Lessons & talks — drop in ready stories and cross-references to reinforce continuity across the Book of Mormon.",
    ],
    takeaway: "1 Nephi sets the pattern for the whole book: hear revelation, act in faith, obtain scripture, and build a Christ-centered community — the same pattern every investigator walks today.",
  },

  "words-of-mormon": {
    slug: "words-of-mormon",
    name: "Words of Mormon",
    oneSentence:
      "Mormon explains why he included the small plates of Nephi in his record and bears witness of God's hand in preserving them for a wise purpose.",
    whyMissionariesCare: [
      "It testifies of inspiration and revelation.",
      "Shows how God prepares scripture for our time — even when prophets don't fully understand why.",
      "Emphasizes the role of faithful leaders, like King Benjamin, who strengthen the church.",
      "Reinforces that God guides His work and will not let it fail.",
    ],
    cheatSheet: [
      { section: "1–3", what: "Mormon explains that he found the small plates after finishing his abridgment of the large plates.", highlight: "God prompted Mormon to include more than just historical records — He wanted spiritual accounts too.", ifConfusing: "Mormon followed inspiration, even though he didn't know the full reason." },
      { section: "4–7", what: "Mormon says he doesn't know why he's including them — but God “knoweth all things.”", highlight: "A perfect missionary message: trust God even when we don't have all the answers.", ifConfusing: "Sometimes God tells us to act, and the reasons come later." },
      { section: "8–9", what: "King Benjamin is described as a righteous king who defeats false teachers and brings peace through preaching and revelation.", highlight: "Strong leadership and preaching the word builds the Church and protects the people.", ifConfusing: "The word of God brings peace and unity when it's followed." },
      { section: "10–11", what: "King Benjamin has many holy men who preach, and the people are “stirred up continually” to repentance.", highlight: "A missionary model: righteous leaders plus constant preaching equals a strong, repentant people.", ifConfusing: "Even in times of peace, the gospel needs to be preached always." },
      { section: "12–18", what: "Benjamin fights off enemies, teaches with sharpness, and uses the scriptures to establish truth.", highlight: "Teaching with both power and love is essential in missionary work — like Benjamin did.", ifConfusing: "Bold, faithful teaching helps people stay close to God." },
    ],
    themes: [
      { theme: "God prepares the way", where: "1 Ne. 9:5–6; D&C 10", use: "The small plates were preserved for our day — a direct link to Joseph Smith and the Restoration." },
      { theme: "Inspired record keeping", where: "Jarom 1:2; Mosiah 1:6", use: "God ensures His message survives; missionaries can trust in the power of the Book of Mormon." },
      { theme: "Preaching leads to peace", where: "Alma 31:5; 2 Ne. 33:1", use: "King Benjamin's use of the word builds unity — exactly what missionaries are called to do." },
      { theme: "Follow revelation even when you don't understand", where: "1 Ne. 3:7; Moses 5:6", use: "Mormon follows a prompting he doesn't fully understand — teaching us to act in faith." },
      { theme: "Leadership matters", where: "Mosiah 2–5", use: "Sets up King Benjamin's sermon, one of the most powerful conversion chapters in the Book of Mormon." },
    ],
    teachingIdeas: [
      { title: "Teach about revelation and promptings", body: "Words of Mormon 1:7 — Mormon admits he didn't understand why God wanted him to include these plates, but he trusted Him. Ask: “Have you ever felt prompted to do something and didn't know why until later?”" },
      { title: "Use the small plates as evidence of God's foreknowledge", body: "Joseph Smith lost the 116 pages, but the Lord had already prepared the small plates (1 Nephi–Omni) as a backup. Pair with 1 Nephi 9:5–6 and D&C 10:38–45. Great for teaching that God is never surprised." },
      { title: "King Benjamin as a missionary example", body: "Words of Mormon sets the stage for King Benjamin's sermons in Mosiah 2–5. He relied on revelation, preached with power, surrounded himself with faithful teachers, and used scripture and sharpness when needed." },
    ],
    goToVerses: [
      { verse: "Words of Mormon 1:7", topic: "Trusting God", why: "“I do not know all things; but the Lord knoweth…” — great for lessons on faith and revelation." },
      { verse: "Words of Mormon 1:8", topic: "Righteous leadership", why: "King Benjamin led with righteousness and revelation — a model for bishops, mission presidents, and more." },
      { verse: "Words of Mormon 1:17", topic: "Teaching truth", why: "King Benjamin taught with “sharpness,” and holy men preached the word constantly — the power of consistent, Spirit-led teaching." },
    ],
    inField: [
      "Teaching about the Book of Mormon's origin? Use this book to show how God guided Mormon and preserved His word for our day.",
      "Need a quick spiritual thought? Use verse 7 to teach faith in God's plans.",
      "Helping someone unsure about revelation? Show that Mormon acted in faith even when he didn't have full clarity — just like we must.",
    ],
    takeaway: "The Words of Mormon is a small but essential hinge between records. It teaches that God always has a plan, righteous leaders strengthen the church, and even when you don't know the reason, you can still follow the Spirit.",
  },

  "4-nephi": {
    slug: "4-nephi",
    name: "4 Nephi",
    oneSentence:
      "After Christ's visit, the Nephites live in peace, unity, and righteousness for generations — but pride, wealth, and division slowly destroy their Zion.",
    whyMissionariesCare: [
      "Shows how the gospel transforms society.",
      "A powerful example of Zion — what it looks like and how to build it.",
      "Teaches the danger of pride, contention, and losing sacred covenants.",
      "Great for teaching investigators about the results of living Christ's teachings.",
    ],
    cheatSheet: [
      { section: "1–18", what: "The Golden Age of Zion. After Christ's visit there are no contentions; all people are converted; there is no crime, war, or division; people share all things in common.", highlight: "Teach that the gospel brings peace in families, communities, and the world. Use when someone asks: “What does a Christlike society look like?” (compare with Moses 7 and Acts 2).", ifConfusing: "This isn't a fantasy — it's what full conversion actually produces, and it lasted generations." },
      { section: "19–49", what: "The Decline of Righteousness. After about 200 years, people divide into classes, build churches for gain, and deny true doctrine; secret combinations return.", highlight: "Show how small spiritual declines lead to great destruction; explain why a Restoration was needed (connect to 3 Nephi 27 and Joseph Smith—History).", ifConfusing: "The fall is gradual, not sudden — truth is lost little by little, not all at once." },
    ],
    themes: [
      { theme: "Zion society", where: "Moses 7; Acts 2:44–47; D&C 38:27", use: "Show what the world can look like when people follow Christ." },
      { theme: "The danger of pride", where: "Mosiah 11; Alma 5; Helaman 12", use: "Warn about spiritual decline; great for helping people stay humble." },
      { theme: "Apostasy and restoration", where: "2 Nephi 28; Joseph Smith—History", use: "Shows the need for a true restoration — use to explain why the gospel needed to come back." },
      { theme: "Conversion changes people", where: "Mosiah 5; Alma 36; 3 Nephi 11", use: "Use to help people see that the gospel changes hearts and behavior." },
    ],
    teachingIdeas: [
      { title: "Teach what Zion can look like", body: "Ask: “What do you think the world would be like if everyone lived Christ's teachings?” 4 Nephi is your answer — use it to give hope for eternal families, peace in communities, and unity in diversity." },
      { title: "Explain apostasy simply", body: "4 Nephi shows a gradual decline, not a sudden fall. Help people understand how truth can be lost little by little, then testify of the Restoration of truth through Joseph Smith." },
      { title: "Focus on Christ as the key", body: "When the people follow Christ: joy, peace, unity. When they reject Him: pride, division, persecution. “Jesus Christ is the center of lasting happiness.”" },
    ],
    goToVerses: [
      { verse: "4 Nephi 1:2", topic: "Everyone converted", why: "Teach the power of full conversion." },
      { verse: "4 Nephi 1:3", topic: "No rich or poor", why: "Show how the gospel eliminates inequality." },
      { verse: "4 Nephi 1:15–16", topic: "No contention, perfect love", why: "Ideal for family or marriage-centered lessons." },
      { verse: "4 Nephi 1:24–27", topic: "Churches for gain, false doctrine", why: "Helps explain apostasy and the need for modern revelation." },
    ],
    inField: [
      "Teaching about the blessings of living the gospel — v. 15–16, the happiest people ever.",
      "Teaching about apostasy — v. 24–27, churches teach false doctrine.",
      "Helping a family seek unity — v. 3, 15, no contention, all things in common.",
      "Explaining the need for a Restoration — the whole chapter, especially the last half.",
    ],
    takeaway: "4 Nephi shows the power of true conversion. When Christ is at the center, people are united, loving, and joyful. But without Him, pride and false teachings break everything down. As missionaries, you are helping people build Zion again — one heart, one home, one baptism at a time.",
  },
};

export const talkThemes = [
  { number: 1, title: "Trusting in the Lord's Timing", mainPoints: ["God's Timing Is Perfect — even when we don't understand.", "Faith Requires Patience — trust grows through waiting.", "Blessings Come Eventually — the Lord fulfills His promises."], scriptures: ["Ecclesiastes 3:1 — “To every thing there is a season…”", "Mosiah 23:21–22 — “The Lord seeth fit to chasten his people…”", "Doctrine and Covenants 64:32 — “All things must come to pass in their time.”"], talks: ["“Timing” by Dallin H. Oaks (Oct 2003)", "“The Coming Forth of the Book of Mormon” by Elder Ulisses Soares (Oct 2020)", "“The Lord's Timing” by Bonnie H. Cordon (Oct 2022)"] },
  { number: 2, title: "Becoming More Like the Savior", mainPoints: ["Study His Life and Teachings", "Apply Christlike Attributes", "Let the Atonement Transform You"], scriptures: ["3 Nephi 27:27 — “What manner of men ought ye to be? Verily I say unto you, even as I am.”", "Alma 7:11–13 — Christ knows how to succor us.", "Moroni 7:45–48 — Charity is the pure love of Christ."], talks: ["“Becoming Like Him” by Elder Scott D. Whiting (Oct 2020)", "“What Has Our Savior Done for Us?” by Elder D. Todd Christofferson (Apr 2023)", "“The Challenge to Become” by Elder Dallin H. Oaks (Oct 2000)"] },
  { number: 3, title: "The Power of Daily Scripture Study", mainPoints: ["Scriptures Invite the Spirit", "They Teach Us Truth and Perspective", "Daily Study Brings Daily Strength"], scriptures: ["2 Nephi 32:3 — “Feast upon the words of Christ.”", "Joshua 1:8 — Meditate day and night on the law.", "Doctrine and Covenants 18:34–36 — Scriptures are the voice of the Lord."], talks: ["“The Power of the Book of Mormon” by President Russell M. Nelson (Apr 2017)", "“Scripture Power” by Elder Mark L. Pace (Apr 2024)", "“Living by Scriptural Guidance” by Elder Richard G. Scott (Oct 1990)"] },
  { number: 4, title: "Repentance Is a Gift, Not a Punishment", mainPoints: ["Repentance is Motivated by Love", "It's a Process, Not Just a Step", "Repentance Brings Peace and Joy"], scriptures: ["Alma 36:17–21 — Alma's joy after repentance.", "Doctrine and Covenants 58:42–43 — “He who has repented…”", "Isaiah 1:18 — “Though your sins be as scarlet…”"], talks: ["“The Gift of Repentance” by Elder D. Todd Christofferson (Oct 2011)", "“Repentance: A Joyful Choice” by Elder Dale G. Renlund (Apr 2016)", "“We Can Do Better and Be Better” by President Russell M. Nelson (Apr 2019)"] },
  { number: 5, title: "Finding Joy in Covenant Keeping", mainPoints: ["Covenants Bind Us to the Lord", "They Give Purpose and Direction", "Keeping Covenants Brings Power"], scriptures: ["Mosiah 18:8–10 — Baptismal covenant.", "Doctrine and Covenants 82:10 — “I the Lord am bound when ye do what I say…”", "2 Nephi 31:20 — Press forward with a steadfastness in Christ."], talks: ["“Covenants with God Strengthen, Protect, and Prepare Us for Eternal Glory” by Sister Jean B. Bingham (Oct 2022)", "“The Power of Covenants” by Elder D. Todd Christofferson (Apr 2009)"] },
  { number: 6, title: "Strength Through the Atonement of Jesus Christ", mainPoints: ["The Atonement Covers All Pain and Sin", "Christ Knows How to Help Us Personally", "We Access the Atonement Through Faith, Repentance, and Covenants"], scriptures: ["Alma 7:11–13 — Christ will “take upon him the pains and the sicknesses of his people.”", "Mosiah 14:4–5 — “Surely he has borne our griefs.”", "Doctrine and Covenants 19:16–19 — Christ suffered so that we might not."], talks: ["“His Grace Is Sufficient” by Brad Wilcox (Youth Devotional)", "“The Atonement: Our Greatest Hope” by James E. Faust (Oct 2001)", "“Accessing God's Power through Covenants” by Dale G. Renlund (Apr 2023)"] },
  { number: 7, title: "Receiving Personal Revelation", mainPoints: ["God Speaks to Us Today", "The Holy Ghost Is the Messenger", "Revelation Comes as We Ask, Seek, and Obey"], scriptures: ["2 Nephi 32:5 — “If ye will enter in by the way, and receive the Holy Ghost, it will show unto you all things.”", "Doctrine and Covenants 8:2–3 — Revelation comes through “your mind and in your heart.”", "Moroni 10:5 — “By the power of the Holy Ghost ye may know the truth of all things.”"], talks: ["“Revelation for the Church, Revelation for Our Lives” by Russell M. Nelson (Apr 2018)", "“How I Hear Him” by David A. Bednar (Apr 2020)", "“You Can Know the Truth” by President Henry B. Eyring (Oct 2022)"] },
  { number: 8, title: "Choosing Faith Over Fear", mainPoints: ["Faith in Christ Drives Out Fear", "Faith Is a Daily Choice", "Faith Leads to Miracles and Peace"], scriptures: ["Ether 12:6 — “Ye receive no witness until after the trial of your faith.”", "2 Nephi 2:27 — We are “free to choose… liberty and eternal life.”", "Doctrine and Covenants 6:36 — “Look unto me in every thought; doubt not, fear not.”"], talks: ["“Choose Faith Over Fear” by Bonnie H. Cordon (Apr 2022)", "“Be Not Afraid, Only Believe” by Jeffrey R. Holland (Apr 2021)", "“Fear Not: Believe Only!” by Elder Ronald A. Rasband (Oct 2021)"] },
  { number: 9, title: "Standing as a Witness of God", mainPoints: ["Our Covenants Include Being a Witness Always", "We Witness Through Words, Actions, and Love", "God Strengthens Us to Stand Firm"], scriptures: ["Mosiah 18:9 — “Stand as witnesses of God at all times and in all things.”", "3 Nephi 5:13 — “I am a disciple of Jesus Christ.”", "Doctrine and Covenants 68:6 — “Be of good cheer, and do not fear.”"], talks: ["“We Are All Witnesses” by Elder Gerrit W. Gong (Oct 2023)", "“Stand as a Witness” by Sister Elaine S. Dalton (Apr 2010)", "“Defend Your Faith” by Elder Jeffrey R. Holland (Apr 2023)"] },
  { number: 10, title: "The Power of the Book of Mormon in Our Lives", mainPoints: ["The Book of Mormon Testifies of Christ", "It Was Written for Our Day", "It Changes Hearts and Strengthens Faith"], scriptures: ["2 Nephi 33:10–11 — “These words shall condemn you at the last day.”", "Mormon 8:34–35 — “Jesus Christ hath shown you unto me, and I know your doing.”", "Doctrine and Covenants 20:8–12 — The Book of Mormon proves that God is the same forever."], talks: ["“The Book of Mormon: What Would Your Life Be Like without It?” by Russell M. Nelson (Oct 2017)", "“The Book of Mormon: Another Testament of Jesus Christ” by Elder Gary E. Stevenson (Apr 2020)", "“Scripture Power” by Elder Mark L. Pace (Apr 2024)"] },
  { number: 11, title: "Enduring to the End with Joy", mainPoints: ["Enduring Means Staying on the Covenant Path", "Joy Comes from Trusting the Lord", "We Are Promised Help and Power Along the Way"], scriptures: ["2 Nephi 31:20 — “Wherefore, ye must press forward with a steadfastness in Christ…”", "Mosiah 2:41 — “Consider on the blessed and happy state of those that keep the commandments.”", "Doctrine and Covenants 122:7–9 — “All these things shall give thee experience, and shall be for thy good.”"], talks: ["“Joy and Spiritual Survival” by Russell M. Nelson (Oct 2016)", "“Endure and Be Lifted Up” by Elder David A. Bednar (Oct 2023)", "“Continue in Patience” by Elder Dieter F. Uchtdorf (Apr 2010)"] },
  { number: 12, title: "Forgiveness — A Gift We Give and Receive", mainPoints: ["We All Stand in Need of Forgiveness", "Forgiving Others Sets Us Free", "God Is Always Willing to Forgive the Truly Penitent"], scriptures: ["Mosiah 26:30 — “As often as my people repent will I forgive them their trespasses against me.”", "3 Nephi 13:14–15 — “If ye forgive men their trespasses your heavenly Father will also forgive you.”", "Doctrine and Covenants 64:9–10 — “Of you it is required to forgive all men.”"], talks: ["“The Healing Power of Forgiveness” by James E. Faust (Oct 2007)", "“Forgiveness” by Elder Jeffrey R. Holland (Apr 2018)", "“One in Christ” by Elder D. Todd Christofferson (Oct 2022)"] },
  { number: 13, title: "The Role of the Holy Ghost", mainPoints: ["He Is a Comforter and a Teacher", "He Helps Us Discern Truth", "We Must Keep Ourselves Worthy of His Presence"], scriptures: ["2 Nephi 32:5 — “The Holy Ghost… will show unto you all things what ye should do.”", "Mosiah 5:2 — The Spirit of the Lord creates a mighty change in the people.", "Doctrine and Covenants 11:12–14 — The Spirit leads to do good and judge righteously."], talks: ["“The Unspeakable Gift of the Holy Ghost” by Jay E. Jensen (Oct 2010)", "“Companionship of the Holy Ghost” by President Henry B. Eyring (Apr 2023)", "“Receiving Revelation” by Elder Richard G. Scott (Apr 2012)"] },
  { number: 14, title: "The Value of Hard Times in God's Plan", mainPoints: ["Trials Teach and Refine Us", "The Lord Strengthens Us Through Struggles", "Every Experience Can Be for Our Good"], scriptures: ["Ether 12:27 — “If men come unto me I will show unto them their weakness.”", "Mosiah 23:21–22 — “The Lord seeth fit to chasten his people… he trieth their patience and their faith.”", "Doctrine and Covenants 121:7–8 — “Thine adversity and thine afflictions shall be but a small moment.”"], talks: ["“But If Not” by Dennis E. Simmons (Apr 2004)", "“All Things Shall Work Together for Your Good” by David A. Bednar (Oct 2020)", "“God Will Do Something Unimaginable” by Elder Dieter F. Uchtdorf (Oct 2020)"] },
  { number: 15, title: "Missionary Work and Sharing the Gospel", mainPoints: ["The Gospel Is for All People", "We Are All Called to Be Missionaries", "Sharing the Gospel Blesses Both the Giver and Receiver"], scriptures: ["Mosiah 28:3 — “They could not bear that any human soul should perish.”", "Alma 29:9–10 — “This is my glory, that perhaps I may be an instrument in the hands of God.”", "Doctrine and Covenants 18:15–16 — Joy in bringing souls unto Christ."], talks: ["“Missionary Work: Sharing What Is in Your Heart” by Dieter F. Uchtdorf (Apr 2019)", "“Lift Up Your Heart and Rejoice” by Elder Marcos A. Aidukaitis (Oct 2023)", "“Preach My Gospel” by Elder M. Russell Ballard (Oct 2004)"] },
];

export const sacramentPrayers = {
  bread:
    "O God, the Eternal Father, we ask thee in the name of thy Son, Jesus Christ, to bless and sanctify this bread to the souls of all those who partake of it, that they may eat in remembrance of the body of thy Son, and witness unto thee, O God, the Eternal Father, that they are willing to take upon them the name of thy Son, and always remember him and keep his commandments which he has given them; that they may always have his Spirit to be with them. Amen.",
  water:
    "O God, the Eternal Father, we ask thee in the name of thy Son, Jesus Christ, to bless and sanctify this water to the souls of all those who drink of it, that they may do it in remembrance of the blood of thy Son, which was shed for them; that they may witness unto thee, O God, the Eternal Father, that they do always remember him, that they may have his Spirit to be with them. Amen.",
};

export const prophets = [
  {
    slug: "russell-m-nelson",
    order: 17,
    name: "President Russell M. Nelson",
    sections: [
      {
        heading: "Early Life & Childhood",
        items: [
          "Born: September 9, 1924, in Salt Lake City, Utah.",
          "Parents: Marion C. and Edna Anderson Nelson.",
          "Unique twist: he was the only boy in his family — he had three sisters.",
          "Fun fact: his parents weren't super active in the Church when he was a kid. He wasn't baptized until he was 16 years old, which is unusual for a future prophet.",
          "Early talent: by age 10, he was already learning the piano and had a natural gift for music — something he carried his whole life.",
        ],
      },
      {
        heading: "Education & Early Ambition",
        items: [
          "He was an extremely sharp student. In high school, he excelled in academics, music, and sports.",
          "He went to the University of Utah, earning his bachelor's degree in 1945 — before he even turned 21.",
          "He went on to earn his MD (Doctor of Medicine) degree at age 22.",
          "Later, he attended the University of Minnesota for surgical training and earned a PhD.",
        ],
        note: "Cool detail: while at Minnesota, he was part of a pioneering team that worked on the first artificial heart-lung machine, which eventually made open-heart surgery possible.",
      },
      {
        heading: "Medical Career",
        items: [
          "Pioneer heart surgeon: Nelson became one of the leading heart surgeons in the world during the 1950s and 1960s.",
          "In 1951, he performed Utah's first-ever open-heart surgery.",
          "He helped develop life-saving surgical techniques and trained countless surgeons.",
          "He was also a professor of surgery and published many medical research papers.",
          "Languages: as part of his work, he picked up multiple languages to collaborate internationally (he still speaks several today).",
        ],
        note: "Fun fact: he once operated on Spencer W. Kimball (a future prophet) to replace damaged heart valves — talk about foreshadowing!",
      },
      {
        heading: "Church Service Before Apostleship",
        items: [
          "Served as a stake president and General Sunday School President before being called as an Apostle.",
          "In 1984, he was called to the Quorum of the Twelve Apostles by President Gordon B. Hinckley.",
        ],
      },
      {
        heading: "Family Life",
        items: [
          "Married Dantzel White in 1945 (they met while singing in a play).",
          "They had 10 children (9 daughters and 1 son).",
          "Dantzel passed away in 2005.",
          "In 2006, he married Wendy Watson, a Canadian professor of marriage and family therapy — she's been a dynamic support ever since.",
        ],
        note: "Fun fact: President Nelson is now a great-great-grandfather, with over 100 grandchildren and great-grandchildren combined.",
      },
      {
        heading: "Prophetic Ministry",
        items: [
          "Became the 17th President of The Church of Jesus Christ of Latter-day Saints on January 14, 2018.",
          "Known for his bold, energetic, and optimistic leadership, even into his 90s.",
          "Major changes under his leadership include: emphasis on using the full name of the Church; a shortened Sunday block, from 3 hours to 2; a temple growth explosion, with hundreds of new temples announced worldwide; “home-centered, Church-supported” gospel learning; and openly embracing technology and social media as tools for missionary work.",
        ],
      },
      {
        heading: "Interesting Facts & the “Cool” Side of Nelson",
        items: [
          "Still active at 100 years old (2024): he skis, rides bikes, and keeps up with a rigorous daily routine.",
          "Pilot's license: yes — he knows how to fly airplanes.",
          "Musician: plays piano and organ beautifully — he sometimes accompanies hymns at family gatherings.",
          "World traveler: he has visited over 130 countries, often for both medical and Church purposes.",
          "Multilingual: fluent in English, Swedish, and some Mandarin Chinese, plus enough of other languages to converse and connect worldwide.",
          "Optimism: known for his radiant smile and boundless energy — even people outside the Church admire his vitality.",
        ],
      },
    ],
    legacy: {
      intro: "Russell M. Nelson is one of those rare individuals who excelled in both the world of science and medicine and the world of faith and leadership.",
      items: ["As a surgeon, he saved lives.", "As an Apostle and Prophet, he guides souls."],
    },
  },
];

export const jokeCategories = [
  {
    key: "general",
    label: "General",
    jokes: [
      "What do you call a boomerang that doesn't come back? A stick!",
      "What musical instrument is found in the bathroom? A tuba toothpaste.",
      "Why did the kid bring a ladder to school? Because she wanted to go to high school.",
      "How do you get a squirrel to like you? Act like a nut.",
      "How does a scientist freshen her breath? With experi-mints.",
      "What building in your town has the most stories? The public library.",
      "What's worse than finding a worm in your apple? Finding half a worm.",
      "How do we know that the ocean is friendly? It waves.",
      "How does the moon cut his hair? Eclipse it.",
      "How do you talk to a giant? Use big words.",
      "What falls in winter but never gets hurt? Snow.",
      "What do you call a droid that takes the long way around? R2 detour.",
      "Why did the cookie go to the hospital? Because he felt crummy.",
      "What did the little corn say to the mama corn? Where is pop corn?",
      "What did the limestone say to the geologist? Don't take me for granite.",
      "Why does a seagull fly over the sea? Because if it flew over the bay, it would be a baygull.",
      "What kind of tree fits in your hand? A palm tree.",
      "What do you call a dinosaur that is sleeping? A dino-snore.",
      "Why did the student eat his homework? Because the teacher told him it was a piece of cake.",
      "What's the one thing you'll get every year on your birthday, guaranteed? A year older.",
      "What do cakes and baseball teams have in common? They both need a good batter.",
      "What goes up but never comes down? Your age.",
    ],
  },
  {
    key: "math",
    label: "Math",
    jokes: [
      "Why is the obtuse triangle always so frustrated? Because it's never right.",
      "How do you stay warm in any room? Go to the corner — it's always 90 degrees.",
    ],
  },
  {
    key: "halloween",
    label: "Halloween",
    jokes: [
      "How does a vampire start a letter? Tomb it may concern…",
      "What does a witch use to do her hair? Scarespray.",
      "What do you call two witches living together? Broommates.",
      "What is a vampire's favorite fruit? A blood orange.",
      "What instrument does a skeleton play? The trom-bone.",
      "Where do baby ghosts go during the day? Day-scare centers.",
      "Why didn't the skeleton go to the dance? Because he had no body to go with.",
      "How do ghosts wash their hair? With sham-boo.",
    ],
  },
  {
    key: "thanksgiving",
    label: "Thanksgiving",
    jokes: [
      "Who isn't hungry at Thanksgiving? The turkey — he's already stuffed.",
      "Where does Christmas come before Thanksgiving? In the dictionary.",
      "Why did pilgrims' pants always fall down? Because they wore their belt buckle on their hat.",
      "What do turkeys and teddy bears have in common? They both have stuffing.",
      "What smells the best at a Thanksgiving dinner? Your nose.",
      "Why do turkeys always say, “gobble, gobble”? Because they never learned good table manners.",
    ],
  },
  {
    key: "christmas",
    label: "Christmas",
    jokes: [
      "What do elves learn in school? The elf-abet.",
      "How does a snowman lose weight? He waits for the weather to get warmer.",
      "What did one snowman say to the other snowman? Do you smell carrots?",
      "What do you call a reindeer with bad manners? Rude-olph.",
      "Why does Santa work at the North Pole? Because the penguins kicked him out of the South Pole.",
      "What falls at the North Pole and never gets hurt? Snow.",
      "How does a sheep say Merry Christmas? Fleece Navidad.",
      "Why did the Christmas tree go to the barber? It needed to be trimmed.",
      "What is an elf's favorite kind of music? Wrap music.",
      "What kind of photos do elves take? Elfies.",
      "What do road crews use at the North Pole? Snow cones.",
      "Why did Rudolph get a bad grade on his report card? Because he went down in history.",
      "What wears a red suit and goes, “Oh, oh, oh”? Santa walking backwards.",
      "Where does a snowman keep his money? In a snow bank.",
      "What do snowmen eat for breakfast? Frosted Flakes.",
      "Why are Christmas trees bad at sewing? Because they always drop their needles.",
    ],
  },
];
