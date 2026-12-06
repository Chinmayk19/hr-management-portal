import "@testing-library/jest-dom/vitest";

import { cleanup } from "@testing-library/react";

import {
  beforeAll,
  afterEach,
  afterAll,
  vi,
} from "vitest";

import { server } from "./mocks/server";

beforeAll(() => {
  server.listen({
    onUnhandledRequest: "error",
  });
});

afterEach(() => {
  cleanup();

  server.resetHandlers();

  localStorage.clear();
  sessionStorage.clear();
});

afterAll(() => {
  server.close();
});

Object.defineProperty(window, "matchMedia", {
  writable: true,
  configurable: true,

  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,

    addListener: vi.fn(),
    removeListener: vi.fn(),

    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),

    dispatchEvent: vi.fn(),
  })),
});

class ResizeObserverMock {
  observe() {}

  unobserve() {}

  disconnect() {}
}

vi.stubGlobal("ResizeObserver", ResizeObserverMock);