# `src/types.ts` の詳細設計

[全体設計](../docs/quiz-design.md)

以下の型をエクスポートする。実行時の値や関数は置かず、ほかのファイルに依存しない。

```ts
export type Result = 'correct' | 'wrong' | 'skipped'
export type Random = () => number // 0 以上 1 未満
export type Source = {
  year: string; exam: string; section: string;
  number: number; url: string; adapted: boolean
}
export type Question = {
  id: string; prompt: string; answer: string; reading: string;
  input: string; hint: string; explanation: string; source: Source
}
export type Entry = { id: string; status: Result }
export type Session = {
  all: readonly Question[]; queue: readonly Question[];
  index: number; entries: readonly Entry[]
}
export type QuizState =
  | (Session & { phase: 'question'; item: Question; pos: number;
      candidates: readonly string[]; token: symbol })
  | (Session & { phase: 'result'; item: Question; status: Result })
  | (Session & { phase: 'summary' })
```
