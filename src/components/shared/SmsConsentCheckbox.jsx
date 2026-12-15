import { Link } from "react-router-dom";

export const SMS_CONSENT_TEXT =
  "I agree to receive text messages from CoreHives. Message frequency varies. Msg and data rates may apply. Reply STOP to opt out, HELP for help.";

// Optional SMS opt-in checkbox. Must never be pre-checked (carrier / TCPA requirement).
export default function SmsConsentCheckbox({ id, checked, onChange, disabled, error }) {
  return (
    <div>
      <label
        htmlFor={id}
        className={`flex items-start gap-3 ${disabled ? "cursor-not-allowed opacity-70" : "cursor-pointer"}`}
      >
        <input
          id={id}
          type="checkbox"
          name="smsConsent"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="mt-0.5 h-4 w-4 flex-shrink-0 cursor-pointer rounded border border-white/20 bg-[#000405] accent-[#07BEB8]"
        />
        <span className="text-xs leading-relaxed text-white/60">
          {SMS_CONSENT_TEXT}{" "}
          <Link to="/terms" className="text-[#07BEB8] hover:underline">Terms</Link>
          {" & "}
          <Link to="/privacy" className="text-[#07BEB8] hover:underline">Privacy Policy</Link>.
        </span>
      </label>
      {error && <div className="text-red-400 text-xs mt-1">{error}</div>}
    </div>
  );
}
