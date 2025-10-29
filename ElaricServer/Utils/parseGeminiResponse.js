/**
 * Parse Gemini API response into a single file ready to preview
 * @param {object} geminiData - Raw Gemini API response
 * @param {string} defaultFilename - Optional default filename like 'App.js' or 'index.html'
 * @returns {object} - { files: { [filename]: code }, folderStructure: [{name,type,path}], rawText }
 */
export function parseGeminiResponse(geminiData, defaultFilename = "index.html") {
  let rawText = "";

  try {
    if (geminiData?.candidates?.length) {
      // Extract text from parts safely
      rawText = geminiData.candidates
        .map(c => c.parts?.map(p => p.text).join("\n") || "")
        .join("\n")
        .trim();
    } else if (typeof geminiData === "string") {
      rawText = geminiData;
    } else {
      rawText = JSON.stringify(geminiData);
    }
  } catch (e) {
    rawText = JSON.stringify(geminiData);
  }

  const files = {};
  const folderStructure = [];

  // Attempt 1: Look for code block ```filename\ncode```
  const codeBlockRegex = /```(?:[^\n]*)\s*([^\n]+)?\n([\s\S]*?)```/g;
  let match;
  if ((match = codeBlockRegex.exec(rawText)) !== null) {
    do {
      const filename = match[1]?.trim() || defaultFilename;
      const path = filename.startsWith("/") ? filename : `/${filename}`;
      files[path] = match[2].trim();
    } while ((match = codeBlockRegex.exec(rawText)) !== null);
  }

  // Attempt 2: If no code blocks found, put all content into default file
  if (Object.keys(files).length === 0) {
    files[`/${defaultFilename}`] = rawText || "// Gemini returned empty content";
  }

  // Build simple folderStructure for preview
  Object.keys(files).forEach(path => {
    const name = path.replace(/^\//, "");
    folderStructure.push({ name, type: "file", path });
  });

  return { files, folderStructure, rawText };
}
