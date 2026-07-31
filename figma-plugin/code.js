// PaletteKit Figma Plugin Controller (Sandboxed Editor Canvas Thread)

// 1. Initial UI Render
figma.showUI(__html__, { 
  width: 360, 
  height: 580,
  themeColors: true 
});

// Helper to convert hex colors to Figma solid paint RGB values
function hexToFigmaRgb(hex) {
  const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  const fullHex = hex.replace(shorthandRegex, (_, r, g, b) => r + r + g + g + b + b);
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
  
  if (result) {
    return {
      r: parseInt(result[1], 16) / 255,
      g: parseInt(result[2], 16) / 255,
      b: parseInt(result[3], 16) / 255
    };
  }
  return { r: 0.388, g: 0.4, b: 0.945 }; // Default Indigo
}

// Recursively repaint colors inside vector nodes
function applyColorToSelectionNodes(nodes, colorMap) {
  for (const node of nodes) {
    // Repaint fills if node supports it
    if ("fills" in node) {
      const currentFills = JSON.parse(JSON.stringify(node.fills));
      
      const updatedFills = currentFills.map(fill => {
        if (fill.type === 'SOLID') {
          // simple replacement map or apply brand color based on existing hex/positions
          return {
            ...fill,
            color: hexToFigmaRgb(colorMap.primary)
          };
        }
        return fill;
      });
      node.fills = updatedFills;
    }
    // Traverse children nodes
    if ("children" in node) {
      applyColorToSelectionNodes(node.children, colorMap);
    }
  }
}

// 2. Massage listeners
figma.ui.onmessage = async (msg) => {
  // Option A: Insert SVG vector node
  if (msg.type === 'insert') {
    try {
      const node = figma.createNodeFromSvg(msg.svg);
      figma.currentPage.appendChild(node);
      
      // Center node inside viewport
      node.x = figma.viewport.center.x - node.width / 2;
      node.y = figma.viewport.center.y - node.height / 2;
      
      // Focus selection and scroll view
      figma.currentPage.selection = [node];
      figma.viewport.scrollAndZoomIntoView([node]);
      
      figma.notify(`Inserted "${msg.name}" component as editable vectors!`);
    } catch (err) {
      figma.notify("Failed to parse vector SVG string: " + err.message, { error: true });
    }
  }

  // Option B: Apply Brand Colors to Current Selection
  if (msg.type === 'apply-tokens') {
    try {
      const selection = figma.currentPage.selection;
      
      if (selection.length === 0) {
        figma.notify("Please select one or more vector elements on the canvas first!", { error: true });
        return;
      }

      applyColorToSelectionNodes(selection, {
        primary: msg.tokens.primary,
        secondary: msg.tokens.secondary,
        accent: msg.tokens.accent
      });

      figma.notify("Successfully painted selected layers with brand color tokens!");
    } catch (err) {
      figma.notify("Failed to apply design tokens: " + err.message, { error: true });
    }
  }

  // Option C: Create Local Variables
  if (msg.type === 'create-variables') {
    try {
      if (typeof figma.variables === 'undefined') {
        figma.notify("Figma variables are only supported on Pro/Enterprise plans.", { error: true });
        return;
      }

      // Check existing collections or create new collection
      const collections = figma.variables.getLocalVariableCollections();
      let pkCollection = collections.find(c => c.name === "PaletteKit Theme");
      
      if (!pkCollection) {
        pkCollection = figma.variables.createVariableCollection("PaletteKit Theme");
      }

      const modeId = pkCollection.modes[0].modeId;

      // Sync color variables
      const syncColorVar = (name, hex) => {
        const existing = figma.variables.getLocalVariables().find(v => v.name === name && v.variableCollectionId === pkCollection.id);
        const rgb = hexToFigmaRgb(hex);
        
        if (existing) {
          existing.setValueForMode(modeId, rgb);
        } else {
          const newVar = figma.variables.createVariable(name, pkCollection, "COLOR");
          newVar.setValueForMode(modeId, rgb);
        }
      };

      syncColorVar("Colors/Primary", msg.tokens.primary);
      syncColorVar("Colors/Secondary", msg.tokens.secondary);
      syncColorVar("Colors/Accent", msg.tokens.accent);

      figma.notify("Figma variables updated inside Local Tokens list!");
    } catch (err) {
      figma.notify("Failed to initialize variables: " + err.message, { error: true });
    }
  }

  // Option D: Close plugin
  if (msg.type === 'close') {
    figma.closePlugin();
  }
};
