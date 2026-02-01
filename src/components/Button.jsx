function Button(props) {
  return (
    <button
      className={"btn " + props.className}
      data-label={props.label}
      onClick={() => props.onClick(props.label)}
    >
      {props.label}
    </button>
  );
}

export default Button;
