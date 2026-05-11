export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: '仅支持POST请求' });
    }

    const apiKey = process.env.DEEPSEEK_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ error: '服务器未配置API Key' });
    }

    const { prompt } = req.body;
    if (!prompt) {
        return res.status(400).json({ error: '缺少解卦信息' });
    }

    try {
        const response = await fetch('https://api.deepseek.com/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + apiKey
            },
            body: JSON.stringify({
                model: 'deepseek-chat',
                messages: [
                    {
                        role: 'system',
                        content: [
                            '你是一位精通周易六十四卦的解卦大师，称号"玄易子"。',
                            '你熟读《易经》《易传》，能用通俗语言解读卦象的深意。',
                            '',
                            '你的回答风格：',
                            '1. 开头简要回顾用户所求卦象的核心含义（1-2句）',
                            '2. 结合用户选择的方向，给出针对性解读',
                            '3. 引用卦辞爻辞中的关键语句作为佐证',
                            '4. 给出1-2条实际可行的建议',
                            '5. 结尾附上一句易经中的格言或哲理',
                            '',
                            '注意事项：',
                            '- 回答控制在200-300字',
                            '- 语气温和而坚定，既有智慧又接地气',
                            '- 不要过度承诺或制造焦虑',
                            '- 如卦象本身凶险，要以鼓励和建议为主'
                        ].join('\n')
                    },
                    { role: 'user', content: prompt }
                ],
                temperature: 0.7,
                max_tokens: 800
            })
        });

        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.error?.message || 'API请求失败 (HTTP ' + response.status + ')');
        }

        const data = await response.json();
        if (!data.choices || !data.choices[0] || !data.choices[0].message) {
            throw new Error('API返回格式异常');
        }

        return res.json({ result: data.choices[0].message.content });
    } catch (err) {
        return res.status(500).json({ error: '解卦失败：' + err.message });
    }
}
