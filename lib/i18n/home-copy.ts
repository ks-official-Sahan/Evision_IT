import type en from "./dictionaries/en.json";

/** Shape of the home page copy; every locale dictionary carries the same keys. */
export type HomeCopy = (typeof en)["home"];
