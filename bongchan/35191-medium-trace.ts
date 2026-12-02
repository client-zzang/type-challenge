/*
  35191 - Trace
  -------
  by csharpython (@csharpython) #medium

  ### Question

  The trace of a square matrix is the sum of the elements on its main diagonal.
  However, it's difficult to calculate the sum with type system.
  To make things simple, let's return the elements on the main diagonal with union type.


  For example:

  ```ts
  type Arr = [
    [1,2],
    [3,4]
  ]
  type Test = Trace<Arr> // expected to be 1 | 4
  ```

  > View on GitHub: https://tsch.js.org/35191
*/

// 🚀 시작: 2026-12-02 23:48
// ✅ 종료: 2026-12-02 23:53
// 🥺 정답 확인 여부: X

/*
  🤔 접근
    🔴 접근 1.
      🔵 1-1. 반복 횟수를 의미하는 제네릭 I 타입 활용

        type Trace<T extends any[][], I extends unknown[] = [], R = never> = T extends [
          infer Head extends any[],
          ...infer Rest extends any[][],
        ]
          ? Trace<Rest, [...I, 1], R | Head[I['length']]>
          : R;

  😆 배움
    - 다른 풀이

      type Trace<T extends any[][]> = {
        [P in keyof T]: T[P][P & keyof T[P]];
      }[number];

*/

/* _____________ Your Code Here _____________ */

type Trace<T extends any[][], I extends unknown[] = [], R = never> = T extends [
  infer Head extends any[],
  ...infer Rest extends any[][],
]
  ? Trace<Rest, [...I, 1], R | Head[I['length']]>
  : R;

/* _____________ Test Cases _____________ */
import type { Equal, Expect } from '@type-challenges/utils';

type cases = [
  Expect<Equal<Trace<[[1, 2], [3, 4]]>, 1 | 4>>,
  Expect<Equal<Trace<[[0, 1, 1], [2, 0, 2], [3, 3, 0]]>, 0>>,
  Expect<
    Equal<
      Trace<[['a', 'b', ''], ['c', '', ''], ['d', 'e', 'f']]>,
      'a' | '' | 'f'
    >
  >,
];

/* _____________ Further Steps _____________ */
/*
  > Share your solutions: https://tsch.js.org/35191/answer
  > View solutions: https://tsch.js.org/35191/solutions
  > More Challenges: https://tsch.js.org
*/
