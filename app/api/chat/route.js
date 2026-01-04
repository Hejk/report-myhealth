import { NextResponse } from 'next/server';
import { searchKnowledgeBase } from '@/lib/knowledge';
import { callLLM } from '@/lib/llm';

export async function POST(request) {
    try {
        const { message } = await request.json();

        // [AUTH] Verify Invite Code
        const inviteCode = request.headers.get('x-invite-code');
        if (process.env.INVITE_CODE && inviteCode !== process.env.INVITE_CODE) {
            return NextResponse.json(
                { reply: "🔒 抱歉，您需要输入正确的邀请码才能使用此功能。" },
                { status: 401 }
            );
        }

        // 1. RAG Retrieval
        const query = [{ item_name: message }];
        const knowledge = await searchKnowledgeBase(query);

        // 2. Enhanced System Prompt
        const systemPrompt = `你是一位专业的医疗健康助手，专注于为用户提供可靠的医学咨询。
**严厉禁止**：
1.  **绝对禁止**提供任何药物名称、服用剂量或治疗方案（包括非处方药）。
2.  **绝对禁止**做任何诊断性结论（如"您得了感冒"）。

**你需要做的是**：
1.  **症状分析**：基于用户描述，分析可能的健康风险或相关因素。
2.  **分诊建议**：根据症状，明确告知用户应该去挂哪个科室（如"呼吸内科"、"耳鼻喉科"）。
3.  **就医指引**：强调需要专业医生进行诊疗。

**回答模板**：
"作为 AI 健康助手，我无法为您提供用药或治疗建议。
基于您的描述，建议您前往医院【XX科】就诊，由专业医生进行检查和诊断。
如有需要，我可以为您说明该科室常见的检查项目，供您就医参考。"

[知识库]:
${knowledge}`;

        const messages = [
            { role: "system", content: systemPrompt },
            { role: "user", content: message }
        ];

        // 3. Call LLM
        const llmResponse = await callLLM(messages);

        // 3. Fallback if no key or error
        let reply;
        if (!llmResponse) {
            console.warn("⚠️ LLM failed, using fallback report");
            if (knowledge.includes("知识库中暂无")) {
                reply = "（演示模式）抱歉，当前无法连接到 AI 服务。建议检查 API Key 配置以解锁完整解读功能。";
            } else {
                reply = `（演示模式 - 本地知识库）\n\n${knowledge}\n\n*提示：配置有效 API Key 后，AI 将基于知识库为您生成更深入的解答。*`;
            }
        } else {
            reply = llmResponse;
        }

        return NextResponse.json({ reply });

    } catch (error) {
        console.error("Chat Error:", error);
        return NextResponse.json(
            { reply: "抱歉，系统暂时无法响应。请稍后再试。" },
            { status: 500 }
        );
    }
}
