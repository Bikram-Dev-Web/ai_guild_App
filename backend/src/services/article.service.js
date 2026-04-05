const { prisma } = require('../config/prisma');

async function upsertArticle(article) {
  return prisma.article.upsert({
    where: { externalUrl: article.url },
    update: {
      title: article.title,
      description: article.description,
      imageUrl: article.imageUrl,
      sourceName: article.sourceName,
      publishedAt: article.publishedAt ? new Date(article.publishedAt) : null
    },
    create: {
      externalUrl: article.url,
      title: article.title,
      description: article.description,
      imageUrl: article.imageUrl,
      sourceName: article.sourceName,
      publishedAt: article.publishedAt ? new Date(article.publishedAt) : null
    }
  });
}

module.exports = { upsertArticle };
