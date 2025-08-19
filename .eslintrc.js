/** @type {import('eslint').Linter.Config} */
module.exports = {
root: true,
env: { node: true, es2022: true, browser: true },
parser: "@typescript-eslint/parser",
plugins: ["@typescript-eslint", "import"],
extends: [
"eslint:recommended",
"plugin:@typescript-eslint/recommended",
"plugin:import/recommended",
"plugin:import/typescript",
"prettier"
],
ignorePatterns: ["dist", "node_modules", "*.d.ts", "*.js"],
rules: {
"import/order": [
"warn",
{
"groups": [["builtin", "external"], ["internal"], ["parent", "sibling",
"index"]],
"newlines-between": "always"
}
]
}
};