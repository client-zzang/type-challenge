/*
  35045 - Longest Common Prefix
  -------
  by Tom Cleary (@thomcleary) #medium

  ### Question

  ### Longest Common Prefix

  Write a type, `LongestCommonPrefix` that returns the longest common prefix string amongst a tuple of strings.

  If there is no common prefix, return an empty string `""`.

  ```ts
  type Common = LongestCommonPrefix<["flower", "flow", "flight"]>
  //   ?^ "fl"

  type Uncommon = LongestCommonPrefix<["dog", "racecar", "race"]>
  //   ?^ ""
  ```
  Inspired by [LeetCode 14. Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/description/)

  > View on GitHub: https://tsch.js.org/35045
*/

/* _____________ Your Code Here _____________ */
type LongestCommonPrefix<T extends string[], Prev extends string = ''> =
  T[0] extends `${Prev}${infer C}${string}`
    ? [T[number]] extends [`${Prev}${C}${string}`]
      ? LongestCommonPrefix<T, `${Prev}${C}`> // Prev와 C를 넘기면서 재귀
      : Prev
    : Prev


type a = LongestCommonPrefix<['flower', 'flow', 'flight']>
/* _____________ Test Cases _____________ */
import type { Equal, Expect } from '@type-challenges/utils'

type cases = [
  Expect<Equal<LongestCommonPrefix<['flower', 'flow', 'flight']>, 'fl'>>,
  Expect<Equal<LongestCommonPrefix<['dog', 'racecar', 'race']>, ''>>,
  Expect<Equal<LongestCommonPrefix<['', '', '']>, ''>>,
  Expect<Equal<LongestCommonPrefix<['a', '', '']>, ''>>,
  Expect<Equal<LongestCommonPrefix<['', 'a', '']>, ''>>,
  Expect<Equal<LongestCommonPrefix<['', '', 'a']>, ''>>,
  Expect<Equal<LongestCommonPrefix<['a', 'a', '']>, ''>>,
  Expect<Equal<LongestCommonPrefix<['a', '', 'a']>, ''>>,
  Expect<Equal<LongestCommonPrefix<['', 'a', 'a']>, ''>>,
  Expect<Equal<LongestCommonPrefix<['a', 'a', 'a']>, 'a'>>,
  Expect<Equal<LongestCommonPrefix<['abc', 'abcd', 'abcde']>, 'abc'>>,
  Expect<Equal<LongestCommonPrefix<[' ', ' ', ' ']>, ' '>>,
  Expect<Equal<LongestCommonPrefix<['type-challenges', 'type-hero', 'typescript']>, 'type'>>,
]

/* _____________ Further Steps _____________ */
/*
  > Share your solutions: https://tsch.js.org/35045/answer
  > View solutions: https://tsch.js.org/35045/solutions
  > More Challenges: https://tsch.js.org
*/

/*
접근
1. 유니온으로 풀어보기 : 답이 공백이 아닌 케이스는 모두 틀림

// 튜플(첫번째값 빼고) -> 유니온
type GetUnionExcludeFirst<T extends string[], U extends string = never> = T extends [infer F extends string, ...infer R extends string[]]
  ? GetUnionExcludeFirst<R, U | F>
  : Exclude<U, T[0]>

// 하나라도 ''이면 답은 ''
// 첫 번째 문자를 재귀로 돌며 확인
type LongestCommonPrefix<T extends string[], Prev extends string = '', U = GetUnionExcludeFirst<T>> = T[0] extends `${infer F}${string}` <<< 여기서 재귀를 돌아도 항상 첫번째 문자 F만 꺼내게 되는 문제
    ? U extends U
      ? U extends `${F}${string}`
        ? LongestCommonPrefix<T, `${Prev}${F}`, U>
        : Prev
      : never
    : Prev
*/

/*
배운 점
U가 유니온일때 
1. U extends 'a' | 'b' => 유니온 인자 하나하나씩 비교 => U의 개수만큼 비교
- 'a' extends 'a' | 'b' : true
- 'c' extends 'a' | 'b' : false
=> U extends 'a' | 'b' = true | false

2. [U] extends ['a' | 'b'] => U를 통째고 1번 비교
- 'a' | 'c' extends 'a' | 'b' : false

"유니온을 통째로 검사하고 싶으면 양쪽을 []로 감싼다."
*/
