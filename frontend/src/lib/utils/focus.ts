export function ensureFocusVisible(element: HTMLElement) {
    if (element.matches(":focus-visible")) return;
    element.blur();
    element.focus({
        preventScroll: true,
        focusVisible: true,
    } as FocusOptions);
}
