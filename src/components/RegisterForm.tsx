import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { WHATSAPP_NUMBER, classOptions, site } from "@/content";
import { cn } from "@/lib/utils";

type Fields = { parent: string; phone: string; student: string; klass: string; school: string };
const empty: Fields = { parent: "", phone: "", student: "", klass: "", school: "" };

function buildMessage(f: Fields) {
  return [
    `Hi! I'm interested in ${site.name} for my child.`,
    ``,
    `Parent's name: ${f.parent.trim()}`,
    `Phone: ${f.phone.trim()}`,
    `Student's name: ${f.student.trim()}`,
    `Class: ${f.klass}`,
    `School: ${f.school.trim()}`,
  ].join("\n");
}

const inputCls = "h-12 rounded-xl border-2 border-ink bg-white px-4 text-base md:text-base focus-visible:ring-0";

export function RegisterForm() {
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState("");

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  function validate() {
    const e: typeof errors = {};
    if (!f.parent.trim()) e.parent = "Please enter your name.";
    if (!/^\+?[\d\s-]{10,15}$/.test(f.phone.trim())) e.phone = "Please enter a valid phone number (10 digits).";
    if (!f.student.trim()) e.student = "Please enter your child's name.";
    if (!f.klass) e.klass = "Please pick a class.";
    if (!f.school.trim()) e.school = "Please enter the school name.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function onSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) {
      setStatus("Please fix the highlighted fields.");
      return;
    }
    if (!WHATSAPP_NUMBER) {
      setStatus("WhatsApp isn't set up yet. Please use “Copy message” and send it to us.");
      return;
    }
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage(f))}`;
    window.open(url, "_blank", "noopener");
    setStatus("Opening WhatsApp… If it didn't open, use “Copy message” and send it to us.");
  }

  async function onCopy() {
    if (!validate()) {
      setStatus("Please fill in all fields before copying.");
      return;
    }
    const text = WHATSAPP_NUMBER ? `${buildMessage(f)}\n\n(WhatsApp: +${WHATSAPP_NUMBER})` : buildMessage(f);
    try {
      await navigator.clipboard.writeText(text);
      setStatus(WHATSAPP_NUMBER ? `Copied! Paste it into WhatsApp and send it to +${WHATSAPP_NUMBER}.` : "Copied!");
    } catch {
      setStatus("Couldn't copy automatically. Please select and copy the details manually.");
    }
  }

  const field = (k: Exclude<keyof Fields, "klass">, label: string, props: React.ComponentProps<typeof Input> = {}) => (
    <div className="grid gap-1.5">
      <Label htmlFor={k} className="text-base font-bold">
        {label}
      </Label>
      <Input
        id={k}
        name={k}
        value={f[k]}
        onChange={set(k)}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `${k}-err` : undefined}
        className={inputCls}
        {...props}
      />
      {errors[k] && (
        <p id={`${k}-err`} className="text-sm font-semibold text-destructive">
          {errors[k]}
        </p>
      )}
    </div>
  );

  return (
    <form noValidate onSubmit={onSubmit} className="sticker grid gap-5 rounded-3xl bg-white p-5 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("parent", "Parent's name", { autoComplete: "name" })}
        {field("phone", "Phone (WhatsApp)", { type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "98xxxxxxxx" })}
      </div>
      {field("student", "Student's name", { autoComplete: "off" })}

      <fieldset className="grid gap-1.5" aria-describedby={errors.klass ? "klass-err" : undefined}>
        <legend className="mb-1.5 text-base font-bold">Class</legend>
        <div className="flex gap-3">
          {classOptions.map((c) => (
            <label
              key={c}
              className={cn(
                "flex min-h-12 flex-1 cursor-pointer items-center justify-center rounded-xl border-2 border-ink font-heading font-bold has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-indigo",
                f.klass === c ? "bg-ink text-white" : "bg-white",
              )}
            >
              <input type="radio" name="klass" value={c} checked={f.klass === c} onChange={() => setF({ ...f, klass: c })} className="sr-only" />
              {c}
            </label>
          ))}
        </div>
        {errors.klass && (
          <p id="klass-err" className="text-sm font-semibold text-destructive">
            {errors.klass}
          </p>
        )}
      </fieldset>

      {field("school", "School", { autoComplete: "organization" })}

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" className="sticker press h-13 rounded-full sm:flex-1 bg-leaf font-heading text-lg font-bold text-white hover:bg-leaf">
          Send on WhatsApp
        </Button>
        <Button type="button" variant="outline" onClick={onCopy} className="sticker-sm h-13 rounded-full bg-paper px-6 font-heading text-lg font-bold">
          Copy message
        </Button>
      </div>

      <p role="status" aria-live="polite" className="min-h-6 text-base font-semibold">
        {status}
      </p>
      <p className="text-sm text-muted-foreground">
        Your details are only used to contact you about {site.name}. Nothing is stored on this website; the message goes straight to WhatsApp.
      </p>
    </form>
  );
}
