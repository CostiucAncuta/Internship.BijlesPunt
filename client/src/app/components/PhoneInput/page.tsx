import "@/app/globals.scss";

type PhoneInputProps = {
  onChange: (value: string) => void;
};

export default function PhoneInput({ onChange }: PhoneInputProps) {
  return (
    <div className="registration-form__field">
      <label htmlFor="phone" className="registration-form__label">
        Telefoonnummer:
      </label>
      <input
        className="registration-form__input"
        type="tel"
        id="phone"
        name="phone"
        placeholder="+(landcode) XXX XXX XXX"
        required
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
