import React from 'react';

const EditorToolbar = ({ editor }) => {
  if (!editor) {
    return null;
  }

  return (
    <div className="editor-toolbar">
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={`toolbar-button ${editor.isActive('bold') ? 'is-active' : ''}`}
        title="Bold (Ctrl+B)"
      >
        Bold
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={`toolbar-button ${editor.isActive('italic') ? 'is-active' : ''}`}
        title="Italic (Ctrl+I)"
      >
        Italic
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        className={`toolbar-button ${editor.isActive('underline') ? 'is-active' : ''}`}
        title="Underline (Ctrl+U)"
      >
        Underline
      </button>
      
      <div className="toolbar-separator"></div>
      
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        className={`toolbar-button ${editor.isActive('heading', { level: 1 }) ? 'is-active' : ''}`}
      >
        H1
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={`toolbar-button ${editor.isActive('heading', { level: 2 }) ? 'is-active' : ''}`}
      >
        H2
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        className={`toolbar-button ${editor.isActive('heading', { level: 3 }) ? 'is-active' : ''}`}
      >
        H3
      </button>
      
      <div className="toolbar-separator"></div>
      
      <button
        type="button"
        onClick={() => editor.chain().focus().setParagraph().run()}
        className={`toolbar-button ${editor.isActive('paragraph') ? 'is-active' : ''}`}
      >
        Paragraph
      </button>
      
      <div className="toolbar-separator"></div>
      
      <button
        type="button"
        onClick={() => editor.chain().focus().setPageBreak().run()}
        className="toolbar-button"
        title="Insert Page Break (Ctrl+Enter)"
      >
        Page Break
      </button>
      
      <div className="toolbar-separator"></div>
      
      <button
        type="button"
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().undo()}
        className="toolbar-button"
        title="Undo (Ctrl+Z)"
      >
        Undo
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().redo()}
        className="toolbar-button"
        title="Redo (Ctrl+Shift+Z)"
      >
        Redo
      </button>
    </div>
  );
};

export default EditorToolbar;