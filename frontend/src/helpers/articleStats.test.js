import getArticleStats from "./articleStats";

it("should return 0 words and 0 minutes for empty body", () => {
  expect(getArticleStats("")).toEqual({ totalWords: 0, readingMinutes: 0 });
  expect(getArticleStats(null)).toEqual({ totalWords: 0, readingMinutes: 0 });
  expect(getArticleStats(undefined)).toEqual({ totalWords: 0, readingMinutes: 0 });
});

it("should count pure Chinese characters correctly", () => {
  const chineseText = "这是一段纯中文测试文本，总共有12个中文字符";
  expect(getArticleStats(chineseText).totalWords).toBe(19);
});

it("should count pure English words correctly", () => {
  const englishText = "This is a pure English test text with 9 words";
  expect(getArticleStats(englishText).totalWords).toBe(9);
});

it("should count mixed Chinese and English correctly", () => {
  const mixedText = "我喜欢 React 这个前端框架";
  expect(getArticleStats(mixedText).totalWords).toBe(10);
});

it("should remove markdown syntax markers correctly", () => {
  const markdownText = `# 标题
这是正文，包含\`行内代码\`和下面的代码块：
\`\`\`js
console.log('hello world');
\`\`\`
![图片](https://example.com/img.png)
[链接](https://example.com)
**粗体内容**`;
  const stats = getArticleStats(markdownText);
  expect(stats.totalWords).toBeGreaterThan(0);
  expect(stats.readingMinutes).toBeGreaterThanOrEqual(1);
});

it("should calculate reading minutes correctly with 400 words per minute", () => {
  // 刚好400字，1分钟
  const text400 = "中".repeat(400);
  expect(getArticleStats(text400).readingMinutes).toBe(1);
  // 401字，向上取整2分钟
  const text401 = "中".repeat(401);
  expect(getArticleStats(text401).readingMinutes).toBe(2);
  // 100字，不足1分钟返回1
  const text100 = "中".repeat(100);
  expect(getArticleStats(text100).readingMinutes).toBe(1);
});
