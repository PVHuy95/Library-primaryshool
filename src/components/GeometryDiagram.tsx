import type { DiagramArc, DiagramRightAngle, GeometryFigure } from '@/lib/types';

/** Chuẩn hóa véc-tơ (dx, dy) thành véc-tơ đơn vị. */
function unitVector(dx: number, dy: number): [number, number] {
  const length = Math.hypot(dx, dy) || 1;
  return [dx / length, dy / length];
}

/** Tính đường gấp khúc nhỏ biểu diễn kí hiệu góc vuông tại đỉnh (vx, vy). */
function rightAnglePath({ vx, vy, p1x, p1y, p2x, p2y, size = 10 }: DiagramRightAngle): string {
  const [u1x, u1y] = unitVector(p1x - vx, p1y - vy);
  const [u2x, u2y] = unitVector(p2x - vx, p2y - vy);
  const a1x = vx + u1x * size;
  const a1y = vy + u1y * size;
  const cornerX = a1x + u2x * size;
  const cornerY = a1y + u2y * size;
  const a2x = vx + u2x * size;
  const a2y = vy + u2y * size;
  return `M ${a1x.toFixed(1)} ${a1y.toFixed(1)} L ${cornerX.toFixed(1)} ${cornerY.toFixed(1)} L ${a2x.toFixed(1)} ${a2y.toFixed(1)}`;
}

/** Tính cung tròn nhỏ đánh dấu góc (luôn vẽ góc ≤ 180° giữa hai tia). */
function arcPath({ vx, vy, p1x, p1y, p2x, p2y, radius = 18 }: DiagramArc): string {
  const [u1x, u1y] = unitVector(p1x - vx, p1y - vy);
  const [u2x, u2y] = unitVector(p2x - vx, p2y - vy);
  const sx = vx + u1x * radius;
  const sy = vy + u1y * radius;
  const ex = vx + u2x * radius;
  const ey = vy + u2y * radius;
  const cross = u1x * u2y - u1y * u2x;
  const sweepFlag = cross >= 0 ? 1 : 0;
  return `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${radius} ${radius} 0 0 ${sweepFlag} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
}

/** Hiển thị hình vẽ hình học SVG rõ nét trên cả màn hình và bản in A4 đen trắng. */
export function GeometryDiagram({ figure }: { figure: GeometryFigure }) {
  return (
    <div className="geometry-figure">
      <svg
        viewBox={`0 0 ${figure.width} ${figure.height}`}
        width={figure.width}
        height={figure.height}
        role="img"
        aria-label={figure.alt}
      >
        {figure.polygons?.map((poly, index) => (
          <polygon
            key={`poly-${index}`}
            points={poly.points.map(([x, y]) => `${x},${y}`).join(' ')}
            fill={poly.fill ?? 'none'}
            stroke="#1f1f24"
            strokeWidth={1.8}
            strokeLinejoin="round"
            strokeDasharray={poly.dashed ? '5 4' : undefined}
          />
        ))}

        {figure.circles?.map((circle, index) => (
          <circle
            key={`circle-${index}`}
            cx={circle.cx}
            cy={circle.cy}
            r={circle.r}
            fill={circle.fill ?? 'none'}
            stroke="#1f1f24"
            strokeWidth={1.8}
          />
        ))}

        {figure.lines?.map((line, index) => (
          <line
            key={`line-${index}`}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="#1f1f24"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeDasharray={line.dashed ? '5 4' : undefined}
          />
        ))}

        {figure.rightAngles?.map((ra, index) => (
          <path
            key={`ra-${index}`}
            d={rightAnglePath(ra)}
            fill="none"
            stroke="#1f1f24"
            strokeWidth={1.3}
          />
        ))}

        {figure.arcs?.map((arc, index) => (
          <path
            key={`arc-${index}`}
            d={arcPath(arc)}
            fill="none"
            stroke="#1f1f24"
            strokeWidth={1.3}
          />
        ))}

        {figure.points?.map((point, index) => (
          <g key={`pt-${index}`}>
            <circle cx={point.x} cy={point.y} r={3.2} fill="#1f1f24" />
            {point.label && (
              <text
                x={point.x + (point.dx ?? 0)}
                y={point.y + (point.dy ?? -9)}
                textAnchor="middle"
                fontSize={14}
                fontWeight={700}
                fontFamily="'Times New Roman', Times, serif"
                fill="#1f1f24"
              >
                {point.label}
              </text>
            )}
          </g>
        ))}

        {figure.texts?.map((item, index) => (
          <text
            key={`txt-${index}`}
            x={item.x}
            y={item.y}
            textAnchor={item.anchor ?? 'middle'}
            fontSize={13.5}
            fontFamily="'Times New Roman', Times, serif"
            fill="#1f1f24"
          >
            {item.text}
          </text>
        ))}
      </svg>
    </div>
  );
}
