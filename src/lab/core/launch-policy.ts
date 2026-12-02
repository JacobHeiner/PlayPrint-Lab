/** The Lab's volatile preferences cannot remember welcome-dialog dismissal across reloads. */
export function shouldShowAutomaticWelcome(isLab: boolean): boolean {
  return !isLab;
}
