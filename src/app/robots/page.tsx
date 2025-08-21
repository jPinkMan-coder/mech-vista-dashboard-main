import { RobotDetailPage } from "@/components/pages/RobotDetailPage";

export default function RobotDetail({ params }: { params: { robotId: string } }) {
  return <RobotDetailPage robotId={params.robotId} />;
}