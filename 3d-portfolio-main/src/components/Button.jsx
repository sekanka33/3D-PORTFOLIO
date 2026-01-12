/**
 * A reusable CTA button component.
 * Handles both scroll and download behavior.
 */

const Button = ({ text, className, id, download }) => {
  const handleClick = (e) => {
    e.preventDefault();

    if (download) {
      // Trigger download
      const link = document.createElement("a");
      link.href = "/cv.pdf"; // This should be in your /public folder
      link.download = "Thapelo_Sekanka_CV.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (id) {
      // Scroll to section with the given ID
      const target = document.getElementById(id);
      if (target) {
        const offset = window.innerHeight * 0.15;
        const top =
          target.getBoundingClientRect().top +
          window.pageYOffset -
          offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  return (
    <a
      onClick={handleClick}
      className={`${className ?? ""} cta-wrapper`}
    >
      <div className="cta-button group">
        <div className="bg-circle" />
        <p className="text">{text}</p>
        <div className="arrow-wrapper">
          <img src="/images/arrow-down.svg" alt="arrow" />
        </div>
      </div>
    </a>
  );
};

export default Button;
