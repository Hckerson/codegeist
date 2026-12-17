export interface TopicUse {
    kind: string;
    usedBy: string;
}

const PAGE = "pagecraft (ui-sources)";
const STACK = "stackcraft";
const AUDIT = "auditcraft";
const OWNER = "reading for the owner";

export const SUBGROUPS = [
    "components",
    "look",
    "design",
    "build",
    "tools",
    "assets",
    "learn",
    "desk",
    "people",
] as const;

export const TOPICS: Record<string, TopicUse> = {
    "Charts, tables & canvases": { kind: "package", usedBy: `${PAGE}, ${STACK}` },
    "Agent interfaces": { kind: "library", usedBy: PAGE },
    "Micro-interactions": { kind: "library", usedBy: PAGE },
    "Component libraries": { kind: "library", usedBy: PAGE },
    "Headless primitives": { kind: "package", usedBy: `${PAGE}, ${STACK}` },
    "Moodboards & visual search": { kind: "reference", usedBy: PAGE },
    "Brand & visual systems": { kind: "reference", usedBy: `${PAGE} layer 4` },
    "Game & HUD UI": { kind: "reference", usedBy: PAGE },
    "Interaction references": { kind: "reference", usedBy: PAGE },
    "App & flow libraries": { kind: "reference", usedBy: PAGE },
    "Web galleries": { kind: "reference", usedBy: PAGE },
    Whiteboards: { kind: "authoring app", usedBy: PAGE },
    "Digital fashion": { kind: "authoring app", usedBy: PAGE },
    "Node & generative": { kind: "authoring app", usedBy: PAGE },
    "Scanning & splats": { kind: "authoring app", usedBy: PAGE },
    "3D & spatial": { kind: "authoring app", usedBy: PAGE },
    "Motion design": { kind: "authoring app", usedBy: PAGE },
    "Interface canvases": { kind: "authoring app", usedBy: PAGE },
    Deploy: { kind: "service", usedBy: STACK },
    "WebGL & shaders": { kind: "package", usedBy: `${PAGE}, ${STACK}` },
    "Animation engines": { kind: "package", usedBy: `${PAGE}, ${STACK}` },
    "MCP & agent context": { kind: "agent tooling", usedBy: STACK },
    "Coding agents": { kind: "agent tooling", usedBy: STACK },
    "Editors & terminals": { kind: "desktop app", usedBy: STACK },
    "Frameworks & runtimes": { kind: "package", usedBy: STACK },
    "Performance & accessibility": { kind: "web tool", usedBy: AUDIT },
    "Code & product shots": { kind: "web tool", usedBy: PAGE },
    "SVG & images": { kind: "web tool", usedBy: `${PAGE} layer 4` },
    "CSS & type": { kind: "web tool", usedBy: `${PAGE} layers 1-2` },
    "Color & contrast": { kind: "web tool", usedBy: `${PAGE} layer 1, ${AUDIT}` },
    "Motion & easing": { kind: "web tool", usedBy: `${PAGE} layer 1` },
    Audio: { kind: "asset source", usedBy: PAGE },
    "Textures, models & photo": { kind: "asset source", usedBy: PAGE },
    "Color systems": { kind: "asset source", usedBy: `${PAGE} layer 1` },
    Illustration: { kind: "asset source", usedBy: PAGE },
    "Icons & emoji": { kind: "asset source", usedBy: `${PAGE} layer 4, ${STACK}` },
    Typefaces: { kind: "asset source", usedBy: `${PAGE} layer 4, ${STACK}` },
    "Patterns & guidelines": { kind: "reading", usedBy: AUDIT },
    "Courses & books": { kind: "reading", usedBy: OWNER },
    "Essays & craft": { kind: "reading", usedBy: OWNER },
    Browsers: { kind: "desktop app", usedBy: STACK },
    "AI assistants": { kind: "service", usedBy: STACK },
    "Notes & organization": { kind: "desktop app", usedBy: STACK },
    "Recording & video": { kind: "desktop app", usedBy: STACK },
    "Launchers & productivity": { kind: "desktop app", usedBy: STACK },
};

export const UNKNOWN_TOPIC: TopicUse = { kind: "unsorted", usedBy: "review" };
