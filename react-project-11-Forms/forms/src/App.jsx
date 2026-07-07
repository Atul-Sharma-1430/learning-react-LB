import React from "react";
import { useForm } from "react-hook-form";
import "./App.css";

const App = () => {
  const {
    register, // field ko form se link krna jaise niche kiye hain
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  async function onSubmit(data) {
    await new Promise((resolve) => setTimeout(resolve, 5000)); // 5 sec ke delay k baad form submit hoga

    console.log("Form Submitted", data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* First Name */}
      <div>
        <label>First Name : </label>
        <input
          type="text"
          /* Isse humney isko form se attach kr diya taaki form ise track kr paaye*/
          {...register("firstName", {
            required: true,
            minLength: {
              value: 3,
              message: "Minimun length should be 3 chars",
            },
            maxLength: {
              value: 10,
              message: "Maximum length should be 10 chars",
            },
          })}
        />
        {errors.firstName && (
          <p style={{ color: "red" }}>{errors.firstName.message}</p>
        )}
      </div>

      {/* Middle Name */}
      <div>
        <label>Middle Name : </label>
        <input type="text" {...register("middleName")} />
      </div>

      {/* Last Name */}
      <div>
        <label>Last Name : </label>
        <input
          type="text"
          {...register("lastName", {
            pattern: {
              value: /^[A-Za-z]+$/i,
              message: "Last name is not as per the Standard",
            },
          })}
        />
        {errors.lastName && (
          <p style={{ color: "red" }}>{errors.lastName.message}</p>
        )}
      </div>

      <button
        type="submit"
        style={{ height: "20px", width: "60px" }}
        disabled={isSubmitting} // Isse ye ensure hota hai ki jab maine ek baar submit click kr diya toh 5 sec me data submit ho jaayega but us min me agar mai dubara click kru toh data wapas submit naa ho usko prevent kre
        value={isSubmitting ? "Message is Submitting" : "Submit"}
      >
        Submit
      </button>
    </form>
  );
};

export default App;
