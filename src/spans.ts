export const authorSpan = `
    text-[10px] 
    font-medium
    uppercase 
    tracking-[0.25em] 
    text-blue-100/70
    `
export const languageSpanArrow = (menuOpen: boolean) => `
    text-[10px]
    transition-transform
    duration-200
    ${menuOpen ? "rotate-180" : ""}
    `