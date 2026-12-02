import Button from "./Button";

function Card({
  title,
  description,
  duration,
  icon,
  isEnrolled,
  onEnroll
}) {
  return (
    <div className="course-card">

      <div className="course-icon">{icon}</div>

      <h2>{title}</h2>

      <p>{description}</p>

      <span className="duration">
        Duration: {duration}
      </span>

      {isEnrolled && (
        <p className="enrolled-message">
          ✓ Enrolled successfully
        </p>
      )}

      <Button
        text={isEnrolled ? "Cancel Enrollment" : "Enroll Now"}
        onClick={onEnroll}
        className={isEnrolled ? "cancel-button" : ""}
      />

    </div>
  );
}

export default Card;