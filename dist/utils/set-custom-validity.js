import classNamesConfigInstance from './class-names-config-instance.js';

function setCustomValidity(elementTypesString, changesetWebform, formField) {
  if (!changesetWebform) {
    return;
  }
  const classNamesArray = classNamesConfigInstance(elementTypesString, changesetWebform, formField);
  return classNamesArray.includes('$validationPseudoClasses');
}

export { setCustomValidity as default };
//# sourceMappingURL=set-custom-validity.js.map
