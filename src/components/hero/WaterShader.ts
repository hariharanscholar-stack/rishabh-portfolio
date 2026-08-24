export const injectWaterShader = (shader: any, uniforms: any) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uImpactTime = uniforms.uImpactTime;
    
    // Inject uniforms and functions
    shader.vertexShader = `
      uniform float uTime;
      uniform float uImpactTime;
      
      float random(vec2 st) {
          return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
      }
      
      vec3 calculateWaterDeformation(vec3 position) {
          vec3 pos = position;
          if (uImpactTime >= 0.0) {
              float t = max(0.0, uTime - uImpactTime);
              float d = length(pos.xy);
              
              float waveSpeed = 12.0;
              float crownRadius = t * waveSpeed;
              
              float craterMask = smoothstep(crownRadius, crownRadius - 0.8, d);
              float craterDepth = craterMask * -0.3 * exp(-t * 12.0);
              
              float rimWidth = 0.2 + t * 0.8;
              float rimMask = exp(-pow((d - crownRadius) / rimWidth, 2.0));
              
              float angle = atan(pos.y, pos.x);
              float noise = random(vec2(floor(angle * 10.0), 1.0)) * 0.5 + 0.5;
              float spikes = pow(max(0.0, sin(angle * 14.0)), 6.0) * noise;
              float rimHeight = rimMask * (0.2 + spikes * 0.6) * exp(-t * 6.0);
              
              float jetTime = max(0.0, t - 0.18);
              float jetMask = exp(-pow(d / 0.25, 2.0));
              float jetHeight = jetMask * 1.2 * sin(min(jetTime * 10.0, 3.14159)) * exp(-jetTime * 3.0);
              
              float ripple1 = sin((d - crownRadius) * 10.0 - t * 50.0);
              float ripple2 = sin((d - crownRadius) * 20.0 - t * 70.0) * 0.3;
              float rippleMask = smoothstep(crownRadius - 0.2, crownRadius + 1.0, d) * exp(-(d - crownRadius) * 0.3);
              float rippleHeight = (ripple1 + ripple2) * rippleMask * 0.05 * exp(-t * 2.0);
              
              pos.z += craterDepth + rimHeight + jetHeight + rippleHeight;
          }
          return pos;
      }
    ` + shader.vertexShader;

    // Properly compute objectNormal before it is processed by three.js normal matrix chunks
    shader.vertexShader = shader.vertexShader.replace(
      '#include <beginnormal_vertex>',
      `
      // Calculate normal via finite differences for accurate PBR lighting on the displaced surface
      float eps = 0.01;
      vec3 pX = calculateWaterDeformation(position + vec3(eps, 0, 0));
      vec3 pY = calculateWaterDeformation(position + vec3(0, eps, 0));
      vec3 pZ = calculateWaterDeformation(position);
      
      vec3 tangentX = normalize(pX - pZ);
      vec3 tangentY = normalize(pY - pZ);
      
      vec3 objectNormal = normalize(cross(tangentX, tangentY));
      `
    );

    // Apply the deformation to the vertex position
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
      vec3 transformed = calculateWaterDeformation(position);
      `
    );
};
