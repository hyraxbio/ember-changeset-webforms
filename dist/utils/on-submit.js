import preFlightForm from './preflight-form.js';

async function onSubmit(changesetWebform, componentArgs) {
  await preFlightForm(changesetWebform, componentArgs);
  if (!changesetWebform.changeset.isValid) {
    return;
  }
  if (componentArgs.beforeSubmitForm) {
    await componentArgs.beforeSubmitForm(changesetWebform);
  }
  changesetWebform.formSettings.requestInFlight = true;
  let submitActionResponse;
  try {
    const savedChangeset = await changesetWebform.changeset.save();
    submitActionResponse = savedChangeset;
    if (componentArgs.submitAction) {
      submitActionResponse = await componentArgs.submitAction(savedChangeset.data, changesetWebform);
    }
    changesetWebform.formSettings.requestInFlight = false;
    if (changesetWebform.formSettings.clearFormAfterSubmit) {
      changesetWebform.clear();
    }
    if (componentArgs.submitSuccess) {
      componentArgs.submitSuccess(submitActionResponse, changesetWebform);
    }
    if (componentArgs.submitComplete) {
      componentArgs.submitComplete('success', submitActionResponse, changesetWebform);
    }
    return submitActionResponse;
  } catch (err) {
    changesetWebform.formSettings.requestInFlight = false;
    if (componentArgs.submitError) {
      componentArgs.submitError(err, changesetWebform);
    }
    if (componentArgs.submitComplete) {
      componentArgs.submitComplete('error', err, changesetWebform);
    }
    return err;
  }
}

export { onSubmit as default };
//# sourceMappingURL=on-submit.js.map
