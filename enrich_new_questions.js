const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/data/questions_vol3.json');

// Deep Learning Data Mapping
const enrichmentData = {
    1: {
        theory: "환기 방식의 분류 (Building Ventilation)\n\n1. 제1종 환기: 급기팬 + 배기팬 (기계+기계)\n   - 대규모 공간, 보일러실, 병원 등. 확실한 환기 가능.\n2. 제2종 환기: 급기팬 + 자연 배기 (기계+자연)\n   - 실내를 '양압(+)'으로 유지.\n   - 클린룸, 수술실, 무균실 등 외부 오염 침입 방지.\n3. 제3종 환기: 자연 급기 + 배기팬 (자연+기계)\n   - 실내를 '부압(-)'으로 유지.\n   - 화장실, 주방, 냄새나는 곳 등 오염 확산 방지.\n4. 제4종 환기: 전체 환기와 국소 환기의 조합 (일반적으로 잘 분류하지 않음)",
        keywords: ["제2종 환기", "양압", "클린룸", "오염 방지"],
        similar_ids: [66]
    },
    2: {
        theory: "난방 부하 (Heating Load)\n\n난방 부하는 겨울철 실내 온도를 유지하기 위해 공급해야 할 열량입니다.\n\n* 포함 요소: 관류 열손실(벽/유리), 환기 손실(틈새바람)\n* 제외 요소(안전율): 일사 취득열, 인체/조명 발열\n  -> 이들은 난방을 도와주는 요소이므로, 최악의 조건(야간/재실자 없음)을 가정하여 무시합니다.",
        keywords: ["난방 부하", "일사 부하", "안전율", "관류 열손실"],
        similar_ids: [36, 70]
    },
    3: {
        theory: "습공기 선도 (Psychrometric Chart)\n\n* 단열 가습 (Adiabatic Humidification): 수분을 공급하면 증발잠열을 뺏겨 온도는 내려가고(건구온도 하강), 습도는 올라갑니다(절대습도 상승).\n* 엔탈피와 습구온도: 등엔탈피선과 등습구온도선은 거의 평행합니다.\n  -> 엔탈피가 증가하면 습구온도도 상승합니다.",
        keywords: ["습공기 선도", "엔탈피", "습구온도", "상태 변화"],
        similar_ids: [34, 68]
    },
    4: {
        theory: "현열비 (SHF, Sensible Heat Factor)\n\n전체 부하(전열) 중에서 현열이 차지하는 비율.\n\n* 공식: SHF = Qs / (Qs + QL) = 현열 / (현열 + 잠열)\n* 의미: SHF가 1이면 잠열이 0(건조 냉각/가열), 0이면 현열이 0(단열 가습/감습)입니다.",
        keywords: ["현열비", "SHF", "현열", "잠열"],
        similar_ids: []
    },
    8: {
        theory: "전공기 방식 (All Air System)\n\n공조기에서 냉/온풍을 만들어 덕트를 통해 각 실로 보내는 방식.\n\n* 장점: 외기 냉방 가능, 실내 공기 청정 유지 유리, 조닝(Zoning) 가능.\n* 단점: 덕트가 커서 공간(Duct Space)을 많이 차지함, 각 실별 개별 제어가 어려움.",
        keywords: ["전공기 방식", "덕트", "외기 냉방", "개별 제어"],
        similar_ids: [31]
    },
    11: {
        theory: "냉동 사이클 (Refrigeration Cycle)\n\n냉매가 순환하며 열을 이동시키는 4단계 과정:\n\n1. 압축 (Compressor): 저온저압 기체 -> 고온고압 기체\n2. 응축 (Condenser): 고온고압 기체 -> 고온고압 액체 (열 방출)\n3. 팽창 (Expansion Valve): 고온고압 액체 -> 저온저압 액체 (압력 강하)\n4. 증발 (Evaporator): 저온저압 액체 -> 저온저압 기체 (열 흡수)",
        keywords: ["냉동 사이클", "압축기", "응축기", "팽창밸브", "증발기"],
        similar_ids: [13, 42]
    },
    14: {
        theory: "냉매 누설 검지법\n\n1. 암모니아 (NH3)\n   - 리트머스 시험지: 적색 -> 청색 (알칼리성)\n   - 유황 촛불: 흰 연기 발생 (백색 연기)\n   - 페놀프탈레인: 적색 반응\n2. 프레온 (Freon)\n   - 할라이드 토치: 불꽃이 녹색/자색으로 변함\n   - 전자식 검지기",
        keywords: ["암모니아", "누설 검지", "리트머스", "유황 촛불"],
        similar_ids: [74, 97]
    },
    21: {
        theory: "시퀀스 제어 접점 (Contacts)\n\n1. a접점 (Arbeit, NO): 평상시 Open(0) -> 조작 시 Close(1). \"일하는 접점\"\n2. b접점 (Break, NC): 평상시 Close(1) -> 조작 시 Open(0). \"쉬는 접점\"\n3. c접점 (Change-over): a, b접점을 공유하는 전환 접점.",
        keywords: ["시퀀스 레어", "a접점", "b접점", "NO/NC"],
        similar_ids: [85, 100]
    },
    31: {
        theory: "전공기 방식의 특징\n\n* 덕트 스페이스(Duct Space): 공기는 물(수배관)보다 열운반 능력이 작아(비열/밀도 낮음) 많은 양을 보내야 하므로 덕트가 매우 커야 함.\n* 건물 층고가 높아지고 유효 면적이 줄어드는 단점이 있음.",
        keywords: ["전공기 방식", "덕트 스페이스", "건축 공간"],
        similar_ids: [8]
    },
    36: {
        theory: "보일러 용량 산정 (Boiler Capacity)\n\n보일러가 감당해야 할 부하:\n1. 난방 부하 (건물 손실열)\n2. 급탕 부하 (온수 사용량)\n3. 배관 예열 부하 (Start-up load)\n\n* 조명, 인체 발열 등은 냉방 부하 요소이며, 난방 시에는 오히려 도움을 주므로 보일러 용량 계산에는 포함하지 않음.",
        keywords: ["보일러 출력", "난방 부하", "급탕 부하"],
        similar_ids: [2, 70]
    },
    66: {
        theory: "제3종 환기 방식\n\n* 구성: 자연 급기구 + 배기팬(환풍기)\n* 특징: 배기량이 급기보다 많아 실내 압력이 낮아짐(부압, Negative Pressure).\n* 용도: 화장실, 주방, 오염물질 발생 장소 (냄새가 다른 방으로 나가지 않게 함)",
        keywords: ["제3종 환기", "부압", "화장실 환기", "냄새 차단"],
        similar_ids: [1]
    },
    70: {
        theory: "난방 부하 와 냉방 부하의 차이\n\n* 난방 부하: 열손실(관류+환기)만 고려. 일사/인체 발열은 무시(안전측).\n* 냉방 부하: 열취득(관류+환기+일사+내부발열) 모두 고려. 특히 일사량과 기기 발열이 중요.",
        keywords: ["난방 부하", "손실 열량", "취득 열량", "조명 발열"],
        similar_ids: [2, 36]
    },
    74: {
        theory: "냉매 누설 검지 (암모니아 vs 프레온)\n\n* 할라이드 토치(Halide Torch)는 구리판과 프레온 내의 염소/불소 성분이 반응하여 불꽃 색이 녹색으로 변하는 원리입니다. 따라서 암모니아에는 반응하지 않습니다.",
        keywords: ["할라이드 토치", "프레온", "암모니아", "누설"],
        similar_ids: [14]
    },
    85: {
        theory: "b접점 (Normally Closed)\n\n* 정의: 평상시에 닫혀(연결되어) 있어 전류가 흐르다가, 스위치를 누르거나 릴레이가 동작하면 열려(끊어져) 전류를 차단하는 접점.\n* 용도: 비상 정지, 인터록, 과부하 차단(THR) 등.",
        keywords: ["b접점", "NC", "상시 폐로", "차단"],
        similar_ids: [21, 100]
    },
    100: {
        theory: "THR (열동형 과부하 계전기) 동작\n\n* THR이 과전류를 감지하여 트립(Trip)되면, 조작 회로에 직렬로 연결된 THR의 'b접점'이 열리면서(Open) 전자접촉기(MC)의 전원을 차단해 모터를 정지시킵니다.",
        keywords: ["THR", "과부하 보호", "b접점", "회로 차단"],
        similar_ids: [55, 21, 85]
    }
};

try {
    const content = fs.readFileSync(filePath, 'utf8');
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
    console.log(`Successfully enriched ${updatedCount} questions in questions_vol3.json`);

} catch (e) {
    console.error('Error enriching data:', e);
}
