const { prisma } = require('../config/prisma');
const { upsertArticle } = require('./article.service');

async function saveArticleForUser({ userId, article }) {
  const dbArticle = await upsertArticle(article);

  await prisma.savedArticle.upsert({
    where: {
      userId_articleId: {
        userId,
        articleId: dbArticle.id
      }
    },
    update: {},
    create: {
      userId,
      articleId: dbArticle.id
    }
  });

  return { saved: true };
}

async function listUserLibrary(userId) {
  const items = await prisma.savedArticle.findMany({
    where: { userId },
    include: { article: true },
    orderBy: { createdAt: 'desc' }
  });

  return items.map((record) => ({
    savedAt: record.createdAt,
    article: {
      id: record.article.id,
      url: record.article.externalUrl,
      title: record.article.title,
      description: record.article.description,
      imageUrl: record.article.imageUrl,
      sourceName: record.article.sourceName,
      publishedAt: record.article.publishedAt
    }
  }));
}

module.exports = { saveArticleForUser, listUserLibrary };
