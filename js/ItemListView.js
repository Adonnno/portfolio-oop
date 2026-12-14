// 받은 항목과 태그를 화면에 그린다. 데이터를 바꾸거나 고르지 않는다.
class ItemListView {
  static #TEXT = {
    ko: { all: '전체', repo: '저장소 보기 ↗', empty: '표시할 프로젝트가 없습니다.' },
    en: { all: 'All', repo: 'View repository ↗', empty: 'No projects to show.' },
  };

  #tagBox;
  #listBox;
  #onTagClick;

  // onTagClick: 태그 버튼을 눌렀을 때 실행할 함수. "전체" 버튼은 null을 넘긴다.
  constructor(tagBox, listBox, onTagClick) {
    this.#tagBox = tagBox;
    this.#listBox = listBox;
    this.#onTagClick = onTagClick;
  }

  renderTags(tags, selected, lang) {
    // 버튼을 새로 그리면 키보드 포커스가 사라지므로 선택된 버튼에 돌려준다.
    const hadFocus = this.#tagBox.contains(document.activeElement);
    const buttons = [null, ...tags].map((tag) => {
      const button = this.#element('button', '', tag ?? ItemListView.#TEXT[lang].all);
      button.type = 'button';
      button.setAttribute('aria-pressed', String(tag === selected));
      button.addEventListener('click', () => this.#onTagClick(tag));
      return button;
    });
    this.#tagBox.replaceChildren(...buttons);
    if (hadFocus) this.#tagBox.querySelector('[aria-pressed="true"]').focus();
  }

  renderItems(items, lang) {
    if (items.length === 0) {
      const message = this.#element('p', 'empty', ItemListView.#TEXT[lang].empty);
      this.#listBox.replaceChildren(message);
      return;
    }
    this.#listBox.replaceChildren(...items.map((item) => this.#card(item, lang)));
  }

  #card(item, lang) {
    const card = this.#element('article', 'project featured');
    card.append(
      this.#element('span', 'tag', item.label(lang)),
      this.#element('h3', '', item.title(lang)),
      this.#element('p', '', item.body(lang)),
      this.#list('points', item.points(lang)),
      this.#list('chips small', item.tags),
    );
    if (item.link) {
      const link = this.#element('a', 'link', ItemListView.#TEXT[lang].repo);
      link.href = item.link;
      link.target = '_blank';
      link.rel = 'noopener';
      card.append(link);
    }
    return card;
  }

  #list(className, texts) {
    const ul = this.#element('ul', className);
    ul.append(...texts.map((text) => this.#element('li', '', text)));
    return ul;
  }

  #element(tagName, className, text = '') {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    element.textContent = text;
    return element;
  }
}
