// babel.config.js
module.exports = {
  plugins: [
    [
      "babel-plugin-react-compiler",
      {
        compilationMode: "annotation",
        // gating: {
        //   source: "./src/features/ReactCompilerFeatureFlag.ts",
        //   importSpecifierName: "isCompilerEnabled",
        // },
        panicThreshold: "none", // Skip components with errors instead of failing the build
      },
    ],
  ],
};
