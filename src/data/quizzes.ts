import type { Quiz, QuizAttempt } from '../types'
import { addDays } from '../lib/dates'
import { TODAY } from './today'

/**
 * Sample practice quizzes in Joey's classes (not real schoolwork).
 * Same shape the future quiz import will use.
 */
export const quizzes: Quiz[] = [
  {
    id: 'q-alg',
    title: 'Algebra I — Point-Slope Review',
    classId: 'alg',
    topics: ['Point-slope form', 'Slope from two points', 'Parallel and perpendicular lines'],
    questions: [
      {
        prompt: 'Which equation is in point-slope form for the line through (2, −3) with slope 4?',
        options: ['y + 3 = 4(x − 2)', 'y − 3 = 4(x + 2)', 'y = 4x − 3', 'y + 2 = 4(x − 3)'],
        correct_index: 0,
        explanation: 'Point-slope is y − y₁ = m(x − x₁). With (2, −3): y − (−3) = 4(x − 2), which simplifies to y + 3 = 4(x − 2).',
      },
      {
        prompt: 'What is the slope of the line y − 5 = −⅔(x + 1)?',
        options: ['5', '−1', '−⅔', '⅔'],
        correct_index: 2,
        explanation: 'In y − y₁ = m(x − x₁), m is the number multiplying the parentheses, so the slope is −⅔.',
      },
      {
        prompt: 'Which point does the line y − 5 = −⅔(x + 1) pass through?',
        options: ['(1, 5)', '(−1, 5)', '(5, −1)', '(−1, −5)'],
        correct_index: 1,
        explanation: 'x + 1 means x − (−1), so x₁ = −1 and y₁ = 5. The point is (−1, 5).',
      },
      {
        prompt: 'Find the slope of the line through (−4, 1) and (2, 13).',
        options: ['2', '½', '−2', '12'],
        correct_index: 0,
        explanation: 'm = (13 − 1) ÷ (2 − (−4)) = 12 ÷ 6 = 2.',
      },
      {
        prompt: 'A line is parallel to y = 3x − 7. What is its slope?',
        options: ['−3', '−⅓', '⅓', '3'],
        correct_index: 3,
        explanation: 'Parallel lines have equal slopes, so the slope is 3.',
      },
      {
        prompt: 'Which line is parallel to y = 3x − 7 and passes through (1, 2)?',
        options: ['y − 2 = −⅓(x − 1)', 'y − 2 = 3(x − 1)', 'y − 1 = 3(x − 2)', 'y + 2 = 3(x + 1)'],
        correct_index: 1,
        explanation: 'Use slope 3 with the point (1, 2): y − 2 = 3(x − 1).',
      },
      {
        prompt: 'A line is perpendicular to y = −½x + 4. What is its slope?',
        options: ['−½', '½', '2', '−2'],
        correct_index: 2,
        explanation: 'Perpendicular slopes are negative reciprocals. The negative reciprocal of −½ is 2.',
      },
      {
        prompt: 'Rewrite y − 6 = 2(x − 3) in slope-intercept form.',
        options: ['y = 2x + 3', 'y = 2x', 'y = 2x − 12', 'y = 2x + 6'],
        correct_index: 1,
        explanation: 'Distribute: y − 6 = 2x − 6. Add 6 to both sides: y = 2x.',
      },
      {
        prompt: 'Are the lines y = 4x + 1 and 8x − 2y = 6 parallel?',
        options: ['Yes, both have slope 4', 'No, the second has slope 8', 'No, the second has slope −4', 'Yes, both have y-intercept 1'],
        correct_index: 0,
        explanation: 'Solve 8x − 2y = 6 for y: −2y = −8x + 6, so y = 4x − 3. Both slopes are 4, so the lines are parallel.',
      },
    ],
  },
  {
    id: 'q-chem',
    title: 'Chemical Reactions — Balancing',
    classId: 'sci',
    topics: ['Balancing equations', 'Reaction types', 'Conservation of mass'],
    questions: [
      {
        prompt: 'Which coefficients balance this equation?  __Al + __O₂ → __Al₂O₃',
        options: ['4Al + 3O₂ → 2Al₂O₃', '2Al + 3O₂ → Al₂O₃', '4Al + 2O₂ → 2Al₂O₃', 'Al + O₂ → Al₂O₃'],
        correct_index: 0,
        explanation: 'Two Al₂O₃ hold 4 Al and 6 O. That needs 4 Al atoms and 3 O₂ molecules: 4Al + 3O₂ → 2Al₂O₃.',
      },
      {
        prompt: 'What type of reaction is  2H₂O₂ → 2H₂O + O₂ ?',
        options: ['Synthesis', 'Decomposition', 'Single replacement', 'Combustion'],
        correct_index: 1,
        explanation: 'One compound (hydrogen peroxide) breaks into two simpler substances, so it is decomposition.',
      },
      {
        prompt: 'Balance:  __CH₄ + __O₂ → __CO₂ + __H₂O',
        options: ['CH₄ + O₂ → CO₂ + H₂O', 'CH₄ + 2O₂ → CO₂ + 2H₂O', '2CH₄ + O₂ → 2CO₂ + H₂O', 'CH₄ + 3O₂ → CO₂ + 2H₂O'],
        correct_index: 1,
        explanation: 'Carbon: 1 = 1. Hydrogen: 4 on the left means 2H₂O. Oxygen on the right is 2 + 2 = 4, so 2O₂.',
      },
      {
        prompt: 'How many oxygen atoms are in  3Ca(NO₃)₂ ?',
        options: ['6', '9', '12', '18'],
        correct_index: 3,
        explanation: 'Each NO₃ has 3 O, there are 2 per formula unit (6 O), and 3 formula units: 3 × 6 = 18.',
      },
      {
        prompt: 'In  Zn + 2HCl → ZnCl₂ + H₂ , what are the products?',
        options: ['Zn and HCl', 'ZnCl₂ and H₂', 'Zn and H₂', 'HCl and ZnCl₂'],
        correct_index: 1,
        explanation: 'Products are on the right side of the arrow (→): ZnCl₂ and H₂.',
      },
      {
        prompt: 'A sealed bag of reactants has a mass of 84.0 g. After the reaction, what is the mass of the sealed bag?',
        options: ['Less than 84.0 g', 'Exactly 84.0 g', 'More than 84.0 g', 'It depends on the color change'],
        correct_index: 1,
        explanation: 'In a closed system, mass is conserved. Atoms rearrange but none are created or destroyed.',
      },
    ],
  },
  {
    id: 'q-spa',
    title: 'Unidad 3 — Los días y los meses',
    classId: 'spa',
    topics: ['Days of the week', 'Months', 'Writing dates'],
    questions: [
      { prompt: '¿Cómo se dice “Wednesday” en español?', options: ['martes', 'miércoles', 'jueves', 'viernes'], correct_index: 1, explanation: 'Miércoles is Wednesday. Martes is Tuesday, jueves is Thursday.' },
      { prompt: 'What month is “agosto”?', options: ['April', 'August', 'October', 'June'], correct_index: 1, explanation: 'Agosto is August.' },
      { prompt: 'Which is written correctly?', options: ['Lunes, 4 de Enero', 'lunes, 4 de enero', 'Lunes 4 Enero', 'lunes, enero 4'], correct_index: 1, explanation: 'Days and months are lowercase in Spanish, and the format is día + de + mes.' },
      { prompt: '“Hoy es sábado.” What day is it?', options: ['Sunday', 'Friday', 'Saturday', 'Monday'], correct_index: 2, explanation: 'Sábado is Saturday. Domingo is Sunday.' },
      { prompt: 'Which month comes right after “septiembre”?', options: ['noviembre', 'agosto', 'octubre', 'diciembre'], correct_index: 2, explanation: 'Septiembre → octubre → noviembre.' },
      { prompt: '¿Qué día es mañana si hoy es domingo?', options: ['lunes', 'sábado', 'martes', 'viernes'], correct_index: 0, explanation: 'Mañana means tomorrow. The day after domingo is lunes.' },
    ],
  },
]

const ago = (n: number) => addDays(TODAY, -n)

export const attempts: QuizAttempt[] = [
  { id: 'at1', quizId: 'q-alg', date: ago(1), score: 78 },
  { id: 'at2', quizId: 'q-alg', date: ago(5), score: 56 },
  { id: 'at3', quizId: 'q-chem', date: ago(1), score: 83 },
  { id: 'at4', quizId: 'q-spa', date: ago(2), score: 100 },
]
