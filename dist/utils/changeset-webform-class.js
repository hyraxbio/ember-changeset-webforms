import { tracked } from '@glimmer/tracking';
import getWithDefault from './get-with-default.js';
import createChangesetWebformProps from './create-changeset-webform-props.js';
import { g, i } from 'decorator-transforms/runtime';

function setCwfProps(instance, data, opts = {}) {
  const props = createChangesetWebformProps(instance, data, opts);
  if (!instance.changeset) {
    instance.changeset = props.changeset;
  }
  instance.fields = props.parsedFields;
  instance.formSettings = props.formSettings;
}
class ChangesetWebform {
  static {
    g(this.prototype, "changeset", [tracked]);
  }
  #changeset = (i(this, "changeset"), void 0);
  static {
    g(this.prototype, "fields", [tracked]);
  }
  #fields = (i(this, "fields"), void 0);
  constructor(appDefaults, formSchema, data, dynamicIncludeExcludeConditions, onFormSubmit, debug, callbacks) {
    const formSchemaWithDefaults = getWithDefault(appDefaults, formSchema);
    this.formSchema = {
      ...formSchema
    };
    this.formSchemaWithDefaults = {
      ...formSchemaWithDefaults
    };
    this.debug = debug;
    this.dynamicIncludeExcludeConditions = dynamicIncludeExcludeConditions;
    this.callbacks = callbacks;
    setCwfProps(this, data);
    this.submit = (componentArgs, callbacks) => {
      return onFormSubmit(this, componentArgs, callbacks);
    };
  }
  get hasUnvalidatedFields() {
    return this.fields.filter(field => field.validates && !field.wasValidated && !field.isOmitted).length > 0;
  }
  get hasValidationErrors() {
    return this.changeset.errors.length > 0;
  }
  _checkOmitted() {
    this.fields.forEach(field => {
      field._checkOmitted();
    });
  }
  getField(fieldId) {
    const field = this.fields.find(field => field.fieldId === fieldId);
    if (!field) {
      return null;
    }
    return field;
  }
  async getData() {
    const savedChangeset = await this.changeset.save();
    return savedChangeset.data;
  }
  setFieldOmission(fieldId, omitted) {
    const field = this.getField(fieldId);
    if (!field) {
      return;
    }
    field.setOmission(omitted);
  }
  pushErrors(opts) {
    const formField = this.getField(opts.fieldId);
    formField.pushErrors(opts.errors);
  }
  async validate(opts) {
    var validatePromises = this.fields.map(field => {
      return field.validate(opts);
    }).filter(item => item);
    return await Promise.all(validatePromises);
  }
  clear() {
    if (this.callbacks.beforeClearForm) {
      this.callbacks.beforeClearForm(this);
    }
    this.changeset.rollback();
    setCwfProps(this);
    this.fields.forEach(field => {
      this.changeset.set(field.propertyName, null);
    });
    if (this.callbacks.afterClearForm) {
      this.callbacks.afterClearForm(this);
    }
  }
  reset() {
    if (this.callbacks.beforeResetForm) {
      this.callbacks.beforeResetForm(this);
    }
    this.changeset.rollback();
    setCwfProps(this);
    if (this.callbacks.afterResetForm) {
      this.callbacks.afterResetForm(this);
    }
  }
}

export { ChangesetWebform as default };
//# sourceMappingURL=changeset-webform-class.js.map
