// What changed in the app, newest first. Add a new entry at the top for every update and raise APP_VERSION.
// The Overview shows the newest entry once after an update; the Profile page keeps the full list.
export const APP_VERSION = '3.0';

export const CHANGES = [
  { version: '3.0', date: '2026-12-02', title: 'Bootstrap Icons', items: [
    'All icons now come from Bootstrap Icons (icons.getbootstrap.com): the menu, buttons, cards and timeline.'
  ] },
  { version: '2.9', date: '2026-11-20', title: 'Learning Path, second design', items: [
    'Topics are now cards in a grid, with a coloured top edge for their level. A Cards / List switch lets you go back to rows.',
    'A jump bar at the top takes you to any phase. A closed phase shows a strip of small squares, one per topic, so you see its state at a glance.'
  ] },
  { version: '2.8', date: '2026-11-20', title: 'New Learning Path', items: [
    'A progress ring, count chips and an Up next button at the top.',
    'Each phase is a card with its own colour, progress bar and status. Each topic has a status icon.'
  ] },
  { version: '2.7', date: '2026-11-18', title: 'Revisions page', items: [
    'New Revisions page: every topic with its last test date, score and next revision date, grouped as Overdue, Today and Coming up.',
    'A History tab lists every test you saved by day, newest first, with the next revision date of each topic.'
  ] },
  { version: '2.6', date: '2026-11-17', title: 'New welcome picture', items: [
    'The welcome banner on the Overview now shows your Nobita and Doraemon picture in a round frame.'
  ] },
  { version: '2.5', date: '2026-11-17', title: 'Fix my mistakes', items: [
    'When a topic has saved mistakes, the study card shows them with a Copy mistakes-only prompt button.',
    'That prompt teaches and then tests only your weak points (type TEST when ready). The result is saved as practice and never changes your level or revision.'
  ] },
  { version: '2.4', date: '2026-11-16', title: 'New look', items: [
    'Light sidebar with an orange active page, a top bar with topic search, your streak and profile, and a peach welcome banner.',
    'Overview has a Study Plan timeline, a Progress chart (7D / 30D / 90D), Next Goal, Subjects Overview, Upcoming Revisions and a Level Up banner. All numbers come from your own saved tests.',
    'Number tiles now show small charts. Learning Path has a search box.',
    'The app is always white now, even when your computer is set to dark mode.'
  ] },
  { version: '2.3', date: '2026-11-16', title: 'Winter Arc Tracker link', items: [
    'Open your Winter Arc Tracker from the sidebar, the Overview ("My other apps") and the Profile page. It opens in a new tab.'
  ] },
  { version: '2.2', date: '2026-11-16', title: 'Learn from YouTube', items: [
    'Every topic page has a Learn from YouTube card with three ready searches: learn it fast, practise it, interview questions.',
    'Copy puts the search text on your clipboard to paste into YouTube. Open YouTube opens the search directly.',
    'Each search carries a time box (one video, then practise, then test) so a topic does not eat hours.'
  ] },
  { version: '2.1', date: '2026-11-09', title: 'Your own projects only', items: [
    'The three ready-made projects are gone. Projects start empty.',
    'Add project: name, skills you learned and used, GitHub link, status and a note. Edit or remove it any time.',
    'A project with a GitHub link and status Done counts for the "1 project Done" apply check.'
  ] },
  { version: '2.0', date: '2026-11-09', title: 'Sensible order and real buttons', items: [
    'Learn first and Today now follow the study order: basics first (variables, conditions, functions), then what builds on them. A weak pre-test no longer pushes an advanced topic to the top.',
    'Learn first is numbered and marks Start here.',
    'Text links (Open Analysis, View all, Back) are now proper buttons.'
  ] },
  { version: '1.9', date: '2026-11-09', title: 'Learning Path remembers where you were', items: [
    'The phases you left open (and the filter you picked) in the Learning Path stay the same after a refresh or reopening the app.'
  ] },
  { version: '1.8', date: '2026-11-09', title: 'Star importance and prerequisites', items: [
    'Every topic has an importance from 1 to 5, kept in the syllabus files and shown as stars. 5 = must know.',
    'The Learning Path shows the stars and has a 5★ Must know filter.',
    'New "Before this topic" card: what to complete first (for example SELECT before Joins) and whether you are ready.',
    'The same note and your level on the prerequisites are added to the copied prompt as background only. They add no test questions.'
  ] },
  { version: '1.7', date: '2026-11-08', title: 'I don\'t know this topic', items: [
    'New button on a topic you never studied: it skips the pre-test questions and saves a 0/5 pre-test, so the topic goes to Learn first.',
    'It is not counted in your level or revision, and Undo removes it.'
  ] },
  { version: '1.6', date: '2026-11-08', title: 'Cleaner tests, your own projects', items: [
    'Quick test is gone. Old Quick results were converted to pre-tests, so those topics need a Full test to count again.',
    'A pre-test can be taken only once per topic.',
    'Add your own project on the Projects page.',
    'Prompt, score entry and tables now have Show / Hide buttons.',
    'This What\'s new section.'
  ] },
  { version: '1.5', date: '2026-11-08', title: 'Profile and Analysis', items: [
    'Profile page: name, role, city, apply-by date, study hours. Click Edit to change them.',
    'Analysis page: completion donut, pace to your date, phase bars, weekly trends and test mix.'
  ] },
  { version: '1.4', date: '2026-11-07', title: 'Online storage and pre-tests', items: [
    'Progress is saved online with Firebase, with an offline copy on the device. Upload now sends it by hand.',
    'Pre-tests do not count in level, Done or revision. Weak ones show under Learn first.',
    'New orange and black logo and theme, animations, sign out.'
  ] }
];
