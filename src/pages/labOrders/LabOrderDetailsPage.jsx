import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getLabOrder, advanceLabOrder } from "../../api/labOrderApi.js";
import LabOrderStatusBadge from "../../components/labOrders/LabOrderStatusBadge.jsx";
import Button from "../../components/Button.jsx";
import { formatDay } from "../../lib/formatDate.js";
import { formatMoney } from "../../lib/formatMoney.js";

const NEXT_ACTION_LABEL = {
  BOOKED: "Mark sample collected",
  SAMPLE_COLLECTED: "Publish results",
};

function LabOrderDetailsPage() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(undefined);
  const [advancing, setAdvancing] = useState(false);

  useEffect(() => {
    getLabOrder(orderId).then(setOrder);
  }, [orderId]);

  async function handleAdvance() {
    setAdvancing(true);
    try {
      const updated = await advanceLabOrder(orderId);
      setOrder(updated);
    } finally {
      setAdvancing(false);
    }
  }

  if (order === undefined) {
    return <p className="text-sm text-slate-400 dark:text-slate-500">Loading…</p>;
  }

  if (order === null) {
    return <p className="text-sm text-slate-400 dark:text-slate-500">Lab order not found.</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{order.labName}</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {order.collectionType === "HOME" ? "Home collection" : "Walk-in"} ·{" "}
          {formatDay(order.collectionDate)} · {order.collectionWindow}
        </p>
      </div>

      <div className="max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Status</p>
          <LabOrderStatusBadge status={order.status} />
        </div>

        <div className="mt-4 flex flex-col gap-2 text-sm text-slate-700 dark:text-slate-300">
          {order.tests.map((test) => (
            <div key={test.id} className="flex justify-between">
              <span>{test.name}</span>
              <span>{formatMoney(test.price)}</span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between border-t border-slate-100 pt-2 text-sm font-semibold text-slate-900 dark:border-slate-700 dark:text-slate-100">
          <span>Total</span>
          <span>{formatMoney(order.totalPrice)}</span>
        </div>

        {order.results ? (
          <div className="mt-4">
            <p className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">Results</p>
            {order.results.map((result) => (
              <p key={result.testName} className="text-sm text-slate-700 dark:text-slate-300">
                {result.testName}: {result.value}
              </p>
            ))}
          </div>
        ) : null}

        {NEXT_ACTION_LABEL[order.status] ? (
          <div className="mt-6 w-48">
            <Button variant="secondary" onClick={handleAdvance} loading={advancing}>
              {NEXT_ACTION_LABEL[order.status]}
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default LabOrderDetailsPage;
