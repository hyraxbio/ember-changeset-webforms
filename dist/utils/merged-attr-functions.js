import _mergeWith from 'lodash.mergewith';

function mergedAttrFunctions (elementType, changesetWebform, formField) {
  const appAttrFunctions = changesetWebform.formSchemaWithDefaults.attrFunctions;
  const formFieldAttrFunctions = {};
  if (formField && (formField.attrFunctions || {})[elementType]) {
    formFieldAttrFunctions[elementType] = formField.attrFunctions[elementType] || [];
  }
  return _mergeWith({}, appAttrFunctions, formFieldAttrFunctions);
}

export { mergedAttrFunctions as default };
//# sourceMappingURL=merged-attr-functions.js.map
