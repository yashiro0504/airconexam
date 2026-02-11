const fs = require('fs');
const path = require('path');

const rawPath = path.join(__dirname, 'part7.json');
const targetPath = path.join(__dirname, 'src/data/questions_vol3.json');

try {
    // Read the raw file content
    let rawContent = fs.readFileSync(rawPath, 'utf8');

    // The file contains two JSON objects concatenated like `} {`.
    // We need to split them. A simple way is to replace `} {` with `}, {` and wrap in `[]`.
    // However, formatting might be `}\n{`.
    // Let's try a regex split or simply finding the index.

    // Safe approach: formatting it into a valid JSON array string
    const fixedContent = `[${rawContent.replace(/}\s*{/g, '}, {')}]`;

    let parts = [];
    try {
        parts = JSON.parse(fixedContent);
    } catch (e) {
        console.error("JSON Parse Error:", e);
        // Fallback: try manual split if simple replace failed (unlikely if just concatenated)
        // Attempting to match individual objects just in case
        const partMatches = rawContent.match(/\{[\s\S]*?questions[\s\S]*?\]\s*\}/g);
        if (partMatches) {
            parts = partMatches.map(p => JSON.parse(p));
        }
    }

    console.log(`Found ${parts.length} parts in the file.`);

    let allNewQuestions = [];

    parts.forEach((part, index) => {
        console.log(`Processing ${part.test_name}...`);
        part.questions.forEach(q => {
            // Map to internal format
            const correctChoices = q.choices ? q.choices.map(c => c.trim()) : [];
            const answerText = q.correct_answer ? q.correct_answer.trim() : "";

            // Find answer index. Logic:
            // 1. Exact match
            // 2. Contains match (choice contains answer or answer contains choice)
            let answerIndex = correctChoices.findIndex(c => c === answerText);

            if (answerIndex === -1) {
                answerIndex = correctChoices.findIndex(c => c.includes(answerText) || answerText.includes(c));
            }

            if (answerIndex === -1) {
                console.warn(`Warning: Could not match answer for Q${q.id}. Defaulting to 0.`);
                answerIndex = 0;
            }

            allNewQuestions.push({
                id: q.id,
                subject: q.subject,
                question: q.question,
                options: q.choices,
                answer: answerIndex,
                explanation: q.explanation
            });
        });
    });

    console.log(`Total new questions to append: ${allNewQuestions.length}`);

    // Read existing questions
    let existingQuestions = [];
    if (fs.existsSync(targetPath)) {
        existingQuestions = JSON.parse(fs.readFileSync(targetPath, 'utf8'));
    }

    // Merge (filter duplicates just in case)
    const existingIds = new Set(existingQuestions.map(q => q.id));
    const uniqueNewQuestions = allNewQuestions.filter(q => !existingIds.has(q.id));

    const finalQuestions = [...existingQuestions, ...uniqueNewQuestions];

    // Sort
    finalQuestions.sort((a, b) => a.id - b.id);

    // Write back
    fs.writeFileSync(targetPath, JSON.stringify(finalQuestions, null, 2), 'utf8');
    console.log(`Successfully updated questions_vol3.json. Total count: ${finalQuestions.length}`);

} catch (e) {
    console.error("Error processing file:", e);
}
