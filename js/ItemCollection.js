// 항목의 원본 목록을 보관한다.
class ItemCollection {
  #items = [];

  // 규칙: PortfolioItem만 받고, 같은 id는 두 번 등록하지 않는다.
  add(item) {
    if (!(item instanceof PortfolioItem)) {
      throw new Error('PortfolioItem만 추가할 수 있습니다');
    }
    if (this.#items.some((saved) => saved.id === item.id)) {
      throw new Error(`이미 등록된 id입니다: ${item.id}`);
    }
    this.#items.push(item);
  }

  // 복사본을 돌려주므로 밖에서 배열을 바꿔도 원본은 그대로다.
  all() { return [...this.#items]; }

  // 모든 항목의 태그를 중복 없이 모은다.
  tags() { return [...new Set(this.#items.flatMap((item) => item.tags))]; }
}
