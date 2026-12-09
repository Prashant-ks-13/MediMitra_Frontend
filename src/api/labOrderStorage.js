const LAB_ORDERS_KEY = "medimitra.mock.labOrders";

export function readLabOrders() {
  const raw = localStorage.getItem(LAB_ORDERS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function writeLabOrders(orders) {
  localStorage.setItem(LAB_ORDERS_KEY, JSON.stringify(orders));
}
