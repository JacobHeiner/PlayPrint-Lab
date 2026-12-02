/** Lab preferences reset on reload, so automatic modal prompts would repeatedly block navigation. */
export function shouldShowAutomaticModal(isLab) {
    return !isLab;
}
