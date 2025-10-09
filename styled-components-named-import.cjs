/**
 * Codemod to convert styled-components default imports to named imports
 *
 * Transforms:
 * - `import styled from 'styled-components';` → `import styled from 'styled-components';`
 * - `import styled, { css } from 'styled-components';` → `import { styled, css } from 'styled-components';`
 * - `import styled, { keyframes } from 'styled-components';` → `import { styled, keyframes } from 'styled-components';`
 * - `import styled, { css, keyframes } from 'styled-components';` → `import { styled, css, keyframes } from 'styled-components';`
 */

module.exports = function transformer(fileInfo, api) {
  const j = api.jscodeshift;
  const root = j(fileInfo.source);

  // Find all import declarations from 'styled-components'
  const styledComponentsImports = root.find(j.ImportDeclaration, {
    source: {
      value: 'styled-components',
    },
  });

  // track if any changes were made
  let hasChanges = false;

  styledComponentsImports.forEach((path) => {
    const { node } = path;
    const { specifiers } = node;

    // find the default import for 'styled'
    const defaultImport = specifiers.find(
      (spec) => j.ImportDefaultSpecifier.check(spec) && spec.local.name === 'styled',
    );

    if (defaultImport) {
      // get all existing named imports (preserving their original order)
      const existingNamedImports = specifiers.filter((spec) => j.ImportSpecifier.check(spec));

      // get any other non-default, non-named imports (like namespace imports)
      const otherImports = specifiers.filter(
        (spec) => !j.ImportDefaultSpecifier.check(spec) && !j.ImportSpecifier.check(spec),
      );

      // create new styled named import
      const styledNamedImport = j.importSpecifier(j.identifier('styled'));

      // create new specifiers array: styled first, then existing named imports, then other imports
      const newSpecifiers = [styledNamedImport, ...existingNamedImports, ...otherImports];

      node.specifiers = newSpecifiers;
      hasChanges = true;
    }
  });

  return hasChanges ? root.toSource() : null;
};

module.exports.parser = 'tsx';
