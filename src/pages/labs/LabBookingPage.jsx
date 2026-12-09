import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getLab, getLabTests } from "../../api/labDirectoryApi.js";
import { getCollectionSlots, bookLabOrder } from "../../api/labOrderApi.js";
import { createPaymentIntent } from "../../api/paymentsApi.js";
import TestSelector from "../../components/labs/TestSelector.jsx";
import CollectionSlotPicker from "../../components/labs/CollectionSlotPicker.jsx";
import Button from "../../components/Button.jsx";
import { formatMoney } from "../../lib/formatMoney.js";
import { paymentCheckoutPath } from "../../app/paths.js";

function LabBookingPage() {
  const { labId } = useParams();
  const navigate = useNavigate();
  const [lab, setLab] = useState(null);
  const [tests, setTests] = useState(null);
  const [slots, setSlots] = useState(null);
  const [selectedTestIds, setSelectedTestIds] = useState([]);
  const [collectionType, setCollectionType] = useState("WALK_IN");
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getLab(labId).then(setLab);
    getLabTests(labId).then(setTests);
    getCollectionSlots().then(setSlots);
  }, [labId]);

  function toggleTest(testId) {
    setSelectedTestIds((prev) =>
      prev.includes(testId) ? prev.filter((id) => id !== testId) : [...prev, testId],
    );
  }

  async function handleConfirm() {
    setSubmitting(true);
    try {
      const selectedTests = tests.filter((test) => selectedTestIds.includes(test.id));
      const order = await bookLabOrder({ lab, tests: selectedTests, collectionType, slot: selectedSlot });
      const payment = await createPaymentIntent({
        type: "LAB_ORDER",
        referenceId: order.id,
        amount: order.totalPrice,
        description: `Lab tests at ${lab.name}`,
      });
      navigate(paymentCheckoutPath(payment.id));
    } finally {
      setSubmitting(false);
    }
  }

  if (!lab || !tests || !slots) {
    return <p className="text-sm text-slate-400 dark:text-slate-500">Loading…</p>;
  }

  const total = tests.filter((test) => selectedTestIds.includes(test.id)).reduce((sum, test) => sum + test.price, 0);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{lab.name}</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{lab.city}</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">Select tests</p>
        <TestSelector tests={tests} selectedIds={selectedTestIds} onToggle={toggleTest} />
      </div>

      {selectedTestIds.length > 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">Collection</p>
          <div className="mb-4 flex gap-2">
            <button
              type="button"
              onClick={() => setCollectionType("WALK_IN")}
              className={`rounded-md border px-3 py-1.5 text-sm ${
                collectionType === "WALK_IN"
                  ? "border-brand-500 bg-brand-50 text-brand-700 dark:border-brand-500 dark:bg-brand-900/40 dark:text-brand-300"
                  : "border-slate-200 dark:border-slate-700 dark:text-slate-300"
              }`}
            >
              Walk-in
            </button>
            {lab.homeCollection ? (
              <button
                type="button"
                onClick={() => setCollectionType("HOME")}
                className={`rounded-md border px-3 py-1.5 text-sm ${
                  collectionType === "HOME"
                    ? "border-brand-500 bg-brand-50 text-brand-700 dark:border-brand-500 dark:bg-brand-900/40 dark:text-brand-300"
                    : "border-slate-200 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                Home collection
              </button>
            ) : null}
          </div>
          <CollectionSlotPicker slots={slots} selectedSlotId={selectedSlot?.id} onSelect={setSelectedSlot} />
        </div>
      ) : null}

      {selectedSlot ? (
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Total: {formatMoney(total)}</p>
          <div className="w-40">
            <Button onClick={handleConfirm} loading={submitting}>
              Confirm booking
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default LabBookingPage;
