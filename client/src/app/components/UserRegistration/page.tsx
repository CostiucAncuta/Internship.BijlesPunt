// "use client";

// import dynamic from "next/dynamic";
// import { useState } from "react";
// import "react-phone-input-2/lib/style.css";
import styles from "./page.module.scss";
import Student from "../Student/page";
import ContactPerson from "../ContactPerson/page";

// const PhoneInput = dynamic(() => import("react-phone-input-2"), { ssr: false });

export default function UserRegistration() {
    // const [phoneNumber, setPhoneNumber] = useState("");
  
    // const handleSubmit = (e) => {
    //   e.preventDefault();
    //   console.log("Phone Number:", phoneNumber);
    //   alert(Submitted phone number: ${phoneNumber});
    // };
  
    return (
      <div className={styles.page}>
        <form className={styles["registration-form"]}>
          <div>
            <h2>General Information</h2>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="first-name"
              >
                First Name
              </label>
              <input
                className={styles["registration-form__input"]}
                id="first-name"
                type="text"
                placeholder="First Name"
                required
              />
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="last-name"
              >
                Last Name
                </label>
                <input
                  className={styles["registration-form__input"]}
                  id="last-name"
                  type="text"
                  placeholder="Last Name"
                  required
                />
            </div>
            <div className={styles["create-event__field"]}>
              <label
                className={styles["create-event__label"]}
                htmlFor="birthdate"
                >
                Date of Birth
              </label>
              <input
                className={styles["create-event__input"]}
                id="birthdate"
                type="date"
                min="1930-01-01"
                max="2025-01-24"
                required
              />
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="school"
              >
                School
                </label>
                <input
                  className={styles["registration-form__input"]}
                  id="school"
                  type="text"
                  placeholder="School"
                  required
                />
            </div>
            <div className={styles["create-event__field"]}>
              <label
                className={styles["create-event__label"]}
                htmlFor="study-year"
                >
                Year of study
              </label>
              <input
                className={styles["create-event__input"]}
                id="study-year"
                type="number"
                min="2022"
                placeholder="Year of study"
                required
              />
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="study-field"
              >
                Field of Study
                </label>
                <input
                  className={styles["registration-form__input"]}
                  id="study-field"
                  type="text"
                  placeholder="Field of Study"
                  required
                />
            </div>
            <div className={styles["create-event__field"]}>
              <label
                className={styles["create-event__label"]}
                htmlFor="event-info"
              >
                Information
              </label>
              <textarea
                className={styles["create-event__textarea"]}
                id="event-info"
                placeholder="If you have something to add..."
              ></textarea>
            </div>
          </div>
          <div>
            <h2>Contact Details</h2>
            <div>
            <p>Contact the school via:</p>
              <input
                className={styles["registration-form__input"]}
                id="contact-choice"
                type="radio"
                name="contact-choice"
                value="Student"
              />
              <label
                className={styles["registration-form__label"]}
                htmlFor="contact-choice"
              >
                Student
              </label>
              <input
                className={styles["registration-form__input"]}
                id="contact-choice"
                type="radio"
                name="contact-choice"
                value="Contact Person"
              />
              <label
                className={styles["registration-form__label"]}
                htmlFor="contact-choice"
              >
                Contact Person
              </label>
            </div>
            <h3>Address</h3>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="postal-code"
              >
                Postal Code
              </label>
              <input
                className={styles["registration-form__input"]}
                id="postal-code"
                type="text"
                placeholder="Postal Code"
                required
              />
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="region"
              >
                Regiщn
              </label>
              <input
                className={styles["registration-form__input"]}
                id="region"
                type="text"
                placeholder="Region"
                required
              />
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="city"
              >
                City
              </label>
              <input
                className={styles["registration-form__input"]}
                id="city"
                type="text"
                placeholder="City"
                required
              />
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="street"
              >
                Street
              </label>
              <input
                className={styles["registration-form__input"]}
                id="street"
                type="text"
                placeholder="Street"
                required
              />
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="email"
              >
                Email
              </label>
              <input
                className={styles["registration-form__input"]}
                id="email"
                type="email"
                placeholder="Your email"
              />
            </div>
            <Student />
          </div>
          <div className={styles["create-event__button-wrapper"]}>
            <button
              className={styles["registration-form__button"]}
              type="submit"
            >
              Sign Up
            </button>
          </div>
        </form>
      </div>
    );
  }
