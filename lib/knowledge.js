// Structured Medical Knowledge Base
// Each entry contains detailed, actionable medical information
export const medicalKnowledge = [
    {
        category: "血液指标",
        item: "白细胞计数",
        aliases: ["白细胞", "WBC", "白细胞总数"],
        normalRange: "3.5-9.5 × 10^9/L",
        knowledge: {
            highCauses: "细菌性感染（如肺炎、阑尾炎）、严重组织损伤（烧伤）、急性应激反应、白血病等血液病",
            lowCauses: "病毒感染（如流感、肝炎）、自身免疫性疾病、化疗药物副作用、骨髓抑制",
            highDietaryAdvice: "清淡饮食，避免油腻、辛辣食物；多喝水；充足休息",
            highMedicalAdvice: "建议复查血常规，必要时检查 CRP（C反应蛋白）以判断感染程度，如伴有发热应及时就医",
            lowMedicalAdvice: "警惕免疫力下降，注意预防感染；建议血液科就诊"
        }
    },
    {
        keywords: ["脂肪肝", "回声增粗", "肝内回声"],
        title: "脂肪肝与肝脏回声改变",
        content: "脂肪肝是指肝细胞内脂肪堆积过多的病理状态。B超常表现为肝内回声增强、分布不均。轻度脂肪肝通常通过调整饮食（低油低糖）和增加运动（每周3-5次有氧）可逆转。建议：戒酒、减少碳水摄入、半年复查B超。"
    },
    {
        keywords: ["胆结石", "胆囊结石", "强回声团"],
        title: "胆囊结石",
        content: "胆囊结石是胆囊系统中最常见的疾病。B超表现为胆囊内可见强回声团。建议：饮食规律，尤其是早餐必须吃；避免高胆固醇、肥腻食物。如伴有剧烈腹痛需就诊肝胆外科。"
    },
    {
        keywords: ["肾囊肿", "无回声区"],
        title: "肾囊肿",
        content: "肾囊肿通常为良性的液体填充囊。B超表现为肾实质内无回声区，边缘清晰。对于直径小于5cm且无症状的单纯性肾囊肿，通常只需每年复查。建议：避免腰部剧烈撞击。"
    },
    {
        keywords: ["甲状腺结节", "低回声", "结节"],
        title: "甲状腺结节",
        content: "甲状腺结节是指甲状腺内的肿块。建议重点关注TI-RADS分级。1-3级通常为良性，定期复查即可；4级及以上需咨询内分泌科或甲状腺外科医生。日常建议：如果是缺碘引起可补充含碘食物，如果是甲亢引起应忌碘。"
    },
    {
        category: "血液指标",
        item: "中性粒细胞",
        aliases: ["中性粒细胞比例", "NEUT", "中性粒细胞百分比"],
        normalRange: "50%-70% (成人)",
        knowledge: {
            highCauses: "急性化脓性感染（疖肿、扁桃体炎、肺炎）、组织损伤、急性心梗",
            highMedicalAdvice: "若与白细胞同时升高，高度提示细菌感染，建议抗感染治疗",
            lowCauses: "病毒感染、伤寒、某些药物反应",
            lowMedicalAdvice: "建议结合白细胞总数综合判断"
        }
    },
    {
        category: "血液指标",
        item: "红细胞计数",
        aliases: ["红细胞", "RBC"],
        normalRange: "男性 4.3-5.8 × 10^12/L，女性 3.8-5.1 × 10^12/L",
        knowledge: {
            highCauses: "高原居民、慢性缺氧疾病（慢阻肺）、脱水、真性红细胞增多症",
            lowCauses: "贫血（缺铁性、巨幼细胞性、溶血性）、慢性失血",
            lowDietaryAdvice: "建议补充铁质：红肉、动物肝脏、菠菜、红枣；同时摄入维生素 C 促进吸收",
            lowMedicalAdvice: "建议检查血清铁、铁蛋白、叶酸、维生素 B12 明确贫血类型"
        }
    },
    {
        category: "血液指标",
        item: "血红蛋白",
        aliases: ["HGB", "Hb", "血色素"],
        normalRange: "男性 130-175 g/L，女性 115-150 g/L",
        knowledge: {
            lowCauses: "贫血、月经过多、营养不良、慢性肾病",
            lowDietaryAdvice: "增加铁质摄入：瘦肉、蛋黄、黑木耳、红豆；避免浓茶、咖啡影响铁吸收",
            lowMedicalAdvice: "轻度贫血可食补；中重度贫血（<90g/L）需药物治疗，建议血液科就诊"
        }
    },
    {
        category: "血液指标",
        item: "血小板",
        aliases: ["血小板计数", "PLT"],
        normalRange: "100-300 × 10^9/L",
        knowledge: {
            highCauses: "骨髓增生性疾病、脾切除术后、急性感染或炎症",
            highMedicalAdvice: "血小板 >450 需警惕血栓风险，建议血液科复查",
            lowCauses: "免疫性血小板减少症、病毒感染、脾功能亢进、白血病",
            lowMedicalAdvice: "血小板 <50 有出血风险，应立即就医；避免剧烈运动和碰撞"
        }
    },
    {
        category: "血脂指标",
        item: "甘油三酯",
        aliases: ["TG", "三酰甘油"],
        normalRange: "<1.7 mmol/L",
        knowledge: {
            highCauses: "高脂饮食、肥胖、糖尿病、饮酒过量、甲状腺功能减退",
            highDietaryAdvice: "严格限制：动物内脏、肥肉、油炸食品、甜食；增加：深海鱼（富含 Omega-3）、燕麦、蔬菜；戒酒",
            highMedicalAdvice: "轻度升高（1.7-2.3）优先生活方式干预；中重度升高（>2.3）可能需要他汀类或贝特类降脂药，建议内分泌科就诊"
        }
    },
    {
        category: "血脂指标",
        item: "总胆固醇",
        aliases: ["TC", "胆固醇"],
        normalRange: "<5.2 mmol/L",
        knowledge: {
            highCauses: "高脂饮食、遗传性高胆固醇血症、甲状腺功能减退",
            highDietaryAdvice: "减少：蛋黄（每周 <3 个）、动物内脏、黄油；增加：燕麦、苹果、豆制品",
            highMedicalAdvice: "有心血管疾病家族史者需更严格控制（<4.1 mmol/L），必要时药物治疗"
        }
    },
    {
        category: "代谢指标",
        item: "尿酸",
        aliases: ["UA", "血尿酸"],
        normalRange: "男性 208-428 μmol/L，女性 155-357 μmol/L",
        knowledge: {
            highCauses: "高嘌呤饮食（海鲜、动物内脏、啤酒）、肥胖、遗传、肾功能不全",
            highDietaryAdvice: "严格避免：海鲜（贝类、沙丁鱼）、动物内脏、浓肉汤、啤酒、果糖饮料；推荐：低脂奶制品、鸡蛋、蔬菜、樱桃；每日饮水 >2000ml",
            highMedicalAdvice: "尿酸 >540 μmol/L 且有痛风发作史者，建议风湿免疫科就诊，可能需要降尿酸药物（如非布司他、别嘌醇）"
        }
    },
    {
        category: "代谢指标",
        item: "血糖",
        aliases: ["GLU", "空腹血糖", "FBG"],
        normalRange: "3.9-6.1 mmol/L (空腹)",
        knowledge: {
            highCauses: "糖尿病、应激性高血糖、库欣综合征",
            highDietaryAdvice: "控制主食摄入（粗粮替代精米面）；避免甜食、含糖饮料；增加膳食纤维",
            highMedicalAdvice: "空腹血糖 >7.0 mmol/L 或餐后 2 小时 >11.1 mmol/L 建议查糖化血红蛋白（HbA1c），内分泌科就诊",
            lowCauses: "胰岛素过量、长时间空腹、肝病",
            lowMedicalAdvice: "低血糖需立即补充糖分（糖果、果汁），反复发作应排查胰岛素瘤"
        }
    },
    {
        category: "肝功能指标",
        item: "丙氨酸氨基转移酶",
        aliases: ["ALT", "谷丙转氨酶", "GPT"],
        normalRange: "<40 U/L",
        knowledge: {
            highCauses: "病毒性肝炎、脂肪肝、酒精肝、药物性肝损伤、胆囊炎",
            highDietaryAdvice: "绝对戒酒；清淡饮食，避免油腻；停用可能损肝药物",
            highMedicalAdvice: "轻度升高（40-80）建议复查；中度升高（80-200）需查肝炎病毒标志物、腹部 B 超；重度升高（>200）应立即就医"
        }
    },
    {
        category: "肾功能指标",
        item: "肌酐",
        aliases: ["Cr", "血肌酐"],
        normalRange: "男性 53-106 μmol/L，女性 44-97 μmol/L",
        knowledge: {
            highCauses: "慢性肾病、急性肾衰竭、脱水、高蛋白饮食、横纹肌溶解",
            highDietaryAdvice: "限制蛋白质摄入（每日 0.6-0.8g/kg 体重）；控制盐分和钾；充足饮水",
            highMedicalAdvice: "肌酐持续升高提示肾功能损害，建议肾内科就诊，可能需要透析治疗"
        }
    }
];

// Enhanced Search Function with Structured Output
export async function searchKnowledgeBase(queryItems) {
    let results = [];

    queryItems.forEach(item => {
        const match = medicalKnowledge.find(entry => {
            // Check aliases/keywords safely
            const keywords = entry.aliases || entry.keywords || [];
            const itemName = entry.item || entry.title || "";

            return keywords.some(k => item.item_name.includes(k)) ||
                item.item_name.includes(itemName);
        });

        if (match && !results.find(r => (r.item || r.title) === (match.item || match.title))) {
            results.push(match);
        }
    });

    if (results.length === 0) {
        return "知识库中暂无相关医学条目。";
    }

    // Format results for LLM consumption
    return results.map(entry => {
        // Handle Imaging type entries (title/content)
        if (entry.content) {
            return `【${entry.title}】\n内容：${entry.content}`;
        }

        // Handle Blood test type entries (item/knowledge)
        let output = `【${entry.item}】\n`;
        output += `正常范围：${entry.normalRange}\n`;

        const k = entry.knowledge;
        if (k.highCauses) output += `升高原因：${k.highCauses}\n`;
        if (k.lowCauses) output += `降低原因：${k.lowCauses}\n`;
        if (k.highDietaryAdvice) output += `饮食建议（偏高时）：${k.highDietaryAdvice}\n`;
        if (k.lowDietaryAdvice) output += `饮食建议（偏低时）：${k.lowDietaryAdvice}\n`;
        if (k.highMedicalAdvice) output += `医疗建议（偏高时）：${k.highMedicalAdvice}\n`;
        if (k.lowMedicalAdvice) output += `医疗建议（偏低时）：${k.lowMedicalAdvice}\n`;

        return output;
    }).join("\n---\n");
}
