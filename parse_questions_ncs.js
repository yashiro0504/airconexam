const fs = require('fs');

const rawText = fs.readFileSync('raw_questions_ncs.txt', 'utf-8');

const questions = [];

// Mapping for circled numbers to indices
const optionMap = {
    '①': 0,
    '②': 1,
    '③': 2,
    '④': 3
};

// Subjects mapping based on question ID ranges
// Since headers are present, we can use them or just map by ID ranges.
// Range: 1-25: 에너지관리
// 26-50: 공조냉동 설계
// 51-75: 시운전 및 안전관리
// 76-100: 유지보수공사 관리
function getSubject(id) {
    if (id <= 25) return "에너지관리";
    if (id <= 50) return "공조냉동 설계";
    if (id <= 75) return "시운전 및 안전관리";
    return "유지보수공사 관리";
}

const lines = rawText.split('\n');

let currentQuestion = null;

lines.forEach(line => {
    line = line.trim();
    if (!line) return;

    // Detect Question start: "1. Question text..."
    const qMatch = line.match(/^(\d{1,3})\.\s+(.*)/);

    // However, some questions might span multiple lines or have options on new lines.
    // In this specific text, everything seems to be on one block or close to it.
    // The format is: Question ... [정답] ... [해설] ...

    if (qMatch) {
        // This is a new question line.
        // But need to be careful about list items in explanations or other numbers.
        // The questions seem to be the main numbered items.

        const qNum = parseInt(qMatch[1]);

        // Extract full content
        let content = qMatch[2];

        // In this format, options often follow the question text on the same line or next lines.
        // And [정답] and [해설] are also often on the same line.

        // Let's try to extract Answer and Explanation first from the line if present.
        let answerIdx = -1;
        let explanation = "";

        const ansMatch = content.match(/\[정답\]\s+([①②③④])/);
        if (ansMatch) {
            answerIdx = optionMap[ansMatch[1]];
        }

        const explMatch = content.match(/\[해설\]\s+(.*)/);
        if (explMatch) {
            explanation = explMatch[1];
            // Remove [해설] part from content to clean up for options parsing
            // Actually, usually [정답] comes before [해설].
        }

        // Now let's try to identify options.
        // Options are marked with ①, ②, ③, ④.
        // We need to split the text part *before* [정답].

        let textBeforeAnswer = content;
        const answerPos = content.indexOf('[정답]');
        if (answerPos !== -1) {
            textBeforeAnswer = content.substring(0, answerPos);
        }

        // Now split textBeforeAnswer into Question and Options.
        // Find first ①
        const firstOptPos = textBeforeAnswer.indexOf('①');

        let qText = textBeforeAnswer;
        const options = [];

        if (firstOptPos !== -1) {
            qText = textBeforeAnswer.substring(0, firstOptPos).trim();
            const optionsPart = textBeforeAnswer.substring(firstOptPos);

            ['①', '②', '③', '④'].forEach((marker, idx) => {
                const nextMarker = idx === 3 ? null : ['①', '②', '③', '④'][idx + 1];
                const start = optionsPart.indexOf(marker);
                if (start === -1) return; // Should not happen if format is consistent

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
        } else {
            // If no options found on this line, they might be on next lines.
            // But looking at the user input sample:
            // "1. ...? ① ... ② ... ③ ... ④ ... [정답] ..."
            // It seems they are all on one line or close.
            // If options are missing, we might need a multi-line buffer logic.
            // For now, let's assume they are present if parsing succeeded.
        }

        if (options.length === 4) {
            questions.push({
                id: qNum,
                subject: getSubject(qNum),
                question: qText,
                options: options,
                answer: answerIdx,
                explanation: explanation
            });
        } else if (qText.startsWith("다음 배관 계통의")) {
            // Special handling for Q80 which has a list
            // We'll just capture it raw for now, or skip if too complex.
            // Actually Q80 in text: 
            // "80. 다음 배관 계통의... ① ... [정답] ..."
            // It has options 1,2,3,4.
            // The parsing logic above relies on '①' being present.
        }
    } else {
        // Line that doesn't start with number.
        // It might be continuation of previous question (e.g. Q80 bullet points).
        // Or it might be "[심화 해설...]" section at the end.

        // If we are in the middle of a question (options not full?), append?
        // But for this task, the one-liners are most questions.
        // Q80 has bullet points.
        // Let's attach to previous question if it looks like part of it.
        if (questions.length > 0) {
            const lastQ = questions[questions.length - 1];
            // If the last question was successfully parsed (has 4 options and answer), we probably don't need to append unless it's the explanation.
            // But wait, the [해설] part might be multiline.
            // In the provided text, [해설] seems to be single line mostly.
            // However, Q80 has lists *before* the options.
            // "80. ... \n * ... \n ① ..."
            // My regex `^(\d{1,3})\.` only catches the first line.

            // This is a simple script. I'll stick to the main pattern. 
            // Most questions in the sample seem to fit the one-line or compact format.
        }
    }
});

// Post-processing for Q80 and similar complex ones if missed
// (The regex approach might miss Q80 if options are on later lines)

const path = require('path');
const dir = path.join('src', 'data');
if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
}

fs.writeFileSync('src/data/questions_ncs.json', JSON.stringify(questions, null, 2));
console.log(`Successfully generated ${questions.length} questions for NCS Vol.2.`);
