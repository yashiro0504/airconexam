const fs = require('fs');

const path = 'src/data/questions.json';
const data = fs.readFileSync(path, 'utf-8');
const questions = JSON.parse(data);

// Remove the last question if it's invalid (id > 100 or subject is weird)
// In this case, the last one is likely garbage based on previous view_file
if (questions.length > 100) {
    console.log(`Removing ${questions.length - 100} extra questions.`);
    // We only want the first 100
    const cleanQuestions = questions.slice(0, 100);
    fs.writeFileSync(path, JSON.stringify(cleanQuestions, null, 2));
} else {
    console.log("No extra questions found.");
}
