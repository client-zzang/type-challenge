type UpperMap = {
  a: 'A', b: 'B', c: 'C', d: 'D', e: 'E', f: 'F', g: 'G',
  h: 'H', i: 'I', j: 'J', k: 'K', l: 'L', m: 'M', n: 'N',
  o: 'O', p: 'P', q: 'Q', r: 'R', s: 'S', t: 'T', u: 'U',
  v: 'V', w: 'W', x: 'X', y: 'Y', z: 'Z'
}

type MyUppercase<T extends string, Result extends string = ''> =
  T extends `${infer F}${infer R}`
    ? MyUppercase<R, `${Result}${F extends keyof UpperMap ? UpperMap[F] : F}`>
    : Result

/* _____________ Test Cases _____________ */
import type { Equal, Expect } from '@type-challenges/utils'

type cases = [
  Expect<Equal<MyUppercase<'a'>, 'A'>>,
  Expect<Equal<MyUppercase<'Z'>, 'Z'>>,
  Expect<Equal<MyUppercase<'A z h yy 😃cda\n\t  a   '>, 'A Z H YY 😃CDA\n\t  A   '>>,
]
