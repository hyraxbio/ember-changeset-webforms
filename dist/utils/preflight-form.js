import nullifyExcludedFields from './nullify-omitted-fields.js';

async function preFlightForm(changesetWebform, componentArgs) {
  try {
    const changeset = changesetWebform.changeset;
    changesetWebform.fields.forEach(field => {
      if (field.valueFilter) {
        field.valueFilter(field.fieldValue, field);
      }
      field.eventLog.push('submit');
      if (field.clonedFields) {
        field.clonedFields.forEach((clonedField, index) => {
          if (clonedField.validationRules && clonedField.validationRules.length) {
            clonedField.validationRules[0].activateValidation = clonedField.validationRules[0].activateValidation || [];
            clonedField.validationRules[0].activateValidation.push(index);
          }
          clonedField.eventLog.push('submit');
        });
        // TODO test for cloned fields without any validation rules
      }
    });
    const validationResult = await changesetWebform.validate();
    if (componentArgs.afterValidateFields) {
      await componentArgs.afterValidateFields(changesetWebform, validationResult);
    }
    if (changeset.isValid) {
      if (componentArgs.formValidationPassed) {
        await componentArgs.formValidationPassed(changesetWebform);
      }
      nullifyExcludedFields(changesetWebform); // TODO test this
    } else {
      if (componentArgs.formValidationFailed) {
        await componentArgs.formValidationFailed(changesetWebform);
      }
    }
  } catch (err) {
    throw new Error(err);
  }
}

export { preFlightForm as default };
//# sourceMappingURL=preflight-form.js.map
