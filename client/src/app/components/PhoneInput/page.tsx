import "@/app/globals.scss";

export default function PhoneInput() {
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
        placeholder="+32 XXX XXX XXX"
        required
      />
    </div>
  );
}
