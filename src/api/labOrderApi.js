import { mockRequest } from "./mockClient.js";
import { readLabOrders, writeLabOrders } from "./labOrderStorage.js";
import { ApiError } from "./ApiError.js";

const COLLECTION_WINDOWS = ["8:00 AM – 10:00 AM", "5:00 PM – 7:00 PM"];
const DAYS_AHEAD = 4;

const STATUS_SEQUENCE = ["BOOKED", "SAMPLE_COLLECTED", "RESULTS_READY"];

function generateSlots() {
  const slots = [];
  const now = new Date();
  for (let dayOffset = 1; dayOffset <= DAYS_AHEAD; dayOffset += 1) {
    const day = new Date(now);
    day.setDate(now.getDate() + dayOffset);
    COLLECTION_WINDOWS.forEach((window) => {
      slots.push({ id: `${day.toDateString()}-${window}`, date: day.toISOString(), window });
    });
  }
  return slots;
}

export function getCollectionSlots() {
  return mockRequest(() => generateSlots());
}

export function bookLabOrder({ lab, tests, collectionType, slot }) {
  return mockRequest(() => {
    const orders = readLabOrders();
    const order = {
      id: `lab-order-${Date.now()}`,
      labId: lab.id,
      labName: lab.name,
      tests,
      collectionType,
      collectionDate: slot.date,
      collectionWindow: slot.window,
      status: "BOOKED",
      totalPrice: tests.reduce((sum, test) => sum + test.price, 0),
      results: null,
    };
    orders.push(order);
    writeLabOrders(orders);
    return order;
  });
}

export function getLabOrder(orderId) {
  return mockRequest(() => readLabOrders().find((order) => order.id === orderId) ?? null);
}

export function advanceLabOrder(orderId) {
  return mockRequest(() => {
    const orders = readLabOrders();
    const order = orders.find((entry) => entry.id === orderId);
    if (!order) {
      throw new ApiError("Lab order not found.", "NOT_FOUND");
    }
    const nextIndex = STATUS_SEQUENCE.indexOf(order.status) + 1;
    if (nextIndex >= STATUS_SEQUENCE.length) {
      return order;
    }
    order.status = STATUS_SEQUENCE[nextIndex];
    if (order.status === "RESULTS_READY") {
      order.results = order.tests.map((test) => ({
        testName: test.name,
        value: "Within range",
        flag: "NORMAL",
      }));
    }
    writeLabOrders(orders);
    return order;
  });
}
