# ember-router-generator Changelog

## Release (2026-12-08)

* ember-router-generator 2.0.1 (patch)

#### :bug: Bug Fix
* `ember-router-generator`
  * [#238](https://github.com/ember-cli/ember-router-generator/pull/238) Parse with our own @babel/parser 7, so Babel 8 apps can generate routes ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))
  * [#40](https://github.com/ember-cli/ember-router-generator/pull/40) fixed case with leading slash before route ([@savvymas](https://github.com/savvymas))

#### :house: Internal
* `ember-router-generator`
  * [#243](https://github.com/ember-cli/ember-router-generator/pull/243) Setup release plan ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#240](https://github.com/ember-cli/ember-router-generator/pull/240) Use pnpm 12 and the latest actions, with an actions lockfile ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))
  * [#239](https://github.com/ember-cli/ember-router-generator/pull/239) Run CI on GitHub Actions ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))

#### Committers: 3
- @NullVoxPopuli's reduced-access machine account for AI usage ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))
- Savannah James ([@savvymas](https://github.com/savvymas))
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

# 2.0.0

* Drop support for Node 4, 6, 9, and 11.
* Added support for more modern syntax (e.g. `class` and decorators) in the `app/router.js` file

# 1.1.1

Fix bug so route options object is not generated if there is no valid
option.


# 1.1.0

Add support for `resetNamespace` when generating routes. For more info
see [#12](https://github.com/ember-cli/ember-router-generator/pull/12).

## 1.0.0

Removes support for `resource` routes. Now only `route` is supported.

See [#11](https://github.com/ember-cli/ember-router-generator/pull/11)
for more info.

### 0.4.0

Adds special handling for index routes. When running `ember g route
foo/index` the generated route will be `this.route('foo', function()
{})`.

If there is a route like `this.route('foo', function() {})` running
`ember d route foo/index` will modify it to `this.route('foo');` since we
are just removing the index.

For more info see [#10](https://github.com/ember-cli/ember-router-generator/pull/10).
