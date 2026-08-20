import React from 'react';
import { Save, Undo, Redo, Bold, Italic, Underline, Menu } from 'lucide-react';

/*
 * Decorative "document editor" chrome. None of these controls do anything —
 * they exist to make the preview read as a word processor. They are hidden
 * from the accessibility tree (aria-hidden + tabIndex -1) so screen readers
 * and browsing agents are not offered a toolbar of dead controls; naming them
 * would be worse, since the names would promise behaviour that isn't there.
 */
export const DocumentHeader: React.FC = () => (
  <div className="border-b border-border/60 bg-muted p-2 text-muted-foreground" aria-hidden="true">
    <div className="flex items-center justify-between gap-1 overflow-hidden">
      <div className="flex items-center space-x-1 flex-shrink-0">
        <button type="button" tabIndex={-1} className="rounded p-1 transition-colors hover:bg-accent">
          <Save size={16} />
        </button>
        <button type="button" tabIndex={-1} className="rounded p-1 transition-colors hover:bg-accent">
          <Undo size={16} />
        </button>
        <button type="button" tabIndex={-1} className="rounded p-1 transition-colors hover:bg-accent">
          <Redo size={16} />
        </button>
      </div>
      <div className="flex items-center space-x-1 flex-1 justify-center min-w-0">
        <div className="h-4 w-px bg-border mx-2" />
        <select tabIndex={-1} className="min-w-0 max-w-20 rounded border border-border/60 bg-background px-1 py-1 text-xs">
          <option>Normal</option>
          <option>Heading 1</option>
          <option>Heading 2</option>
        </select>
        <select tabIndex={-1} className="min-w-0 max-w-20 rounded border border-border/60 bg-background px-1 py-1 text-xs">
          <option>Arial</option>
          <option>Times New Roman</option>
          <option>Calibri</option>
        </select>
        <select tabIndex={-1} className="min-w-0 max-w-20 rounded border border-border/60 bg-background px-1 py-1 text-xs">
          <option>11</option>
          <option>12</option>
          <option>14</option>
        </select>
        <div className="h-4 w-px bg-border mx-2" />
      </div>
      <div className="flex items-center space-x-1 flex-shrink-0">
        <button type="button" tabIndex={-1} className="rounded p-1 transition-colors hover:bg-accent">
          <Bold size={16} />
        </button>
        <button type="button" tabIndex={-1} className="rounded p-1 transition-colors hover:bg-accent">
          <Italic size={16} />
        </button>
        <button type="button" tabIndex={-1} className="rounded p-1 transition-colors hover:bg-accent">
          <Underline size={16} />
        </button>
        <button type="button" tabIndex={-1} className="hidden rounded p-1 transition-colors hover:bg-accent">
          <Menu size={16} />
        </button>
      </div>
    </div>
  </div>
);
