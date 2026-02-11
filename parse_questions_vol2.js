const fs = require('fs');

const rawText = fs.readFileSync('raw_questions_vol2.txt', 'utf-8');

const questions = [];

// Mapping for circled numbers to indices
const optionMap = {
    '①': 0,
    '②': 1,
    '③': 2,
    '④': 3
};

// Subjects map
const subjects = [
    "에너지관리",
    "공조냉동 설계",
    "시운전 및 안전관리",
    "유지보수공사 관리"
];

const lines = rawText.split('\n');

// Regex for Subject Headers: "제1과목: 에너지관리 (25문제)"
const subjectRegex = /제(\d+)과목:\s+(.*)\s+\(\d+문제\)/;

// Regex for Questions: "01. Question..." or "1. Question..."
// Vol.2 uses "01.", but let's be flexible.
const questionRegex = /^(\d{1,2})\.\s+(.+?)(?=\s?①|$)/;

let tempSubject = "";
let currentGlobalIdStart = 0;

// 1. Parsing Questions Loop
lines.forEach(line => {
    line = line.trim();
    if (!line) return;

    // Check for Subject Header
    const subjectMatch = line.match(subjectRegex);
    if (subjectMatch) {
        // subjectMatch[1] is subject number (1, 2, 3, 4)
        // subjectMatch[2] is subject name
        tempSubject = subjectMatch[2].trim();
        const subjectNum = parseInt(subjectMatch[1]);
        currentGlobalIdStart = (subjectNum - 1) * 25;
        return;
    }

    // Check for Question Line
    // Matches "01. ..." or "26. ..."
    // Wait, Vol.2 questions are numbered 01-25, 26-50, etc?
    // Let's check text.
    // Subject 1: "01. ... 25."
    // Subject 2: "26. ... 50."
    // So distinct global IDs are already used.

    // Check if line starts with a number and dot
    const qMatch = line.match(/^(\d{1,3})\.\s+(.*)/);
    if (qMatch) {
        const qNum = parseInt(qMatch[1]);
        // Vol.2 raw text has continuous numbering 01-100.
        // So qNum is the ID.

        let globalId = qNum;

        // Extract Question and Options
        const fullLine = qMatch[2];

        // Split by circle numbers
        const splitPoint = fullLine.indexOf('①');
        if (splitPoint === -1) return; // Skip if no options found on this line (unexpected format)

        let qText = fullLine.substring(0, splitPoint).trim();
        let optionsPart = fullLine.substring(splitPoint);

        const options = [];
        ['①', '②', '③', '④'].forEach((marker, idx) => {
            const nextMarker = idx === 3 ? '$' : ['①', '②', '③', '④'][idx + 1];
            const start = optionsPart.indexOf(marker);
            let end = -1;
            if (idx < 3) {
                end = optionsPart.indexOf(['①', '②', '③', '④'][idx + 1]);
            }

            let optText = "";
            if (end === -1) {
                optText = optionsPart.substring(start + 1).trim();
            } else {
                optText = optionsPart.substring(start + 1, end).trim();
            }
            options.push(optText);
        });

        questions.push({
            id: globalId,
            subject: tempSubject,
            question: qText,
            options: options,
            answer: 0, // Placeholder
            explanation: "" // Placeholder
        });
    }
});

// 2. Parse Answers
// Format:
// [최종 정답 표]
// 과목 1 2 3 ...
// 제1과목 ③ ③ ...
// It's a table.
// We can use a simpler approach:
// The section starts with "[최종 정답 표]"
// Then lines like: "제1과목 ③ ③ ..."
// The headers line "과목 1 2 3 ..." helps align but maybe we can just regex the circles.

const answerSectionStart = rawText.indexOf("[최종 정답 표]");
const answerSectionEnd = rawText.indexOf("[상세 해설 및 근거]");
const answerText = rawText.substring(answerSectionStart, answerSectionEnd);

const answerLines = answerText.split('\n');
answerLines.forEach(line => {
    line = line.trim();
    if (line.startsWith("제1과목")) {
        // Matches "제1과목 ③ ③ ..." representing Q1-25
        const answers = line.match(/[①②③④]/g);
        if (answers) {
            answers.forEach((ans, idx) => {
                const qId = 1 + idx;
                const q = questions.find(q => q.id === qId);
                if (q) q.answer = optionMap[ans];
            });
        }
    } else if (line.startsWith("제2과목")) {
        // Q26-50
        const answers = line.match(/[①②③④]/g);
        if (answers) {
            answers.forEach((ans, idx) => {
                const qId = 26 + idx;
                const q = questions.find(q => q.id === qId);
                if (q) q.answer = optionMap[ans];
            });
        }
    } else if (line.startsWith("제3과목")) {
        // Q51-75
        const answers = line.match(/[①②③④]/g);
        if (answers) {
            answers.forEach((ans, idx) => {
                const qId = 51 + idx;
                const q = questions.find(q => q.id === qId);
                if (q) q.answer = optionMap[ans];
            });
        }
    } else if (line.startsWith("제4과목")) {
        // Q76-100
        const answers = line.match(/[①②③④]/g);
        if (answers) {
            answers.forEach((ans, idx) => {
                const qId = 76 + idx;
                const q = questions.find(q => q.id === qId);
                if (q) q.answer = optionMap[ans];
            });
        }
    }
});

// 3. Parse Explanations
// Format: "* 01. SHF = ..."
// or "* 01. 정답 ③. ..."
// Section starts with "[상세 해설 및 근거]"

const explanationSectionStart = rawText.indexOf("[상세 해설 및 근거]");
const explanationText = rawText.substring(explanationSectionStart);

// Split by "* " (asterisk space)
const explParts = explanationText.split('* ');
explParts.forEach(part => {
    const explMatch = part.match(/^(\d{2,3})\.\s+([\s\S]*)/);
    // Note: Vol.2 uses "01.", "26." etc.
    if (explMatch) {
        const qId = parseInt(explMatch[1]);
        const content = explMatch[2].trim();

        const q = questions.find(q => q.id === qId);
        if (q) {
            q.explanation = content;
        }
    }
});

// Ensure directory exists
const path = require('path');
const dir = path.join('src', 'data');
if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
}

fs.writeFileSync('src/data/questions_vol2.json', JSON.stringify(questions, null, 2));
console.log(`Successfully generated ${questions.length} questions for Vol.2.`);
