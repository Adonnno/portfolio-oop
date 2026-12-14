// 프로젝트 하나의 정보를 보관하고, 올바른 정보인지 스스로 검사한다.
class PortfolioItem {
  #id;
  #title;   // { ko, en }
  #label;   // { ko, en }  기간·소속 등 제목 위에 붙는 한 줄
  #body;    // { ko, en }
  #points;  // [{ ko, en }, ...]
  #tags;    // ["React", ...]
  #link;

  constructor({ id, title, label, body, points = [], tags = [], link }) {
    if (!id) throw new Error('id가 비어 있습니다');
    PortfolioItem.#checkText(title, '제목');
    PortfolioItem.#checkText(label, '라벨');
    PortfolioItem.#checkText(body, '설명');
    points.forEach((point) => PortfolioItem.#checkText(point, '세부 내용'));

    // 배열과 객체는 복사해서 저장한다. 밖에서 원본을 바꿔도 영향을 받지 않는다.
    this.#id = id;
    this.#title = { ...title };
    this.#label = { ...label };
    this.#body = { ...body };
    this.#points = points.map((point) => ({ ...point }));
    this.#tags = [...tags];
    this.#link = link;
  }

  // 규칙: 모든 문구는 한국어와 영어가 둘 다 있어야 한다.
  static #checkText(text, name) {
    if (!text?.ko?.trim() || !text?.en?.trim()) {
      throw new Error(`${name}의 한국어 또는 영어가 비어 있습니다`);
    }
  }

  get id() { return this.#id; }
  get link() { return this.#link; }
  get tags() { return [...this.#tags]; }

  title(lang) { return this.#title[lang]; }
  label(lang) { return this.#label[lang]; }
  body(lang) { return this.#body[lang]; }
  points(lang) { return this.#points.map((point) => point[lang]); }

  hasTag(tag) { return this.#tags.includes(tag); }
}
