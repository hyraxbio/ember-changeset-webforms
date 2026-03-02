import { helper } from '@ember/component/helper';
import _classNamesFromConfig from '../../utils/class-names-from-config.js';

var classNamesFromConfig = helper(function dynamicClasses(params) {
  const [names, changesetWebform, formField] = params;
  return _classNamesFromConfig(names, changesetWebform, formField).join(' ');
});

// TODO doc the gotcha that dynamic classes helper must include formField

export { classNamesFromConfig as default };
//# sourceMappingURL=class-names-from-config.js.map
