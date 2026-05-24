import { useForm, useWatch } from "react-hook-form";
import {
  BsClipboard2Pulse,
  BsDroplet,
  BsMoonStars,
  BsPersonWalking,
} from "react-icons/bs";
import "./AnalysisForm.css";

const moodOptions = [
  { value: "very_bad", label: "Very Bad", emoji: "😣" },
  { value: "bad", label: "Bad", emoji: "😕" },
  { value: "neutral", label: "Neutral", emoji: "🙂" },
  { value: "good", label: "Good", emoji: "😄" },
  { value: "excellent", label: "Excellent", emoji: "🔥" },
];

const foodOptions = [
  { value: "healthy", label: "Healthy" },
  { value: "average", label: "Average" },
  { value: "unhealthy", label: "Unhealthy" },
];

const numberInputRules = (label, min, max) => ({
  required: `${label} is required`,
  setValueAs: (value) => (value === "" ? undefined : Number(value)),
  min: { value: min, message: `${label} must be at least ${min}` },
  ...(typeof max === "number"
    ? { max: { value: max, message: `${label} must be at most ${max}` } }
    : {}),
});

function AnalysisForm({ onSubmit, loading }) {
  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      sleepHours: "",
      waterIntake: "",
      steps: "",
      mood: "good",
      foodQuality: "average",
    },
  });

  const mood = useWatch({ control, name: "mood" });
  const foodQuality = useWatch({ control, name: "foodQuality" });

  const selectField = (name, value) => {
    setValue(name, value, { shouldDirty: true, shouldValidate: true });
  };

  return (
    <section className="analysis-form-card">
      <div className="analysis-form-card__header">
        <span className="analysis-form-card__icon">
          <BsClipboard2Pulse size={18} />
        </span>
        <div>
          <h2 className="analysis-form-card__title mb-1">Daily Metrics</h2>
          <p className="analysis-form-card__subtitle mb-0">
            Enter today's data and generate your wellness analysis.
          </p>
        </div>
      </div>

      <form
        className="analysis-form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <div className="row g-3">
          <div className="col-12 col-md-6">
            <label className="analysis-form__label">Sleep Hours</label>
            <div className="analysis-form__control input-group input-group-lg has-validation">
              <span className="input-group-text">
                <BsMoonStars />
              </span>
              <input
                type="number"
                step="0.1"
                min="0"
                max="24"
                className={`form-control ${errors.sleepHours ? "is-invalid" : ""}`}
                placeholder="8.0"
                {...register(
                  "sleepHours",
                  numberInputRules("Sleep hours", 0, 24),
                )}
              />
              {errors.sleepHours ? (
                <div className="invalid-feedback d-block">
                  {errors.sleepHours.message}
                </div>
              ) : null}
            </div>
          </div>

          <div className="col-12 col-md-6">
            <label className="analysis-form__label">Water (Liters)</label>
            <div className="analysis-form__control input-group input-group-lg has-validation">
              <span className="input-group-text">
                <BsDroplet />
              </span>
              <input
                type="number"
                step="0.1"
                min="0"
                className={`form-control ${errors.waterIntake ? "is-invalid" : ""}`}
                placeholder="2.5"
                {...register(
                  "waterIntake",
                  numberInputRules("Water intake", 0),
                )}
              />
              {errors.waterIntake ? (
                <div className="invalid-feedback d-block">
                  {errors.waterIntake.message}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div>
          <label className="analysis-form__label">Steps Count</label>
          <div className="analysis-form__control input-group input-group-lg has-validation">
            <span className="input-group-text">
              <BsPersonWalking />
            </span>
            <input
              type="number"
              min="0"
              step="1"
              className={`form-control ${errors.steps ? "is-invalid" : ""}`}
              placeholder="10000"
              {...register("steps", numberInputRules("Steps", 0))}
            />
            {errors.steps ? (
              <div className="invalid-feedback d-block">
                {errors.steps.message}
              </div>
            ) : null}
          </div>
        </div>

        <div>
          <label className="analysis-form__label">Current Mood</label>
          <input
            type="hidden"
            {...register("mood", { required: "Mood is required" })}
          />
          <div className="analysis-mood-picker">
            {moodOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => selectField("mood", option.value)}
                className={`analysis-mood-picker__button ${mood === option.value ? "is-active" : ""}`}
              >
                <span className="analysis-mood-picker__emoji">
                  {option.emoji}
                </span>
                <span className="analysis-mood-picker__label">
                  {option.label}
                </span>
              </button>
            ))}
          </div>
          {errors.mood ? (
            <div className="analysis-form__error">{errors.mood.message}</div>
          ) : null}
        </div>

        <div>
          <label className="analysis-form__label">Food Quality</label>
          <input
            type="hidden"
            {...register("foodQuality", {
              required: "Food quality is required",
            })}
          />
          <div className="analysis-food-picker">
            {foodOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => selectField("foodQuality", option.value)}
                className={`analysis-food-picker__button ${foodQuality === option.value ? "is-active" : ""}`}
              >
                {option.label}
              </button>
            ))}
          </div>
          {errors.foodQuality ? (
            <div className="analysis-form__error">
              {errors.foodQuality.message}
            </div>
          ) : null}
        </div>

        <button
          type="submit"
          className="analysis-form__submit btn btn-primary btn-lg w-100"
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Analyze Performance"}
        </button>
      </form>
    </section>
  );
}

export default AnalysisForm;
