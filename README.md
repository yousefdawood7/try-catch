<div align="center">

# 🛡️ @yd7/try-catch

**Stop writing `try/catch` everywhere. Get a typed `{ data, error }` result instead.**

[![npm version](https://img.shields.io/npm/v/@yd7/try-catch?style=flat-square&color=cb3837&logo=npm)](https://www.npmjs.com/package/@yd7/try-catch)
[![license](https://img.shields.io/npm/l/@yd7/try-catch?style=flat-square&color=blue)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-ready-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?style=flat-square)](./package.json)

</div>

---

## ✨ Why?

`try/catch` is great, but it has a few annoyances:

- 😵 Variables declared inside `try` aren't visible outside it
- 🪆 Nested `try/catch` blocks get ugly fast
- 🤷 The `error` in `catch` is untyped

`@yd7/try-catch` wraps your code and gives you back a plain object, so errors become **values** you can check, just like in Go or Rust:

```ts
const { data, error } = tryCatch(() => JSON.parse(text));

if (error) {
  console.error("Invalid JSON 😢", error);
  return;
}

console.log(data); // ✅ TypeScript knows `data` is not null here
```

## 🚀 Features

- 🎯 **Fully typed**: `data` and `error` narrow automatically after an `if (error)` check
- 🪶 **Tiny**: zero dependencies
- 🔀 **Sync and async**: two focused functions, so the types never lie
- 🚫 **Compile-time guard**: passing a promise-returning function to the sync version is a type error
- 📦 **Dual package**: works with both ESM (`import`) and CommonJS (`require`)
- 🌳 **Tree-shakeable**: `sideEffects: false`

## 📦 Installation

```bash
# npm
npm install @yd7/try-catch

# pnpm
pnpm add @yd7/try-catch

# yarn
yarn add @yd7/try-catch
```

## 🧑‍💻 Usage

### ⚡ Synchronous: `tryCatch`

```ts
import { tryCatch } from "@yd7/try-catch";

const { data, error } = tryCatch(() => JSON.parse('{"hello":"world"}'));

if (error) {
  // handle the failure
} else {
  console.log(data.hello); // "world"
}
```

### 🌐 Asynchronous: `tryCatchAsync`

```ts
import { tryCatchAsync } from "@yd7/try-catch";

const { data, error } = await tryCatchAsync(async () => {
  const res = await fetch("https://api.example.com/users/1");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
});

if (error) {
  console.error("Request failed 💥", error.message);
  return;
}

console.log("Got user 🎉", data);
```

### 🏷️ Custom error type

The second generic is the error type. It defaults to `Error`:

```ts
class ApiError extends Error {
  status = 500;
}

const { error } = await tryCatchAsync<User, ApiError>(() => getUser(id));

if (error) console.log(error.status);
```

> ⚠️ JavaScript lets you `throw` anything (even a string), so the error type is a convenience, not a guarantee. If you call code you don't control, treat `error` with care.

## 🧠 How it works

Every call returns one of two shapes:

| Outcome    | `data`     | `error`          |
| ---------- | ---------- | ---------------- |
| ✅ Success | your value | `null`           |
| ❌ Failure | `null`     | the thrown value |

Because it's a **discriminated union**, checking `error` tells TypeScript which shape you have.

> 💡 Branch on `error`, not on `data`. A function can legitimately return `null`, which is still a success.

## 🚧 Sync vs async: why two functions?

A single function can't know whether a function that throws _would have_ returned a promise. So the two cases are separate, and each one is honest about what it returns:

|                            | `tryCatch`       | `tryCatchAsync`     |
| -------------------------- | ---------------- | ------------------- |
| Returns                    | result           | `Promise` of result |
| Catches immediate throws   | ✅               | ✅                  |
| Catches promise rejections | ➖ (not allowed) | ✅                  |

If you accidentally pass an async function to `tryCatch`, TypeScript stops you:

```ts
tryCatch(() => 5); // ✅ OK
tryCatch(async () => 5); // ❌ Type error: use tryCatchAsync instead
tryCatch(() => fetch("/x")); // ❌ Type error: use tryCatchAsync instead
```

**Rule of thumb:** if a Promise is involved anywhere, use `tryCatchAsync`. 🧭

## 🔧 API

```ts
function tryCatch<TData, TError = Error>(
  operation: () => TData, // must not return a Promise
): { data: TData; error: null } | { data: null; error: TError };

function tryCatchAsync<TData, TError = Error>(
  operation: () => Promise<TData>,
): Promise<{ data: TData; error: null } | { data: null; error: TError }>;
```

## 🖥️ Compatibility

- 🟢 Node.js `>= 18`
- 🌍 Modern browsers and bundlers
- 📘 TypeScript with full type definitions included

## 🤝 Contributing

Issues and pull requests are welcome! 💜

```bash
git clone https://github.com/yousefdawood7/try-catch.git
cd try-catch
pnpm install
pnpm typecheck
pnpm build
```

## 📄 License

[MIT](./LICENSE) © [Yousef Dawood](https://github.com/yousefdawood7)

---

<div align="center">

Made with ❤️ by **Yousef Dawood**

⭐ If this helped you, consider giving the repo a star!

</div>
