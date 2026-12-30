export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(part => typeof part === 'string' && part.length > 0).join(' ')
}
