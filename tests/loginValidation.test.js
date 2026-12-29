import { describe, expect, it } from "vitest";
import {
  validateEmail,
  validateForm,
  validatePassword,
} from "../components/login/loginValidation.js";

describe("Login form validation (Feature 1)", () => {
  // 3 normal cases
  it("normal 1: accepts a standard email and an 8-character password", () => {
    expect(validateEmail("student@example.com")).toBe("");
    expect(validatePassword("Pass1234")).toBe("");
    expect(validateForm("student@example.com", "Pass1234")).toEqual({});
  });

  it("normal 2: accepts an email with surrounding whitespace and a strong password", () => {
    expect(validateEmail("  user@scamchecker.org  ")).toBe("");
    expect(validatePassword("Strong!Pass99")).toBe("");
    expect(validateForm("  user@scamchecker.org  ", "Strong!Pass99")).toEqual(
      {}
    );
  });

  it("normal 3: accepts a subdomain plus-tagged email and a passphrase with spaces", () => {
    expect(validateEmail("alex.kumar+test@sub.example.co.in")).toBe("");
    expect(validatePassword("my safe pass")).toBe("");
    expect(
      validateForm("alex.kumar+test@sub.example.co.in", "my safe pass")
    ).toEqual({});
  });

  // 3 wrong inputs
  it("wrong input 1: rejects an email missing the @ symbol", () => {
    expect(validateForm("studentexample.com", "ValidPass123")).toEqual({
      email:
        "Please enter a valid email address (for example, name@example.com).",
    });
  });

  it("wrong input 2: rejects an email containing multiple @ symbols", () => {
    expect(validateForm("bad@@example.com", "ValidPass123")).toEqual({
      email:
        "Please enter a valid email address (for example, name@example.com).",
    });
  });

  it("wrong input 3: rejects a password shorter than 8 characters", () => {
    expect(validateForm("student@example.com", "short12")).toEqual({
      password: "Password must be at least 8 characters long.",
    });
  });

  // 1 empty input
  it("empty input: returns required errors when email and password are empty", () => {
    expect(validateForm("", "")).toEqual({
      email: "Please enter your email address.",
      password: "Please enter your password.",
    });
  });

  // 1 very long input
  it("very long input: rejects an email over 254 chars and a 1000-char password", () => {
    const longEmail = `${"a".repeat(250)}@example.com`;
    const longPassword = "P".repeat(1000);
    const errors = validateForm(longEmail, longPassword);

    expect(errors.email).toBeTruthy();
    expect(errors.password).toBeTruthy();
  });
});
