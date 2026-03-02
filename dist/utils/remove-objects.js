import removeObject from './remove-object.js';

function removeObjects(items, array) {
  items.forEach(item => {
    removeObject(array, item);
  });
}

export { removeObjects as default };
//# sourceMappingURL=remove-objects.js.map
