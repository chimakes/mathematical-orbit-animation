uniform float uTime;

varying vec2 vUv;

#define PI 3.1415926535897932384626433832795

void main()
{
    vec2 center = vec2(0.5);
    float circleCount = 24.0;
    float minRadius = 0.02;
    float maxRadius = 0.48;
    float lineWidth = 0.0001;
    float dotSize = 0.0065;

    // divisors of 360
    float divisors[24] = float[24](
        1.0, 2.0, 3.0, 4.0, 5.0, 6.0,
        8.0, 9.0, 10.0, 12.0, 15.0, 18.0,
        20.0, 24.0, 30.0, 36.0, 40.0, 45.0,
        60.0, 72.0, 90.0, 120.0, 180.0, 360.0
    );
    
    vec3 backgroundColor = vec3(0.01, 0.012, 0.03);
    vec3 circleColor = vec3(0.12, 0.16, 0.28);
    vec3 dotColor = vec3(1.0, 0.72, 0.28);
    vec3 color = backgroundColor;

    float distToCenter = distance(vUv, center);

    for(float i = 1.0; i <= circleCount; i++)
    {
        float radius = minRadius + ((maxRadius - minRadius) / circleCount) * i;

        // draw circle line
        float circleLine = 1.0 - smoothstep(
            lineWidth,
            lineWidth + 0.002,
            abs(distToCenter - radius)
        );

        // calculate anagle, the dot makes one full circle every divisor seconds.
        int index = int(i) - 1;
        float divosor = divisors[index];
        float angle = uTime / divosor  * PI * 2.0;

        // Dot Position
        vec2 dotPosition = center + vec2(
            sin(angle),
            cos(angle)
        ) * radius;
        
        // Dot shape
        float dotDistance = distance(vUv, dotPosition);

        float dotShape = 1.0 - smoothstep(dotSize, dotSize + 0.003, dotDistance);

        color += circleLine * vec3(0.05);
        color += vec3(1.0) * dotShape * 3.0;
    }

    gl_FragColor = vec4(color, 1.0);
}