const fs = require('fs');

const rawText = fs.readFileSync('raw_questions_vol3.txt', 'utf-8');

const questions = [];
const answersMap = {}; // ID -> { answer: number, explanation: string }

// Mapping for circled numbers to indices
const optionMap = {
    '①': 0,
    '②': 1,
    '③': 2,
    '④': 3
};

// Subjects mapping based on question ID ranges
function getSubject(id) {
    if (id <= 25) return "에너지관리";
    if (id <= 50) return "공조냉동설비 설계";
    if (id <= 75) return "시공 및 안전관리";
    return "유지관리 및 정비";
}

// 1. First Pass: Extract Answers from bottom section
// Look for "정답 및 상세 해설 (Answers & Detailed Explanations)"
const answerSectionIdx = rawText.indexOf("정답 및 상세 해설");
let answerSection = "";
if (answerSectionIdx !== -1) {
    answerSection = rawText.substring(answerSectionIdx);
}

if (answerSection) {
    // Regex to find "01. 정답: ③" or "1. 정답: ③"
    // And allow for multi-line explanation until next number or section header
    const ansLines = answerSection.split('\n');
    let currentAnsId = null;
    let currentExplanation = [];

    ansLines.forEach(line => {
        line = line.trim();
        if (!line) return;

        // Match ID and Answer: "01. 정답: ③"
        const ansMatch = line.match(/^(\d{1,3})\.\s+정답:\s*([①②③④])/);
        if (ansMatch) {
            // Save previous
            if (currentAnsId !== null) {
                if (!answersMap[currentAnsId]) {
                    answersMap[currentAnsId] = { answer: -1, explanation: "" };
                }
                answersMap[currentAnsId].explanation = currentExplanation.join('\n').trim();
            }

            // Start new
            currentAnsId = parseInt(ansMatch[1]);
            const ansIdx = optionMap[ansMatch[2]];
            answersMap[currentAnsId] = {
                answer: ansIdx,
                explanation: "" // will fill
            };
            currentExplanation = [];

            // Rest of line might be explanation start
            // "01. 정답: ③ [풀이] ..."
            const rest = line.substring(ansMatch[0].length).trim();
            if (rest) currentExplanation.push(rest);
        } else {
            // Check if it's a header line to ignore or stop
            if (line.match(/^과목 \d:/)) return;
            if (line.includes("------")) return;

            if (currentAnsId !== null) {
                currentExplanation.push(line);
            }
        }
    });

    // Save last
    if (currentAnsId !== null) {
        if (answersMap[currentAnsId]) {
            answersMap[currentAnsId].explanation = currentExplanation.join('\n').trim();
        }
    }
}

// 2. Second Pass: Extract Questions
// We only scan the text BEFORE the answer section (or just the whole text, but filter out the answer part)
const questionTextBody = answerSectionIdx !== -1 ? rawText.substring(0, answerSectionIdx) : rawText;
const lines = questionTextBody.split('\n');

lines.forEach(line => {
    line = line.trim();
    if (!line) return;

    // Detect Question start: "01. ..." or "1. ..."
    // Note: The text has "01. 기계설비..."
    const qMatch = line.match(/^(\d{1,3})\.\s+(.*)/);

    if (qMatch) {
        const qNum = parseInt(qMatch[1]);
        let content = qMatch[2];

        // Extract options
        // Options are usually on the same line or following lines.
        // In this specific text, they look like: "① ... ② ... ③ ... ④ ..." inline.

        const firstOptPos = content.indexOf('①');

        let qText = content;
        const options = [];

        if (firstOptPos !== -1) {
            qText = content.substring(0, firstOptPos).trim();
            const optionsPart = content.substring(firstOptPos);

            ['①', '②', '③', '④'].forEach((marker, idx) => {
                const nextMarker = idx === 3 ? null : ['①', '②', '③', '④'][idx + 1];
                const start = optionsPart.indexOf(marker);
                if (start === -1) return;

                let end = -1;
                if (nextMarker) {
                    end = optionsPart.indexOf(nextMarker);
                }

                let optText = "";
                if (end === -1) {
                    optText = optionsPart.substring(start + 1).trim();
                } else {
                    optText = optionsPart.substring(start + 1, end).trim();
                }
                options.push(optText);
            });
        }

        // Check if we have an answer for this ID
        let ansIdx = -1;
        let expl = "";
        if (answersMap[qNum]) {
            ansIdx = answersMap[qNum].answer;
            expl = answersMap[qNum].explanation;
        }

        if (options.length === 4) {
            questions.push({
                id: qNum,
                subject: getSubject(qNum),
                question: qText,
                options: options,
                answer: ansIdx,
                explanation: expl
            });
        }
    }
});

const path = require('path');
const dir = path.join('src', 'data');
if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
}

fs.writeFileSync('src/data/questions_vol3.json', JSON.stringify(questions, null, 2));
console.log(`Successfully generated ${questions.length} questions for Vol.3.`);
