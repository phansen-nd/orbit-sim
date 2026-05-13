import { OrbitalBody, PositionHistoryQueue, createOrbitalBody } from "./models";

const sun = createOrbitalBody({
  name: "Sun",
  mass: 1.989e30,
  radius: 25,
  position: { x: 0, y: 0 },
  velocity: { x: 0, y: 0 },
  color: "#ffcc00",
});

const earth = createOrbitalBody({
  name: "Earth",
  mass: 5.972e24,
  radius: 5,
  position: {
    x: 1.5e11, // 1 AU aka 150 million meters
    y: 0,
  },
  velocity: {
    x: 0,
    y: 30000, // 30 km/s
  },
  color: "#287ab8",
});

const mars = createOrbitalBody({
  name: "Mars",
  mass: 6.39e23,
  radius: 4,
  position: {
    x: 2.28e11, // 1.52 AU aka 228 million meters
    y: 0,
  },
  velocity: {
    x: 0,
    y: 24000, // 24 km/s
  },
  color: "#9c2e35",
});

const mercury = createOrbitalBody({
  name: "Mercury",
  mass: 3.285e23,
  radius: 2,
  position: {
    x: 5.79e10, // 0.387 AU aka 57.9 million meters
    y: 0,
  },
  velocity: {
    x: 0,
    y: 48000, // 48 km/s
  },
  color: "#a99e93",
});

const venus = createOrbitalBody({
  name: "Venus",
  mass: 4.867e24,
  radius: 3,
  position: {
    x: 1.08e11, // 0.723 AU aka 108 million meters
    y: 0,
  },
  velocity: {
    x: 0,
    y: 35000, // 35 km/s
  },
  color: "#e5c68b",
});

const jupiter = createOrbitalBody({
  name: "Jupiter",
  mass: 1.898e27,
  radius: 7,
  position: {
    x: 7.78e11, // 5.2 AU aka 778 million meters
    y: 0,
  },
  velocity: {
    x: 0,
    y: 13000, // 13 km/s
  },
  color: "#e5c68b",
});

const bodies: OrbitalBody[] = [sun, mercury, venus, earth, mars, jupiter];

export const getBodies = (): OrbitalBody[] => {
  const rawBodies = JSON.parse(JSON.stringify(bodies));
  return rawBodies.map((body: any) => {
    body.pastPositions = new PositionHistoryQueue(100);
    return body;
  });
};
