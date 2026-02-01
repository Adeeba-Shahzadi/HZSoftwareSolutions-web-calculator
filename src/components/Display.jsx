function Display({ value }) {
  const formatWithCommas = (numStr) => {
    if (!numStr || numStr === "Error" || numStr.includes("e")) return numStr;

    const parts = numStr.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    return parts.join(".");
  };
  const getFontSize = (text) => {
    const len = text.toString().replace(/,/g, "").length;
    if (len > 13) return "1.8rem";
    if (len > 9) return "2.5rem";
    if (len > 8) return "3.5rem";
    return "4.5rem";
  };

  const formattedValue = formatWithCommas(value.toString());

  return (
    <div className="screen">
      <span style={{ fontSize: getFontSize(formattedValue) }}>
        {formattedValue === "" ? "\u00A0" : formattedValue}
      </span>
    </div>
  );
}

export default Display;
