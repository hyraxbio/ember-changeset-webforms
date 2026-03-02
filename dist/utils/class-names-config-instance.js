import mergedClassNameSettings from './merged-class-name-settings.js';

var classNamesConfigInstance = ((elementTypesString, changesetWebform, formField, element) => {
  if (!changesetWebform) {
    return;
  }
  const elementTypes = elementTypesString.split(',');
  return elementTypes.reduce((accumulatedClassNames, elementType) => {
    let classNameSettings = mergedClassNameSettings(elementType, changesetWebform, formField);
    accumulatedClassNames = accumulatedClassNames.concat(classNameSettings[elementType] || []);
    return accumulatedClassNames;
  }, []).map(item => item.trim());
});

export { classNamesConfigInstance as default };
//# sourceMappingURL=class-names-config-instance.js.map
