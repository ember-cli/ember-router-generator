var Module = require('module');
var path = require('path');
var url = require('url');

var recastUrl = url.pathToFileURL(path.dirname(require.resolve('recast/package.json'))).href;
var babel8ParserUrl = url.pathToFileURL(require.resolve('babel-parser-8')).href;

/**
 * In an app on Babel 8, recast resolves the hoisted @babel/parser 8,
 * and our own @babel/parser 7 is nested under this package.
 */
Module.registerHooks({
  resolve: function(specifier, context, nextResolve) {
    if (specifier === '@babel/parser' && context.parentURL && context.parentURL.startsWith(recastUrl)) {
      return { url: babel8ParserUrl, shortCircuit: true };
    }

    return nextResolve(specifier, context);
  },
});
