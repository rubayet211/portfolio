import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import emailjs from "@emailjs/browser";
import ContactForm from "@/components/ContactForm";

vi.mock("@emailjs/browser", () => ({
  default: {
    send: vi.fn(),
  },
}));

async function fillValidForm(user) {
  await user.type(screen.getByLabelText(/Your name/i), "Alex Founder");
  await user.type(screen.getByLabelText(/Email address/i), "alex@startup.io");
  await user.type(screen.getByLabelText(/Project summary/i), "SaaS MVP build");
  await user.type(
    screen.getByLabelText(/What are we building\?/i),
    "Need an MVP with Stripe subscriptions and admin tooling."
  );
}

describe("ContactForm fallback behavior", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    vi.clearAllMocks();
    process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID = "svc_test";
    process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID = "tpl_test";
    process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY = "pk_test";
  });

  afterEach(() => {
    cleanup();
    process.env = { ...originalEnv };
    vi.unstubAllGlobals();
  });

  it("falls back to EmailJS when /api/contact rejects with a network error", async () => {
    const user = userEvent.setup();
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    emailjs.send.mockResolvedValue({ status: 200, text: "OK" });

    render(<ContactForm />);
    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /Send project inquiry/i }));

    await waitFor(() => {
      expect(emailjs.send).toHaveBeenCalledTimes(1);
    });
    expect(await screen.findByText(/Message received/i)).toBeInTheDocument();
  });

  it("falls back to EmailJS when /api/contact returns 503 unconfigured", async () => {
    const user = userEvent.setup();
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 503,
        json: async () => ({ ok: false, code: "SERVER_DELIVERY_UNCONFIGURED" }),
      })
    );
    emailjs.send.mockResolvedValue({ status: 200, text: "OK" });

    render(<ContactForm />);
    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /Send project inquiry/i }));

    await waitFor(() => {
      expect(emailjs.send).toHaveBeenCalledTimes(1);
    });
    expect(await screen.findByText(/Message received/i)).toBeInTheDocument();
  });

  it("does not bypass server rate limiting (429) via EmailJS fallback", async () => {
    const user = userEvent.setup();
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 429,
        json: async () => ({ ok: false, error: "Too many submissions." }),
      })
    );

    render(<ContactForm />);
    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /Send project inquiry/i }));

    expect(await screen.findByText(/Too many submissions\./i)).toBeInTheDocument();
    expect(emailjs.send).not.toHaveBeenCalled();
  });
});
