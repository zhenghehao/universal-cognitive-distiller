import google from 'googlethis';
import * as cheerio from 'cheerio';
import OpenAI from 'openai';
import { getNuwaPrompt } from '@/lib/nuwa-prompt';

export const maxDuration = 300; // Next.js edge max duration up to 5 mins

// Helper to fetch and extract text from a URL
async function fetchAndExtractText(url) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000); // 8s timeout for longer articles
    const res = await fetch(url, { signal: controller.signal, headers: { 'User-Agent': 'Mozilla/5.0' } });
    clearTimeout(timeoutId);
    
    if (!res.ok) return '';
    const html = await res.text();
    const $ = cheerio.load(html);
    
    // Remove scripts, styles, nav, footers
    $('script, style, nav, footer, header, iframe, noscript').remove();
    
    // Extract main text
    let text = $('body').text().replace(/\s+/g, ' ').trim();
    // Cap at 12000 chars per article to allow massive context without breaking limits
    if (text.length > 12000) text = text.substring(0, 12000) + '...';
    return text;
  } catch (e) {
    return ''; // Silently fail on unreachable sites
  }
}

export async function POST(req) {
  try {
    const { target, customContext, customLinks, apiKey, baseUrl, model, serperApiKey, language } = await req.json();

    if (!target) {
      return new Response(JSON.stringify({ error: 'Missing target' }), { status: 400 });
    }

    const encoder = new TextEncoder();
    
    const customStream = new ReadableStream({
      async start(controller) {
        
        const log = (msg) => {
          controller.enqueue(encoder.encode(`> ${msg}\n\n`));
        };

        try {
          let customLinksContext = '';
          
          if (customLinks && customLinks.length > 0) {
            log(`**[Nuwa Agent]** 检测到 ${customLinks.length} 个指定的私有链接，正在强制读取并提取网页正文...`);
            const customFetchPromises = customLinks.map(url => fetchAndExtractText(url).then(text => ({ url, text })));
            const customScrapedData = await Promise.all(customFetchPromises);
            
            for (const data of customScrapedData) {
              if (data.text.length > 100) {
                customLinksContext += `【用户指定参考链接】: ${data.url}\n【正文】: ${data.text}\n\n`;
              }
            }
          }

          // 1. Search for context using Deep Crawling
          log(`**[Nuwa Agent]** 启动网络蜘蛛，正在展开 5 大维度的全网深度长文检索 (目标上下文: 128k)...`);
          
          const searchQueries = [
            `${target} 著作 长文 核心观点`,           // 维度 1: 著作与系统思考
            `${target} 深度访谈 播客 问答实录`,        // 维度 2: 长对话与即兴思考
            `${target} 经典语录 推文 演讲 表达方式`,  // 维度 3: 碎片表达与风格DNA
            `${target} 批评 评价 争议 盲点`,          // 维度 4: 他者视角与外部评价
            `${target} 重大决策 转折点 行动逻辑`      // 维度 5: 决策记录与行动
          ];
          
          let publicContext = '';
          const topUrls = new Set();
          
          for (const query of searchQueries) {
            try {
              if (serperApiKey) {
                // Use Serper API if provided (Bulletproof)
                const res = await fetch('https://google.serper.dev/search', {
                  method: 'POST',
                  headers: {
                    'X-API-KEY': serperApiKey,
                    'Content-Type': 'application/json'
                  },
                  body: JSON.stringify({ q: query, gl: 'cn', hl: 'zh-cn', num: 5 })
                });
                const data = await res.json();
                if (data && data.organic) {
                  data.organic.slice(0, 3).forEach(r => topUrls.add(r.link));
                }
              } else {
                // Fallback to free Google scraper (may be blocked by captcha)
                const result = await google.search(query, {
                  page: 0, 
                  safe: false, 
                  parse_ads: false, 
                  additional_params: { hl: 'zh-CN' }
                });
                if (result && result.results) {
                  result.results.slice(0, 3).forEach(r => topUrls.add(r.url));
                }
                await new Promise(r => setTimeout(r, 800));
              }
            } catch (err) {
              console.error('Search failed:', err);
            }
          }

          if (topUrls.size === 0) {
            log(`**[Nuwa Agent 警告]** 未能从搜索引擎获取到任何有效网页。这可能是由于当前网络 IP 被谷歌/DDG风控拦截。如需稳定检索，请在配置面板中填入免费的 Serper API Key，或者手动提供私有语料。`);
          } else {
            log(`**[Nuwa Agent]** 找到 ${topUrls.size} 篇高相关网页，正在并行深度爬取全文 (这可能需要较长时间)...`);
          }
          
          // Parallel fetch texts
          const urlsArray = Array.from(topUrls).slice(0, 15); // Process up to 15 long-form articles
          const fetchPromises = urlsArray.map(url => fetchAndExtractText(url).then(text => ({ url, text })));
          const scrapedData = await Promise.all(fetchPromises);

          
          let totalChars = 0;
          for (const data of scrapedData) {
            if (data.text.length > 200) {
              publicContext += `【来源URL】: ${data.url}\n【正文】: ${data.text}\n\n`;
              totalChars += data.text.length;
            }
          }
          
          log(`**[Nuwa Agent]** 爬取完成！成功获取约 ${totalChars} 字一手及二手文献。`);

          if (customContext && customContext.trim().length > 0) {
            log(`**[Nuwa Agent]** 检测到私有语料 (${customContext.length} 字)，已将其设为最高优先级事实来源。`);
          }

          log(`**[Nuwa Agent]** 正在清洗数据，调用 ${model || 'gpt-4o'} 进行最终的认知架构蒸馏提炼...\n\n---\n\n`);

          // Combine Contexts
          let finalSearchContext = '';
          if (customContext && customContext.trim()) {
            finalSearchContext += `[用户提供的最高优先级私有文件与文稿]\n${customContext}\n\n`;
          }
          if (customLinksContext && customLinksContext.trim()) {
            finalSearchContext += `[用户指定的深度优先解析网页全文]\n${customLinksContext}\n\n`;
          }
          finalSearchContext += `[全网发散搜索深度爬取的文章正文]\n${publicContext || '未爬取到有效信息'}\n`;

          // 2. Prepare Prompt
          const prompt = getNuwaPrompt(target, finalSearchContext, language || 'zh-CN');

          // 3. Initialize OpenAI
          const openAiKey = apiKey || process.env.OPENAI_API_KEY;
          if (!openAiKey) {
            controller.enqueue(encoder.encode(`**Error:** 缺少 API Key。请在界面配置面板填入。`));
            controller.close();
            return;
          }

          const config = { apiKey: openAiKey };
          if (baseUrl) {
            let normalizedUrl = baseUrl.trim().replace(/\/+$/, '');
            if (!normalizedUrl.includes('/v1')) {
              if (normalizedUrl.includes('openrouter.ai')) {
                normalizedUrl = normalizedUrl.endsWith('/api') ? normalizedUrl + '/v1' : normalizedUrl + '/api/v1';
              } else {
                normalizedUrl += '/v1';
              }
            }
            config.baseURL = normalizedUrl;
          }

          const openai = new OpenAI(config);

          // 4. Stream Final Output
          const stream = await openai.chat.completions.create({
            model: model || 'gpt-4o',
            messages: [
              { role: 'system', content: 'You are Nuwa, an expert at extracting cognitive frameworks.' },
              { role: 'user', content: prompt }
            ],
            stream: true,
            temperature: 0.7,
          });

          for await (const chunk of stream) {
            const content = chunk.choices[0]?.delta?.content || '';
            if (content) {
              controller.enqueue(encoder.encode(content));
            }
          }

          controller.close();
        } catch (innerError) {
          console.error('Stream processing error:', innerError);
          controller.enqueue(encoder.encode(`\n\n**流处理遇到错误:** ${innerError.message}`));
          controller.close();
        }
      }
    });

    return new Response(customStream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
        'Cache-Control': 'no-cache',
      }
    });
    
  } catch (error) {
    console.error('API Route Error:', error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}
