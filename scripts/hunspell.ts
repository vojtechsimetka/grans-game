/**
 * Expands a Hunspell dictionary into a plain list of words, including inflected forms
 * (kočka -> kočky, kočce, ...). It covers what the Czech and German dictionaries need for
 * a word game. Compounding rules are ignored on purpose.
 */
interface Rule {
  strip: string
  add: string
  flags: string
  condition: RegExp
}

interface AffixClass {
  prefix: boolean
  cross: boolean
  rules: Rule[]
}

interface Options {
  /** Lower-case capitalised entries instead of skipping them as names (German nouns) */
  capitalised: boolean
  minLength: number
  maxLength: number
}

export function expandDictionary(aff: string, dic: string, options: Options): Set<string> {
  const classes = new Map<string, AffixClass>()
  const special: Record<string, string> = {}

  for (const line of aff.split('\n')) {
    const [kind, flag, a, b, c] = line.trim().split(/\s+/)
    if (kind === 'PFX' || kind === 'SFX') {
      const affix = classes.get(flag)
      if (!affix || c === undefined) {
        // The header line, for example "SFX P Y 139"
        if (!affix) classes.set(flag, { prefix: kind === 'PFX', cross: a === 'Y', rules: [] })
        continue
      }
      const [add, flags = ''] = b.split('/')
      affix.rules.push({
        strip: a === '0' ? '' : a,
        add: add === '0' ? '' : add,
        flags,
        condition: new RegExp(affix.prefix ? `^${c}` : `${c}$`, 'u'),
      })
    } else if (flag?.length === 1) {
      special[kind] = flag
    }
  }

  const unusable = ['FORBIDDENWORD', 'NOSUGGEST', 'ONLYINCOMPOUND']
    .map((name) => special[name])
    .filter(Boolean)
  const isUnusable = (flags: string) => unusable.some((flag) => flags.includes(flag))
  const needsAffix = special['NEEDAFFIX']
  const circumfix = special['CIRCUMFIX']

  const words = new Set<string>()
  const shape = options.capitalised ? /^\p{L}\p{Ll}+$/u : /^\p{Ll}+$/u

  function add(word: string) {
    if (word.length < options.minLength || word.length > options.maxLength) return
    if (shape.test(word)) words.add(word.toLowerCase())
  }

  function apply(word: string, rule: Rule, prefix: boolean): string | undefined {
    if (!rule.condition.test(word)) return
    if (prefix) {
      return word.startsWith(rule.strip) ? rule.add + word.slice(rule.strip.length) : undefined
    }
    if (!word.endsWith(rule.strip)) return
    return word.slice(0, word.length - rule.strip.length) + rule.add
  }

  function addPrefixed(word: string, flags: string, needsCircumfix: boolean) {
    for (const flag of flags) {
      const affix = classes.get(flag)
      if (!affix?.prefix || !affix.cross) continue
      for (const rule of affix.rules) {
        if (isUnusable(rule.flags)) continue
        if (Boolean(circumfix && rule.flags.includes(circumfix)) !== needsCircumfix) continue
        const result = apply(word, rule, true)
        if (result) add(result)
      }
    }
  }

  function addSuffixed(word: string, flags: string, stemFlags: string, depth: number) {
    for (const flag of flags) {
      const affix = classes.get(flag)
      if (!affix || affix.prefix) continue
      for (const rule of affix.rules) {
        if (isUnusable(rule.flags)) continue
        const result = apply(word, rule, false)
        if (!result) continue
        const half = Boolean(circumfix && rule.flags.includes(circumfix))
        if (!half && !(needsAffix && rule.flags.includes(needsAffix))) add(result)
        addPrefixed(result, (affix.cross ? stemFlags : '') + rule.flags, half)
        if (depth === 0 && rule.flags) addSuffixed(result, rule.flags, stemFlags, 1)
      }
    }
  }

  for (const line of dic.split('\n').slice(1)) {
    if (!line || line.startsWith('\t') || line.startsWith('#')) continue
    const [word, flags = ''] = line.trim().split('/')
    if (!shape.test(word) || isUnusable(flags)) continue
    if (!(needsAffix && flags.includes(needsAffix))) add(word)
    addPrefixed(word, flags, false)
    addSuffixed(word, flags, flags, 0)
  }

  return words
}
