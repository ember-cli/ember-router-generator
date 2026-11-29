var babelParser = require('@babel/parser');
var getBabelOptions = require('recast/parsers/_babel_options').default;

/**
 * Same as recast/parsers/babel, but with our own @babel/parser 7.
 * recast requires the hoisted @babel/parser, which can be Babel 8,
 * and Babel 8 rejects the pipelineOperator options from recast.
 */
module.exports = {
  parse: function(source, options) {
    var babelOptions = getBabelOptions(options);
    babelOptions.plugins.push('jsx', 'flow');
    return babelParser.parse(source, babelOptions);
  },
};
