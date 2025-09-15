exports.populateTemplate = ({ templateString, data }) => {
  return templateString.replace(/<<([^>]+)>>/g, (_, key) => {
    return key in data ? data[key] : "";
  });
};
