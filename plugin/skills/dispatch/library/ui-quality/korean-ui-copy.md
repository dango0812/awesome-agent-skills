# Korean UI copy

How to write Korean interface text that keeps one register everywhere, tells people what happened and what to do, attaches particles correctly to variables, and follows the standard spacing, number and date rules.

Keywords: korean ui copy, korean ux writing, register, honorifics, particles, josa, error message, button label, progress label, spacing, intl.datetimeformat, 한국어 문구, ux 라이팅, 합니다체, 해요체, 하십시오체, 에러 메시지, 버튼 문구, 맞춤법, 띄어쓰기, 조사, 존댓말, 번역투, 날짜 표기, 문구 통일

## When to open this

- You are writing or reviewing Korean strings for buttons, errors, toasts, empty states, progress lines or screen-reader text.
- A screen mixes "저장했습니다" with "다시 시도해 주세요", or progress labels come in three shapes.
- A string puts a particle after a variable, such as `${name}이 초대했습니다` or `${count}개를`.
- You are formatting dates, times, counts or money for Korean readers.

General UX copy rules (structure of errors, empty states, confirmations, voice by situation) are in [ux-copy.md](ux-copy.md). Message formats, plurals and locale formatting across languages are in [i18n-and-rtl.md](i18n-and-rtl.md). Translationese patterns in Korean prose are in [../plain-writing/multilingual-editing.md](../plain-writing/multilingual-editing.md). This file covers what is specific to Korean product text.

## Pick one register and write it down

Korean marks politeness in the sentence ending. A product needs one choice, written in the project's copy rules or design doc, and applied to every string.

| | 하십시오체 (합쇼체, often called 합니다체) | 해요체 |
|---|---|---|
| Statement | 저장했습니다. | 저장했어요. |
| Question | 삭제하시겠습니까? | 삭제할까요? |
| Request | 연결을 확인해 주십시오. | 연결을 확인해 주세요. |
| Progress | 저장하는 중입니다… | 저장하는 중이에요… |
| Empty state | 아직 저장한 문제가 없습니다. | 아직 저장한 문제가 없어요. |
| Feel | Formal, institutional | Polite and friendly |

- Toss's public UX guide for Apps in Toss says every string in the product is written in 해요체, whatever the situation. That is a product decision worth copying in spirit: one register, no exceptions by screen.
- `-세요` is a 해요체 ending. In a 하십시오체 product the request form is `-십시오` ("다시 시도해 주십시오"). Many Korean products pair `-습니다` statements with `-세요` requests on purpose. That pairing is fine only when the copy rules say so. Otherwise it reads as a slip.
- The register covers every source of text, not only JSX. Check toasts, `aria-live` and `sr-only` text, validation messages in zod or form schemas, error strings returned from Server Actions, strings thrown in client utilities that end up on screen, email templates and push notifications.
- Plain style (`-다`, 해라체) belongs to documents and headings, not to messages addressed to the user. A heading like "학습 기록" is a noun phrase and needs no ending.

## Buttons

- Short, and one grammatical form for the whole product. Korean products commonly use a Sino-Korean noun ("저장", "삭제", "확인") or a `-기` form ("시작하기", "다시 풀기"). Pick one per product and do not mix "저장" with "삭제하기" in one dialog.
- The label names the result. A delete dialog's buttons are "삭제" and "취소", not "확인" and "취소". Toss's guide uses "닫기" instead of "취소" where "취소" could be read as cancelling the task itself.
- Keep the button and the message in step. A message ending "다시 눌러 주세요" needs a button the user can see and press.

## Error messages

Say what happened, then what the user can do. The general structure is in [ux-copy.md](ux-copy.md). Korean adds one trap.

- Do not phrase the user's next action as if the app does it. "연결에 실패했습니다. 다시 시도합니다." reads as "the app will retry now". If the app does not retry on its own, write the request: "연결에 실패했습니다. 연결을 확인한 뒤 다시 시도해 주십시오." If it does retry, say when: "연결이 끊겼어요. 10초 뒤에 다시 연결할게요." (only with a real timer behind it).
- Name the thing in the user's words: "사진이 너무 커요. 10MB 이하로 올려 주세요." rather than "파일 업로드 오류가 발생했습니다."
- Codes are for support, after the message: "오류 코드 a1b2c3". Never the code alone.
- Prefer a positive way out when one exists. Toss's guide turns "안 돼요, 없어요" into "~하면 할 수 있어요", and keeps a plain negative where a policy really blocks the action, with the reason.

| Avoid | 하십시오체 | 해요체 |
|---|---|---|
| 오류가 발생했습니다. | 저장하지 못했습니다. 잠시 후 다시 저장해 주십시오. | 저장하지 못했어요. 잠시 후 다시 저장해 주세요. |
| 다시 시도합니다. | 다시 시도해 주십시오. | 다시 시도해 주세요. |
| 유효하지 않은 이메일입니다. | 이메일 주소 형식을 확인해 주십시오. | 이메일 주소 형식을 확인해 주세요. |
| 세션이 만료되었습니다. | 로그인 시간이 지났습니다. 다시 로그인해 주십시오. | 로그인 시간이 지났어요. 다시 로그인해 주세요. |

## Progress, status and count labels

Pick one shape for each kind of label and use it on every screen.

| Kind | Pick one | Do not mix with |
|---|---|---|
| In progress | "저장 중…" (noun + 중) for short labels, or "저장하는 중입니다…" / "저장하는 중이에요…" for full sentences | "여는 중…" on one screen and "저장하는 중입니다…" on the next |
| Done | "저장했습니다" / "저장했어요" (active) | "저장되었습니다" next to "삭제했습니다" |
| Count of total | "3/10" or "10문제 중 3번째" | both forms in one flow |
| Remaining | "7문제 남음" or "남은 문제 7개" | both |

- Toss's guide prefers the active "했어요" over "됐어요", and writes "돼요" rather than "되어요" to save space. Follow the project's choice for 되어/돼 and keep it.
- The ellipsis is one form across the product. The 한글 맞춤법 punctuation rules give six dots as the base form of 줄임표 and allow three, and allow them low on the line, so "…" and "..." are both correct. [ux-copy.md](ux-copy.md) defaults to the single character `…`.
- Screen-reader text uses the same register and wording as the visible label, announced once. A live region that says "저장 중입니다" under a visible "저장 중…" is two voices.

## Particles next to variables

Several particles change with the last sound of the word before them.

| Pair | After a final consonant (받침) | After a vowel |
|---|---|---|
| 은/는 | 책은 | 사과는 |
| 이/가 | 책이 | 사과가 |
| 을/를 | 책을 | 사과를 |
| 과/와 | 책과 | 사과와 |
| 으로/로 | 집으로 | 학교로, and 서울로 (ㄹ takes 로) |
| 이에요/예요 | 수진이에요 | 민수예요, but always 아니에요 |

A template like `${name}가 초대했습니다` is wrong for every name ending in a consonant. Fix it in this order.

1. Rephrase so no particle touches the variable. Use a label and value ("초대한 사람: {name}"), put the variable at the end, or follow it with a fixed noun ("{name} 님이 초대했습니다", "{title} 문제를 삭제할까요?"). This works for every value, including English names and codes.
2. When the sentence must flow, pick the particle in code. Toss's `es-hangul` library has `josa(word, '을/를')`. A small helper is enough when you do not want the dependency.
3. Only as a fallback write both forms, `{name}(이)가`. It reads as a form letter, so keep it out of headings and buttons.

```ts
// Reading of the last digit: 영 일 이 삼 사 오 육 칠 팔 구
const DIGIT_ENDING = ['batchim', 'rieul', 'open', 'batchim', 'open', 'open', 'batchim', 'rieul', 'rieul', 'open'] as const

type Ending = 'batchim' | 'rieul' | 'open' | 'unknown'

function lastSound(word: string): Ending {
  const ch = word.trim().slice(-1)
  const code = ch.charCodeAt(0)
  if (code >= 0xac00 && code <= 0xd7a3) {
    const jong = (code - 0xac00) % 28 // 0 is no final consonant, 8 is ㄹ
    return jong === 0 ? 'open' : jong === 8 ? 'rieul' : 'batchim'
  }
  if (ch >= '0' && ch <= '9') return DIGIT_ENDING[Number(ch)]
  return 'unknown' // Latin letters, symbols, empty string
}

const PARTICLES = {
  '은/는': ['은', '는', '(은)는'],
  '이/가': ['이', '가', '(이)가'],
  '을/를': ['을', '를', '(을)를'],
  '과/와': ['과', '와', '(과)와'],
  '으로/로': ['으로', '로', '(으)로'],
  '이에요/예요': ['이에요', '예요', '(이)에요'],
} as const

export function withParticle(word: string, pair: keyof typeof PARTICLES): string {
  const [afterBatchim, afterOpen, fallback] = PARTICLES[pair]
  const sound = lastSound(word)
  if (sound === 'unknown') return word + fallback
  if (pair === '으로/로') return word + (sound === 'batchim' ? afterBatchim : afterOpen)
  return word + (sound === 'open' ? afterOpen : afterBatchim)
}
// withParticle('사과', '을/를') gives 사과를, withParticle('서울', '으로/로') gives 서울로,
// withParticle('10', '을/를') gives 10을, withParticle('API', '을/를') gives API(을)를
```

- Numbers read by their last digit. 10, 100 and 1000 read 십, 백, 천, all ending in a consonant other than ㄹ, the same class as 0 (영), so the last-digit table holds for whole numbers.
- A count usually has a unit after it ("3개", "10문제"), and the particle follows the unit, so write the unit into the template and the particle is fixed: "`${n}개를`".
- Latin words and acronyms depend on how people say them (API is 에이피아이). The helper returns the fallback. Rephrase instead.
- With an i18n library, keep the particle logic in one formatter that the messages call, not in each component.

## Spacing that often goes wrong

The rules are in 한글 맞춤법 chapter 5 (띄어쓰기), articles 41 to 47, on korean.go.kr. When unsure whether something is one word, look it up in 표준국어대사전 (stdict.korean.go.kr) rather than guessing.

| Rule | Article | UI examples |
|---|---|---|
| Particles attach to the word before | 41 | 파일을, 오늘까지, 저장만 |
| Dependent nouns stand apart | 42 | 저장할 수 있습니다, 확인할 것, 가입한 지 3일, 아는 만큼, 업로드하는 중 |
| Unit nouns stand apart, but may attach to Arabic numerals | 43 | 한 개, 세 문제, but 3개, 10문제, 2단계 |
| Large numbers break at 만 | 44 | 12억 3456만 7898 |
| Auxiliary verbs stand apart by rule, attaching is allowed | 47 | 시도해 주세요 (rule), 시도해주세요 (allowed). Pick one for the product. |

Cases that come up in product text:

- 중 after an action is a dependent noun: "저장 중", "확인하는 중". A few compounds are one word in the dictionary ("그중", "부재중"), so check before joining.
- 때 is a noun and stands apart: "로그인할 때". "그때" and "이때" are single words.
- Noun plus 하다 is one verb: "로그인하세요", "삭제했습니다", "다운로드할 수 있어요". Not "로그인 하세요".
- 안 and 못 before a verb stand apart: "저장이 안 돼요", "열 수 없어요". "안되다" written as one word is a different verb (to go badly, or to feel sorry for someone).
- 데 as a dependent noun stands apart ("가는 데 3분"); the ending `-는데` attaches ("저장했는데 안 보여요").
- 되/돼: 돼 is the short form of 되어, so "돼요", "됐어요", "안 돼요". "되요" is wrong.

## Numbers, units, dates and times

Use `Intl` with `ko-KR` and an explicit time zone. Output from Node 24:

```ts
const d = new Date('2026-12-12T06:05:00Z')
const tz = { timeZone: 'Asia/Seoul' } as const
new Intl.DateTimeFormat('ko-KR', tz).format(d)                                        // 2026. 12. 12.
new Intl.DateTimeFormat('ko-KR', { ...tz, dateStyle: 'long' }).format(d)              // 2026년 12월 12일
new Intl.DateTimeFormat('ko-KR', { ...tz, dateStyle: 'full' }).format(d)              // 2026년 12월 12일 토요일
new Intl.DateTimeFormat('ko-KR', { ...tz, timeStyle: 'short' }).format(d)             // 오후 3:05
new Intl.DateTimeFormat('ko-KR', { ...tz, month: 'long', day: 'numeric', weekday: 'short' }).format(d) // 12월 12일 (토)
new Intl.RelativeTimeFormat('ko', { numeric: 'auto' }).format(-1, 'day')              // 어제
new Intl.NumberFormat('ko-KR').format(1234567)                                        // 1,234,567
new Intl.NumberFormat('ko-KR', { notation: 'compact' }).format(12345)                 // 1.2만
new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' }).format(15000)   // ₩15,000
new Intl.ListFormat('ko', { type: 'conjunction' }).format(['사과', '배', '감'])        // 사과, 배 및 감
```

- The numeric date "2026. 12. 12." follows the 한글 맞춤법 punctuation rule for dates in Arabic numerals, with a period after the day too. Do not drop the last period by hand.
- "오후 3:05" uses the colon the punctuation rules give for hours and minutes. Use one clock style (12-hour with 오전/오후, or 24-hour) across the product.
- Ranges use the tilde: "9월 15일~9월 25일".
- Money in Korean UI is usually written with 원 ("15,000원"). `Intl` gives "₩15,000". Pick one, and if you choose 원, format the number with `Intl.NumberFormat('ko-KR')` and append the unit in one helper.
- `Intl.ListFormat` joins with 및, which is formal. In a 해요체 product, rephrase lists in running text or use a comma list.
- Korean has no plural inflection (`Intl.PluralRules('ko')` returns `other` for every number), so do not add 들 to counted nouns: "파일 3개", not "파일들 3개".

## Plain words, not internal names

- Name things by what the user sees, not by the data model. "묶음", "세트", "블록" or "세션" mean something to the team, not to the user. "이번 10문제", "오늘 푼 문제", "로그인 시간" do.
- Break up Sino-Korean noun stacks. Toss's guide warns against `{명사} + {명사}` strings and turns them into verbs. For example, "비밀번호 재설정 요청 완료" reads better as "비밀번호를 바꿨어요".
- Avoid translationese in product text: "성공적으로 저장되었습니다" (from "successfully saved") is "저장했습니다". "~하는 것이 가능합니다" is "~할 수 있습니다". The full pattern list is in [../plain-writing/multilingual-editing.md](../plain-writing/multilingual-editing.md).
- Avoid slang and colloquial verbs in instructions. "속도를 잽니다" reads casual next to formal text; "속도를 측정합니다" or "속도를 확인합니다" matches the register.

## Honorifics

- Honor the user, not objects. "주문하신 상품이 품절이세요" puts 시 on the product; write "주문하신 상품이 품절됐어요".
- Do not stack polite forms. Toss's guide avoids "~시겠어요?", "~께" and "계시다" in favor of plain polite forms ("있다", "묻다", "에게"), allowing "~시나요?" questions only in limited cases.
- Apply the honorific 시 to the user's actions the same way everywhere. "저장하셨습니다" on one screen and "저장했습니다" on the next is a register change.
- Use 님 after a user's name consistently, or never. Do not address the user as 당신.

## Grep checklist

Run these over the source (adjust the path and the quote characters to the codebase). Each hit is a candidate, not a verdict.

```bash
# 해요체 endings in a 하십시오체 product
rg -n "\p{Hangul}(요|세요)[.!?…]*['\"\`]" src
# 하십시오체 endings in a 해요체 product
rg -n "(니다|니까|십시오)[.!?…]*['\"\`]" src
# The app "retrying" on the user's behalf
rg -n "다시 시도합니다|재시도합니다" src
# Particles glued to an interpolation
rg -n "\}(은|는|이|가|을|를|과|와|으로|로|이에요|예요)[ .,!?'\"\`]" src
# Mixed progress shapes and ellipses
rg -n "중(\.\.\.|…)|중입니다|중이에요" src
# Spacing slips
rg -n "되요|안돼요|로그인 하|할수 |할때 " src
```

## Check

- [ ] The register is written down, and every string (toasts, schema messages, Server Action errors, screen-reader text) uses it.
- [ ] No 해요체 ending in a 하십시오체 product or the reverse, unless the copy rules define the pairing.
- [ ] Buttons use one grammatical form and name the result of the action.
- [ ] Errors say what happened and what the user does, and nothing says the app will retry unless it does.
- [ ] Progress, done, count and remaining labels each have one shape across screens.
- [ ] No particle is glued to a variable, or a tested helper picks it.
- [ ] Spacing follows 한글 맞춤법 articles 41 to 47, and the product has one choice for auxiliary verbs (시도해 주세요 or 시도해주세요).
- [ ] Dates, times, numbers and money come from `Intl` with `ko-KR` and `Asia/Seoul`, in one style per kind.
- [ ] No internal names, noun stacks or translationese in user-facing text.
- [ ] Honorific 시 goes on the user's actions only, used the same way everywhere.

## Related

- [ux-copy.md](ux-copy.md), button, error and empty state copy, the structure each message follows in any language.
- [i18n-and-rtl.md](i18n-and-rtl.md), message formats and locale formatting, where Korean strings live and how variables enter them.
- [../plain-writing/multilingual-editing.md](../plain-writing/multilingual-editing.md), 번역투 and register in prose, the Korean translationese catalog.
- [frontend-forms-engineering.md](frontend-forms-engineering.md), validation messages, where schema and Server Action errors are written.
- [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md), live regions, announcing status text once.
- [typography.md](typography.md), korean type and line breaking, fonts and `word-break` for Hangul.
