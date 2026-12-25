import React from 'react';
import { BadgeCheck, FileText, Layers } from 'lucide-react';

interface DocumentSceneProps {
  compact?: boolean;
}

export default function DocumentScene({ compact = false }: DocumentSceneProps) {
  return (
    <div className={`pc-depth-scene${compact ? ' pc-depth-scene--compact' : ''}`} aria-hidden="true">
      <div className="pc-depth-sheet pc-depth-sheet--stack">
        <div className="pc-depth-sheet__meta">
          <span>PAGECRAFT / PDF 01</span>
          <FileText />
        </div>
        <div className="pc-depth-lines">
          <i />
          <i />
          <i />
          <i />
        </div>
        <span className="pc-depth-sheet__foot">DOCUMENT WORKSHOP</span>
      </div>
      <div className="pc-depth-sheet pc-depth-sheet--sealed">
        <div className="pc-depth-sheet__meta">
          <span>FINISHED WORK</span>
          <BadgeCheck />
        </div>
        <div className="pc-depth-seal">
          <span>PC</span>
        </div>
        <div className="pc-depth-lines pc-depth-lines--short">
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="pc-depth-chip">
        <Layers />
        <span>SPATIAL WORKBENCH</span>
      </div>
    </div>
  );
}
