import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import "./AccessibilityControls.css";

const READING_BLOCK_SELECTOR = "h1, h2, h3, h4, p, li, blockquote, figcaption";

function findReadingBlock(node, main) {
  const element = node instanceof Element ? node : node?.parentElement;
  const block = element?.closest(READING_BLOCK_SELECTOR);
  return main && block && main.contains(block) ? block : null;
}

export default function AccessibilityControls() {
  const location = useLocation();
  const [textSize, setTextSize] = useState(0);
  const [highContrast, setHighContrast] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [speechStatus, setSpeechStatus] = useState("");
  const [isReading, setIsReading] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [readingIndex, setReadingIndex] = useState(-1);
  const [readingLength, setReadingLength] = useState(0);
  const utteranceRef = useRef(null);
  const readingQueueRef = useRef([]);
  const readingElementRef = useRef(null);
  const lastReadingTargetRef = useRef(null);
  const previousPathRef = useRef(location.pathname);
  const launcherRef = useRef(null);
  const panelRef = useRef(null);
  const speechSupported =
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    "SpeechSynthesisUtterance" in window;

  useEffect(() => {
    const root = document.documentElement;
    const size = ["", "large", "larger"][textSize];

    if (size) {
      root.dataset.textSize = size;
    } else {
      delete root.dataset.textSize;
    }

    if (highContrast) {
      root.dataset.highContrast = "true";
    } else {
      delete root.dataset.highContrast;
    }
  }, [textSize, highContrast]);

  useEffect(() => {
    const rememberTarget = (event) => {
      const main = document.getElementById("main-content");
      if (!main?.contains(event.target)) return;
      const block = findReadingBlock(event.target, main);
      lastReadingTargetRef.current =
        block && !block.closest("nav, [aria-hidden='true']") ? block : null;
    };
    const clearTargetOnScroll = () => {
      lastReadingTargetRef.current = null;
    };

    document.addEventListener("pointerdown", rememberTarget, true);
    document.addEventListener("focusin", rememberTarget, true);
    window.addEventListener("scroll", clearTargetOnScroll, { passive: true });

    return () => {
      document.removeEventListener("pointerdown", rememberTarget, true);
      document.removeEventListener("focusin", rememberTarget, true);
      window.removeEventListener("scroll", clearTargetOnScroll);
    };
  }, []);

  const clearReadingHighlight = useCallback(() => {
    readingElementRef.current?.removeAttribute("data-accessibility-reading");
    readingElementRef.current = null;
  }, []);

  const cancelUtterance = useCallback(() => {
    if (utteranceRef.current) {
      utteranceRef.current.onstart = null;
      utteranceRef.current.onend = null;
      utteranceRef.current.onerror = null;
      utteranceRef.current = null;
    }
    if (speechSupported) window.speechSynthesis.cancel();
  }, [speechSupported]);

  const stopReading = useCallback((announce = true) => {
    cancelUtterance();
    clearReadingHighlight();
    readingQueueRef.current = [];
    setIsReading(false);
    setIsPaused(false);
    setReadingIndex(-1);
    setReadingLength(0);
    setSpeechStatus(announce ? "Leitura interrompida." : "");
  }, [cancelUtterance, clearReadingHighlight]);

  function speakAt(index) {
    const item = readingQueueRef.current[index];
    if (!item || !speechSupported) return;

    cancelUtterance();
    clearReadingHighlight();
    if (item.element) {
      item.element.setAttribute("data-accessibility-reading", "true");
      readingElementRef.current = item.element;
      item.element.scrollIntoView({
        block: "nearest",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    }

    setReadingIndex(index);
    setIsReading(true);
    setIsPaused(false);
    setSpeechStatus(`Lendo trecho ${index + 1} de ${readingQueueRef.current.length}.`);

    const utterance = new SpeechSynthesisUtterance(item.text);
    utterance.lang = "pt-BR";
    const portugueseVoice = window.speechSynthesis
      .getVoices()
      .find((voice) => voice.lang?.toLowerCase().startsWith("pt-br"));
    if (portugueseVoice) utterance.voice = portugueseVoice;

    utterance.onstart = () => {
      if (utteranceRef.current === utterance) {
        setSpeechStatus(
          `Lendo trecho ${index + 1} de ${readingQueueRef.current.length}.`,
        );
      }
    };
    utterance.onend = () => {
      if (utteranceRef.current !== utterance) return;
      utteranceRef.current = null;
      if (index + 1 < readingQueueRef.current.length) {
        speakAt(index + 1);
        return;
      }

      clearReadingHighlight();
      setIsReading(false);
      setIsPaused(false);
      setSpeechStatus("Leitura concluída.");
    };
    utterance.onerror = () => {
      if (utteranceRef.current !== utterance) return;
      utteranceRef.current = null;
      clearReadingHighlight();
      setIsReading(false);
      setIsPaused(false);
      setSpeechStatus("Não foi possível concluir a leitura em voz alta.");
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }

  function getNearestVisibleBlock(items) {
    const viewportCenter = window.innerHeight / 2;
    const visibleItems = items.filter(({ element }) => {
      const rect = element.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < window.innerHeight;
    });

    visibleItems.sort((first, second) => {
      const distanceFromCenter = ({ element }) => {
        const rect = element.getBoundingClientRect();
        const center = Math.min(
          Math.max(viewportCenter, rect.top),
          rect.bottom,
        );
        return Math.abs(viewportCenter - center);
      };
      return distanceFromCenter(first) - distanceFromCenter(second);
    });

    return visibleItems[0]?.element ?? items[0]?.element ?? null;
  }

  function readContext() {
    const main = document.getElementById("main-content");
    if (!main || !speechSupported) {
      setSpeechStatus("Não foi possível encontrar o conteúdo para leitura.");
      return;
    }

    const selection = window.getSelection();
    const selectedText = selection?.toString().trim();
    let queue = [];
    if (selectedText && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      const selectionIsInMain =
        main.contains(range.startContainer) && main.contains(range.endContainer);
      if (selectionIsInMain) {
        const selectedBlock =
          findReadingBlock(range.startContainer, main) ||
          findReadingBlock(range.endContainer, main);
        queue = [{ element: selectedBlock, text: selectedText }];
      }
    }

    if (queue.length === 0) {
      const items = Array.from(
        main.querySelectorAll(READING_BLOCK_SELECTOR),
      )
        .filter((element) => {
          const style = window.getComputedStyle(element);
          return (
            element.innerText.trim() &&
            element.getClientRects().length > 0 &&
            style.display !== "none" &&
            style.visibility !== "hidden" &&
            !element.closest("nav, button, [role='button'], [hidden], [aria-hidden='true']")
          );
        })
        .map((element) => ({ element, text: element.innerText.trim() }));
      const focusedBlock = findReadingBlock(document.activeElement, main);
      const lastTarget = lastReadingTargetRef.current;
      const startElement = [lastTarget, focusedBlock].find(
        (candidate) =>
          candidate &&
          main.contains(candidate) &&
          items.some(({ element }) => element === candidate),
      ) || getNearestVisibleBlock(items);
      const startIndex = items.findIndex(
        ({ element }) => element === startElement,
      );
      if (startIndex >= 0) queue = items.slice(startIndex);
    }

    if (queue.length === 0) {
      setSpeechStatus("Não foi possível encontrar um trecho para leitura.");
      return;
    }

    readingQueueRef.current = queue;
    setReadingLength(queue.length);
    speakAt(0);
  }

  function moveReading(delta) {
    const nextIndex = readingIndex + delta;
    if (nextIndex < 0 || nextIndex >= readingQueueRef.current.length) return;
    speakAt(nextIndex);
  }

  function pauseReading() {
    if (!isReading || isPaused) return;
    window.speechSynthesis.pause();
    setIsPaused(true);
    setSpeechStatus("Leitura pausada.");
  }

  function resumeReading() {
    if (!isPaused) return;
    window.speechSynthesis.resume();
    setIsPaused(false);
    setSpeechStatus("Leitura retomada.");
  }

  useEffect(() => {
    if (previousPathRef.current === location.pathname) return;
    previousPathRef.current = location.pathname;
    stopReading(false);
    lastReadingTargetRef.current = null;
  }, [location.pathname, stopReading]);

  useEffect(() => {
    return () => {
      cancelUtterance();
      clearReadingHighlight();
    };
  }, [cancelUtterance, clearReadingHighlight]);

  useEffect(() => {
    if (!panelOpen) return undefined;

    panelRef.current?.querySelector("button")?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setPanelOpen(false);
        launcherRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [panelOpen]);

  return (
    <aside className="accessibility-widget">
      <button
        ref={launcherRef}
        className="accessibility-launcher"
        type="button"
        aria-label={panelOpen ? "Fechar opções de acessibilidade" : "Abrir opções de acessibilidade"}
        aria-expanded={panelOpen}
        aria-controls="accessibility-panel"
        onClick={() => setPanelOpen((open) => !open)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="8" r="2" />
          <path d="M12 10v7m-4-4h8m-8 7 4-6 4 6" />
        </svg>
      </button>

      {panelOpen && (
        <div
          ref={panelRef}
          id="accessibility-panel"
          className="accessibility-panel"
          role="region"
          aria-label="Opções de acessibilidade"
        >
          <h2>Acessibilidade</h2>
          <div className="accessibility-options">
            <button
              type="button"
              aria-label="Diminuir tamanho do texto"
              onClick={() => setTextSize((size) => Math.max(size - 1, 0))}
              disabled={textSize === 0}
            >
              A−
            </button>
            <button
              type="button"
              aria-label="Aumentar tamanho do texto"
              onClick={() => setTextSize((size) => Math.min(size + 1, 2))}
              disabled={textSize === 2}
            >
              A+
            </button>
            <button
              type="button"
              aria-pressed={highContrast}
              onClick={() => setHighContrast((enabled) => !enabled)}
            >
              Alto contraste
            </button>
            <button
              type="button"
              aria-label="Restaurar opções de acessibilidade visual"
              onClick={() => {
                setTextSize(0);
                setHighContrast(false);
              }}
              disabled={textSize === 0 && !highContrast}
            >
              Restaurar
            </button>
          </div>

          <h3>Leitura em voz alta</h3>
          {speechSupported ? (
            <>
              <p className="speech-help">
                Selecione um trecho ou posicione o conteúdo desejado na tela.
              </p>
              <div className="accessibility-options speech-options">
                <button type="button" onClick={readContext}>
                  Ouvir seleção/trecho
                </button>
                <button
                  type="button"
                  aria-label="Trecho anterior"
                  onClick={() => moveReading(-1)}
                  disabled={readingLength < 2 || readingIndex <= 0}
                >
                  Trecho anterior
                </button>
                <button
                  type="button"
                  aria-label="Próximo trecho"
                  onClick={() => moveReading(1)}
                  disabled={
                    readingLength < 2 || readingIndex >= readingLength - 1
                  }
                >
                  Próximo trecho
                </button>
                <button
                  type="button"
                  onClick={pauseReading}
                  disabled={!isReading || isPaused}
                >
                  Pausar
                </button>
                <button
                  type="button"
                  onClick={resumeReading}
                  disabled={!isPaused}
                >
                  Continuar
                </button>
                <button
                  type="button"
                  onClick={stopReading}
                  disabled={!isReading && !isPaused}
                >
                  Parar
                </button>
              </div>
            </>
          ) : (
            <p className="speech-unavailable">
              A leitura em voz alta não é compatível com este navegador.
            </p>
          )}
          <p className="speech-status" aria-live="polite" role="status">
            {speechStatus}
          </p>
        </div>
      )}
    </aside>
  );
}
