import React, { useState, useImperativeHandle, forwardRef, useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import Document from '@tiptap/extension-document';
import Paragraph from '@tiptap/extension-paragraph';
import Text from '@tiptap/extension-text';
import Heading from '@tiptap/extension-heading';
import Bold from '@tiptap/extension-bold';
import Italic from '@tiptap/extension-italic';
import Underline from '@tiptap/extension-underline';
import History from '@tiptap/extension-history';
import Placeholder from '@tiptap/extension-placeholder';
import { Node } from '@tiptap/core';
import EditorToolbar from './EditorToolbar';
import PageContainer from './PageContainer';

// Custom extension for page breaks
const PageBreak = Node.create({
  name: 'pageBreak',
  group: 'block',
  selectable: true,
  parseHTML() {
    return [{ tag: 'div.page-break' }];
  },
  renderHTML() {
    return ['div', { class: 'page-break' }];
  },
  addCommands() {
    return {
      setPageBreak: () => ({ chain }) => {
        return chain().insertContent({ type: this.name }).run();
      },
    };
  },
  addKeyboardShortcuts() {
    return {
      'Mod-Enter': () => this.editor.commands.setPageBreak(),
    };
  },
});

// Initial content with some demo text to show the features
const initialContent = `
<h1>Document Editor with Page Support</h1>
<p>This editor demonstrates the following features:</p>
<ul>
  <li>Visual page boundaries for A4 paper size</li>
  <li>Headers and footers with dynamic page numbers</li>
  <li>Support for manual page breaks</li>
  <li>Print/export capabilities that preserve the formatting</li>
</ul>
<h2>How to use</h2>
<p>Start typing in this editor. The content will automatically flow across pages as you type. You can insert a manual page break using the button in the toolbar or by pressing Ctrl+Enter (Cmd+Enter on Mac).</p>
<p>Try adding enough content to see how it automatically flows to the next page when needed.</p>
<div class="page-break"></div>
<h2>Page 2 Content</h2>
<p>This content appears on the second page because of the manual page break above.</p>
<p>When you're ready to export your document, click the "Print / Export PDF" button at the top of the page.</p>
<p>The headers and footers, including page numbers, will be preserved in the exported PDF.</p>
`;

const DocumentEditor = forwardRef((props, ref) => {
  const [pages, setPages] = useState([]);
  const [currentContent, setCurrentContent] = useState('');
  
  // Set up the TipTap editor
  const editor = useEditor({
    extensions: [
      Document,
      Paragraph,
      Text,
      Heading.configure({
        levels: [1, 2, 3],
      }),
      Bold,
      Italic,
      Underline,
      History,
      PageBreak,
      Placeholder.configure({
        placeholder: 'Start typing here...',
      }),
    ],
    content: initialContent,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      setCurrentContent(html);
      if (props.onChange) {
        props.onChange(html);
      }
      
      // Content changed, need to update pages
      updatePages(html);
    },
  });

  // Distribute content across pages based on manual page breaks
  const updatePages = (content) => {
    if (!content) return;
    
    // Split content by page breaks
    const pageSections = content.split('<div class="page-break"></div>');
    
    const newPages = pageSections.map((content, index) => ({
      id: `page-${index + 1}`,
      content: content,
      number: index + 1
    }));
    
    setPages(newPages);
  };

  // Initialize pages with initial content
  useEffect(() => {
    if (initialContent) {
      updatePages(initialContent);
    }
  }, []);

  // Expose the editor DOM node to parent component for printing
  useImperativeHandle(ref, () => ({
    // Expose DOM node that will be printed
    contentElement: document.querySelector('.document-editor'),
    
    // Also expose the editor instance if needed
    editor,
  }));

  if (!editor) {
    return null;
  }

  return (
    <div className="document-editor">
      <EditorToolbar editor={editor} />
      
      <div className="editor-content-wrapper">
        {/* Hidden actual editor for TipTap to manage */}
        <div style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }}>
          <EditorContent editor={editor} />
        </div>
        
        {/* Rendered pages with visual boundaries */}
        {pages.map((page) => (
          <PageContainer
            key={page.id}
            pageNumber={page.number}
            totalPages={pages.length}
            content={page.content}
          />
        ))}
        
        {/* Add a new empty page if there are no pages yet */}
        {pages.length === 0 && (
          <PageContainer
            pageNumber={1}
            totalPages={1}
            content=""
          />
        )}
      </div>
    </div>
  );
});

DocumentEditor.displayName = 'DocumentEditor';

export default DocumentEditor;