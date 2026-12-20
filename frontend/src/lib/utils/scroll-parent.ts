const SCROLLS = /(auto|scroll|overlay)/;

export function scrollParent(element: HTMLElement) {
    for (
        let parent = element.parentElement;
        parent;
        parent = parent.parentElement
    ) {
        const { overflowY } = getComputedStyle(parent);
        if (
            SCROLLS.test(overflowY) &&
            parent.scrollHeight > parent.clientHeight
        )
            return parent;
    }
    return null;
}
