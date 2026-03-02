import ChangesetWebform from './changeset-webform-class.js';

function createChangesetWebform(appDefaults, formSchema, data, customValidators, dynamicIncludeExcludeConditions, onFormSubmit, debug, callbacks) {
  const changesetWebform = new ChangesetWebform(appDefaults, formSchema, data, customValidators, dynamicIncludeExcludeConditions, onFormSubmit, debug, callbacks);
  if (changesetWebform.debug) {
    console.log('[Ember Changeset Webforms] DEBUG changesetWebform object', changesetWebform);
  }
  return changesetWebform;
}

export { createChangesetWebform as default };
//# sourceMappingURL=create-changeset-webform.js.map
