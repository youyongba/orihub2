/**
 * @file reducers/tasks/index.js
 * @description 任务中心 reducer。
 */

import { TASKS_SET_ACTIVE_GROUP } from '../../actions/tasks/index.js';

export const initialTasksState = {
  activeGroup: 'all', // all | login | game | space | social
};

export default function tasksReducer(state = initialTasksState, action) {
  switch (action.type) {
    case TASKS_SET_ACTIVE_GROUP:
      return { ...state, activeGroup: action.payload };
    default:
      return state;
  }
}
