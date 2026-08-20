export const pageBackground =

"relative min-h-screen overflow-hidden bg-[#0b1220]";

export const heroTitle =
"text-5xl font-semibold tracking-tight text-white md:text-7xl";

export const mainContainer = `
  relative
  z-10
  mx-auto
  flex
  min-h-screen
  w-full
  items-start
  justify-center
  px-4
  pb-6
  pt-20

  sm:px-6

  lg:w-[92%]
  lg:items-center
  lg:px-0
  lg:py-6

  xl:w-[80%]

  2xl:w-[66%]
`;

export const innerContainer = `
  relative
  min-h-[500px]
  min-w-0
  w-full

  rounded-[32px]
  border
  border-white/10
  bg-[linear-gradient(180deg,rgba(120,145,170,0.24)_0%,rgba(90,110,135,0.16)_100%)]
  shadow-3xl
  backdrop-blur-md

  overflow-visible

  lg:h-[610px]
  lg:min-h-0
  lg:overflow-hidden
`;

export const outerContainer = `
  relative
  grid
  w-full
  grid-cols-1
  gap-6

  rounded-[24px]
  border
  border-white/5
  bg-[#91a4b7]/10

  p-4

  sm:p-6

  lg:min-h-[700px]
  lg:grid-cols-[320px_minmax(0,1fr)]
  lg:gap-[35px]
  lg:p-[45px]
`;