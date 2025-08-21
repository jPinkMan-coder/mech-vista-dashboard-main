import { RobotDetailPage } from "@/components/pages/RobotDetailPage";
import { RobotsPage } from "@/components/pages/RobotsPage";

export default function RobotDetail({ params }: { params: { robotId: string } }) {
  return <RobotsPage/>;
}