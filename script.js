// Preset correct answers (answer key)
// Each property corresponds to q1..q5 and the value is the correct option's value
const ANSWER_KEY = {
    q1: 'b', // <a>
    q2: 'c', // alt
    q3: 'b', // <h1>
    q4: 'c', // <script>
    q5: 'b'  // <ul>
};

// When DOM is ready, attach the submit handler
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('quiz-form');
    const resultDiv = document.getElementById('result');

    if (!form || !resultDiv) return; // safety check

    // Handle quiz submission
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // prevent page reload

        let score = 0; // number of correct answers
        const feedback = []; // per-question feedback lines

        // Iterate over each question in the answer key
        Object.keys(ANSWER_KEY).forEach((qName, index) => {
            const questionNumber = index + 1;
            const selected = form.querySelector(`input[name="${qName}"]:checked`);
            const userAnswer = selected ? selected.value : null;
            const correctAnswer = ANSWER_KEY[qName];

            // Decide correctness and construct a feedback line
            if (userAnswer === null) {
                feedback.push(`${questionNumber}. No answer selected (correct: ${correctAnswer.toUpperCase()})`);
            } else if (userAnswer === correctAnswer) {
                score += 1;
                feedback.push(`${questionNumber}. Your answer: ${userAnswer.toUpperCase()} — Correct`);
            } else {
                feedback.push(`${questionNumber}. Your answer: ${userAnswer.toUpperCase()} — Incorrect (correct: ${correctAnswer.toUpperCase()})`);
            }
        });

        // Add total score summary at the top
        const summary = `You got ${score} out of ${Object.keys(ANSWER_KEY).length} correct.`;

        // Show the summary and the per-question feedback in the result div
        resultDiv.textContent = summary + '\n' + feedback.join('\n');
        resultDiv.style.whiteSpace = 'pre-wrap';
    });
});
