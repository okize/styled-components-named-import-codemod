# styled-components-named-import-codemod

[`styled-components`](https://github.com/styled-components/styled-components) switched from default to named exports in [`version 6`](https://github.com/styled-components/styled-components/releases/tag/v6.0.0); this repo contains a codemod to safely update from default imports to named imports for the `styled` method.

## General Usage

```bash
# Basic usage
npx jscodeshift -t styled-components-named-import.cjs [FILES_OR_DIRECTORIES]

# Dry run to preview changes (recommended first step)
npx jscodeshift -t styled-components-named-import.cjs --dry --print [FILES_OR_DIRECTORIES]

# Transform specific files
npx jscodeshift -t styled-components-named-import.cjs path/to/file.js path/to/another.tsx

# Transform entire directories
npx jscodeshift -t styled-components-named-import.cjs components/

# Additional useful flags
--extensions=tsx,ts,js,jsx  # Specify file extensions (default: js)
--ignore-pattern="**/node_modules/**"  # Ignore certain patterns
--verbose=2  # Show more detailed output
```

### Transformations:

- `import styled from 'styled-components';` → `import styled from 'styled-components';`
- `import styled, { css } from 'styled-components';` → `import { styled, css } from 'styled-components';`
- `import styled, { keyframes } from 'styled-components';` → `import { styled, keyframes } from 'styled-components';`
- `import styled, { css, keyframes } from 'styled-components';` → `import { styled, css, keyframes } from 'styled-components';`

### What it doesn't change:

- Imports from other packages
- Imports where the default import is not named `styled`
- Imports that already use named imports only
- Namespace imports (e.g., `import * as styled from 'styled-components'`)

## Best Practices

### Before Running a Codemod

1. **Always do a dry run first:**

   ```bash
   npx jscodeshift -t codemod/[CODEMOD].js --dry --print [TARGET]
   ```

2. **Start with a small subset of files** to verify the transformation works as expected

3. **Commit your changes** before running the codemod so you can easily revert if needed

4. **Review the changes carefully** before committing the codemod results

### After Running a Codemod

1. **Run your linter and tests** to catch any issues:

   ```bash
   yarn lint:fix
   yarn test
   ```

2. **Review the diff** to make sure all transformations look correct

3. **Test the application** to ensure functionality wasn't broken

## What are Codemods?

Codemods are transformation scripts that parse your code into an Abstract Syntax Tree (AST), transform it, and generate new code. They're perfect for:

- Large-scale refactoring across many files
- Migrating from one API to another
- Updating import/export patterns
- Modernizing code patterns

## Useful Resources

- [jscodeshift Documentation](https://github.com/facebook/jscodeshift)
- [jscodeshift Recipes](https://github.com/facebook/jscodeshift#recipes)
- [React Codemods](https://github.com/reactjs/react-codemod) - Examples from React team
- [AST Explorer](https://astexplorer.net/) - Interactive tool for exploring ASTs
