import("./swaggerDefinitions.js")
  .then(() => console.log("import ok"))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
