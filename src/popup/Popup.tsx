import React, { useEffect, useState } from "react";

import { createRoot } from "react-dom/client";
import styled from "styled-components";

const Popup: React.FC = () => {
  const [enabled, setEnabled] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Load initial state
    chrome.storage.sync.get(["enabled"], (result) => {
      const isEnabled = result.enabled !== false; // Default to true
      setEnabled(isEnabled);
      setLoading(false);
    });
  }, []);

  const handleToggle = () => {
    const newState = !enabled;
    setEnabled(newState);
    setLoading(true);

    // Save to storage
    chrome.storage.sync.set({ enabled: newState }, () => {
      setLoading(false);
    });
  };

  return (
    <UIHolder>
      <label
        style={{
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          userSelect: "none",
        }}
      >
        <input
          type="checkbox"
          checked={enabled}
          onChange={handleToggle}
          disabled={loading}
          style={{
            marginRight: "8px",
            width: "18px",
            height: "18px",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        />
        <span
          style={{
            fontSize: "14px",
            color: "#555",
          }}
        >
          Squircle Everything
        </span>
      </label>
      <UIFootNote>
        Created with ♥ at{" "}
        <a
          href="https://screen.studio?utm_source=squircle-everything"
          target="_blank"
          rel="noopener noreferrer"
        >
          Screen Studio
        </a>
      </UIFootNote>
    </UIHolder>
  );
};

const UIHolder = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const UIFootNote = styled.div`
  font-size: 12px;
  opacity: 0.5;
`;

// Initialize React app
const container = document.getElementById("root");
if (container) {
  const root = createRoot(container);
  root.render(<Popup />);
}
