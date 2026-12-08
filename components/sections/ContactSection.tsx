"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
};

const submissionError =
  "We could not submit your enquiry. Your details are still here. Please try again or email info@onnanunity.com.";

export default function ContactSection({
  initial,
  options,
}: {
  initial: string;
  options: { value: string; label: string }[];
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ defaultValues: { interest: initial } });
  const [result, setResult] = useState("");
  const required = (v: string) => !!v?.trim() || "Please complete this field.";
  const submit = async (data: FormValues) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok || !(await response.json()).success) throw new Error();
      setResult("Thank you. Your enquiry has been accepted.");
      reset();
    } catch {
      setResult(submissionError);
    }
  };
  const attrs = (name: keyof FormValues) => ({
    id: name,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? name + "-error" : undefined,
  });
  const error = (name: keyof FormValues) =>
    errors[name] && (
      <span role="alert" className="error" id={name + "-error"}>
        {errors[name]?.message}
      </span>
    );
  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit(submit)}>
      <div className="form-grid">
        {(
          [
            ["firstName", "First name", "text", "given-name"],
            ["lastName", "Last name", "text", "family-name"],
            ["email", "Email address", "email", "email"],
            ["phone", "Phone (optional)", "tel", "tel"],
          ] as const
        ).map(([key, label, type, complete]) => (
          <label key={key} htmlFor={key}>
            {label}
            <input
              {...attrs(key)}
              type={type}
              autoComplete={complete}
              required={key !== "phone"}
              {...register(key, {
                validate: key === "phone" ? undefined : required,
                ...(key === "email" && {
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "Enter a valid email address.",
                  },
                }),
              })}
            />
            {error(key)}
          </label>
        ))}
      </div>
      <label htmlFor="interest">
        Area of interest
        <select
          {...attrs("interest")}
          required
          {...register("interest", { validate: required })}
        >
          <option value="">Select an interest</option>
          {options.map((o) => (
            <option value={o.value} key={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        {error("interest")}
      </label>
      <label htmlFor="message">
        Message
        <textarea
          {...attrs("message")}
          rows={5}
          required
          {...register("message", { validate: required })}
        />
        {error("message")}
      </label>
      <button type="submit" disabled={isSubmitting} className="btn">
        {isSubmitting ? "Submitting enquiry…" : "Send enquiry"}
        <ArrowUpRight size={18} aria-hidden />
      </button>
      <div className="contact-status">
        <span aria-hidden="true">{submissionError}</span>
        <p role="status">{isSubmitting ? "" : result}</p>
      </div>
    </form>
  );
}
