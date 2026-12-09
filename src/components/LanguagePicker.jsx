import { useEffect, useRef, useState } from 'react';
import LanguageFlag from './LanguageFlag.jsx';

// A small listbox: native <option> elements cannot contain rendered SVG flags.
export default function LanguagePicker({ value, languages, label, onChange }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const optionRefs = useRef({});
  const current = languages.find((lang) => lang.code === value) ?? languages[0];

  useEffect(() => {
    if (!open) return undefined;

    const frame = window.requestAnimationFrame(() => {
      const selectedOption = optionRefs.current[value];
      if (selectedOption) selectedOption.focus();
      else triggerRef.current?.focus();
    });

    function onPointerDown(event) {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    }

    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open, value]);

  function focusOption(code) {
    window.requestAnimationFrame(() => optionRefs.current[code]?.focus());
  }

  function choose(code) {
    setOpen(false);
    if (code !== value) onChange(code);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }

  function closeAndReturnFocus() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  function onTriggerKeyDown(event) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setOpen(true);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      event.stopPropagation();
      closeAndReturnFocus();
    }
  }

  function onOptionKeyDown(event, code, index) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusOption(languages[(index + 1) % languages.length].code);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      focusOption(languages[(index - 1 + languages.length) % languages.length].code);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusOption(languages[0].code);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusOption(languages[languages.length - 1].code);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      choose(code);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      closeAndReturnFocus();
    } else if (event.key === 'Tab') {
      setOpen(false);
    }
  }

  return (
    <div className="language-picker" ref={rootRef}>
      <button
        id="language-select"
        ref={triggerRef}
        type="button"
        className="language-select language-picker-toggle"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="language-options"
        onClick={() => setOpen((isOpen) => !isOpen)}
        onKeyDown={onTriggerKeyDown}
      >
        <span className="sr-only">{label}: </span>
        <LanguageFlag code={current?.code} />
        <span className="language-picker-label">{current?.label}</span>
        <span className="language-picker-caret" aria-hidden="true">▾</span>
      </button>

      {open && (
        <ul
          id="language-options"
          className="language-menu"
          role="listbox"
          aria-label={label}
        >
          {languages.map((lang, index) => (
            <li key={lang.code} role="presentation">
              <button
                id={`language-option-${lang.code}`}
                ref={(node) => {
                  optionRefs.current[lang.code] = node;
                }}
                type="button"
                role="option"
                className={`language-option${lang.code === value ? ' is-selected' : ''}`}
                aria-selected={lang.code === value}
                tabIndex={-1}
                onClick={() => choose(lang.code)}
                onKeyDown={(event) => onOptionKeyDown(event, lang.code, index)}
              >
                <LanguageFlag code={lang.code} />
                <span className="language-option-label">{lang.label}</span>
                {lang.code === value && <span className="language-option-check" aria-hidden="true">✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
