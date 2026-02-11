const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/data/questions_vol3.json');
const questions = JSON.parse(fs.readFileSync(filePath, 'utf8'));

// Deep Learning Data: ID -> { theory, keywords, similar_ids }
const deepLearningData = {
    1: {
        theory: "**기계설비 성능점검**은 설비의 수명을 연장하고 에너지를 절약하기 위해 주기적으로 성능을 확인하고 조정하는 과정입니다. 유지관리 기준에 따라 '시스템 검토'와 '에너지 사용량 검토' 등으로 구분됩니다.",
        keywords: ["기계설비", "성능점검", "에너지관리"],
        similar_ids: [4, 12, 16]
    },
    2: {
        theory: "**PUE (Power Usage Effectiveness)**는 데이터센터의 에너지 효율을 측정하는 표준 지표입니다. 1.0에 가까울수록 IT 장비 외의 낭비되는 전력(냉방 등)이 적다는 것을 의미합니다.\n\n$$ PUE = \\frac{\\text{Total Facility Power}}{\\text{IT Equipment Power}} $$",
        keywords: ["데이터센터", "PUE", "에너지효율"],
        similar_ids: [18]
    },
    3: {
        theory: "**엔탈피 제어 (Enthalpy Control)**는 외기 냉방의 일종으로, 단순히 온도만 비교하는 것이 아니라 습도까지 포함한 '엔탈피(전열량)'를 비교하여 외기가 실내 공기보다 에너지가 낮을 때 외기를 도입해 냉방 부하를 줄이는 방식입니다.",
        keywords: ["BEMS", "엔탈피", "외기냉방"],
        similar_ids: [5]
    },
    4: {
        theory: "**책임기계설비유지관리자**는 건축물의 규모에 따라 특급, 고급, 중급, 초급으로 구분됩니다. 성능점검 대행 시 결과 검토는 최고 등급인 **특급** 관리자가 수행해야 신뢰성을 담보할 수 있습니다.",
        keywords: ["유지관리자", "자격기준", "법규"],
        similar_ids: [1, 71]
    },
    5: {
        theory: "**가변주파수구동 (VFD/Inverter)**은 모터의 회전수를 부하에 맞춰 조절하는 장치입니다. 송풍기나 펌프의 동력은 회전수의 세제곱에 비례($P \\propto N^3$)하므로, 회전수를 조금만 줄여도 큰 에너지 절감 효과를 얻을 수 있습니다.",
        keywords: ["VFD", "인버터", "에너지절감"],
        similar_ids: [3, 14]
    },
    6: {
        theory: "**공기비 (Air Ratio)**는 이론 공기량에 대한 실제 공급 공기량의 비율입니다.\n$$ m = \\frac{A}{A_0} $$\n공기비가 너무 낮으면 불완전 연소(검댕, CO 발생), 너무 높으면 배기가스 열손실이 증가하므로 적정 공기비(1.1~1.3) 유지가 핵심입니다.",
        keywords: ["보일러", "연소관리", "공기비"],
        similar_ids: [17]
    },
    27: {
        theory: "**혼합 공기 온도 계산**\n두 공기가 섞일 때 열평형 방정식에 의해 온도가 결정됩니다. 질량이 큰 쪽의 온도에 더 가깝게 형성됩니다.\n\n$$ t_m = \\frac{G_1 t_1 + G_2 t_2}{G_1 + G_2} $$",
        keywords: ["공기혼합", "열평형", "상태변화"],
        similar_ids: [29, 33]
    },
    29: {
        theory: "**현열 부하와 송풍량**\n실내의 현열 부하를 제거하기 위해 차가운 공기를 공급할 때 필요한 풍량 계산식입니다.\n\n$$ q_s = C_p \\cdot \\gamma \\cdot Q \\cdot \\Delta t $$\n\n* $q_s$: 현열부하 (kW)\n* $Q$: 풍량 ($m^3/h$ 등)\n* $\\Delta t$: 취출온도차",
        keywords: ["냉방부하", "송풍량", "현열"],
        similar_ids: [27, 44]
    },
    33: {
        theory: "**코일 냉각 용량**\n공기가 코일을 통과하며 잃은 열량(엔탈피 차)을 계산합니다.\n\n$$ q = G \\cdot (h_{in} - h_{out}) $$\n\n* $q$: 냉각열량 (kJ/h)\n* $G$: 질량유량 (kg/h)\n* $h$: 엔탈피 (kJ/kg)",
        keywords: ["냉각코일", "엔탈피", "열량계산"],
        similar_ids: [29, 44]
    },
    41: {
        theory: "**펌프의 수동력 (Water Horsepower)**\n펌프가 유체에 실제로 전달하는 에너지를 말합니다.\n\n$$ L_w = \\frac{\\gamma \\cdot Q \\cdot H}{6120} \\text{ (kW, 위 식은 단위 환산 필요)} $$\n\n실용식: $$ L_w = 0.163 \\cdot Q \\cdot H $$\n($Q$: $m^3/min$, $H$: $m$)",
        keywords: ["펌프", "동력", "양정"],
        similar_ids: [14, 76]
    },
    44: {
        theory: "**공기 취출 온도차와 풍량**\n취출 온도차가 클수록 필요한 송풍량은 줄어들지만(덕트 축소 가능), 결로 발생이나 콜드 드래프트(Cold Draft) 우려가 있어 적정 값을 선정해야 합니다.",
        keywords: ["송풍량", "취출온도차", "부하계산"],
        similar_ids: [29, 33]
    }
};

let updatedCount = 0;
questions.forEach(q => {
    if (deepLearningData[q.id]) {
        q.theory = deepLearningData[q.id].theory;
        q.keywords = deepLearningData[q.id].keywords;
        q.similar_ids = deepLearningData[q.id].similar_ids;
        updatedCount++;
    }
});

fs.writeFileSync(filePath, JSON.stringify(questions, null, 2), 'utf8');
console.log(`Enriched ${updatedCount} questions with Deep Learning data.`);
