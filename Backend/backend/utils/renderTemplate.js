const fs = require("fs");
const path = require("path");

const renderTemplate = (templateName, variables = {}) => {
  const templatePath = path.join(
    __dirname,
    "..",
    "templates",
    "emails",
    templateName
  );

  let html = fs.readFileSync(templatePath, "utf-8");

  Object.keys(variables).forEach((key) => {
    const regex = new RegExp(`{{${key}}}`, "g");
    html = html.replace(regex, variables[key]);
  });

  return html;
};

module.exports = renderTemplate;
