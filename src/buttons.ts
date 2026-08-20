export const buttonNav = (isActive: boolean) => `
  w-full
  min-w-0
  rounded-xl
  px-3
  py-3
  text-center
  text-xs
  transition-all
  duration-200
  sm:text-sm
  lg:px-5
  lg:text-left
  ${
    isActive
      ? "border border-blue-300/20 bg-blue-300/10 text-blue-200"
      : "border border-transparent text-white/50 hover:bg-white/5 hover:text-white"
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