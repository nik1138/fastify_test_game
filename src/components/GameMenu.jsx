import { useEffect, useRef } from 'react';

export default function GameMenu({ tr, onResume, onRestart, onMainMenu, onFinish, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const previouslyFocused = document.activeElement;
    // React StrictMode can replay effects without removing the dialog.
    if (!dialog.open) dialog.showModal();

    return () => {
      // Removing an open <dialog> closes it; explicitly dispatching `close`
      // here would re-enter onClose during effect cleanup. Restore focus only.
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="game-menu"
      aria-labelledby="game-menu-title"
      onClose={onClose}
    >
      <h2 id="game-menu-title">{tr.menuTitle}</h2>
      <p className="menu-help">{tr.menuPaused}</p>

      <div className="menu-actions">
        <button type="button" className="primary-button" autoFocus onClick={onResume}>
          {tr.menuResume}
        </button>
        <button type="button" className="secondary-button" onClick={onRestart}>
          {tr.menuRestart}
        </button>
        <button type="button" className="secondary-button" onClick={onMainMenu}>
          {tr.menuMainMenu}
        </button>
        {onFinish && (
          <button type="button" className="secondary-button" onClick={onFinish}>
            {tr.finishSession}
          </button>
        )}
      </div>
    </dialog>
  );
}
