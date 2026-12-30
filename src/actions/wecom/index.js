/**
 * @file actions/wecom/index.js
 * @description 添加企微页 actions（扫码页 / 聊天引导 / 添加成功弹窗）。
 */

export const WECOM_SET_STEP = 'wecom/SET_STEP';

export const setWecomStep = (step) => ({
  type: WECOM_SET_STEP,
  payload: step, // 'qr' | 'chat' | 'success'
});
