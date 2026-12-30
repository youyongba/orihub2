/**
 * @file actions/tasks/index.js
 * @description 任务中心 actions。
 */

export const TASKS_SET_ACTIVE_GROUP = 'tasks/SET_ACTIVE_GROUP';

export const setTasksActiveGroup = (group) => ({
  type: TASKS_SET_ACTIVE_GROUP,
  payload: group || 'all',
});
