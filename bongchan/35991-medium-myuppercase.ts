/*
  35991 - MyUppercase
  -------
  by NaNix (@fusheng33) #medium

  ### Question

  Implement `Uppercase<T>`, convert all letter to uppercase

  > View on GitHub: https://tsch.js.org/35991
*/

// 🚀 시작: 2026-12-06 17:27
// ✅ 종료: 2026-12-06 17:34
// 🥺 정답 확인 여부: X

/*
  🤔 접근
    🔴 접근 1.
      🔵 1-1. 객체 타입의 알파벳 치환

        type ToUppercase = {
          a: 'A';
          b: 'B';
          c: 'C';
          d: 'D';
          e: 'E';
          f: 'F';
          g: 'G';
          h: 'H';
          i: 'I';
          j: 'J';
          k: 'K';
          l: 'L';
          m: 'M';
          n: 'N';
          o: 'O';
          p: 'P';
          q: 'q';
          r: 'R';
          s: 'S';
          t: 'T';
          u: 'U';
          v: 'V';
          w: 'W';
          x: 'X';
          y: 'Y';
          z: 'Z';
        };

        type SmallLetter = keyof ToUppercase;

        type MyUppercase<T extends string> = T extends `${infer Head}${infer Tail}`
          ? Head extends SmallLetter
            ? `${ToUppercase[Head]}${MyUppercase<Tail>}`
            : `${Head}${MyUppercase<Tail>}`
          : '';

  😆 배움
    - 

*/

/* _____________ Your Code Here _____________ */

type ToUppercase = {
  a: 'A';
  b: 'B';
  c: 'C';
  d: 'D';
  e: 'E';
  f: 'F';
  g: 'G';
  h: 'H';
  i: 'I';
  j: 'J';
  k: 'K';
  l: 'L';
  m: 'M';
  n: 'N';
  o: 'O';
  p: 'P';
  q: 'q';
  r: 'R';
  s: 'S';
  t: 'T';
  u: 'U';
  v: 'V';
  w: 'W';
  x: 'X';
  y: 'Y';
  z: 'Z';
};

type SmallLetter = keyof ToUppercase;

type MyUppercase<T extends string> = T extends `${infer Head}${infer Tail}`
  ? Head extends SmallLetter
    ? `${ToUppercase[Head]}${MyUppercase<Tail>}`
    : `${Head}${MyUppercase<Tail>}`
  : '';

/* _____________ Test Cases _____________ */
import type { Equal, Expect } from '@type-challenges/utils';

type cases = [
  Expect<Equal<MyUppercase<'a'>, 'A'>>,
  Expect<Equal<MyUppercase<'Z'>, 'Z'>>,
  Expect<
    Equal<MyUppercase<'A z h yy 😃cda\n\t  a   '>, 'A Z H YY 😃CDA\n\t  A   '>
  >,
];

/* _____________ Further Steps _____________ */
/*
  > Share your solutions: https://tsch.js.org/35991/answer
  > View solutions: https://tsch.js.org/35991/solutions
  > More Challenges: https://tsch.js.org
*/
