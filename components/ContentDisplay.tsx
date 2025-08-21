/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';

interface ContentDisplayProps {
  content: string;
  isLoading: boolean;
  onWordClick: (word: string) => void;
  onWordContextClick: (word: string) => void;
  onPhraseSelect: (phrase: string) => void;
}

const InteractiveContent: React.FC<{
  content: string;
  onWordClick: (word: string) => void;
  onWordContextClick: (word: string) => void;
  onPhraseSelect: (phrase: string) => void;
}> = ({ content, onWordClick, onWordContextClick, onPhraseSelect }) => {
  const words = content.split(/(\s+)/).filter(Boolean); // Keep whitespace for spacing

  const handleContainerMouseUp = () => {
    const selection = window.getSelection();
    // Check if the selection is a 'Range', meaning the user dragged to select text.
    if (selection && selection.type === 'Range') {
      const selectedText = selection.toString().trim();
      if (selectedText) {
        onPhraseSelect(selectedText);
      }
    }
  };

  const handleWordClick = (word: string) => {
    const selection = window.getSelection();
    // A normal click results in a 'Caret' selection type.
    // This check prevents the single-word click handler from firing after a drag-select action.
    if (!selection || selection.type === 'Caret') {
      onWordClick(word);
    }
  };

  return (
    <p style={{ margin: 0 }} onMouseUp={handleContainerMouseUp}>
      {words.map((word, index) => {
        // Only make non-whitespace words interactive
        if (/\S/.test(word)) {
          const cleanWord = word.replace(/[.,!?;:()"']/g, '');
          if (cleanWord) {
            return (
              <span
                key={index}
                onClick={() => handleWordClick(cleanWord)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  onWordContextClick(cleanWord);
                }}
                className="interactive-word"
                aria-label={`Learn more about ${cleanWord}`}
                title={`Left-click: define "${cleanWord}". Right-click: define in context. Drag to define a selection.`}
              >
                {word}
              </span>
            );
          }
        }
        // Render whitespace as-is
        return <span key={index}>{word}</span>;
      })}
    </p>
  );
};


const StreamingContent: React.FC<{ content: string }> = ({ content }) => (
  <p style={{ margin: 0 }}>
    {content}
    <span className="blinking-cursor">|</span>
  </p>
);

const ContentDisplay: React.FC<ContentDisplayProps> = ({ content, isLoading, onWordClick, onWordContextClick, onPhraseSelect }) => {
  if (isLoading) {
    return <StreamingContent content={content} />;
  }
  
  if (content) {
    return <InteractiveContent content={content} onWordClick={onWordClick} onWordContextClick={onWordContextClick} onPhraseSelect={onPhraseSelect} />;
  }

  return null;
};

export default ContentDisplay;