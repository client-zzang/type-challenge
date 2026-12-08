/*
  35252 - IsAlphabet
  -------
  by Kanon (@ysknsid25) #medium

  ### Question

  Determine if the given letter is an alphabet.

  > View on GitHub: https://tsch.js.org/35252
*/

/* _____________ Your Code Here _____________ */

type IsAlphabet<S extends string> = Uppercase<S> extends Lowercase<S>
  ? false
  : true
  
/* _____________ Test Cases _____________ */
import type { Equal, Expect } from '@type-challenges/utils'

type cases = [
  Expect<Equal<IsAlphabet<'A'>, true>>,
  Expect<Equal<IsAlphabet<'z'>, true>>,
  Expect<Equal<IsAlphabet<'9'>, false>>,
  Expect<Equal<IsAlphabet<'!'>, false>>,
  Expect<Equal<IsAlphabet<'😂'>, false>>,
  Expect<Equal<IsAlphabet<''>, false>>,
]

/* _____________ Further Steps _____________ */
/*
  > Share your solutions: https://tsch.js.org/35252/answer
  > View solutions: https://tsch.js.org/35252/solutions
  > More Challenges: https://tsch.js.org
*/

/*
접근
1. 특수문자는 어떻게 거르지?
type IsAlphabet<S extends string> = S extends '' | `${number}`
  ? false
  : true

2. (AI 힌트) 대소문자 변환 비교 - 서로 같으면 알파벳이 아닌 것
type IsAlphabet<S extends string> = Uppercase<S> extends Lowercase<S>
  ? false
  : true

*/
