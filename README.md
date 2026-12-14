# 객체지향으로 개선한 포트폴리오

1차 과제로 만든 포트폴리오의 **프로젝트 목록**을 JavaScript 객체로 다시 설계하고, 태그 필터를 추가했습니다.

- 실행 페이지: https://adonnno.github.io/portfolio-oop/
- 동작 확인 결과표: https://adonnno.github.io/portfolio-oop/test.html
- 1차 저장소: https://github.com/Adonnno/Adonnno.github.io
- 개선 전 코드: [`v1-before` 태그](https://github.com/Adonnno/portfolio-oop/tree/v1-before)
- 개선 전후 비교: [v1-before...main](https://github.com/Adonnno/portfolio-oop/compare/v1-before...main)

## 실행 방법

설치할 것은 없습니다. 위의 실행 페이지를 열거나, 저장소를 내려받아 브라우저로 파일을 엽니다.

- `index.html`: 포트폴리오 페이지
- `test.html`: 동작 확인 결과표

## 1. 무엇을 왜 개선했는가

| | 이전 | 개선 후 |
|---|---|---|
| 프로젝트 내용의 위치 | 영어는 `index.html`, 한국어는 `scripts.js` | `js/data.js` 한 곳 |
| 새 프로젝트 추가 | HTML 블록을 복사하고 양쪽의 키를 맞춤 | 배열에 항목 하나 추가 |
| 번역 누락 | 오류 없이 영어로 표시됨 | 등록을 거부하고 콘솔에 이유를 남김 |
| 태그 | 보여 주기만 하는 글자 | 눌러서 프로젝트를 고를 수 있음 |

## 2. 객체의 책임과 협력

| 객체 | 책임 | 지키는 규칙 |
|---|---|---|
| `PortfolioItem` | 프로젝트 하나의 정보를 보관 | id가 있어야 하고, 모든 문구는 한국어와 영어가 둘 다 있어야 함 |
| `ItemCollection` | 원본 목록을 보관 | 같은 id는 거부, 목록은 복사본으로만 제공 |
| `TagFilter` | 선택된 태그를 기억하고 항목을 고름 | 없는 태그는 거부하고 기존 선택을 유지 |
| `ItemListView` | 카드와 태그 버튼을 화면에 표시 | 데이터를 바꾸거나 고르지 않음 |

`scripts.js`는 이 객체들을 만들고 연결합니다. 태그를 누르면 다음 순서로 동작합니다.

```mermaid
sequenceDiagram
  participant V as ItemListView
  participant S as scripts.js
  participant F as TagFilter
  participant C as ItemCollection
  participant I as PortfolioItem
  V->>S: 태그 버튼이 눌림
  S->>F: select(tag)
  S->>C: all()
  C-->>S: 목록의 복사본
  S->>F: apply(목록)
  F->>I: hasTag(tag)
  F-->>S: 고른 항목
  S->>V: renderItems(고른 항목)
```

### 적용한 객체지향 개념

- **캡슐화:** 상태를 `#` private 필드에 두고 메서드로만 다룹니다.
- **단일 책임:** 보관, 선택, 표시를 서로 다른 클래스가 맡습니다.
- **객체 간 협력:** `TagFilter`는 항목의 태그 배열을 직접 뒤지지 않고 `hasTag()`로 항목에게 묻습니다.

## 3. 중요한 설계 결정

### 결정 1. 규칙 검사를 생성자에서 한다

`PortfolioItem`은 생성자에서 값을 검사하고, 잘못되었으면 오류를 던집니다. 따라서 잘못된 항목은 만들어지지 않고, 다른 객체는 받은 항목을 다시 검사할 필요가 없습니다. 배열은 `#`을 붙여도 원본을 함께 가리킬 수 있어서 복사본을 저장합니다.

### 결정 2. 상속을 쓰지 않는다

세 프로젝트는 내용만 다르고 동작이 같습니다. 하위 클래스를 만들어도 새로 정의할 동작이 없어서 클래스 하나로 여러 객체를 만들었습니다. 나중에 표시 방식이 다른 종류가 생기면 그때 상속을 검토할 수 있습니다.

### 이점, 비용, 한계

- **이점:** 프로젝트를 추가할 때 `js/data.js`만 고치면 되고, 태그 버튼도 자동으로 생깁니다.
- **비용:** HTML에 직접 쓰는 방식보다 파일과 코드가 늘었고, JavaScript가 꺼져 있으면 프로젝트 목록이 보이지 않습니다.
- **한계:** 활동과 기술 섹션은 이전 방식 그대로입니다. 태그는 한 번에 하나만 선택할 수 있습니다.

## 4. 동작 확인

### 자동 확인 (`test.html`)

시험용 항목 a(Java), b(Java, React), c(Python)로 확인했고, 11개를 모두 통과했습니다. 아래는 대표 사례 6개이며, 전체 결과는 [결과표](https://adonnno.github.io/portfolio-oop/test.html)에서 볼 수 있습니다.

| 구분 | 입력·요청 | 예상 결과 | 실제 결과 |
|---|---|---|---|
| 정상 | 태그 "Java" 선택 | a, b만 남음 | `a,b` |
| 정상 | "Java" 선택 후 해제 | 전체 목록으로 돌아옴 | `a,b,c` |
| 예외 | 제목의 한국어가 빈칸인 항목 생성 | 생성 거부 | `오류: 제목의 한국어 또는 영어가 비어 있습니다` |
| 예외 | "Java" 선택 중 없는 태그 "Go" 선택 | 거부하고 기존 선택 유지 | `거부됨, 선택은 Java` |
| 상태 유지 | 항목을 만든 뒤 원래 태그 배열에 "React" 추가 | 항목에는 "React"가 없음 | `hasTag("React")`가 `false` |
| 확장 | 새 태그 "Go"를 가진 항목 d를 추가하고 "Go" 선택 | d만 남음 | `d` |

### 실제 페이지에서 확인

| 조작 | 예상 결과 | 실제 결과 |
|---|---|---|
| "React"를 누르고 EN으로 전환 | 선택이 유지되고 문구만 바뀜 | "React" 선택 유지, 제목이 "Eongamsaengsim (언감생심)"으로 바뀜 |
| "전체"를 누름 | 모든 프로젝트가 다시 표시됨 | 카드 3개 표시 |
| `data.js`에서 세 번째 프로젝트의 한국어 제목을 비움 | 그 항목만 빠지고 콘솔에 이유 출력 | 카드 2개 표시, `프로젝트 "ohgood" 등록 실패: 제목의 한국어 또는 영어가 비어 있습니다` |

1차에 있던 언감생心의 한국어·영어 내용, 저장소 링크, 언어 전환 기능은 그대로 유지했습니다.

## 5. 참고한 자료

- 글꼴: [Pretendard](https://github.com/orioncactus/pretendard)
- AI 도구: Claude Code를 설계 논의, 코드와 문서 작성, 테스트에 사용했습니다.
