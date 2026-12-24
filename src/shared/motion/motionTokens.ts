export const EASE_SILK_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
export const EASE_DRAWER: [number, number, number, number] = [0.32, 0.72, 0, 1];
export const EASE_SILK_INOUT: [number, number, number, number] = [0.77, 0, 0.175, 1];

export const SPRING_TACTILE = {
  type: "spring" as const,
  stiffness: 320,
  damping: 32,
  mass: 0.9,
};
