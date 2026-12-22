// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "publications by categories in reversed chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-awards-amp-recognitions",
          title: "Awards &amp; Recognitions",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/Awards%20&%20Recognitions/";
          },
        },{id: "nav-teaching-amp-supervision",
          title: "Teaching &amp; Supervision",
          description: "Courses taught and student supervision.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-gallery",
          title: "Gallery",
          description: "Moments from conferences, talks, and academic life.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/gallery/";
          },
        },{id: "nav-invited-talks",
          title: "Invited Talks",
          description: "Keynotes, invited talks, panels and guest lectures.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/talks/";
          },
        },{id: "media-ircai-global-top-100-outstanding-ai-projects-advancing-the-sdgs",
          title: 'IRCAI Global Top 100: Outstanding AI Projects Advancing the SDGs',
          description: "",
          section: "Media",handler: () => {
              window.location.href = "/media/ircai-top100.md/";
            },},{id: "media-science-magazine-african-researchers-reclaim-ai-for-local-languages",
          title: 'Science Magazine: African Researchers Reclaim AI for Local Languages',
          description: "",
          section: "Media",handler: () => {
              window.location.href = "/media/science-mag-african-languages/";
            },},{id: "media-imperial-college-news-computing-welcomes-dr-shamsuddeen-muhammad-google-deepmind-fellow",
          title: 'Imperial College News: Computing Welcomes Dr. Shamsuddeen Muhammad, Google DeepMind Fellow',
          description: "",
          section: "Media",handler: () => {
              window.location.href = "/media/imperial-news-fellowship/";
            },},{id: "media-label-studio-blog-empowering-nlp-in-low-resource-languages",
          title: 'Label Studio Blog: Empowering NLP in Low-Resource Languages',
          description: "",
          section: "Media",handler: () => {
              window.location.href = "/media/label-studio-community/";
            },},{id: "media-imperial-college-london-the-ai-revolution-impact-of-giving-report-2024-25",
          title: 'Imperial College London: The AI Revolution — Impact of Giving Report 2024–25',
          description: "",
          section: "Media",handler: () => {
              window.location.href = "/media/imperial-impact-of-giving/";
            },},{id: "news-joining-imperial-college-london-as-a-google-deepmind-academic-fellow",
          title: 'Joining Imperial College London as a Google DeepMind Academic Fellow',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/deepmind-academic-fellow/";
            },},{id: "news-co-organizing-semeval-2025-shared-task-on-emotion-detection",
          title: 'Co-Organizing SemEval-2025 Shared Task on Emotion Detection',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2024-06-01/";
            },},{id: "news-two-papers-accepted-at-naacl2025",
          title: 'Two papers accepted at NAACL2025',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-02-01/";
            },},{id: "news-teaching-nlp-at-aims-cameroon",
          title: 'Teaching NLP at AIMS Cameroon',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-03-16/";
            },},{id: "news-i-will-be-attending-naccl-2025-in-albuquerque-new-mexico-april-30-may-7-2025-to-present-the-afrihate-paper",
          title: 'I will be attending NACCL 2025 in Albuquerque, New Mexico (April 30–May 7,...',
          description: "",
          section: "News",},{id: "news-our-paper-irokobench-received-the-outstanding-paper-award-at-naacl-2025-in-albuquerque-new-mexico-april-30-may-7-2025",
          title: 'Our paper IrokoBench received the Outstanding Paper Award at NAACL 2025 in Albuquerque,...',
          description: "",
          section: "News",},{id: "news-four-papers-accepted-at-africanlp-2025",
          title: 'Four Papers Accepted at AfricaNLP 2025',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-05-05/";
            },},{id: "news-two-papers-accepted-at-acl2025",
          title: 'Two papers accepted at ACL2025',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-05-20/";
            },},{id: "news-i-will-be-teaching-natural-language-processing-nlp-in-the-ai-for-science-master-s-program-at-the-african-institute-for-mathematical-sciences-aims-in-south-africa-from-november-24-to-december-12-2025",
          title: 'I will be teaching Natural Language Processing (NLP) in the AI for Science...',
          description: "",
          section: "News",},{id: "news-i-will-be-teaching-natural-language-processing-nlp-at-the-african-institute-for-mathematical-sciences-aims-camerron-from-febuary-23-to-march-14-2025",
          title: 'I will be teaching Natural Language Processing (NLP) at the African Institute for...',
          description: "",
          section: "News",},{id: "news-i-will-be-giving-a-keynote-speech-at-the-york-st-john-university-on-19th-june-2025",
          title: 'I will be giving a keynote speech at the York St John University...',
          description: "",
          section: "News",},{id: "news-i-will-be-giving-a-keynote-speech-at-workshop-on-multilingual-and-equitable-language-technologies-melt-on-october-10-2025-at-palais-des-congrès-montreal-canada",
          title: 'I will be giving a keynote speech at Workshop on Multilingual and Equitable...',
          description: "",
          section: "News",},{id: "news-i-will-be-giving-a-keynote-speech-at-empowering-india-through-inclusive-generative-ai-workshop-on-5th-july-2025",
          title: 'I will be giving a keynote speech at Empowering India Through Inclusive Generative...',
          description: "",
          section: "News",},{id: "news-i-will-be-giving-a-keynote-speech-at-empowering-india-through-inclusive-generative-ai-workshop-on-5th-july-2025",
          title: 'I will be giving a keynote speech at Empowering India Through Inclusive Generative...',
          description: "",
          section: "News",},{id: "news-our-semeval-task-semeval-2025-task-11-bridging-the-gap-in-text-based-emotion-detection-has-been-awarded-the-best-semeval2025-task-award-at-acl-2025",
          title: 'Our SemEval task “SemEval-2025 Task 11: Bridging the Gap in Text-Based Emotion Detection”...',
          description: "",
          section: "News",},{id: "news-our-paper-brighter-bridging-the-gap-in-human-annotated-textual-emotion-recognition-datasets-for-28-languages-has-been-awarded-the-best-resource-award-at-acl-2025-see-the-project-page-for-more-details",
          title: 'Our paper “BRIGHTER: BRIdging the Gap in Human-Annotated Textual Emotion Recognition Datasets for...',
          description: "",
          section: "News",},{id: "news-our-paper-the-state-of-large-language-models-for-african-languages-progress-and-challenges-has-been-awarded-the-best-paper-award-at-deep-learning-indaba-dli-2025-dli-is-the-largest-machine-learning-and-artificial-intelligence-ai-gathering-in-africa-the-paper-reveals-that-african-languages-remain-significantly-underrepresented-in-current-language-models-out-of-over-2-000-languages-only-about-42-have-any-support-in-existing-llms-primarily-those-with-large-speaker-populations-or-official-status-major-challenges-include-severe-data-scarcity-morphological-complexity-a-lack-of-standardized-orthographies-and-limited-computational-resources",
          title: 'Our paper, “The State of Large Language Models for African Languages: Progress and...',
          description: "",
          section: "News",},{id: "news-i-am-co-organizing-two-semeval-shared-tasks-semeval2026-task-3-dimentional-aspect-based-sentiment-analysis-and-semeval-2026-task-6-polarization-detection",
          title: 'I am co-organizing two SemEval shared tasks: SemEval2026 Task 3: Dimentional Aspect-Based Sentiment...',
          description: "",
          section: "News",},{id: "news-i-will-be-giving-a-talk-at-microsoft-research-lab-africa-nairobi-on-30th-october-2025",
          title: 'I will be giving a talk at Microsoft Research Lab - Africa, Nairobi...',
          description: "",
          section: "News",},{id: "news-i-will-be-speaking-at-the-google-community-forum-on-language-inclusion-in-ai-with-a-special-focus-on-african-languages-on-thursday-11-december-2025-registrater-here-to-attend",
          title: 'I will be speaking at the Google Community Forum on Language Inclusion in...',
          description: "",
          section: "News",},{id: "news-i-will-be-speaking-at-the-google-community-forum-on-language-inclusion-in-ai-with-a-special-focus-on-african-languages-on-thursday-11-december-2025-registrater-here-to-attend",
          title: 'I will be speaking at the Google Community Forum on Language Inclusion in...',
          description: "",
          section: "News",},{id: "news-i-will-be-speaking-at-masakhane-community-s-weekly-call-on-12th-december-2025-about-africanlp-join-us-to-learn-more-about-our-goals-and-how-you-can-get-involved-slides-africanlp-masakhane-weekly-call",
          title: 'I will be speaking at Masakhane Community’s Weekly call on 12th December 2025...',
          description: "",
          section: "News",},{id: "news-i-will-deliver-a-talk-at-the-department-of-computer-science-university-of-manchester-on-11-february-2026",
          title: 'I will deliver a talk at the Department of Computer Science, University of...',
          description: "",
          section: "News",},{id: "news-i-will-deliver-a-keynote-talk-at-the-mmloso-workshop-at-ijcnlp-aacl-2025-on-23-december-2025",
          title: 'I will deliver a keynote talk at the MMLoSo Workshop at IJCNLP–AACL 2025...',
          description: "",
          section: "News",},{id: "news-i-will-deliver-a-keynote-talk-at-the-mmloso-workshop-at-ijcnlp-aacl-2025-on-23-december-2025",
          title: 'I will deliver a keynote talk at the MMLoSo Workshop at IJCNLP–AACL 2025...',
          description: "",
          section: "News",},{id: "news-i-will-deliver-a-keynote-talk-at-the-international-conference-on-the-integration-of-artificial-intelligence-in-language-education-to-be-held-at-saadatu-rimi-college-of-education-kumbotsi-kano-nigeria-on-2-february-2026",
          title: 'I will deliver a keynote talk at the International Conference on the Integration...',
          description: "",
          section: "News",},{id: "news-i-will-be-a-speaker-in-the-ai-for-decision-making-session-at-the-2026-u-s-africa-frontiers-of-science-engineering-and-medicine-symposium-taking-place-from-2-4-february-2026-in-dakar-senegal-organized-by-the-u-s-national-academies-of-sciences-engineering-and-medicine",
          title: 'I will be a speaker in the AI for Decision Making session at...',
          description: "",
          section: "News",},{id: "news-i-am-co-organizing-africanlp2026-as-general-chair",
          title: 'I am co-organizing AfricaNLP2026 as General Chair',
          description: "",
          section: "News",},{id: "news-excited-to-share-that-as-pi-our-team-has-been-awarded-usd-430-000-from-masakhane-hub-to-build-an-open-data-playbook-and-a-data-annotation-platform-for-the-african-nlp-ecosystem-read-more",
          title: 'Excited to share that, as PI, our team has been awarded USD 430,000...',
          description: "",
          section: "News",},{id: "news-5-papers-accepted-at-africanlp-2026-full-fine-tuning-vs-parameter-efficient-adaptation-for-low-resource-african-asr-a-controlled-study-with-whisper-small-building-a-conversational-ai-assistant-for-african-travel-services-with-llms-and-rag-can-i-read-my-x-ray-report-towards-accessible-radiology-report-in-low-resource-african-context-the-rise-of-africanlp-contributions-contributors-and-community-impact-2005-2025-trust-but-check-llm-assisted-review-of-human-translations-in-african-languages",
          title: '5 papers accepted at AfricaNLP 2026: Full Fine-Tuning vs. Parameter-Efficient Adaptation for Low-Resource...',
          description: "",
          section: "News",},{id: "news-our-paper-uhura-a-benchmark-for-evaluating-scientific-question-answering-and-truthfulness-in-low-resource-african-languages-has-been-accepted-at-lrec-2026",
          title: 'Our paper, Uhura: A Benchmark for Evaluating Scientific Question Answering and Truthfulness in...',
          description: "",
          section: "News",},{id: "news-our-project-on-cross-cultural-and-multilingual-mental-health-safety-has-been-funded-by-openai-in-collaboration-with-david-adelani-annie-lee-siva-reddy-tanmoy-chakraborty-and-other-partners",
          title: 'Our project on cross-cultural and multilingual mental health safety has been funded by...',
          description: "",
          section: "News",},{id: "news-i-am-teaching-the-first-nlp-fellowship-cohort-1-0-at-arewa-data-science-academy",
          title: 'I am teaching the first NLP Fellowship Cohort 1.0 at Arewa Data Science...',
          description: "",
          section: "News",},{id: "news-honoured-to-be-co-pi-on-generative-ai-for-anxiety-depression-and-psychosis-awarded-up-to-2-7m-by-the-wellcome-trust-to-develop-ai-models-that-safely-improve-mental-health-care",
          title: 'Honoured to be Co-PI on Generative AI for Anxiety, Depression and Psychosis, awarded...',
          description: "",
          section: "News",},{id: "news-delighted-to-be-awarded-a-u-s-africa-frontiers-fellowship-by-the-u-s-national-academy-of-sciences-national-academies-of-sciences-engineering-and-medicine",
          title: 'Delighted to be awarded a U.S.–Africa Frontiers Fellowship by the U.S. National Academy...',
          description: "",
          section: "News",},{id: "news-three-of-our-papers-have-been-accepted-at-acl-2026-dimabsa-building-multilingual-and-multidomain-datasets-for-dimensional-aspect-based-sentiment-analysis-main-commonlid-re-evaluating-state-of-the-art-language-identification-performance-on-web-data-main-polar-a-benchmark-for-multilingual-multicultural-and-multi-event-online-polarization-findings",
          title: 'Three of our papers have been accepted at ACL 2026: DimABSA: Building Multilingual...',
          description: "",
          section: "News",},{id: "news-our-paper-beyond-majority-voting-agreement-based-clustering-to-model-annotator-perspectives-in-subjective-nlp-tasks-has-been-accepted-at-tacl-transactions-of-the-association-for-computational-linguistics",
          title: 'Our paper Beyond Majority Voting: Agreement-Based Clustering to Model Annotator Perspectives in Subjective...',
          description: "",
          section: "News",},{id: "news-our-paper-going-places-participatory-localized-red-teaming-for-text-to-image-safety-in-the-global-south-in-collaboration-with-google-deepmind-has-been-accepted-at-the-facct-conference",
          title: 'Our paper Going PLACES: Participatory Localized Red Teaming for Text-to-Image Safety in the...',
          description: "",
          section: "News",},{id: "news-gave-the-keynote-the-languages-ai-forgot-how-ai-misrepresents-african-languages-and-cultural-contexts-at-the-inspire-through-impact-event-at-imperial-college-london",
          title: 'Gave the keynote “The Languages AI Forgot — How AI Misrepresents African Languages...',
          description: "",
          section: "News",},{id: "news-honoured-to-be-awarded-a-royal-society-career-development-fellowship-worth-707-552-to-support-my-research-on-natural-language-processing-for-african-and-other-low-resource-languages",
          title: 'Honoured to be awarded a Royal Society Career Development Fellowship, worth £707,552, to...',
          description: "",
          section: "News",},{id: "news-our-acl-2026-findings-paper-polar-detecting-multilingual-multicultural-and-multievent-online-polarization-received-the-best-paper-award-at-the-9th-workshop-on-event-extraction-and-understanding-at-acl-2026-in-san-diego",
          title: 'Our ACL 2026 Findings paper, “POLAR: Detecting Multilingual, Multicultural and Multievent Online Polarization”,...',
          description: "",
          section: "News",},{id: "news-our-polar-semeval-shared-task-paper-received-the-best-paper-runner-up-award-at-semeval-2026-presented-at-acl-2026-in-san-diego",
          title: 'Our POLAR SemEval Shared Task paper received the Best Paper Runner-Up Award at...',
          description: "",
          section: "News",},{id: "news-i-will-be-visiting-howard-university-usa-as-a-visiting-researcher-from-august-22-to-august-30-2026",
          title: 'I will be visiting Howard University, USA as a visiting researcher from August...',
          description: "",
          section: "News",},{id: "news-happy-to-share-that-6-papers-have-been-accepted-at-emnlp-2026-budapest-5-as-main-conference-papers-and-1-to-findings-of-the-acl-naijas2st-a-multi-accent-benchmark-for-speech-to-speech-translation-in-low-resource-nigerian-languages-main-afriscience-mt-towards-decolonizing-science-in-africa-through-text-translation-main-afrilangtutor-advancing-language-tutoring-and-culture-education-in-low-resource-languages-with-large-language-models-findings-include-2-0-disentangling-knowledge-gaps-in-multilingual-llm-evaluation-main-pingpong-a-natural-benchmark-for-multi-turn-code-switching-dialogues-main-afrisud-a-dependency-treebank-collection-for-evaluating-models-on-african-languages-main-thanks-to-all-my-collaborators-see-you-in-budapest",
          title: 'Happy to share that 6 papers have been accepted at EMNLP 2026 (Budapest)!...',
          description: "",
          section: "News",},{id: "news-i-have-been-awarded-the-lingua-africa-postdoctoral-fellowship-a-collaboration-between-microsoft-ai-for-good-lab-google-org-the-masakhane-african-languages-hub-and-the-gates-foundation-i-will-be-recruiting-postdoctoral-researchers-to-support-awardees-across-the-continent-including-training-and-fine-tuning-ai-models-for-healthcare-education-and-agriculture-developing-sector-specific-evaluation-datasets-evaluating-llms-slms-vlms-speech-models-and-mentoring-on-responsible-and-inclusive-ai-if-you-are-interested-please-reach-out-via-email",
          title: 'I have been awarded the LINGUA Africa Postdoctoral Fellowship, a collaboration between Microsoft...',
          description: "",
          section: "News",},{id: "news-our-article-the-hardest-part-of-ai-is-not-the-algorithm-has-been-published-in-nature-africa",
          title: 'Our article, “The hardest part of AI is not the algorithm”, has been...',
          description: "",
          section: "News",},{id: "news-i-was-awarded-the-u-s-africa-frontiers-fellowship-by-the-national-academies-of-sciences-engineering-and-medicine",
          title: '🇺🇸 I was awarded the U.S.-Africa Frontiers Fellowship by the National Academies of...',
          description: "",
          section: "News",},{id: "news-gave-the-keynote-the-illusion-of-inclusion-at-the-5th-workshop-on-nlp-for-positive-impact-nlp4pi-emnlp-2026-budapest-hungary",
          title: 'Gave the keynote “The Illusion of Inclusion” at the 5th Workshop on NLP...',
          description: "",
          section: "News",},{id: "news-our-paper-how-well-does-it-generalize-a-robustness-study-of-hausa-machine-generated-text-detection-won-the-best-paper-award-at-the-widening-nlp-winlp-workshop-at-emnlp-2026-in-budapest-congratulations-to-my-co-authors-abdulhamid-abubakar-faisal-muhammad-adam-abubakar-auwal-khalid-and-babangida-sani",
          title: 'Our paper, “How Well Does It Generalize? A Robustness Study of Hausa Machine-Generated...',
          description: "",
          section: "News",},{id: "news-i-gave-a-virtual-lightning-talk-building-genscore-for-african-languages-screening-in-pidgin-hausa-and-yoruba-at-the-genscore-project-launch-hosted-by-srhin-at-the-university-of-ibadan-on-29-october-2026",
          title: 'I gave a virtual lightning talk, Building GENSCORE for African Languages: Screening in...',
          description: "",
          section: "News",},{id: "news-i-received-the-rising-academic-leader-award-at-the-2nd-gamji-educational-and-mentorship-forum-summit-at-ahmadu-bello-university-zaria-nigeria",
          title: 'I received the Rising Academic Leader Award at the 2nd Gamji Educational and...',
          description: "",
          section: "News",},{id: "news-i-have-been-named-a-schmidt-sciences-ai2050-early-career-fellow-in-the-2026-cohort-my-project-is-afrocentric-alignment-culturally-safe-large-language-models-for-african-languages",
          title: 'I have been named a Schmidt Sciences AI2050 Early Career Fellow in the...',
          description: "",
          section: "News",},{id: "news-i-gave-a-talk-safe-in-english-unsafe-in-others-at-the-shieldedbit-cybersecurity-workshop-for-cybersecurity-awareness-month-on-31-october-2026",
          title: 'I gave a talk, Safe in English, Unsafe in Others, at the ShieldedBit...',
          description: "",
          section: "News",},{id: "news-i-gave-a-keynote-at-the-ai-safety-nigeria-summit-in-abuja-4-5-november-2026",
          title: 'I gave a keynote at the AI Safety Nigeria Summit in Abuja, 4–5...',
          description: "",
          section: "News",},{id: "news-i-will-give-a-keynote-at-the-fifth-international-conference-on-speech-and-language-technologies-for-low-resource-languages-spelll-2026-amrita-vishwa-vidyapeetham-coimbatore-india-17-19-december-2026",
          title: 'I will give a keynote at the Fifth International Conference on Speech and...',
          description: "",
          section: "News",},{id: "news-my-phd-student-sukairaj-hafiz-imam-has-received-a-google-phd-fellowship-for-his-work-on-automatic-speech-recognition-asr-for-african-languages-congratulations-sukairaj",
          title: 'My PhD student, Sukairaj Hafiz Imam, has received a Google PhD Fellowship for...',
          description: "",
          section: "News",},{id: "news-my-student-ahmad-mustapha-wali-has-received-a-lingua-africa-research-grant-for-the-project-dialectbridge-which-will-improve-speech-recognition-across-the-dialects-of-hausa-lingua-africa-is-led-by-the-masakhane-african-languages-hub-the-gates-foundation-microsoft-ai-for-good-lab-and-google",
          title: 'My student, Ahmad Mustapha Wali, has received a LINGUA Africa research grant for...',
          description: "",
          section: "News",},{id: "news-our-paper-the-illusion-of-cross-lingual-safety-in-low-resource-languages-has-been-accepted-to-findings-of-eacl-2027-llm-safety-alignment-is-mostly-done-in-english-and-we-often-assume-it-carries-over-to-other-languages-we-tested-that-assumption-in-african-languages-for-most-model-language-pairs-harmful-prompts-kept-less-than-10-of-the-english-refusal-signal-and-models-failed-to-give-a-standard-refusal-in-over-98-of-cases-the-models-seem-to-understand-the-harmful-request-but-do-not-route-it-to-their-safety-mechanisms-we-also-release-lodna-a-dataset-that-pairs-literal-translations-of-harmful-prompts-with-culturally-localized-versions",
          title: 'Our paper, The Illusion of Cross-Lingual Safety in Low-Resource Languages, has been accepted...',
          description: "",
          section: "News",},{id: "news-named-8-in-the-top-40-under-40-african-ai-achievers-2026-poster-selected-by-a-14-member-pan-african-jury-of-the-society-for-ai-advancement-this-recognition-belongs-to-my-collaborators-and-students-who-built-this-work-with-me",
          title: 'Named #8 in the Top 40 Under 40 African AI Achievers 2026 (poster),...',
          description: "",
          section: "News",},{id: "news-i-have-been-selected-as-part-of-cultureseeds-a-cohort-of-researchers-that-google-org-is-funding-with-1-million-to-build-ai-evaluations-grounded-in-the-languages-and-cultures-of-africa-asia-pacific-and-latin-america",
          title: 'I have been selected as part of CultureSEEDS, a cohort of researchers that...',
          description: "",
          section: "News",},{id: "news-selected-to-take-part-in-the-european-talent-academy-2027-a-programme-for-early-career-researchers-across-europe",
          title: 'Selected to take part in the European Talent Academy 2027, a programme for...',
          description: "",
          section: "News",},{id: "news-i-am-hiring-two-postdocs-in-llm-alignment-at-imperial-college-london-full-details-and-how-to-apply",
          title: 'I am hiring two Postdocs in LLM Alignment at Imperial College London! Full...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%73.%6D%75%68%61%6D%6D%61%64@%69%6D%70%65%72%69%61%6C.%61%63.%75%6B", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/shmuhammadd", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/shmuhammad", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=Ne1nt4gAAAAJ", "_blank");
        },
      },{
        id: 'social-whatsapp',
        title: 'whatsapp',
        section: 'Socials',
        handler: () => {
          window.open("https://wa.me/447707515926", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/shmuhammadd", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
