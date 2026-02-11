const fs = require('fs');
const path = require('path');

const targetPath = path.join(__dirname, 'src/data/questions_vol3.json');
const part4Path = path.join(__dirname, 'raw_part4.json');
const part5Path = path.join(__dirname, 'raw_part5.json');
const part6Path = path.join(__dirname, 'raw_part6.json');

try {
    // Read existing questions
    let existingQuestions = [];
    try {
        if (fs.existsSync(targetPath)) {
            const fileContent = fs.readFileSync(targetPath, 'utf8');
            existingQuestions = JSON.parse(fileContent);
        }
    } catch (e) {
        console.log("Error reading existing file, starting fresh.");
        existingQuestions = [];
    }

    // Helper to read and extract questions array
    const readQuestions = (filePath) => {
        try {
            const content = fs.readFileSync(filePath, 'utf8');
            const json = JSON.parse(content);
            return json.questions || [];
        } catch (e) {
            console.error(`Error reading ${filePath}:`, e);
            return [];
        }
    };

    const part4 = readQuestions(part4Path);
    const part5 = readQuestions(part5Path);
    const part6 = readQuestions(part6Path);

    // Process and merge new questions
    const newQuestions = [...part4, ...part5, ...part6].map(q => {
        // Determine answer index
        const correctChoices = q.choices ? q.choices.map(c => c.trim()) : [];
        const answerText = q.correct_answer ? q.correct_answer.trim() : "";

        let answerIndex = correctChoices.findIndex(c =>
            c === answerText || c.includes(answerText) || answerText.includes(c)
        );

        if (answerIndex === -1) {
            // Fallback for tricky matches
            answerIndex = 0;
            console.warn(`Warning: Could not match answer for Q${q.id}. Defaulting to 0.`);
        }

        return {
            id: q.id,
            subject: q.subject,
            question: q.question,
            options: q.choices,
            answer: answerIndex,
            explanation: q.explanation
        };
    });

    // Combine
    const combinedQuestions = [...existingQuestions, ...newQuestions];

    // Sort by ID Just in case
    combinedQuestions.sort((a, b) => a.id - b.id);

    // Write back
    fs.writeFileSync(targetPath, JSON.stringify(combinedQuestions, null, 2), 'utf8');
    console.log(`Successfully appended ${newQuestions.length} questions. Total questions: ${combinedQuestions.length}`);

} catch (error) {
    console.error('Error processing questions:', error);
    process.exit(1);
}
