interface Robot {
  id: string;
  name: string;
  status: string;
  model: string;
  location: string;
  battery: number;
  lastMaintenance: string;
  uptime: string;
}

const dummyRobots: Robot[] = [
  {
    id: "robot-1",
    name: "AlphaBot",
    status: "Active",
    model: "XYZ-1000",
    location: "Warehouse A",
    battery: 85,
    lastMaintenance: "2023-10-26",
    uptime: "120 days",
  },
  {
    id: "robot-2",
    name: "BetaBot",
    status: "Idle",
    model: "ABC-500",
    location: "Assembly Line 1",
    battery: 92,
    lastMaintenance: "2023-11-15",
    uptime: "90 days",
  },
  {
    id: "robot-3",
    name: "GammaBot",
    status: "Offline",
    model: "PQR-2000",
    location: "Charging Station",
    battery: 10,
    lastMaintenance: "2023-09-01",
    uptime: "15 days",
  },
];

export async function getAllRobots(): Promise<Robot[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(dummyRobots);
    }, 500);
  });
}

export async function getRobotById(id: string): Promise<Robot | undefined> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(dummyRobots.find((robot) => robot.id === id));
    }, 500);
  });
}
