import { tracked } from '@glimmer/tracking';
import { TrackedArray } from 'tracked-built-ins';
import safeName from './safe-name.js';
import { g, i } from 'decorator-transforms/runtime';

class FormFieldClone {
  static {
    g(this.prototype, "index", [tracked]);
  }
  #index = (i(this, "index"), void 0);
  static {
    g(this.prototype, "id", [tracked]);
  }
  #id = (i(this, "id"), void 0);
  static {
    g(this.prototype, "eventLog", [tracked], function () {
      return TrackedArray.from([]);
    });
  }
  #eventLog = (i(this, "eventLog"), void 0);
  static {
    g(this.prototype, "focussed", [tracked]);
  }
  #focussed = (i(this, "focussed"), void 0);
  static {
    g(this.prototype, "changeset", [tracked]);
  }
  #changeset = (i(this, "changeset"), void 0);
  static {
    g(this.prototype, "validatesOn", [tracked], function () {
      return [];
    });
  }
  #validatesOn = (i(this, "validatesOn"), void 0);
  static {
    g(this.prototype, "fieldLabel", [tracked]);
  }
  #fieldLabel = (i(this, "fieldLabel"), void 0);
  static {
    g(this.prototype, "omittedExplicitly", [tracked]);
  }
  #omittedExplicitly = (i(this, "omittedExplicitly"), void 0); // BEGIN-SNIPPET cloned-field-settings-tracked-props.js
  static {
    g(this.prototype, "disabled", [tracked]);
  }
  #disabled = (i(this, "disabled"), void 0);
  static {
    g(this.prototype, "externalProps", [tracked]);
  }
  #externalProps = (i(this, "externalProps"), void 0);
  // END-SNIPPET
  constructor(args) {
    for (const key in args) {
      this[key] = args[key];
    }
  }
  get typeClass() {
    return `cwf-clone-type-${safeName(this.fieldType)}`;
  }
  get fieldValue() {
    var groupValue = this.masterFormField.fieldValue;
    var index = this.index;
    if (!groupValue) {
      return null;
    }
    return groupValue[index];
  }
  get eventLogValidated() {
    return this.validatesOn.filter(eventName => this.eventLog.includes(eventName));
  }
  get validationErrors() {
    return this.changeset.get(`error.${this.masterFormField.fieldId}.validation`) || [];
  }
  get required() {
    return this.validationRules.find(function (rule) {
      return rule.validationMethod === 'validatePresence' && (rule.arguments === true || rule.arguments.presence === true);
    }) ? true : false;
  }
  get cloneValidationErrors() {
    var index = this.index;
    const changeset = this.changeset;
    var validationErrors = changeset.get(`error.${this.masterFormField.fieldId}.validation`) || [];
    const cloneValidationErrors = validationErrors.find(item => {
      return typeof item === 'object' || item.clones;
    });
    if (!cloneValidationErrors) {
      return null;
    }
    return cloneValidationErrors.clones[index];
  }
  get validates() {
    return this.validationRules.length > 0;
  }
  get wasValidated() {
    if (!this.eventLogValidated.length) {
      return null;
    }
    return true;
  }
  get validationStatus() {
    // var clonedFormField = this;

    // if (
    //   !clonedFormField.showValidationWhenFocussed &&
    //   clonedFormField.focussed
    // ) {
    //   return null;
    // }

    // if (!this.eventLogValidated.length) {
    //   return null;
    // }
    if (!this.wasValidated) {
      return null;
    }
    var clonedFieldValidationErrors = this.cloneValidationErrors || [];
    if (clonedFieldValidationErrors.length === 0) {
      return 'valid';
    } else {
      return 'invalid';
    }
  }
  get showValidation() {
    if (!this.wasValidated) {
      return false;
    }
    if (!this.showValidationWhenFocussed && this.focussed) {
      return false;
    }
    return true;
  }
  get labelId() {
    return `${this.id}-label`;
  }
  get ariaErrorMessage() {
    return (this.cloneValidationErrors || []).length ? `${this.id}-errors` : null;
  }
  get ariaLabel() {
    if (this.fieldLabel && this.hideLabel) {
      return this.fieldLabel;
    }
    if (!this.fieldLabel && this.masterFormField.fieldLabel) {
      return `${this.masterFormField.fieldLabel} ${this.index + 1}`;
    }
    return null;
  }
  get ariaLabelledBy() {
    if (!this.hideLabel && this.requiresAriaLabelledBy) {
      return this.labelId;
    }
    return null;
  }
  get ariaDescribedBy() {
    return this.fieldDescription ? `${this.id}-description` : null;
  }
  updateValidationActivation() {
    if (this.eventLogValidated.length && this.validationRules[0]) {
      const validationRules = this.validationRules[0];
      validationRules.activateValidation = validationRules.activateValidation || [];
      validationRules.activateValidation.push(this.index);
    }
  }
  _setCustomValidity() {
    (this.customValidityEls || []).forEach(el => {
      el.setCustomValidity((this.cloneValidationErrors || []).join());
    });
  }
}

export { FormFieldClone as default };
//# sourceMappingURL=form-field-clone.js.map
