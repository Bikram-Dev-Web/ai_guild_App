const axios = require('axios');
const { prisma } = require('../config/prisma');
const { env } = require('../config/env');
const { upsertArticle } = require('./article.service');

async function summarizeArticle({ article, userId, model = env.openAiModel }) {
  const savedArticle = await upsertArticle(article);

  const existing = await prisma.summary.findFirst({
    where: {
      articleId: savedArticle.id,
      model
    }
  });

  if (existing) {
    return {
      articleId: savedArticle.id,
      summary: existing.summaryText,
      cached: true,
      model
    };
  }

  const prompt = `Summarize this news article in exactly 2 concise sentences.\nTitle: ${article.title}\nDescription: ${article.description || 'No description provided.'}`;

  const llmResponse = await axios.post(
    'https://api.openai.com/v1/responses',
    {
      model,
      input: prompt,
      max_output_tokens: 120
    },
    {
      headers: {
        Authorization: `Bearer ${env.openAiApiKey}`,
        'Content-Type': 'application/json'
      },
      timeout: 9000
    }
  );

  const summaryText = llmResponse.data.output_text || 'Summary unavailable';

  await prisma.summary.create({
    data: {
      articleId: savedArticle.id,
      model,
      summaryText,
      createdByUserId: userId || null
    }
  });

  return {
    articleId: savedArticle.id,
    summary: summaryText,
    cached: false,
    model
  };
}

module.exports = { summarizeArticle };
