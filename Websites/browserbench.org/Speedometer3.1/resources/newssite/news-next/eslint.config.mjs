import nextPlugin from "@next/eslint-plugin-next";

export default [
    { ignores: ["dist/**", ".next/**"] },
    { files: ["src/**/*.{js,jsx}"] },
    {
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            parserOptions: { ecmaFeatures: { jsx: true } },
        },
        plugins: { "@next/next": nextPlugin },
        rules: nextPlugin.configs.recommended.rules,
    },
];
