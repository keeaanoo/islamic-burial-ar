# Islamic Burial AR

## Revised Feature Scope & User Flow

**Product direction:** An interactive Islamic learning platform for
understanding the procedures of burying a deceased person, combining
structured lessons, Augmented Reality (AR), learning assessments, and an
optional AI learning assistant.

> This platform is an educational aid. Its religious content must be
> reviewed by a qualified teacher or knowledgeable reviewer. Where valid
> scholarly differences exist, present them carefully instead of
> claiming one disputed view is the only correct one.

------------------------------------------------------------------------

## 1. Product objectives

1.  Help users understand the stages and etiquette of burying a deceased
    person through clear, structured learning materials.
2.  Provide an immersive visual explanation through WebAR and 3D models.
3.  Evaluate users' understanding through interactive quizzes.
4.  Provide a convenient reference for relevant intentions, prayers, and
    their meanings.
5.  Optionally provide an AI assistant for questions related to the
    learning materials.

## 2. Main navigation / information architecture

Recommended primary navigation:

-   **Beranda** --- learning overview, continue learning, and feature
    shortcuts.
-   **Materi** --- structured lessons about burial procedures.
-   **Panduan AR** --- instructions before launching the AR experience.
-   **Doa & Niat** --- prayer and intention references.
-   **Kuis** --- interactive knowledge assessment.
-   **Asisten** --- optional AI learning assistant.

On mobile, use a compact navigation pattern such as a bottom navigation
bar or an accessible menu. Do not force every destination into the
primary navigation if it makes the interface crowded.

## 3. Feature scope

### 3.1 Landing Page (`LandingPage`)

**Purpose:** Introduce the platform and guide first-time visitors into
the learning experience.

Features: - Brief introduction to Islamic Burial AR and its educational
purpose. - Clear primary CTA: **Mulai Belajar**. - Short explanation of
the available learning methods: materi, AR, doa & niat, and kuis. -
Optional preview image or illustration of the learning experience. -
Brief educational disclaimer explaining that the platform supports
learning and does not replace guidance from qualified religious
teachers.

Acceptance criteria: - The primary CTA navigates to `Home`. - The page
is responsive and has a clear visual hierarchy. - The introduction is
concise and does not overwhelm visitors.

### 3.2 Home / Learning Dashboard (`Home`)

**Purpose:** Act as the user's learning hub, not merely a list of
feature buttons.

Features: - Welcome message and short platform description. -
**Lanjutkan Belajar** card showing the last lesson visited, if progress
tracking is implemented. - Main feature cards: - Materi Pembelajaran -
Belajar dengan AR - Doa & Niat - Kuis - Asisten AI, only if chatbot is
enabled - Learning progress summary, such as completed lessons and quiz
results, only when backed by actual user/session data. - Short
introduction to the learning sequence. - Quick access to important
reference materials.

Acceptance criteria: - Users can identify the recommended next step
immediately. - All feature cards navigate to the correct page. -
Progress indicators never display fabricated or hardcoded progress.

### 3.3 Learning Materials (`Materi`)

**Purpose:** Organize the subject into manageable lessons before users
enter the AR experience or take a quiz.

Suggested lesson structure: 1. Pengantar penguburan jenazah. 2.
Persiapan sebelum penguburan. 3. Membawa jenazah ke pemakaman. 4.
Menurunkan jenazah ke liang lahat. 5. Meletakkan jenazah di dalam liang
lahat. 6. Menutup liang lahat dan merapikan kuburan. 7. Adab dan hal-hal
yang perlu diperhatikan setelah penguburan.

The exact lesson contents and sequence must be checked by a qualified
religious reviewer.

Each lesson may contain: - Lesson title and learning objectives. -
Short, structured explanation. - Relevant illustrations or diagrams. -
Key points / summary. - Related prayer or reference, when relevant. -
CTA to continue to the next lesson. - Link to the relevant AR step,
where applicable. - Optional **Uji Pemahaman** button linking to a short
quiz.

Acceptance criteria: - Lessons are readable and divided into clear
sections. - Users can move between lessons without losing their place. -
Every lesson has a clear relationship to the relevant AR content or quiz
where appropriate.

### 3.4 AR Guide (`ARGuide`)

**Purpose:** Prepare users before opening the camera.

Features: - Explain the purpose of the AR activity. - Explain camera
permission requirements. - Explain lighting requirements. - Show how to
position and scan the `targets.mind` marker. - Provide a marker preview
or downloadable/printable marker if the project supports it. -
Troubleshooting tips for camera permission, marker detection, and
unsupported devices. - Primary CTA: **Mulai Pengalaman AR**.

Acceptance criteria: - The camera is not activated before the user
chooses to start the AR experience. - The user understands how to scan
the marker before entering the viewer. - The page offers a clear way
back to the learning materials or home.

### 3.5 WebAR Viewer (`AR`)

**Purpose:** Visualize the burial procedure interactively.

Core features:

**A. AR camera** - Use A-Frame and the project's existing
AR/marker-tracking integration. - Request camera permission when the
user starts the experience. - Detect the `targets.mind` marker. - Show a
clear scanning state before the marker is detected. - Show helpful
guidance if the marker cannot be detected.

**B. 3D visualization** - Display the relevant 3D model when the marker
is detected. - Keep the model aligned with the marker. - Optimize model
size and loading for mobile devices. - Provide a fallback explanation if
AR is unavailable.

**C. Step navigation** - Organize the experience into numbered learning
steps. - Provide Previous and Next controls. - Show the current step and
total steps. - Display a concise explanation for each step. - Keep the
text synchronized with the corresponding 3D scene.

**D. Model controls** - Rotate, zoom, and reset the model where
supported by the 3D implementation. - Provide accessible buttons for
controls. - Avoid controls that interfere with marker tracking or camera
usability.

**E. Learning overlay** - Step title. - Short explanation. - Important
note or key point. - Current step indicator. - Button to continue to the
next step or return to the lesson.

**F. Exit and fallback** - Provide a clear exit/back action. - Stop
camera tracks when leaving the AR viewer. - Handle camera denial,
unsupported browser, missing marker, and model-loading errors. - Provide
a non-AR alternative to read the same explanation.

Acceptance criteria: - The AR experience does not start without user
action. - The user can move through the steps. - The model and
explanation correspond to the selected step. - Camera resources are
released when the user exits. - A usable learning alternative exists if
AR fails.

### 3.6 Prayers and Intentions (`Doa`)

**Purpose:** Provide a clear reference for prayers and intentions
relevant to the burial process.

Features: - List of relevant prayers and intentions, organized by
context or stage. - Arabic text. - Latin transliteration. - Indonesian
translation. - Short explanation of when the text is read, where
appropriate. - Copy text action, if useful. - Easy navigation back to
the learning materials.

Content requirements: - Verify Arabic spelling and diacritics. - Verify
transliteration and translation. - Provide references for the source of
each prayer where available. - Distinguish established texts from
explanatory wording. - Do not invent or incorrectly attribute a prayer.

### 3.7 Interactive Quiz (`Quiz`)

**Purpose:** Help users assess and reinforce their understanding of
burial procedures.

Design direction: - Inspired by the approachable, game-like learning
experience of Duolingo. - Use one question per screen or one clearly
separated question at a time. - Show progress, such as question 3 of
10. - Use large answer cards and clear feedback. - Keep animations
subtle and purposeful.

Suggested quiz flow: 1. Quiz introduction. 2. Select a topic or start a
recommended quiz. 3. Answer questions. 4. Receive immediate feedback. 5.
View final results and explanations. 6. Retry or return to the lesson.

Question types for the first version: - Multiple choice. - True /
false. - Arrange steps in the correct order.

Possible future question types: - Match terms with definitions. - Select
the correct explanation for an illustration. - Scenario-based questions.

Quiz behavior: - Indicate whether the selected answer is correct or
incorrect. - Explain the correct answer in simple language. - Allow the
user to continue after feedback. - Show final score and number of
correct answers. - Provide a review of incorrect answers. - Offer
**Ulangi Kuis** and **Pelajari Materi Lagi** actions.

Progress and gamification: - Show quiz completion and score. -
Optionally award XP or badges for completed learning activities. - Do
not introduce streaks, hearts, leaderboards, or competitive mechanics in
the first version unless they serve a clear educational purpose. - Do
not punish users for incorrect answers. Treat mistakes as learning
opportunities.

Suggested quiz categories: - Pemahaman Dasar - Urutan Tata Cara
Penguburan - Adab dan Ketentuan - Doa dan Niat

Content requirements: - Every question must have a verified correct
answer. - Explanations should refer to the corresponding learning
material. - Avoid ambiguous questions, especially where scholarly
differences exist. - Do not turn nuanced religious matters into
misleading binary answers.

### 3.8 AI Learning Assistant (`Chatbot`) --- Optional

**Purpose:** Provide conversational support for users who need
clarification about the learning materials.

Possible capabilities: - Answer questions about the lessons in the
platform. - Explain difficult terms in simpler Indonesian. - Summarize a
lesson. - Explain the relationship between a lesson and an AR step. -
Help users review a topic before taking a quiz. - Direct users to the
relevant lesson or prayer reference.

Recommended behavior: - Prioritize the platform's reviewed learning
content as its knowledge source. - Provide source/lesson references
alongside answers when possible. - Clearly say when the answer is not
covered by the available material. - Do not fabricate Qur'anic verses,
hadith, Arabic prayers, citations, or religious rulings. - For complex
or disputed fiqh questions, explain the limitation and recommend asking
a qualified teacher or scholar. - Do not present the chatbot as a mufti
or replacement for religious authority.

Suggested UI: - Dedicated assistant page or a clearly accessible chat
panel. - Suggested prompts such as: - "Jelaskan tahapan penguburan
jenazah." - "Apa tujuan meletakkan jenazah dengan posisi tertentu?" -
"Ringkas materi yang sudah saya pelajari." - Clear loading, error, and
empty states.

Implementation note: - Treat the chatbot as an optional phase, not a
dependency for the core learning experience. - Define its knowledge
source, retrieval method, API security, and usage limits before
implementation. - Never expose private API keys in frontend code.

### 3.9 Learning Progress (`Progress`) --- Recommended

**Purpose:** Help users understand what they have completed and what
they should study next.

Initial version: - Track completed lessons in local session or local
storage if accounts are not available. - Track the latest quiz score. -
Show completed and incomplete learning sections. - Provide a
continue-learning shortcut.

Future version: - User accounts. - Progress synchronized across
devices. - Learning history and quiz attempts.

Do not imply that local progress is synchronized across devices.

------------------------------------------------------------------------

## 4. Recommended User Flow

### Main learning flow

``` mermaid
flowchart TD
    A[Landing Page] --> B[Home / Learning Dashboard]
    B --> C[Materi Pembelajaran]
    C --> D[Pilih dan Pelajari Materi]
    D --> E{Pilih Aktivitas}
    E --> F[Panduan AR]
    F --> G[AR Camera View]
    G --> H[Scan Marker]
    H --> I[Visualisasi 3D dan Penjelasan]
    I --> J[Kembali ke Materi]
    E --> K[Quiz]
    K --> L[Feedback dan Pembahasan]
    L --> M[Hasil Quiz]
    M --> N[Ulangi atau Lanjut Belajar]
    D --> O[Doa & Niat]
    O --> J
    B --> P[Asisten AI]
    P --> Q[Tanya Jawab Materi]
    Q --> B
```

### Step-by-step user journey

1.  **Discovery:** User opens the landing page and learns what the
    platform offers.
2.  **Start learning:** User enters the home dashboard.
3.  **Choose a lesson:** User opens the learning materials and selects a
    topic.
4.  **Learn:** User reads the explanation and reviews relevant visual
    content.
5.  **Explore:** User may launch the related AR experience to understand
    the procedure visually.
6.  **Review:** User accesses relevant prayers and intentions.
7.  **Test understanding:** User takes a quiz related to the material.
8.  **Receive feedback:** User sees the result, answer explanations, and
    suggestions for further study.
9.  **Continue:** User returns to the next lesson or reviews an
    incomplete topic.
10. **Ask for help:** If enabled, the user can ask the AI assistant for
    clarification.

### Direct access flow

Users should also be able to access Doa & Niat, AR, and Quiz directly
from the home dashboard. The structured learning flow is recommended,
not a forced sequence.

------------------------------------------------------------------------

## 5. Recommended MVP and Development Priority

To keep the project achievable, implement in phases.

### Phase 1 --- Core learning experience

-   Landing Page
-   Home / Learning Dashboard
-   Structured Materi
-   AR Guide
-   WebAR Viewer
-   Doa & Niat
-   Basic responsive layout and navigation

### Phase 2 --- Learning assessment

-   Quiz introduction and topic selection
-   Multiple-choice questions
-   True / false questions
-   Arrange-the-steps questions
-   Immediate answer feedback
-   Quiz result and answer review
-   Basic progress tracking

### Phase 3 --- AI and advanced learning

-   AI Learning Assistant
-   Knowledge base based on reviewed platform materials
-   Lesson-aware responses and references
-   Learning history and synchronized progress, if authentication is
    introduced
-   Additional quiz types and achievements

**Recommendation:** Complete Phase 1 and Phase 2 before making the
chatbot a priority. The structured materials and quiz content will also
become the most useful knowledge base for the future assistant.

------------------------------------------------------------------------

## 6. Suggested Navigation Structure

``` text
Islamic Burial AR
│
├── LandingPage
│
├── Home
│   ├── Learning Overview
│   ├── Continue Learning
│   └── Feature Shortcuts
│
├── Materi
│   ├── Lesson Overview
│   ├── Lesson Detail
│   └── Lesson Summary
│
├── ARGuide
│
├── AR
│   ├── Camera View
│   ├── Marker Detection
│   ├── 3D Visualization
│   └── Step Explanation
│
├── Doa
│   ├── Arabic
│   ├── Transliteration
│   └── Translation
│
├── Quiz
│   ├── Quiz Introduction
│   ├── Topic Selection
│   ├── Question
│   ├── Answer Feedback
│   └── Quiz Result
│
├── Progress
│
└── Chatbot (Optional)
    ├── Chat Interface
    └── Learning References
```

------------------------------------------------------------------------

## 7. Design and UX Direction

The visual direction should feel like a professional educational
platform with a friendly, modern interface.

Use: - Clear typography and strong content hierarchy. - Consistent
spacing and rounded components. - A restrained, harmonious color
palette. - Friendly illustrations and meaningful visual aids. - Progress
indicators and interactive quiz feedback. - Consistent page layouts and
navigation. - Responsive behavior for mobile and desktop.

The Duolingo-inspired approach should be most visible in the **quiz
experience**, progress feedback, and learning interactions. The main
educational pages should remain calm, readable, and professional.

Avoid: - Excessive gamification. - Overly childish illustrations. - Too
many competing accent colors. - Excessive animations. - Dashboard cards
that do not provide meaningful information. - Fake progress or
non-functional controls.

------------------------------------------------------------------------

## 8. Functional and Content Quality Requirements

-   Preserve existing AR functionality and marker integration.
-   Keep learning materials, AR steps, and quiz questions consistent
    with one another.
-   Ensure all navigation and controls work.
-   Provide loading, error, empty, and fallback states.
-   Optimize AR assets for mobile devices.
-   Review religious content before publication.
-   Clearly distinguish educational explanations from formal religious
    rulings.
-   Protect API credentials and user data.
-   Make the platform usable even if the camera or chatbot is
    unavailable.

## 9. Definition of Done

The improved platform is ready when: - Users can understand the
platform's purpose from the landing page. - Users can navigate between
all core learning features. - Materials are organized into clear
lessons. - AR can be launched through a preparation guide. - AR steps
and explanations are synchronized. - Doa & Niat references are readable
and verified. - Users can complete a quiz and see meaningful feedback. -
Learning progress reflects actual user activity. - The chatbot, if
implemented, clearly communicates its limitations and uses reviewed
learning sources. - The interface is responsive, accessible, and
visually consistent. - Existing features remain functional.
