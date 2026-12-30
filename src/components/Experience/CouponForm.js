import { useState } from "react";
import { demoHeading } from "../../styles";

const COUPON = "WELCOME10";

const CouponForm = ({ applied, onChange }) => {
  const [code, setCode] = useState(COUPON);
  const [isWrong, setIsWrong] = useState(false);

  const submitCode = (event) => {
    event.preventDefault();
    const isRight = applied || code.trim().toUpperCase() === COUPON;
    setIsWrong(!isRight);
    onChange(isRight && !applied);
  };

  let note = `Try ${COUPON} for 10% off`;
  let noteColor = "text-soft";
  if (applied) {
    note = `${COUPON} applied, 10% off`;
    noteColor = "font-semibold text-good";
  }
  if (isWrong) {
    note = `This code is not valid. Try ${COUPON}`;
    noteColor = "font-semibold text-bad";
  }

  return (
    <div>
      <p className={`${demoHeading} leading-[1.3]`}>Apply Coupon</p>
      <form
        className="mt-3 flex overflow-hidden rounded-full border border-edge focus-within:border-ink"
        onSubmit={submitCode}
      >
        <input
          className="h-11.5 flex-1 bg-white pl-4.5 pr-1.5 outline-none"
          type="text"
          aria-label="Coupon code"
          autoComplete="off"
          spellCheck="false"
          value={code}
          onChange={(event) => setCode(event.target.value)}
        />
        <button className="bg-ink px-5 font-semibold text-white hover:bg-sun hover:text-ink">
          {applied ? "Remove" : "Apply"}
        </button>
      </form>
      <p
        className={`mt-2 text-sm leading-[1.3] ${noteColor}`}
        aria-live="polite"
      >
        {note}
      </p>
    </div>
  );
};

export default CouponForm;
