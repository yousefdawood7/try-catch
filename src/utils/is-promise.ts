export function isPromise<TValue>(
  value: unknown,
): value is PromiseLike<TValue> {
  return (
    value !== null &&
    (typeof value === "object" || typeof value === "function") &&
    "then" in value &&
    typeof value.then === "function"
  );
}
