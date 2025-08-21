import { CustomerDetailPage } from "@/components/pages/CustomerDetailPage";

export default function CustomerDetail({ params }: { params: { customerId: string } }) {
  return <CustomerDetailPage customerId={params.customerId} />;
}