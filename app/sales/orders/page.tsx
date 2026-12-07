import { OrdersContent } from "@/components/sales/orders/orders-content";

export default function OrdersPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Orders</h1>
      <OrdersContent />
    </div>
  );
}