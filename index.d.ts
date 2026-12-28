import MarkdownIt = require("markdown-it");

declare function plainTextPlugin(
  md: MarkdownIt
): asserts md is MarkdownIt & { plainText?: string };

export = plainTextPlugin;
