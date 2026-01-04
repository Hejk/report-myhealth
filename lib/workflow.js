import { StateGraph, END } from "@langchain/langgraph";
import { callLLM } from './llm';

// Define the state channels with reducers (defaulting to overwrite)
// Define the state channels with reducers
const graphChannels = {
    images_data: { // Changed from image_data to images_data (Array)
        value: (x, y) => y,
        default: () => []
    },
    // Keep others same...
    mime_type: { value: (x, y) => y, default: () => null }, // Assumes all have same mime or use generic
    filename: { value: (x, y) => y, default: () => null },
    extracted_data: { value: (x, y) => y, default: () => [] },
    abnormal_items: { value: (x, y) => y, default: () => [] },
    rag_context: { value: (x, y) => y, default: () => "" },
    final_report: { value: (x, y) => y, default: () => "" }
};

// Node 1: Extractor (Real Vision API)
async function extractorNode(state) {
    console.log("--- NODE: EXTRACTOR ---");
    const images = state.images_data || [];
    console.log(`Processing ${images.length} images in parallel...`);

    // If no image data, fall back to mock
    if (images.length === 0) {
        console.log("⚠️ No image data, using mock data");
        const mockData = [
            { category: "模拟数据", items: [{ item_name: "示例项", value: "0", unit: "", is_abnormal: false }] }
        ];
        return { extracted_data: mockData };
    }

    // Real Vision API call (Qwen-VL) - Parallel Execution
    console.log("🔍 Calling Vision API (Qwen-VL) for each image...");

    const visionPrompt = `请分析这张体检报告或医疗影像图片。
任务：
1. 识别图片中的医疗检查项目。
2. 按检查单/检查类型分组（如"血常规"、"肝功能"）。
3. 提取检测指标、数值、单位、参考范围，判断是否异常。

输出：
- 返回 JSON 数组：[{ "category": "...", "items": [{ "item_name": "...", "value": "...", "unit": "...", "reference_range": "...", "is_abnormal": true }] }]
- 不要包含 Markdown。`;

    try {
        const analyzeImage = async (img, idx) => {
            console.log(`[Img ${idx + 1}] Sending request...`);
            const messages = [
                {
                    role: "user",
                    content: [
                        { type: "text", text: visionPrompt },
                        { type: "image_url", image_url: { url: `data:${state.mime_type || 'image/jpeg'};base64,${img}` } }
                    ]
                }
            ];

            try {
                const response = await callLLM(messages, "qwen-vl-plus");
                if (!response) return [];

                let cleanJson = response.replace(/```json/g, "").replace(/```/g, "").trim();
                // Slight cleanup for common JSON errors
                if (!cleanJson.startsWith("[")) {
                    const match = cleanJson.match(/\[[\s\S]*\]/);
                    if (match) cleanJson = match[0];
                    else return [];
                }
                return JSON.parse(cleanJson);
            } catch (e) {
                console.error(`[Img ${idx + 1}] Failed: ${e.message}`);
                return [];
            }
        };

        // [Concurrent Optimization] Execute all vision analysis requests in parallel
        // Instead of processing images one by one (Sequential), we fire all requests at once.
        // This significantly reduces total wait time to roughly the duration of the slowest single request.
        const results = await Promise.all(images.map((img, idx) => analyzeImage(img, idx)));

        // [Data Aggregation] Merge results from multiple images
        let mergedData = [];
        results.forEach(res => {
            if (Array.isArray(res)) {
                res.forEach(group => {
                    // Check if a category (e.g., "Blood Routine") already exists in our merged list
                    const existingGroup = mergedData.find(g => g.category === group.category);

                    if (existingGroup) {
                        // Category exists: Merge the items into it
                        group.items.forEach(item => {
                            // Avoid duplicates (optional check)
                            if (!existingGroup.items.find(i => i.item_name === item.item_name)) {
                                existingGroup.items.push(item);
                            }
                        });
                    } else {
                        // New Category: Add the whole group
                        mergedData.push(group);
                    }
                });
            }
        });

        console.log(`✅ Extracted data from all images. Total groups: ${mergedData.length}`);
        return { extracted_data: mergedData };

    } catch (error) {
        console.error("❌ Vision extraction total failure:", error.message);
        const mockData = [
            {
                category: "系统错误",
                items: [
                    { item_name: "错误信息", value: error.message, unit: "", reference_range: "", is_abnormal: true }
                ]
            }
        ];
        return { extracted_data: mockData };
    }
}

// Node 2: Filter (Logic)
async function filterNode(state) {
    console.log("--- NODE: FILTER ---");
    const groups = state.extracted_data || [];
    let abnormal = [];

    // Handle both new grouped structure and potential old flat structure (backward compatibility)
    if (groups.length > 0 && groups[0].category) {
        // Grouped structure
        groups.forEach(group => {
            if (group.items && Array.isArray(group.items)) {
                const groupAbnormal = group.items.filter(item => item.is_abnormal);
                abnormal = [...abnormal, ...groupAbnormal];
            }
        });
    } else {
        // Flat structure fallback
        abnormal = groups.filter(item => item.is_abnormal);
    }

    console.log(`Found ${abnormal.length} abnormal items across categories.`);
    return { abnormal_items: abnormal };
}

// Node 3: Researcher (RAG Implementation)
async function researcherNode(state) {
    console.log("--- NODE: RESEARCHER ---");
    const abnormal = state.abnormal_items || [];

    let context = "";
    if (abnormal.length > 0) {
        // Dynamic import to use the new module
        const { searchKnowledgeBase } = await import("./knowledge.js");
        context = await searchKnowledgeBase(abnormal);
        console.log("RAG Context Loaded.");
    } else {
        context = "各项指标均在正常范围内。不需要特殊资料。";
    }
    return { rag_context: context };
}

// Node 4: Advisor (Real LLM with Enhanced Prompt)
async function advisorNode(state) {
    console.log("--- NODE: ADVISOR ---");

    // 1. Construct Prompt
    const abnormalStr = state.abnormal_items.map(i => `${i.item_name}: ${i.value} ${i.unit} (参考范围: ${i.reference_range})`).join("\n");
    const ragContext = state.rag_context || "知识库未检索到相关信息";

    const systemPrompt = `你是一位三甲医院全科医生，正在为患者解读体检报告。

**核心原则**：
1. **知识库优先**：必须基于 [知识库内容] 进行解读。如果知识库有相关内容，必须明确引用。
2. **结构化输出**：按以下格式组织回答：
   - 📊 异常指标总结
   - 🔍 详细解读（逐项分析）
   - 💡 饮食建议（具体到食物名称）
   - 🏥 就医建议（明确科室和复查时间）
3. **医学伦理**：不做诊断，不替代医生，不夸大风险。使用"可能"、"建议"等缓和措辞。

[知识库内容]:
${ragContext}

**注意**：
- 如果知识库有明确的饮食建议，必须优先使用（如"避免：海鲜、啤酒、动物内脏"）
- 区分"知识库支持的建议"和"通用医学常识"
- 严重异常时必须强调及时就医`;

    const userMessage = `我的体检报告有以下异常指标：\n${abnormalStr}\n\n请帮我详细解读。`;

    const messages = [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage }
    ];

    // 2. Call LLM
    const llmResponse = await callLLM(messages);

    // 3. Fallback if no key or error
    if (!llmResponse) {
        console.warn("⚠️ Advisor LLM (Qwen) failed, using fallback report");
        return {
            final_report: `（解读摘要）检测到以下指标异常：${state.abnormal_items.map(i => i.item_name).join("、")}。\n\n${ragContext}\n\n*提示：当前 AI 解读接口响应异常，以上为基于本地知识库的摘要。*`
        };
    }

    return { final_report: llmResponse };
}

// Build Graph
const workflow = new StateGraph({ channels: graphChannels })
    .addNode("extractor", extractorNode)    // 注册节点
    .addNode("filter", filterNode)
    .addNode("researcher", researcherNode)
    .addNode("advisor", advisorNode)
    .addEdge("extractor", "filter")         // 连接：提取 -> 筛查
    .addEdge("filter", "researcher")        // 连接：筛查 -> 查资料
    .addEdge("researcher", "advisor")       // 连接：查资料 -> 写报告
    .addEdge("advisor", END);               // 连接：写报告 -> 结束

workflow.setEntryPoint("extractor");

export const app = workflow.compile();      // 编译成可执行应用
