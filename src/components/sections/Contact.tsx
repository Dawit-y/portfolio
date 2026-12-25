import emailjs from "@emailjs/browser";
import { CircleAlert, CircleCheck, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import Section from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/data";

const formSchema = z.object({
  name: z.string().trim().min(1, "Enter your name."),
  email: z
    .string()
    .trim()
    .email("Enter a full email address, like name@example.com."),
  message: z.string().trim().min(1, "Write a message."),
});

type Field = keyof z.infer<typeof formSchema>;
type Status = "idle" | "sending" | "sent" | "failed";

const fields: { name: Field; label: string; autoComplete: string }[] = [
  { name: "name", label: "Your name", autoComplete: "name" },
  { name: "email", label: "Your email", autoComplete: "email" },
  { name: "message", label: "Your message", autoComplete: "off" },
];

const Contact = () => {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const result = formSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!result.success) {
      const found = result.error.flatten().fieldErrors;
      setErrors({
        name: found.name?.[0],
        email: found.email?.[0],
        message: found.message?.[0],
      });
      setStatus("idle");
      const first = fields.find(({ name }) => found[name]);
      if (first) form.querySelector<HTMLElement>(`#${first.name}`)?.focus();
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      await emailjs.send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: result.data.name,
          from_email: result.data.email,
          message: result.data.message,
          to_name: "Dawit",
          to_email: profile.email,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY,
      );
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  return (
    <Section id="contact" title="Contact">
      <p className="max-w-[60ch] text-lg leading-relaxed">
        Hiring, or have a project in mind? Send me a message here, or write to{" "}
        <a
          href={`mailto:${profile.email}`}
          className="font-medium break-words underline underline-offset-4"
        >
          {profile.email}
        </a>
        .
      </p>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-10 grid max-w-2xl gap-6 sm:grid-cols-2"
      >
        {fields.map(({ name, label, autoComplete }) => {
          const error = errors[name];
          const shared = {
            id: name,
            name,
            autoComplete,
            required: true,
            "aria-invalid": Boolean(error),
            "aria-describedby": error ? `${name}-error` : undefined,
          };
          return (
            <div
              key={name}
              className={name === "message" ? "sm:col-span-2" : undefined}
            >
              <Label htmlFor={name} className="hand mb-2 text-lg">
                {label}
              </Label>
              {name === "message" ? (
                <Textarea {...shared} rows={6} className="min-h-36" />
              ) : (
                <Input
                  {...shared}
                  type={name === "email" ? "email" : "text"}
                  className="h-11"
                />
              )}
              {error && (
                <p
                  id={`${name}-error`}
                  className="mt-2 flex items-start gap-2 text-sm"
                >
                  <CircleAlert
                    className="mt-0.5 size-4 shrink-0 text-destructive"
                    aria-hidden="true"
                  />
                  {error}
                </p>
              )}
            </div>
          );
        })}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
          <Button
            type="submit"
            size="lg"
            className="text-lg"
            aria-disabled={status === "sending"}
          >
            <Send />
            {status === "sending" ? "Sending…" : "Send message"}
          </Button>
          <div role="status" className="min-w-0 flex-1 basis-60">
            {status === "sent" && (
              <p className="flex items-start gap-2">
                <CircleCheck
                  className="mt-0.5 size-5 shrink-0"
                  aria-hidden="true"
                />
                Message sent. I’ll reply by email.
              </p>
            )}
            {status === "failed" && (
              <p className="flex items-start gap-2">
                <CircleAlert
                  className="mt-0.5 size-5 shrink-0 text-destructive"
                  aria-hidden="true"
                />
                Your message wasn’t sent. Try again, or use the email address
                above.
              </p>
            )}
          </div>
        </div>
      </form>
    </Section>
  );
};

export default Contact;
