'use strict';

/**
 * @param {Object} state
 * @param {Object[]} actions
 *
 * @return {Object[]}
 */
function transformStateWithClones(state, actions) {
  const history = [];
  let current = { ...state };

  for (const action of actions) {
    current = { ...current};

    switch (action.type) {
      case 'addProperties':
        Object.assign(current, action.extraData);
        break;

      case 'removeProperties':
        for (const key of action.keysToRemove) {
          delete current[key];
        }
        break;

      case 'clear':
        current = {};
        break;
    }

    history.push(current);
  }

  return history;
}


module.exports = transformStateWithClones;
