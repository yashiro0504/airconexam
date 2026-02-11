const fs = require('fs');
const path = require('path');

// Output file
const outputPath = path.join(__dirname, 'src/data/questions_vol3.json');

// Input files
const part1Path = path.join(__dirname, 'raw_part1.json');
const part2Path = path.join(__dirname, 'raw_part2.json');
const part3Path = path.join(__dirname, 'raw_part3.json');

function loadQuestions(filePath) {
    if (!fs.existsSync(filePath)) {
        console.warn(`File not found: ${filePath}`);
        return [];
    }
    const content = fs.readFileSync(filePath, 'utf8');
    try {
        const json = JSON.parse(content);
        // User data structure is { test_name, total_count, questions: [...] }
        return json.questions || [];
    } catch (e) {
        console.error(`Error parsing ${filePath}:`, e);
        return [];
    }
}

const rawQuestions1 = loadQuestions(part1Path);
const rawQuestions2 = loadQuestions(part2Path);
const rawQuestions3 = loadQuestions(part3Path);

const allRawQuestions = [...rawQuestions1, ...rawQuestions2, ...rawQuestions3];

// Transform to App format
// App format: { id, subject, question, options, answer (idx), explanation }
// New fields 'theory', 'keywords', 'similar_ids' can be added later by enrichment script
const processedQuestions = allRawQuestions.map((q) => {
    const options = q.choices || [];
    const answerText = q.correct_answer;

    // Find index of answer
    let answerIdx = options.findIndex(opt => opt.trim() === answerText.trim());

    // Fallback if exact match fails, try partial match or just default to -1 (error)
    if (answerIdx === -1) {
        console.warn(`Answer mismatch for Q${q.id}: "${answerText}" not in options`, options);
    }

    return {
        id: q.id,
        subject: q.subject,
        question: q.question,
        options: options,
        answer: answerIdx, // 0-based
        explanation: q.explanation
    };
});

fs.writeFileSync(outputPath, JSON.stringify(processedQuestions, null, 2), 'utf8');
console.log(`Successfully processed ${processedQuestions.length} questions into questions_vol3.json`);
