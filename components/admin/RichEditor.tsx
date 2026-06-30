'use client';
import { useEffect, useRef } from 'react';

interface Props {
  value: string;
  onChange: (val: string) => void;
  label?: string;
  minHeight?: number;
}

export default function RichEditor({ value, onChange, label, minHeight = 200 }: Props) {
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value;
    }
  }, []);// eslint-disable-line

  const execCmd = (cmd: string, val?: string) => {
    document.execCommand(cmd, false, val);
    editorRef.current?.focus();
  };

  const handleInput = () => {
    onChange(editorRef.current?.innerHTML || '');
  };

  const buttons = [
    { cmd: 'bold', icon: 'B', style: { fontWeight: 'bold' } },
    { cmd: 'italic', icon: 'I', style: { fontStyle: 'italic' } },
    { cmd: 'underline', icon: 'U', style: { textDecoration: 'underline' } },
    { cmd: 'insertUnorderedList', icon: '• List', style: {} },
    { cmd: 'insertOrderedList', icon: '1. List', style: {} },
    { cmd: 'justifyLeft', icon: '⬅', style: {} },
    { cmd: 'justifyCenter', icon: '≡', style: {} },
  ];

  return (
    <div className="rich-editor-wrapper">
      {label && <label className="form-label">{label}</label>}
      <div className="rich-editor-toolbar">
        {buttons.map((b) => (
          <button key={b.cmd} type="button" className="toolbar-btn" style={b.style} onMouseDown={(e) => { e.preventDefault(); execCmd(b.cmd); }}>
            {b.icon}
          </button>
        ))}
        <select
          className="toolbar-select"
          onChange={(e) => { execCmd('fontSize', e.target.value); e.target.value = ''; }}
          defaultValue=""
        >
          <option value="" disabled>Size</option>
          {[1,2,3,4,5,6,7].map(s => <option key={s} value={s}>Size {s}</option>)}
        </select>
      </div>
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        className="rich-editor-content"
        style={{ minHeight }}
      />
    </div>
  );
}
