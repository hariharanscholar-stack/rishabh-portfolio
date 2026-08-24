export const SIMULATION_TIMING = {
  // Phase timings in seconds
  FALL_DURATION: 0.08,
  CRATER_DURATION: 0.10,
  CROWN_EXPANSION_DURATION: 0.20,
  JET_RISE_DURATION: 0.25,
  RIPPLE_DECAY_DURATION: 0.40,
  TOTAL_DURATION: 1.00,
  
  // Heights and scales
  DROPLET_START_HEIGHT: 1.5,
  DROPLET_RADIUS: 0.15,
};

export const GLOBAL_UNIFORMS = {
  uTime: { value: 0 },
  uImpactTime: { value: -1.0 },
};

export const PERFORMANCE_STATE = {
  tier: 2, // 2: High, 1: Mid, 0: Low
  idle: false,
};
