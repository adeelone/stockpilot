interface NumberStepperProps {
  label: string;
  value: number;
  min?: number;
  step?: number;
  onChange: (value: number) => void;
}

export function NumberStepper({ label, value, min = 0, step = 1, onChange }: NumberStepperProps) {
  return (
    <label className="field">
      <span>{label}</span>
      <div className="stepper">
        <button type="button" onClick={() => onChange(Math.max(min, value - step))} aria-label={`Decrease ${label}`}>
          -
        </button>
        <input
          type="number"
          min={min}
          step={step}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
        />
        <button type="button" onClick={() => onChange(value + step)} aria-label={`Increase ${label}`}>
          +
        </button>
      </div>
    </label>
  );
}
