export default function getArticleStats(markdownBody) {
  if (!markdownBody || typeof markdownBody !== 'string') {
    return {
      totalWords: 0,
      readingMinutes: 0
    };
  }

  // 移除所有Markdown语法标记
  let plainText = markdownBody
    // 移除代码块
    .replace(/```[\s\S]*?```/g, '')
    // 移除行内代码
    .replace(/`[^`]+`/g, '')
    // 移除图片
    .replace(/!\[.*?\]\(.*?\)/g, '')
    // 移除链接
    .replace(/\[.*?\]\(.*?\)/g, '')
    // 移除标题标记
    .replace(/^#{1,6}\s*/gm, '')
    // 移除粗体斜体标记
    .replace(/(\*\*|__|\*|_)/g, '')
    // 移除列表标记
    .replace(/^[\s]*[-*+]\s*/gm, '')
    // 移除引用标记
    .replace(/^>\s*/gm, '')
    // 移除水平线
    .replace(/^[-*_]{3,}\s*$/gm, '')
    // 移除多余空白字符
    .trim();

  // 统计中文字符数
  const chineseChars = plainText.match(/[\u4e00-\u9fa5]/g) || [];
  const chineseCount = chineseChars.length;

  // 统计英文单词数
  const englishWords = plainText.match(/[a-zA-Z]+/g) || [];
  const englishCount = englishWords.length;

  const totalWords = chineseCount + englishCount;
  // 向上取整计算阅读时长，不足1分钟返回1
  const readingMinutes = totalWords <= 0 ? 0 : Math.max(1, Math.ceil(totalWords / 400));

  return {
    totalWords,
    readingMinutes
  };
}
