import thankYouIcon from "../assets/icon-thank-you.svg";
import "./ThankYou.css";

function ThankYou() {
  return (
    <div className="thank-you">
      <img
        src={thankYouIcon}
        alt="Thank You"
        className="thank-you-icon"
      />

      <h1>Thank You!</h1>

      <p>
        Thanks for confirming your subscription! We hope you have fun using our
        platform. If you ever need support, please feel free to email us at
        support@loremgaming.com.
      </p>
    </div>
  );
}

export default ThankYou;