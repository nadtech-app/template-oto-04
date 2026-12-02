"use client";

// Prev/next for a theme carousel; clicks must not bubble to the card links underneath.
export function SliderButtons() {
  return (
    <div className="embla__buttons">
      <button className="embla__button embla__button--prev" type="button" onClick={(e) => e.stopPropagation()}>
        <i className="icon fa-solid fa-chevron-left"></i>
      </button>{" "}
      <button className="embla__button embla__button--next" type="button" onClick={(e) => e.stopPropagation()}>
        <i className="icon fa-solid fa-chevron-right"></i>
      </button>
    </div>
  );
}
