import type { MailMessage } from '../types'
// minutesAgo keeps the sample fresh against the real clock.
export const mailMessages: MailMessage[] = [
  { id: 'hcms-winter-reminders', from: 'Hungary Creek Middle School', subject: 'Winter break reminders and the January calendar', preview: 'Classes resume Monday, January 4. Updated bus routes are attached for the new semester.', minutesAgo: 95, unread: true },
  { id: 'swimrva-winter-splash', from: 'SwimRVA', subject: 'Winter Splash: warm-up and heat information', preview: 'Warm-up starts at 7:00 AM on Saturday, January 2 at SwimRVA-CSAC. Heat sheets post Thursday.', minutesAgo: 310, unread: true },
  { id: 'dawson-reading', from: 'Brittany Dawson', subject: 'English 7: reading for the first week back', preview: 'Please finish chapters 9 and 10 before we return. We will start with a short discussion.', minutesAgo: 60 * 26, unread: true },
  { id: 'easter-vocab', from: 'Chelsea Easter', subject: 'Spanish vocabulary list, unit 4', preview: 'The new list is posted. Flashcards are enough to prepare for the first quiz.', minutesAgo: 60 * 24 * 3, unread: false },
  { id: 'abielmona-corrections', from: 'Abir Abielmona', subject: 'Quiz corrections', preview: 'Corrections are due before the end of the unit. Bring your original quiz with you.', minutesAgo: 60 * 24 * 4, unread: false },
]
