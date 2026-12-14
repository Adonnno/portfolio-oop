// 지금 선택된 태그를 기억하고, 그 태그에 맞는 항목을 고른다.
class TagFilter {
  #availableTags;
  #selected = null;  // null이면 선택 없음(전체 표시)

  constructor(availableTags) {
    this.#availableTags = [...availableTags];
  }

  get selected() { return this.#selected; }

  // 규칙: 없는 태그는 거부한다. 먼저 검사하므로 기존 선택은 유지된다.
  select(tag) {
    if (!this.#availableTags.includes(tag)) {
      throw new Error(`없는 태그입니다: ${tag}`);
    }
    this.#selected = tag;
  }

  clear() { this.#selected = null; }

  // filter()는 새 배열을 만들기 때문에 받은 목록은 바뀌지 않는다.
  apply(items) {
    if (this.#selected === null) return [...items];
    return items.filter((item) => item.hasTag(this.#selected));
  }
}
