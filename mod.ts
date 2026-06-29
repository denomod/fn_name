interface NameableValue {
  displayName?: unknown;
  name?: unknown;
  constructor?: {
    name?: unknown;
  };
  toString(): string;
}

/**
 * Extract names from functions.
 *
 * @param fn The value whose name we need to extract.
 * @returns The name of the function.
 */
export default function name(fn: unknown): string {
  const value = Object(fn) as NameableValue;
  const constructorName = value.constructor?.name;

  if (typeof value.displayName === "string" && constructorName) {
    return value.displayName;
  } else if (typeof value.name === "string" && value.name) {
    return value.name;
  }

  //
  // Check to see if the constructor has a name.
  //
  if (
    typeof fn === "object" &&
    constructorName &&
    typeof constructorName === "string"
  ) {
    return constructorName;
  }

  //
  // toString the given function and attempt to parse it out of it, or determine
  // the class.
  //
  let named = value.toString();
  const type = Object.prototype.toString.call(fn).slice(8, -1);

  if ("Function" === type) {
    named = named.substring(named.indexOf("(") + 1, named.indexOf(")"));
  } else {
    named = type;
  }

  return named || "anonymous";
}
