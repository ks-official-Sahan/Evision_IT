import { test } from "node:test";
import assert from "node:assert/strict";
import loader from "./image-loader.mjs";

test("local images map to the smallest made width at or above the ask, as webp", () => {
  assert.equal(loader({ src: "/logo/logo_dark.png", width: 256 }), "/w/logo/logo_dark-384.webp");
  assert.equal(loader({ src: "/logo/a.jpg", width: 640 }), "/w/logo/a-768.webp");
  assert.equal(loader({ src: "/logo/a.JPEG", width: 1280 }), "/w/logo/a-1280.webp");
  assert.equal(loader({ src: "/logo/a.webp", width: 1500 }), "/w/logo/a-1920.webp");
  assert.equal(loader({ src: "/logo/a.avif", width: 3840 }), "/w/logo/a-1920.webp");
});

test("cloudinary urls get a width transform", () => {
  assert.equal(
    loader({ src: "https://res.cloudinary.com/demo/image/upload/v1/a.jpg", width: 640 }),
    "https://res.cloudinary.com/demo/image/upload/w_640,q_auto,f_auto/v1/a.jpg",
  );
});

test("anything else goes out unchanged", () => {
  for (const src of [
    "https://assets.aceternity.com/logo-dark.png",
    "/placeholder.svg",
    "/logo/square/logo_dark.png",
    "/images/blog/a.jpg",
    "/logo/a.gif",
  ])
    assert.equal(loader({ src, width: 640 }), src);
});
