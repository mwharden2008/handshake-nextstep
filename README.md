
# NextStep — Student Application Journey & Follow-Up Assistant

## Project Overview

NextStep is an unofficial student career platform prototype designed to reduce uncertainty during the job application process. It enhances application tracking by helping students understand their progress and determine appropriate next steps.

## Problem Statement

After applying for an internship and completing a technical assessment, I experienced uncertainty about whether my assessment had been evaluated, whether an interview would follow, or whether I should contact the recruiter.

I chose this problem because students invest significant time completing applications and assessments, yet may receive limited information about the next stage of the hiring process.

## Features

- Interactive application dashboard
- Application progress timeline
- Student-reported technical assessment tracking
- Follow-up recommendations
- Saved follow-up reminders
- Personalized recruiter message templates
- Persistent browser storage
- Responsive desktop and mobile layouts

## Technology Stack

- React
- TypeScript
- Vite
- CSS
- Browser localStorage
- ESLint

## How to Run Locally

Clone or download the repository, open the project folder,
and run:

```bash
npm install
npm run dev
```

Open the local URL displayed in the terminal.

For Windows PowerShell users who encounter script execution
restrictions, use npm.cmd instead of npm.

## Production Build

```bash
npm run build
npm run lint
```

## AI-Assisted Development

I used ChatGPT to assist with project planning, React
and TypeScript implementation, CSS styling, debugging,
and documentation.

My approach to working with AI included:

- Defining the problem based on my personal experience.
- Reviewing generated code before applying it.
- Testing application functionality in the browser.
- Avoiding real student and recruiter information.
- Checking the production build and running ESLint.
- Keeping the prototype separate from other projects.

## AI Output I Changed

The initial AI-generated implementation stored reminders
and assessment progress only in React state. This meant
the information disappeared when the page refreshed.

I updated the implementation to use localStorage so
students could retain their progress between browser
sessions.

## Technical Design Decision

The application uses React state for interactive interface
updates and localStorage for persistence.

This approach avoids the complexity of a backend database
while demonstrating the proposed student experience in
a functional and easily deployable prototype.

## Assumptions and Limitations

- All student, employer, and application data is fictional.
- The prototype does not connect to Handshake services.
- Employer updates and application timelines are simulated.
- Follow-up recommendations use fixed demonstration values.
- Message suggestions are rule-based templates, not
  generated through a live AI service.
- The prototype does not send messages or notifications.
- Saved information is stored locally in the user's browser.
- The interface is an original, unofficial design.

## Testing

- Successful production build.
- ESLint completed without reported errors.
- Application selection tested in the browser.
- Reminder controls and message templates tested.
- Mobile layout inspected using Chrome DevTools.

## Evaluation Plan

To evaluate whether NextStep improves the student experience,
I would compare the time students require to identify their
next application-related action using the existing experience
and the proposed prototype.

I would also measure:

- Successful completion of follow-up tasks.
- Student confidence in understanding application status.
- Ease of navigating application milestones.
- User satisfaction with the proposed workflow.

## Author

Michael W. Harden Jr.

## Disclaimer

This is an independent educational prototype inspired by
a student application experience. It uses made-up data
and is not an official Handshake product.
