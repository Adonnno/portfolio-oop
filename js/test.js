// test.html을 브라우저로 열면 실행된다.
let passed = 0;
let total = 0;

// run()의 결과를 예상 결과와 비교해 표에 한 줄을 추가한다.
function check(kind, request, expected, run) {
  let actual;
  try { actual = String(run()); } catch (error) { actual = `오류: ${error.message}`; }
  const ok = actual === expected;
  total += 1;
  if (ok) passed += 1;

  const row = document.createElement('tr');
  [kind, request, expected, actual, ok ? '통과' : '실패'].forEach((text) => {
    const cell = document.createElement('td');
    cell.textContent = text;
    row.append(cell);
  });
  row.lastChild.className = ok ? 'pass' : 'fail';
  document.getElementById('rows').append(row);
}

// 시험용 항목을 만든다. 바꾸고 싶은 값만 넘기면 된다.
function makeItem(changes = {}) {
  const text = { ko: '내용', en: 'text' };
  return new PortfolioItem({ id: 'a', title: text, label: text, body: text, tags: ['Java'], ...changes });
}

function makeCollection() {
  const collection = new ItemCollection();
  collection.add(makeItem({ id: 'a', tags: ['Java'] }));
  collection.add(makeItem({ id: 'b', tags: ['Java', 'React'] }));
  collection.add(makeItem({ id: 'c', tags: ['Python'] }));
  return collection;
}

const ids = (items) => items.map((item) => item.id).join(',');

// ----- 정상 동작 -----
check('정상', '태그 "Java" 선택', 'a,b', () => {
  const collection = makeCollection();
  const filter = new TagFilter(collection.tags());
  filter.select('Java');
  return ids(filter.apply(collection.all()));
});

check('정상', '"Java" 선택 후 해제', 'a,b,c', () => {
  const collection = makeCollection();
  const filter = new TagFilter(collection.tags());
  filter.select('Java');
  filter.clear();
  return ids(filter.apply(collection.all()));
});

// ----- 잘못된 요청 -----
check('예외', '제목의 한국어가 빈칸인 항목 생성', '오류: 제목의 한국어 또는 영어가 비어 있습니다',
  () => makeItem({ title: { ko: '  ', en: 'text' } }));

check('예외', '이미 있는 id "a"를 다시 추가', '오류: 이미 등록된 id입니다: a',
  () => makeCollection().add(makeItem({ id: 'a' })));

check('예외', '"Java" 선택 중 없는 태그 "Go" 선택', '거부됨, 선택은 Java', () => {
  const filter = new TagFilter(makeCollection().tags());
  filter.select('Java');
  try { filter.select('Go'); } catch { return `거부됨, 선택은 ${filter.selected}`; }
  return `허용됨, 선택은 ${filter.selected}`;
});

// ----- 경계 -----
check('경계', '빈 목록을 화면에 표시', '표시할 프로젝트가 없습니다.', () => {
  const listBox = document.getElementById('list-box');
  new ItemListView(document.getElementById('tag-box'), listBox, () => {}).renderItems([], 'ko');
  return listBox.textContent;
});

// ----- 상태 유지 -----
check('상태 유지', '항목을 만든 뒤 원래 tags 배열에 "React" 추가', 'false', () => {
  const tags = ['Java'];
  const item = makeItem({ tags });
  tags.push('React');
  return item.hasTag('React');
});

check('상태 유지', 'all()로 받은 배열을 비움', 'a,b,c', () => {
  const collection = makeCollection();
  collection.all().length = 0;
  return ids(collection.all());
});

check('상태 유지', '필터 하나에서 "Java" 선택 후 다른 필터 확인', 'null', () => {
  const first = new TagFilter(['Java']);
  const second = new TagFilter(['Java']);
  first.select('Java');
  return second.selected;
});

// ----- 확장 -----
check('확장', '새 태그 "Go"를 가진 항목 추가 후 "Go" 선택', 'd', () => {
  const collection = makeCollection();
  collection.add(makeItem({ id: 'd', tags: ['Go'] }));
  const filter = new TagFilter(collection.tags());
  filter.select('Go');
  return ids(filter.apply(collection.all()));
});

// ----- 실제 데이터 -----
check('실제 데이터', 'data.js의 프로젝트를 모두 등록', 'jaebom,drug-repurposing,ohgood', () => {
  const collection = new ItemCollection();
  projectData.forEach((data) => collection.add(new PortfolioItem(data)));
  return ids(collection.all());
});

document.getElementById('summary').textContent = `${total}개 중 ${passed}개 통과`;
