var childProcess = require('child_process');
var path = require('path');
var fs = require('fs');
var astEquality = require('./helpers/ast-equality');

var hoistBabel8 = path.join(__dirname, 'helpers', 'hoist-babel-8.js');

function runWithBabel8Hoisted(script) {
  return childProcess.execFileSync(process.execPath, ['--require', hoistBabel8, '-e', script], {
    cwd: path.join(__dirname, '..'),
    encoding: 'utf8',
  });
}

describe('With Babel 8 hoisted', function() {
  it('gives recast/parsers/babel the Babel 8 parser', function() {
    var result = runWithBabel8Hoisted(
      "process.stdout.write(String(require('recast/parsers/babel').parser === require('babel-parser-8')))"
    );

    if (result !== 'true') {
      throw new Error('recast/parsers/babel did not load babel-parser-8');
    }
  });

  it('adds routes', function() {
    var code = runWithBabel8Hoisted(`
      var EmberRouterGenerator = require('./index.js');
      var source = require('fs').readFileSync('./tests/fixtures/class-syntax.js');
      process.stdout.write(new EmberRouterGenerator(source).add('foos').code());
    `);

    astEquality(code, fs.readFileSync('./tests/fixtures/class-syntax-foos-route.js'));
  });
});
