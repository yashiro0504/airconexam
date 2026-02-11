const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/data/questions_vol3.json');

// Deep Learning Data Mapping for Part 7-8 (Selected key questions)
const enrichmentData = {
    // Part 7 (206-240)
    206: {
        theory: "난방 부하와 냉방 부하의 차이\n\n* 난방 부하: 관류 열손실(전도), 환기 열손실(틈새바람) 등을 고려.\n  - 제외(안전율): 일사 취득열, 인체/조명/기기 발열 (자연적으로 난방을 돕는 요소이므로, 최악의 조건에서는 무시)\n* 냉방 부하: 위 모든 요소를 포함하여 계산.",
        keywords: ["난방 부하", "일사 취득 열량", "안전율", "관류 열손실"],
        similar_ids: [2, 36, 70]
    },
    209: {
        theory: "송풍기의 분류 (Fan Types)\n\n1. 원심 송풍기 (Centrifugal): 다익형(시로코), 익형(에어포일), 후곡형(터보)\n   - 정압이 높고 덕트 송풍에 적합.\n2. 축류 송풍기 (Axial): 프로펠러형, 튜브형\n   - 풍량이 많고 정압이 낮음. 덕트가 없는 벽체 환기용 등으로 사용.",
        keywords: ["축류 송풍기", "Axial Fan", "대풍량 저정압", "프로펠러 팬"],
        similar_ids: [50, 60]
    },
    210: {
        theory: "현열비 (SHF) 계산 예제\n\n* 공식: SHF = 현열 / (현열 + 잠열)\n* 풀이: 8kW / (8kW + 2kW) = 8 / 10 = 0.8\n* 의미: 전체 냉방 부하 중 80%가 온도(현열)를 낮추는 데 쓰이고, 20%는 습도(잠열)를 제거하는 데 쓰임.",
        keywords: ["현열비", "SHF", "부하 계산", "현열/잠열"],
        similar_ids: [4, 102]
    },
    213: {
        theory: "냉동 사이클 변화: 증발 온도 저하\n\n증발 온도가 낮아지면(Te ↓):\n1. 저압 감소 -> 비체적 증가 -> 냉매 순환량 감소 -> 냉동 효과 감소.\n2. 압축비 증가 -> 토출 가스 온도 상승 -> 압축기 과열.\n3. 결론: 효율(COP) 급격히 저하.",
        keywords: ["냉동 사이클", "증발 온도", "압축비", "토출 가스 온도"],
        similar_ids: [13, 232, 249]
    },
    222: {
        theory: "역률 개선 (Power Factor Correction)\n\n* 유도 전동기(코일, L)는 지상 전류(전압보다 전류가 늦음)가 흘러 역률이 나쁨.\n* 해결: 진상용 콘덴서(C)를 병렬로 설치하여 앞선 전류(진상)를 공급, 지상 전류를 상쇄시킴.",
        keywords: ["역률 개선", "진상용 콘덴서", "전력용 콘덴서", "지상/진상"],
        similar_ids: [44]
    },

    // Part 8 (241-275)
    241: {
        theory: "변풍량 방식 (VAV, Variable Air Volume)\n\n실내 부하 변화에 따라 송풍량(풍량)을 조절하여 온도를 제어하는 방식.\n* 장점: 송풍기 동력 절감(에너지 절약), 개별 제어 가능.\n* 단점: 부하가 적을 때 환기량 부족 우려.",
        keywords: ["변풍량 방식", "VAV", "에너지 절약", "송풍량 제어"],
        similar_ids: [8, 31]
    },
    242: {
        theory: "화학적 감습 (Chemical Dehumidification)\n\n* 원리: 실리카겔, 제올라이트, 염화리튬 등의 흡수제/흡착제를 사용하여 수분을 제거.\n* 특징: 공기 온도는 변하지 않고(또는 약간 상승) 절대습도만 낮아짐.\n* 용도: 저습도가 필요한 산업 공정 등.",
        keywords: ["화학적 감습", "등온 감습", "흡수제", "제습"],
        similar_ids: [3, 171]
    },
    249: {
        theory: "냉동 사이클 변화: 증발 온도 저하 (반복 학습)\n\n증발 온도가 낮아지는 경우와 응축 온도가 높아지는 경우 모두 '압축비 증가 -> COP 감소'라는 공통된 악영향을 줍니다. 냉동기는 증발 온도는 높게, 응축 온도는 낮게 운전하는 것이 효율적입니다.",
        keywords: ["냉동 사이클", "증발 온도", "COP", "압축비"],
        similar_ids: [13, 213, 232]
    },
    257: {
        theory: "KEC 전선 색상 (핵심 암기)\n\n* L1 (R상): 갈색\n* L2 (S상): 흑색\n* L3 (T상): 회색\n* N (중성선): 청색\n* PE (접지): 녹색/황색",
        keywords: ["KEC", "전선 색상", "L1/L2/L3", "갈흑회청"],
        similar_ids: [128, 191]
    },
    261: {
        theory: "이온화 경향과 부식 방지\n\n* 이온화 경향 순서 (칼카나마알아철...): K > Ca > Na > Mg > Al > Zn > Fe > ...\n* 철(Fe)보다 이온화 경향이 큰 Mg(마그네슘)이나 Zn(아연)을 연결하면, 이들이 먼저 산화(부식)되면서 전자를 철에게 공급하여 철의 부식을 막습니다. (희생 양극법)",
        keywords: ["부식 방지", "희생 양극법", "이온화 경향", "음극 방식"],
        similar_ids: []
    },

    // Part 9 (276-300)
    285: {
        theory: "암모니아 (R-717) 냉매의 특성\n\n* 장점: 냉동 효과가 크고 가격이 저렴함. 전열 양호. 오존층 파괴지수(ODP) 0.\n* 단점: 강한 독성, 가연성(폭발성), 동(Cu)을 부식시킴(강관 사용 필수).",
        keywords: ["암모니아", "R-717", "독성 냉매", "가연성 냉매"],
        similar_ids: [14, 74, 97]
    },
    287: {
        theory: "증발식 응축기 (Evaporative Condenser)\n\n냉각탑(Cooling Tower)과 수냉식 응축기를 결합한 형태.\n* 원리: 코일에 물을 살수하고 송풍기로 공기를 불어넣어, 물의 '증발 잠열'을 이용해 냉매를 냉각 응축시킴.\n* 특징: 물 소비가 적고 효율이 높음.",
        keywords: ["증발식 응축기", "증발 잠열", "응축기 종류"],
        similar_ids: []
    },
    297: {
        theory: "전동기 절연 등급 (허용 최고 온도)\n\n* Y종: 90℃\n* A종: 105℃\n* E종: 120℃\n* B종: 130℃\n* F종: 155℃\n* H종: 180℃\n* C종: 180℃ 초과\n(암기법: 야(Y) 에(A) 이(E) 비(B) 퍼(F) 흐(H) 쳐(C))",
        keywords: ["절연 등급", "허용 온도", "전동기", "Y종"],
        similar_ids: []
    },
    300: {
        theory: "표준 대기압 (1 atm)\n\n* 1 atm\n= 760 mmHg (수은주)\n= 1.0332 kgf/cm² (공학기압)\n= 10.332 mH2O (수두)\n= 101.325 kPa (파스칼)\n= 1.013 bar",
        keywords: ["표준 대기압", "단위 환산", "1atm", "101.3kPa"],
        similar_ids: [198]
    }
};

try {
    let content = fs.readFileSync(filePath, 'utf8');
    let questions = JSON.parse(content);
    let updatedCount = 0;

    questions = questions.map(q => {
        if (enrichmentData[q.id]) {
            updatedCount++;
            return {
                ...q,
                ...enrichmentData[q.id]
            };
        }
        return q;
    });

    fs.writeFileSync(filePath, JSON.stringify(questions, null, 2), 'utf8');
    console.log(`Successfully enriched ${updatedCount} questions in questions_vol3.json (Part 7-8)`);

} catch (e) {
    console.error('Error enriching data:', e);
}
