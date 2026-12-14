export const pickDataProps = (props: Record<string, unknown> = {}) => {
  const results: Record<string, unknown> = {}

  for (const key in props) {
    if (key.startsWith('data-')) {
      results[key] = props[key]
    }
  }

  return results
}
