export const buttonNav = (isActive: boolean) => `
    w-full
    rounded-xl
    px-4
    py-3
    text-left
    text-sm
    transition-all
    duration-200
    ${
      isActive
        ? "bg-blue-300/10 text-blue-200 border border-blue-300/20"
        : "text-white/50 border border-transparent hover:bg-white/5 hover:text-white"
    }
  `

export const buttonLanguage = `
    flex
    items-center
    gap-3
    rounded-xl
    border
    border-white/10
    bg-white/5
    px-4
    py-2
    text-sm
    text-white/70
    backdrop-blur-md
    transition
    hover:bg-white/10
    hover:text-white
  `

export const buttonSelectLanguage = `
    flex
    w-full
    items-center
    gap-3
    rounded-lg
    px-4
    py-3
    text-left
    text-sm
    text-white/60
    transition
    hover:bg-white/10
    hover:text-white
  `