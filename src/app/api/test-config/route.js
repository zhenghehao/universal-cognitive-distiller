import OpenAI from 'openai';

export async function POST(req) {
  try {
    const { apiKey, baseUrl, model } = await req.json();

    const openAiKey = apiKey || process.env.OPENAI_API_KEY;
    if (!openAiKey) {
      return new Response(JSON.stringify({ error: '请提供 API Key' }), { status: 401 });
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

    // Make a simple fast request to test connectivity
    const response = await openai.chat.completions.create({
      model: model || 'gpt-4o',
      messages: [{ role: 'user', content: 'Say "OK"' }],
      max_tokens: 5,
    });

    if (response.choices && response.choices.length > 0) {
      return new Response(JSON.stringify({ success: true, message: '配置连接成功！' }), { status: 200 });
    } else {
      throw new Error('未收到有效响应');
    }

  } catch (error) {
    console.error('Test Config Error:', error);
    return new Response(JSON.stringify({ error: error.message || '连接测试失败' }), { status: 500 });
  }
}
