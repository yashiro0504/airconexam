const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/data/questions_vol3.json');

// Deep Learning Data Mapping for Part 4-6 (Selected key questions)
const enrichmentData = {
    // Part 4 (101-135)
    101: {
        theory: "공기조화의 4대 요소\n\n1. 온도 (Temperature)\n2. 습도 (Humidity)\n3. 기류 (Air Movement)\n4. 청정도 (Cleanliness)\n\n* 조도(Illumination)는 공기조화가 아닌 조명 설비의 요소입니다.",
        keywords: ["공기조화 4대 요소", "온도", "습도", "기류", "청정도"],
        similar_ids: []
    },
    102: {
        theory: "현열비 (SHF) 계산\n\n* SHF = 현열 / (현열 + 잠열)\n* SH (Sensible Heat): 온도 변화에 관여하는 열\n* LH (Latent Heat): 상태 변화(습도)에 관여하는 열",
        keywords: ["현열비", "SHF", "현열", "잠열"],
        similar_ids: [4, 169]
    },
    111: {
        theory: "카르노 사이클 COP (성적계수)\n\n* 냉동기 COP = T1 / (T2 - T1)\n  (T1: 증발온도 절대온도, T2: 응축온도 절대온도)\n* 효율을 높이려면: 증발온도(T1)는 높게, 응축온도(T2)는 낮게 유지해야 함.",
        keywords: ["카르노 사이클", "COP", "성적계수", "절대온도"],
        similar_ids: [117]
    },
    128: {
        theory: "KEC 전선 색상 식별 (2021년 개정)\n\n* L1 (R상): 갈색\n* L2 (S상): 흑색\n* L3 (T상): 회색\n* N (중성선): 청색\n* PE (보호도체): 녹색/황색 교차",
        keywords: ["KEC", "전선 색상", "중성선", "보호도체"],
        similar_ids: [191]
    },

    // Part 5 (136-170)
    136: {
        theory: "T.A.B (Testing, Adjusting, Balancing)\n\n설계 도면대로 시공되었는지 시험(Testing)하고, 유량 등을 조정(Adjusting)하며, 전체 균형(Balancing)을 맞추는 기술적인 과정.",
        keywords: ["T.A.B", "시험 조정 평가", "공기조화", "성능 점검"],
        similar_ids: [6]
    },
    149: {
        theory: "인터록 회로 (Interlock)\n\n기기의 보호와 안전을 위해 선행 동작이 완료되지 않으면 후행 동작이 실행되지 않도록 하거나(시퀀스), 동시에 투입되면 안 되는 기기들(예: 정회전/역회전 마그네트)의 동시 작동을 방지하는 회로.",
        keywords: ["인터록", "시퀀스 제어", "동시 투입 방지", "안전 회로"],
        similar_ids: [21, 85]
    },
    158: {
        theory: "기계설비 성능 점검 주기\n\n[기계설비법]에 따라 일정 규모 이상의 건축물 관리 주체는 **매년 1회 이상** 기계설비의 성능 점검을 실시하고 그 기록을 작성/보존해야 합니다.",
        keywords: ["기계설비법", "성능 점검", "유지관리", "법규"],
        similar_ids: [127]
    },

    // Part 6 (171-205)
    171: {
        theory: "습공기 선도 상의 가열 과정\n\n* 가열 (Heating): 온도는 상승(->), 절대습도는 일정(수평 이동). 포화수증기압이 커지므로 상대습도는 낮아짐(건조해짐).\n* 냉각 (Cooling): 온도는 하강(<-), 절대습도는 일정. 상대습도는 높아짐.",
        keywords: ["습공기 선도", "현열 가열", "상대습도", "절대습도"],
        similar_ids: [3, 105]
    },
    191: {
        theory: "KEC 규정 (중성선 색상)\n\n* 구 규정(내선규정): 흑/적/청/백(N)\n* 신 규정(KEC): 갈/흑/회/청(N)\n-> '청색'은 과거에는 R/S/T중 하나였으나, 현재는 중성선(N)의 표준 색상입니다.",
        keywords: ["KEC", "중성선", "청색", "전선 식별"],
        similar_ids: [128]
    },
    198: {
        theory: "SI 단위 변환 (압력)\n\n* 1 MPa = 1,000 kPa\n* 1 bar = 100 kPa = 0.1 MPa\n* 1 atm ≒ 101.3 kPa ≒ 1.013 bar\n-> 따라서 1 MPa = 10 bar 입니다.",
        keywords: ["SI 단위", "압력 변환", "MPa", "bar"],
        similar_ids: []
    },
    200: {
        theory: "논리 회로 (Sequence Logic)\n\n* AND 회로 (직렬): A 그리고 B가 모두 ON이어야 출력.\n* OR 회로 (병렬): A 또는 B 둘 중 하나만 ON이어도 출력.\n* NOT 회로 (b접점): 입력이 없으면 출력.",
        keywords: ["시퀀스 제어", "OR 회로", "병렬 연결", "논리합"],
        similar_ids: [21]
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
    console.log(`Successfully enriched ${updatedCount} questions in questions_vol3.json (Part 4-6)`);

} catch (e) {
    console.error('Error enriching data:', e);
}
