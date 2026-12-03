export default function SectionHead({ num, label, title, accent, children, action }) {
  return (
    <div className="head">
      <p className="head__label">
        {num} / {label}
      </p>
      <h2 className="head__title">
        {title} <em className="mark">{accent}</em>
      </h2>
      <div className="head__row">
        {children && <p className="head__text">{children}</p>}
        {action}
      </div>
    </div>
  );
}
