// Sample conditions. A real feed replaces this later.
export const weather = { tempF: 43, condition: 'cloudy' }
export function clothingAdvice(tempF: number, condition: string): string {
  if (/rain|shower|drizzle/.test(condition)) return 'bring an umbrella'
  if (/snow/.test(condition)) return 'boots and a heavy coat'
  if (tempF < 32) return 'heavy coat, hat and gloves'
  if (tempF < 50) return 'warm coat'
  if (tempF < 62) return 'a light jacket'
  if (tempF < 78) return 'light layers'
  return 'shorts weather'
}
