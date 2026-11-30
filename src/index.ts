type Success<TData> = {
  data: TData;
  error: null;
};

type Failure<TError> = {
  data: null;
  error: TError;
};

type ResultSync<TData, TError> = Success<TData> | Failure<TError>;
type ResultAsync<TData, TError> = Promise<ResultSync<TData, TError>>;
type OperationSync<TData> = () => TData;
type OperationAsync<TData> = () => Promise<TData>;

export function tryCatch<TData, TError = Error>(
  operation: TData extends PromiseLike<unknown> ? never : OperationSync<TData>,
): ResultSync<TData, TError> {
  try {
    const result = operation();

    return { data: result, error: null };
  } catch (error) {
    return { data: null, error: error as TError };
  }
}

export async function tryCatchAsync<TData, TError = Error>(
  operation: OperationAsync<TData>,
): ResultAsync<TData, TError> {
  try {
    const data = await operation();

    return { data, error: null };
  } catch (error) {
    return { data: null, error: error as TError };
  }
}
