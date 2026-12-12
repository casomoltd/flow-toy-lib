/** The line the toy app shows, so a page reveals which version it installed. */
export function greeting(name: string): string {
  return `Hello, ${name}, from the toy library.`;
}

/** The parting line, the counterpart to {@link greeting}. */
export function farewell(name: string): string {
  return `Goodbye, ${name}, from the toy library.`;
}
