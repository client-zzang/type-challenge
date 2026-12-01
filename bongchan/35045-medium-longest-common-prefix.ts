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

// 🚀 시작: 2026-12-01 23:12
// ✅ 종료: 2026-12-01 23:34
// 🥺 정답 확인 여부: O

/*
  🤔 접근
    🔴 접근 1. 🤖 (AI 힌트 받음)
      🔵 1-1. 모든 문자열이 S로 시작하는지 검사하기

        type AllStartWith<
          T extends string[],
          S extends string,
        > = T[number] extends `${S}${string}` ? true : false;

      🔵 1-2. 첫 문자열에서 P 다음 글자 꺼내기
        
        type NextChar<
          T extends string[],
          P extends string,
        > = T[0] extends `${P}${infer C}${string}` ? C : never;

      🔵 1-3. 모두 동일한 문자로 시작하는지 확인하여 재귀

        type LongestCommonPrefix<T extends string[], P extends string = ''> = [
          NextChar<T, P>,
        ] extends [never]
          ? P
          : AllStartWith<T, `${P}${NextChar<T, P>}`> extends true
            ? LongestCommonPrefix<T, `${P}${NextChar<T, P>}`>
            : P;

  😆 배움
    - 

*/

/* _____________ Your Code Here _____________ */

type AllStartWith<
  T extends string[],
  S extends string,
> = T[number] extends `${S}${string}` ? true : false;

type NextChar<
  T extends string[],
  P extends string,
> = T[0] extends `${P}${infer C}${string}` ? C : never;

type LongestCommonPrefix<T extends string[], P extends string = ''> = [
  NextChar<T, P>,
] extends [never]
  ? P
  : AllStartWith<T, `${P}${NextChar<T, P>}`> extends true
    ? LongestCommonPrefix<T, `${P}${NextChar<T, P>}`>
    : P;

/* _____________ Test Cases _____________ */
import type { Equal, Expect } from '@type-challenges/utils';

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
  Expect<
    Equal<
      LongestCommonPrefix<['type-challenges', 'type-hero', 'typescript']>,
      'type'
    >
  >,
];

/* _____________ Further Steps _____________ */
/*
  > Share your solutions: https://tsch.js.org/35045/answer
  > View solutions: https://tsch.js.org/35045/solutions
  > More Challenges: https://tsch.js.org
*/
