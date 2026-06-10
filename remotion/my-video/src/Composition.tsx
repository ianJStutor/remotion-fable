import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  Easing,
  interpolate,
} from "remotion";

const BG_COLOR = "#141413";
const TEXT_COLOR = "#F5F1E8";
const ACCENT_COLOR = "#D97757";

const SAFE_TOP = 150;
const SAFE_BOTTOM = 170;
const SAFE_LEFT = 60;
const SAFE_RIGHT = 60;

const Scene1 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Main headline: fades and scales in (0-2s)
  const headlineOpacity = interpolate(frame, [0, fps * 2], [0, 1], {
    extrapolateRight: "clamp",
  });
  const headlineScale = interpolate(frame, [0, fps * 2], [0.8, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.ease),
  });

  // Orange accent: appears at 2.5s
  const accentOpacity = interpolate(frame, [fps * 2.5, fps * 3.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const accentScale = interpolate(frame, [fps * 2.5, fps * 3.5], [0.8, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.ease),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: BG_COLOR }}>
      <div
        style={{
          position: "absolute",
          top: SAFE_TOP,
          left: SAFE_LEFT,
          right: SAFE_RIGHT,
          fontSize: 56,
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontWeight: 600,
          color: TEXT_COLOR,
          lineHeight: 1.3,
          opacity: headlineOpacity,
          transform: `scale(${headlineScale})`,
          transformOrigin: "left top",
        }}
      >
        The most capable model you can use
      </div>
      <div
        style={{
          position: "absolute",
          top: SAFE_TOP + 120,
          left: SAFE_LEFT,
          right: SAFE_RIGHT,
          fontSize: 56,
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontWeight: 600,
          color: ACCENT_COLOR,
          lineHeight: 1.3,
          opacity: accentOpacity,
          transform: `scale(${accentScale})`,
          transformOrigin: "left top",
        }}
      >
        (with a catch)
      </div>
    </AbsoluteFill>
  );
};

const Scene2 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lines = [
    "State-of-the-art at coding, vision, and long tasks",
    "Built on Anthropic's Mythos class",
    "But it hands sensitive work to a safer model",
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: BG_COLOR }}>
      {lines.map((line, idx) => {
        const lineStartFrame = fps * (idx * 2);
        const lineOpacity = interpolate(
          frame,
          [lineStartFrame, lineStartFrame + fps * 0.6],
          [0, 1],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        );
        const lineY = interpolate(
          frame,
          [lineStartFrame, lineStartFrame + fps * 0.8],
          [40, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.ease),
          }
        );

        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              top: SAFE_TOP + idx * 140,
              left: SAFE_LEFT,
              right: SAFE_RIGHT,
              fontSize: 36,
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontWeight: 500,
              color: TEXT_COLOR,
              lineHeight: 1.4,
              opacity: lineOpacity,
              transform: `translateY(${lineY}px)`,
            }}
          >
            {line}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Scene3 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title stays visible
  const titleOpacity = interpolate(frame, [0, fps * 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Underline wipe from left to right over 1 second
  const underlineProgress = interpolate(frame, [fps * 1, fps * 2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.ease),
  });

  // Small tag appears after underline finishes
  const tagOpacity = interpolate(frame, [fps * 2.2, fps * 2.8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tagScale = interpolate(frame, [fps * 2.2, fps * 2.8], [0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.ease),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BG_COLOR,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Main Title */}
      <div
        style={{
          fontSize: 72,
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontWeight: 700,
          color: TEXT_COLOR,
          textAlign: "center",
          opacity: titleOpacity,
          marginBottom: 40,
        }}
      >
        First Look: Claude Fable 5
      </div>

      {/* Underline that wipes in */}
      <div
        style={{
          width: 400,
          height: 3,
          backgroundColor: ACCENT_COLOR,
          marginBottom: 40,
          clipPath: `inset(0 ${100 - underlineProgress * 100}% 0 0)`,
          opacity: titleOpacity,
        }}
      />

      {/* Small tag */}
      <div
        style={{
          fontSize: 28,
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontWeight: 400,
          color: ACCENT_COLOR,
          opacity: tagOpacity,
          transform: `scale(${tagScale})`,
          transformOrigin: "center",
        }}
      >
        Watch the course
      </div>
    </AbsoluteFill>
  );
};

export const MyComposition = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BG_COLOR }}>
      <Sequence from={0} durationInFrames={150}>
        <Scene1 />
      </Sequence>
      <Sequence from={150} durationInFrames={240}>
        <Scene2 />
      </Sequence>
      <Sequence from={390} durationInFrames={150}>
        <Scene3 />
      </Sequence>
    </AbsoluteFill>
  );
};
