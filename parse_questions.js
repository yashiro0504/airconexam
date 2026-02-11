const fs = require('fs');

const rawText = fs.readFileSync('raw_questions.txt', 'utf-8');

const questions = [];
let currentSubject = '';
let currentSubjectIndex = 0;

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

// Helper to clean text
const cleanText = (text) => text.trim();

// 1. Extract Questions
const lines = rawText.split('\n');
let parsingQuestions = true;

// Regex for Subject Headers
const subjectRegex = /(\d+)\.\s+제(\d+)과목:\s+(.*)\s+\(\d+문항\)/;
// Regex for Questions: Number followed by dot, then text, then options
const questionRegex = /^(\d+)\.\s+(.+?)(?=\s?①|$)/;
// Regex to split options
const optionsRegex = /(①.+?)(?=②|$)|(②.+?)(?=③|$)|(③.+?)(?=④|$)|(④.+?$)/g;

// Splitting text into sections
const sections = rawText.split('--------------------------------------------------------------------------------');

// Parse Questions Section (Sections 0, 1, 2, 3 correspond to subjects based on the provided text structure)
// Actually the provided text has 5 sections of separators.
// Section 0: Subject 1
// Section 1: Subject 2
// Section 2: Subject 3
// Section 3: Subject 4
// Section 4: Answers
// Section 5: Explanations

// Let's iterate through the raw text lines to be safer
let currentGlobalId = 0;

// Parse Questions
const questionBlocks = []; // { id, subject, text }
let tempSubject = "";

lines.forEach(line => {
    line = line.trim();
    if (!line) return;

    // Check for Subject Header
    const subjectMatch = line.match(subjectRegex);
    if (subjectMatch) {
        tempSubject = subjectMatch[3].trim();
        return;
    }

    // Check for Question Line
    // This simple regex assumes question and options are on one line or consecutive lines starting with number
    // But the text has them on one line.
    
    // We need to better parse the full question block.
    // Given the format: "1. Question... ① Option... ② Option..."
    
    // Check if line starts with a number and dot
    const qMatch = line.match(/^(\d+)\.\s+(.*)/);
    if (qMatch && parseInt(qMatch[1]) <= 25) { 
        // It's a question line.
        // We need to correctly assign global ID.
        // Subject 1: 1-25 -> ID 1-25
        // Subject 2: 1-25 -> ID 26-50
        // Subject 3: 1-25 -> ID 51-75
        // Subject 4: 1-25 -> ID 76-100
        
        // Wait, the text lines for Subject 2 start with "1." again?
        // Let's check raw_questions.txt content created.
        // Yes: "2. 제2과목... \n 1. 습공기..."
        
        let qNum = parseInt(qMatch[1]);
        let globalId = qNum;
        
        if (tempSubject.includes("공조냉동 설계")) globalId += 25;
        else if (tempSubject.includes("시운전")) globalId += 50;
        else if (tempSubject.includes("유지보수")) globalId += 75;
        
        // Extract Question and Options
        const fullLine = qMatch[2];
        
        // Split by circle numbers
        // Use a regex that captures the question text up to the first ①
        const splitPoint = fullLine.indexOf('①');
        let qText = fullLine.substring(0, splitPoint).trim();
        let optionsPart = fullLine.substring(splitPoint);
        
        const options = [];
        ['①', '②', '③', '④'].forEach((marker, idx) => {
            const nextMarker = idx === 3 ? '$' : ['①', '②', '③', '④'][idx+1];
            // Escape markers for regex? No, simply find index
            const start = optionsPart.indexOf(marker);
            let end = -1;
            if (idx < 3) {
                 end = optionsPart.indexOf(['①', '②', '③', '④'][idx+1]);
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
// Answers format: "1 ②  2 ④ ..."
// It's in a table-like text.
// We can just regex all "Number \t Answer" pairs.
// Or simply match (\d+)\s+([①②③④])

const answerMap = {};
const allText = rawText.replace(/\n/g, ' ');
// Regex to find "Number Answer" pairs.
// The text has "번호 정답 ...".
// Let's start scanning after "정답표"
const answerSectionStart = rawText.indexOf("정답표");
const answerSectionEnd = rawText.indexOf("과목별 해설");
const answerText = rawText.substring(answerSectionStart, answerSectionEnd);

const answerRegex = /(\d+)\s+([①②③④])/g;
let match;
while ((match = answerRegex.exec(answerText)) !== null) {
    const qId = parseInt(match[1]);
    const ansChar = match[2];
    answerMap[qId] = optionMap[ansChar];
}

// 3. Parse Explanations
// Explanations format: "* 4번: [공식] ..."
// We need to match "* Number번: Content"
// The content goes until the next "*" or end of section.

const explanationSectionStart = rawText.indexOf("과목별 해설");
const explanationText = rawText.substring(explanationSectionStart);

// Split by "*"
const explParts = explanationText.split('*');
explParts.forEach(part => {
    const explMatch = part.match(/^\s*(\d+)번:\s+([\s\S]*)/);
    if (explMatch) {
        const qId = parseInt(explMatch[1]);
        let conversionContent = explMatch[2].trim();
        
        // Remove "정답 X." from the end if present, though user might want it.
        // But we have the answer field. Let's keep the explanation text clean if possible.
        // Actually, the user text has "정답 ④." at the end.
        // I will keep it as part of the explanation as it often contains context or verification.
        
        // Map to global ID logic?
        // Wait, the explanation text uses "4번", "27번" etc.
        // "27번" corresponds to Subject 2 Question 2.
        // So the explanation numbers ARE the global IDs.
        // Perfect.
        
        // Find the question and update explanation
        const q = questions.find(q => q.id === qId);
        if (q) {
            q.explanation = conversionContent;
        }
    }
});

// Update answers in questions array
questions.forEach(q => {
    if (answerMap[q.id] !== undefined) {
        q.answer = answerMap[q.id];
    }
    // Fill empty explanations with a default if needed?
    // User didn't strictly require it, but existing UI might show empty box.
    // We can leave it empty string.
});

// Ensure directory exists
const path = require('path');
const dir = path.join('src', 'data');
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

fs.writeFileSync('src/data/questions.json', JSON.stringify(questions, null, 2));
console.log(`Successfully generated ${questions.length} questions.`);
