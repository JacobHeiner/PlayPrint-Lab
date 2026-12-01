export const feedbackButton = '<button class="ppFeedbackButton" type="button" data-lab-feedback>Feedback</button>';
export function attachFeedbackHandler() {
    document.addEventListener('click', event => {
        if (event.target.closest('[data-lab-feedback]')) {
            const note = document.createElement('div');
            note.className = 'lab-feedback-note';
            note.textContent = 'Feedback is simulated in PlayPrint Lab.';
            document.body.append(note);
            setTimeout(() => note.remove(), 2400);
        }
    });
}
