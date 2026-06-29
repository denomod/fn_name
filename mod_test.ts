import { assertEquals } from "jsr:@std/assert@^1.0.0";

import name from "./mod.ts";

Deno.test({
  name: "it is exported as a function",
  fn(): void {
    assertEquals(typeof name, "function");
  },
});

Deno.test({
  name: "can extract the name from a function declaration",
  fn(): void {
    function foobar() {}
    assertEquals(name(foobar), "foobar");
  },
});

Deno.test({
  name: "can extract the name from a function expression",
  fn(): void {
    const a = function bar() {};
    assertEquals(name(a), "bar");
  },
});

Deno.test({
  name: "can be overridden using displayName",
  fn(): void {
    const a = function bar() {};
    (a as { displayName?: string }).displayName = "bro";
    assertEquals(name(a), "bro");
  },
});

Deno.test({
  name: "works with constructed instances",
  fn(): void {
    function Bar() {}
    const foo = new (Bar as unknown as new () => object)();
    assertEquals(name(foo), "Bar");
  },
});

Deno.test({
  name: "works with anonymous",
  fn(): void {
    assertEquals(name(function () {}), "anonymous");
  },
});

Deno.test({
  name: "returns the className if we were not given a function",
  fn(): void {
    assertEquals(name("string"), "String");
  },
});

//
// Test if the env supports async functions, if so add a test to ensure
// that we will work with async functions.
//
let asyncfn = true;
try {
  new Function("return async function hello() {}")();
} catch {
  asyncfn = false;
}

if (asyncfn) {
  Deno.test({
    name: "detects the name of async functions",
    fn(): void {
      const fn = new Function("return async function hello() {}")();
      assertEquals(name(fn), "hello");
    },
  });
}

//
// Test that this env supports generators, if so add a test to ensure that
// we will work with generators.
//
let generators = true;
try {
  new Function("return function* generator() {}")();
} catch {
  generators = false;
}

if (generators) {
  Deno.test({
    name: "detects the name of a generator",
    fn(): void {
      const fn = new Function("return function* hello() {}")();
      assertEquals(name(fn), "hello");
    },
  });
}
