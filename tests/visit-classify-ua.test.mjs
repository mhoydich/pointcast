import assert from 'node:assert/strict';
import test from 'node:test';
import { classifyUA } from '../functions/api/visit.ts';

test('OAI-SearchBot keeps its search label even with an openai.com contact URL', () => {
  const ua = 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot)';
  assert.equal(classifyUA(ua), 'ai:openai-search');
  assert.equal(classifyUA('oai-searchbot/1.0'), 'ai:openai-search');
});

test('other OpenAI agents and explicit agent labels keep their existing types', () => {
  assert.equal(classifyUA('Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)'), 'ai:openai');
  assert.equal(classifyUA('Mozilla/5.0 (compatible; ChatGPT-User/1.0; +https://openai.com/bot)'), 'ai:openai');
  assert.equal(classifyUA('OpenAI'), 'ai:openai');
  assert.equal(classifyUA('ai:Example OAI-SearchBot/1.0'), 'ai:example');
});

test('other named crawlers and the fallback types stay distinct', () => {
  for (const [ua, expected] of [
    ['ClaudeBot', 'ai:anthropic'], ['PerplexityBot', 'ai:perplexity'],
    ['CCBot', 'ai:commoncrawl'], ['Bytespider', 'ai:bytedance'],
    ['Google-Extended', 'ai:google'], ['meta-externalagent', 'ai:meta'],
    ['cohere-ai', 'ai:cohere'], ['MistralAI', 'ai:mistral'], ['You.com', 'ai:you'],
    ['Googlebot', 'bot:google'], ['bingbot', 'bot:bing'], ['DuckDuckBot', 'bot:ddg'],
    ['YandexBot', 'bot:yandex'], ['Baiduspider', 'bot:baidu'], ['Applebot', 'bot:apple'],
    ['facebookexternalhit', 'bot:facebook'], ['Twitterbot', 'bot:twitter'],
    ['LinkedInBot', 'bot:linkedin'], ['Slackbot', 'bot:slack'], ['Discordbot', 'bot:discord'],
    ['TelegramBot', 'bot:telegram'], ['WhatsApp', 'bot:whatsapp'], ['AhrefsBot', 'bot:seo'],
    ['ExampleCrawler', 'bot:other'], ['Mozilla/5.0', 'human'], ['', 'unknown'],
  ]) assert.equal(classifyUA(ua), expected, ua);
});
