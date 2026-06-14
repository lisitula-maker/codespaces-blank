export const WEIGHT_CLASSES = {
  ipf: {
    male: ["59","66","74","83","93","105","120","120+"],
    female: ["47","52","57","63","69","76","84","84+"]
  },
  generic: {
    male: ["53","59","66","74","83","93","105","120","120+"],
    female: ["43","47","52","57","63","69","76","84","84+"]
  }
}

export function findClass(classes, weight) {
  for (let i = 0; i < classes.length; i++) {
    const c = classes[i]
    if (c.endsWith('+')) return classes[classes.length -1]
    const num = Number(c.replace('+',''))
    if (weight <= num) return c
  }
  return classes[classes.length -1]
}
