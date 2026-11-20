//
// wrapper
//

export const random = () => Math.random()

export const randomInteger = (n) => Math.round(Math.random()*n)

export const randomMinMax = (min, max) => Math.round(Math.random() * (max - min) + min)
